/* Dust-Up: gears for the sixth batch of clockwork forts (Out the Back Door and The Beer Fridge). In the order they come below:
   things you hit once and something turns (`knob56`), a greenhouse that fills up with smoke, with a burning glass beside it (`hothouse56`), plumbing you can turn (`pipes56`), plants that swallow and spit (`fly56`), a tower that comes down a floor at a time and the ball that does it (`tower56`), mushrooms that push each other up (`shrooms56`), lube that runs downhill (`slick56`),
   vegetables that stiffen (`limp56`), a four-letter word that comes true (`word56`), curling stones and frost (`rink56`), a hair dryer in a ring of ice blocks (`dryer56`), a fuse that burns both ways (`fuse56`), a ball on a hose (`ball56`), a limb that flings (`limb56`), a hedge full of lost robots (`bush56`), somebody with a straw (`suck56`), and a machine with an urn in it (`ashes56`).
   Rules and building tools only, no drawing (that is in art56.js), no sound and no sparks (fx56.js). None of it does a thing until somebody has thrown something, and a fort that uses none of it never comes near this file.
   Every part is a block of its own, as in gears5.js: what it is made of (KIND, TOUGH), how it is built (TOOLS), what it does (SETS) and when the round is not over yet (WAITS). What a part has to know about a level hangs on the level's first thing (`for56`), and what it remembers while a game is on is in `s.x56`. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./gears5.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, STEP, KIND, BOT } = Sim, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, atan2, round, floor, PI } = Math, TAU = PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, rad = PI / 180;
  const SETS = [], TOUGH = {}, WAITS = [], TOOLS = [], HIT = {};
  const loose = o => !o.fixed && !o.still && !o.pin && !o.dead, awake = s => { for (const l of [s.items, s.bots]) for (const o of l) if (loose(o)) o.body.setAwake(true); };
  const say = (s, e, o) => s.events.push({ e, ...o });
  const touching = (o, f) => { for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (u && c.contact.isTouching()) f(u, c.contact); } };
  const mass = o => o.body.getMass(), P = o => o.body.getPosition(), flying = b => !b.sling && !b.dead && !b.inside;
  const filter = (o, cat, mask) => { for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: 0, categoryBits: cat, maskBits: mask }); };
  /* who is out is out, whatever kept them safe until now */
  const out = (s, b, how) => { if (b.out || b.dead) return false; s.hit5 = 1; s.hurt(b, 999, true, how); s.hit5 = 0; s.stat[how] = (s.stat[how] || 0) + 1; return true; };
  const live = s => s.bots.some(b => !b.out && !b.dead), count = (s, k) => { s.stat[k] = (s.stat[k] || 0) + 1; };
  const put56 = (c, k, v) => { const q = c.items[0]; q.for56 = { ...(q.for56 || {}), [k]: v }; }, got56 = (s, k) => { for (const o of s.items) if (o.spec.for56) return o.spec.for56[k]; return null; };
  const seed = c => c.next ? c.next() : 1;

  /* ---------------- something solid that does something when a bunny hits it ----------------
     is: what it is (HIT below says what happens). one: a bunny who has already set off one of these does not set off another. r for a round one, w and h for a box, ghost: nobody bumps into it, it only notices them */
  KIND.knob56 = { mat: 'iron', w: 1, h: 1, x: 1 }; TOUGH.knob56 = 1;
  X.shape.knob56 = (body, f, w, h, s) => { const q = s.round56 ? new pl.Circle(w / 2) : new pl.Box(w / 2 - 0.008, h / 2 - 0.008); body.createFixture(q, { ...f, restitution: 0.25, isSensor: !!s.ghost56 }); return 1; };
  TOOLS.push((b, c) => Object.assign(b, {
    knob56(is, x, y, o = {}) { const w = o.r ? o.r * 2 : o.w || 1, h = o.r ? w : o.h || 1; c.items.push({ k: 'knob56', x, y, w, h, a: 0, seed: seed(c), fixed: true, is56: is, round56: !!o.r, ghost56: o.ghost, one56: o.one, n56: o.n, aim: o.aim === undefined ? 3 : o.aim }); return b; },
    for56(k, v) { put56(c, k, v); return b; }
  }));
  SETS.push(s => {
    const L = s.items.filter(o => o.spec.is56); s.x56 = {}; if (!L.length) return null; s.knobs56 = L;
    return t => {
      for (const b of s.bunnies.slice()) {
        if (!flying(b)) continue; const p = P(b); for (const o of L) { if (o.dead || t - (o.hitT56 || -9) < 0.35 || b.knob56 && b.knob56[o.id] || o.spec.one56 && b.did56 || abs(p.x - o.x) > o.w / 2 + b.r + 0.1 || abs(p.y - o.y) > o.h / 2 + b.r + 0.1 || s.reach(o, p.x, p.y).d > b.r + 0.07) continue; if (HIT[o.spec.is56](s, o, b, t) === false) continue; (b.knob56 = b.knob56 || {})[o.id] = 1; if (o.spec.one56) b.did56 = 1; o.hitT56 = t; s.stat.pressed = 1; }
      }
    };
  });

  /* ---------------- a greenhouse, a burning glass and a box of herbs ----------------
     The burning glass gathers the sun on one spot, and every hit turns it on to the next. A spot that is something to burn catches fire after a moment: a string lets go of what it holds, and the herbs smoke for a while, once. Smoke fills a house from the roof down, but never lower than the highest hole in it: an open vent in the roof lets out all of it, a broken pane whatever would go lower than that pane. Houses with a pipe between them share both the smoke and the holes. Whoever has his head in it for a moment is out like a light */
  KIND.pane56 = { mat: 'glass', w: 0.16, h: 1.1, hpk: 1.7, still: true, x: 1 }; KIND.flap56 = { mat: 'iron', w: 1.9, h: 0.14, x: 1 }; TOUGH.flap56 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* H: the houses, { x0, x1, h, open, tied: where the string that holds the flap up is tied }. herbs: where the box stands. lens: { x, y, spots: [[x, y, what]] }, what: 'gnome', 'herbs', 'boom' (a sack of something that goes off and takes every pane with it) or 'string0' (of house 0). secs: how long the herbs last. fill: how long it takes to fill up */
    hothouse56(o) {
      for (const [i, h] of o.H.entries()) {
        const T = h.h, m = (h.x0 + h.x1) / 2, g = 0.95, n = round((T - 0.7) / 1.1), ph = (T - 0.7) / n; h.mid = m; h.top = T + 1; h.gap = g;
        for (const x of [h.x0, h.x1]) { b.land('door', [[x - 0.17, 0], [x - 0.17, 0.7], [x + 0.17, 0.7], [x + 0.17, 0]]); for (let k = 0; k < n; k++) b.put('pane56', x, 0.7 + k * ph, { h: ph, with: { house56: i } }); }
        b.land('door', [[h.x0 - 0.35, T], [h.x0 - 0.35, T + 0.18], [m - g, T + 1.08], [m - g, T + 0.9], [h.x0 + 0.3, T]]); b.land('door', [[h.x1 + 0.35, T], [h.x1 + 0.35, T + 0.18], [m + g, T + 1.08], [m + g, T + 0.9], [h.x1 - 0.3, T]]);
        const a = h.open ? 1.25 : 0, w = 2 * g; c.items.push({ k: 'flap56', x: m - g + cos(a) * w / 2, y: T + 1 + sin(a) * w / 2, w, h: 0.14, a, seed: seed(c), fixed: true, flap56: i, aim: h.open ? 3 : 0 });
      }
      b.knob56('lens', o.lens.x, o.lens.y, { r: 0.62, one: 1 }); put56(c, 'hot', o); return b;
    }
  }));
  HIT.lens = (s, o, b, t) => { const G = s.x56.hot; G.at = (G.at + 1) % G.spots.length; G.turnT = t; G.heat = 0; count(s, 'lensed'); say(s, 'lens56', { x: o.x, y: o.y, what: G.spots[G.at][2] }); };
  SETS.push(s => {
    const o = got56(s, 'hot'); if (!o) return null; const G = s.x56.hot = { H: o.H.map((h, i) => ({ ...h, i, L: h.top, shut: h.open ? 0 : 1, panes: s.items.filter(q => q.k === 'pane56' && q.spec.house56 === i), flap: s.items.find(q => q.spec.flap56 === i) })), spots: o.lens.spots, lens: o.lens, herbs: o.herbs, link: o.link, at: 0, heat: 0, burn: 0, secs: o.secs || 9, fill: o.fill || 5 };
    const shut = (h, t) => { if (h.shut) return; h.shut = t; count(s, 'shutters'); say(s, 'vent56', { x: h.mid, y: h.top, n: h.i }); };
    return t => {
      for (const h of G.H) {
        const F = h.flap; if (!h.shut) for (const b of s.bunnies) { if (!flying(b)) continue; const p = P(b); if (s.reach(F, p.x, p.y).d < b.r + 0.06) { shut(h, t); b.did56 = 1; const v = b.body.getLinearVelocity(); b.body.setLinearVelocity(V(max(0.5, v.x * 0.2), 1.5)); break; } }
        if (h.shut > 1e-6 && h.shut !== 1 && t - h.shut < 0.3) { const q = clamp((t - h.shut) / 0.2, 0, 1), a = 1.25 * (1 - q * q), w = F.w / 2; F.body.setTransform(V(h.mid - h.gap + cos(a) * w, h.h + 1 + sin(a) * w), a); F.a = a; F.x = h.mid - h.gap + cos(a) * w; F.y = h.h + 1 + sin(a) * w; }
      }
      const [, , what] = G.spots[G.at], burns = what === 'herbs' && !G.lit || what === 'boom' && !G.boomT || /^string/.test(what) && !G.H[+what.slice(6)].cut; if (burns && t - (G.turnT || -9) > 0.35) { G.heat += STEP; if (G.heat > (what === 'boom' ? 1.6 : what === 'herbs' ? 0.9 : 1.9)) { G.heat = 0; if (what === 'boom') { G.boomT = t; s.stat.boom56 = 1; say(s, 'manure56', { x: G.spots[G.at][0], y: G.spots[G.at][1] }); for (const h of G.H) for (const p of h.panes.slice()) if (!p.dead) s.kill(p, null); } else if (what === 'herbs') { G.lit = t; s.stat.lit56 = 1; say(s, 'lit56', { x: G.herbs[0], y: G.herbs[1] }); } else { const h = G.H[+what.slice(6)]; h.cut = t; say(s, 'snap', { x: G.spots[G.at][0], y: G.spots[G.at][1] }); shut(h, t + 0.12); } } }
      if (what === 'gnome' && G.turnT && t - G.turnT > 1 && !G.ouchT) { G.ouchT = t; say(s, 'gnome56', { x: G.spots[G.at][0], y: G.spots[G.at][1] }); }
      if (!G.lit) return; const on = G.burn < G.secs; if (on) G.burn += STEP; let hole = 0; for (const h of G.H) { if (!h.shut || t < h.shut) hole = max(hole, h.top); for (const p of h.panes) if (p.dead) hole = max(hole, p.y + 0.2); } G.hole = hole;
      for (const [i, h] of G.H.entries()) { if (on && t - G.lit > 0.6 + i * 1.1) h.L = max(min(hole, h.top), h.L - STEP * h.top / G.fill); if (h.L < hole) h.L = min(h.top, h.L + STEP * 1.6); }
      if (on && hole > G.H[0].h && t - G.lit > 1.4 && !G.wasteT) { G.wasteT = t; say(s, 'waste56', { x: (G.H.find(h => !h.shut) || G.H[0]).mid, y: G.H[0].top + 1 }); }
      for (const h of G.H) for (const b of s.bots) { if (b.out || b.dead) continue; const p = P(b); if (p.x < h.x0 || p.x > h.x1 || p.y > h.top) continue; if (p.y + b.h * 0.2 > h.L) { b.high56 = (b.high56 || 0) + STEP; if (b.high56 > 0.3 && !b.cough56) { b.cough56 = 1; say(s, 'cough56', { x: p.x, y: p.y, id: b.id }); } if (b.high56 > 1.0 + (b.id % 3) * 0.2 && out(s, b, 'stoned')) say(s, 'stoned56', { x: p.x, y: p.y, id: b.id }); } else b.high56 = max(0, (b.high56 || 0) - STEP); }
    };
  });
  WAITS.push(s => { const G = s.x56 && s.x56.hot; if (!G) return false; const w = G.spots[G.at][2]; return s.t - (G.turnT || -9) < 1.8 && w !== 'gnome' || !!G.lit && G.burn < G.secs && G.hole < G.H[0].h || !!G.lit && s.t - G.lit < 2 || s.bots.some(b => !b.out && b.high56 > 0.02); });

  /* ---------------- plumbing ----------------
     Pipes on a wall, and between them joints on a wheel. Every hit turns a joint a quarter of the way round, clockwise. The water is on, and goes wherever it can: along the pipes, out of any end that leads nowhere (whoever flies into that is pushed aside), and to the shower heads. Whoever is under one of those shorts out.
     A joint is L (a bend), I (straight) or T, and its ends are counted 0 right, 1 up, 2 left, 3 down */
  const RUN = Sim.run56 = 15, ENDS = { L: [0, 1], I: [0, 2], T: [0, 1, 2] }, DIR = [[1, 0], [0, 1], [-1, 0], [0, -1]]; Sim.ends56 = (k, r) => ENDS[k].map(p => (p - r + 8) % 4);
  TOOLS.push((b, c) => Object.assign(b, {
    /* J: [x, y, kind, how often it has been turned]. E: { 'joint.end': [joint, end, corners in between] or ['n' and which head, corners] }. src: [joint, end, corners on the way there]. N: the heads, { x, y, dir, x0, x1, y0, y1 } with what they reach */
    pipes56(o) { o.J.forEach(([x, y], i) => b.knob56('joint', x, y, { r: 0.56, one: 1, n: i })); put56(c, 'pipes', o); return b; }
  }));
  HIT.joint = (s, o, b, t) => { const W = s.x56.pipes, i = o.spec.n56; W.rot[i] = (W.rot[i] + 1) % 4; W.turnT[i] = t; count(s, 'joints'); say(s, 'joint56', { x: o.x, y: o.y, n: i }); W.flow(t + 0.16); };
  SETS.push(s => {
    const o = got56(s, 'pipes'); if (!o) return null; const at = (i, p) => [o.J[i][0] + DIR[p][0] * 0.56, o.J[i][1] + DIR[p][1] * 0.56], len = L => { let d = 0; for (let i = 1; i < L.length; i++) d += hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); return d; };
    const E = {}; for (const k in o.E) { const [i, p] = k.split('.').map(Number), e = o.E[k]; if (typeof e[0] === 'string') { const n = +e[0].slice(1); E[k] = { n, L: [at(i, p), ...(e[1] || []), [o.N[n].x, o.N[n].y]] }; } else { const L = [at(i, p), ...(e[2] || []), at(e[0], e[1])]; E[k] = { to: [e[0], e[1]], key: k, L }; E[e[0] + '.' + e[1]] = { to: [i, p], key: k, L: L.slice().reverse(), back: 1 }; } }
    const src = [...o.src[2], at(o.src[0], o.src[1])], W = s.x56.pipes = { o, E, src, rot: o.J.map(q => q[3]), turnT: o.J.map(() => -9), wet: {}, jets: [], heads: o.N.map(() => 0) };
    /* where the water is now, and since when: it takes a moment to get anywhere */
    W.flow = t => {
      const wet = {}, jets = [], seen = {}, q = [[o.src[0], o.src[1], t + (W.wet.src ? 0 : len(src) / RUN)]], keep = (k, u) => { wet[k] = W.wet[k] !== undefined ? min(W.wet[k], u) : u; return wet[k]; }; keep('src', t); W.heads56 = [];
      while (q.length) { const [i, p, u] = q.shift(), k = i + '.' + p; if (seen[k]) continue; seen[k] = 1; const J = Sim.ends56(o.J[i][2], W.rot[i]); if (!J.includes(p)) { jets.push({ i, p, leak: 1, t: u }); continue; } const v = max(keep('j' + i, u), t); for (const z of J) { if (z === p || seen[i + '.' + z]) continue; seen[i + '.' + z] = 1; const e = E[i + '.' + z]; if (!e) { jets.push({ i, p: z, t: W.wet['j' + i] !== undefined ? t : v }); continue; } const w = keep('e' + (e.key || i + '.' + z), v) + len(e.L) / RUN; if (e.to) q.push([...e.to, w]); else { keep('n' + e.n, w); W.heads56[e.n] = 1; } } }
      for (const J of jets) { const was = W.jets.find(z => z.i === J.i && z.p === J.p && !z.leak === !J.leak); if (was) J.t = min(J.t, was.t); } W.wet = wet; W.jets = jets;
    };
    return t => {
      if (!W.on) { W.on = t; W.flow(t); say(s, 'tap56', { x: src[0][0], y: src[0][1] }); }
      for (const J of W.jets) { if (J.leak || t < J.t + 0.1) continue; const [x, y] = at(J.i, J.p), [u, v] = DIR[J.p]; for (const b of s.bunnies) { if (!flying(b)) continue; const p = P(b), a = (p.x - x) * u + (p.y - y) * v, d = abs((p.x - x) * v - (p.y - y) * u); if (a < -0.2 || a > 3 || d > 0.35 + b.r * 0.6) continue; b.body.applyForceToCenter(V(u * 34 * mass(b), v * 34 * mass(b)), true); if (!(t - (b.wet56 || -9) < 0.6)) { b.wet56 = t; say(s, 'spray56', { x: p.x, y: p.y }); } } }
      o.N.forEach((n, i) => { const u = W.wet['n' + i]; const on = u !== undefined && t >= u + 0.1; if (!on) W.heads[i] = 0; else if (!W.heads[i]) { W.heads[i] = t; count(s, 'showers'); say(s, 'shower56', { x: n.x, y: n.y, dir: n.dir }); } for (const b of s.bots) { if (b.out || b.dead) continue; const p = P(b); if (p.x < n.x0 || p.x > n.x1 || p.y < n.y0 || p.y > n.y1) continue; if (on && !b.soak56) b.soak56 = t; if (b.soak56 && t - b.soak56 > 0.35 + abs(p.x - n.x) * 0.3 + (b.id % 3) * 0.12 && out(s, b, 'showered')) say(s, 'short56', { x: p.x, y: p.y, id: b.id }); } });
    };
  });
  WAITS.push(s => { const W = s.x56 && s.x56.pipes; return !!W && live(s) && Object.keys(W.wet).some(k => s.t < W.wet[k] + (k[0] === 'n' ? 2 : 0.4)); });

  /* ---------------- plants that swallow, and spit ----------------
     Whatever flies into her mouth is gone for a moment, and then comes out again the way she is looking. She always spits as hard as she can, so the heavier it is the shorter it goes. One who has her mouth full takes nothing: a knock on the head, and out it comes */
  KIND.gourd56 = { mat: 'bowl', r: 0.52, x: 1 }; TOUGH.gourd56 = 1; KIND.fly56 = { mat: 'iron', w: 1.5, h: 1.5, x: 1 }; TOUGH.fly56 = 1; X.shape.fly56 = (body, f, w) => { body.createFixture(new pl.Circle(w / 2), { ...f, isSensor: true }); return 1; }; const CHEW = 0.85;
  TOOLS.push((b, c) => Object.assign(b, {
    /* a: which way she looks, in degrees. v: how hard she spits (what a Fluff gets), or, with o.to, just as hard as it takes to get a Fluff there. o.full: what is in her mouth to begin with, o.junk: how heavy that is */
    fly56(x, y, a, v, o = {}) { if (o.to) { const u = cos(a * rad), w = sin(a * rad), dx = o.to[0] - x - u * 0.9, dy = o.to[1] - y - w * 0.9; v = Math.sqrt(13 * dx * dx / (2 * u * u * (dx * w / u - dy))); } c.items.push({ k: 'fly56', x, y, w: 1.5, h: 1.5, a: 0, seed: seed(c), fixed: true, aim: o.aim === undefined ? 4 : o.aim, look56: a * rad, spit56: v, full56: o.full, junk56: o.junk, foot56: o.foot || 0, name56: o.name }); return b; }
  }));
  SETS.push(s => {
    const L = s.items.filter(o => o.k === 'fly56'); if (!L.length) return null; s.flies56 = L; for (const o of L) o.full56 = o.spec.full56 ? { junk: o.spec.full56 } : null;
    const fast = (o, m) => o.spec.spit56 / Math.pow(max(0.6, m), 0.33);
    const spit = (o, t) => { const F = o.full56, a = o.spec.look56, u = cos(a), v = sin(a); o.full56 = null; o.spitT = t; o.idle56 = t + 0.5; count(s, 'spat'); say(s, 'spit56', { x: o.x + u * 0.8, y: o.y + v * 0.8, dx: u, dy: v });
      if (F.junk) { const J = F.junk, K = KIND[J], q = s.addItem({ k: J, x: o.x + u * 0.9, y: o.y + v * 0.9, w: K.w || K.r * 2, h: K.h || K.r * 2, a: 0, seed: 5, heavy: o.spec.junk56 || 1.34, crush56: 1.2, from56: 3.5 }); s.crush56(q); const V0 = fast(o, mass(q)); q.body.setAwake(true); q.body.setLinearVelocity(V(u * V0, v * V0)); q.spat56 = t; return; }
      const b = F.b; if (b.dead) return; const V0 = fast(o, mass(b)); b.inside = null; b.body.setActive(true); b.body.setTransform(V(o.x + u * 0.9, o.y + v * 0.9), 0); b.body.setLinearVelocity(V(u * V0, v * V0)); b.body.setAngularVelocity(-8); b.body.setLinearDamping(0); b.restT = 0; b.touchT = t; b.warpT = t; b.spat56 = o.id; b.spatT56 = t; };
    return t => {
      /* whatever she has spat goes through a row of them like a ball through skittles */
      const pass = b => { b.ghost56 = 1; for (let f = b.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: -7, categoryBits: 1, maskBits: 65535 }); }; for (const b of s.bots) if (b.out && !b.ghost56 && !b.dead) pass(b);
      for (const b of s.bunnies) { if (!flying(b) || !b.spat56 || t - b.spatT56 > 4) continue; const v = b.body.getLinearVelocity(); touching(b, u => { if (u.type === 'bot' && !u.out && !u.dead && b.go56 > 2.5 && out(s, u, 'spat on')) { const p = P(u); say(s, 'spaton56', { x: p.x, y: p.y }); pass(u); for (const n of s.bots) if (n !== u && !n.out && !n.dead && hypot(P(n).x - p.x, P(n).y - p.y) < 1.15 && out(s, n, 'spat on')) { say(s, 'spaton56', { x: P(n).x, y: P(n).y }); pass(n); } b.body.setLinearVelocity(V(b.vx56 * 0.96, min(v.y, 0.2))); u.body.setLinearVelocity(V(b.vx56 * 0.4, 3.5)); u.body.setAngularVelocity(-b.vx56 * 0.4); } }); const w = b.body.getLinearVelocity(); b.vx56 = w.x; b.go56 = hypot(w.x, w.y); }
      for (const o of L) {
        if (o.full56) { if (o.full56.b && t > o.full56.t + CHEW) spit(o, t); else if (o.full56.junk) for (const b of s.bunnies) { if (!flying(b)) continue; const p = P(b); if (hypot(p.x - o.x, p.y - o.y) < o.w / 2 + b.r * 0.6) { say(s, 'gag56', { x: o.x, y: o.y }); const v = b.body.getLinearVelocity(); b.body.setLinearVelocity(V(-0.8, 2)); b.spat56 = o.id; b.spatT56 = t; o.coughT = t; o.full56 = { ...o.full56, b: null, junk: null, was: o.full56.junk }; } } if (o.full56 && o.full56.was && t > o.coughT + 0.3) { o.full56 = { junk: o.full56.was }; spit(o, t); } continue; }
        if (t < (o.idle56 || 0)) continue;
        for (const b of s.bunnies) { if (!flying(b) || b.spat56 === o.id && t - b.spatT56 < 0.8) continue; const p = P(b); if (hypot(p.x - o.x, p.y - o.y) > o.w / 2 + b.r * 0.25) continue; o.full56 = { b, t }; o.biteT = t; b.inside = { t: 1e9, d: 0, o }; b.body.setActive(false); b.used = true; if (b.touchT < 0) b.touchT = t; count(s, 'eaten'); say(s, 'bite56', { x: o.x, y: o.y, k: b.k }); break; }
      }
    };
  });
  WAITS.push(s => (s.flies56 || []).some(o => o.full56 && !o.full56.junk || s.t - (o.spitT || -9) < 1.4));

  /* ---------------- a tower that comes down one floor at a time ----------------
     A wrecking ball on a chain, hooked back. Any knock lets it go, and then it swings and swings. Whatever floor it meets at its own height it knocks clean out from under the rest, and everything above comes down by one. An iron floor stops it dead. The winch lets the chain out or in, from one mark to the next */
  KIND.floor56 = { mat: 'iron', w: 2.2, h: 1.15, x: 1 }; KIND.wreck56 = { mat: 'iron', r: 0.58, x: 1 }; TOUGH.floor56 = TOUGH.wreck56 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: the middle of the tower. L: its floors from the bottom up, r: somebody lives there, i: iron. px, py: what the ball hangs from. marks: at which floors the winch can hold it, at: which one now. back: how far it is hooked back, in degrees */
    tower56(o) { const h = KIND.floor56.h; [...o.L].forEach((k, i) => { b.put('floor56', o.x, i * h, { fixed: true, with: { floor56: i, iron56: k === 'i' ? 1 : 0 } }); if (k === 'r') b.bot('mini', o.x, i * h + 0.2); }); const l = hypot(o.py - (o.marks[o.at] - 0.5) * h, KIND.floor56.w / 2 + KIND.wreck56.r), a = -o.back * rad; c.items.push({ k: 'wreck56', x: o.px + sin(a) * l, y: o.py - cos(a) * l, w: 1.16, h: 1.16, a: 0, seed: seed(c), fixed: true, aim: 4 }); put56(c, 'tower', o); return b; }
  }));
  HIT.winch = (s, o, b, t) => { const T = s.x56.tower; T.at = (T.at + 1) % T.o.marks.length; T.winT = t; count(s, 'winched'); say(s, 'winch56', { x: o.x, y: o.y, n: T.o.marks[T.at], up: T.o.marks[T.at] > T.o.marks[(T.at + T.o.marks.length - 1) % T.o.marks.length] }); };
  SETS.push(s => {
    const o = got56(s, 'tower'); if (!o) return null; const H = KIND.floor56.h, R = KIND.wreck56.r, F = s.items.filter(q => q.k === 'floor56').sort((a, b) => a.spec.floor56 - b.spec.floor56), B = s.items.find(q => q.k === 'wreck56'), want = i => hypot(o.py - (o.marks[i] - 0.5) * H, KIND.floor56.w / 2 + R),          /* so that it is at the right height when it gets there, from either side */ G = 25, back = -o.back * rad;
    const T = s.x56.tower = { o, at: o.at, B, F, stack: F.slice(), l: want(o.at), a: back, w: 0, H }; B.body.setType('kinematic'); B.driven = 1; for (const f of F) { f.at56 = f.y; f.v6y = 0; const b = s.bots.find(b => abs(b.x - f.x) < 0.5 && abs(b.y - f.y) < 0.5); if (b) { f.guest = b; b.home56 = f; b.wash5 = 1; filter(b, 1, 0); b.body.setType('static'); } }
    const place = t => { const x = o.px + sin(T.a) * T.l, y = o.py - cos(T.a) * T.l, p = P(B); B.body.setLinearVelocity(V((x - p.x) / STEP, (y - p.y) / STEP)); B.x = x; B.y = y; };
    const strike = (f, d, t) => { T.stack.splice(T.stack.indexOf(f), 1); f.goneT = t; f.fixed = false; f.body.setType('dynamic'); f.body.setAwake(true); filter(f, 256, 1 | 4); f.body.setLinearVelocity(V(d * 11, 2.6)); f.body.setAngularVelocity(-d * 3); f.wash5 = 1; const b = f.guest; count(s, 'floored'); say(s, 'floor56', { x: f.x - d, y: f.y, d }); if (b) { b.body.setType('dynamic'); b.body.setAwake(true); filter(b, 1, 65535 & ~256); out(s, b, 'evicted'); b.body.setLinearVelocity(V(d * 7, 6)); b.body.setAngularVelocity(-d * 6); } };
    return t => {
      if (!T.go) for (const b of s.bunnies) { if (!flying(b)) continue; const p = P(b); if (hypot(p.x - B.x, p.y - B.y) < R + b.r + 0.08) { T.go = t; s.stat.pressed = 1; say(s, 'unhook56', { x: B.x, y: B.y }); break; } }
      /* the chain, and never so long that the ball would go through what stands under it */
      let l = want(T.at); if (T.go) { const x = o.px + sin(T.a) * T.l; if (abs(x - o.x) < KIND.floor56.w / 2 + R) { const top = max(0, ...T.stack.map(f => f.y + H / 2)); l = min(l, (o.py - top - R * 0.98) / cos(T.a)); } } if (!T.go || T.deadT || abs(T.a) > 0.5 || abs(T.a) > 0.28 && T.a * T.w > 0 || T.l > l + 0.01 && abs(o.px + sin(T.a) * T.l - o.x) < KIND.floor56.w / 2 + R) T.l += clamp(l - T.l, -STEP * 12, STEP * 12);          // it is only let out or taken in while the ball is well clear of the tower
      if (T.go && !T.deadT) {
        const was = o.px + sin(T.a) * T.l; T.w += -(G / T.l) * sin(T.a) * STEP; T.a += T.w * STEP; if (abs(T.a) > o.back * rad) { T.a = clamp(T.a, -o.back * rad, o.back * rad); }
        const x = o.px + sin(T.a) * T.l, y = o.py - cos(T.a) * T.l, d = T.w > 0 ? 1 : -1, e = o.x - d * (KIND.floor56.w / 2 + R); if ((was - e) * d <= 0 && (x - e) * d > 0 || abs(x - o.x) < KIND.floor56.w / 2 + R - 0.02 && (x - o.x) * d < 0) { const f = T.stack.filter(f => abs(f.y - y) < H * 0.55).sort((a, b) => abs(a.y - y) - abs(b.y - y))[0]; if (f) { T.hitT = t; if (f.spec.iron56) { T.deadT = t; T.w = 0; count(s, 'clanged'); say(s, 'iron56', { x: e, y, d }); } else { strike(f, d, t); T.w = -T.w; } T.a = Math.asin(clamp((e - d * 0.01 - o.px) / T.l, -1, 1)); } }
        if (sin(T.a) * T.w > 0 && abs(T.w) < 0.02) T.w = 0; if (abs(T.w) > 1.2 && !(t - (T.whooT || -9) < 1.1) && abs(T.a) < 0.15) { T.whooT = t; say(s, 'whoo56', { x, y }); }
      }
      place(t);
      let y = H / 2; for (const f of T.stack) { if (f.y > y + 0.001) { f.v6y += 26 * STEP; const n = max(y, f.y - f.v6y * STEP); if (n === y) { if (f.v6y > 1) say(s, 'thunk56', { x: f.x, y: y - H / 2, v: f.v6y }); f.v6y = 0; } f.y = n; f.body.setTransform(V(f.x, n), 0); if (f.guest && !f.guest.out) f.guest.body.setTransform(V(f.x, n - H / 2 + 0.2 + f.guest.h / 2), 0); } y = f.y + H; }
      for (const f of F) if (f.goneT) { const v = f.body.getLinearVelocity(); if (!f.dead && t - f.goneT < 2) touching(f, u => { if (u.type === 'bot' && !u.out && !u.home56 && hypot(v.x, v.y) > 1.5 && out(s, u, 'crushed56')) say(s, 'flat5', { x: u.x, y: u.y }); }); if (!f.dead && t - f.goneT > 3.4) { say(s, 'gone5', { x: f.x, y: f.y }); s.kill(f, null, true); } }
    };
  });
  WAITS.push(s => { const T = s.x56 && s.x56.tower; if (!T || !T.go) return false; if (T.deadT) return s.t - T.deadT < 1; return live(s) && s.t - max(T.go, T.hitT || 0, T.winT || 0) < 5.2; });

  /* ---------------- something heavy ----------------
     Whatever has `crush56` flattens everybody close by when it comes down hard (that is how far, on either side), and whoever it rolls into. shake56: when it lands, the floor shakes (see the hair dryer) */
  SETS.push(s => {
    const watch = o => { o.wash5 = 1; o.vy56 = 0; o.v56 = 0; }; for (const o of s.items) if (o.spec.crush56) watch(o);
    s.crush56 = watch; if (!s.items.some(o => o.spec.crush56) && !got56(s, 'word') && !s.items.some(o => o.k === 'fly56') && !got56(s, 'limp') && !got56(s, 'rink')) return null;
    return t => { for (const o of s.items) {
      if (!o.spec.crush56 || o.dead || o.body.getType() !== 'dynamic') continue; const v = o.body.getLinearVelocity(), was = o.vy56 || 0, p = P(o), sp = o.v56 || 0; o.vy56 = v.y; o.v56 = hypot(v.x, v.y);
      const boom = () => { o.boomT56 = t; say(s, 'quake5', { x: p.x, y: p.y - o.h / 2, v: -was }); if (s.x56.dryer && o.spec.shake56 && !o.shook56) { o.shook56 = 1; s.x56.dryer.turn(t, 1); } for (const b of s.bots) { if (b.out || b.dead || b.safe56) continue; const q = P(b); if (o.k === 'vault56' && q.y > p.y + 0.2) continue; if (abs(q.x - p.x) < o.spec.crush56 && abs(q.y - p.y) < 1.5 && out(s, b, 'flattened')) say(s, 'flat5', { x: q.x, y: q.y }); } }, hard = was < -(o.spec.from56 || 4.5) && !(t - o.boomT56 < 0.3); let hit = hard && v.y > was + 2.5;
      if (sp > 1.1) touching(o, b => { if (b.type !== 'bot') return; if (hard) hit = true; if (b.out || b.dead || b.safe56 || !hard && b.walk56 || o.k === 'vault56' && (P(b).y > p.y + 0.2 || !hard && P(b).y > p.y - 0.4 && (P(b).x - p.x) * v.x < 0)) return;          /* a safe hurts whoever it runs into, and not whoever runs into it */ if (out(s, b, 'flattened')) { const q = P(b); say(s, 'flat5', { x: q.x, y: q.y }); filter(b, 1, 0); b.body.setLinearVelocity(V(v.x * 0.3, 2)); if (o.r) o.body.setLinearVelocity(V(v.x || sp * 0.9, v.y)); } });
      if (hit) boom();
    } };
  });

  /* ---------------- mushrooms on one root ----------------
     Stamp on one and it goes down by one, and the ones on either side of it come up by one. One that is down already stays down, and nothing happens. Some stand under a shelf, and whoever is on top of those does not want to go any higher */
  KIND.shroom56 = { mat: 'iron', w: 1.75, h: 0.5, x: 1 }; TOUGH.shroom56 = 1;
  X.shape.shroom56 = (body, f, w, h) => { const x = w / 2, y = h / 2; body.createFixture(new pl.Polygon([V(-x, -y), V(x, -y), V(x, -y * 0.2), V(x * 0.7, y * 0.75), V(x * 0.3, y), V(-x * 0.3, y), V(-x * 0.7, y * 0.75), V(-x, -y * 0.2)]), { ...f, friction: 0.9, restitution: 0.1 }); return 1; };
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: the first one, d: how far apart. H: how high each of them is now, 0 to 3. cov: { which: [robots] }, the ones under a shelf. base, step: how high the lowest is, and one more. y: the ground */
    shrooms56(o) { o.H.forEach((h, i) => { b.put('shroom56', o.x + i * o.d, o.y + o.base + h * o.step - 0.5, { fixed: true, with: { shroom56: i, aim: o.cov[i] ? 0 : 4 } }); if (o.cov[i]) o.cov[i].forEach((k, j, L) => b.bot(k, o.x + i * o.d + (j - (L.length - 1) / 2) * 0.86, o.y + o.base + h * o.step)); }); put56(c, 'shroom', o); return b; }
  }));
  SETS.push(s => {
    const o = got56(s, 'shroom'); if (!o) return null; const M = s.items.filter(q => q.k === 'shroom56').sort((a, b) => a.spec.shroom56 - b.spec.shroom56).map((q, i) => ({ q, i, h: o.H[i], top: o.y + o.base + o.H[i] * o.step, men: [] })), S = s.x56.shroom = { M, o }, at = h => o.y + o.base + h * o.step;
    for (const m of M) { m.q.body.setType('kinematic'); m.q.driven = 1; if (o.cov[m.i]) for (const b of s.bots) if (abs(b.x - m.q.x) < o.d / 2 && b.y > m.top) { m.men.push([b, b.x - m.q.x]); b.wash5 = 1; b.body.setType('static'); } }
    const stamp = (m, b, t) => { b.did56 = 1; const v = b.body.getLinearVelocity(); b.body.setLinearVelocity(V(clamp(v.x * 0.2, -1, 1) - 1.6, 5.4)); m.hitT = t; if (!m.h) { say(s, 'flatcap56', { x: m.q.x, y: m.top }); return; } m.h--; count(s, 'stamped'); s.stat.pressed = 1; say(s, 'stamp56', { x: m.q.x, y: m.top, n: m.i }); for (const j of [m.i - 1, m.i + 1]) if (M[j] && M[j].h < 3) { M[j].h++; M[j].upT = t; say(s, 'rise56', { x: M[j].q.x, y: M[j].top, h: M[j].h }); } };
    return t => {
      for (const m of M) {
        if (!o.cov[m.i]) for (const b of s.bunnies) { if (!flying(b) || b.did56) continue; const p = P(b); if (abs(p.x - m.q.x) < KIND.shroom56.w / 2 + b.r * 0.4 && p.y > m.top - 0.1 && p.y < m.top + b.r + 0.12 && (b.vy < -1.5 || b.slam)) { stamp(m, b, t); break; } }
        const to = at(m.h), d = to - m.top; if (abs(d) > 0.001) { const u = clamp(d, -STEP * 3.4, STEP * 2.6); m.top += u; m.q.body.setLinearVelocity(V(0, u / STEP)); m.q.y = m.top - 0.25; for (const [b, dx] of m.men) if (!b.out && !b.dead) b.body.setTransform(V(m.q.x + dx, m.top + b.h / 2), 0); } else m.q.body.setLinearVelocity(V(0, 0));
        if (o.cov[m.i] && m.h >= 3 && at(3) - m.top < 0.3) for (const [b] of m.men) if (out(s, b, 'squashed56')) say(s, 'squash56', { x: b.x, y: m.top });
      }
    };
  });
  WAITS.push(s => { const S = s.x56 && s.x56.shroom; return !!S && S.M.some(m => abs(S.o.y + S.o.base + m.h * S.o.step - m.top) > 0.01); });

  /* ---------------- lube, running downhill ----------------
     A bottle that has been knocked runs out along its own way down, and whatever stands on that has nothing to stand on any more. A tub at the bottom can have a lid that rolls out of the wall: the last one in shuts it behind him, and then nothing gets at them any more */
  TOOLS.push((b, c) => Object.assign(b, {
    /* B: { x, y, w, h, v: how fast it runs, path: [[x, y], ...] }. lid: { x0, x1, y, secs }: from where to where, how high, and how long after the last one is in */
    vault56(x, y, a) { b.lay('vault56', x - sin(a) * 0.685, y + cos(a) * 0.685, a); Object.assign(c.items[c.items.length - 1], { crush56: 1.5, from56: 4 }); return b; },
    slick56(o) { o.B.forEach((q, i) => b.knob56('bottle', q.x, q.y, { w: q.w || 0.9, h: q.h || 1.5, n: i })); if (o.lid) b.put('lid56', o.lid.x0 - (o.lid.x1 - o.lid.x0) / 2, o.lid.y, { w: o.lid.x1 - o.lid.x0, fixed: true, aim: 0 }); put56(c, 'slick', o); return b; }
  }));
  KIND.lid56 = { mat: 'iron', w: 2.8, h: 0.2, x: 1 }; TOUGH.lid56 = 1;
  HIT.bottle = (s, o, b, t) => { const Q = s.x56.slick.B[o.spec.n56]; if (Q.t0) return false; Q.t0 = t; count(s, 'squirted'); say(s, 'squirt56', { x: o.x, y: o.y, n: o.spec.n56 }); };
  SETS.push(s => {
    const o = got56(s, 'slick'); if (!o) return null; const S = s.x56.slick = { o, B: o.B.map(q => ({ ...q, t0: 0, s: 0, len: q.path.slice(1).reduce((d, p, i) => d + hypot(p[0] - q.path[i][0], p[1] - q.path[i][1]), 0) })) }; for (const b of s.bots) if (!b.spec.hpk || b.spec.hpk > 8) b.wash5 = 1; const D = o.lid, lid = s.items.find(q => q.k === 'lid56'); if (lid) { lid.body.setType('kinematic'); filter(lid, 1, 0); S.lid = 0; }
    const wet = (x, y) => { for (const q of S.B) { if (!q.t0) continue; let d = 0; for (let i = 1; i < q.path.length; i++) { const [ax, ay] = q.path[i - 1], [bx, by] = q.path[i], L = hypot(bx - ax, by - ay), k = ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / (L * L); if (k > -0.05 && k < 1.05 && d + k * L < q.s && abs((x - ax) * (by - ay) - (y - ay) * (bx - ax)) / L < 1.35) return true; d += L; } } return false; }; S.wet = wet;
    return t => {
      for (const q of S.B) if (q.t0 && q.s < q.len && t - q.t0 > 0.25) q.s = min(q.len, q.s + STEP * (q.v || 5.2));
      if (lid && !S.shutT) { const L = s.bots.filter(b => !b.out && !b.dead), low = u => { const p = P(u); return p.x > D.x0 - 0.1 && p.x < D.x1 + 0.1 && p.y < D.y - 0.15; }; if (L.length && L.every(low) && !s.items.some(u => u.k === 'vault56' && P(u).x < D.x1 + 0.7 && P(u).y < D.y + 1.6)) { S.inT = S.inT || t; if (t - S.inT > D.secs) { S.shutT = t; s.stat.shut56 = 1; say(s, 'lid56', { x: (D.x0 + D.x1) / 2, y: D.y }); filter(lid, 1, 65535); for (const b of L) { b.wash5 = 1; b.safe56 = 1; } } } else S.inT = 0; }
      if (S.shutT && S.lid < 1) { S.lid = min(1, S.lid + STEP * 5); const w = D.x1 - D.x0; lid.body.setTransform(V(D.x0 - w / 2 + w * S.lid, D.y + 0.1), 0); lid.x = D.x0 - w / 2 + w * S.lid; lid.y = D.y + 0.1; awake(s); }
      for (const l of [s.bots, s.items, s.bunnies]) for (const u of l) { if (u.dead || u.out || u.fixed || u.still || u.sling || u.inside) continue; const p = P(u); if (!wet(p.x, p.y - (u.h || u.r) / 2)) continue; if (u.type !== 'bunny') { u.body.setAwake(true); if (!u.slid56) { u.slid56 = t; say(s, 'slip56', { x: p.x, y: p.y, id: u.id }); } } touching(u, (w, k) => { if (w.fixed || w.type === 'ground') k.setFriction(0); }); }
    };
  });
  WAITS.push(s => { const S = s.x56 && s.x56.slick; return !!S && S.B.some(q => q.t0 && (q.s < q.len && s.t - q.t0 < 5 || s.t - q.t0 < 2)) || !!S && !!S.inT && !S.shutT; });

  /* ---------------- vegetables that have seen better days ----------------
     One hangs down beside every gap in a shelf. A little blue pill, and it stands up straight, right across the gap: whatever comes after that rolls over it. The bottle gives one pill a knock, the crate one ball a knock, for as long as there are any. The cold shower does what cold showers do, to all of them at once */
  KIND.limp56 = { mat: 'iron', w: 2.4, h: 0.4, x: 1 }; KIND.pill56 = { mat: 'soap', r: 0.24, x: 1 }; KIND.melon56 = { mat: 'bowl', r: 0.5, x: 1 }; TOUGH.limp56 = TOUGH.pill56 = TOUGH.melon56 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* V: { x, y, w, up }: the end it hangs by, how long it is, and whether it is standing already. It reaches to the left of x. pill, ball: { x, y, n, from: [x, y], v } */
    limp56(o) { o.V.forEach((q, i) => { const a = q.up ? 0 : PI / 2; c.items.push({ k: 'limp56', x: q.x - cos(a) * q.w / 2, y: q.y - 0.2 - sin(a) * q.w / 2, w: q.w, h: 0.4, a, seed: seed(c), fixed: true, limp56: i }); }); b.knob56('vial', o.pill.x, o.pill.y, { w: 1.1, h: 1.5, one: 1 }); b.knob56('crate', o.ball.x, o.ball.y, { w: 1.6, h: 1.2, one: 1 }); if (o.cold) b.knob56('cold', o.cold.x, o.cold.y, { w: 0.7, h: 1.0, one: 1 }); put56(c, 'limp', o); return b; }
  }));
  const drop56 = (s, L, k, t, extra) => { const q = s.addItem({ k, x: L.from[0], y: L.from[1], w: KIND[k].r * 2, h: KIND[k].r * 2, a: 0, seed: 3 + (s.stat.dropped56 || 0), ...extra }); count(s, 'dropped56'); q.body.setAwake(true); q.body.setAngularDamping(0); q.body.setLinearVelocity(V(L.v || 1.6, 0)); q.wash5 = 1; return q; };
  HIT.vial = (s, o, b, t) => { const Q = s.x56.limp; if (!Q.pills) { say(s, 'empty56', { x: o.x, y: o.y }); return; } Q.pills--; Q.pillT = t; Q.live.push(drop56(s, Q.o.pill, 'pill56', t)); say(s, 'pill56', { x: o.x, y: o.y }); };
  HIT.crate = (s, o, b, t) => { const Q = s.x56.limp; if (!Q.balls) { say(s, 'empty56', { x: o.x, y: o.y }); return; } Q.balls--; Q.ballT = t; const m = drop56(s, Q.o.ball, 'melon56', t, { crush56: 1.6, from56: 4, heavy: 0.5 }); s.crush56(m); Q.live.push(m); say(s, 'melon56', { x: o.x, y: o.y }); };
  HIT.cold = (s, o, b, t) => { const Q = s.x56.limp; Q.coldT = t; count(s, 'cooled'); say(s, 'cold56', { x: o.x, y: o.y, any: Q.V.some(q => q.up) }); for (const q of Q.V) if (q.up) { q.up = 0; q.t = t; } awake(s); };
  SETS.push(s => {
    const o = got56(s, 'limp'); if (!o) return null; const Q = s.x56.limp = { o, pills: o.pill.n, balls: o.ball.n, live: [], V: o.V.map((q, i) => ({ ...q, up: q.up || 0, t: -9, q: s.items.find(z => z.spec.limp56 === i), a: q.up ? 0 : PI / 2 })) }; for (const v of Q.V) v.q.body.setType('kinematic'); for (const b of s.bots) if (b.spec.hpk > 8) b.wash5 = 1;
    return t => {
      for (const v of Q.V) {
        if (!v.up) for (const p of Q.live) { if (p.k !== 'pill56' || p.dead) continue; const c0 = P(p); if (c0.y < v.y - 0.1 && c0.y > v.y - v.w - 0.2 && s.reach(v.q, c0.x, c0.y).d < 0.55) { v.up = 1; v.t = t; count(s, 'stiffened'); const c = P(p); say(s, 'stiff56', { x: c.x, y: c.y }); s.kill(p, null, true); break; } }
        const q = t - v.t, to = v.up ? 0 : PI / 2, k = v.up ? clamp(q / 0.45, 0, 1) : clamp(q / 0.6, 0, 1), a = q > 1.2 ? to : v.up ? PI / 2 * (1 - k) - 0.14 * sin(k * PI) * (k > 0.5 ? 1 : 0) : PI / 2 * k * k; if (a !== v.a) { v.a = a; v.q.body.setTransform(V(v.x - cos(a) * v.w / 2, v.y - 0.2 - sin(a) * v.w / 2), a); v.q.a = a; v.q.x = v.x - cos(a) * v.w / 2; v.q.y = v.y - 0.2 - sin(a) * v.w / 2; awake(s); }
      }
      for (const p of Q.live) { if (p.dead) continue; const c = P(p); if (p.k === 'pill56' && c.y < 1.2) { p.lowT = p.lowT || t; if (t - p.lowT > 0.7) { say(s, 'lost56', { x: c.x, y: c.y }); s.kill(p, null, true); } } if (hypot(p.body.getLinearVelocity().x, p.body.getLinearVelocity().y) > 0.2) p.moveT = t; }
    };
  });
  WAITS.push(s => { const Q = s.x56 && s.x56.limp; return !!Q && (Q.live.some(p => !p.dead && s.t - (p.moveT || s.t) < 0.4) || Q.V.some(v => s.t - v.t < 1.2)); });

  /* ---------------- a four-letter word ----------------
     Three letters stand, and the one in front comes and goes: hit a letter, and it flies up into the gap, and the one that was there goes home. Whatever the word says then is so.
     WALL there is a wall. BALL a ball comes out of the hatch, one every time. FALL the floor gives way, until the word is something else. CALL the phone rings, and whoever can hear it comes running, and goes home again after a while */
  KIND.brick56 = { mat: 'iron', w: 0.7, h: 2, x: 1 }; KIND.boards56 = { mat: 'iron', w: 3, h: 0.34, x: 1 }; TOUGH.brick56 = TOUGH.boards56 = 1; const FLY = 0.55;
  TOOLS.push((b, c) => Object.assign(b, {
    /* at: the middle of the gap. start: the letter that is in it. L: { letter: [x, y] } where they live. wall: [x, y, h]. trap: [x0, x1, y]. ball: { from, v }. phone: { x, y, x0, x1, secs } */
    word56(o) { for (const l in o.L) b.knob56('glyph', ...o.L[l], { w: 1.05, h: 1.1, one: 1, n: l, ghost: 1 }); if (o.wall) b.put('brick56', o.wall[0], o.wall[1], { h: o.wall[2], fixed: true }); if (o.trap) b.put('boards56', (o.trap[0] + o.trap[1]) / 2, o.trap[2] - 0.34, { w: o.trap[1] - o.trap[0], fixed: true }); put56(c, 'word', o); return b; }
  }));
  HIT.glyph = (s, o, b, t) => { const W = s.x56.word, l = o.spec.n56; if (W.cur === l || W.next === l || W.next) return false; W.prev = W.cur; W.cur = ''; W.next = l; W.t = t; W.leave(W.prev, t); count(s, 'spelled'); const v = b.body.getLinearVelocity(); b.body.setLinearVelocity(V(v.x * 0.35, v.y * 0.35)); say(s, 'glyph56', { x: o.x, y: o.y, l }); };
  SETS.push(s => {
    const o = got56(s, 'word'); if (!o) return null; const wall = s.items.find(q => q.k === 'brick56'), trap = s.items.find(q => q.k === 'boards56'), W = s.x56.word = { o, cur: o.start, next: '', prev: '', t: -9, wall, trap, wallUp: o.start === 'W' ? 1 : 0, balls: [] };
    if (wall) { if (o.start !== 'W') filter(wall, 1, 0); } for (const b of s.bots) { if (b.spec.hpk > 8) b.wash5 = 1; b.home56 = b.x; }
    W.leave = (l, t) => { if (l === 'W' && wall) { filter(wall, 1, 0); awake(s); say(s, 'wallgone56', { x: wall.x, y: wall.y }); } if (l === 'F' && trap) { W.openT = 0; filter(trap, 1, 65535); say(s, 'boards56', { x: trap.x, y: trap.y, shut: 1 }); } };
    const true56 = (l, t) => { say(s, 'word56', { x: o.at[0] + 1.6, y: o.at[1], l }); if (l === 'W' && wall) { filter(wall, 1, 65535); } if (l === 'F' && trap) { W.openT = t; filter(trap, 1, 0); awake(s); say(s, 'boards56', { x: trap.x, y: trap.y }); } if (l === 'B') { const q = drop56(s, o.ball, 'melon56', t, { crush56: 1.7, from56: 4, heavy: 0.6, bowl56: 1 }); s.crush56(q); W.balls.push(q); say(s, 'ballout56', { x: q.x, y: q.y }); } if (l === 'C') { W.ringT = t; count(s, 'rung56'); say(s, 'ring56', { x: o.phone.x, y: o.phone.y }); } };
    return t => {
      if (W.next && t - W.t > FLY) { W.cur = W.next; W.next = ''; W.setT = t; true56(W.cur, t); }
      W.wallUp = clamp(W.wallUp + (W.cur === 'W' ? 1 : -1) * STEP * 4, 0, 1);
      if (W.ringT) { const q = o.phone, on = t - W.ringT < q.secs, rows = s.bots.filter(b => !b.out && !b.dead && b.home56 > q.x0 && b.home56 < q.x1 && P(b).y < q.y + 1.2).sort((a, b) => a.home56 - b.home56); if (on && t - (W.dingT || -9) > 1.05) { W.dingT = t; say(s, 'ring56', { x: q.x, y: q.y, more: 1 }); } let busy = 0; rows.forEach((b, i) => { const to = on ? q.x + (i - (rows.length - 1) / 2) * 1.0 : b.home56, d = to - P(b).x, v = b.body.getLinearVelocity(); if (abs(d) > 0.06) { busy = 1; b.body.setAwake(true); b.body.setLinearVelocity(V(clamp(d * 8, -1, 1) * 3.1, v.y)); b.walk56 = t; } else if (b.walk56) { b.walk56 = 0; b.body.setLinearVelocity(V(0, v.y)); } }); if (!on && !busy) W.ringT = 0; if (!on && !W.homeT) { W.homeT = t; say(s, 'hangup56', { x: q.x, y: q.y }); } if (on) W.homeT = 0; }
    };
  });
  WAITS.push(s => { const W = s.x56 && s.x56.word; return !!W && (!!W.next || s.t - (W.setT || -9) < 1.3 || W.balls.some(b => !b.dead && b.v56 > 0.35)); });

  /* ---------------- curling ----------------
     Stones run along the ice until they run out of steam, and rough frost takes it out of them in no time. Whoever slides over frost sweeps it away, and it takes the speed out of her as well. When one stone runs into another it stops right there, and the other one goes on in its place. Your stone (the one with the bunny on it) at rest on the button, and down comes the scoreboard */
  KIND.stone56 = { mat: 'iron', w: 1.1, h: 0.66, x: 1 }; TOUGH.stone56 = 1; const CELL = 0.2;
  TOOLS.push((b, c) => Object.assign(b, {
    /* y: how high the ice is, x0 and x1: where it begins and ends. tee: the button, R: how far off still counts. S: [x, mine]. frost: [[x0, x1], ...] */
    rink56(o) { o.S.forEach(([x, mine]) => b.put('stone56', x, o.y, { fixed: true, with: { mine56: mine, aim: mine ? 5 : 1 } })); put56(c, 'rink', o); return b; }
  }));
  SETS.push(s => {
    const o = got56(s, 'rink'); if (!o) return null; const S = s.items.filter(q => q.k === 'stone56').map(q => ({ q, x: q.x, v: 0, mine: q.spec.mine56 })), R = s.x56.rink = { o, S, F: {}, left: 0 }, W = KIND.stone56.w; for (const [a, z] of o.frost) for (let x = a; x < z - 0.01; x += CELL) { R.F[round(x / CELL)] = 1; } for (const u of S) { u.q.body.setType('kinematic'); u.q.driven = 1; } for (const b of s.bots) if (b.spec.hpk > 8) b.wash5 = 1; const board = s.items.find(q => q.spec.held56); if (board) board.body.setType('static'); R.board = board;
    return t => {
      for (const b of s.bunnies) {
        if (!flying(b)) continue; const p = P(b), v = b.body.getLinearVelocity(); if (p.x > o.x0 && p.x < o.x1 && p.y - o.y < b.r + 0.09 && p.y > o.y) { if (v.y > 0.4 && b.was13 < 0.1) b.body.setLinearVelocity(V(v.x, v.y * 0.25));          /* wet ice: nobody bounces much */ const a = round((p.x - b.r * 0.9) / CELL), z = round((p.x + b.r * 0.9) / CELL); let n = 0; for (let i = a; i <= z; i++) if (R.F[i]) { R.F[i] = 0; n++; } if (n) { b.brush56 = 1; count(s, 'swept56'); b.body.setLinearVelocity(V(v.x * Math.pow(0.86, n), min(v.y, 0.4))); if (t - (R.brushT || -9) > 0.07) { R.brushT = t; say(s, 'sweep56', { x: p.x, y: o.y }); } } }
        b.was13 = v.y; for (const u of S) { if (u.gone || b.brush56 || b.stone56 === u || abs(p.x - u.x) > W / 2 + b.r + 0.12 || s.reach(u.q, p.x, p.y).d > b.r + 0.07) continue; b.stone56 = u; const d = p.x < u.x ? 1 : -1, k = max(0, (b.vx - u.v) * d), e = min(13.5, 2.22 * Math.sqrt(mass(b) * k)); if (e > 0.5) { u.v += e * d; b.body.setLinearVelocity(V(-d * 2.4, 3)); count(s, 'curled'); say(s, 'curl56', { x: p.x, y: p.y, v: e }); } }
      }
      const L = S.filter(u => !u.gone).sort((a, b) => a.x - b.x); for (let i = 0; i + 1 < L.length; i++) { const a = L[i], b = L[i + 1]; if (b.x - a.x < W + 0.02 && a.v > b.v) { const v = a.v; a.v = b.v; b.v = v * 0.985; b.x = max(b.x, a.x + W + 0.02); say(s, 'clack5', { x: a.x, y: o.y + 0.4, v: v / 4 }); if (v > 1) s.stat.struck56 = (s.stat.struck56 || 0) + 1; } }
      for (const u of S) {
        if (u.gone) continue; if (u.v) { const rough = R.F[round(u.x / CELL)] ? 1 : 0, dec = (rough ? 17 : 1.15) * STEP; if (rough && t - (R.gritT || -9) > 0.1) { R.gritT = t; say(s, 'grit56', { x: u.x, y: o.y }); } u.v = abs(u.v) <= dec ? 0 : u.v - Math.sign(u.v) * dec; if (t - (u.rumT || -9) > 0.35 && abs(u.v) > 1) { u.rumT = t; say(s, 'glide56', { x: u.x, y: o.y, v: abs(u.v) }); } } u.x += u.v * STEP; if (u.x < o.x0 + W / 2) { u.x = o.x0 + W / 2; u.v = 0; }
        if (u.x > o.x1 + 0.1) { u.gone = t; u.q.fixed = false; u.q.body.setType('dynamic'); u.q.spec = { ...u.q.spec, crush56: 1.1, from56: 3 }; s.crush56(u.q); u.q.body.setAwake(true); u.q.body.setLinearVelocity(V(max(2, u.v), 0)); say(s, 'over56', { x: u.x, y: o.y, mine: u.mine }); continue; }
        if (abs(u.v) > 1) for (const b of s.bots) { const c = P(b); if (!b.out && !b.dead && abs(c.x - u.x) < W / 2 + b.w / 2 + 0.05 && abs(c.y - o.y) < 0.9 && out(s, b, 'curled over')) { say(s, 'flat5', { x: c.x, y: c.y }); filter(b, 1, 0); b.body.setLinearVelocity(V(u.v * 0.6, 5)); } }
        u.q.body.setLinearVelocity(V((u.x - P(u.q).x) / STEP, 0)); u.q.x = u.x;
      }
      const m = S.find(u => u.mine && !u.gone && u.v === 0 && abs(u.x - o.tee) < o.R); if (m && !R.doneT) { R.restT = R.restT || t; if (t - R.restT > 0.35) { R.doneT = t; s.stat.button56 = 1; say(s, 'button56', { x: m.x, y: o.y }); } } else if (!m) R.restT = 0;
      if (R.doneT && !R.fellT && t - R.doneT > 0.5) { R.fellT = t; if (board) { board.fixed = false; board.body.setType('dynamic'); board.body.setAwake(true); say(s, 'snap', { x: board.x, y: board.y + board.h / 2 }); } }
    };
  });
  WAITS.push(s => { const R = s.x56 && s.x56.rink; return !!R && (R.S.some(u => !u.gone && u.v) || R.restT && !R.doneT || R.doneT && s.t - R.doneT < 2.4 || R.S.some(u => u.gone && s.t - u.gone < 1.6)); });

  /* ---------------- a hair dryer and what is in the freezer ----------------
     It blows at one block of ice at a time, and whatever is frozen into that comes loose. A knock on the dryer itself turns it on to the next block, clockwise, and so does the pedal, and so does anything heavy enough to shake the floor. It does nothing at all until somebody has switched it on. Melt the wrong one, and it gets wet, and that is that */
  KIND.vault56 = { mat: 'iron', w: 1.5, h: 1.35, x: 1 }; TOUGH.vault56 = 1; KIND.frost56 = { mat: 'glass', w: 1.5, h: 1.5, still: true, x: 1 }; KIND.lump56 = { mat: 'iron', w: 1.1, h: 0.9, x: 1 }; TOUGH.frost56 = TOUGH.lump56 = 1; const MELT = 1.5;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: the dryer. B: the blocks, in the order in which it comes round to them, { x, y, w, h, what, secs }, what: ball, weight, bucket or junk, secs: how long it takes to melt. at: the first one. pedal: [x, y, w]. on: [x, y], its switch */
    dryer56(o) {
      b.knob56('dryer', o.x, o.y, { r: 0.72, one: 1 }); b.knob56('power', ...o.on, { w: 0.6, h: 0.9, one: 1, aim: 5 }); if (o.pedal) b.knob56('pedal', o.pedal[0], o.pedal[1], { w: o.pedal[2], h: 0.24, aim: 0 });
      o.B.forEach((q, i) => { const w = q.w || 1.5, h = q.h || 1.5; if (q.what === 'ball') c.items.push({ k: 'melon56', x: q.x, y: q.y, w: 1, h: 1, a: 0, seed: seed(c), fixed: true, froz56: i, crush56: 0.4, from56: 9, heavy: 0.5 }); if (q.what === 'weight') c.items.push({ k: 'lump56', x: q.x, y: q.y, w: 1.2, h: 0.95, a: 0, seed: seed(c), fixed: true, froz56: i, crush56: q.reach || 1.9, from56: 4, shake56: q.quiet ? 0 : 1 }); c.items.push({ k: 'frost56', x: q.x, y: q.y, w, h, a: 0, seed: seed(c), frost56: i, what56: q.what }); }); put56(c, 'dryer', o); return b;
    }
  }));
  HIT.dryer = (s, o, b, t) => { const v = b.body.getLinearVelocity(); b.body.setLinearVelocity(V(-abs(v.x) * 0.3, max(1.5, v.y * 0.3))); s.x56.dryer.turn(t); }; HIT.pedal = (s, o, b, t) => { s.x56.dryer.turn(t); };
  HIT.power = (s, o, b, t) => { const D = s.x56.dryer; if (D.on || D.wet) return false; D.on = t; o.down = true; b.body.setLinearVelocity(V(-2.2, -1)); say(s, 'dryer56', { x: o.x, y: o.y }); };
  SETS.push(s => {
    const o = got56(s, 'dryer'); if (!o) return null; const D = s.x56.dryer = { o, at: o.at || 0, on: 0, heat: o.B.map(() => 0), B: o.B.map((q, i) => ({ ...q, i, ice: s.items.find(z => z.spec.frost56 === i), in: s.items.find(z => z.spec.froz56 === i) })), a: 0, turnT: -9 }, aim = i => atan2(o.B[i].y - o.y, o.B[i].x - o.x); D.a = aim(D.at); for (const b of s.bots) if (b.spec.hpk > 8) b.wash5 = 1; const pedal = s.items.find(q => q.spec.is56 === 'pedal');
    D.turn = (t, by) => { if (D.wet || t - D.turnT < 0.35) return; D.at = (D.at + 1) % D.B.length; D.turnT = t; count(s, 'turned56'); say(s, 'dryturn56', { x: o.x, y: o.y, by: by ? 1 : 0 }); };
    return t => {
      let d = aim(D.at) - D.a; while (d > PI) d -= TAU; while (d < -PI) d += TAU; D.a += clamp(d, -STEP * 7, STEP * 7);
      if (pedal) touching(pedal, u => { if (u.k === 'melon56' && !u.fixed && !u.trod56) { u.trod56 = t; pedal.hitT56 = t; D.turn(t, 1); } });
      if (!D.on || D.wet || abs(d) > 0.12 || t - D.on < 0.3) return; const q = D.B[D.at]; if (!q.ice || q.ice.dead) return; q.hot = t; D.heat[q.i] += STEP; q.ice.melt56 = D.heat[q.i] / (q.secs || MELT); if (t - (D.dripT || -9) > 0.22) { D.dripT = t; say(s, 'drip56', { x: q.x, y: q.y - (q.h || 1.5) / 2 }); }
      if (D.heat[q.i] < (q.secs || MELT)) return; const ice = q.ice; say(s, 'thaw56', { x: q.x, y: q.y, what: q.what }); s.kill(ice, null); count(s, 'thawed'); if (q.in) { q.in.fixed = false; q.in.body.setType('dynamic'); q.in.body.setAwake(true); q.in.loose56 = t; } awake(s); if (q.what === 'bucket') { D.wet = t; say(s, 'fizz56', { x: o.x, y: o.y }); }
    };
  });
  WAITS.push(s => { const D = s.x56 && s.x56.dryer; if (!D || !D.on) return false; const q = D.B[D.at]; return !D.wet && q.ice && !q.ice.dead && live(s) || D.B.some(q => q.in && !q.in.dead && q.in.loose56 && s.t - q.in.loose56 < 2.2) || !!D.wet && s.t - D.wet < 1; });

  /* ---------------- a fuse ----------------
     Shocker's spark lights it wherever he lets it off, and it burns from there both ways, always at the same speed. At the end of it is a charge, under one of the two legs that hold up something very heavy. Both legs at once, and it comes straight down. One before the other, and it tips over to that side, jams, and is the best roof anybody could wish for. A wet stretch puts it out */
  KIND.safe56 = { mat: 'iron', w: 6.6, h: 1.5, x: 1 }; KIND.leg56 = { mat: 'iron', w: 0.9, h: 2.2, x: 1 }; TOUGH.safe56 = TOUGH.leg56 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: the middle of what they hold up, w: how wide, y: how high the legs are. F: { P: [[x, y], ...], from, to: 'L', 'R' or something else that goes off, wet: [[from, to], ...] measured along it }. speed, tol: how fast it burns, and how close together is still together */
    fuse56(o) { b.put('leg56', o.x - o.w / 2 + 0.6, 0, { h: o.y, fixed: true, with: { leg56: 'L' } }); b.put('leg56', o.x + o.w / 2 - 0.6, 0, { h: o.y, fixed: true, with: { leg56: 'R' } }); b.put('safe56', o.x, o.y, { w: o.w, h: o.h || 1.5, fixed: true }); for (const [x, y] of o.aim || []) b.knob56('spot', x, y, { r: 0.3, ghost: 1, aim: 4 }); put56(c, 'fuse', o); return b; }
  }));
  HIT.spot = () => false;
  SETS.push(s => {
    const o = got56(s, 'fuse'); if (!o) return null; const U = s.x56.fuse = { o, F: o.F.map(f => { const L = [0]; for (let i = 1; i < f.P.length; i++) L.push(L[i - 1] + hypot(f.P[i][0] - f.P[i - 1][0], f.P[i][1] - f.P[i - 1][1])); return { ...f, L, len: L[L.length - 1], fires: [] }; }), boom: {}, a: 0 }, slab = s.items.find(q => q.k === 'safe56'), legs = s.items.filter(q => q.k === 'leg56'); U.slab = slab; U.y0 = slab.y; for (const b of s.bots) if (b.spec.hpk > 8) b.wash5 = 1;
    U.point = (f, d) => { let i = 1; while (i < f.L.length - 1 && f.L[i] < d) i++; const k = clamp((d - f.L[i - 1]) / (f.L[i] - f.L[i - 1] || 1), 0, 1); return [f.P[i - 1][0] + (f.P[i][0] - f.P[i - 1][0]) * k, f.P[i - 1][1] + (f.P[i][1] - f.P[i - 1][1]) * k]; };
    const burnt = (f, d) => f.fires.some(q => d > q.a - 0.01 && d < q.b + 0.01), wet = (f, d) => (f.wet || []).some(([a, z]) => d > a && d < z);
    U.light = (x, y, t, R = 1.25) => { let best = null; for (const f of U.F) for (let i = 1; i < f.P.length; i++) { const [ax, ay] = f.P[i - 1], [bx, by] = f.P[i], L = f.L[i] - f.L[i - 1], k = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / (L * L || 1), 0, 1), d = hypot(ax + (bx - ax) * k - x, ay + (by - ay) * k - y), at = f.L[i - 1] + L * k; if (d < R && (!best || d < best.d) && !burnt(f, at) && !wet(f, at)) best = { f, d, at, x: ax + (bx - ax) * k, y: ay + (by - ay) * k }; } if (!best) return false; best.f.fires.push({ a: best.at, b: best.at, ga: 1, gb: 1, t }); count(s, 'lit7'); say(s, 'fuse56', { x: best.x, y: best.y, fx: x, fy: y }); return true; };
    const end = (id, t, x, y) => { if (!id || U.boom[id]) return; U.boom[id] = t; say(s, 'bang56', { x, y, id }); const g = legs.find(q => q.spec.leg56 === id); if (g) { g.goneT = t; s.kill(g, null, true); } };
    return t => {
      for (const b of s.bunnies) if (b.k === 'zip' && b.powT && !b.lit56 && !b.dead) { b.lit56 = 1; const p = P(b); if (!U.light(p.x, p.y, t)) say(s, 'miss56', { x: p.x, y: p.y }); }
      let on = 0; for (const f of U.F) for (const q of f.fires) { const d = o.speed * STEP; if (q.ga) { on = 1; const z = q.a - d; if (z <= 0) { q.a = 0; q.ga = 0; end(f.from, t, ...f.P[0]); } else if (wet(f, z)) { q.ga = 0; say(s, 'fizzle56', { x: U.point(f, z)[0], y: U.point(f, z)[1] }); } else if (f.fires.some(r => r !== q && z < r.b && z > r.a)) q.ga = 0; else q.a = z; } if (q.gb) { on = 1; const z = q.b + d; if (z >= f.len) { q.b = f.len; q.gb = 0; end(f.to, t, ...f.P[f.P.length - 1]); } else if (wet(f, z)) { q.gb = 0; say(s, 'fizzle56', { x: U.point(f, z)[0], y: U.point(f, z)[1] }); } else if (f.fires.some(r => r !== q && z > r.a && z < r.b)) q.gb = 0; else q.b = z; } }
      U.on = on; if (on && t - (U.hissT || -9) > 0.3) { U.hissT = t; say(s, 'hiss56', { x: 14, y: 5 }); }
      const l = U.boom.L, r = U.boom.R; if ((l || r) && !U.fate && (l && r || t - (l || r) > o.tol)) { U.fate = l && r && abs(l - r) <= o.tol ? 'flat' : (r || 1e9) < (l || 1e9) ? 'right' : 'left'; U.fateT = t; if (U.fate !== 'flat') say(s, 'jam56', { x: slab.x, y: slab.y }); }
      if (U.fateT && !U.stillT) { const q = t - U.fateT; if (U.fate === 'flat') { const y = max(slab.h / 2 + 0.05, U.y0 - 13 * q * q); slab.body.setTransform(V(slab.x, y), 0); slab.y = y; if (y <= slab.h / 2 + 0.051) { U.stillT = t; say(s, 'quake5', { x: slab.x, y: 0, v: 12 }); s.stat.dropped = 1; for (const b of s.bots) { const p = P(b); if (abs(p.x - slab.x) < slab.w / 2 && out(s, b, 'flattened')) say(s, 'flat5', { x: p.x, y: p.y }); } } } else { const e = U.fate === 'left' ? 1 : -1, k = clamp(q / 0.5, 0, 1), a = e * 0.22 * k * k; slab.body.setTransform(V(slab.x - e * 0.1 * k, U.y0 - 0.55 * k * k), a); slab.a = a; slab.y = U.y0 - 0.55 * k * k; slab.x += 0; if (k >= 1) { U.stillT = t; s.stat.jammed = 1; } } }
    };
  });
  WAITS.push(s => { const U = s.x56 && s.x56.fuse; return !!U && (!!U.on || !!U.fateT && s.t - U.fateT < 1.6 || !U.fate && (!!U.boom.L || !!U.boom.R)); });

  /* ---------------- a ball on a hose ----------------
     Every stroke of the pump makes it one size bigger, wherever it is by then. It goes through a hole that is bigger than it is and lies in one that is smaller. Bigger than the room it is in, and nobody else has any room. leak: how long it takes to lose a size again */
  KIND.ball56 = { mat: 'rubber', r: 0.38, x: 1 }; TOUGH.ball56 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: where it lies. R: its sizes. rooms: { x0, x1, y0, y1, need: which size fills it }. pump: [x, y]. lost: below this it is gone */
    ball56(o) { c.items.push({ k: 'ball56', x: o.x, y: o.y + o.R[o.n || 0], w: 2 * o.R[o.n || 0], h: 2 * o.R[o.n || 0], a: 0, seed: seed(c), ball56: 1, aim: 5 }); b.knob56('pump', o.pump[0], o.pump[1], { w: 1.3, h: 0.5, aim: 5, one: 1 }); put56(c, 'ball', o); return b; }
  }));
  HIT.pump = (s, o, b, t) => { const B = s.x56.ball; if (b.vy > 1 && P(b).y < o.y) return false; count(s, 'pumped'); if (B.lostT || B.n >= B.o.R.length - 1) { say(s, 'pump56', { x: o.x, y: o.y, none: 1 }); if (!B.lostT && !B.popT && !B.inside(t)) { B.popT = t; say(s, 'pop56', { x: B.q.x, y: B.q.y }); s.kill(B.q, null, true); B.lostT = t; } return; } B.n++; B.nT = t; say(s, 'pump56', { x: o.x, y: o.y, n: B.n }); };
  SETS.push(s => {
    const o = got56(s, 'ball'); if (!o) return null; const q = s.items.find(z => z.spec.ball56), B = s.x56.ball = { o, q, n: o.n || 0, r: o.R[o.n || 0], nT: 0 }; q.body.setType('static'); q.driven = 1; q.body.setAngularDamping(0.6); q.body.setSleepingAllowed(false);
    const size = r => { B.r = r; for (let f = q.body.getFixtureList(); f;) { const n = f.getNext(); q.body.destroyFixture(f); f = n; } q.body.createFixture(new pl.Circle(r), { density: 1.1 / (r * r) / PI, friction: 0.7, restitution: 0.22 }); q.r = r; q.w = q.h = 2 * r; }; size(B.r); if (o.room) for (const b of s.bots) b.wash5 = 1;
    B.inside = () => { const p = P(q); return o.rooms.find(m => p.x > m.x0 && p.x < m.x1 && p.y > m.y0 && p.y < m.y1); };
    return t => {
      if (B.lostT) return; const p = P(q);
      if (!B.go) for (const b of s.bunnies) { if (!flying(b)) continue; const c = P(b); if (hypot(c.x - p.x, c.y - p.y) < B.r + b.r + 0.07) { B.go = t; b.did56 = 1; b.body.setLinearVelocity(V(-2.5, 2)); s.stat.pressed = 1; q.body.setType('dynamic'); q.body.setAwake(true); q.body.setLinearVelocity(V(o.v || 2.6, 0)); say(s, 'boing56', { x: p.x, y: p.y }); break; } }
      if (B.go && t - B.go < 0.3) { const v = q.body.getLinearVelocity(); q.body.setLinearVelocity(V(o.v || 2.6, v.y)); }          /* however hard she was hit, she sets off at the same pace */
      if (o.leak && B.go && B.n > 0 && t - max(B.nT, B.go) > o.leak) { B.n--; B.nT = t; say(s, 'leak56', { x: p.x, y: p.y, n: B.n }); }
      const to = o.R[B.n]; if (abs(to - B.r) > 0.004) { const r = B.r + clamp(to - B.r, -STEP * 1.5, STEP * 3); if (s.n % 3 === 0 || abs(r - to) < 0.004) size(r); }
      const m = B.inside(); if (m && B.n >= m.need && B.r > o.R[m.need] - 0.06) for (const b of s.bots) { const c = P(b); if (c.x > m.x0 && c.x < m.x1 && c.y > m.y0 && c.y < m.y1 && out(s, b, 'squeezed')) say(s, 'squeeze56', { x: c.x, y: c.y }); }
      if (p.y < o.lost && !B.lostT || p.x > 26) { B.lostT = t; say(s, 'down56', { x: p.x, y: p.y }); s.kill(q, null, true); }
      const v = q.dead ? null : q.body.getLinearVelocity(); if (v && hypot(v.x, v.y) > 0.25) B.moveT = t;
    };
  });
  WAITS.push(s => { const B = s.x56 && s.x56.ball; return !!B && !B.lostT && !!B.go && (s.t - (B.moveT || -9) < 0.5 || s.t - B.nT < 1.2 || !!B.o.leak && B.n > 0 && live(s)); });

  /* ---------------- a limb with a basket on it ----------------
     Somebody sits in a basket at the end of a limp old limb. The crank pulls it down, a notch at a time (somebody heavy cranks two), and after the last notch it starts again. Let go of it, and off they fly: the further down it was, the further they go. Two limbs on one rope, and one goes up as the other comes down.
     The chipper takes whoever lands in it, as soon as it is running. Whoever lands anywhere else has got away with it: they were wearing helmets */
  TOOLS.push((b, c) => Object.assign(b, {
    /* L: [{ x, y, len, at: the notch it starts in, X: where they come down from each notch, peg: [x, y], men: [kinds] }]. crank: [x, y]. link: both on one rope. chip: { x0, x1, y, on } */
    limb56(o) {
      o.L.forEach((q, i) => { b.knob56('peg', ...q.peg, { r: 0.42, one: 1, n: i, aim: 4 }); const [x, y] = tip56(q, q.at || 0); q.men.forEach((k, j) => b.bot(k, x + (j - (q.men.length - 1) / 2) * 0.86, y - 0.1, { hpk: 3 })); for (const z of c.bots.slice(-q.men.length)) z.limb56 = i; }); b.knob56('crank', ...o.crank, { r: 0.62, one: 1, aim: 5 });
      const h = o.chip, m = (h.x0 + h.x1) / 2; b.knob56('chipper', m, h.y / 2, { w: h.x1 - h.x0 + 0.5, h: h.y, aim: h.on ? 0 : 4, one: 1 }); for (const [x, e] of [[h.x0, -1], [h.x1, 1]]) { const P = [[x, h.y], [x + e * 0.14, h.y], [x + e * 0.4, h.y + 1], [x + e * 0.26, h.y + 1]]; b.land('tin', e < 0 ? P.reverse() : P); } put56(c, 'limb', o); return b;
    }
  }));
  const NOTCH = 4, bend56 = n => -(8 + 10.5 * n) * rad, tip56 = Sim.tip56 = (q, n) => { const a = bend56(n); return [q.x + cos(a) * q.len, q.y + sin(a) * q.len]; }; Sim.bend56 = bend56;
  HIT.crank = (s, o, b, t) => { const T = s.x56.limb, k = b.k === 'clod' ? 2 : 1; T.n = (T.n + k) % (NOTCH + 1); T.crankT = t; T.turns += k; count(s, 'cranked'); say(s, 'crank56', { x: o.x, y: o.y, n: T.n, k }); };
  HIT.peg = (s, o, b, t) => { const T = s.x56.limb, L = T.L[o.spec.n56]; if (L.flyT) return false; L.flyT = t; L.from = L.n; count(s, 'let go'); say(s, 'letgo56', { x: L.tip[0], y: L.tip[1], n: L.n }); };
  HIT.chipper = (s, o, b, t) => { const T = s.x56.limb; if (T.on) { const v = b.body.getLinearVelocity(); b.body.setLinearVelocity(V(v.x * 0.4, 6)); return false; } T.on = t; count(s, 'started'); say(s, 'chipper56', { x: o.x, y: o.y }); };
  SETS.push(s => {
    const o = got56(s, 'limb'); if (!o) return null; const T = s.x56.limb = { o, n: o.L[0].at || 0, on: o.chip.on ? 1e-6 : 0, turns: 0, L: o.L.map((q, i) => ({ ...q, i, n: q.at || 0, a: bend56(q.at || 0), tip: tip56(q, q.at || 0), men: s.bots.filter(b => b.spec.limb56 === i), flyT: 0 })) }; const h = o.chip;
    for (const L of T.L) for (const b of L.men) { b.wash5 = 1; b.off56 = b.x - L.tip[0]; b.body.setType('kinematic'); }
    return t => {
      if (!T.on) for (const b of s.bunnies) { if (!flying(b)) continue; const p = P(b); if (p.x > h.x0 && p.x < h.x1 && p.y < h.y + 1.3 && p.y > h.y - 0.1) { T.on = t; count(s, 'started'); say(s, 'chipper56', { x: p.x, y: h.y }); b.body.setLinearVelocity(V(-1.5, 7)); break; } }          /* she has fallen in from above: that starts it as well, and it spits her out */
      for (const L of T.L) {
        if (!L.flyT) { L.n = L.i ? NOTCH - T.n : T.n; const to = bend56(L.n), d = clamp(to - L.a, -STEP * 1.5, STEP * 3); L.a += d; L.tip = [L.x + cos(L.a) * L.len, L.y + sin(L.a) * L.len]; for (const b of L.men) if (!b.out) b.body.setLinearVelocity(V((L.tip[0] + b.off56 - P(b).x) / STEP, (L.tip[1] - 0.1 + b.h / 2 - P(b).y) / STEP)); continue; }
        const q = t - L.flyT; L.a = bend56(L.from) + (0.3 - bend56(L.from)) * (q < 0.12 ? q / 0.12 : 1) + (q > 0.12 ? 0.35 * Math.exp(-(q - 0.12) * 2.2) * sin((q - 0.12) * 17) - 0.42 * (1 - Math.exp(-(q - 0.12) * 1.6)) : 0); L.tip = [L.x + cos(L.a) * L.len, L.y + sin(L.a) * L.len];
        if (!L.gone) { L.gone = t; const f = 64 * rad; L.men.forEach((b, j) => { if (b.out) return; const p = P(b), dx = L.X[L.from] + (j - (L.men.length - 1) / 2) * 0.86 - p.x, dy = h.y + 0.3 - p.y, v = Math.sqrt(13 * dx * dx / (2 * cos(f) * cos(f) * (dx * Math.tan(f) - dy))); b.body.setType('dynamic'); b.body.setAwake(true); b.body.setLinearVelocity(V(cos(f) * v, sin(f) * v)); b.body.setAngularVelocity(-5); b.fly56 = t; }); }
        for (const b of L.men) {
          if (b.out || b.dead) continue; const p = P(b), inn = p.x > h.x0 - 0.05 && p.x < h.x1 + 0.05 && p.y < h.y + 1 && p.y > h.y - 0.2; if (inn && !b.in56) { b.in56 = t; if (!T.on) say(s, 'hopper56', { x: p.x, y: p.y, id: b.id }); }
          if (b.in56 && T.on && t - max(b.in56, T.on) > 0.3 + (b.id % 3) * 0.16 && inn && out(s, b, 'chipped')) say(s, 'chipped56', { x: p.x, y: h.y, x1: h.x1 }); if (!b.in56 && !b.away56 && t - b.fly56 > 1.4 && hypot(b.body.getLinearVelocity().x, b.body.getLinearVelocity().y) < 0.4) { b.away56 = t; say(s, 'away56', { x: p.x, y: p.y, id: b.id }); }
        }
      }
    };
  });
  WAITS.push(s => { const T = s.x56 && s.x56.limb; return !!T && (s.t - (T.crankT || -9) < 0.7 || T.L.some(L => L.flyT && L.men.some(b => !b.out && !b.dead && (b.in56 ? T.on : !b.away56 && s.t - L.flyT < 6)))); });

  /* ---------------- lost in a hedge ----------------
     They walk on until they bump into something, and then they turn round. Where the floor has a hole in it, they go down it. Whenever the bell rings, everybody turns round, wherever he is; the first time it only wakes them up. At one end of the bottom there is a way out, and at the other end lives a bear */
  TOOLS.push((b, c) => Object.assign(b, {
    /* F: the floors from the bottom up, { y, holes: [[from, to], ...] }, all of them from x0 to x1, H: how high each is. men: [[floor, x, which way, how many], ...]. bear: which side, -1 or 1. bell: [x, y]. v, gap: how fast they go, and how far apart */
    bush56(o) {
      const { x0, x1, F, H } = o, T = F[F.length - 1].y + H; b.land('lawn', [[x0 - 0.4, 0], [x0 - 0.4, F[0].y], [x1 + 0.4, F[0].y], [x1 + 0.4, 0]]);
      for (const f of F.slice(1)) { let x = x0; for (const [a, z] of [...f.holes, [x1, x1]]) { if (a - x > 0.2) b.land('lawn', [[x, f.y - 0.28], [x, f.y], [a, f.y], [a, f.y - 0.28]]); x = z; } }
      b.land('lawn', [[x0 - 0.4, T], [x0 - 0.4, T + 0.4], [x1 + 0.4, T + 0.4], [x1 + 0.4, T]]); for (const [x, e] of [[x0 - 0.4, -1], [x1, 1]]) { const y = e === o.bear ? 0 : F[0].y + 1.15; b.land('lawn', [[x, y], [x, T], [x + 0.4, T], [x + 0.4, y]]); }
      o.men.forEach(([f, x, d, n], g) => { for (let i = 0; i < n; i++) { b.bot('mini', x - d * i * o.gap, F[f].y, { hpk: 3 }); c.bots[c.bots.length - 1].bush56 = [f, d, g]; } }); b.knob56('bell', ...o.bell, { r: 0.6, aim: 6 }); put56(c, 'bush', o); return b;
    }
  }));
  HIT.bell = (s, o, b, t) => { const W = s.x56.bush, v = b.body.getLinearVelocity(); b.body.setLinearVelocity(V(-abs(v.x) * 0.3 - 1, max(2, v.y * 0.3))); W.rings++; W.ringT = t; count(s, 'rang'); say(s, 'bell56', { x: o.x, y: o.y, first: W.go ? 0 : 1 }); if (!W.go) { W.go = t; return; } for (const m of W.M) if (!m.end) { m.d = -m.d; m.turnT = t; } };
  SETS.push(s => {
    const o = got56(s, 'bush'); if (!o) return null; const W = s.x56.bush = { o, go: 0, rings: 0, M: s.bots.filter(b => b.spec.bush56).map(b => ({ b, f: b.spec.bush56[0], d: b.spec.bush56[1], x: b.x, y: o.F[b.spec.bush56[0]].y, vy: 0, fall: 0, end: '' })) }, { x0, x1, F } = o, R = 0.45; for (const m of W.M) { m.b.wash5 = 1; m.b.body.setType('kinematic'); }
    return t => {
      if (!W.go) return; for (const m of W.M) {
        if (m.end === 'bear' || m.end === 'free' || m.b.out || m.b.dead) continue;
        if (m.end === 'out') { m.x += m.d * o.v * STEP; if (abs(m.x - m.stop) < 0.05 || m.d * (m.x - m.stop) > 0) { m.end = 'free'; m.b.body.setType('dynamic'); m.b.body.setLinearVelocity(V(0, 0)); m.b.body.setAwake(true); m.b.wash5 = 0; W.free = (W.free || 0); say(s, 'free56', { x: m.x, y: m.y, id: m.b.id }); continue; } }
        else if (m.fall) { m.vy += 13 * STEP; m.y -= m.vy * STEP; if (m.y <= F[m.f - 1].y) { m.f--; m.y = F[m.f].y; m.fall = 0; m.vy = 0; say(s, 'plop56', { x: m.x, y: m.y, id: m.b.id }); } }
        else {
          m.x += m.d * o.v * STEP; for (const [a, z] of F[m.f].holes || []) if (m.x > a + 0.25 && m.x < z - 0.25) { m.fall = 1; say(s, 'hole56', { x: m.x, y: m.y, id: m.b.id }); }
          if (!m.fall) for (const [x, e] of [[x0, -1], [x1, 1]]) { if (m.f === 0 && e === o.bear) { if (m.d === e && e * (m.x - (x - e * 1.25)) > 0) { m.end = 'bear'; W.eatT = t; W.ate = (W.ate || 0) + 1; m.b.body.setType('dynamic'); if (out(s, m.b, 'eaten')) say(s, 'eaten56', { x: m.x, y: m.y, id: m.b.id, n: W.ate }); m.b.body.setLinearVelocity(V(e * 4, 2)); } continue; } if (m.d === e && e * (m.x - x) > -R) { if (m.f === 0) { m.end = 'out'; m.stop = x + e * (1.5 + 0.9 * (W.outs || 0)); W.outs = (W.outs || 0) + 1; say(s, 'exit56', { x: m.x, y: m.y, id: m.b.id }); } else { m.d = -e; m.bumpT = t; say(s, 'bump56', { x, y: m.y, id: m.b.id }); } } }
        }
        if (m.end !== 'bear' && m.end !== 'free') { const p = P(m.b); m.b.body.setLinearVelocity(V((m.x - p.x) / STEP, (m.y + m.b.h / 2 + 0.01 - p.y) / STEP)); m.b.body.setAwake(true); m.b.walk56 = t; }
      }
    };
  });
  WAITS.push(s => { const W = s.x56 && s.x56.bush; return !!W && !!W.go && W.M.some(m => !m.b.out && !m.b.dead && m.end !== 'free') && s.t - W.ringT < 24; });

  /* ---------------- somebody with a straw ----------------
     Every slap makes him take one good suck at the straw, and whatever floats in the glass goes down with it. He needs a moment to swallow. Make him suck again before that, and he gets brain freeze: he is one block of ice, and that was the last of it. refill: a glass that nobody has touched for so long is filled up again, free of charge. At the bottom is a blender, and it has a button */
  TOOLS.push((b, c) => Object.assign(b, {
    /* glass: { x0, x1, y, h }. n: how many sucks it takes, step: how far down each one goes, low: where the bottom of it is. him: [x, y], button: [x, y], men: [[kind, x], ...], gulp, refill, pulse (how long the blender runs, if it does not just go on): in seconds */
    suck56(o) {
      const { x0, x1, y, h } = o.glass; b.land('tin', [[x0 - 0.35, 0], [x0 - 0.2, y], [x1 + 0.2, y], [x1 + 0.35, 0]]); for (const [x, e] of [[x0, -1], [x1, 1]]) { const P = [[x, y], [x, y + h], [x + e * 0.2, y + h], [x + e * 0.2, y]]; b.land('ice', e < 0 ? P.reverse() : P); }
      b.knob56('sucker', ...o.him, { r: 1, one: 1, aim: 5 }); b.knob56('blend', ...o.button, { w: 0.6, h: 0.75, one: 1, aim: 5 }); for (const [k, x] of o.men) b.bot(k, x, o.low + o.n * o.step, { hpk: 9 }); put56(c, 'suck', o); return b;
    }
  }));
  HIT.sucker = (s, o, b, t) => { const S = s.x56.suck, v = b.body.getLinearVelocity(); b.body.setLinearVelocity(V(-abs(v.x) * 0.35, 3)); if (S.frozen) { say(s, 'clonk56', { x: o.x, y: o.y }); return; } if (t - S.suckT < S.o.gulp) { S.frozen = t; s.stat.froze = 1; say(s, 'freeze56', { x: o.x, y: o.y }); return; } S.suckT = t; count(s, 'sucked'); say(s, 'suck56', { x: o.x, y: o.y, n: S.n }); if (S.n > 0) S.n--; };
  HIT.blend = (s, o, b, t) => { const S = s.x56.suck; if (S.on) return false; S.on = t; S.knob = o; o.down = true; s.stat.pressed = 1; say(s, 'blend56', { x: o.x, y: o.y }); };
  SETS.push(s => {
    const o = got56(s, 'suck'); if (!o) return null; const S = s.x56.suck = { o, n: o.n, lvl: o.n, suckT: -9, frozen: 0, on: 0, refT: -9, men: s.bots.map(b => ({ b, x: b.x })) }; for (const m of S.men) { m.b.wash5 = 1; m.b.body.setType('kinematic'); }
    return t => {
      if (o.pulse && S.on && !S.doneT && t - S.on > o.pulse) { S.on = 0; S.knob.down = false; say(s, 'blendoff56', { x: o.button[0], y: o.button[1] }); }
      if (S.gulpT !== S.suckT && S.suckT > 0 && t - S.suckT > o.gulp && !S.frozen) { S.gulpT = S.suckT; say(s, 'gulp56', { x: o.him[0], y: o.him[1] }); }
      if (o.refill && S.suckT > 0 && !S.frozen && S.n < o.n && live(s) && !S.doneT && t - max(S.suckT, S.refT) > o.refill) { S.n = o.n; S.refT = t; count(s, 'refilled'); say(s, 'refill56', { x: (o.glass.x0 + o.glass.x1) / 2, y: o.glass.y + o.glass.h }); }
      const d = S.n - S.lvl; if (abs(d) > 1e-4) S.lvl += clamp(d, -STEP * 1.3, STEP * 1.1); const y = o.low + S.lvl * o.step;
      if (S.on && !S.doneT && S.n === 0 && S.lvl < 0.04) S.doneT = t;
      S.men.forEach((m, i) => { const b = m.b; if (b.out || b.dead) return; if (S.doneT && t - S.doneT > 0.1 + i * 0.2) { b.body.setType('dynamic'); if (out(s, b, 'blended')) say(s, 'blended56', { x: m.x, y, n: i }); return; } const p = P(b); b.body.setLinearVelocity(V(0, (y + b.h / 2 + 0.05 * sin(t * 2.4 + i * 1.7) * (S.on ? 1.8 : 1) - p.y) / STEP)); });
    };
  });
  WAITS.push(s => { const S = s.x56 && s.x56.suck; return !!S && (abs(S.n - S.lvl) > 0.01 || !S.frozen && s.t - S.suckT < S.o.gulp || !!S.on && S.n === 0 && live(s)); });

  /* ---------------- ashes to asses ----------------
     A machine. The boot kicks a marble out of the tube, and it rolls down to a plank that tips to one side or the other, and tips over to the other side as soon as something has rolled across. To the right it lands in a cup, and that lifts the candle to a rope. The rope holds up an iron. The iron comes down on a lever, and the lever tips the urn, and Grandpa comes out all over Aunt Fanny, who is ticklish, and gives off a good one, and sits down on whoever is underneath.
     Each step looks at how things are at that moment, so whatever is mended in time still counts. To the left the marble goes back up into the tube (back), or into a basket on the other end of the iron's rope, which hoists it (hoist) */
  KIND.fanny56 = { mat: 'iron', w: 3.3, h: 2.1, x: 1 }; TOUGH.fanny56 = 1;
  const ASH = { boot: [8.7, 6.7], tube: [9.35, 7.0], roll: [[9.35, 6.35], [12.55, 5.15]], plank: [13.4, 4.7], drop: [[12.5, 4.35], [12.2, 3.3]], run: [[14.25, 4.4], [15.6, 3.9]], cup: [15.7, 3.75], arm: [16.4, 4.35], flame: [17.1, 5.35], cleat: [17.15, 6.35], iron: [16.6, 9.3, 7.75], lever: [17.7, 7.35], urn: [19, 7.5], fanny: [20.5, 3.35] }; Sim.ASH56 = ASH;
  TOOLS.push((b, c) => Object.assign(b, {
    /* tilt: which way the plank leans, -1 or 1. marbles: how many. snuff, lid: whether they are on. up: whether the iron is hanging up there. left: 'back' or 'hoist'. men: [[kind, x], ...] */
    ashes56(o) {
      const A = ASH, [fx, fy] = A.fanny; b.knob56('boot', ...A.boot, { r: 0.6, one: 1, aim: 5 }); b.knob56('plank', ...A.plank, { r: 0.55, one: 1, aim: 4 }); if (o.snuff) b.knob56('snuff', A.flame[0], A.flame[1] + 0.05, { r: 0.45, one: 1, aim: 4 }); if (o.lid) b.knob56('lid', A.urn[0], A.urn[1] + 1.0, { r: 0.48, one: 1, aim: 4 });
      for (const x of [fx - 1.85, fx + 1.85]) b.land('oak', [[x - 0.13, 0], [x - 0.13, fy - 0.2], [x + 0.13, fy - 0.2], [x + 0.13, 0]]); b.put('fanny56', fx, fy, { fixed: true }); for (const [k, x] of o.men) b.bot(k, x, 0, { hpk: 9 }); put56(c, 'ashes', o); return b;
    }
  }));
  HIT.boot = (s, o, b, t) => { const A = s.x56.ashes; if (!A.marbles) { say(s, 'empty56', { x: o.x, y: o.y }); return; } A.marbles--; A.kickT = t; A.runs.push({ at: 'roll', t }); count(s, 'kicked'); say(s, 'kick56', { x: o.x, y: o.y }); };
  HIT.plank = (s, o, b, t) => { const A = s.x56.ashes; A.tilt = -A.tilt; A.flipT = t; count(s, 'tipped'); say(s, 'plank56', { x: o.x, y: o.y, d: A.tilt }); };
  HIT.snuff = (s, o, b, t) => { const A = s.x56.ashes; if (!A.snuff) return false; A.snuff = 0; A.snuffT = t; o.body.getFixtureList().setSensor(true); count(s, 'lit56'); say(s, 'snuffer56', { x: o.x, y: o.y }); };
  HIT.lid = (s, o, b, t) => { const A = s.x56.ashes; if (!A.lid) return false; A.lid = 0; A.lidT = t; o.body.getFixtureList().setSensor(true); count(s, 'opened'); say(s, 'lidoff56', { x: o.x, y: o.y }); };
  SETS.push(s => {
    const o = got56(s, 'ashes'); if (!o) return null; const F = s.items.find(q => q.k === 'fanny56'), A = s.x56.ashes = { o, F, tilt: o.tilt, marbles: o.marbles, snuff: o.snuff ? 1 : 0, lid: o.lid ? 1 : 0, up: o.up ? 1 : 0, high: o.up ? 1 : 0, rope: 1, burn: 0, arm: 0, runs: [] }, [, fy] = ASH.fanny, y0 = fy + F.h / 2; for (const b of s.bots) b.wash5 = 1;
    return t => {
      for (const r of A.runs) {
        const q = t - r.t, to = at => { r.at = at; r.t = t; };
        if (r.at === 'roll' && q > 1.05) { r.d = A.tilt; to('plank'); say(s, 'roll56', { x: ASH.plank[0], y: ASH.plank[1] }); } else if (r.at === 'plank' && q > 0.3) { A.tilt = -r.d; A.flipT = t; say(s, 'plank56', { x: ASH.plank[0], y: ASH.plank[1], d: A.tilt, by: 1 }); to(r.d > 0 ? 'run' : 'drop'); }
        else if (r.at === 'drop' && q > 0.4) { if (o.left === 'back') { to('tube'); say(s, 'thoop56', { x: ASH.drop[1][0], y: ASH.drop[1][1] }); } else { to('basket'); say(s, 'basket56', { x: ASH.drop[1][0], y: ASH.drop[1][1], up: A.up || !A.rope ? 0 : 1 }); if (!A.up && A.rope) A.hoistT = t; } }
        else if (r.at === 'tube' && q > 1.3) { to('gone'); A.marbles++; say(s, 'back56', { x: ASH.tube[0], y: ASH.tube[1] + 1.6 }); } else if (r.at === 'run' && q > 0.7) { to('cup'); say(s, 'cup56', { x: ASH.cup[0], y: ASH.cup[1] }); } else if (r.at === 'cup' && q > 2.6) { to('gone'); say(s, 'spill56', { x: ASH.cup[0], y: ASH.cup[1] }); }
        if (r.at === 'cup' && q > 0.45 && A.snuff && !r.pfft) { r.pfft = 1; say(s, 'pfft56', { x: ASH.flame[0], y: ASH.flame[1] + 0.9 }); }
      }
      A.runs = A.runs.filter(r => r.at !== 'gone' && !(r.at === 'basket' && t - r.t > 1e3)); const cup = A.runs.some(r => r.at === 'cup'); A.arm = clamp(A.arm + (cup ? 1 : -1) * STEP / 0.3, 0, 1);
      if (A.hoistT && !A.up) { A.high = clamp((t - A.hoistT) / 1.1, 0, 1); if (A.high >= 1) { A.up = 1; say(s, 'hoisted56', { x: ASH.iron[0], y: ASH.iron[1] }); } }
      A.hot = A.arm > 0.9 && !A.snuff && A.rope; if (A.hot) { if (!A.burn) say(s, 'singe56', { x: ASH.cleat[0], y: ASH.cleat[1] }); A.burn += STEP; if (A.burn > 1.1) { A.rope = 0; A.ropeT = t; say(s, 'snap', { x: ASH.cleat[0], y: ASH.cleat[1] }); if (A.up) A.fallT = t; else { s.stat.wasted56 = 1; say(s, 'slack56', { x: ASH.iron[0], y: ASH.iron[1] - 2 }); } } }
      if (A.fallT && !A.tipT && t - A.fallT > 0.42) { A.tipT = t; say(s, 'lever56', { x: ASH.lever[0], y: ASH.lever[1], shut: A.lid }); }
      if (A.tipT && !A.lid && !A.ashT && t - A.tipT > 0.4) { A.ashT = t; say(s, 'ashes56', { x: ASH.urn[0] + 0.9, y: ASH.urn[1] }); } if (A.ashT && !A.tickT && t - A.ashT > 0.9) { A.tickT = t; say(s, 'tickle56', { x: F.x, y: F.y + 1 }); } if (A.tickT && !A.fartT && t - A.tickT > 1.2) { A.fartT = t; say(s, 'fanny56', { x: F.x, y: F.y - 1 }); }
      if (A.fartT && !A.satT) { const q = t - A.fartT, y = max(F.h / 2 + 0.3, q < 0.5 ? y0 + 1.1 * sin(q / 0.5 * PI / 2) : y0 + 1.1 - 13 * (q - 0.5) * (q - 0.5) * 0.75); F.body.setTransform(V(F.x, y), 0); F.y = y; if (q > 0.5 && y <= F.h / 2 + 0.301) { A.satT = t; s.stat.dropped = 1; say(s, 'quake5', { x: F.x, y: 0, v: 12 }); for (const b of s.bots) { const p = P(b); if (abs(p.x - F.x) < F.w / 2 + 0.3 && out(s, b, 'sat on')) say(s, 'saton56', { x: p.x, y: p.y }); } } }
    };
  });
  WAITS.push(s => { const A = s.x56 && s.x56.ashes; return !!A && (A.runs.some(r => r.at !== 'basket') || !!A.hoistT && !A.up || !!A.fallT && !A.tipT || !!A.tipT && !A.lid && (!A.satT || s.t - A.satT < 1.2)); });

  /* ---------------- how all of it hangs together ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => { for (const f of TOOLS) f(b, c); });
  const set0 = X.set, air0 = X.air, busy0 = X.busy, knock0 = X.knock, hurt0 = X.hurt;
  X.set = s => { const own = set0(s); s.run56 = SETS.map(f => f(s)).filter(Boolean); return own || s.run56.length > 0; };
  X.air = (s, t, all) => { air0(s, t, all); if (s.held || !s.shots || !s.run56.length) return; for (const f of s.run56) f(t); };
  X.knock = (s, o, by, J) => { if (o.type === 'bot' && s.x56 && s.x56.slick && !(by && by.type === 'bunny')) return true;          /* sliding about on their backsides does them no harm */ if (TOUGH[o.k]) { if (by && by.type === 'bunny') o.stir = 1; return true; } return knock0(s, o, by, J); };
  X.hurt = (s, o, d) => TOUGH[o.k] ? true : hurt0(s, o, d);
  X.busy = s => busy0(s) || WAITS.some(f => f(s));
  return Sim;
});
