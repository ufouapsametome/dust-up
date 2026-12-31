/* Dust-Up: the rules and the physics.
   No drawing and no page code in here, so the same file runs in the game and in the level tester. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('../lib/planck.min.js'));
  else root.Sim = make(root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (pl) {
  'use strict';

  const V = (x, y) => new pl.Vec2(x, y);
  const STEP = 1 / 120;
  const GRAVITY = 13;
  const PACE = 0.66;                        // the game shows time at this speed: shots drift, forts come down slowly enough to watch
  const SLING = { x: 2.7, y: 2.62, pull: 2.3, min: 0.42, speed: 17.8 };
  const SKIN = 0.008;                       // keeps touching blocks from nudging each other apart

  /* hp = strength of a tiny piece, hpA = extra strength per unit of area, min = knocks weaker than this do nothing,
     keep = how much speed a bunny keeps after smashing through one */
  const MAT = {
    card:    { density: 0.36, friction: 0.62, bounce: 0.04, hp: 2.0, hpA: 1.4, min: 0.9, keep: 0.84, score: 60 },
    paper:   { density: 0.70, friction: 0.62, bounce: 0.03, hp: 9.0, hpA: 4.0, min: 2.0, keep: 0.50, score: 120 },
    wax:     { density: 0.55, friction: 0.55, bounce: 0.05, hp: 3.6, hpA: 2.0, min: 1.3, keep: 0.72, score: 90 },
    wood:    { density: 0.62, friction: 0.66, bounce: 0.06, hp: 4.2, hpA: 5.0, min: 1.7, keep: 0.60, score: 110 },
    glass:   { density: 0.80, friction: 0.40, bounce: 0.02, hp: 1.4, hpA: 1.3, min: 0.7, keep: 0.88, score: 80 },
    sugar:   { density: 0.62, friction: 0.70, bounce: 0.02, hp: 1.8, hpA: 1.2, min: 0.8, keep: 0.86, score: 50 },
    plastic: { density: 0.95, friction: 0.50, bounce: 0.12, hp: 12,  hpA: 9.0, min: 2.4, keep: 0.45, score: 130 },
    ceramic: { density: 1.55, friction: 0.52, bounce: 0.03, hp: 13,  hpA: 7.0, min: 3.0, keep: 0.36, score: 190 },
    metal:   { density: 2.00, friction: 0.48, bounce: 0.05, hp: 26,  hpA: 14,  min: 4.0, keep: 0.30, score: 220 },
    soap:    { density: 0.80, friction: 0.10, bounce: 0.05, hp: 5.0, hpA: 3.0, min: 1.6, keep: 0.62, score: 90 },
    rubber:  { density: 0.75, friction: 0.90, bounce: 0.60, hp: 30,  hpA: 8.0, min: 4.0, keep: 0.50, score: 120 },
    foam:    { density: 0.22, friction: 0.90, bounce: 0.72, hp: 16,  hpA: 5.0, min: 3.0, keep: 0.50, score: 90 },
    cake:    { density: 0.40, friction: 0.80, bounce: 0.04, hp: 4.0, hpA: 2.0, min: 1.2, keep: 0.72, score: 90 },
    rock:    { density: 1.00, friction: 0.80, bounce: 0.04, hp: 4.0, hpA: 3.2, min: 1.5, keep: 0.60, score: 130 },
    can:     { density: 0.62, friction: 0.46, bounce: 0.10, hp: 4.4, hpA: 3.4, min: 1.5, keep: 0.60, score: 140 },
    vinyl:   { density: 0.75, friction: 0.62, bounce: 0.05, hp: 3.0, hpA: 2.4, min: 1.3, keep: 0.70, score: 90 },
    scrap:   { density: 1.30, friction: 0.60, bounce: 0.12, hp: 5.0, hpA: 3.0, min: 1.8, keep: 0.60, score: 50 },
    bowl:    { density: 2.60, friction: 0.30, bounce: 0.04, hp: 90,  hpA: 20,  min: 6.0, keep: 0.20, score: 300 },
    seed:    { density: 0.90, friction: 0.60, bounce: 0.05, hp: 0.9, hpA: 0,   min: 0.9, keep: 0.90, score: 150 }
  };

  const KIND = {
    block:    { mat: 'wood', w: 1, h: 1 },
    pencil:   { mat: 'wood', w: 3.6, h: 0.24 },
    ruler:    { mat: 'wood', w: 5.4, h: 0.2, hpk: 1.7 },
    stick:    { mat: 'wood', w: 2.6, h: 0.16, hpk: 0.55 },
    spool:    { mat: 'wood', w: 0.9, h: 1.1 },
    crayon:   { mat: 'wax', w: 0.42, h: 1.9 },
    matchbox: { mat: 'card', w: 1.5, h: 0.55 },
    matchv:   { mat: 'card', w: 0.6, h: 1.5 },
    carton:   { mat: 'card', w: 1.6, h: 1.2 },
    cereal:   { mat: 'card', w: 0.9, h: 2.6, hpk: 1.5 },
    book:     { mat: 'paper', w: 3.2, h: 0.6 },
    domino:   { mat: 'plastic', w: 0.3, h: 1.3 },
    die:      { mat: 'plastic', w: 0.8, h: 0.8 },
    button:   { mat: 'plastic', r: 0.5 },
    slide:    { mat: 'glass', w: 2.6, h: 0.2, hpk: 1.2 },
    ice:      { mat: 'glass', w: 1, h: 1, hpk: 1.2 },
    vial:     { mat: 'glass', w: 0.5, h: 1.7 },
    tumbler:  { mat: 'glass', w: 2.0, h: 1.75, hpk: 1.1 },
    shaker:   { mat: 'glass', w: 0.8, h: 1.3, hpk: 1.3 },
    marble:   { mat: 'glass', r: 0.32, hpk: 7 },
    sugar:    { mat: 'sugar', w: 0.7, h: 0.7 },
    tin:      { mat: 'metal', w: 1.7, h: 0.6 },
    battery:  { mat: 'metal', w: 0.55, h: 1.9 },
    coin:     { mat: 'metal', r: 0.42 },
    bearing:  { mat: 'metal', r: 0.36 },
    eraser:   { mat: 'rubber', w: 1.5, h: 0.6 },
    sponge:   { mat: 'foam', w: 2, h: 0.8 },
    kernel:   { mat: 'seed', r: 0.27 },
    mug:      { mat: 'ceramic', w: 1.15, h: 1.2 },
    tile:     { mat: 'ceramic', w: 2.4, h: 0.34 },
    soap:     { mat: 'soap', w: 1.5, h: 0.6 },
    jug:      { mat: 'plastic', w: 1.1, h: 1.9, hpk: 0.7 },
    peg:      { mat: 'wood', w: 1.7, h: 0.3 },
    sockball: { mat: 'foam', r: 0.42, hpk: 0.5 },
    candle:   { mat: 'wax', w: 0.28, h: 1.0 },
    cake:     { mat: 'cake', w: 1.2, h: 1.0 },
    icing:    { mat: 'sugar', w: 4, h: 0.3, hpk: 1.6 },
    dock:     { mat: 'plastic', w: 0.95, h: 0.75, hpk: 0.36 },
    superball:{ mat: 'rubber', r: 0.40, hpk: 0.8 },
    bowling:  { mat: 'bowl', r: 0.58 },
    pin:      { mat: 'wood', w: 0.42, h: 1.4, hpk: 0.8 },
    record:   { mat: 'vinyl', w: 2.8, h: 0.16 },
    rock:     { mat: 'rock', w: 1.1, h: 0.85 },
    boulder:  { mat: 'rock', r: 0.6, hpk: 1.4 },
    slab:     { mat: 'rock', w: 3, h: 0.32 },
    can:      { mat: 'can', w: 1.0, h: 1.3 },
    tray:     { mat: 'can', w: 3, h: 0.18, hpk: 1.2 },
    mast:     { mat: 'can', w: 0.24, h: 2.0 },
    nut:      { mat: 'scrap', w: 0.42, h: 0.42 },
    gear:     { mat: 'scrap', r: 0.27 },
    window:   { mat: 'glass', w: 0.3, h: 2.6, hpk: 1.5, still: true },
    satellite:{ mat: 'plastic', w: 1.7, h: 0.55, hpk: 0.24, still: true },
    plug:     { mat: 'rubber', w: 1.5, h: 1.5, hpk: 0.09, still: true },          // the stopper in a cosmic plughole
    duck:     { mat: 'rubber', w: 1.0, h: 0.86, hpk: 0.24 },
    prop:     { mat: 'paper', w: 2, h: 2 }      // fixed scenery: magazine piles, cookie tins, suitcases, shelves
  };

  const BOT = {
    mini:    { w: 0.82, h: 0.56, hp: 1.7, min: 0.6, density: 0.84, score: 1500 },          // a dome: round on top, heavy underneath
    sweeper: { w: 1.26, h: 0.48, hp: 3.5, min: 0.8, density: 0.90, score: 2500 },          // a disc: wide, low and flat enough to stand on
    max:     { w: 1.70, h: 0.82, hp: 13,  min: 1.4, density: 1.10, score: 4000 },
    fan:     { w: 1.15, h: 1.30, hp: 4.2, min: 0.9, density: 0.75, score: 3000, wind: { len: 5.4, push: 27 } },
    hover:   { w: 1.15, h: 0.62, hp: 2.4, min: 0.7, density: 0.70, score: 2500 },
    scrap:   { w: 1.55, h: 0.95, hp: 3.0, min: 0.9, density: 1.00, score: 3500, coat: 9 },
    bigvac:  { w: 3.60, h: 4.40, hp: 94,  min: 3.0, density: 1.50, score: 25000, cap: 5, suck: { len: 8.0, push: 30 } },
    upright: { w: 2.30, h: 3.70, hp: 34,  min: 2.4, density: 0.85, score: 12000, cap: 12 },   // cap: the most one blow can do
    wetvac:  { w: 2.90, h: 3.50, hp: 40,  min: 2.6, density: 0.80, score: 15000, cap: 12, wind: { len: 6.0, push: 21, at: -0.62 } }
  };

  /* bounce and roll are how a bunny carries on after landing: Fluff goes farthest, Clod is a bowling ball */
  const BUNNY = {
    fluff:   { r: 0.45, density: 1.55, power: 'hop', bounce: 0.42, roll: 0.03 },
    clod:    { r: 0.58, density: 2.80, power: 'slam', speed: 0.95, bounce: 0.08, roll: 0.02 },
    achoo:   { r: 0.47, density: 1.40, power: 'sneeze', bounce: 0.30, roll: 0.10 },
    zip:     { r: 0.42, density: 1.50, power: 'zap', speed: 1.04, bounce: 0.30, roll: 0.06 },
    shimmer: { r: 0.44, density: 1.55, power: 'scatter', bounce: 0.30, roll: 0.06 },
    tacky:   { r: 0.46, density: 1.90, power: 'yank', bounce: 0.12, roll: 0.10 },
    pocket:  { r: 0.36, density: 5.20, power: 'pull', bounce: 0.10, roll: 0.04 },
    glint:   { r: 0.20, density: 2.70, bounce: 0.55, roll: 0.05 },
    pom:     { r: 1.15, density: 2.30, power: 'burst', speed: 0.92, bounce: 0.24, roll: 0.01 },      // the Great Pom, a reward: he is not here to keep score
    tuft:    { r: 0.30, density: 2.20, bounce: 0.62, roll: 0.04 }                                    // and what he is made of
  };
  /* what each bunny is best at: extra damage against that material */
  const BEST = { shimmer: { glass: 1.5, sugar: 1.5 }, glint: { glass: 2.6, sugar: 2.4 }, clod: { wood: 1.8, wax: 1.8 }, achoo: { card: 1.6, paper: 1.3 } };
  const SPARE = 4000;                        // points for every bunny you did not need

  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const b0 = b => b.restT > 0.5;                                          // a bunny who has already come to a stop

  /* What the four newer places add. Each is filled in by tricks.js; a level that uses none of it never goes near it. */
  const X = { power: {}, see: {}, press: {}, shape: {}, eggs: {}, grand: null, roam: 0, set: null, air: null, tick: null, busy: null, knock: null, hurt: null, ko: null, gone: null, shock: null, dip: null, lee: null };          // lee: who is out of the draft when a window goes (gears2.js)
  const SWITCH = { switch: 1 };

  class Sim {
    constructor(level) {
      if (level.drain) level = { ...level, drain: { ...level.drain, on: false } };         // pulled out in this game, not in every game
      this.level = level;
      this.t = 0;
      this.score = 0;
      this.events = [];
      this.items = [];
      this.bots = [];
      this.bunnies = [];
      this.shots = 0;
      this.n = 0;                            // steps so far, and what the player did at which step, for the slow-motion replay
      this.log = [];
      this.stat = { taps: 0, broke: {}, total: 0, run: 0, best: 0 };
      this.sock = level.sock ? { x: level.sock.x, y: level.sock.y, got: false } : null;
      this.over = null;                      // 'win' | 'lose'
      this.winT = -1;
      this.quietT = 0;
      this.nextId = 1;
      this.breaking = [];
      this.right = level.right;

      this.g = level.planets ? 0 : level.g || GRAVITY;
      this.floatT = -99; this.leak = null; this.press = null; this.jolts = []; this.eggs = {};
      const w = this.world = new pl.World({ gravity: V(0, -this.g), allowSleep: true });
      const g = this.floor = w.createBody();
      if (level.pad) g.createFixture(new pl.Box(5.6, 2, V(-1.4, -2)), { friction: 0.8, restitution: 0.08 });       // just a ledge to throw from
      else g.createFixture(new pl.Box(70, 2, V(20, -2)), { friction: level.ice ? 0.05 : 0.8, restitution: 0.08 });
      g.setUserData({ type: 'ground', mat: 'floor' });
      for (const p of level.planets || []) { const b = w.createBody({ position: V(p.x, p.y) }); b.createFixture(new pl.Circle(p.r), { friction: 0.9, restitution: p.bounce || 0.06 }); b.setUserData({ type: 'ground', mat: p.mat || 'floor', planet: p }); }
      if (level.globe) {                                                                    // the inside of a glass ball, with a gap to throw through
        const G = level.globe, N = 110, a0 = G.gap[1], a1 = G.gap[0] + Math.PI * 2, pts = []; for (let i = 0; i <= N; i++) { const a = a0 + (a1 - a0) * i / N; pts.push(V(G.x + Math.cos(a) * G.r, G.y + Math.sin(a) * G.r)); }
        const b = w.createBody(); b.createFixture(new pl.Chain(pts, false), { friction: 0.85, restitution: 0.05 }); for (const q of [pts[0], pts[N]]) b.createFixture(new pl.Circle(V(q.x, q.y), 0.16), { friction: 0.5, restitution: 0.2 }); b.setUserData({ type: 'ground', mat: 'glass', globe: G });
      }
      for (const t of level.tunnels || []) for (const m of [t.a, t.b]) { const b = w.createBody({ position: V(m[0] - Math.cos(m[2]) * 0.72, m[1] - Math.sin(m[2]) * 0.72) }); b.createFixture(new pl.Circle(0.5), { friction: 0.4, restitution: 0.3 }); b.setUserData({ type: 'ground', mat: 'foam' }); }

      for (const s of level.items) this.addItem(s);
      for (const s of level.bots) this.addBot(s);
      this.queue = level.q.slice();
      this.loaded = this.queue.shift() || null;

      this.wm = null;
      w.on('begin-contact', c => this.onTouch(c));
      w.on('pre-solve', c => this.onApproach(c));
      w.on('post-solve', (c, imp) => this.onKnock(c, imp));
      this.extra = !!(X.set && X.set(this));
    }

    /* ---------- building ---------- */
    addItem(s) {
      const k = KIND[s.k], m = MAT[k.mat];
      const w = s.w, h = s.h;
      const body = this.world.createBody({
        type: k.still && (s.orbit || k.moves) ? 'kinematic' : s.fixed || k.still || s.pin ? 'static' : 'dynamic', position: V(s.x, s.y), angle: s.a || 0,
        awake: false, angularDamping: k.r ? 0.4 : 0.06
      });
      const f = { density: m.density * (s.heavy || 1), friction: s.slick ? 0.01 : this.level.ice ? m.friction * 0.1 : m.friction, restitution: s.style === 'sponge' || s.style === 'cushion' ? 0.86 : m.bounce };
      let area = w * h;
      if (k.r) {
        body.createFixture(new pl.Circle(w / 2), f);
        area = Math.PI * w * w / 4;
      } else if (s.k === 'tumbler') {
        const wall = 0.14, top = 0.2;
        body.createFixture(new pl.Box(w / 2 - SKIN, top / 2, V(0, h / 2 - top / 2 - SKIN)), f);
        body.createFixture(new pl.Box(wall / 2, (h - top) / 2 - SKIN, V(-w / 2 + wall / 2 + SKIN, -top / 2)), f);
        body.createFixture(new pl.Box(wall / 2, (h - top) / 2 - SKIN, V(w / 2 - wall / 2 - SKIN, -top / 2)), f);
        area = w * top + 2 * wall * h;
      } else if (s.style === 'land') { for (const L of [s.pts, ...(s.holes || [])]) body.createFixture(new pl.Chain(L.map(([x, y]) => V(x, y)), true), f);              // a cliff, a cave, a hill: any outline at all
      } else if (X.shape[s.k]) { area = X.shape[s.k](body, f, w, h, s, m) || area;
      } else if (SWITCH[s.style] && s.style !== 'switch') { body.createFixture(new pl.Box(w / 2 - SKIN, h / 2 - SKIN), { isSensor: true });
      } else if (s.style === 'wedge') {
        body.createFixture(new pl.Polygon([V(-w / 2, -h / 2), V(w / 2, -h / 2), V(0.05, h / 2), V(-0.05, h / 2)]), f);
      } else if (s.style === 'ramp') {
        body.createFixture(new pl.Polygon(s.flip ? [V(-w / 2, -h / 2), V(w / 2, -h / 2), V(w / 2, h / 2)] : [V(-w / 2, -h / 2), V(w / 2, -h / 2), V(-w / 2, h / 2)]), f);
      } else {
        body.createFixture(new pl.Box(w / 2 - SKIN, h / 2 - SKIN), f);
      }
      const hp = (m.hp + m.hpA * area) * (k.hpk || 1) * (s.strong || 1) * (this.level.stout || 1);
      const it = {
        type: 'item', id: this.nextId++, k: s.k, mat: k.mat, body, w, h, r: k.r ? w / 2 : 0, seed: s.seed, style: s.style, deco: s.deco, still: !!k.still, orbit: s.orbit || null, sw: !!SWITCH[s.style], pin: !!s.pin, spec: s,
        fixed: !!s.fixed, hp: s.weak ? hp * 0.36 : hp, max: hp, weak: !!s.weak, min: s.weak ? m.min * 0.7 : m.min, keep: m.keep, area, hitT: -1,
        score: Math.round((m.score * (0.6 + area)) / 10) * 10,
        x: s.x, y: s.y, a: s.a || 0, px: s.x, py: s.y, pa: s.a || 0, dead: false
      };
      body.setUserData(it);
      this.items.push(it);
      return it;
    }

    addBot(s) {
      const k = BOT[s.k], w = k.w, h = k.h;
      const body = this.world.createBody({ type: 'dynamic', position: V(s.x, s.y), angle: s.a || 0, awake: false, angularDamping: 0.3 });
      const f = { density: k.density, friction: 0.55, restitution: 0.08 };
      const x = w / 2 - SKIN, y = h / 2 - SKIN;
      if (s.k === 'wetvac') {
        body.createFixture(new pl.Box(1.12, 1.16, V(0.22, -y + 1.16)), { density: 1.05, friction: 0.6, restitution: 0.05 });
        body.createFixture(new pl.Box(0.92, 0.42, V(0.22, -y + 2.32 + 0.42)), f);
        body.createFixture(new pl.Box(0.42, 0.2, V(-x + 0.42, -y + 1.13)), { density: 0.3, friction: 0.5, restitution: 0.05 });
      } else if (s.k === 'bigvac') {
        body.createFixture(new pl.Box(1.42, 1.5, V(0.3, -y + 1.5)), { density: 1.8, friction: 0.9, restitution: 0.02 });
        body.createFixture(new pl.Box(1.15, 0.66, V(0.3, -y + 3.0 + 0.66)), f);
        body.createFixture(new pl.Box(0.44, 0.5, V(-x + 0.5, -y + 1.7)), { density: 0.4, friction: 0.5, restitution: 0.05 });
      } else if (X.shape[s.k]) { X.shape[s.k](body, f, w, h, s, k);
      } else if (s.k === 'fan') {
        body.createFixture(new pl.Box(x, 0.2, V(0, -y + 0.2)), { density: 1.7, friction: 0.65, restitution: 0.05 });
        body.createFixture(new pl.Polygon([V(-x * 0.62, -y + 0.4), V(x * 0.62, -y + 0.4), V(x * 0.95, y * 0.35), V(x * 0.55, y), V(-x * 0.55, y), V(-x * 0.95, y * 0.35)]), f);
      } else if (s.k === 'upright') {
        body.createFixture(new pl.Box(x, 0.42, V(0, -y + 0.42)), { density: 1.3, friction: 0.6, restitution: 0.05 });
        body.createFixture(new pl.Box(0.56, 1.2, V(-0.1, -y + 0.84 + 1.2)), f);
        body.createFixture(new pl.Box(0.16, 0.2, V(-0.1, y - 0.2)), f);
      } else if (s.k === 'mini') {                                              // things roll off him, and on his back he rocks
        const dome = [V(-x + 0.04, -y), V(x - 0.04, -y)]; for (const q of [0.14, 0.62, 1.08, Math.PI / 2, Math.PI - 1.08, Math.PI - 0.62, Math.PI - 0.14]) dome.push(V(Math.cos(q) * x * (q < 0.2 || q > 2.9 ? 1.01 : 1), -y * 0.72 + Math.sin(q) * y * 1.72));
        body.createFixture(new pl.Polygon(dome), { density: k.density, friction: 0.42, restitution: 0.2 });
        const m = { mass: 0, center: V(0, 0), I: 0 }; body.getMassData(m); body.setMassData({ mass: m.mass, center: V(0, -y * 0.38), I: m.I });
      } else {
        const c = s.k === 'sweeper' ? h * 0.24 : h * 0.34;
        body.createFixture(new pl.Polygon([
          V(-x + c * 0.6, -y), V(x - c * 0.6, -y), V(x, -y + c * 0.8), V(x, y - c * 1.1),
          V(x - c * 1.2, y), V(-x + c * 1.2, y), V(-x, y - c * 1.1), V(-x, -y + c * 0.8)
        ]), f);
      }
      const b = {
        type: 'bot', id: this.nextId++, k: s.k, mat: 'bot', body, w, h, hp: k.hp * (this.level.tough || 1) * (s.hpk || 1), max: k.hp * (this.level.tough || 1) * (s.hpk || 1), coat: k.coat || 0, suck: k.suck || null, home: s.k === 'hover' || k.hover ? [s.x, s.y] : null, belly: 0, clogT: -9, min: k.min, keep: 0.55, cap: k.cap || 999, score: k.score, wind: k.wind || null, spec: s, out: false, hitT: -1,
        x: s.x, y: s.y, a: s.a || 0, px: s.x, py: s.y, pa: s.a || 0, dead: false
      };
      body.setUserData(b);
      if (b.home) { body.setGravityScale(0); body.setAngularDamping(3); }
      this.bots.push(b);
      return b;
    }

    /* ---------- the launcher ---------- */
    /* pull = vector from the resting spot back to where the finger holds the bunny */
    static clampPull(dx, dy) {
      const d = Math.hypot(dx, dy);
      const k = d > SLING.pull ? SLING.pull / d : 1;
      return { x: dx * k, y: dy * k, d: Math.min(d, SLING.pull) };
    }
    static speedFor(kind, d, lv) { return SLING.speed * (BUNNY[kind].speed || 1) * (d / SLING.pull) * (lv && lv.v || 1); }

    canLaunch() { return !!this.loaded && !this.over; }

    launch(dx, dy) {
      if (!this.canLaunch()) return null;
      const p = Sim.clampPull(dx, dy);
      if (p.d < SLING.min) return null;
      const kind = this.loaded;
      this.loaded = null;
      this.shots++;
      const ux = -p.x / p.d, uy = -p.y / p.d, v = Sim.speedFor(kind, p.d, this.level);
      const b = this.spawnBunny(kind, SLING.x + p.x, kind === 'pom' ? Math.max(SLING.y + p.y, 1.2) : SLING.y + p.y, ux * v, uy * v);
      b.body.setGravityScale(0);
      b.sling = { ux, uy }; b.from = [dx, dy];
      this.last = b;
      this.stat.run = 0;
      this.log.push(['L', this.n, dx, dy]);
      this.events.push({ e: 'launch', k: kind, pow: p.d / SLING.pull });
      return b;
    }

    spawnBunny(kind, x, y, vx, vy) {
      const k = BUNNY[kind];
      const body = this.world.createBody({ type: 'dynamic', position: V(x, y), bullet: true, angularDamping: 0.15, linearDamping: 0 });
      body.createFixture(new pl.Circle(k.r), { density: k.density, friction: 0.7, restitution: k.bounce, filterGroupIndex: -7, filterCategoryBits: 5 });          // a big wheel only ever touches bunnies
      body.setLinearVelocity(V(vx, vy));
      const b = {
        type: 'bunny', id: this.nextId++, k: kind, mat: 'fluff', body, r: k.r, born: this.t, touchT: -1, restT: 0,
        used: !k.power, power: k.power || null, vx, vy, x, y, a: 0, px: x, py: y, pa: 0, dead: false
      };
      body.setUserData(b);
      this.bunnies.push(b);
      return b;
    }

    // A turn owns its tap. Previously launched bunnies can still roll or
    // trigger their automatic effects, but never take the newest shot's input.
    active() {
      const b = this.last;
      if (!b || b.used || b.dead || b.sling || b.inside || this.over || this.t - b.born < 0.06) return null;
      if (b.power === 'yank') return b.stuck && this.t - b.stuck.t > 0.04 ? b : null;
      return b.touchT < 0 || b.restT < 0.3 ? b : null;
    }

    tap() {
      const b = this.active();
      if (!b || this.over) return false;
      this.log.push(['T', this.n]);
      this.stat.taps++;
      this.usePower(b);
      return true;
    }

    /* which way is up here, and how strongly things fall */
    up(x, y) { const [ax, ay] = this.field(x, y), a = Math.hypot(ax, ay); return a < 1 ? [0, 1, 0] : [-ax / a, -ay / a, a]; }
    /* a fresh velocity for a hop, in the air or off the ground */
    hopFrom(b, x, y, vx, vy) {
      const [ux, uy, a] = this.up(x, y), tx = uy, ty = -ux, along = vx * tx + vy * ty, rise = vx * ux + vy * uy, k = Math.max(0.5, Math.sqrt(Math.min(1, (a || GRAVITY) / GRAVITY)));
      const low = b.touchT >= 0, f = low ? (along < -0.3 ? -1 : 1) * Math.max(Math.abs(along), 3.6 * k) : along * 0.46, h = low ? 7.6 * k : Math.max(rise, 0) * 0.2 + 7.6 * k;
      return [tx * f + ux * h, ty * f + uy * h];
    }

    usePower(b) {
      b.used = true;
      const p = b.body.getPosition(), v = b.body.getLinearVelocity(), low = b.touchT >= 0, u = this.up(p.x, p.y), sp = Math.hypot(v.x, v.y);
      const ev = { e: 'power', p: b.power, k: b.k, x: p.x, y: p.y, id: b.id, low };
      this.events.push(ev); b.restT = 0; b.powT = this.t;
      if (b.power === 'hop') {
        const h = this.hopFrom(b, p.x, p.y, v.x, v.y); b.body.setLinearVelocity(V(h[0], h[1]));      // up and over, then down steeply
        b.body.setAngularVelocity(-9);
      } else if (b.power === 'slam') {
        if (low) { b.body.setLinearVelocity(V(v.x * 0.4 + u[0] * 6.4, v.y * 0.1 + u[1] * 6.4)); b.pound = this.t; }        // off the ground: a jump first
        else this.slam(b);
      } else if (b.power === 'sneeze') {
        this.blast(p.x, p.y, 3.7, 15, 3.4, b);
        const s = sp || 1;
        b.body.setLinearVelocity(V(-v.x / s * 5 - 1, -v.y / s * 2 + 5 * u[1] + (u[1] < 0.5 ? 0 : 0)));
        b.body.setAngularVelocity(10); b.again = this.t + 0.75;
      } else if (b.power === 'zap') {
        ev.arcs = this.zap(p.x, p.y);
        b.body.setLinearVelocity(V(v.x * 0.7, v.y * 0.7 + 2));
      } else if (b.power === 'scatter') {
        const a = sp > 4 ? Math.atan2(v.y, v.x) : Math.atan2(u[1], u[0]), s = Math.max(12, sp * 1.06) * (this.level.v || 1), w = sp > 4 ? 0.17 : 0.42;
        for (const o of [-2, -1, 0, 1, 2]) {
          const g = this.spawnBunny('glint', p.x + Math.cos(a + o * w * 3) * 0.2, p.y + Math.sin(a + o * w * 3) * 0.2, Math.cos(a + o * w) * s, Math.sin(a + o * w) * s);
          g.born = b.born;
        }
        this.last = this.bunnies[this.bunnies.length - 1]; if (low) this.last.touchT = this.t;
        this.drop(b, true);
      } else if (b.power === 'burst') {
        this.blast(p.x, p.y, 4.4, 15, 7, b); if (this.pomCamp > 1) X.grand(this, b); const s = 11 * (this.level.v || 1);
        for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + 0.2, q = s * (0.75 + (i * 7 % 5) * 0.12), g = this.spawnBunny('tuft', p.x + Math.cos(a) * 0.7, Math.max(0.32, p.y + Math.sin(a) * 0.7), Math.cos(a) * q + v.x * 0.35, Math.sin(a) * q + v.y * 0.2 + (u[2] ? 2 : 0)); g.touchT = this.t; }
        this.last = this.bunnies[this.bunnies.length - 1]; this.drop(b, true);
      } else if (X.power[b.power]) X.power[b.power](this, b, ev, p, v, u, low);
      else if (b.power === 'yank') this.yank(b, ev);
      else if (b.power === 'pull') {
        b.well = this.t + 1.05; b.body.setGravityScale(0); b.body.setLinearVelocity(V(0, 0)); if (b.touchT < 0) b.touchT = this.t;
        for (const o of this.bots.slice()) if (!o.out && this.reach(o, p.x, p.y).d < 2.4) this.hurt(o, 1.4, true, 'pull');
      }
    }
    slam(b) { const p = b.body.getPosition(), v = b.body.getLinearVelocity(), u = this.up(p.x, p.y), k = this.level.v ? 0.8 : 1; b.slam = true; b.boom = false; b.pound = 0; b.body.setLinearVelocity(V(v.x * 0.12 - u[0] * 23 * k, (u[2] ? v.y * 0 : 0) - u[1] * 23 * k)); }

    /* Gum: whatever Tacky is stuck to gets pulled hard back toward the launcher. */
    yank(b, ev) {
      const o = b.stuck && b.stuck.o, p = b.body.getPosition();
      b.pullT = this.t;
      ev.hard = !!(o && !o.dead && !o.fixed && !o.still && o.type !== 'ground');
      if (ev.hard) {
        const m = o.body.getMass(), dv = 17 / (1 + m * 0.28);
        o.body.setAwake(true); b.body.setAwake(true);
        o.body.applyLinearImpulse(V(-0.93 * dv * m, 0.36 * dv * m), p, true);
        b.body.applyLinearImpulse(V(-0.93 * dv * b.body.getMass(), 0.36 * dv * b.body.getMass()), p, true);
        if (o.type === 'bot') this.hurt(o, 1.2, true, 'yank');
      } else {                                              // stuck to the floor or to scenery: she pings back on her own
        this.unstick(b);
        b.body.setLinearVelocity(V(-9, 6)); b.body.setAngularVelocity(12);
      }
    }
    /* Then the gum springs her back out for a second go, this time as a wrecking ball. */
    paddle(b, t) {
      const p = b.body.getPosition(), A = [3.7, 3.7];
      if (b.swing === 1) {
        const dx = A[0] - p.x, dy = A[1] - p.y, d = Math.hypot(dx, dy) || 1, k = this.level.v || 1; b.body.setLinearVelocity(V(dx / d * 16 * k, dy / d * 16 * k + 1.2));
        if (d < 1.1 || t - b.swT > 1.5) { const q = b.stuck, ex = q.x - p.x, ey = q.y + 0.35 - p.y, e = Math.hypot(ex, ey) || 1; b.swing = 2; b.swT = t; b.body.setGravityScale(0.42); b.body.setLinearVelocity(V(ex / e * 18.5 * k, ey / e * 18.5 * k + 0.9)); b.body.setAngularVelocity(-14); this.events.push({ e: 'swing', x: p.x, y: p.y, id: b.id }); }
      } else if (b.swing === 2 && t - b.swT > 1.6) { b.swing = 3; b.body.setGravityScale(1); }
    }
    unstick(b) {
      if (b.joint) { if (!(b.stuck && b.stuck.o && b.stuck.o.dead)) this.world.destroyJoint(b.joint); b.joint = null; }
    }

    /* distance from a point to the edge of a thing, and that nearest spot */
    reach(o, x, y) {
      // Project onto the actual shapes. A circular bumper has no square corners,
      // and a hollow glass or a gap between a robot's feet is not solid.
      const p = V(x, y), b = o.body, u = b.getLocalPoint(p);
      let d2 = Infinity, nearest = u;
      for (let f = b.getFixtureList(); f; f = f.getNext()) {
        if (f.testPoint(p)) return { d: 0, x, y };
        const h = f.getShape();
        if (h.getType() === 'circle') {
          const dx = u.x - h.m_p.x, dy = u.y - h.m_p.y, d = Math.hypot(dx, dy);
          if ((d - h.m_radius) ** 2 < d2) {
            d2 = (d - h.m_radius) ** 2;
            nearest = V(h.m_p.x + dx * h.m_radius / d, h.m_p.y + dy * h.m_radius / d);
          }
        } else {
          const vs = h.m_vertices;
          for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
            const a = vs[j], c = vs[i], dx = c.x - a.x, dy = c.y - a.y;
            const t = clamp(((u.x - a.x) * dx + (u.y - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1);
            const px = a.x + t * dx, py = a.y + t * dy, q = (u.x - px) ** 2 + (u.y - py) ** 2;
            if (q < d2) { d2 = q; nearest = V(px, py); }
          }
        }
      }
      const q = b.getWorldPoint(nearest);
      return { d: Math.sqrt(d2), x: q.x, y: q.y };
    }

    /* Lightning: jumps to the nearest robot and on to the next, and runs along any metal it finds to whatever is touching it. */
    zap(x, y) {
      const arcs = [], hit = new Set();
      const strike = (b, fx, fy, dmg) => {
        if (b.coat > 0) this.strip(b);
        const p = b.body.getPosition();
        arcs.push([fx, fy, p.x, p.y]); hit.add(b);
        b.body.setAwake(true);
        b.body.applyLinearImpulse(V((p.x - x) * 0.12, 1.1 * b.body.getMass()), p, true);
        this.hurt(b, dmg, true, 'zap');
        return p;
      };
      let cx = x, cy = y, far = 3.6;
      for (let hop = 0; hop < 3; hop++) {
        let best = null, bd = far;
        for (const b of this.bots) { if (b.dead || b.out || hit.has(b)) continue; const q = this.reach(b, cx, cy); if (q.d < bd) { bd = q.d; best = b; } }
        if (!best) break;
        const p = strike(best, cx, cy, [8, 4.2, 2.4][hop]);
        cx = p.x; cy = p.y; far = 2.3;
      }
      for (const o of this.items) if ((o.k === 'dock' || o.k === 'satellite') && !o.dead) { const q = this.reach(o, x, y); if (q.d < 3.4) { arcs.push([x, y, q.x, q.y]); this.hurt(o, 12, true); } }
      const metal = this.items.filter(o => (o.mat === 'metal' || o.mat === 'can') && !o.dead), lit = [];
      let first = null, fd = 3.2;
      for (const o of metal) { if (o.spec.sealed) continue; const q = this.reach(o, x, y); if (q.d < fd) { fd = q.d; first = { o, x: q.x, y: q.y }; } }
      if (first) {
        arcs.push([x, y, first.x, first.y]); lit.push(first.o); const along = (o, a, c) => { if (!o.spec.sealed) return [a.x, a.y, c.x, c.y]; const u = o.body.getWorldPoint(V(-o.w / 2, 0)), w = o.body.getWorldPoint(V(o.w / 2, 0)); return [u.x, u.y, w.x, w.y]; };
        for (let i = 0; i < lit.length && lit.length < 9; i++) {
          const a = lit[i].body.getPosition();
          for (const o of metal) { if (lit.includes(o)) continue; const c = o.body.getPosition(), q = this.reach(lit[i], c.x, c.y), r = this.reach(o, q.x, q.y); if (r.d < 0.35) { lit.push(o); arcs.push(along(o, a, c)); } }
        }
        for (const b of this.bots.slice()) {
          if (b.dead || b.out || hit.has(b)) continue;
          for (const o of lit) { const c = b.body.getPosition(), q = this.reach(o, c.x, c.y), r = this.reach(b, q.x, q.y); if (r.d < 0.75) { strike(b, q.x, q.y, 5.5); break; } }
        }
      }
      if (this.sea) X.shock(this, x, y, arcs, hit, strike);
      if (!arcs.length) {
        for (const it of this.items.slice()) {
          if (it.dead || it.fixed || arcs.length > 2) continue;
          const q = this.reach(it, x, y);
          if (q.d < 2.6) { arcs.push([x, y, q.x, q.y]); this.hurt(it, 2.2, true); }
        }
      }
      return arcs;
    }

    /* Pushes everything away from a point. */
    blast(x, y, R, push, dmg, from) {
      const all = [...this.items, ...this.bots, ...this.bunnies];
      for (const o of all) {
        if (o.dead || o.fixed || o.inside || o === from) continue;
        const b = o.body, np = this.reach(o, x, y), d = np.d;
        if (d >= R) continue;
        const c = b.getPosition();
        let ux = c.x - x, uy = c.y - y + 0.25;
        const l = Math.hypot(ux, uy) || 1;
        ux /= l; uy /= l;
        const f = 1 - d / R, m = b.getMass(), good = from && BEST[from.k] && BEST[from.k][o.mat] || 1;
        const dv = push * (0.25 + 0.75 * f) * (good > 1 ? 1.25 : 1) / (1 + m * 0.6);
        b.setAwake(true);
        b.applyLinearImpulse(V(ux * dv * m, uy * dv * m), V((np.x + c.x * 2) / 3, (np.y + c.y * 2) / 3), true);
        if (o.type !== 'bunny') this.hurt(o, dmg * (0.35 + 0.65 * f) * (good > 1 ? 2.4 : 1), true, from ? from.power === 'sneeze' ? 'sneeze' : 'slam' : 'popcorn');
      }
    }

    /* ---------- knocks and damage ---------- */
    onTouch(c) {
      const a = c.getFixtureA().getBody().getUserData(), b = c.getFixtureB().getBody().getUserData(); a.bumpT = b.bumpT = this.t; if (a.k === 'wedge') this.ramp(a, b, c); else if (b.k === 'wedge') this.ramp(b, a, c);
      if (!c.getFixtureA().isSensor() && !c.getFixtureB().isSensor()) { this.meet(a, b); this.meet(b, a); }          // some buttons are pressed in passing
      if (a.sw && b.type !== 'ground' || b.sw && a.type !== 'ground') { const o = a.sw ? b : a; if (o.type === 'bunny' || o.type === 'item' && !o.fixed && o.body.isAwake()) this.press = a.sw ? a : b; }
    }
    meet(a, b) {
      if (!a || a.type !== 'bunny' || a.sling) return;
      if (a.touchT < 0) this.firstTouch(a); if (b && (b.type === 'item' || b.type === 'bot')) this.struck = this.struck || this.t;      // the first time anything here was really hit
      if (a.slam && !a.boom) { a.boom = true; a.slamHit = this.t; a.landed = true; }
      if (a.swing === 2) a.swing = 2.5;
      if (a.power === 'yank' && !a.stuck && !a.met && b.type !== 'bunny') a.met = b;
      if (a.k === 'zip' && b.type === 'bot' && !b.out) this.jolts.push(b, a);
    }
    firstTouch(b) {
      b.touchT = this.t;
      b.landed = true;
    }

    onApproach(c) {
      c.dv = 0;
      const A = c.getFixtureA().getBody(), B = c.getFixtureB().getBody();
      const va = A.getLinearVelocity(), vb = B.getLinearVelocity();
      const wa = A.getAngularVelocity(), wb = B.getAngularVelocity();
      if (va.x * va.x + va.y * va.y + vb.x * vb.x + vb.y * vb.y + wa * wa + wb * wb < 0.5) return;
      const m = c.getWorldManifold(null);
      if (!m) return;
      const p = m.points[0], n = m.normal;
      const pa = A.getLinearVelocityFromWorldPoint(p), pb = B.getLinearVelocityFromWorldPoint(p);
      c.dv = (pa.x - pb.x) * n.x + (pa.y - pb.y) * n.y;
      c.hx = p.x; c.hy = p.y;
    }

    onKnock(c, imp) {
      if (!(c.dv > 0.9)) return;
      let J = 0;
      const ni = imp.normalImpulses;
      for (let i = 0; i < ni.length; i++) J += ni[i] || 0;
      if (J < 0.25) return;
      const a = c.getFixtureA().getBody().getUserData(), b = c.getFixtureB().getBody().getUserData();
      this.knock(a, b, J, c); this.knock(b, a, J, c);
      if (J > 0.7) {
        const soft = a.type === 'bunny' ? b : a.type === 'ground' ? b : a;
        if (this.t - (soft.hitT || -1) > 0.09) {
          if ('hitT' in soft) soft.hitT = this.t;
          this.events.push({ e: 'hit', x: c.hx, y: c.hy, J, mat: soft.mat, by: (a.type === 'bunny' || b.type === 'bunny') ? 'bunny' : '' });
        }
      }
    }

    knock(o, by, J, c) {
      if (!o || o.type === 'ground' || o.type === 'bunny' || o.dead || o.fixed || o.out) return;
      if (this.extra && X.knock(this, o, by, J)) return;
      let k = o.dozy ? 1.7 : 1;
      if (by && by.type === 'bunny') {
        if (by.warps && o.type === 'bot') this.stat.warps = (this.stat.warps || 0) + 1;
        k *= BEST[by.k] && BEST[by.k][o.mat] || (by.k === 'glint' ? 1.5 : 1);
        if (by.slam) k *= 1.45; if (by.k === 'pom') k *= 5; else if (by.k === 'tuft') k *= 1.8;
        if (by.k === 'tacky') k *= by.swing >= 2 ? 1.55 : by.pullT ? 0.8 : 0.3;     // gum is soft: she grabs things, until she swings back
        o.lastBy = by;
      }
      if (o.k === 'wedge' && by && (by.type === 'bunny' || by.k === 'sudsy')) k *= this.glance(o, by, J * k, c);
      if (o.type === 'bot' && o.cap > 900 && !(by && by.type === 'bunny')) k *= 1.5;      // a tumble or a falling block hurts a small robot
      if (o.k === 'wedge' && !(by && by.type === 'bunny')) k *= this.t - o.rampT < 0.3 ? 0.14 : !by || by.type === 'ground' || by.fixed ? 0.5 : 1;       // being pressed into the floor by a glancing shot is not a fall, and he is built for bumps
      if (by && by.k === 'scoop' && o.type === 'bot' && Math.abs(o.x - by.x) < 0.7 && by.y - o.y < 0.5) k *= 0.25;     // he is careful with whoever he is hiding
      const d = J * k - o.min;
      if (d > 0) { this.breaking.push(o, d, by && by.type === 'bunny' ? by : null); if (o.type === 'bot') this.blame(o, !by ? 'fall' : by.type === 'bunny' ? (by.slam ? 'slam' : by.swing >= 2 ? 'swing' : by.touchT >= 0 && this.t - by.touchT > 0.25 ? 'roll' : 'direct') : by.type === 'ground' || by.fixed ? 'fall' : by.k === 'sudsy' ? 'bowled' : by.type === 'bot' ? 'robot' : 'crushed', d); }
    }

    /* nothing bounces off his plate and nothing grips it: whatever comes in goes out along it */
    ramp(o, by, c) {
      if (by.type !== 'bunny' && by.k !== 'sudsy') return; const m = c.getWorldManifold(null), v = by.body.getLinearVelocity(); if (!m) return; by.came = [v.x, v.y];
      const p = o.body.getLocalPoint(m.points[0]); if (p.x < o.w * 0.2 && p.y > -o.h * 0.46) { c.setRestitution(0); c.setFriction(0); }
    }
    /* Wedge is mostly ramp. A low shot skips up his plate and does next to nothing. Coming down steeply, slamming, hitting him in the back or dropping something on him all work. */
    glance(o, by, J, c) {
      const p = o.body.getLocalPoint(V(c.hx, c.hy)); if (by.slam || by.k === 'pom' || p.x > o.w * 0.2 || p.y < -o.h * 0.46) return 1;
      const a = o.body.getAngle(), [vx, vy] = by.came || [by.vx || 0, by.vy || 0], x = vx * Math.cos(a) + vy * Math.sin(a), y = vy * Math.cos(a) - vx * Math.sin(a); if (-y > 0.9 * Math.abs(x)) return 1; o.rampT = this.t;
      if (J > o.min && this.t - (o.clangT || -9) > 0.25) { o.clangT = this.t; this.stat.ramp = (this.stat.ramp || 0) + 1; this.events.push({ e: 'clang', id: o.id, x: c.hx, y: c.hy }); } return 0.05;
    }

    /* The big vacuum shrugs off anything beyond its cap within a quarter second, so it takes several good hits. */
    capped(o, d, how) {
      if (!o.cap || o.cap > 900 || how === 'choked') return d;
      if (!(this.t - o.blowT < (o.suck ? 1.6 : 0.25))) { o.blowT = this.t; o.blow = 0; }
      const q = Math.max(0, Math.min(d, o.cap - o.blow)); o.blow += q; return q;
    }

    /* remembers what did the most to each robot */
    blame(o, how, d) { o.dmg = o.dmg || {}; o.dmg[how] = (o.dmg[how] || 0) + d; }
    /* a coat of scrap takes the knocks first */
    soak(o, d) { if (!(o.coat > 0)) return d; o.coat -= d * 0.62; if (o.coat <= 0) this.strip(o); else this.events.push({ e: 'clang', id: o.id, x: o.x, y: o.y }); return 0; }
    strip(o) {
      o.coat = 0; const p = o.body.getPosition(); this.events.push({ e: 'strip', id: o.id, x: p.x, y: p.y });
      [['nut', -0.8, 0.5, -5, 4], ['gear', -0.3, 0.95, -2, 7], ['nut', 0.4, 0.95, 2, 7], ['gear', 0.9, 0.5, 5, 4]].forEach(([k, dx, dy, vx, vy], i) => { const n = this.addItem({ k, x: p.x + dx, y: p.y + dy, w: KIND[k].w || KIND[k].r * 2, h: KIND[k].h || KIND[k].r * 2, a: i, seed: i + 1 }); n.body.setAwake(true); n.body.setLinearVelocity(V(vx, vy)); });
    }

    hurt(o, d, now, how) {
      if (now) this.struck = this.struck || this.t;
      if (o.dead || o.fixed || o.out) return;
      if (this.extra && X.hurt(this, o, d)) return;
      if (o.type === 'bot') { d = this.soak(o, d * (o.dozy ? 1.7 : 1)); if (!(d > 0)) return; this.blame(o, how || 'power', d); }
      o.hp -= this.capped(o, d, how);
      if (o.hp <= 0) this.kill(o, null);
      else if (o.type === 'bot') this.events.push({ e: 'ouch', id: o.id, x: o.x, y: o.y, k: o.k });
      else if (now) this.events.push({ e: 'crack', id: o.id });
    }

    live() { let n = 0; for (const b of this.bots) if (!b.out) n++; return n; }
    docks() { return this.items.filter(o => (o.k === 'dock' || o.k === 'satellite') && !o.dead); }

    /* A robot out of strength wobbles and sparks for a moment before it goes. Near a charging dock it may come back. */
    knockOut(o) {
      if (o.out || o.dead) return;
      if (this.extra && X.ko(this, o)) return;
      o.out = true; o.outT = this.t; o.hp = 0; if (o.home) { o.body.setGravityScale(1); o.body.setAngularDamping(0.3); }
      const why = Object.entries(o.dmg || {}).sort((a, b) => b[1] - a[1])[0]; o.how = why ? why[0] : 'swept'; this.kos = this.kos || []; this.kos.push({ how: o.how, shot: this.shots, n: this.n });
      o.fade = o.cap < 900 ? 1.5 : (o.k === 'sudsy' ? 1.5 : 0.75) + (o.id % 4) * 0.16;          // a ball keeps rolling for a bit
      if (++this.stat.run > this.stat.best) this.stat.best = this.stat.run;
      this.events.push({ e: 'out', id: o.id, k: o.k, x: o.x, y: o.y });
      if (!this.live() && this.winT < 0) { this.winT = this.t; this.events.push({ e: 'clear', x: o.x, y: o.y }); }
    }

    kill(o, by, gone) {
      if (o.dead) return;
      if (o.type === 'bot' && !gone) { this.knockOut(o); return; }
      o.dead = true;
      const p = o.body.getPosition(), v = o.body.getLinearVelocity();
      o.x = p.x; o.y = p.y; o.a = o.body.getAngle();
      const vx = v.x, vy = v.y;
      if (by && !by.dead) {                                 // the bunny carries on through what it broke
        const keep = by.k === 'pom' ? 1 - (1 - o.keep) * 0.1 : o.keep; by.body.setLinearVelocity(V(by.vx * keep, by.vy * keep));
      }
      this.world.destroyBody(o.body);
      if (!this.over) this.score += o.score;                  // what falls over after the end does not count
      if (o.type === 'bot') {
        this.bots.splice(this.bots.indexOf(o), 1);
        this.events.push({ e: 'down', o, x: p.x, y: p.y, vx, vy, pts: o.score });
      } else {
        this.items.splice(this.items.indexOf(o), 1);
        this.stat.broke[o.mat] = (this.stat.broke[o.mat] || 0) + 1; this.stat.total++;
        this.events.push({ e: 'break', o, x: p.x, y: p.y, vx, vy, pts: o.score });
        if (o.k === 'kernel') {
          this.events.push({ e: 'pop', x: p.x, y: p.y });
          this.blast(p.x, p.y, 2.4, 11, 3.6, null);
        }
        if (this.extra) X.gone(this, o, p);
        if (o.k === 'plug') { this.level.drain.on = true; this.drainT = this.t; this.events.push({ e: 'plug', x: p.x, y: p.y }); for (const l of [this.items, this.bots]) for (const q of l) if (!q.fixed && !q.still) q.body.setAwake(true); }
        if (o.k === 'window') { this.leak = { x: p.x, y: p.y, t: this.t, dir: p.x > SLING.x ? 1 : -1 }; this.events.push({ e: 'leak', x: p.x, y: p.y }); for (const l of [this.items, this.bots]) for (const q of l) if (!q.fixed && !q.still) q.body.setAwake(true); }
      }
    }

    drop(b, silent) {
      if (b.dead) return;
      b.dead = true;
      this.unstick(b);
      const p = b.body.getPosition();
      this.events.push({ e: 'poof', k: b.k, x: p.x, y: p.y, silent: !!silent });
      this.world.destroyBody(b.body);
      this.bunnies.splice(this.bunnies.indexOf(b), 1);
    }

    /* ---------- time ---------- */
    step() {
      const t = this.t += STEP;
      this.n++;
      for (const b of this.bunnies) {
        const v = b.body.getLinearVelocity(); b.vx = v.x; b.vy = v.y;
        if (b.inside) continue;
        if (b.pullT && t - b.pullT < 0.26 && b.joint) b.body.applyForceToCenter(V(-62, 22), true);
        if (!b.sling && !b.stuck) this.blow(b);
        if (b.well) this.gather(b, t); if (b.k === 'pom' && this.pomFar && !b.sling) this.tug(b);
        if (b.swing) this.paddle(b, t);
        if (b.trick) X.tick(this, b, t);
        if (b.pound && t - b.pound > 0.3) this.slam(b);
        if (b.again && t > b.again) { b.again = 0; const p = b.body.getPosition(); this.blast(p.x, p.y, 2.6, 8, 1.7, b); this.events.push({ e: 'sniff', x: p.x, y: p.y }); if (b.touchT >= 0) { b.body.setLinearVelocity(V(v.x - 2.4, v.y + 3)); b.restT = 0; } }
      }
      this.weather(t);

      this.world.step(STEP, 8, 4);

      if (this.breaking.length) {
        const q = this.breaking; this.breaking = [];
        for (let i = 0; i < q.length; i += 3) {
          const o = q[i];
          if (o.dead || o.out) continue;
          const huge = q[i + 2] && q[i + 2].k === 'pom', d = o.type === 'bot' && !huge ? this.soak(o, q[i + 1]) : q[i + 1]; if (!(d > 0)) continue;
          o.hp -= huge ? d : this.capped(o, d);
          if (o.hp <= 0) this.kill(o, q[i + 2]);
          else if (o.type === 'bot') this.events.push({ e: 'ouch', id: o.id, x: o.x, y: o.y, k: o.k });
        }
      }

      if (this.loosen) X.after(this);
      if (this.jolts.length) { const q = this.jolts; this.jolts = []; for (let i = 0; i < q.length; i += 2) { const o = q[i], b = q[i + 1]; if (o.dead || o.out || b.dead || t - (o.joltT || -9) < 0.45) continue; o.joltT = t; if (o.coat > 0) this.strip(o); this.hurt(o, 2.4, true, 'zap'); const a = b.body.getPosition(); this.events.push({ e: 'jolt', arcs: [[a.x, a.y, o.x, o.y]], x: o.x, y: o.y }); } }

      for (let i = this.bunnies.length - 1; i >= 0; i--) {
        const b = this.bunnies[i], p = b.body.getPosition(), v = b.body.getLinearVelocity(), sp2 = v.x * v.x + v.y * v.y;
        if (b.inside) { if (t > b.inside.t) this.spit(b); continue; }
        if (b.sling) {
          if ((p.x - SLING.x) * b.sling.ux + (p.y - SLING.y) * b.sling.uy >= 0) { b.sling = null; b.body.setGravityScale(1); b.freeT = t; }
        }
        if (b.landed) {                                     // first touch, handled outside the physics callback
          b.landed = false;
          b.body.setLinearDamping(BUNNY[b.k].roll);
          if (b.slam) {
            this.events.push({ e: 'thud', x: p.x, y: p.y });
            this.blast(p.x, p.y - 0.3, 2.1, 5.5, 1.4, b);
          }
        }
        if (b.met && !b.stuck) this.stick(b, p);
        if (b.joint && (b.stuck.o.dead || b.pullT && t - b.pullT > 0.5)) this.unstick(b);
        if (b.pullT && !b.joint && !b.swing && t - b.pullT > 0.5) { b.swing = 1; b.swT = t; b.body.setGravityScale(0.2); b.body.setLinearDamping(0); }
        if (b.swing === 2.5) { b.swing = 3; b.body.setGravityScale(1); b.body.setLinearDamping(BUNNY.tacky.roll); b.touchT = t; }
        if (b.touchT >= 0) {
          // Clod can jump and slam after landing. Time the shock from the
          // actual slam impact, even if the first landing was much earlier.
          if (b.slam && ((b.boom && t - b.slamHit > 0.25) || t - b.powT > 3)) b.slam = false;
          if (b.power === 'sneeze' && !b.used && (t - b.touchT > 1.6 || b.restT > 0.15)) this.usePower(b);
          if (b.power === 'yank' && !b.used && b.stuck && t - b.stuck.t > 1.5) this.usePower(b);
          const busy = b.well || b.trick || b.swing && b.swing < 3 || b.again || b.pound || b.power === 'yank' && !b.used;
          if (sp2 < 0.0225 && !busy) b.restT += STEP; else if (sp2 > 0.04) b.restT = 0;                       // a slow roll is still a roll
          if (!busy && !b.swing) b.body.setLinearDamping(sp2 < 0.8 && !b.teeter ? 1.5 : BUNNY[b.k].roll);       // the last bit of a roll settles down
          if (!this.level.planets && this.n % 5 === 0) this.edge(b, p, sp2, t);
          if (!busy && b.restT > (b.k === 'glint' || b.k === 'tuft' ? 0.45 : 1.4)) { this.drop(b); continue; }                    // sits a moment, then goes
        }
        const far = (this.level.pad ? p.y < -9 || p.y > this.level.top + 16 : p.y < -4) || this.drained(b, p);
        if (p.x > this.right + 9 || p.x < -9 || far || t - b.born > (b.k === 'glint' || b.k === 'tuft' ? 7 : b.touchT < 0 ? 10 : 26)) this.drop(b, true);
      }

      if (this.sock && !this.sock.got) for (const b of this.bunnies) {
        const p = b.body.getPosition();
        if (Math.hypot(p.x - this.sock.x, p.y - this.sock.y) < b.r + 0.42) { this.sock.got = true; this.events.push({ e: 'sock', x: this.sock.x, y: this.sock.y }); break; }
      }
      for (let i = this.bots.length - 1; i >= 0; i--) {
        const o = this.bots[i], p = o.body.getPosition(), lost = p.x > (this.level.g || this.level.pad ? this.right + 8 : Math.min(this.right + 8, Math.max(this.right + 3, 28))) || p.x < -8 || p.y < (this.level.pad ? -9 : -4) || p.y > this.level.top + 18 || this.drained(o, p) || this.leak && t - this.leak.t < 4 && (p.x - this.leak.x) * this.leak.dir > 1.6;
        if (this.level.planets && !o.home && !o.out) { const f = this.level.drain && !this.level.drain.on ? [0, 0] : Sim.fieldAt(this.level, p.x, p.y); if (f[0] || f[1]) o.adrift = 0; else if (o.body.isAwake() && (o.adrift = (o.adrift || 0) + STEP) > 1.3) this.knockOut(o); }     // floated off into nothing
        if ((o.warps || 0) >= 4 && !o.out) { this.blame(o, 'dizzy', 99); this.knockOut(o); }
        if (lost && !o.out) this.knockOut(o);
        if (o.out && (lost || t - o.outT > o.fade)) {
          const dock = !lost && o.cap > 900 && this.winT < 0 && this.docks().find(d => { if (d.k !== 'satellite') return true; const c = d.body.getPosition(); return Math.hypot(c.x - p.x, c.y - p.y) < 5; });      // a dock cannot bring a boss back
          if (dock) {
            const c = dock.body.getPosition();
            o.out = false; o.hp = o.max * 0.7; if (o.home) { o.body.setGravityScale(0); o.body.setAngularDamping(3); } this.stat.run = Math.max(0, this.stat.run - 1);
            this.events.push({ e: 'revive', id: o.id, x: p.x, y: p.y, from: [c.x, c.y] });
          } else this.kill(o, null, true);
        }
      }
      for (let i = this.items.length - 1; i >= 0; i--) {
        const o = this.items[i];
        if (o.fixed || o.still) continue;
        const p = o.body.getPosition();
        if (this.drained(o, p) || p.x > this.right + 12 || p.x < -12 || p.y < (this.level.pad ? -10 : -4) || p.y > this.level.top + 20) { o.dead = true; this.world.destroyBody(o.body); this.items.splice(i, 1); }
      }

      if (!this.over) this.referee();
    }

    /* What pulls on a thing at this spot. */
    static fieldAt(lv, x, y) {
      if (lv.globe) { const G = lv.globe, dx = x - G.x, dy = y - G.y, d = Math.hypot(dx, dy) || 0.01, f = d < G.r + 0.2 ? G.pull * Math.min(1, d / 1.3) / d : 0; return [dx * f, dy * f]; }          // inside out: down is away from the middle
      if (lv.drain) { const D = lv.drain, dx = D.x - x, dy = D.y - y, d = Math.hypot(dx, dy) || 0.01, q = 1 - d / D.reach; if (!D.on || q <= 0) return [0, 0]; const f = (D.pull * (0.35 + 0.65 * q)) / d, s = D.swirl * q / d; return [dx * f + dy * s, dy * f - dx * s]; }     // in, and round
      if (!lv.planets) return [0, -(lv.g || GRAVITY)];
      let best = null, bd = 99;                              // whichever little world is closest is the one that pulls
      for (const p of lv.planets) { const d = Math.hypot(p.x - x, p.y - y) || 1; if (d < p.reach && d - p.r < bd) { bd = d - p.r; best = p; } }
      if (!best) return [0, 0];
      const d = bd + best.r, f = best.pull * (best.r + 0.45) / Math.max(d, best.r) / d; return [(best.x - x) * f, (best.y - y) * f];
    }
    /* A sock breathes in a little: whatever flies toward its mouth gets steered into it. */
    static sniff(lv, x, y, vx, vy) {
      let ax = 0, ay = 0;
      for (const T of lv.tunnels || []) for (const A of [T.a, T.b]) { const nx = Math.cos(A[2]), ny = Math.sin(A[2]), dx = x - A[0], dy = y - A[1], out = dx * nx + dy * ny, d = Math.hypot(dx, dy); if (d > 2 || out < 0.15 || vx * nx + vy * ny > -1) continue; const side = -dx * ny + dy * nx, f = 62 * (1 - d / 2.3); ax += side * ny * f; ay -= side * nx * f; }
      return [ax, ay];
    }
    /* Has this gone down the plughole? */
    drained(o, p) {
      const D = this.level.drain; if (!D || !D.on || o.fixed || o.still || Math.hypot(p.x - D.x, p.y - D.y) > D.r + (o.r || Math.min(o.w || 1, o.h || 1) / 2) * 0.35) return false;
      if (!o.glug) { o.glug = 1; this.events.push({ e: 'glug', x: D.x, y: D.y, bot: o.type === 'bot', big: (o.w || 0) * (o.h || 0) > 0.9 }); if (o.type === 'bot') { this.blame(o, 'drained', 99); this.stat.drained = (this.stat.drained || 0) + 1; } } return true;
    }
    field(x, y) { return this.floating() ? [0, 0] : Sim.fieldAt(this.level, x, y); }
    floating() { return this.t - this.floatT < 2.5; }

    /* Everything in the air of a level that is not plain falling: round worlds, the gravity switch, a hole in the hull, hovering, tunnels, suction. */
    weather(t) {
      const lv = this.level, loose = (f, all) => { for (const o of this.items) if (!o.fixed && !o.still) f(o); for (const o of this.bots) f(o); if (all) for (const b of this.bunnies) if (!b.sling && !b.inside && !b.dead) f(b); };
      if (lv.planets && !(lv.drain && !lv.drain.on)) loose(o => { if (!o.body.isAwake() || o.home && !o.out || o.well) return; const p = o.body.getPosition(), a = Sim.fieldAt(lv, p.x, p.y); if (lv.drain) { const v = o.body.getLinearVelocity(), m = o.body.getMass(), D = lv.drain, dx = D.x - p.x, dy = D.y - p.y, d = Math.hypot(dx, dy) || 0.01, in1 = o.type !== 'bunny' && d < D.reach, k = o.type === 'bunny' ? 0.1 : in1 ? 2.1 : 0.55, u = in1 ? 3 / d : 0, w = in1 ? Math.min(2.3, 0.85 * d) / d : 0; o.body.applyForceToCenter(V((dx * u + dy * w - v.x) * k * m, (dy * u - dx * w - v.y) * k * m), false); } if (a[0] || a[1]) { const m = o.body.getMass() * (o.type === 'bunny' ? o.body.getGravityScale() : 1); o.body.applyForceToCenter(V(a[0] * m, a[1] * m), false); } }, true);
      if (this.press && X.press[this.press.style]) { X.press[this.press.style](this, this.press, t); this.press = null; }
      if (this.press) {
        if (t - this.floatT > 4) { const s = this.press; this.floatT = t; this.world.setGravity(V(0, 0)); this.events.push({ e: 'float', x: s.x, y: s.y, id: s.id }); let i = 0; loose(o => { const m = o.body.getMass(); i++; o.body.setAwake(true); o.body.applyLinearImpulse(V(((i * 7) % 5 - 2) * 0.13 * m, (1.15 + (i * 5) % 4 * 0.24) * m), o.body.getPosition(), true); o.body.applyAngularImpulse(((i % 2) * 2 - 1) * 0.07 * m, true); }, false); }
        this.press = null;
      }
      if (this.floatT > 0 && !this.fell && !this.floating()) { this.fell = true; this.world.setGravity(V(0, -this.g)); this.events.push({ e: 'drop', x: 14, y: 0 }); loose(o => { const v = o.body.getLinearVelocity(); o.body.setAwake(true); o.body.setLinearVelocity(V(v.x, v.y - 3.2)); }, false); }
      if (this.floating()) this.fell = false;
      if (this.leak && t - this.leak.t < 2.6) {
        const L = this.leak; loose(o => { const p = o.body.getPosition(); if (X.lee && X.lee(this, o, p, L)) return; const dx = L.x + L.dir * 0.5 - p.x, dy = L.y - p.y, d = Math.hypot(dx, dy) || 1, m = o.body.getMass(); if ((p.x - L.x) * L.dir > 0.25) { o.body.applyForceToCenter(V(L.dir * 26 * m, 9 * m), true); return; } if (d > 11) return; const f = 52 * (1.2 - d / 11) * m; o.body.applyForceToCenter(V(dx / d * f, dy / d * f + (d < 4 ? 6 * m : 0)), true); }, true);
      }
      for (const o of this.bots) if (o.home && !o.out && !(this.leak && t - this.leak.t < 2.6)) {
        const p = o.body.getPosition(), v = o.body.getLinearVelocity(), m = o.body.getMass(); let fx = (o.home[0] - p.x) * 24 - v.x * 6.5, fy = (o.home[1] + Math.sin(t * 2 + o.id) * 0.12 - p.y) * 24 - v.y * 6.5; if (o.cap < 900) { fx *= 2; fy *= 2.4; } const F = Math.hypot(fx, fy), top = o.cap < 900 ? 75 : 34, c = F > top ? top / F : 1;
        o.body.applyForceToCenter(V(fx * c * m, fy * c * m), true); o.body.applyTorque(-(o.body.getAngle() * 16 + o.body.getAngularVelocity() * 3) * o.body.getInertia(), true);
      }
      for (const o of this.items) if (o.orbit) { const q = o.orbit, a = q.phase + q.speed * (t + STEP), x = q.cx + q.rx * Math.cos(a), y = q.cy + q.ry * Math.sin(a), p = o.body.getPosition(); o.body.setLinearVelocity(V((x - p.x) / STEP, (y - p.y) / STEP)); }
      if (lv.tunnels) for (const o of this.bunnies) if (!o.sling && !o.inside && !o.joint && t - (o.warpT || -9) > 0.5) { const p = o.body.getPosition(), v = o.body.getLinearVelocity(), a = Sim.sniff(lv, p.x, p.y, v.x, v.y); if (a[0] || a[1]) o.body.applyForceToCenter(V(a[0] * o.body.getMass(), a[1] * o.body.getMass()), true); }
      for (const T of lv.tunnels || []) for (const [A, B] of [[T.a, T.b], [T.b, T.a]]) loose(o => {
        if ((o.r || Math.max(o.w, o.h) / 2) > 0.62 || t - (o.warpT || -9) < 0.4 || o.joint) return; const p = o.body.getPosition(), v = o.body.getLinearVelocity(), nx = Math.cos(A[2]), ny = Math.sin(A[2]), dx = p.x - A[0], dy = p.y - A[1], out = dx * nx + dy * ny, side = Math.abs(-dx * ny + dy * nx);
        if (out > 0.55 || out < -0.3 || side > 0.62 || v.x * nx + v.y * ny > -0.4) return;
        const r = B[2] - A[2] + Math.PI, c = Math.cos(r), s = Math.sin(r), k = Math.max(1, 7 * (lv.v || 1) / (Math.hypot(v.x, v.y) || 1)); o.warpT = t; o.body.setTransform(V(B[0] + Math.cos(B[2]) * 0.75, B[1] + Math.sin(B[2]) * 0.75), o.body.getAngle() + r); o.body.setLinearVelocity(V((v.x * c - v.y * s) * k, (v.x * s + v.y * c) * k)); o.body.setAwake(true); o.warps = (o.warps || 0) + 1;
        this.events.push({ e: 'warp', from: [A[0], A[1]], to: [B[0], B[1]], id: o.id, n: o.warps || 0, bunny: o.type === 'bunny' }); this.warped = o;
      }, true);
      for (const o of this.bots) if (o.suck && !o.out && t > o.clogT) this.inhale(o, t);
      if (this.extra) X.air(this, t, loose);
      for (const o of this.bots) if (o.carried) { const v = o.body.getLinearVelocity(); o.body.setAwake(true); o.body.setLinearVelocity(V(3.4, v.y)); if (t - o.carried > 2.2 && !o.out) this.knockOut(o); }
    }

    /* Pocket's little gravity well */
    gather(b, t) {
      const p = b.body.getPosition(); b.body.setLinearVelocity(V(0, 0)); b.restT = 0;
      if (t > b.well) { b.well = 0; b.body.setGravityScale(1); b.body.setLinearVelocity(V(0, -1)); this.events.push({ e: 'let go', x: p.x, y: p.y }); return; }
      for (const l of [this.items, this.bots]) for (const o of l) { if (o.fixed || o.still || o.dead) continue; const q = o.body.getPosition(), dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy) || 1; if (d > 5.4) continue; const f = (10 + 52 * (1 - d / 5.4)) * o.body.getMass(); o.body.applyForceToCenter(V(dx / d * f, dy / d * f + (this.level.planets ? 0 : this.g * 0.8 * o.body.getMass())), true); }
    }

    /* On the far side the Great Pom is big enough that things fall toward him. */
    tug(b) {
      const p = b.body.getPosition(); for (const l of [this.items, this.bots]) for (const o of l) { if (o.fixed || o.still || o.dead) continue; const q = o.body.getPosition(), dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy) || 1; if (d > 6.5) continue; const f = (9 + 30 * (1 - d / 6.5)) * o.body.getMass(); o.body.applyForceToCenter(V(dx / d * f, dy / d * f + (this.level.planets ? 0 : this.g * 0.6 * o.body.getMass())), true); }
    }

    /* The Vacuum of Space pulls in whatever is loose, then has to deal with it. */
    mouth(o) { const p = o.body.getPosition(), a = o.body.getAngle(), lx = -o.w / 2 - 0.05, ly = -o.h / 2 + 1.7; return [p.x + lx * Math.cos(a) - ly * Math.sin(a), p.y + lx * Math.sin(a) + ly * Math.cos(a)]; }
    inhale(o, t) {
      if (!this.shots) return; const [mx, my] = this.mouth(o), s = o.suck, eat = [];      // he waits for somebody to throw something
      const pull = q => { if (q.dead || q.fixed || q.still || q.inside || q.sling || q.joint || q.k === 'pom') return; const p = q.body.getPosition(), dx = mx - p.x, dy = my - p.y, d = Math.hypot(dx, dy) || 1; if (dx < -0.5 || d > s.len) return; if (d < 0.75 + (q.r || Math.min(q.w, q.h) / 2) * 0.5) { eat.push(q); return; } if (!(q.type === 'bunny') && q.body.getMass() > 2.6) return; const f = s.push * (1 - d / s.len) * (q.type === 'bunny' ? 1 : 0.85) * q.body.getMass(); q.body.applyForceToCenter(V(dx / d * f, dy / d * f + 5 * q.body.getMass()), true); };
      /* bunnies, and whatever has been knocked loose */
      for (const b of this.bunnies) pull(b); for (const q of this.items) { const v = q.body.getLinearVelocity(); if (v.x * v.x + v.y * v.y > 0.12 || q.tugged || Math.hypot(q.x - mx, q.y - my) < 3.2) { q.tugged = true; pull(q); } } for (const q of eat) this.swallow(o, q, t, mx, my);
    }
    swallow(o, q, t, mx, my) {
      if (o.out || q.dead) return; const ev = { e: 'gulp', id: o.id, x: mx, y: my, k: q.k, bunny: q.type === 'bunny' }; let d = 0;
      if (q.type === 'bunny') {
        const K = { fluff: [2.5, 0.7], clod: [11, 0.9], achoo: [15, 0.9], zip: [13, 0.7], shimmer: [9, 0.7], tacky: [8, 0.8], pocket: [14, 1.0], glint: [2.4, 0.3] }[q.k] || [2, 0.6]; q.used = true; q.well = 0; q.again = 0; q.pound = 0; this.unstick(q); q.inside = { t: t + K[1], d: K[0], o }; q.body.setActive(false); if (q.touchT < 0) q.touchT = t; ev.wait = K[1]; ev.bad = K[0] > 5; o.clogT = t + K[1] + (q.k === 'tacky' ? 4.5 : q.k === 'clod' ? 2 : 0.5); this.events.push(ev); return;
      }
      if (q.k === 'kernel') { d = 9; ev.bad = true; } else if (['metal', 'ceramic', 'bowl', 'rock', 'scrap'].includes(q.mat)) { d = 7; ev.bad = true; o.clogT = t + 0.8; } else { o.belly++; if (o.belly >= 9) { o.belly = 0; d = 11; ev.full = true; ev.bad = true; o.clogT = t + 1.6; } }
      this.events.push(ev); q.dead = true; const p = q.body.getPosition(); q.x = p.x; q.y = p.y; this.world.destroyBody(q.body); this.items.splice(this.items.indexOf(q), 1); if (!this.over) this.score += q.score; if (d) this.hurt(o, d, true, 'choked');
    }
    spit(b) {
      const I = b.inside, o = I.o; b.inside = null; b.body.setActive(true); const [mx, my] = o.dead ? [b.x, b.y] : this.mouth(o); b.body.setTransform(V(mx - 0.7, my), 0); b.body.setLinearVelocity(V(-9, 5)); b.body.setAngularVelocity(9); b.warpT = this.t; b.restT = 0; b.touchT = this.t;
      this.events.push({ e: 'spit', x: mx, y: my, k: b.k, d: I.d }); if (!o.dead) this.hurt(o, I.d, true, 'choked');
    }

    /* Is a slow bunny about to go over an edge? If she wobbles there long enough, over she goes. */
    edge(b, p, sp2, t) {
      if (sp2 > 1.7 || b.stuck && !b.pullT || b.brink > 2.4) { b.teeter = 0; return; }                  // wedged on an edge for good is not teetering
      const drop = b.r + 0.55, held = dx => { let hit = false; this.world.rayCast(V(p.x + dx, p.y), V(p.x + dx, p.y - drop), f => { const u = f.getBody().getUserData(); if (u === b || u.type === 'bunny') return -1; hit = true; return 0; }); return hit; };
      const mid = held(0), l = held(-b.r * 0.62), r = held(b.r * 0.62), was = b.teeter || 0; b.teeter = mid && !r && l ? 1 : mid && !l && r ? -1 : 0;
      if (b.teeter) { b.brink = (b.brink || 0) + STEP * 5; if (b.teeter !== was) { b.teeterT = t; this.events.push({ e: 'teeter', id: b.id, x: p.x, y: p.y, dir: b.teeter }); } b.restT = Math.min(b.restT, 0.2); if (t - b.teeterT > 0.5) { b.body.setAwake(true); b.body.applyForceToCenter(V(b.teeter * 2.6 * b.body.getMass(), 0), true); } }
    }

    /* Surprises from the page (a paw, a dropped load of blocks). They go in the log so a replay can repeat them. */
    egg(name, ...a) {
      if (this.over) return; this.log.push(['E', this.n, name, a]); this.eggs[name] = (this.eggs[name] || 0) + 1; const b = this.bunnies.find(q => q.id === a[0]), up = this.bots.filter(q => !q.out), P = q => q.body.getPosition();   // ask the bodies, not the last picture, so a replay goes the same way
      const fling = (from, v) => { const p = b.body.getPosition(), at = from || [p.x, p.y], q = up.slice().sort((m, n) => Math.hypot(P(m).x - at[0], P(m).y - at[1]) - Math.hypot(P(n).x - at[0], P(n).y - at[1]))[0], dx = q ? P(q).x - at[0] : 6, dy = q ? P(q).y - at[1] : -6, d = Math.hypot(dx, dy) || 1; if (from) b.body.setTransform(V(at[0], at[1]), 0); b.body.setLinearVelocity(V(dx / d * v, dy / d * v + (this.g ? d / v * this.g * 0.5 : 0))); b.restT = 0; };
      if (name === 'paw' && b) fling(null, 21); else if (name === 'dryer' && b) fling([a[1], a[2]], 20); else if (name === 'around' && b) { b.body.setTransform(V(this.level.right + 1.6, 1.9), 0); b.body.setLinearVelocity(V(-12.5, 2.4)); b.born = this.t; b.restT = 0; }
      else if (name === 'cargo') { const xs = up.length ? up.map(q => P(q).x) : [15]; for (let i = 0; i < 4; i++) { const o = this.addItem({ k: 'block', x: xs[i % xs.length] + (i - 1.5) * 0.25, y: this.level.top + 5.5 + i * 1.3, w: 1, h: 1, seed: i + 3 }); o.body.setAwake(true); o.body.setLinearVelocity(V(0.4, -4)); } }
      else if (name === 'dark') for (const q of up) q.dozy = true;
      else if (name === 'pom') { if (this.loaded) this.queue.unshift(this.loaded); this.loaded = 'pom'; this.stat.pom = 1; this.pomFar = a[0] === 1 || a[0] === 5; this.pomCamp = a[0] | 0; this.quietT = 0; this.lastT = 0; }      // he can be sent for once, even when everybody else has gone
      else if (X.eggs[name]) X.eggs[name](this, up, P, a);
      else if (name === 'ants') { const q = up.filter(q => q.k === 'mini' && P(q).y < 0.6)[0]; if (q) q.carried = this.t; }
    }

    /* What a tap would do right now, for drawing: a path, a spot, a ring, or a spray. */
    preview(b) {
      const p = b.body.getPosition(), v = b.body.getLinearVelocity(), u = this.up(p.x, p.y);
      const first = (x0, y0, x1, y1) => { let best = 1, who = null; this.world.rayCast(V(x0, y0), V(x1, y1), (f, q, n, k) => { const o = f.getBody().getUserData(); if (o.type === 'bunny' || f.isSensor()) return -1; best = k; who = o; return k; }); return who && { k: best, o: who }; };
      if (X.see[b.power]) return X.see[b.power](this, b, p, v, u, first);
      if (b.power === 'hop') { let [vx, vy] = this.hopFrom(b, p.x, p.y, v.x, v.y), x = p.x, y = p.y; const pts = [x, y], dt = 1 / 30; for (let i = 0; i < 90; i++) { const a = this.field(x, y); vx += a[0] * dt; vy += a[1] * dt; const nx = x + vx * dt, ny = y + vy * dt, h = first(x, y, nx, ny); if (h) { pts.push(x + (nx - x) * h.k, y + (ny - y) * h.k); return { kind: 'path', pts, bot: h.o.type === 'bot' ? h.o.id : 0 }; } x = nx; y = ny; pts.push(x, y); } return { kind: 'path', pts, bot: 0 }; }
      if (b.power === 'slam') {
        const hop = b.touchT >= 0, pts = [p.x, p.y];
        let x = p.x, y = p.y, vx = v.x;
        if (hop) {
          // Sample the 0.30 s hop before the slam. Only read the world here,
          // so showing the guide cannot wake a body or move a loose beam.
          vx = v.x * 0.4 + u[0] * 6.4;
          let vy = v.y * 0.1 + u[1] * 6.4;
          const drag = 1 / (1 + STEP * BUNNY.clod.roll);
          for (let i = 0; i < Math.round(0.3 / STEP); i += 4) {
            let nx = x, ny = y;
            for (let j = 0; j < 4; j++) {
              const [ax, ay] = this.field(nx, ny);
              vx = (vx + ax * STEP) * drag; vy = (vy + ay * STEP) * drag;
              nx += vx * STEP; ny += vy * STEP;
            }
            const dx = nx - x, dy = ny - y, d = Math.hypot(dx, dy);
            if (d < 1e-6) break;
            const h = first(x, y, nx + dx * b.r / d, ny + dy * b.r / d);
            const k = h ? clamp((h.k * (d + b.r) - b.r) / d, 0, 1) : 1;
            x += dx * k; y += dy * k; pts.push(x, y);
            if (h) { vx = 0; break; }
          }
        }
        const up = hop ? this.up(x, y) : u, speed = this.level.v ? 18.4 : 23;
        const dx = vx * 0.12 - up[0] * speed, dy = -up[1] * speed, d = Math.hypot(dx, dy) || 1;
        const h = first(x, y, x + dx * 24 / d, y + dy * 24 / d), len = h ? h.k * 24 : 6;
        if (hop) for (let s = 0.45; s < len; s += 0.45) pts.push(x + dx * s / d, y + dy * s / d);
        pts.push(x + dx * len / d, y + dy * len / d);
        return { kind: hop ? 'path' : 'line', pts, bot: h && h.o.type === 'bot' ? h.o.id : 0 };
      }
      if (b.power === 'scatter') { const sp = Math.hypot(v.x, v.y), a = sp > 4 ? Math.atan2(v.y, v.x) : Math.atan2(u[1], u[0]); return { kind: 'spray', x: p.x, y: p.y, a, w: sp > 4 ? 0.17 : 0.42 }; }
      const R = { sneeze: 3.7, zap: 3.6, pull: 5.4, burst: 4.4 }[b.power];
      if (R) {
        const bots = this.bots.filter(o => {
          if (o.out || o.dead) return false;
          // Pocket pulls centers of mass. Blasts and sparks reach the rim.
          if (b.power !== 'pull') return this.reach(o, p.x, p.y).d < R;
          const q = o.body.getPosition();
          return !o.fixed && !o.still && Math.hypot(q.x - p.x, q.y - p.y) <= R;
        }).map(o => o.id);
        return { kind: 'ring', x: p.x, y: p.y, r: R, bots };
      }
      return null;
    }

    /* Where a throw would go, tunnels and round worlds included. Every second point is a y. */
    static path(lv, x, y, vx, vy, secs, every = 0.05, kind = 'fluff') {
      // Stop the dots at contact with the bunny's rim. An arc that just
      // clears a planet with Pocket can still catch its edge with Clod.
      const pts = [], dt = STEP, radius = BUNNY[kind].r, dip = lv.water && X.dip(lv, kind); let next = every, warp = -9, t = 0, inside = !!lv.globe && Math.hypot(x - lv.globe.x, y - lv.globe.y) < lv.globe.r;
      for (; t < secs; t += dt) {
        const a = Sim.fieldAt(lv, x, y); vx += a[0] * dt; vy += a[1] * dt; if (lv.tunnels) { const q = Sim.sniff(lv, x, y, vx, vy); vx += q[0] * dt; vy += q[1] * dt; } x += vx * dt; y += vy * dt; if (dip) { const q = dip(x, y, vx, vy); if (q) { if (!q.length) { pts.push(x, y); break; } [vx, vy] = q; } }
        if (y < radius && (!lv.pad || x >= -7 && x <= 4.2)) {
          const back = vy < 0 ? Math.min(dt, (radius - y) / -vy) : 0;
          pts.push(x - vx * back, radius); break;
        }
        if (lv.planets && lv.planets.some(p => Math.hypot(x - p.x, y - p.y) <= p.r + radius)) {
          // Interpolate within the last time step, including glancing shots.
          let lo = 0, hi = dt;
          for (let i = 0; i < 7; i++) {
            const q = (lo + hi) / 2;
            if (lv.planets.some(p => Math.hypot(x - vx*q - p.x, y - vy*q - p.y) <= p.r + radius)) lo = q;
            else hi = q;
          }
          pts.push(x - vx * hi, y - vy * hi); break;
        }
        if (lv.drain && lv.drain.on && Math.hypot(x - lv.drain.x, y - lv.drain.y) < lv.drain.r) { pts.push(x, y); break; }
        if (lv.globe) { const G = lv.globe, d = Math.hypot(x - G.x, y - G.y), into = d < G.r; if (into === inside && Math.abs(d - G.r) <= radius || into !== inside) { const a = (Math.atan2(y - G.y, x - G.x) + Math.PI * 2) % (Math.PI * 2); const rim = G.gap.some(theta => Math.hypot(x - G.x - G.r*Math.cos(theta), y - G.y - G.r*Math.sin(theta)) <= radius + .16);
            if (a < G.gap[0] || a > G.gap[1] || rim) { pts.push(x, y); break; } } inside = into; }
        for (const T of lv.tunnels || []) for (const [A, B] of [[T.a, T.b], [T.b, T.a]]) { if (t - warp < 0.4) continue; const nx = Math.cos(A[2]), ny = Math.sin(A[2]), dx = x - A[0], dy = y - A[1], out = dx * nx + dy * ny; if (out > 0.55 || out < -0.3 || Math.abs(-dx * ny + dy * nx) > 0.62 || vx * nx + vy * ny > -0.4) continue; const r = B[2] - A[2] + Math.PI, c = Math.cos(r), s = Math.sin(r); warp = t; x = B[0] + Math.cos(B[2]) * 0.75; y = B[1] + Math.sin(B[2]) * 0.75; [vx, vy] = [vx * c - vy * s, vx * s + vy * c]; }
        if (t >= next) { next += every; pts.push(x, y); }
      }
      return pts;
    }

    /* Fans push bunnies back, hardest right in front of the blades. */
    blow(b) {
      for (const o of this.bots) {
        if (!o.wind || o.out || o.dead || o.dozy) continue;
        const a = o.body.getAngle(); if (Math.abs(a) > 0.7) continue;
        const c = o.body.getPosition(), p = b.body.getPosition(), w = o.wind, d = c.x - o.w * 0.4 - p.x, cy = c.y + (w.at || 0.1);
        if (d < -0.3 || d > w.len || Math.abs(p.y - cy) > 0.62 + d * 0.09) continue;
        const f = w.push * (1 - 0.75 * Math.max(0, d) / w.len) * b.body.getMass();
        b.body.applyForceToCenter(V(-f, f * 0.16), true);
        b.windT = this.t;
      }
    }

    /* Tacky grabs the first thing that survives meeting her. */
    stick(b, p) {
      const o = b.met; b.met = null;
      if (o.dead) return;                                    // it broke, so she carries on to the next thing
      const other = o.type === 'ground' ? this.floor : o.body;
      b.stuck = { o, t: this.t, x: p.x, y: p.y };
      b.body.setLinearDamping(0);
      b.joint = this.world.createJoint(new pl.WeldJoint({ collideConnected: false }, b.body, other, p));
      this.events.push({ e: 'stick', x: p.x, y: p.y, mat: o.mat });
    }

    referee() {
      const t = this.t, b = this.last;
      if (!this.loaded && this.queue.length && this.winT < 0) {
        const done = !b || b.dead || b.inside || (b.touchT >= 0 && t - b.touchT > 0.34) || t - b.born > (this.level.planets ? 1.9 : 2.6);
        if (done) { this.loaded = this.queue.shift(); this.events.push({ e: 'load', k: this.loaded }); }      // the next one is up at once; the last one can keep rolling
      }
      if (this.winT >= 0) {
        if (!this.bots.length) { this.doneT = this.doneT || t; if (t - this.doneT > 0.5) this.finish('win'); }
        return;
      }
      if (this.loaded || this.queue.length) return;
      const busy = this.bunnies.some(q => q.touchT < 0 || q.pound || q.slam && !q.boom || q.inside || q.teeter || q.well || q.again || q.swing && q.swing < 3 || !q.used && (q.power === 'sneeze' || q.power === 'yank')) || this.bots.some(q => q.out || q.carried) || this.floating() || this.leak && t - this.leak.t < 2.6 || this.extra && X.busy(this) || this.bunnies.some(q => q.trick);
      this.lastT = this.lastT || t;
      if (!busy || this.n % 5 === 0 && this.astir()) this.stirT = t;
      if (busy && (this.m13 || t - Math.max(this.stirT || 0, this.lastT) < 15 && t - this.lastT < 90)) { this.quietT = 0; this.hope = null; return; }          // 10.1: see astir
      if (this.n % 5 === 0) this.hope = this.stirring();
      if (this.hope) this.quietT = 0; else this.quietT += STEP;
      if (this.extra && !this.bunnies.length && t - this.lastT > 3) X.ease(this);
      if (this.quietT > 0.6 || t - this.lastT > (this.level.planets ? 30 : 50)) this.finish('lose');
    }

    /* 10.1: waiting has an end. Whatever a rule says it is still busy with, once nothing at all in the room has moved for 15 seconds, it is not coming any more, and after a minute and a half the game is over in any case.
       The longest that everything stands still in the 726 levels and something happens after all is 11.5 seconds (tr27), and the latest that a robot goes down after the last throw is 37 (m6r). Up to 10.0 a game could wait for good. The bonus levels (m13) see to their own ends. */
    astir() { for (const l of [this.items, this.bots, this.bunnies]) for (const o of l) { if (o.fixed || o.still || o.dead || (o.home || o.roam || o.driven) && !o.out) continue; const v = o.body.getLinearVelocity(); if (v.x * v.x + v.y * v.y > 0.0025 || Math.abs(o.body.getAngularVelocity()) > 0.1) return true; } return false; }

    /* Everybody has been thrown. Is anything still on its way somewhere, however slowly? A ball creeping toward an edge may yet win this, so the end waits for it.
       A thing counts as settled once it has kept to one spot for a second and a half, or has only rocked about in one place for a good while.
       Returns whatever is still going, the one nearest a robot first. */
    stirring() {
      const t = this.t, up = this.bots.filter(q => !q.out).map(q => q.body.getPosition()), on = this.extra && X.riders(this), wide = this.level.planets || this.mags; let best = null, bd = 1e9;
      for (const list of [this.items, this.bots, this.bunnies]) for (const o of list) {
        if (o.fixed || o.still || o.dead || o.inside || (o.home || o.roam || o.driven) && !o.out || !o.body.isAwake()) { o.spot = null; continue; }
        const v = o.body.getLinearVelocity(), w = Math.abs(o.body.getAngularVelocity()), sp = v.x * v.x + v.y * v.y; if (sp < 1.6e-4 && w < 0.03 || o.type === 'bunny' && b0(o)) continue;
        const p = o.body.getPosition(), a = o.body.getAngle(), S = o.spot, r = on && on.get(o), wet = r === 'wet';
        if (r === 'hung' && t - (o.bumpT || 0) > 2.2) continue;                                                       // only swinging to and fro, and not into anything new
        if (!S) { o.spot = [p.x, p.y, a, t, p.x, p.y, t]; } else {
          if (Math.abs(p.x - S[0]) > (wet ? 0.12 : 0.025) || Math.abs(p.y - S[1]) > (wet ? 0.3 : 0.025) || Math.abs(a - S[2]) > (wet ? 0.35 : 0.05)) { S[0] = p.x; S[1] = p.y; S[2] = a; S[3] = t; } else if (t - S[3] > 1.5) continue;
          if (Math.hypot(p.x - S[4], p.y - S[5]) > (wide ? 1 : 0.4)) { S[4] = p.x; S[5] = p.y; S[6] = t; } else if (t - S[6] > (wide ? 5 : 8)) continue;
        }
        if (this.level.planets && o.type === 'item') { const f = Sim.fieldAt(this.level, p.x, p.y); if (!f[0] && !f[1]) continue; }        // things adrift do not hold up the result
        if (this.harmless(o, p, v)) continue;
        for (const q of up) { const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; best = o; } }
      }
      return best;
    }

    /* Something round, trundling along the open floor with no robot left ahead of it, cannot change how this ends. Anything up on the fort still can. */
    harmless(o, p, v) {
      const r = o.r || 0; if (!r || this.level.planets || Math.abs(v.y) > 0.6) return false; const on = this.level.right; if (p.x > on + 0.8 && v.x > 0 || p.x < -3 && v.x < 0) return true; if (p.y > r + 0.3) return false;
      const dir = v.x > 0 ? 1 : -1, sp = Math.abs(v.x); if (this.level.tunnels && this.level.tunnels.some(T => [T.a, T.b].some(m => m[1] < 1.6 && (m[0] - p.x) * dir > 0))) return false;
      return sp < (o.type === 'bunny' ? 1.1 : 0.7) || !this.bots.some(q => !q.out && (q.body.getPosition().x - p.x) * dir > -0.4);
    }

    finish(how) {
      this.over = how;
      const spare = how === 'win' ? Math.max(0, this.queue.length + (this.loaded ? 1 : 0) - (this.level.gift || 0)) : 0;
      this.spare = spare;
      this.score += spare * SPARE;
      this.events.push({ e: 'end', win: how === 'win', spare });
    }

    /* Remembers where everything was, then where it is, so drawing can glide between the two. */
    before() { for (const l of [this.items, this.bots, this.bunnies]) for (const o of l) { o.px = o.x; o.py = o.y; o.pa = o.a; } }
    after() {
      for (const l of [this.items, this.bots, this.bunnies]) for (const o of l) {
        if (o.fixed) continue;
        const p = o.body.getPosition(); o.x = p.x; o.y = p.y; o.a = o.body.getAngle();
        if (o === this.warped) { o.px = o.x; o.py = o.y; this.warped = null; }                 // no smear between the two ends of a tunnel
      }
    }
  }

  /* Optional goals. Each has a test and the words the player sees. */
  const GOALS = {
    shots: { ok: (s, n) => s.shots <= n, say: n => n === 1 ? 'Win with one bunny, you stud' : `Win with ${['', '', 'two', 'three', 'four', 'five'][n] || n} bunnies or fewer` },
    leave: { ok: s => s.stat.total < s.level.items.filter(o => !o.fixed).length, say: () => 'Win with at least one thing left unbroken' },
    out: { ok: s => (s.kos || []).some(k => k.how === 'swept'), say: () => 'Get a robot sucked out the window' },
    drain: { ok: (s, n) => (s.stat.drained || 0) >= n, say: n => `Send ${['', 'a robot', 'two robots', 'three robots', 'four robots'][n]} down the shitter` },
    warp: { ok: s => (s.stat.warps || 0) >= 1, say: () => 'Hit a robot after traveling through a sock' },
    plain: { ok: s => s.stat.taps === 0, say: () => 'Win without tapping. Look, no hands' },
    multi: { ok: (s, n) => s.stat.best >= n, say: n => `Knock out ${['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'][n]} robots with one bunny` },
    dock: { ok: s => s.docks().length > 0, say: () => 'Win with a charging dock still up' },
    spareMat: { ok: (s, m) => !s.stat.broke[m], say: (m, lv) => m === 'seed' ? 'Win without popping a kernel' : `Win without breaking any ${lv && { glass: { ice: 'ice' }, plastic: { set: 'televisions', letter: 'letters' }, can: { car: 'cars' }, card: { prize: 'prizes' } }[m] && (lv.items.map(o => ({ glass: { ice: 'ice' }, plastic: { set: 'televisions', letter: 'letters' }, can: { car: 'cars' }, card: { prize: 'prizes' } })[m][o.k]).find(q => q)) || { card: 'cardboard', paper: 'books', wax: 'crayons', ceramic: 'ceramic', rock: 'moon rock', can: 'cans', vinyl: 'records', hay: 'hay', brick: 'bricks', veg: 'vegetables' }[m] || m}` },
    neat: { ok: (s, n) => s.stat.total <= n, say: n => n === 0 ? 'Win without breaking a damn thing' : `Win and break no more than ${['', 'one thing', 'two things', 'three things', 'four things', 'five things', 'six things'][n]}` },
    wreck: { ok: (s, n) => s.stat.total >= n, say: n => `Break ${['', 'one thing', 'two things', 'three things', 'four things', 'five things', 'six things', 'seven things', 'eight things', 'nine things', 'ten things', 'eleven things', 'twelve things'][n] || n + ' things'} and win` },
    ramp: { ok: s => !!s.stat.ramp, say: () => 'Ride up Wedgie’s crack and win' },
    bowl: { ok: (s, n) => (s.kos || []).filter(k => k.how === 'bowled').length >= n, say: n => `Let Nutsack roll over ${['', 'a robot', 'two robots', 'three robots'][n]}` },
    pop: { ok: (s, n) => (s.stat.broke.seed || 0) >= n, say: n => `Pop ${['', 'one kernel', 'two kernels', 'three kernels', 'four kernels', 'five kernels', 'six kernels', 'seven kernels', 'eight kernels'][n] || n + ' kernels'} and win` }
  };

  Object.assign(Sim, { X, SWITCH, STEP, PACE, GRAVITY, SLING, MAT, KIND, BOT, BUNNY, BEST, GOALS, SPARE });
  return Sim;
});
