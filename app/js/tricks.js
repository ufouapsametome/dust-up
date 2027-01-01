/* Dust-Up: the rules of the four newer places. Water, stopped time, growing things and magnets, and what the four newer bunnies do.
   No drawing in here either. Everything hangs on the hooks in sim.js (Sim.X), so a level that uses none of this never comes near it. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./sim.js'), require('../lib/planck.min.js'));
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, SWITCH, STEP, GRAVITY, SLING, MAT, KIND, BOT, BUNNY, BEST, GOALS } = Sim, V = (x, y) => new pl.Vec2(x, y), SK = 0.008, PI = Math.PI;
  const { abs, min, max, hypot, cos, sin, sqrt } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  /* ---------------- stuff ---------------- */
  Object.assign(MAT, {
    boat:   { density: 0.24, friction: 0.75, bounce: 0.04, hp: 20,  hpA: 6.0, min: 3.2, keep: 0.42, score: 160 },
    raft:   { density: 0.26, friction: 0.78, bounce: 0.04, hp: 7,   hpA: 3.0, min: 2.0, keep: 0.55, score: 110 },
    cork:   { density: 0.20, friction: 0.85, bounce: 0.22, hp: 6,   hpA: 4.0, min: 1.8, keep: 0.60, score: 90 },
    hay:    { density: 0.30, friction: 0.90, bounce: 0.10, hp: 3.2, hpA: 1.8, min: 1.1, keep: 0.76, score: 70 },
    iron:   { density: 3.00, friction: 0.60, bounce: 0.02, hp: 90,  hpA: 20,  min: 6.0, keep: 0.18, score: 300 },
    brick:  { density: 1.15, friction: 0.80, bounce: 0.03, hp: 7,   hpA: 5.0, min: 2.2, keep: 0.46, score: 150 },
    pip:    { density: 0.90, friction: 0.90, bounce: 0.05, hp: 60,  hpA: 0,   min: 9.0, keep: 0.90, score: 50 },
    gourd:  { density: 0.50, friction: 0.85, bounce: 0.05, hp: 5,   hpA: 2.4, min: 1.8, keep: 0.60, score: 140 },
    vine:   { density: 0.40, friction: 0.90, bounce: 0.05, hp: 9,   hpA: 1.0, min: 2.4, keep: 0.60, score: 100 },
    shroom: { density: 0.40, friction: 0.60, bounce: 1.02, hp: 26,  hpA: 4.0, min: 5.0, keep: 0.60, score: 100 },
    veg:    { density: 0.60, friction: 0.60, bounce: 0.06, hp: 4.4, hpA: 3.0, min: 1.5, keep: 0.66, score: 100 },
    magnet: { density: 1.50, friction: 0.80, bounce: 0.04, hp: 34,  hpA: 8.0, min: 5.0, keep: 0.34, score: 220 }
  });
  Object.assign(KIND, {
    /* the bathroom */
    hull:     { mat: 'boat', w: 4.6, h: 0.8, x: 1 },
    raft:     { mat: 'raft', w: 3.6, h: 0.42, x: 1 },
    cork:     { mat: 'cork', w: 0.9, h: 0.9 },
    lifering: { mat: 'cork', r: 0.62, hpk: 1.4 },
    crate:    { mat: 'wood', w: 1.1, h: 1.1, hpk: 0.85 },
    spar:     { mat: 'wood', w: 0.22, h: 2.6, hpk: 0.8 },
    plank:    { mat: 'wood', w: 3, h: 0.24 },
    keg:      { mat: 'wood', r: 0.5, hpk: 1.1 },
    anchor:   { mat: 'metal', w: 1.0, h: 1.2, hpk: 2 },
    bottle:   { mat: 'plastic', w: 0.9, h: 2.0, hpk: 0.55 },
    brush:    { mat: 'plastic', w: 3.4, h: 0.26, hpk: 0.6 },
    loofah:   { mat: 'foam', w: 1.0, h: 1.5 },
    /* the television */
    hay:      { mat: 'hay', w: 1.4, h: 0.95 },
    front:    { mat: 'wood', w: 0.3, h: 3.8, hpk: 0.9 },
    anvil:    { mat: 'iron', w: 1.4, h: 0.9 },
    tower:    { mat: 'card', w: 1.2, h: 2.2, hpk: 1.4 },
    car:      { mat: 'can', w: 1.6, h: 0.7 },
    prize:    { mat: 'card', w: 1.1, h: 1.1, hpk: 1.1 },
    set:      { mat: 'plastic', w: 1.3, h: 1.1, hpk: 0.55 },
    trophy:   { mat: 'metal', w: 0.8, h: 1.3, hpk: 0.7 },
    arm:      { mat: 'iron', w: 4, h: 0.3, still: true, moves: true, x: 1 },
    /* the garden */
    pip:      { mat: 'pip', r: 0.3, x: 1 },
    gourd:    { mat: 'gourd', r: 1.0 },
    vine:     { mat: 'vine', w: 0.5, h: 4, still: true, moves: true, x: 1 },
    shroom:   { mat: 'shroom', w: 1.6, h: 0.6, still: true, moves: true, x: 1 },
    pot:      { mat: 'ceramic', w: 1.15, h: 1.05, hpk: 0.7 },
    brick:    { mat: 'brick', w: 1.5, h: 0.62 },
    twig:     { mat: 'wood', w: 3, h: 0.2, hpk: 0.6 },
    log:      { mat: 'wood', w: 0.7, h: 1.9 },
    acorn:    { mat: 'wood', r: 0.34, hpk: 2 },
    tyre:     { mat: 'rubber', r: 0.8, hpk: 0.7 },
    wheel:    { mat: 'wood', r: 0.8, hpk: 1.3 },
    carrot:   { mat: 'veg', w: 0.5, h: 1.9 },
    radish:   { mat: 'veg', r: 0.45 },
    birdhouse:{ mat: 'wood', w: 1.4, h: 1.5, hpk: 0.7 },
    eggbox:   { mat: 'card', w: 2.2, h: 0.55, hpk: 1.2 },
    shell:    { mat: 'sugar', w: 1.0, h: 0.6 },
    core:     { mat: 'veg', w: 0.6, h: 1.4, hpk: 0.8 },
    /* the refrigerator */
    magnet:   { mat: 'magnet', r: 0.42, mag: 1, x: 1 },
    coil:     { mat: 'magnet', w: 1.5, h: 0.9, still: true, mag: 1, x: 1 },
    letter:   { mat: 'plastic', w: 0.96, h: 0.96, hpk: 0.55, x: 1 },
    photo:    { mat: 'card', w: 1.8, h: 1.3 },
    note:     { mat: 'card', w: 1.0, h: 1.7 },
    pan:      { mat: 'metal', w: 2.8, h: 0.24, hpk: 0.8 },
    lid:      { mat: 'metal', w: 1.6, h: 0.3, hpk: 0.6 },
    snowball: { mat: 'rock', r: 0.6, hpk: 1.4 },
    lolly:    { mat: 'glass', w: 0.55, h: 1.9, hpk: 1.6 },
    pint:     { mat: 'card', w: 1.3, h: 1.2, hpk: 1.2 },
    takeout:  { mat: 'card', w: 1.1, h: 1.2, hpk: 1.4 },
    peas:     { mat: 'foam', w: 1.9, h: 0.8, hpk: 0.7 },
    cable:    { mat: 'rubber', w: 2.8, h: 0.24, hpk: 0.7 },
    lintball: { mat: 'foam', r: 0.5, hpk: 0.7 }
  });
  Object.assign(BOT, {
    diver:   { w: 1.20, h: 0.80, hp: 3.2, min: 0.8, density: 1.60, score: 3000, wet: 1, x: 1 },
    mower:   { w: 1.60, h: 0.95, hp: 4.4, min: 0.9, density: 0.95, score: 3000, drive: 1.35, x: 1 },
    octo:    { w: 3.80, h: 3.20, hp: 46,  min: 2.6, density: 0.40, score: 20000, cap: 9, wet: 1, chief: 1, wind: { len: 6.0, push: 24, at: -0.5 }, x: 1 },
    promo:   { w: 2.50, h: 3.30, hp: 17,  min: 2.2, density: 0.80, score: 20000, cap: 9, more: 2, chief: 1, x: 1 },
    rideon:  { w: 3.60, h: 2.40, hp: 28,  min: 2.0, density: 0.85, score: 20000, cap: 6, drive: 0.8, chief: 1, x: 1 },
    icer:    { w: 2.80, h: 4.00, hp: 40,  min: 2.4, density: 1.10, score: 20000, cap: 9, chief: 1, x: 1 },
    sudsy:   { w: 0.96, h: 0.96, hp: 2.2, min: 0.65, density: 0.78, score: 2000 },                  // a ball: knock him over and he bowls into whoever is next
    wedge:   { w: 1.44, h: 0.84, hp: 3.4, min: 0.85, density: 2.20, score: 2500 },                  // a heavy ramp with a plate on it: low shots skip up and over (Sim.glance)
    scoop:   { w: 1.96, h: 1.08, hp: 3.6, min: 0.85, density: 0.92, score: 3000 }                   // an arch, with room for a little one or a seed underneath
  });
  Object.assign(BUNNY, {
    squelch: { r: 0.48, density: 1.30, power: 'jet', bounce: 0.10, roll: 0.10 },
    rerun:   { r: 0.45, density: 1.60, power: 'echo', bounce: 0.28, roll: 0.05 },
    turnip:  { r: 0.46, density: 1.70, power: 'plant', bounce: 0.16, roll: 0.08 },
    polly:   { r: 0.46, density: 2.30, power: 'magnet', bounce: 0.12, roll: 0.05 },
    echo:    { r: 0.45, density: 1.60, bounce: 0.28, roll: 0.05 }                                    // Rerun, again
  });
  Object.assign(BEST, { squelch: { card: 1.5, paper: 1.4, hay: 1.6 }, rerun: { plastic: 1.4 }, echo: { plastic: 1.4 }, turnip: { veg: 1.6, brick: 1.4, wood: 1.2 }, polly: { can: 1.8, metal: 1.6 } });
  BEST.achoo.hay = 1.6; BEST.clod.brick = 1.4;
  for (const k of ['faucet', 'pause', 'buzzer', 'cloud', 'poles']) SWITCH[k] = 1;
  const METAL = { metal: 1, can: 1, scrap: 1, iron: 1 }, metal = o => o.type === 'bot' || !!METAL[o.mat];

  X.shape.hull = (body, f, w, h) => {
    const t = w / 2 - SK, y = h / 2 - SK; body.createFixture(new pl.Polygon([V(-w * 0.36, -y), V(w * 0.36, -y), V(t, y), V(-t, y)]), f);
    for (const e of [-1, 1]) body.createFixture(new pl.Box(0.06, 0.09, V(e * (t - 0.06), y + 0.09)), f); return w * 0.86 * h;           // a low rail at each end keeps the cargo aboard
  };
  X.shape.vine = (body, f, w, h) => { body.createFixture(new pl.Box(w / 2, h / 2 - 0.06), f); body.createFixture(new pl.Box(w * 0.95, 0.07, V(0, h / 2 - 0.07)), f); return w * h; };
  X.shape.octo = (body, f, w, h) => { const y = h / 2 - SK; body.createFixture(new pl.Box(w * 0.36, h * 0.30, V(0, y - h * 0.30)), f); body.createFixture(new pl.Box(w / 2 - SK, h * 0.19, V(0, -y + h * 0.19)), { ...f, density: f.density * 1.5 }); };
  X.shape.promo = (body, f, w, h) => { const y = h / 2 - SK; body.createFixture(new pl.Box(w / 2 - SK, 0.3, V(0, -y + 0.3)), { ...f, density: 1.5 }); body.createFixture(new pl.Box(w * 0.42, h / 2 - 0.32, V(0, 0.3)), f); };
  X.shape.rideon = (body, f, w, h) => { const y = h / 2 - SK; body.createFixture(new pl.Polygon([V(-w / 2 + 0.1, -y), V(w / 2 - 0.3, -y), V(w / 2 - SK, -y + 0.5), V(w / 2 - 0.1, -y + 1.15), V(-w / 2 + SK, -y + 0.95), V(-w / 2 + SK, -y + 0.3)]), { ...f, density: 1.0 }); body.createFixture(new pl.Box(0.5, h / 2 - 0.55, V(0.55, 0.5)), { ...f, density: 0.5 }); };
  X.shape.icer = (body, f, w, h) => { const y = h / 2 - SK; body.createFixture(new pl.Box(w / 2 - SK, h / 2 - SK), f); };

  X.shape.sudsy = (body, f, w) => { body.createFixture(new pl.Circle(w / 2 - SK), { density: f.density, friction: 0.22, restitution: 0.42 }); };
  X.shape.wedge = (body, f, w, h) => { const x = w / 2 - SK, y = h / 2 - SK; body.createFixture(new pl.Polygon([V(-x, -y), V(x, -y), V(x, y), V(x * 0.36, y)]), { density: f.density, friction: 0.38, restitution: 0.16 }); };
  /* two legs and a bridge. The gap is 0.66 high, 0.78 wide at the top and 1.08 at the floor */
  X.shape.scoop = (body, f, w, h) => {
    const x = w / 2 - SK, y = h / 2 - SK, leg = { ...f, density: f.density * 1.15 }; for (const s of [-1, 1]) { const L = [V(-x * s, -y), V(-x * 0.56 * s, -y), V(-x * 0.40 * s, y * 0.3), V(-x * 0.84 * s, y * 0.45)]; body.createFixture(new pl.Polygon(s > 0 ? L : L.reverse()), leg); }
    body.createFixture(new pl.Polygon([V(-x * 0.8, y * 0.24), V(x * 0.8, y * 0.24), V(x * 0.42, y), V(-x * 0.42, y)]), f);
  };

  /* ---------------- water ---------------- */
  /* how well a thing holds up in the water for its size: hollow is good, full of electronics is not */
  const LIFT = { boat: 1.65, raft: 1.35, glass: 0.6, bot: 0.42, sugar: 0.5, seed: 0.6, magnet: 0.6, metal: 0.7, ceramic: 0.7 }, SWIM = { fluff: 2.4, achoo: 2.2, zip: 2.1, shimmer: 2.2, tacky: 1.4, clod: 0.8, pocket: 0.6, squelch: 0.9, rerun: 2.3, turnip: 2.3, polly: 0.7, glint: 1.2, pom: 3.2, tuft: 3, echo: 2.3 };
  const HEAVY = { clod: 1, pocket: 1, polly: 1, squelch: 1, pom: 1, tuft: 1 }, KEEL = 0.22;            // who sinks instead of skipping, and how deep a skipping bunny dips
  /* the part of a thing that is under water: [area, middle x, middle y, how much of it] */
  function under(o, W) {
    const p = o.body.getPosition();
    if (o.r) { const r = o.r, d = p.y - W, all = PI * r * r; if (d >= r) return null; if (d <= -r) return [all, p.x, p.y, 1]; const q = sqrt(r * r - d * d), a = r * r * Math.acos(d / r) - d * q; return a < 1e-4 ? null : [a, p.x, p.y - 2 / 3 * q * q * q / a, a / all]; }
    const w = o.w / 2, h = o.h / 2, a = o.body.getAngle(), c = cos(a), s = sin(a), e = abs(s) * w + abs(c) * h; if (p.y - e >= W) return null;
    const k = o.k === 'hull' ? 0.72 : 1, all = w * h * 2 * (1 + k); if (p.y + e <= W) return [all, p.x, p.y, 1];
    const P = [[-w * k, -h], [w * k, -h], [w, h], [-w, h]].map(([x, y]) => [p.x + x * c - y * s, p.y + x * s + y * c]), Q = [];
    for (let i = 0; i < 4; i++) { const A = P[i], B = P[(i + 1) % 4], ia = A[1] < W, ib = B[1] < W; if (ia) Q.push(A); if (ia !== ib) { const t = (W - A[1]) / (B[1] - A[1]); Q.push([A[0] + (B[0] - A[0]) * t, W]); } }
    let S = 0, x = 0, y = 0; for (let i = 0; i < Q.length; i++) { const A = Q[i], B = Q[(i + 1) % Q.length], z = A[0] * B[1] - B[0] * A[1]; S += z; x += (A[0] + B[0]) * z; y += (A[1] + B[1]) * z; }
    S /= 2; return abs(S) < 1e-4 ? null : [abs(S), x / (6 * S), y / (6 * S), min(1, abs(S) / all)];
  }
  /* a flat throw bounces off the water: the same test for the bunny and for the dots that say where she will go. null: carry on. []: she goes in. */
  const skips = (vx, vy, n, k) => -vy < 0.52 * abs(vx) && hypot(vx, vy) > 6.4 * (k || 1) && n < 6 ? [vx * 0.94, max(-vy * 0.64, 2.3)] : [];
  X.dip = (lv, kind) => { const W = lv.water; let n = 0, over = false; return (x, y, vx, vy) => { const up = y - KEEL >= W.y || x < W.x0 || x > W.x1; if (up) { over = true; return null; } if (!over || vy >= 0) return null; over = false; if (HEAVY[kind]) return []; const q = skips(vx, vy, n++, lv.v); if (!q.length) return q; over = true; return q; }; };
  function splash(s, x, big, o) { s.events.push({ e: 'splash', x, y: s.sea.y, big, bunny: !!o && o.type === 'bunny', k: o && o.k }); if (big > 0.28 && s.waves.length < 8) s.waves.push({ x, t: s.t, a: min(1, big) }); }
  function water(s, t, loose) {
    const S = s.sea, lv = s.level, d = S.to - S.y; if (d) { S.y += clamp(d, -S.v * STEP, S.v * STEP); if (abs(S.to - S.y) < 1e-4) S.y = S.to; if (s.n % 30 === 0) loose(o => o.body.setAwake(true)); }
    const W = S.y, in1 = x => x > S.x0 && x < S.x1;
    for (const b of s.bunnies) {
      if (b.sling || b.inside || b.dead) continue; const p = b.body.getPosition(), v = b.body.getLinearVelocity(), up = p.y - KEEL >= W || !in1(p.x);
      if (up) { b.over = true; if (b.k === 'pom' && b.wet) b.wet = 0; } else if (b.over && v.y < 0) {
        b.over = false; const q = b.touchT < 0 && !HEAVY[b.k] && !b.slam ? skips(v.x, v.y, b.skips || 0, lv.v) : [];
        if (q.length) { b.skips = (b.skips || 0) + 1; b.over = true; b.body.setLinearVelocity(V(q[0], q[1])); s.stat.skips = max(s.stat.skips || 0, b.skips); s.events.push({ e: 'skip', x: p.x, y: W, n: b.skips, id: b.id }); if (s.waves.length < 8) s.waves.push({ x: p.x, t, a: 0.16 }); }
        else { b.wet = t; if (b.k === 'pom' && !b.dived) { b.dived = 1; s.waves.push({ x: p.x, t, a: 2.3 }, { x: p.x, t: t + 0.4, a: 1.7 }); } splash(s, p.x, min(1, abs(v.y) * b.body.getMass() * (b.slam ? 0.055 : 0.04)), b); }
      }
      if (b.wet && b.touchT < 0 && t - b.wet > 0.3) { s.firstTouch(b); }                                                              // nothing under her but water: that counts as landed
    }
    const push = o => {
      if (o.fixed || o.still || o.dead || o.pin || !o.body.isAwake()) return; const p = o.body.getPosition(); if (!in1(p.x)) { o.uw = 0; return; } const u = under(o, W), m = o.body.getMass(); if (!u) { o.uw = 0; return; }
      const v = o.body.getLinearVelocity(), swims = o.type === 'bot' && (BOT[o.k].wet || o.spec.wet), k = o.type === 'bunny' ? SWIM[o.k] || 2 : swims ? (BOT[o.k].chief ? 1 : 0.5) : LIFT[o.mat] || 1, wetter = o.soaked ? 1 - 0.66 * min(1, (t - o.soaked) / 0.9) : 1, f = u[3], c = V(u[1], u[2]);
      if (!o.uw && o.type !== 'bunny' && v.y < -2.4) splash(s, p.x, min(1, -v.y * m * 0.06), o); o.uw = 1;
      o.body.applyForce(V(0, s.g * u[0] * k * wetter), c, false);
      const flow = o.type === 'bunny' ? 0 : (S.flow || 0) * (s.shots ? 1 : 0), fast = o.type === 'bunny' ? 1.5 : 1, thick = s.eased ? 2.6 : 1; o.body.applyForceToCenter(V((flow - v.x) * 0.8 * fast * thick * f * m, -v.y * 2.6 * thick * f * m), false); o.body.applyTorque(-o.body.getAngularVelocity() * 2.8 * thick * f * o.body.getInertia(), false);
      if (o.type === 'bot' && !o.out && !swims) { o.dunkT = f > (o.cap < 900 ? 0.45 : 0.8) ? (o.dunkT || 0) + STEP : max(0, (o.dunkT || 0) - STEP * 2); if (o.dunkT > (o.cap < 900 ? 1.1 : 0.45)) { s.blame(o, 'dunked', 99); s.stat.dunked = (s.stat.dunked || 0) + 1; s.events.push({ e: 'dunk', id: o.id, x: p.x, y: p.y }); s.knockOut(o); } }
    };
    for (const l of [s.items, s.bots, s.bunnies]) for (const o of l.slice()) push(o);
    for (let i = s.waves.length - 1; i >= 0; i--) {                                                                                     // a wave rocks whatever it passes
      const w = s.waves[i], f0 = 5.4 * (t - w.t), f1 = f0 + 5.4 * STEP; if (f0 > 9) { s.waves.splice(i, 1); continue; }
      const rock = o => { if (o.fixed || o.still || o.dead || o.pin) return; const p = o.body.getPosition(), d = abs(p.x - w.x); if (d < f0 || d >= f1 || p.y - (o.h || 1) / 2 > W + 0.1 || !in1(p.x)) return; const q = w.a * (1 - d / 10), m = o.body.getMass(), e = p.x > w.x ? 1 : -1; if (q < 0.1) return; o.body.setAwake(true); o.body.applyLinearImpulse(V(e * q * 1.5 * m, q * 2.0 * m), V(p.x - e * (o.w || 1) * 0.22, p.y), true); };
      for (const l of [s.items, s.bots]) for (const o of l) rock(o);
    }
    for (const o of s.bots) if (o.k === 'octo') o.dozy = S.y < 1.0;                                                                      // left high and dry, he is much less trouble
  }
  X.press.faucet = (s, o, t) => { if (!s.sea || t - (o.pressT || -9) < 1.2) return; o.pressT = t; const w = s.level.water, up = s.sea.to === w.y ? w.then : w.y; s.sea.to = up; o.down = !o.down; s.stat.pressed = 1; s.events.push({ e: 'tap', x: o.x, y: o.y, up: up > s.sea.y }); for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still) q.body.setAwake(true); };
  /* electricity and bathwater */
  X.shock = (s, x, y, arcs, hit, strike) => { const W = s.sea.y; if (y > W + 2.2 || x < s.sea.x0 - 0.5) return; let n = 0; for (const b of s.bots.slice()) { if (b.dead || b.out || hit.has(b) || n > 3) continue; const u = under(b, W + 0.06), p = b.body.getPosition(); if (!u || abs(p.x - x) > 7.5) continue; strike(b, p.x + (x - p.x) * 0.3, W, BOT[b.k].chief ? 6 : 6.5); n++; } if (n || y < W + 0.6) { arcs.push([x, y, x, W]); s.events.push({ e: 'current', x, y: W, n }); } };

  /* ---------------- the television: time ---------------- */
  X.press.pause = (s, o, t) => { if (t < s.heldT + 1.2) return; s.stat.pressed = 1; o.down = true; stop(s, t, 3, o); };
  function stop(s, t, secs, at) {
    s.heldT = t + secs; s.held = []; s.events.push({ e: 'freeze', x: at.x, y: at.y });
    for (const l of [s.items, s.bots]) for (const q of l) { if (q.fixed || q.pin || q.dead) continue; const v = q.body.getLinearVelocity(); s.held.push([q, v.x, v.y, q.body.getAngularVelocity(), q.still]); if (q.still) { q.body.setLinearVelocity(V(0, 0)); q.body.setAngularVelocity(0); } else q.body.setType('static'); }
  }
  function thaw(s) { for (const [q, x, y, w, still] of s.held) { if (q.dead) continue; if (!still) { q.body.setType('dynamic'); if (q.home && !q.out) q.body.setGravityScale(0); } q.body.setLinearVelocity(V(x, y)); q.body.setAngularVelocity(w); q.body.setAwake(true); } s.held = null; for (const o of s.items) if (o.style === 'pause') o.down = false; s.events.push({ e: 'thaw' }); }
  /* In a cartoon nothing falls until it has noticed there is nothing underneath.
     9.0: one beat to a fall. Up to 8.9 anything that so much as brushed against something on its way down forgot that it had already noticed, and hung in the air all over again: things came down in little steps, up to sixteen of them.
     Now the beat is used up once (hung: how much of it is gone). A brush only interrupts it. The next one has to be earned: a thing by standing still on something for STOOD seconds (a ball may roll along it), a bunny by running on it for RAN, so that both can still run off a second ledge.
     And there has to be some air to look down into (LOW): a pile that shifts by a hand's breadth, or a bounce on the floor, is no reason to stop and stare. */
  const NOTICE = 0.85, STOOD = 0.4, RAN = 0.2, LOW = 0.4;
  function cartoon(s, t) {
    const every = 3; if (s.n % every) return; const L = s.items.concat(s.bots).filter(o => !o.fixed && !o.still && !o.pin && !o.dead && !(o.home && !o.out)), ok = new Set(), q = [];
    const touching = (o, f) => { for (let c = o.body.getContactList(); c; c = c.next) { if (!c.contact.isTouching()) continue; const u = c.other.getUserData(); if (u) f(u); } };
    for (const o of L) { let on = !o.body.isAwake(); if (!on) touching(o, u => { if (u.type === 'ground' || u.fixed || u.still || u.pin) on = true; }); if (on) { ok.add(o); q.push(o); } }
    while (q.length) touching(q.pop(), u => { if ((u.type === 'item' || u.type === 'bot') && !ok.has(u) && !u.fixed && !u.dead) { ok.add(u); q.push(u); } });
    const firm = o => { if (o.type === 'bunny' || o.r) return true; const v = o.body.getLinearVelocity(); return v.x * v.x + v.y * v.y < 0.16 && abs(o.body.getAngularVelocity()) < 0.6; };          // a crate tipping over an edge is not standing on it
    const shallow = (o, p) => { let near = false; const c = o.body.getAngle(), h = o.r || (abs(Math.cos(c)) * o.h + abs(Math.sin(c)) * o.w) / 2; s.world.rayCast(V(p.x, p.y), V(p.x, p.y - h - LOW), fx => { const b = fx.getBody(), u = b.getUserData(); if (b === o.body || fx.isSensor() || !u || u.type === 'bunny' || !(u.type === 'ground' || u.fixed || u.still || u.pin || ok.has(u))) return -1; near = true; return 0; }); return near; };
    const hang = (o, up, on, T, g, need) => {
      if (!on || !firm(o)) o.stoodT = 0; else if (!o.stoodT) o.stoodT = t; else if (o.hung && t - o.stoodT >= need) o.hung = 0;
      if (!up) { if (o.hangT) { if (!o.fell) o.hung = (o.hung || 0) + t - o.hangT; o.hangT = 0; o.fell = 0; o.body.setGravityScale(1); } return; }
      if (!o.hangT) {
        if (o.type !== 'bunny' && !s.shots) return;
        const p = o.body.getPosition();
        /* The kick down on "!" makes a little bounce. If that starts another hang, the bounce feeds itself.
           A bunny must clear her last "!" by one body width before she can run on air again. */
        if (o.lastNotice && hypot(p.x - o.lastNotice.x, p.y - o.lastNotice.y) < 2 * o.r) return;
        if (shallow(o, p)) return;
        o.hangT = t; o.fell = 0; if (T - (o.hung || 0) < 0.05) { o.fell = 1; o.body.setGravityScale(g); return; }
        o.body.setGravityScale(0); if (!o.hung) s.events.push({ e: 'hang', id: o.id, x: p.x, y: p.y, bot: o.type === 'bot', bunny: o.type === 'bunny' });
      }
      const v = o.body.getLinearVelocity(); if (t - o.hangT < T - (o.hung || 0) && !o.fell) { const k = o.type === 'bunny' ? 1 : 0.93; o.body.setAwake(true); o.body.setLinearVelocity(V(v.x * k, v.y * 0.7)); o.body.setAngularVelocity(o.body.getAngularVelocity() * 0.93); }
      else if (!o.fell) {
        o.fell = 1; o.hung = T; o.body.setGravityScale(g); o.body.setLinearVelocity(V(v.x, -2));
        const p = o.body.getPosition();
        if (o.type === 'bunny') o.lastNotice = { x: p.x, y: p.y };
        s.events.push({ e: 'notice', id: o.id, x: p.x, y: p.y, bot: o.type === 'bot' });
      }
    };
    for (const o of L) hang(o, !ok.has(o), ok.has(o), NOTICE, 1.7, STOOD);
    for (const b of s.bunnies) { if (b.sling || b.inside || b.touchT < 0 || b.well || b.swing || b.slam || b.pound || b.trick || b.stuck || b.k === 'glint' || b.k === 'tuft') continue; let on = false; touching(b, u => { if (u.type !== 'bunny') on = true; }); hang(b, !on && t - b.touchT > 0.15 && b.body.getLinearVelocity().y < 1.5, on, 0.6, 1.5, RAN); }
  }
  /* A thing nobody has touched stays exactly where the robots put it. It counts as touched once it has been hit, or has moved a little for any other reason.
     The cat's steps and the humming coils only work on what has been touched, so a fort can never fall to them by itself. */
  function stir(s) {
    if (s.n % 4) return; for (const l of [s.items, s.bots]) for (const o of l) { if (o.stir || o.fixed || o.still || o.dead) continue; const a = o.at0; if (!a) { o.stir = 1; continue; } if (!o.body.isAwake()) continue; const p = o.body.getPosition(); if (abs(p.x - a[0]) + abs(p.y - a[1]) > 0.06 || abs(o.body.getAngle() - a[2]) > 0.06) o.stir = 1; }
  }
  /* Something very large is out for a walk. She takes one step after every throw. */
  function stomp(s, t) {
    if (s.shots > (s.heard || 0)) { s.heard = s.shots; (s.steps = s.steps || []).push(t + 2.4); } if (!s.steps || !s.steps.length || t < s.steps[0]) return; s.steps.shift(); s.stomps = (s.stomps || 0) + 1; s.events.push({ e: 'stomp', n: s.stomps });
    let i = 0; for (const l of [s.items, s.bots, s.bunnies]) for (const o of l) { if (o.fixed || o.still || o.pin || o.sling || o.dead || o.home && !o.out || o.type !== 'bunny' && !o.stir) continue; i++; const m = o.body.getMass(), v = o.body.getLinearVelocity(); if (v.y > 2) continue; o.body.setAwake(true); o.body.applyLinearImpulse(V(((i * 7) % 5 - 2) * 0.16 * m, (2.5 + (i * 3) % 4 * 0.22) * m), o.body.getPosition(), true); o.body.applyAngularImpulse(((i % 2) * 2 - 1) * 0.16 * o.body.getInertia(), true); }
  }
  X.press.buzzer = (s, o, t) => {
    if (t - (o.pressT || -9) < 1.6) return; o.pressT = t; o.down = true; s.stat.pressed = 1; s.events.push({ e: 'buzz', x: o.x, y: o.y }); s.beltT = t + 2.6;
    for (const q of s.items) { if (q.style === 'trap' && !q.open) { q.open = t; q.body.setActive(false); s.events.push({ e: 'trap', x: q.x, y: q.y, w: q.w }); } else if (!q.fixed && !q.still) q.body.setAwake(true); } for (const q of s.bots) q.body.setAwake(true);
  };
  function belts(s, t) { const run = t < (s.beltT || -9); for (const o of s.items) if (o.style === 'belt') { o.run = run; if (!run) continue; const v0 = o.spec.v || 2.4; for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!u || u.type === 'ground' || !c.contact.isTouching() || u.fixed) continue; const v = c.other.getLinearVelocity(); c.other.setAwake(true); c.other.applyForceToCenter(V(clamp((v0 - v.x) * 9, -22, 22) * c.other.getMass(), 0), true); } } if (!run) for (const o of s.items) if (o.style === 'buzzer' && o.down && t - o.pressT > 1.6) o.down = false; }

  /* ---------------- the garden: things that grow ---------------- */
  function bare(s, o) { o.dead = true; s.world.destroyBody(o.body); s.items.splice(s.items.indexOf(o), 1); }
  /* a stalk comes up out of the ground and takes whatever is above it along */
  function vine(s, x, y, H, a = 0, by = null) {
    const c = cos(a), q = sin(a), o = s.addItem({ k: 'vine', x: x + q * (H / 2 - 0.05), y: y - c * (H / 2 - 0.05), w: 0.5, h: H, a, seed: Math.round(x * 10) + 3 }); o.vineT = s.t; o.up = [-q, c]; o.base = [x, y]; o.tall = H; o.V = 6; o.body.setAwake(true); o.body.setLinearVelocity(V(-q * o.V, c * o.V)); s.extra = true; s.growing = s.growing || []; s.growing.push(o);
    s.events.push({ e: 'vine', x, y, h: H, by: !!by }); for (const l of [s.items, s.bots]) for (const w of l) if (!w.fixed && !w.still) w.body.setAwake(true); return o;
  }
  function sprout(s, o) {
    if (o.sprung || o.dead || !o.spec.grows) return; o.sprung = s.t; const g = o.spec.grows, p = o.body.getPosition(); s.stat.grown = (s.stat.grown || 0) + 1; s.events.push({ e: 'sprout', x: p.x, y: p.y, k: g }); s.growing = s.growing || [];
    if (g === 'gourd') { o.k = o.mat = 'gourd'; o.min = 99; o.swell = { t: s.t, r0: o.r, r1: o.spec.big || 1.05 }; s.growing.push(o); o.body.setAwake(true); return; }
    const y = p.y - o.r, x = p.x; bare(s, o); if (g === 'vine') { vine(s, x, y, o.spec.tall || 3.6); return; }
    const H = o.spec.tall || 1.0, m = s.addItem({ k: 'shroom', x, y: y - 0.32, w: o.spec.wide || 1.6, h: 0.6, seed: Math.round(x * 10) + 1 }); m.vineT = s.t; m.up = [0, 1]; m.base = [x, y]; m.tall = H; m.V = 4.2; m.cap = 1; m.body.setAwake(true); m.body.setLinearVelocity(V(0, m.V)); s.growing.push(m); for (const l of [s.items, s.bots]) for (const w of l) if (!w.fixed && !w.still) w.body.setAwake(true);
  }
  function growing(s, t) {
    for (let i = s.growing.length - 1; i >= 0; i--) {
      const o = s.growing[i]; if (o.dead) { s.growing.splice(i, 1); continue; }
      if (o.swell) {
        if (s.n % 4) continue; const S = o.swell, q = min(1, (t - S.t) / 0.95), r = S.r0 + (S.r1 - S.r0) * (1 - (1 - q) * (1 - q)), dr = r - o.r, p = o.body.getPosition(); if (dr > 0) { o.body.destroyFixture(o.body.getFixtureList()); o.body.createFixture(new pl.Circle(r), { density: MAT.gourd.density, friction: 0.85, restitution: 0.04 }); o.r = r; o.w = o.h = r * 2; o.area = PI * r * r; o.body.setTransform(V(p.x, p.y + dr * 0.85), o.body.getAngle()); o.body.setAwake(true); }
        if (q >= 1) { const m = MAT.gourd; o.swell = null; o.hp = o.max = m.hp + m.hpA * o.area; o.min = m.min; o.keep = m.keep; o.score = Math.round(m.score * (0.6 + o.area) / 10) * 10; o.ripe = t; s.growing.splice(i, 1); } continue;
      }
      const T = (o.cap ? o.tall : o.tall - 0.05) / o.V; if (t - o.vineT >= T) { o.body.setLinearVelocity(V(0, 0)); s.growing.splice(i, 1); o.ripe = t; }
    }
  }
  X.press.cloud = (s, o, t) => { if (s.rainT > t - 4) return; s.rainT = t; o.down = true; s.stat.pressed = 1; s.events.push({ e: 'rain', x: o.x, y: o.y }); };
  function rain(s, t) { const q = t - s.rainT; if (q > 3) { for (const o of s.items) if (o.style === 'cloud') o.down = false; return; } if (q < 0.45) return; for (const o of s.items.slice()) if (o.k === 'pip' && !o.sprung && q > 0.45 + (o.x - 6) * 0.03) sprout(s, o); }
  /* mowers go up and down once somebody has thrown something, and eat whatever is growing in front of them */
  function drive(s, o, t) {
    if (!s.shots || o.out || o.dead || o.dozy && !BOT[o.k].chief) return; const p = o.body.getPosition(), v = o.body.getLinearVelocity(), a = o.body.getAngle(), R = o.roam; if (BOT[o.k].chief) { const over = abs(((a + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI) > 0.85; o.dozy = over; o.cap = over ? 18 : BOT[o.k].cap; if (over) return; } if (abs(a) > 0.7) return;
    let floor = false; for (let c = o.body.getContactList(); c; c = c.next) if (c.contact.isTouching()) { floor = true; break; } if (!floor) return;
    const d = o.dir || (o.dir = -1); if (p.x < R[0] && d < 0 || p.x > R[1] && d > 0) o.dir = -d; o.stallT = abs(v.x) < 0.25 ? (o.stallT || 0) + STEP : 0; if (o.stallT > 0.7) { o.dir = -o.dir; o.stallT = 0; }
    o.body.setAwake(true); o.body.applyForceToCenter(V(clamp((o.dir * BOT[o.k].drive - v.x) * 7, -13, 13) * o.body.getMass(), 0), true);
    if (s.n % 6 === 0) for (const q of s.items.slice()) if ((q.k === 'vine' || q.k === 'shroom' || q.k === 'gourd' && !q.swell && !BOT[o.k].chief) && q.y - q.h / 2 < p.y + o.h * 0.5) { const e = q.k === 'vine' ? 0.28 : q.k === 'shroom' ? 0.2 : q.r, dx = (q.x - p.x) * o.dir; if (dx > 0 && dx < o.w / 2 + e + 0.12 && (q.k === 'vine' ? q.base[1] < p.y : abs(q.y - p.y) < q.h / 2 + 0.4)) { s.events.push({ e: 'mow', x: q.x, y: p.y, k: q.k }); s.kill(q, null); } }
  }

  /* ---------------- ropes ---------------- */
  function ropes(s, t) {
    for (const R of s.ropes) {
      if (R.cut) continue; if (R.o.dead) { R.cut = t; R.j = null; continue; } const e = R.o.body.getWorldPoint(R.lp), ax = R.a[0], ay = R.a[1]; R.x = e.x; R.y = e.y;
      for (const b of s.bunnies) { if (b.sling || b.inside || b.dead || b.stuck) continue; const p = b.body.getPosition(), dx = e.x - ax, dy = e.y - ay, L = dx * dx + dy * dy || 1, k = clamp(((p.x - ax) * dx + (p.y - ay) * dy) / L, 0, 1), d = hypot(ax + dx * k - p.x, ay + dy * k - p.y); if (d > b.r * 0.75 || k > 0.97 || hypot(b.vx, b.vy) < 3.4 * (s.level.v || 1)) continue; snap(s, R, ax + dx * k, ay + dy * k, t); break; }
    }
  }
  function snap(s, R, x, y, t) { R.cut = t; R.at = [x, y]; s.world.destroyJoint(R.j); R.j = null; R.o.body.setAwake(true); s.stat.cut = (s.stat.cut || 0) + 1; s.events.push({ e: 'snap', x, y }); }

  /* ---------------- magnets ---------------- */
  function unpin(s, o, vx = 0, vy = 0) { if (!o.pin) return; o.pin = false; o.body.setType('dynamic'); o.body.setAwake(true); o.body.setLinearVelocity(V(vx, vy)); s.stat.unpin = (s.stat.unpin || 0) + 1; s.events.push({ e: 'unpin', x: o.x, y: o.y, id: o.id }); }
  X.press.poles = (s, o, t) => {
    if (t - (o.pressT || -9) < 1.4) return; o.pressT = t; o.down = !o.down; s.pole = -s.pole; s.stat.pressed = 1; s.poleT = t; s.events.push({ e: 'flip', x: o.x, y: o.y, pole: s.pole }); let i = 0;
    for (const q of s.items.slice()) { if (q.pin && !KIND[q.k].mag) { i++; unpin(s, q, ((i * 7) % 5 - 2) * 0.35, 0.6); } if (q.k === 'letter' && q.pol > 0) { q.pol = -1; q.turned = 1; } else if (q.k === 'letter' && q.turned) { q.pol = 1; q.turned = 0; } if (!q.fixed && !q.still && !q.pin) q.body.setAwake(true); } for (const q of s.bots) q.body.setAwake(true);
  };
  const pullOf = (d, R, P) => d >= R ? 0 : P * Math.pow(1 - d / R, 1.5);
  function magnets(s, t) {
    let live = s.pole; const H = s.level.hum; if (H) { if (s.shots > (s.heard || 0)) { s.heard = s.shots; s.humT = t + 0.7; } live = s.humT && t > s.humT && t < s.humT + H[0] ? s.pole : 0; if (live !== s.liveWas) { s.liveWas = live; s.events.push({ e: 'hum', on: !!live }); for (const l of [s.items, s.bots]) for (const q of l) if (q.stir && !q.fixed && !q.still && !q.pin && metal(q)) q.body.setAwake(true); } } s.magOn = live;
    if (live) for (const g of s.items) {
      if (!KIND[g.k].mag) continue; const G = g.body.getPosition(), R = g.spec.R || 3.4, P = (g.spec.pull || 56) * live;
      const act = o => { if (o === g || o.fixed || o.still || o.pin || o.dead || !metal(o) || !o.body.isAwake() || H && !o.stir) return; const p = o.body.getPosition(), dx = G.x - p.x, dy = G.y - p.y, d = hypot(dx, dy) || 0.01; if (d > R) return; const f = clamp(pullOf(max(0.35, d), R, P), -60, 60) * (o.cap < 900 ? 0.22 : 1) * o.body.getMass(); o.body.applyForceToCenter(V(dx / d * f, dy / d * f), true); if (!g.pin && !g.still) g.body.applyForceToCenter(V(-dx / d * f * 0.6, -dy / d * f * 0.6), true); };
      for (const o of s.items) act(o); for (const o of s.bots) act(o);
    }
    const A = s.letters; if (A) for (let i = 0; i < A.length; i++) { const a = A[i]; if (a.dead) continue; for (let j = i + 1; j < A.length; j++) { const b = A[j]; if (b.dead || !a.body.isAwake() && !b.body.isAwake()) continue; const p = a.body.getPosition(), q = b.body.getPosition(), dx = q.x - p.x, dy = q.y - p.y, d = hypot(dx, dy) || 0.01; if (d > 2.5) continue; const same = a.pol === b.pol, f = pullOf(d, 2.5, same ? -34 : 20) * min(a.body.getMass() || 9, b.body.getMass() || 9); a.body.applyForceToCenter(V(dx / d * f, dy / d * f), same); b.body.applyForceToCenter(V(-dx / d * f, -dy / d * f), same); } }
  }

  /* ---------------- the last boss of each place ---------------- */
  X.ko = (s, o) => {
    if (!(o.more > 0)) return false; o.more--; o.stage = (o.stage || 0) + 1; o.hp = o.max = o.max * 0.82; o.dmg = {}; const p = o.body.getPosition(), y = p.y + o.h / 2 + 0.5; s.events.push({ e: 'more', id: o.id, x: p.x, y: p.y, n: o.stage });
    (o.stage === 1 ? [['mini', -1.1, -3.4], ['mini', 1.1, 2.6]] : [['mini', -1.2, -3.8], ['sweeper', 0, 0.6], ['mini', 1.2, 3]]).forEach(([k, dx, vx], i) => { const b = s.addBot({ k, x: p.x + dx, y: y + i * 0.12 }); b.body.setAwake(true); b.body.setLinearVelocity(V(vx, 5.5)); b.fresh = s.t; }); return true;      // but wait, there is more
  };
  function icer(s, o, t) {                                                                                                                  // a fresh cube after every throw
    if (o.out || o.dead || s.held) return; const b = s.last; o.made = o.made || 0; if (s.shots <= o.made || !b || !(b.dead || b.touchT >= 0 && t - b.touchT > 0.8)) return; o.made = s.shots; const p = o.body.getPosition(); if (abs(o.body.getAngle()) > 0.6 || s.items.filter(q => q.made).length > 5) return;
    const c = s.addItem({ k: 'ice', x: p.x - o.w / 2 - 0.62, y: p.y - 0.1, w: 1.05, h: 1.05, seed: s.shots }); c.made = 1; c.body.setAwake(true); c.body.setLinearVelocity(V(-2.6, 0)); s.events.push({ e: 'cube', x: c.x, y: c.y, id: o.id });
  }

  /* ---------------- hooks ---------------- */
  X.set = s => {
    const lv = s.level, it = s.items, fresh = !!(lv.water || lv.cartoon || lv.quake || lv.ropes || lv.ice || lv.hum || it.some(o => KIND[o.k].x || o.pin || SWITCH[o.style] && o.style !== 'switch' || o.style === 'trap' || o.style === 'belt') || s.bots.some(o => BOT[o.k].x));
    s.heldT = -9; s.rainT = -9; s.pole = 1; s.waves = []; if (!fresh) return false;
    if (lv.water) {
      const w = lv.water, hi = max(w.y, w.then || 0); s.sea = { y: w.y, to: w.y, x0: w.x0, x1: w.x1, v: w.rate || 0.85, flow: w.flow || 0 }; const f = { friction: 0.5, restitution: 0.1 };
      for (const [x, h] of [[w.x0 - 0.18, w.lip || hi + 0.12], [w.x1 + 0.18, w.lip || hi + 0.12]]) { const b = s.world.createBody(); b.createFixture(new pl.Box(0.18, h / 2 - 0.16, V(x, h / 2 - 0.16)), f); b.createFixture(new pl.Circle(V(x, h - 0.2), 0.2), f); b.setUserData({ type: 'ground', mat: 'ceramic', lip: h, x }); }
    }
    if (lv.ropes) s.ropes = lv.ropes.map(r => { const o = it[r.i], lp = V(r.at[0], r.at[1]), e = o.body.getWorldPoint(lp), L = hypot(e.x - r.a[0], e.y - r.a[1]); return { a: r.a, o, lp, L, x: e.x, y: e.y, j: s.world.createJoint(new pl.RopeJoint({ maxLength: L + 0.004, localAnchorA: V(r.a[0], r.a[1]), localAnchorB: lp, collideConnected: true }, s.floor, o.body)) }; });
    if (lv.quake || lv.hum) for (const l of [it, s.bots]) for (const o of l) o.at0 = [o.x, o.y, o.a];
    for (const o of it) if (o.k === 'letter') { o.pol = o.spec.pol || 1; (s.letters = s.letters || []).push(o); }
    for (const b of s.bots) { const k = BOT[b.k]; if (k.drive) b.roam = b.spec.roam || [b.x - 1.5, b.x + 1.5]; if (k.more) b.more = k.more; }
    s.mags = it.some(o => KIND[o.k].mag) || !!s.letters; s.arms = it.filter(o => o.k === 'arm'); s.moving1 = it.some(o => o.style === 'belt'); return true;
  };
  X.air = (s, t, loose) => {
    if (s.stopAt && t >= s.stopAt) { s.stopAt = 0; if (!s.held) stop(s, t, 1.5, s.stopped); }
    if (s.held) { if (t >= s.heldT) thaw(s); else { if (s.ropes) ropes(s, t); return; } }
    if (s.sea) water(s, t, loose); if (s.level.cartoon) cartoon(s, t); if (s.level.quake || s.level.hum) stir(s); if (s.level.quake) stomp(s, t); if (s.growing && s.growing.length) growing(s, t); if (s.rainT > 0) rain(s, t); if (s.ropes) ropes(s, t); if (s.mags) magnets(s, t); if (s.moving1) belts(s, t);
    for (const o of s.bots) { if (o.roam) drive(s, o, t); if (o.k === 'icer') icer(s, o, t); }
    if (s.arms && s.arms.length) for (const o of s.arms) if (!o.dead) o.body.setAngularVelocity(s.shots ? o.spec.spin || 1 : 0);
  };
  X.busy = s => !!(s.steps && s.steps.length) || s.humT > s.t - (s.level.hum || [0])[0] || !!s.held || !!s.stopAt || s.rainT > s.t - 3 || !!(s.growing && s.growing.length) || !!(s.sea && s.sea.to !== s.sea.y) || s.items.some(o => o.hangT && !o.fell) || s.bots.some(o => o.hangT && !o.fell || o.fresh > s.t - 1.5);
  /* everybody has been thrown: ropes and water are allowed to calm down */
  X.ease = s => { if (s.eased) return; s.eased = 1; for (const R of s.ropes || []) if (!R.cut && !R.o.dead) R.o.body.setLinearDamping(0.7); };
  /* what hangs from a rope or floats, and whatever is riding on it */
  X.riders = s => {
    const M = new Map(), q = []; for (const R of s.ropes || []) if (!R.cut && !R.o.dead) { M.set(R.o, 'hung'); q.push(R.o); } if (s.sea) for (const l of [s.items, s.bots]) for (const o of l) if (o.uw && !o.fixed && !o.dead && !M.has(o)) { M.set(o, 'wet'); q.push(o); }
    while (q.length) { const o = q.pop(), k = M.get(o); for (let c = o.body.getContactList(); c; c = c.next) { if (!c.contact.isTouching()) continue; const u = c.other.getUserData(); if (!u || u.type !== 'item' && u.type !== 'bot' || u.fixed || u.still || u.dead || M.has(u)) continue; M.set(u, k); q.push(u); } } return M;
  };
  X.knock = (s, o, by, J) => {
    if (by && by.type === 'bunny' && J > 0.4) o.stir = 1;
    if (o.k === 'pip') { if (J > 0.5 && s.shots && !o.sprung) (s.loosen = s.loosen || []).push([o]); return true; } if (o.swell) return true;
    if (by && by.type === 'bunny') { if (by.k === 'squelch' && s.sea && o.type === 'item' && !o.soaked) { o.soaked = s.t; s.events.push({ e: 'soak', x: o.x, y: o.y, id: o.id }); } if (by.k === 'polly') by.onto = o; if (o.type === 'bot' && s.held) s.stat.caught = 1; }
    if (o.pin && J > 0.9) { const b = by && by.type === 'bunny' ? by : null; (s.loosen = s.loosen || []).push([o, b ? b.vx * 0.3 : 0, b ? b.vy * 0.2 : 0]); } return false;
  };
  X.hurt = (s, o, d) => { o.stir = 1; if (o.k === 'pip') { sprout(s, o); return true; } if (o.swell) return true; if (o.pin && d > 0.3) unpin(s, o); return false; };
  X.gone = (s, o) => { if (KIND[o.k].mag || o.k === 'vine' || o.pin) for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still && !q.pin) q.body.setAwake(true); };
  X.after = s => { const q = s.loosen; s.loosen = null; for (const [o, x, y] of q) if (!o.dead) { if (o.k === 'pip') sprout(s, o); else unpin(s, o, x, y); } };          // the world cannot be changed in the middle of a knock

  /* ---------------- the newer bunnies ---------------- */
  const aimOf = (s, b, v, u) => { const sp = hypot(v.x, v.y); if (sp > 3) return [v.x / sp, v.y / sp]; const e = v.x * u[1] - v.y * u[0] < -0.4 ? -1 : 1; return [u[1] * e, -u[0] * e]; }, JET = 6.6;
  const inJet = (o, p, d) => { const q = o.body.getPosition(), rx = q.x - p.x, ry = q.y - p.y, a = rx * d[0] + ry * d[1], w = abs(rx * d[1] - ry * d[0]), z = o.r || min(o.w, o.h) * 0.5 + abs(o.w - o.h) * 0.18; return a > -0.3 && a < JET + z && w < 0.42 + 0.14 * a + z ? max(0, a) : -1; };
  X.power.jet = (s, b, ev, p, v, u) => { const d = aimOf(s, b, v, u); b.trick = 'jet'; b.jet = [s.t, d[0], d[1]]; ev.dir = d; b.body.setGravityScale(0.1); b.body.setLinearVelocity(V(-d[0] * 2.2, -d[1] * 2.2 + (s.g ? 0.8 : 0))); if (b.touchT < 0) b.touchT = s.t; };
  /* Rerun: the same throw again, and it leaves the slingshot the very moment you tap. About one time in three it is exactly the same. Otherwise it is a touch off.
     The luck comes from the throw and the moment of the tap, so a replay always shows what really happened. */
  function luck(...v) { let a = 2166136261; for (const x of v) { a ^= Math.round(x * 1e4) | 0; a = Math.imul(a, 16777619); a ^= a >>> 13; } return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  X.power.echo = (s, b, ev) => {
    const r = luck(b.from[0], b.from[1], s.n, s.shots), q = Sim.clampPull(b.from[0], b.from[1]), same = String(s.level.id).startsWith('demo') || r() < 0.34, a = Math.atan2(q.y, q.x) + (same ? 0 : (r() < 0.5 ? -1 : 1) * (0.012 + 0.036 * r())), d = same ? q.d : clamp(q.d * (1 + (r() - 0.5) * 0.05), SLING.min, SLING.pull);
    const px = cos(a) * d, py = sin(a) * d, v = Sim.speedFor('rerun', d, s.level), e = s.spawnBunny('echo', SLING.x + px, SLING.y + py, -cos(a) * v, -sin(a) * v); e.body.setGravityScale(0); e.sling = { ux: -cos(a), uy: -sin(a) }; ev.from = [px, py]; ev.same = same;
    s.events.push({ e: 'again', x: SLING.x, y: SLING.y, id: e.id, same });
  };
  X.power.plant = (s, b, ev, p, v, u, low) => { if (low) { root(s, b); return; } b.trick = 'dive'; b.diveT = s.t; b.body.setLinearVelocity(V(v.x * 0.12 - u[0] * 15, (u[1] < 0.9 ? v.y * 0.12 : 0) - u[1] * 15)); };
  const MAG = { r: 6.2, t: 1.4, a: 11, b: 56 };
  X.power.magnet = (s, b, ev, p, v) => { b.trick = 'mag'; b.magT = s.t; ev.onto = !!(b.onto && !b.onto.dead); b.body.setGravityScale(0.25); b.body.setLinearVelocity(V(v.x * 0.25, v.y * 0.25)); if (b.touchT < 0) b.touchT = s.t; for (const o of s.items.slice()) if (o.pin && !KIND[o.k].mag && s.reach(o, p.x, p.y).d < 4.2) unpin(s, o); };
  /* the first thing underneath that will not move */
  function ground(s, x, y, u) { let k = 1, hit = null; s.world.rayCast(V(x + u[0] * 0.05, y + u[1] * 0.05), V(x - u[0] * 26, y - u[1] * 26), (f, q, n, a) => { const o = f.getBody().getUserData(); if (!o || o.type === 'bunny' || o.type === 'bot' || o.type === 'item' && !o.fixed && !o.still && !o.pin) return -1; k = a; hit = [q.x, q.y]; return a; }); return hit; }
  const stalk = (s, x, y) => { const u = s.up(x, y), g = ground(s, x, y, u) || [x - u[0] * 0.4, y - u[1] * 0.4], d = hypot(x - g[0], y - g[1]); return { g, u, H: clamp(d + 2.3, 3.4, 7.4) }; };
  function root(s, b) { const p = b.body.getPosition(), k = stalk(s, p.x, p.y); b.trick = 0; b.planted = s.t; b.body.setGravityScale(1); vine(s, k.g[0], k.g[1], k.H, Math.atan2(-k.u[0], k.u[1]), b); s.stat.planted = 1; }
  X.tick = (s, b, t) => {
    const p = b.body.getPosition();
    if (b.trick === 'jet') {
      const q = t - b.jet[0], d = [b.jet[1], b.jet[2]]; if (q > 0.6) { b.trick = 0; b.body.setGravityScale(1); return; }
      for (const l of [s.items, s.bots]) for (const o of l.slice()) { if (o.fixed || o.still || o.dead) continue; const a = inJet(o, p, d); if (a < 0) continue; if (o.k === 'pip') { sprout(s, o); continue; } if (o.pin) { unpin(s, o); continue; } const m = o.body.getMass(), f = 66 * (1 - a / (JET + 2)) * m / (1 + m * 0.16) * (BEST.squelch[o.mat] || 1); o.body.setAwake(true); o.body.applyForceToCenter(V(d[0] * f, d[1] * f + (s.g ? 4.5 * m : 0)), true); if (o.type === 'bot' && s.n % 12 === 0) s.hurt(o, 0.42 * (1 - a / (JET + 1.4)) + 0.14, false, 'soaked'); }
    } else if (b.trick === 'dive') { if (b.touchT >= 0) root(s, b); else if (t - b.diveT > 2.5) b.trick = 0; }
    else if (b.trick === 'mag') {
      if (t - b.magT > MAG.t) { b.trick = 0; b.body.setGravityScale(1); s.events.push({ e: 'let go', x: p.x, y: p.y }); return; }
      const on = b.onto && !b.onto.dead && !b.onto.fixed && !b.onto.still && b.onto.type !== 'ground' && s.reach(b.onto, p.x, p.y).d < b.r + 0.6 ? b.onto : null, c = on ? on.body.getPosition() : p; b.hold = on; let rx = 0, ry = 0;
      for (const l of [s.items, s.bots]) for (const o of l) { if (o === on || o.fixed || o.still || o.pin || o.dead || !metal(o)) continue; const q = o.body.getPosition(), dx = c.x - q.x, dy = c.y - q.y, d = hypot(dx, dy) || 1; if (d > MAG.r) continue; const m = o.body.getMass(), f = (MAG.a + MAG.b * (1 - d / MAG.r)) * m * (o.cap < 900 ? 0.25 : 1); o.body.applyForceToCenter(V(dx / d * f, dy / d * f + s.g * 0.8 * m), true); rx -= dx / d * f; ry -= dy / d * f; }
      if (on) { const m = on.body.getMass(), F = hypot(rx, ry), k = F > 30 * m ? 30 * m / F : 1; on.body.applyForceToCenter(V(rx * k, ry * k), true); }
      { const q = (on || b).body, w = q.getLinearVelocity(), z = hypot(w.x, w.y), top = on ? 4 : 2.6; if (z > top) q.setLinearVelocity(V(w.x / z * top, w.y / z * top)); }      // whatever everything is flying toward stays more or less where it is
    }
  };
  X.see.jet = (s, b, p, v, u) => { const d = aimOf(s, b, v, u); return { kind: 'jet', x: p.x, y: p.y, a: Math.atan2(d[1], d[0]), len: JET, bots: s.bots.filter(o => !o.out && inJet(o, p, d) >= 0).map(o => o.id) }; };
  X.see.echo = (s, b) => { const q = Sim.clampPull(b.from[0], b.from[1]), v = Sim.speedFor('rerun', q.d, s.level); return { kind: 'again', pts: Sim.path(s.view1 || s.level, SLING.x, SLING.y, -q.x / q.d * v, -q.y / q.d * v, 3.2, 0.06, 'rerun'), bots: [] }; };
  X.see.plant = (s, b, p, v, u) => { const k = stalk(s, p.x, p.y), top = [k.g[0] + k.u[0] * k.H, k.g[1] + k.u[1] * k.H]; return { kind: 'stalk', x: k.g[0], y: k.g[1], x2: top[0], y2: top[1], bots: s.bots.filter(o => { if (o.out) return false; const q = o.body.getPosition(), rx = q.x - k.g[0], ry = q.y - k.g[1], a = rx * k.u[0] + ry * k.u[1]; return a > 0 && a < k.H + 1.2 && abs(rx * k.u[1] - ry * k.u[0]) < o.w / 2 + 0.3; }).map(o => o.id) }; };
  X.see.magnet = (s, b, p) => {
    // The object Polly is holding becomes the center of the field.
    const a = b.onto, on = a && !a.dead && !a.fixed && !a.still && a.type !== 'ground' && s.reach(a, p.x, p.y).d < b.r + 0.6 ? a : null;
    const c = on ? on.body.getPosition() : p;
    const bots = s.bots.filter(o => {
      if (o === on || o.out || o.dead || o.fixed || o.still || o.pin) return false;
      const q = o.body.getPosition();
      return hypot(q.x - c.x, q.y - c.y) <= MAG.r;
    }).map(o => o.id);
    return { kind: 'ring', x: c.x, y: c.y, r: MAG.r, bots };
  };

  Object.assign(GOALS, {
    skip: { ok: (s, n) => (s.stat.skips || 0) >= n, say: n => n === 1 ? 'Skip a bunny off the water and win' : `Skip one bunny ${['', '', 'twice', 'three times', 'four times'][n]} and win` },
    dunk: { ok: (s, n) => (s.stat.dunked || 0) >= n, say: n => `Get ${['', 'a robot', 'two robots', 'three robots', 'four robots'][n]} wet and win` },
    hands: { ok: s => !s.stat.pressed, say: (n, lv) => { const T = { faucet: 'Win without touching the faucet', pause: 'Win without pressing Pause', buzzer: 'Win without touching the buzzer', cloud: 'Win without making it rain', poles: 'Win without flipping the magnets', cannon: 'Win without firing the cannon', ignite: 'Win without pressing the button' }, o = lv && lv.items.find(q => T[q.style]); return o ? T[o.style] : 'Win without pressing the button'; } },
    caught: { ok: s => !!s.stat.caught, say: () => 'Nail a robot while time is stopped' },
    fallow: { ok: s => !s.stat.grown, say: () => 'Win without growing a thing' },
    harvest: { ok: (s, n) => (s.stat.grown || 0) >= n, say: n => `Sprout ${['', 'a seed', 'two seeds', 'three seeds', 'four seeds'][n]} and win` },
    cut: { ok: (s, n) => (s.stat.cut || 0) >= n, say: n => `Snap ${['', 'a rope', 'two ropes', 'three ropes'][n]} and win` },
    neatly: { ok: (s, n) => (s.stat.unpin || 0) <= n, say: n => n === 0 ? 'Win with everything still pinned up' : `Win and knock down no more than ${['', 'one thing', 'two things'][n]}` }
  });
  /* what the Great Pom does in each of the newer places, on top of what he always does: a wave, a moment, a harvest. On the fridge he is a magnet from the start. */
  X.grand = (s, b) => {
    const p = b.body.getPosition(); if (s.pomCamp === 3) { s.stopAt = s.t + 0.32; s.stopped = { x: p.x, y: p.y }; s.extra = true; }
    else if (s.pomCamp === 4) { for (const o of s.items.slice()) if (o.k === 'pip' && !o.dead) sprout(s, o); let n = 0; for (const q of s.bots.slice()) if (!q.out && !q.dead && n++ < 5) { const c = q.body.getPosition(); vine(s, c.x, 0, clamp(c.y + 1.5, 1.8, 5)); } }
  };
  /* surprises that come from the scenery */
  X.eggs.crate = (s, up, P) => { const x = up.length ? P(up[0]).x : 15; for (let i = 0; i < 2; i++) { const o = s.addItem({ k: 'crate', x: x + i * 0.3, y: s.level.top + 4.5 + i * 1.6, w: 1.1, h: 1.1, seed: i + 3 }); o.body.setAwake(true); o.body.setLinearVelocity(V(0, -4)); } };
  X.eggs.noodles = (s, up, P) => { const x = up.length ? P(up[up.length - 1]).x : 15, o = s.addItem({ k: 'takeout', x, y: s.level.top + 5, w: 1.1, h: 1.2, seed: 2 }); o.body.setAwake(true); o.body.setLinearVelocity(V(0, -5)); };
  X.eggs.chain = s => { if (s.sea) s.sea.to = max(0.7, s.sea.y - 0.7); };
  Object.assign(X, { under, sprout, vine, unpin, metal, HEAVY });
  return Sim;
});
