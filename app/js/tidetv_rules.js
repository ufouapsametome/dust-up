/* Dust-Up: gears for the sixth batch of clockwork forts. In the order they come below:
   a rubber on a tap (`rubber34`), a row of rolling logs (`logs34`), a glass tank whose water rises with whatever is in it (`tank34`), pufferfish (`puffer34`), a bottle that has been shaken (`bottle34`), a slow barge with things to load on the way (`barge34`), a chain of seesaws (`seesaws34`), a bar fight (`brawl34`), a hairball on a windy street (`hairball34`), a thunderstorm (`storm34`), a bomb that gets passed around (`potato34`), a high striker (`striker34`), a tree of flaps (`flaps34`), a wave pool (`pool34`), a gun with a hair trigger (`gun34`) and a cable car (`cable34`).
   Rules and building tools only, no drawing (that is in tidetv_art.js), no sound and no sparks (tidetv_fx.js). None of it does a thing until somebody has thrown something, and a fort that uses none of it never comes near this file.
   Laid out like gears5.js: what a part is made of (KIND, TOUGH), how it is built (TOOLS), what it does (SETS: they look over a fort when it is put together and hand back what has to be done in every step, if anything), when the round is not over yet (WAITS), and when the camera should stay with the machine (SHOWS).
   Every name in here ends in 34: kinds, tools, properties, events and what is kept on the game (s.rub34, s.logs34 ...). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./gears5.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, STEP, MAT, KIND } = Sim, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, atan2, sqrt, PI } = Math, sign = Math.sign, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const SETS = [], WAITS = [], SHOWS = [], TOOLS = [], TOUGH = {}, FLAT = { btn34: 1, pole34: 1, rig34: 1 };
  const GEAR = 2048;                                                    // what the big moving parts are, as far as bumping goes. Whoever is out no longer minds them
  const say = (s, e, o) => s.events.push({ e, ...o }), mass = o => o.body.getMass(), pos = o => o.body.getPosition();
  const loose = o => !o.fixed && !o.still && !o.pin && !o.dead, awake = s => { for (const l of [s.items, s.bots]) for (const o of l) if (loose(o)) o.body.setAwake(true); };
  const layer = (body, cat, not) => { for (let f = body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: f.getFilterGroupIndex(), categoryBits: cat || f.getFilterCategoryBits(), maskBits: f.getFilterMaskBits() & ~not }); };
  const touching = (o, f) => { for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (u && c.contact.isTouching()) f(u, c.contact); } };
  const seg = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, k = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); return [hypot(ax + dx * k - px, ay + dy * k - py), ax + dx * k, ay + dy * k]; };
  /* somebody a machine has got hold of. Nothing else can hurt him (safe34) */
  const out = (s, b, how) => { if (b.out || b.dead) return false; s.hit34 = 1; b.coat = 0; b.pin = false; s.hurt(b, 999, true, how); s.hit34 = 0; if (b.held34) { b.held34 = 0; b.body.setType('dynamic'); } b.body.setAwake(true); layer(b.body, 0, GEAR); return true; };
  const hold = b => { b.held34 = 1; b.safe34 = 1; b.body.setType('static'); };          // sits still until it is his turn
  /* how fast she was going a moment ago: by the time anybody asks, the bump has already taken the speed */
  const was = b => b.v34 || [b.vx || 0, b.vy || 0];
  /* every bunny who touches this thing for the first time */
  const met = (s, o, f) => { if (o.dead) return; touching(o, (u, c) => { if (u.type !== 'bunny' || u.sling || u.dead) return; const m = u.met34 = u.met34 || {}; if (m[o.id]) return; m[o.id] = 1; f(u, was(u), c); }); };
  /* every bunny who flies over this button for the first time */
  const pressed = (s, o, f) => { for (const b of s.bunnies.slice()) { if (b.sling || b.inside || b.dead || b.did34 && b.did34[o.id]) continue; const p = pos(b); if (abs(p.x - o.x) < o.w / 2 + b.r * 0.6 && abs(p.y - o.y) < o.h / 2 + b.r * 0.6) { (b.did34 = b.did34 || {})[o.id] = 1; s.stat.pressed = 1; o.pressT = s.t; f(b); } } };
  /* every bunny who flies through this line */
  const cuts = (s, x0, y0, x1, y1, f) => { for (const b of s.bunnies) { if (b.sling || b.inside || b.dead || b.stuck || hypot(b.vx, b.vy) < 3.4) continue; const p = pos(b), [d, x, y] = seg(p.x, p.y, x0, y0, x1, y1); if (d < b.r * 0.75) { s.stat.cut = (s.stat.cut || 0) + 1; say(s, 'snap', { x, y }); f(x, y); return; } } };
  const heavy = b => mass(b) > 2;
  if (!MAT.skin34) MAT.skin34 = { density: 0.12, friction: 0.7, bounce: 0.35, hp: 60, hpA: 20, min: 4, keep: 0.5, score: 50 };
  MAT.latex34 = { density: 1.35, friction: 0.35, bounce: 0.3, hp: 60, hpA: 20, min: 9, keep: 0.5, score: 50 };

  TOOLS.push((b, c) => Object.assign(b, {
    /* something to hit in passing. what: what it is for */
    btn34(what, x, y, o = {}) { c.items.push({ k: 'prop', x, y, w: o.w || 0.9, h: o.h || 0.9, a: 0, seed: c.next(), fixed: true, style: 'btn34', btn: what, aim: o.aim === undefined ? 3 : o.aim, ...o.with }); return b; },
    /* nothing but a place to keep what a machine has to know. It is as big as the machine, so that the camera leaves room for it */
    rig34(name, x0, x1, y0, y1, o) { c.items.push({ k: 'prop', x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, a: 0, seed: c.next(), fixed: true, style: 'rig34', rig: name, [name]: o }); return b; },
    /* a pole that nobody bumps into, for whatever would otherwise hang in the air */
    pole34(x, y0, y1, o = {}) { c.items.push({ k: 'prop', x, y: (y0 + y1) / 2, w: 0.3, h: y1 - y0, a: 0, seed: c.next(), fixed: true, style: 'pole34', paint34: o.look || 'wood' }); return b; },
    /* a roof that thumps when somebody lands on it (for the bar fight) */
    roof34(x0, x1, y, o = {}) { b.land(o.look || 'noon', [[x0, y], [x0, y + 0.4], [x1, y + 0.4], [x1, y]]); c.items[c.items.length - 1].roof34 = 1; return b; },
    /* hangs on a string that is tied up there. at2: where the automated player should aim */
    line34(up) { const o = c.items[c.items.length - 1]; Object.assign(o, { line34: up, aim: 3, at2: [0, (up - o.y + o.h / 2) / 2] }); return b; },
    /* hangs on a hook, on a chain from up there */
    hook34(k, x, y, up, o = {}) { const t = b.put(k, x, y, o); Object.assign(c.items[c.items.length - 1], { hook34: up, aim: 3 }); return t; },
    /* who: extra words for whoever was built last. shy34: he sits still, and nothing hurts him but the machine */
    tag34(o) { Object.assign(c.bots[c.bots.length - 1], o); return b; }
  }));
  const rig = (s, name) => { const o = s.items.find(o => o.style === 'rig34' && o.spec.rig === name); return o && o.spec[name]; }, buttons = (s, what) => s.items.filter(o => o.style === 'btn34' && o.spec.btn === what);

  SETS.push(s => { for (const b of s.bots) if (b.spec.shy34) hold(b); return null; });
  /* something that hangs on a hook until somebody bumps into it. One bunny, one hook */
  SETS.push(s => { const L = s.items.filter(o => o.spec.hook34); if (!L.length) return null; for (const o of L) o.body.setType('static'); return t => { for (const o of L) if (!o.freeT && !o.dead) met(s, o, (b, v) => { if (o.freeT || b.hooked34 || hypot(...v) < 2) return; b.hooked34 = 1; o.freeT = t; o.body.setType('dynamic'); o.body.setAwake(true); o.body.setLinearVelocity(V(0, -0.5)); say(s, 'unhook34', { x: o.x, y: o.y + o.h / 2, k: o.k }); }); }; });
  /* the same on a string: it wants cutting. One bunny, one string */
  SETS.push(s => { const L = s.items.filter(o => o.spec.line34); if (!L.length) return null; s.lines34 = L; for (const o of L) o.body.setType('static'); return () => { for (const o of L) if (!o.freeT && !o.dead) for (const b of s.bunnies) { if (o.freeT || b.sling || b.inside || b.dead || b.hooked34 || hypot(b.vx, b.vy) < 3.4) continue; const p = pos(b), [d, x, y] = seg(p.x, p.y, o.x, o.y + o.h / 2, o.x, o.spec.line34); if (d > b.r * 0.75) continue; b.hooked34 = 1; o.freeT = s.t; o.cutAt = [x, y]; s.stat.cut = (s.stat.cut || 0) + 1; o.body.setType('dynamic'); o.body.setGravityScale(o.spec.slow || 1); o.body.setAwake(true); say(s, 'snap', { x, y }); } }; });
  WAITS.push(s => s.items.some(o => o.freeT && (o.spec.hook34 || o.spec.line34) && s.t - o.freeT < 3.2));          // 9.8: only what hung on one of these two. The weights of From Behind 16 (gears5.js) and the prick of Tilt-a-Hurl 12 (parcel2_rules.js) have a freeT as well, and those levels took up to .7 seconds longer to end

  /* ---------------- a rubber on a tap ----------------
     It hangs from a spout by a rubber band. Whoever hits the wheel lets some water in, somebody heavy twice as much. Cut the band and it comes down and rolls, and how many it flattens before it splits depends on how much is in it. Too full, and it splits on the spot. drip: it has a hole in it */
  const NECK = 0.85, SIZE = [0.2, 0.44, 0.62, 0.8, 0.99], punch = r => r < 0.32 ? 0 : r < 0.53 ? 1 : r < 0.71 ? 2 : 99;
  KIND.johnny34 = { mat: 'latex34', r: SIZE[0], x: 1 }; TOUGH.johnny34 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: the end of the spout. o.per: how much one hit on the wheel lets in. o.drip: how long it takes to lose one size. o.nail: [x, y] of something sharp. o.sign: [words, x, y, w], up on the arch */
    rubber34(x, y, o = {}) { b.put('johnny34', x, y - NECK - 2 * SIZE[0], { with: { rub34: { x, y, per: o.per || 1, drip: o.drip || 0, nail: o.nail, sign: o.sign }, aim: 4, at2: [0, SIZE[0] + NECK / 2] } }); return b; }
  }));
  SETS.push(s => {
    const o = s.items.find(q => q.k === 'johnny34'); if (!o) return null; const C = o.spec.rub34, R = s.rub34 = { o, ...C, n: 0, goal: SIZE[0], cut: 0, left: 0, gone: 0 }, wheel = buttons(s, 'valve'); o.body.setType('static'); o.driven = 1;
    const fit = (r, move) => { const p = pos(o); o.body.destroyFixture(o.body.getFixtureList()); o.body.createFixture(new pl.Circle(r), { density: MAT.latex34.density, friction: 0.35, restitution: 0.25, filterCategoryBits: GEAR }); o.r = r; o.w = o.h = 2 * r; o.body.setTransform(move ? V(R.x, R.y - NECK - r) : p, o.body.getAngle()); }; fit(SIZE[0], 1);
    const burst = why => { const p = pos(o); R.gone = s.t; R.at = [p.x, p.y]; say(s, 'burst34', { x: p.x, y: p.y, r: o.r, why }); s.kill(o, null, true); };
    return t => {
      for (const w of wheel) pressed(s, w, b => { w.turn = (w.turn || 0) + 1; if (R.cut || R.gone) { say(s, 'spill34', { x: R.x, y: R.y }); return; } const n = R.per > 1 ? R.per : heavy(b) ? 2 : 1; R.n = min(R.n, SIZE.filter(q => q <= R.goal + 0.05).length - 1) + n; say(s, 'fill34', { x: w.x, y: w.y, n: R.n }); if (R.n > 4) { burst('full'); return; } R.goal = SIZE[R.n]; R.fillT = t; });
      if (R.gone) return;
      if (!R.cut) {
        if (R.drip && R.goal > SIZE[0] && !(t - R.fillT < 0.9)) { R.goal = max(SIZE[0], R.goal - STEP * 0.19 / R.drip); if (s.n % 60 === 0) say(s, 'drip34', { x: R.x, y: pos(o).y - o.r }); }
        const d = R.goal - o.r; if (abs(d) > 0.004 && s.n % 3 === 0) fit(o.r + clamp(d, -0.02, 0.02), 1);
        cuts(s, R.x, R.y, R.x, R.y - NECK, (x, y) => { if (R.cut) return; R.cut = t; R.left = punch(o.r); R.size = o.r; o.body.setType('dynamic'); o.body.setAwake(true); o.body.setLinearVelocity(V(0, -1)); say(s, 'drop34', { x, y, n: R.left }); if (!R.left) { R.gone = t; R.at = [R.x, pos(o).y]; say(s, 'flop34', { x: R.x, y: pos(o).y }); s.kill(o, null, true); } });
        if (!R.cut || R.gone) return; R.v = [0, -1]; return;
      }
      const p = pos(o), v = o.body.getLinearVelocity(); let floor = false, hit = null;
      if (R.nail && hypot(p.x - R.nail[0], p.y - R.nail[1]) < o.r + 0.03) { burst('nail'); return; }
      touching(o, u => { if (u.type === 'bot' && !u.out && !u.dead && u.held34 !== 2) hit = hit || u; else if (u.type === 'ground' || u.fixed) floor = true; });
      if (hit && hypot(R.v[0], R.v[1]) > 0.5) { out(s, hit, 'rolled'); const q = pos(hit); s.stat.rolled = (s.stat.rolled || 0) + 1; say(s, 'squash34', { x: q.x, y: q.y }); o.body.setLinearVelocity(V(R.v[0], min(R.v[1], 0.5))); if (--R.left <= 0) { burst('spent'); return; } }
      const w = o.body.getLinearVelocity(); if (floor && t - R.cut > 0.5 && w.x < 2.8 && (!s.sea || p.y > s.sea.y)) o.body.applyForceToCenter(V((2.8 - w.x) * 5 * mass(o), 0), true);
      if (s.sea && p.y < s.sea.y - 0.1 && !R.wet) { R.wet = t; say(s, 'dive34', { x: p.x, y: s.sea.y }); } R.v = [w.x, w.y];
    };
  });
  WAITS.push(s => { const R = s.rub34; return !!R && (R.cut && !R.gone && !(R.wet && s.t - R.wet > 1.2) && s.t - R.cut < 9 || R.gone && s.t - R.gone < 0.8); }); SHOWS.push(s => !!(s.rub34 && s.rub34.cut && !s.rub34.gone));

  /* ---------------- a row of rolling logs ----------------
     Logs that touch turn each other, and every other one turns the other way. Where two of them turn toward each other whatever sits between them goes down. Where they turn apart it is thrown out, and comes down one place farther along. Past the last log there is a dock with a hut on it, and whoever gets there is home.
     Something lying across two logs keeps the whole row from turning: three in a ring cannot. It can be pushed along, and flattens whoever sits where it comes down */
  KIND.log34 = { mat: 'iron', r: 1, x: 1 }; TOUGH.log34 = 1; const TURN = 1.15, HOP = 1.05;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: the middle of the first one. n: how many. who: which robot sits in which gap, counted from 0 (`-` for nobody). o.home: [x, y] of the first place on the dock. o.top: the gap the loose one lies in */
    logs34(x, y, R, n, who, o = {}) {
      const at = c.items.length; for (let i = 0; i < n; i++) { b.put('log34', x + i * 2 * R, y - R, { w: 2 * R, h: 2 * R, with: { log: i } }); if (!i) Object.assign(c.items[at], { logs34: { x, y, R, n, home: o.home, top: o.top } }); c.items[c.items.length - 1].aim = 2; c.items[c.items.length - 1].at2 = [-0.1, R]; }
      if (o.top !== undefined) { const q = R * 0.8, g = x + (2 * o.top + 1) * R; b.put('log34', g, y + sqrt((R + q) * (R + q) - R * R) - q, { w: 2 * q, h: 2 * q, with: { log: -1, aim: 4 } }); }
      who.split(' ').forEach((k, i) => { if (k === '-') return; const w = Sim.BOT[k].w / 2, d = R - w; b.bot(k, x + (2 * i + 1) * R, y + sqrt(max(0, R * R - d * d)) - 0.02); b.tag34({ gap34: i }); }); return b;
    }
  }));
  SETS.push(s => {
    const q0 = s.items.find(o => o.spec.logs34); if (!q0) return null; const C = q0.spec.logs34, { x, y, R, n } = C, logs = s.items.filter(o => o.k === 'log34' && o.spec.log >= 0), top = s.items.find(o => o.k === 'log34' && o.spec.log < 0), L = s.logs34 = { ...C, logs, spin: null, homes: 0, topAt: top ? C.top : null, topO: top };
    for (const o of logs) { o.driven = 1; o.body.setType('kinematic'); } if (top) { top.driven = 1; top.body.setType('kinematic'); } const men = s.bots.filter(b => b.spec.gap34 !== undefined); for (const b of men) { b.gap = b.spec.gap34; hold(b); }
    const gapX = i => x + (2 * i + 1) * R, high = q => y + sqrt((R + q) * (R + q) - R * R);
    const kick = (o, b, v) => {
      if (b.kick34) return; const p = pos(b), nx = (p.x - o.x) / R, ny = (p.y - o.y) / R, l = hypot(nx, ny) || 1, tang = (v[0] * ny - v[1] * nx) / l; if (abs(tang) < 1.6) return; b.kick34 = 1;
      if (L.topAt !== null) { say(s, 'jam34', { x: gapX(L.topAt), y: y + R }); L.jamT = s.t; return; } if (L.spin) return;
      const d = (tang > 0 ? 1 : -1) * (o.spec.log % 2 ? -1 : 1); L.spin = { t0: s.t, d, done: 0 }; s.stat.spun34 = (s.stat.spun34 || 0) + 1; say(s, 'roll34', { x: o.x, y: o.y, cw: tang > 0, n: o.spec.log });
    };
    return t => {
      for (const o of logs) met(s, o, (b, v) => kick(o, b, v));
      if (top && L.topAt !== null && !L.push) met(s, top, (b, v) => { if (b.kick34) return; b.kick34 = 1; const e = v[0] < -0.5 ? -1 : 1, far = heavy(b) ? 2 : 1; L.push = { t0: t, e, left: far, from: L.topAt }; L.topAt = -9; say(s, 'shove34', { x: top.x, y: top.y, far }); });
      if (L.push) {
        /* over the back of the next log, and down into the gap behind it */
        const P = L.push, q = top.r, T = 0.42, k = clamp((t - P.t0) / T, 0, 1), i = P.from, cx = P.e > 0 ? x + (i + 1) * 2 * R : x + i * 2 * R, a0 = Math.acos(clamp(R / (R + q), -1, 1)), a = P.e > 0 ? PI - a0 + (2 * a0 - PI) * k : a0 + (PI - 2 * a0) * k; top.body.setTransform(V(cx + cos(a) * (R + q), y + sin(a) * (R + q)), top.body.getAngle() - P.e * STEP * 7);
        if (k >= 1) {
          const j = i + P.e; P.left--; P.from = j; P.t0 = t; const x1 = gapX(j); for (const b of men) if (!b.out && b.gap === j) { out(s, b, 'rolled'); say(s, 'squash34', { x: x1, y: high(q) }); }
          if (j < 0 || j > n - 2) { L.push = null; L.topAt = null; L.offT = t; top.body.setType('dynamic'); top.body.setLinearVelocity(V(P.e * 3.2, 0)); top.body.setAngularVelocity(-P.e * 3); layer(top.body, GEAR, 0); say(s, 'off34', { x: x1, y: y + R }); }
          else if (!P.left) { L.push = null; L.topAt = j; say(s, 'thunk34', { x: x1, y: high(q) }); }
        }
      }
      if (L.offT && top && !top.dead) touching(top, u => { if (u.type === 'bot' && u.safe34 && !u.out && hypot(top.body.getLinearVelocity().x, top.body.getLinearVelocity().y) > 0.5) { out(s, u, 'rolled'); say(s, 'squash34', { x: u.x, y: u.y }); } });
      const S = L.spin; for (const o of logs) { const q = S ? (t - S.t0) / TURN : 1, e = o.spec.log % 2 ? -1 : 1; o.body.setAngularVelocity(q < 1 ? -S.d * e * 4.2 * min(1, 8 * q, 3 * (1 - q)) : 0); }
      if (S && !S.done && t - S.t0 > 0.24) {
        S.done = 1; for (const b of men) {
          if (b.out || b.gap < 0) continue; const i = b.gap, left = S.d * (i % 2 ? -1 : 1); if (i > n - 2) continue;
          if (left > 0) { out(s, b, 'mangled'); b.body.setLinearVelocity(V(0, -4)); s.stat.mangled = (s.stat.mangled || 0) + 1; say(s, 'mangle34', { x: gapX(i), y: y + R * 0.6 }); }
          else { const p = pos(b), j = i + 1, home = j > n - 2, to = home ? [C.home[0] + (L.homes++ % 3) * 0.95, C.home[1] + b.h / 2] : [gapX(j), p.y]; b.gap = home ? 99 : j; b.fly34 = { t0: t, x0: p.x, y0: p.y, x1: to[0], y1: to[1], home }; say(s, 'spit34', { x: p.x, y: p.y, home }); if (home) L.homeT = t; }
        }
      }
      if (S && t - S.t0 > TURN) L.spin = null;
      for (const b of men) if (b.fly34 && !b.out) { const F = b.fly34, k = clamp((t - F.t0) / HOP, 0, 1), h = 1.9; b.body.setTransform(V(F.x0 + (F.x1 - F.x0) * k, F.y0 + (F.y1 - F.y0) * k + h * 4 * k * (1 - k)), -2 * PI * k); if (k >= 1) { b.body.setTransform(V(F.x1, F.y1), 0); b.fly34 = null; say(s, F.home ? 'home34' : 'plop34', { x: F.x1, y: F.y1 }); } }
    };
  });
  WAITS.push(s => { const L = s.logs34; return !!L && (!!L.spin || !!L.push || L.offT && s.t - L.offT < 2.2 || s.bots.some(b => b.fly34 && !b.out)); });

  /* ---------------- a glass tank ----------------
     The water in it stands as high as whatever is in it makes it. What sinks takes up its own room. What floats takes up as much as it weighs, and so does everything that is riding on it, which for something small and heavy is a good deal more */
  KIND.safe34 = { mat: 'iron', w: 1.5, h: 1.35, x: 1 }; KIND.beach34 = { mat: 'skin34', r: 1.05, x: 1 }; KIND.bell34 = { mat: 'iron', w: 0.9, h: 0.6, x: 1 }; KIND.pool34 = { mat: 'skin34', w: 3.6, h: 1.45, x: 1 };
  for (const k of ['safe34', 'beach34', 'bell34', 'pool34']) TOUGH[k] = 1;
  X.shape.pool34 = (body, f, w, h) => { const y = h / 2, x = w / 2, g = { ...f, density: 0.42, friction: 0.9, restitution: 0 }; body.createFixture(new pl.Box(x - 0.05, 0.14, V(0, -y + 0.14)), g); for (const e of [-1, 1]) body.createFixture(new pl.Box(0.17, y - 0.02, V(e * (x - 0.17), 0)), g); return w * 0.5; };
  SETS.push(s => {
    const C = rig(s, 'tank34'); if (!C || !s.sea) return null; const S = s.sea, T = s.tank34 = { ...C, y0: S.y, area: 0, top: S.y }, W = S.x1 - S.x0; S.v = C.rate || 1.1;
    for (const o of s.items) if (o.k === 'pool34') { o.body.setAngularDamping(6); o.body.setLinearDamping(0.6); }
    return t => {
      for (const b of s.bots) if (b.spec.tank34 && !b.out) { b.under34 = S.y > pos(b).y + 0.02 ? (b.under34 || 0) + STEP : max(0, (b.under34 || 0) - STEP); if (b.under34 > 0.7) { s.stat.dunked = (s.stat.dunked || 0) + 1; say(s, 'dunk', { id: b.id, x: b.x, y: b.y }); out(s, b, 'dunked'); } }
      if (s.n % 2) return; let a = 0; for (const l of [s.items, s.bunnies]) for (const o of l) { if (o.dead || o.fixed || o.sling || o.inside) continue; const p = pos(o); if (p.x < S.x0 || p.x > S.x1 || o.type === 'item' && !o.body.isDynamic()) continue; const u = X.under(o, S.y); if (u) a += u[0]; }
      T.area = a; const to = min(C.lip - 0.05, T.y0 + C.k * a / W); S.to = abs(to - S.y) < 0.05 ? S.y : to; if (S.y > T.top + 0.7) { T.top = S.y; say(s, 'rise34', { x: (S.x0 + S.x1) / 2, y: S.y }); }
    };
  });

  /* ---------------- a pufferfish ----------------
     Whatever touches him gives him a fright. He swells, lets go, and shoots off away from it, nose first, straight through whoever is in the way, until he bumps into something. Then he goes back to sleep. Another one who bumps into him gives him a fright as well */
  KIND.puff34 = { mat: 'skin34', r: 0.5, x: 1 }; TOUGH.puff34 = 1; const GULP = 0.7, DASH = 8.6;
  TOOLS.push((b, c) => Object.assign(b, { puffer34(x, y, o = {}) { b.put('puff34', x, y, { heavy: 14, with: { aim: 3, face34: o.look || 1 } }); return b; } }));
  SETS.push(s => {
    const F = s.items.filter(o => o.k === 'puff34'); if (!F.length) return null; s.puffs34 = F; for (const o of F) { o.mode = 'nap'; o.driven = 1; o.dir = o.spec.face34; o.body.setFixedRotation(true); o.body.setLinearDamping(0.4); layer(o.body, GEAR, 0); }
    return t => {
      for (const o of F) {
        if (o.dead) continue; const p = pos(o), v = o.body.getLinearVelocity();
        if (o.mode === 'nap') { if (t - (o.restT || -9) > 0.25) touching(o, u => { if (o.mode !== 'nap' || u.sling) return; const fish = u.k === 'puff34'; if (u.type !== 'bunny' && !(fish && hypot(...was(u)) > 1)) return; if (u.type === 'bunny' && hypot(...was(u)) < 0.6 && u.touchT >= 0 && t - u.touchT > 0.6) return; const q = pos(u), dx = p.x - q.x; o.mode = 'swell'; o.t0 = t; o.dir = abs(dx) < 0.14 ? sign(was(u)[0]) || 1 : sign(dx); s.stat.scared = (s.stat.scared || 0) + 1; say(s, 'gulp34', { x: p.x, y: p.y, id: o.id, by: u.type }); }); }
        else if (o.mode === 'swell') { o.body.setLinearVelocity(V(v.x * 0.9, v.y)); if (t - o.t0 > GULP) { o.mode = o.dir ? 'dash' : 'nap'; o.t0 = o.restT = t; o.stuck = 0; o.body.setLinearVelocity(V(o.dir * DASH, 0)); say(s, 'parp34', { x: p.x, y: p.y, dir: o.dir }); } }
        else if (o.mode === 'dash') {
          touching(o, u => { if (u.type === 'bot' && !u.out && !u.dead) { out(s, u, 'rammed'); u.body.setLinearVelocity(V(o.dir * 4, 4)); const q = pos(u); s.stat.rammed = (s.stat.rammed || 0) + 1; say(s, 'ram34', { x: q.x, y: q.y }); o.stuck = 0; } });
          o.stuck = abs(v.x) < 1.5 ? o.stuck + STEP : 0; const k = DASH * (1 - 0.35 * min(1, (t - o.t0) / 1.4)); if (o.stuck > 0.1 || t - o.t0 > 2.4) { o.mode = 'nap'; o.restT = t; o.body.setLinearVelocity(V(-o.dir * 0.4, v.y)); say(s, 'bonk34', { x: p.x, y: p.y }); } else o.body.setLinearVelocity(V(o.dir * k, min(0.2, v.y)));
        }
        const w = o.body.getLinearVelocity(); o.v34 = [w.x, w.y];
      }
    };
  });
  WAITS.push(s => !!(s.puffs34 && s.puffs34.some(o => !o.dead && (o.mode !== 'nap' || s.t - (o.restT || -9) < 1 || abs(o.body.getLinearVelocity().y) > 0.5)))); SHOWS.push(s => !!(s.puffs34 && s.puffs34.some(o => o.mode === 'dash')));

  /* ---------------- a bottle of bubbly ----------------
     Every knock shakes it, a heavy one counts double, and when it has had enough it goes off: the cork goes one way and the bottle the other, unless something is holding it. flat: how long it takes to lose one shake again. wire: the cork is wired down, and whoever hits the neck takes that off. If it goes off with the wire on, the bottle is all that goes */
  KIND.fizz34 = { mat: 'iron', w: 3.3, h: 1.02, x: 1 }; KIND.cork34 = { mat: 'bowl', r: 0.25, x: 1 }; TOUGH.fizz34 = TOUGH.cork34 = 1;
  X.shape.fizz34 = (body, f, w, h, s) => { const d = s.fizz34.dir, x = w / 2, y = h / 2, P = p => { const q = p.map(([a, b]) => V(a * d, b)); return new pl.Polygon(d < 0 ? q.reverse() : q); }, g = { ...f, density: 0.9, friction: 0.12, restitution: 0.12 }; body.createFixture(P([[-x, -y], [x * 0.2, -y], [x * 0.2, y], [-x, y]]), g); body.createFixture(P([[x * 0.2, -y], [x * 0.52, -0.2], [x * 0.52, 0.2], [x * 0.2, y]]), g); body.createFixture(P([[x * 0.52, -0.2], [x, -0.2], [x, 0.2], [x * 0.52, 0.2]]), g); return w * h * 0.7; };
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: its middle. dir: which way the neck points. o.a: how far it is tilted. o.rope: [x, y] of the hook the bottle is tied to, from its neck end */
    bottle34(x, y, dir, o = {}) { b.lay('fizz34', x, y, o.a || 0, {}); Object.assign(c.items[c.items.length - 1], { fizz34: { dir, need: o.need || 3, rope: o.rope, bare: o.bare, wire: o.wire ? 1 : 0, flat: o.flat || 0, kick: o.kick || 8.5, shot: o.shot || 19 }, aim: 4 }); return b; }
  }));
  SETS.push(s => {
    const o = s.items.find(q => q.k === 'fizz34'); if (!o) return null; const C = o.spec.fizz34, B = s.bottle34 = { o, ...C, n: 0, tied: C.rope ? 1 : 0, pop: 0 }, a = o.a, c = cos(a), n = sin(a), d = C.dir, tip = [o.x + d * c * o.w / 2, o.y + d * n * o.w / 2]; o.body.setType('static'); o.driven = 1; B.tip = tip; if (C.rope) { const k = C.bare ? (C.bare - tip[1]) / (C.rope[1] - tip[1]) : 0; B.low = [tip[0] + (C.rope[0] - tip[0]) * k, tip[1] + (C.rope[1] - tip[1]) * k]; } layer(o.body, GEAR, 0);
    const mow = (q, how) => { const v = q.v34 || [0, 0]; let hit = 0; touching(q, u => { if (u.type === 'bot' && !u.out && !u.dead && hypot(v[0], v[1]) > 1.2) { out(s, u, how); const p = pos(u); u.body.setLinearVelocity(V(v[0] * 0.4, 4)); say(s, how === 'corked' ? 'corked34' : 'ram34', { x: p.x, y: p.y }); hit = 1; } }); if (hit) q.body.setLinearVelocity(V(...v)); const w = q.body.getLinearVelocity(); q.v34 = [w.x, w.y]; };
    return t => {
      if (B.tied) cuts(s, ...B.low, C.rope[0], C.rope[1], (x, y) => { B.tied = 0; B.cutT = t; B.cutAt = [x, y]; });
      if (!B.pop) {
        met(s, o, (b, v) => {
          if (hypot(...v) < 3.5 || b.k === 'glint' && b.met34.fizz) return; const p = o.body.getLocalPoint(pos(b)), neck = p.x * d > o.w * 0.17; if (neck && B.wire) { B.wire = 0; B.wireT = t; say(s, 'wire34', { x: tip[0], y: tip[1] }); return; }
          B.n += heavy(b) ? 2 : 1; B.shakeT = B.lastT = t; s.stat.shaken = (s.stat.shaken || 0) + 1; say(s, 'shake34', { x: o.x, y: o.y + 0.5, n: min(B.n, B.need), need: B.need }); if (B.n >= B.need) B.pop = t + 0.55;
        });
        if (B.flat && B.n > 0 && !B.pop && t - B.lastT > B.flat) { B.n--; B.lastT = t; say(s, 'flat34', { x: o.x, y: o.y + 0.5, n: B.n }); }
      } else if (!B.gone && t > B.pop) {
        B.gone = t; if (B.wire) { say(s, 'shatter34', { x: o.x, y: o.y }); s.kill(o, null, true); return; }
        const q = B.cork = s.addItem({ k: 'cork34', x: tip[0] + d * c * 0.35, y: tip[1] + d * n * 0.35, w: 0.5, h: 0.5, a, seed: 1 }); layer(q.body, GEAR, 0); q.body.setAwake(true); q.body.setGravityScale(0.12); q.body.setLinearVelocity(V(d * c * C.shot, d * n * C.shot)); q.v34 = [d * c * C.shot, d * n * C.shot];
        say(s, 'pop34', { x: tip[0], y: tip[1], dx: d * c, dy: d * n, tied: B.tied }); if (!B.tied) { o.body.setType('dynamic'); o.body.setAwake(true); o.body.setLinearVelocity(V(-d * c * C.kick, -d * n * C.kick)); o.v34 = [-d * c * C.kick, -d * n * C.kick]; o.body.setAngularDamping(3); } else B.tugT = t;
      }
      if (B.cork && !B.cork.dead) { mow(B.cork, 'corked'); if (t - B.gone > 1.6) B.cork.body.setGravityScale(1); }
      if (B.gone && !o.dead && !B.tied) { mow(o, 'bottled'); const v = o.body.getLinearVelocity(); if (t - B.gone < 0.9) o.body.setLinearVelocity(V(-d * c * C.kick * (1 - 0.35 * (t - B.gone)), v.y)); }
    };
  });
  WAITS.push(s => { const B = s.bottle34; return !!B && !!B.pop && (!B.gone || s.t - B.gone < 2.2); }); SHOWS.push(s => !!(s.bottle34 && s.bottle34.pop && s.t - s.bottle34.pop < 1.5));

  /* ---------------- a slow barge ----------------
     She casts off with the first throw and goes down the river at a walking pace, under whatever hangs there. A candle, a leaking pipe or two, a stick of dynamite, and the harbor office at the end. A leak puts the candle out and spoils the dynamite. With both on board and the candle still burning, the fuse is lit. Zip can light it as well */
  KIND.barge34 = { mat: 'iron', w: 4.4, h: 0.8, x: 1 }; KIND.dyna34 = { mat: 'iron', w: 0.95, h: 0.8, x: 1 }; TOUGH.barge34 = TOUGH.dyna34 = 1;
  X.shape.barge34 = (body, f, w, h) => { const x = w / 2, y = h / 2, g = { ...f, friction: 1.4, restitution: 0 }; body.createFixture(new pl.Polygon([V(-x * 0.86, -y), V(x * 0.86, -y), V(x, y), V(-x, y)]), g); for (const e of [-1, 1]) body.createFixture(new pl.Box(0.08, 0.22, V(e * (x - 0.08), y + 0.2)), g); return w * h; };
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: where she starts. o: end (where she stops), v (how fast), leaks ([x, on, top] each), fuse (how long), near (how close to the end counts as there) */
    barge34(x, y, o) { b.put('barge34', x, y, { with: { barge34: { fuse: 2.4, near: 1.6, ...o } } }); return y + KIND.barge34.h; }
  }));
  SETS.push(s => {
    const o = s.items.find(q => q.k === 'barge34'); if (!o) return null; const C = o.spec.barge34, B = s.barge34 = { o, ...C, leaks: C.leaks.map(([x, on, top]) => ({ x, on, top })), lit: 0, boom: 0 }; o.driven = 1; o.body.setType('kinematic'); const D = s.items.find(q => q.k === 'dyna34'), W = s.items.find(q => q.k === 'taper'), taps = buttons(s, 'leak'), men = s.bots.filter(b => b.spec.office34); for (const b of men) hold(b); B.D = D; B.W = W; if (D) D.body.setFixedRotation(true);
    const aboard = q => { if (!q || q.dead || !q.body.isDynamic()) return false; const p = pos(q); return abs(p.x - o.x) < o.w / 2 && p.y > o.y && p.y < o.y + 2.2; };
    return t => {
      const p = pos(o), go = p.x < C.end - 0.02; o.body.setLinearVelocity(V(go && !B.boom ? C.v * min(1, (t - (B.t0 = B.t0 || t)) * 2 + 0.05) : 0, 0)); if (!go && !B.docked) { B.docked = t; say(s, 'docked34', { x: p.x + 2, y: p.y }); } o.x = p.x;
      for (const q of taps) pressed(s, q, () => { q.turn = (q.turn || 0) + 1; for (const L of B.leaks) { L.on = !L.on; L.at = t; } say(s, 'valve34', { x: q.x, y: q.y }); });
      for (const L of B.leaks) if (L.on && t - (L.at || -9) > 0.2) for (const q of [W, D]) { if (!q || q.dead || !q.body.isDynamic()) continue; const c = pos(q); if (abs(c.x - L.x) > 0.55 || c.y > L.top) continue; if (q === W && q.lit) { q.lit = 0; q.outT = t; say(s, 'douse34', { x: c.x, y: c.y + 0.6 }); } if (q === D && !B.wet && !B.lit) { B.wet = t; say(s, 'soggy34', { x: c.x, y: c.y }); } }
      for (const q of [W, D]) if (q && !q.dead && q.body.isDynamic() && pos(q).y < s.sea.y - 0.35) { say(s, 'dive34', { x: pos(q).x, y: s.sea.y }); if (q === W) q.lit = 0; else if (B.boom) continue; else B.lost = 1; s.kill(q, null, true); }
      if (D && !D.dead && !B.wet && !B.lit) { if (aboard(D) && W && !W.dead && W.lit && aboard(W)) { B.lit = t; B.fuse = C.fuse; say(s, 'fuse34', { x: pos(D).x, y: pos(D).y }); } for (const b of s.bunnies) if (b.k === 'zip' && b.powT && !b.zap34 && t - b.powT < 0.1 && D.body.isDynamic()) { b.zap34 = 1; if (s.reach(D, pos(b).x, pos(b).y).d < 3.4) { B.lit = t; B.fuse = 0.3; s.stat.zapped34 = 1; say(s, 'fuse34', { x: pos(D).x, y: pos(D).y }); } } }
      if (B.lit && !B.boom && D && !D.dead && t - B.lit > B.fuse) { const q = pos(D), here = q.x > C.end - C.near; B.boom = t; B.at = [q.x, q.y]; s.stat.bangs = (s.stat.bangs || 0) + 1; say(s, 'boom34', { x: q.x, y: q.y, here }); s.kill(D, null, true); if (W && !W.dead) s.kill(W, null, true); if (here) for (const b of men) if (out(s, b, 'blown up')) b.body.setLinearVelocity(V(3 + b.id % 3, 7 + b.id % 4)); s.blast(q.x, q.y, 3, 10, 4, null); }
    };
  });
  WAITS.push(s => { const B = s.barge34; return !!B && (B.boom ? s.t - B.boom < 1.4 : !B.lost && !B.wet && (B.lit > 0 || B.D && !B.D.dead && B.D.body.isDynamic() && !B.docked && B.W && !B.W.dead && B.W.lit > 0 && B.W.body.isDynamic())); }); SHOWS.push(s => !!(s.barge34 && s.barge34.lit && !s.barge34.boom));

  /* ---------------- a chain of seesaws ----------------
     Something that comes down on the high end throws whatever lies on the low end, as long as it is no more than one size lighter. That goes up, stops, looks around, and comes down on the next one. A crank turns a seesaw round, so that the other end is the high one */
  KIND.plank34 = { mat: 'iron', w: 3.1, h: 0.2, x: 1 }; KIND.lump34 = { mat: 'iron', w: 0.8, h: 0.8, x: 1 }; TOUGH.plank34 = TOUGH.lump34 = 1; const TILT = 0.3, LUMP = [0, 0.72, 1.0, 1.5], ARM = 1.12;
  TOOLS.push((b, c) => Object.assign(b, {
    /* L: one for each, in the order in which they go off: { x, y (the pivot), size (1, 2, 3), side (the end the weight lies on, 1: right), man (a robot on the high end) }. to: 1 if they throw to the right, -1 if to the left. end: [x, y] where the last one comes down */
    seesaws34(L, to, end, o = {}) { b.rig34('seesaw34', min(...L.map(q => q.x)) - 1.5, max(...L.map(q => q.x)) + 1.5, 0.1, o.high || 7.5, { L, to, end, high: o.high || 7.5, r: o.r || 2.2 }); L.forEach((q, i) => { const a = -q.side * TILT; b.lay('plank34', q.x, q.y, a); Object.assign(c.items[c.items.length - 1], { saw: i, aim: 3, at2: [-q.side * 1.2, 0.1] }); const h = LUMP[q.size]; b.lay('lump34', q.x + q.side * ARM * cos(a) - (h / 2 + 0.1) * sin(a), q.y + q.side * ARM * sin(a) + (h / 2 + 0.1) * cos(a), a, { w: h, h }); Object.assign(c.items[c.items.length - 1], { saw: i, size: q.size }); if (q.man) { const z = -q.side; b.bot(q.man, q.x + z * ARM * cos(a), q.y + z * ARM * sin(a) + 0.12, { a }); b.tag34({ saw34: i }); } }); return b; }
  }));
  SETS.push(s => {
    const C = rig(s, 'seesaw34'); if (!C) return null; const { to, end } = C, S = C.L.map((q, i) => ({ ...q, i, a: -q.side * TILT, plank: s.items.find(o => o.k === 'plank34' && o.spec.saw === i), lump: s.items.find(o => o.k === 'lump34' && o.spec.saw === i), man: s.bots.find(b => b.spec.saw34 === i), full: 1 })), Q = s.saws34 = { S, end, to, high: C.high, fly: [], done: 0 }, cranks = buttons(s, 'crank'), crowd = s.bots.filter(b => b.spec.under34);
    for (const q of S) { for (const o of [q.plank, q.lump]) { o.driven = 1; o.home = [o.x, o.y]; o.body.setType('static'); } if (q.man) { hold(q.man); q.man.safe34 = 0; q.man.pin = true; } } for (const b of crowd) { hold(b); b.pin = true; }
    const seat = q => { const h = LUMP[q.size] / 2 + 0.1; q.plank.body.setTransform(V(q.x, q.y), q.a); if (q.full) q.lump.body.setTransform(V(q.x + q.side * ARM * cos(q.a) - h * sin(q.a), q.y + q.side * ARM * sin(q.a) + h * cos(q.a)), q.a); };
    const launch = (q, size, t) => {
      if (!q.full) { say(s, 'creak34', { x: q.x, y: q.y, empty: 1 }); return; } if (size < q.size - 1) { q.dip = t; say(s, 'creak34', { x: q.x, y: q.y }); return; }
      const p = pos(q.lump), n = S[q.i + 1], z = n ? [n.x - to * ARM, n.y + ARM * sin(TILT) + LUMP[q.size] / 2 + 0.1] : [end[0], end[1] + LUMP[q.size] / 2]; q.full = 0; q.flip = t; Q.fly.push({ q, o: q.lump, t0: t, x0: p.x, y0: p.y, x1: q.side === to ? z[0] : q.x - to * 3.4, y1: q.side === to ? z[1] : LUMP[q.size] / 2, top: max(C.high - LUMP[q.size] / 2, p.y + 1), wild: q.side !== to }); s.stat.flung = (s.stat.flung || 0) + 1; say(s, 'fling34', { x: p.x, y: p.y, size: q.size });
    };
    const UP = 0.85, WAIT = 0.75;
    return t => {
      for (const o of cranks) pressed(s, o, b => { b.body.setLinearVelocity(V(-0.8, 1)); o.turn = (o.turn || 0) + 1; say(s, 'crank34', { x: o.x, y: o.y }); for (const q of S) if ((o.spec.saw === undefined || o.spec.saw === q.i) && q.full && !(t - q.spinT < 0.4)) { q.side = -q.side; q.spinT = t; if (q.man && !q.man.out) out(s, q.man, 'spun off'); q.plank.spec.at2 = [-q.side * 1.2, 0.1]; } });
      for (const q of S) {
        const goal = q.full ? -q.side * TILT : q.side * TILT; q.a += clamp(goal - q.a, -STEP * (q.full ? 5 : 14), STEP * (q.full ? 5 : 14)); const dip = q.dip && t - q.dip < 0.4 ? sin((t - q.dip) / 0.4 * PI) * 0.07 * q.side : 0; q.a += dip; seat(q); q.a -= dip;
        met(s, q.plank, (b, v) => { const u = q.plank.body.getLocalPoint(pos(b)); if (v[1] > -2.5 || u.y < 0) return; if (u.x * q.side > -0.3) { say(s, 'dud34', { x: q.x, y: q.y }); return; } if (q.man && !q.man.out) return; launch(q, heavy(b) ? 1 : 0, t); if (q.full === 0) b.body.setLinearVelocity(V(-2, 3)); });
        if (q.man && !q.man.out) met(s, q.man, (b, v) => { if (hypot(...v) > 3) { out(s, q.man, 'direct'); q.man.body.setLinearVelocity(V(v[0] * 0.4, 3)); } });
      }
      for (const F of Q.fly.slice()) {
        const e = t - F.t0, o = F.o; let x, y, a; if (e < UP) { const k = e / UP, z = 1 - (1 - k) * (1 - k); x = F.x0 + (F.x1 - F.x0) * k; y = F.y0 + (F.top - F.y0) * z; a = -to * k * 2 * PI; } else if (e < UP + WAIT) { x = F.x1; y = F.top; a = sin((e - UP) * 40) * 0.06; if (!F.hung) { F.hung = 1; say(s, 'hang34', { x, y }); } } else { const d = e - UP - WAIT; x = F.x1; y = F.top - 17 * d * d; a = 0; if (y <= F.y1) y = F.y1; } o.body.setTransform(V(x, y), a);
        if (e > UP + WAIT && y <= F.y1) {
          Q.fly.splice(Q.fly.indexOf(F), 1); const n = S[F.q.i + 1], size = F.q.size; const waste = why => { say(s, why, { x, y, size }); o.home = null; o.body.setType('dynamic'); o.body.setGravityScale(1); layer(o.body, GEAR, 0); o.body.setAwake(true); o.body.setLinearVelocity(V(-to * 2.4, 2.5)); F.q.lost = 1; };
          if (F.wild) waste('miss34'); else if (!n) { Q.done = t; say(s, 'crush34', { x, y: end[1], size }); s.stat.crushed34 = 1; for (const b of crowd) out(s, b, 'flattened'); }
          else if (n.full && n.side === -to || t - n.spinT < 0.25) waste('clonk34'); else if (n.man && !n.man.out) { out(s, n.man, 'flattened'); waste('cushion34'); } else { say(s, 'land34', { x, y, size }); launch(n, size, t); o.home = null; o.body.setType('dynamic'); layer(o.body, GEAR, 0); o.body.setAwake(true); o.body.setLinearVelocity(V(-to * 2.2, 3)); }
        }
      }
    };
  });
  WAITS.push(s => !!(s.saws34 && (s.saws34.fly.length || s.saws34.done && s.t - s.saws34.done < 1))); SHOWS.push(s => !!(s.saws34 && s.saws34.fly.length));

  /* ---------------- a bar fight ----------------
     They sit in a row, each looking one way or the other. Whoever gets hit slugs whoever he is looking at, and goes down. Whoever gets slugged does the same. Whoever is looking at nobody swings at thin air. And when something lands on the roof they all look up from their drinks and toward it, all but the ones who have had enough */
  TOOLS.push((b, c) => Object.assign(b, {
    /* L: one for each, from left to right: [kind, x, which way he looks, drunk]. y: how high the stools are */
    brawl34(y, L) { b.rig34('brawl34', L[0][1] - 0.5, L[L.length - 1][1] + 0.5, y - 1, y + 1, { y, xs: L.map(q => q[1]) }); L.forEach(([k, x, look, drunk], i) => { b.bot(k, x, y); b.tag34({ seat34: i, look34: look, drunk34: drunk ? 1 : 0 }); }); return b; }
  }));
  SETS.push(s => {
    const C = rig(s, 'brawl34'); if (!C) return null; const men = s.bots.filter(b => b.spec.seat34 !== undefined).sort((a, b) => a.spec.seat34 - b.spec.seat34), B = s.brawl34 = { men, y: C.y, queue: [] }, roofs = s.items.filter(o => o.spec.roof34); for (const b of men) { hold(b); b.look = b.spec.look34; b.drunk = b.spec.drunk34; }
    const strike = (b, by, t) => { if (b.out || b.hitBy34) return; b.hitBy34 = t; B.queue.push(b); s.stat.brawl = (s.stat.brawl || 0) + 1; say(s, 'struck34', { x: b.x, y: b.y, id: b.id, by }); };
    return t => {
      for (const o of roofs) met(s, o, (b, v) => { if (b.loud34 || hypot(...v) < 3) return; b.loud34 = 1; const x = pos(b).x; B.noise = { x, t }; s.stat.noise = (s.stat.noise || 0) + 1; say(s, 'thump34', { x, y: pos(b).y }); for (const m of men) if (!m.out && !m.hitBy34 && !m.drunk) { const d = x > m.x ? 1 : -1; if (d !== m.look) { m.look = d; m.turnT = t; } } });
      for (const m of men) if (!m.out && !m.hitBy34) met(s, m, (b, v) => { if (hypot(...v) > 2 && !b.loud34) { b.loud34 = 1; strike(m, 'bunny', t); b.body.setLinearVelocity(V(-1.5, 3)); } });
      for (const m of B.queue.slice()) {
        const q = t - m.hitBy34; if (q > 0.42 && !m.swung) { m.swung = t; if (m.drunk) say(s, 'hic34', { x: m.x, y: m.y }); else { const i = men.indexOf(m), n = men[i + m.look]; if (n && !n.out && !n.hitBy34 && abs(n.x - m.x) < 2.4) { say(s, 'slug34', { x: (m.x + n.x) / 2, y: m.y + 0.2, dir: m.look }); strike(n, 'fist', t); } else say(s, 'whiff34', { x: m.x + m.look, y: m.y + 0.2 }); } }
        if (q > 0.72) { B.queue.splice(B.queue.indexOf(m), 1); out(s, m, 'slugged'); m.body.setLinearVelocity(V(-m.look * 1.2, 4.5)); m.body.setAngularVelocity(m.look * 5); }
      }
    };
  });
  WAITS.push(s => !!(s.brawl34 && s.brawl34.queue.length)); SHOWS.push(s => !!(s.brawl34 && s.brawl34.queue.length));

  /* ---------------- a hairball on a windy street ----------------
     The wind blows it along until it comes up against something bigger than itself. Anything smaller it rolls up, and is that much bigger afterward. A cactus takes a size off it. A weathercock says which way the wind blows. always: it turns with every throw */
  KIND.hair34 = { mat: 'iron', r: 0.46, x: 1 }; KIND.cact34 = { mat: 'veg', w: 0.62, h: 1.5, x: 1 }; TOUGH.hair34 = TOUGH.cact34 = 1; const BALL = [0.28, 0.46, 0.64, 0.84, 1.06, 1.3, 1.55];
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: where it lies. o.size: how big it is. o.wind: which way it blows to begin with. o.ends: how far it can go. o.always: see above */
    hairball34(x, y, o) { const r = BALL[o.size]; b.put('hair34', x, y, { w: 2 * r, h: 2 * r, with: { hair34: { y, ...o }, aim: 1 } }); return b; },
    /* somebody on the street. big: how big the ball has to be */
    snack34(k, x, y, big, o) { b.bot(k, x, y, o); return b.tag34({ big34: big }); }
  }));
  SETS.push(s => {
    const o = s.items.find(q => q.k === 'hair34'); if (!o) return null; const C = o.spec.hair34, H = s.hair34 = { o, ...C, n: C.size, r: BALL[C.size], x: o.x, a: 0, ate: [], seen: 0 }, cocks = buttons(s, 'cock'); o.driven = 1; o.body.setType('kinematic'); layer(o.body, GEAR, 0); const spikes = s.items.filter(c => c.k === 'cact34'); for (const c of spikes) { c.body.setType('static'); layer(c.body, 0, GEAR); }
    const resize = () => { o.body.destroyFixture(o.body.getFixtureList()); o.body.createFixture(new pl.Circle(H.r), { density: 1, friction: 0.8, restitution: 0.2, filterCategoryBits: GEAR }); o.r = H.r; o.w = o.h = 2 * H.r; }, turn = (t, x, y) => { H.wind = -H.wind; H.windT = t; H.stuck = 0; s.stat.wind = (s.stat.wind || 0) + 1; say(s, 'wind34', { x, y, dir: H.wind }); };
    return t => {
      for (const c of cocks) pressed(s, c, () => { if (!H.always) turn(t, c.x, c.y); else say(s, 'dud34', { x: c.x, y: c.y }); }); if (H.always) for (const b of s.bunnies) if (b.k !== 'glint' && b.touchT >= 0 && !b.gust34) { b.gust34 = 1; const c = cocks[0]; turn(t, c ? c.x : 14, c ? c.y : 6); }
      for (const c of spikes) met(s, c, (b, v) => { if (!c.dead && hypot(...v) > 2) { s.kill(c, null); b.body.setLinearVelocity(V(v[0] * 0.35, v[1] * 0.35)); } });
      const goal = BALL[clamp(H.n, 0, 6)]; if (abs(goal - H.r) > 0.004) { H.r += clamp(goal - H.r, -STEP * 0.9, STEP * 0.9); if (s.n % 3 === 0) resize(); }
      let v = 3.1 * H.wind * min(1, (t - (H.windT || 0)) * 1.5 + 0.1), stop = null; const x = H.x, d = H.wind;
      if (d > 0 ? x + H.r >= C.ends[1] : x - H.r <= C.ends[0]) { v = 0; stop = 'end'; }
      for (const b of s.bots) { if (b.out || b.dead) continue; const p = pos(b); if (p.y - b.h / 2 > C.y + 2 * H.r || (p.x - x) * d < -0.1) continue; const g = (p.x - x) * d - b.w / 2 - H.r * 0.82; if (g > 0) continue; const big = b.spec.big34 || 1; if (H.n >= big) { out(s, b, 'rolled up'); b.body.setLinearVelocity(V(d * 1.5, 1)); H.ate.push([b.k, H.a, s.t]); H.n++; s.stat.eaten = (s.stat.eaten || 0) + 1; say(s, 'eat34', { x: p.x, y: p.y, n: H.n }); } else { v = 0; stop = b; } }
      for (const c of spikes) if (!c.dead) { const g = (pos(c).x - x) * d; c.near = c.near || 0; if (abs(g) < H.r * 0.5 && !c.near) { c.near = 1; if (H.n > 0) H.n--; if (H.ate.length) H.ate.pop(); say(s, 'prick34', { x: pos(c).x, y: C.y + 1, n: H.n }); } else if (abs(g) > H.r + 0.6) c.near = 0; }
      if (stop && !H.stuck) { H.stuck = t; if (stop !== 'end' && H.windT) say(s, 'toobig34', { x: x + d * H.r, y: C.y + H.r }); } if (!stop) H.stuck = 0;
      H.x += v * STEP; H.a -= v * STEP / H.r; H.v = v; o.body.setTransform(V(H.x, C.y + H.r), H.a); o.body.setLinearVelocity(V(v, 0));
    };
  });
  WAITS.push(s => { const H = s.hair34; return !!H && !!H.windT && !H.stuck; }); SHOWS.push(s => !!(s.hair34 && s.hair34.windT && !s.hair34.stuck));

  /* ---------------- a thunderstorm ----------------
     After every throw there is a stroke of lightning, and it hits whatever is highest. Never the same house twice, but as often as you like the copper rod, which goes to ground. Every house has an aerial on its roof that can be pumped up. linked: pumping one up lets its neighbor on the right down again. A bunny who is higher up than anything else when it comes is the highest thing there is, and it goes through her into whatever is underneath */
  TOOLS.push((b, c) => Object.assign(b, {
    /* T: one for each house: { x, w, h (its roof), mast (how long the aerial is), who: [[kind, how far from the middle], ...] }. rod: { x, h (its tip), low (what is left of it when somebody heavy enough has hit it) } */
    storm34(T, rod, o = {}) {
      b.rig34('storm34', rod.x - 0.4, T[T.length - 1].x + 1.5, 0.1, o.high || 9, { T, rod, up: o.up || 1.3, linked: o.linked || 0, wait: o.wait || 1.0, high: o.high || 9 });
      T.forEach((q, i) => { const l = q.x - q.w / 2, r = q.x + q.w / 2, h = q.h; b.land(o.look || 'late', [[l, 0], [l, h], [r, h], [r, 0]], { holes: [[[l + 0.25, h - 1.35], [l + 0.25, h - 0.3], [r - 0.25, h - 0.3], [r - 0.25, h - 1.35]]] }); q.who.forEach(([k, dx]) => { b.bot(k, q.x + dx, h - 1.35); b.tag34({ house34: i }); }); b.btn34('pump', l + 0.5, h + 0.42, { w: 0.8, h: 0.8, with: { house: i } }); }); return b;
    }
  }));
  SETS.push(s => {
    const C = rig(s, 'storm34'); if (!C) return null; const S = s.storm34 = { ...C, T: C.T.map((q, i) => ({ ...q, i, see: q.mast, hit: 0, men: s.bots.filter(b => b.spec.house34 === i) })), rod: { ...C.rod, top: C.rod.h, cut: 0 }, due: 0, bolts: [] }, pumps = buttons(s, 'pump'); for (const q of S.T) for (const b of q.men) hold(b);
    const top = q => q.h + q.mast, zap = (q, t, x) => { q.hit = t; for (const b of q.men) if (out(s, b, 'struck')) b.body.setLinearVelocity(V(0, 1.5)); q.mast = 0; say(s, 'fried34', { x: q.x, y: q.h, n: q.i }); };
    return t => {
      for (const o of pumps) { const q = S.T[o.spec.house]; if (q.hit) continue; pressed(s, o, b => { if (q.hit || b.pumped34) return; b.pumped34 = 1; q.mast += C.up; q.upT = t; const n = C.linked ? S.T[q.i + 1] : null; if (n && !n.hit) { n.mast -= C.up; n.upT = t; } say(s, 'erect34', { x: q.x, y: top(q), n: q.i, linked: !!(n && !n.hit) }); }); }
      for (const q of S.T) q.see += clamp(q.mast - q.see, -STEP * 3.4, STEP * 3.4);
      const R = S.rod; if (!R.cut) for (const b of s.bunnies) { if (b.sling || b.dead || b.rod34) continue; const p = pos(b); if (abs(p.x - R.x) < b.r + 0.1 && p.y < R.h + 0.2 && p.y > (R.low || 0) - 0.2) { b.rod34 = 1; if (R.low && heavy(b) || R.low && R.soft) { R.cut = t; R.top = R.low; say(s, 'rod34', { x: R.x, y: R.h }); } else say(s, 'ding34', { x: R.x, y: p.y }); const v = b.body.getLinearVelocity(); b.body.setLinearVelocity(V(R.low && R.cut === t ? v.x * 0.5 : -v.x * 0.35, v.y)); } }
      for (const b of s.bunnies) if (!b.storm34 && b.k !== 'glint' && !b.sling && (b.touchT >= 0 || t - b.born > 2.4)) { b.storm34 = 1; if (!S.due) S.due = t + C.wait; }
      if (S.due && t > S.due) {
        S.due = 0; let best = { y: R.top, x: R.x, rod: 1 }; for (const q of S.T) if (!q.hit && top(q) > best.y) best = { y: top(q), x: q.x, q }; let fly = null; for (const b of s.bunnies) { if (b.sling || b.dead || b.inside) continue; const p = pos(b); if (p.y > best.y && (!fly || p.y > pos(fly).y)) fly = b; }
        if (fly) { const p = pos(fly), q = S.T.find(q => !q.hit && abs(q.x - p.x) < q.w / 2 + 0.1); s.stat.conduct = (s.stat.conduct || 0) + (q ? 1 : 0); S.bolts.push({ t, x: p.x, y: p.y, to: q ? q.h : 0 }); say(s, 'bolt34', { x: p.x, y: p.y, bunny: 1 }); s.drop(fly); if (q) zap(q, t); }
        else { S.bolts.push({ t, x: best.x, y: best.y, rod: best.rod }); say(s, 'bolt34', { x: best.x, y: best.y, rod: best.rod }); if (best.q) zap(best.q, t); }
      }
    };
  });
  WAITS.push(s => !!(s.storm34 && s.storm34.due)); SHOWS.push(s => !!(s.storm34 && s.storm34.due && s.storm34.due - s.t < 0.3));

  /* ---------------- a bomb that gets passed around ----------------
     It goes from one to the next and back again, in time with the music. The buzzer stops the music, and whoever has it then, and whoever stands close to him, is out of the game. So does hitting whoever is holding it. Then there is a new one, as long as there are any */
  TOOLS.push((b, c) => Object.assign(b, {
    /* L: one for each, in the order in which it goes round: [kind, x, y]. o.T: how long one pass takes. o.n: how many bombs there are. o.two: a second one that starts at the other end. o.R: how far it reaches */
    potato34(L, o = {}) { b.rig34('potato34', min(...L.map(q => q[1])) - 0.5, max(...L.map(q => q[1])) + 0.5, 0.2, max(...L.map(q => q[2])) + 2.6, { T: o.T || 1, n: o.n || 3, two: o.two || 0, R: o.R || 2.1 }); L.forEach(([k, x, y], i) => { b.bot(k, x, y); b.tag34({ spot34: i }); }); return b; }
  }));
  SETS.push(s => {
    const C = rig(s, 'potato34'); if (!C) return null; const men = s.bots.filter(b => b.spec.spot34 !== undefined).sort((a, b) => a.spec.spot34 - b.spec.spot34), P = s.potato34 = { ...C, men, left: C.n, B: [], stop: 0, nextT: 0 }, buzz = buttons(s, 'music'); for (const b of men) hold(b);
    const up = b => b && !b.out && !b.dead, serve = () => { const L = men.filter(up); P.B = []; if (!L.length || P.left <= 0) return; P.left--; P.B.push({ at: men.indexOf(L[0]), dir: 1, k: 0 }); if (C.two && L.length > 1) P.B.push({ at: men.indexOf(L[L.length - 1]), dir: -1, k: 0 }); for (const q of P.B) { q.x = men[q.at].x; q.y = men[q.at].y + 0.8; } }; serve();
    const next = q => { for (let n = 0, i = q.at, d = q.dir; n < 2 * men.length + 2; n++) { i += d; if (i < 0 || i >= men.length) { d = -d; continue; } if (up(men[i])) return [i, d]; } return [q.at, q.dir]; };
    const boom = t => { let n = 0; for (const q of P.B) { say(s, 'kaboom34', { x: q.x, y: q.y, r: C.R }); for (const b of men) if (up(b) && hypot(b.x - q.x, b.y + 0.3 - q.y) < C.R) { const e = sign(b.x - q.x) || 1; out(s, b, 'exploded'); b.body.setLinearVelocity(V(e * 3, 6)); n++; } } s.stat.bangs = (s.stat.bangs || 0) + 1; s.stat.most34 = max(s.stat.most34 || 0, n); P.B = []; P.stop = 0; P.nextT = t + 1.1; P.lastBang = t; };
    return t => {
      if (P.nextT && t > P.nextT) { P.nextT = 0; serve(); if (P.B.length) say(s, 'serve34', { x: P.B[0].x, y: P.B[0].y }); }
      for (const o of buzz) pressed(s, o, () => { if (P.stop || !P.B.length) { say(s, 'dud34', { x: o.x, y: o.y }); return; } P.stop = t + 0.3; say(s, 'hush34', { x: o.x, y: o.y }); });
      for (const m of men) if (up(m)) met(s, m, (b, v) => { if (hypot(...v) < 3 || P.stop) return; const q = P.B.find(q => q.at === men.indexOf(m) && q.k < 0.5); if (q) { P.stop = t + 0.12; s.stat.fumble = 1; say(s, 'fumble34', { x: m.x, y: m.y }); } else say(s, 'tink34', { x: m.x, y: m.y + 0.5 }); });
      if (P.stop) { if (t > P.stop) boom(t); return; }
      for (const q of P.B) {
        if (!up(men[q.at]) && !q.to) { const [i, d] = next(q); q.at = i; q.dir = d; } q.k += STEP / C.T; if (q.k >= 0.5 && !q.to) { const [i, d] = next(q); q.to = [i, d]; say(s, 'pass34', { x: q.x, y: q.y }); } if (q.k >= 1) { [q.at, q.dir] = q.to; q.to = null; q.k = 0; }
        const a = men[q.at], z = q.to && men[q.to[0]], k = clamp((q.k - 0.5) * 2, 0, 1); if (!a) continue; const y = 0.75; q.x = z ? a.x + (z.x - a.x) * k : a.x; q.y = z ? a.y + y + (z.y - a.y) * k + 4 * k * (1 - k) * (z === a ? 0.6 : 1.1) : a.y + y;
      }
    };
  });
  WAITS.push(s => { const P = s.potato34; return !!P && (P.stop > 0 || P.lastBang > s.t - 1); });

  /* ---------------- a high striker ----------------
     How high the puck goes depends on how hard the pad is hit: how heavy she is and how fast she comes down. At the top of its climb it kicks sideways, at whoever stands on the ledge there. At the very top is a bell, and something hangs from it. stays: it does not come down again, and the next hit goes on from there */
  KIND.pad34 = { mat: 'rubber', w: 2.6, h: 0.4, x: 1 }; TOUGH.pad34 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: the pad. tx: the tower. o.H: how high each mark is, from the first one up; the last is the bell. o.marks: how hard a hit has to be for each. who: who stands on which ledge, [[kind, mark], ...]. o.side: which side the ledges are on. o.prize: [x, w] of what hangs from the bell */
    striker34(x, tx, o) { b.put('pad34', x, 0.25, { fixed: true, with: { strike34: { x, tx, ...o }, aim: 5, at2: [0, 0.3] } }); b.rig34('tower34', tx - 0.7, tx + 0.7, 0.1, o.H[o.H.length - 1] + 0.8, {}); for (const [k, m, dx = 0] of o.who) { b.bot(k, tx + 1.35 + dx, o.H[m - 1] - 0.25); b.tag34({ mark34: m }); } return b; }
  }));
  SETS.push(s => {
    const o = s.items.find(q => q.k === 'pad34'); if (!o) return null; const C = o.spec.strike34, P = s.strike34 = { o, ...C, at: 0, y: C.H[0] - 1.1, go: null, y0: C.H[0] - 1.1, n: C.H.length }, men = s.bots.filter(b => b.spec.mark34), crowd = s.bots.filter(b => b.spec.under34), shelf = i => i ? C.H[i - 1] : P.y0; for (const b of [...men, ...crowd]) hold(b);
    return t => {
      met(s, o, (b, v) => {
        if (v[1] > -1 || pos(b).y < o.y) return; const J = mass(b) * -v[1]; let m = 0; for (const q of C.marks) if (J >= q) m++; P.hitT = t; P.J = J; b.body.setLinearVelocity(V(1.2, min(4, 0.3 * -v[1])));
        if (P.go) return; const to = C.stays ? min(P.n, P.at + m) : m; say(s, 'whack34', { x: o.x, y: o.y, m, J }); if (!m) return; P.go = { t0: t, from: P.y, to, y: shelf(to) }; s.stat.strikes = (s.stat.strikes || 0) + 1;
      });
      const G = P.go; if (!G) return; const up = 0.3 + 0.09 * G.to, k = (t - G.t0) / up;
      if (k < 1) { P.y = G.from + (G.y - G.from) * (1 - (1 - k) * (1 - k)); return; }
      if (!G.done) {
        G.done = t; P.y = G.y; P.at = G.to; if (G.to === P.n) { P.rung = t; s.stat.rung = (s.stat.rung || 0) + 1; say(s, 'gong34', { x: C.tx, y: C.H[P.n - 1] }); if (!P.fallT) P.fallT = t + 0.25; } else { let hit = 0; for (const b of men) if (!b.out && b.spec.mark34 === G.to) { out(s, b, 'booted'); b.body.setLinearVelocity(V(5.5, 5)); hit = 1; } P.boot = t; say(s, 'boot34', { x: C.tx + 0.8, y: G.y, m: G.to, hit }); }
      }
      if (C.stays && G.to < P.n) { if (t - G.done > 0.3) P.go = null; return; }
      const q = (t - G.done - 0.35) / 0.6; if (q > 0) { P.y = G.y + (P.y0 - G.y) * min(1, q * q); if (q >= 1) { P.go = null; P.at = 0; P.y = P.y0; } }
    };
  });
  SETS.push(s => { const P = s.strike34; if (!P || !P.prize) return null; const crowd = s.bots.filter(b => b.spec.under34); P.py = P.prize[2]; return t => { if (!P.fallT || t < P.fallT || P.landT) return; const q = t - P.fallT; P.py = P.prize[2] - 9 * q * q; if (P.py <= P.prize[3]) { P.py = P.prize[3]; P.landT = t; say(s, 'prize34', { x: P.prize[0], y: P.py }); for (const b of crowd) out(s, b, 'flattened'); } }; });
  WAITS.push(s => { const P = s.strike34; return !!P && (!!P.go || P.fallT && !P.landT || P.landT > s.t - 0.8); }); SHOWS.push(s => !!(s.strike34 && s.strike34.go));

  /* one bunny turns one thing: whatever she hits first stops her, and she drops off it */
  const turns = (s, L, f) => { for (const o of L) pressed(s, o, b => { if (b.turned34) return; b.turned34 = 1; b.body.setLinearVelocity(V(-0.7, 1.2)); o.turn = (o.turn || 0) + 1; f(o, b); }); };

  /* ---------------- flaps ----------------
     A tank full of iron balls over a tree of flaps. Pull the chain and they come down, one after the other. A flap sends a ball the way it leans, and the ball pushes it over as it goes, so the next one goes the other way. Hitting a flap turns it as well. Whoever stands in the bin where a ball comes down is flat, or has at least lost his hard hat */
  const FALL = 0.44, SLIDE = 0.3, GAP = 1.45;
  TOOLS.push((b, c) => Object.assign(b, {
    /* o.flaps: [x, y, which way it leans (-1, 1), where to on the left, where to on the right], the first one is the top one. Where to: the number of another flap, or -1, -2 ... for the first bin, the second ... o.bins: the middle of each bin. o.n: how many balls. o.top: [x, y] of the tank. o.chain: [x, y] of its handle */
    flaps34(o) { const xs = o.bins; b.rig34('flaps34', xs[0] - 1.4, xs[xs.length - 1] + 1.4, 0.1, o.top[1] + 0.9, o); o.flaps.forEach(([x, y], i) => b.btn34('flap', x, y, { w: 1.1, h: 0.9, with: { flap34: i } })); return b.btn34('chain', ...o.chain, { w: 0.8, h: 1 }); }
  }));
  SETS.push(s => {
    const C = rig(s, 'flaps34'); if (!C) return null; const F = C.flaps.map(([x, y, d, l, r]) => ({ x, y, d, l, r, a: d })), P = s.flaps34 = { ...C, F, B: [], left: C.n, on: 0 }, men = s.bots.filter(b => b.spec.bin34 !== undefined); for (const b of men) { hold(b); b.hats34 = b.spec.hats34 || 0; }
    const turn = (f, t, how) => { f.d = -f.d; f.turnT = t; say(s, 'flap34', { x: f.x, y: f.y, how, i: F.indexOf(f) }); }, target = to => to < 0 ? [C.bins[-1 - to], 0.42] : [F[to].x, F[to].y + 0.42];
    const drop = (B, x, y, to, t) => { const [x1, y1] = target(to); Object.assign(B, { mode: 'fall', x0: x, y0: y, x1, y1, to, t0: t, T: FALL * sqrt(max(0.5, (y - y1) / 1.6)) }); };
    return t => {
      turns(s, buttons(s, 'flap'), (o, b) => turn(F[o.spec.flap34], t, 'bunny'));
      for (const o of buttons(s, 'chain')) pressed(s, o, b => { o.turn = (o.turn || 0) + 1; if (P.on) { say(s, 'dud34', { x: o.x, y: o.y }); return; } P.on = t; b.turned34 = 1; b.body.setLinearVelocity(V(-0.7, 0.5)); say(s, 'flush34', { x: C.top[0], y: C.top[1] }); });
      if (!P.on) return;
      while (P.left > 0 && t > P.on + 0.5 + (C.n - P.left) * GAP) { const B = { n: C.n - P.left }; P.left--; P.B.push(B); drop(B, C.top[0], C.top[1] - 0.6, 0, t); say(s, 'load34', { x: C.top[0], y: C.top[1] - 0.6, n: B.n }); }
      for (const B of P.B) {
        if (B.mode === 'rest') continue; const k = min(1, (t - B.t0) / B.T);
        if (B.mode === 'fall') {
          B.x = B.x0 + (B.x1 - B.x0) * min(1, 1.25 * k); B.y = B.y0 + (B.y1 - B.y0) * k * k; if (k < 1) continue;
          if (B.to >= 0) { const f = F[B.to]; B.f = f; B.dir = f.d; B.mode = 'slide'; B.t0 = t; B.T = SLIDE; say(s, 'knock34', { x: f.x, y: f.y }); }
          else {
            const j = -1 - B.to, L = men.filter(b => b.spec.bin34 === j && !b.out); B.mode = 'rest'; B.bin = j; B.x = C.bins[j] + ((B.n * 7) % 5 - 2) * 0.16; B.restT = t; let hit = 0;
            for (const b of L) { hit = 1; if (b.hats34 > 0) { b.hats34--; b.hatT = t; say(s, 'hat34', { x: b.x, y: b.y + b.h }); } else { out(s, b, 'flattened'); s.stat.binned34 = (s.stat.binned34 || 0) + 1; say(s, 'squash34', { x: b.x, y: b.y }); } } if (!hit) say(s, 'waste34', { x: B.x, y: 0.4 });
            if (!P.left && P.B.every(q => q.mode === 'rest')) P.doneT = t;
          }
        } else { const f = B.f; B.x = f.x + B.dir * 0.72 * k; B.y = f.y + 0.42 - 0.42 * k * k; if (k >= 1) { turn(f, t, 'ball'); drop(B, B.x, B.y, B.dir < 0 ? f.l : f.r, t); } }
      }
      for (const f of F) f.a += clamp(f.d - f.a, -STEP * 11, STEP * 11);
    };
  });
  WAITS.push(s => { const P = s.flaps34; return !!P && P.on > 0 && (!P.doneT || s.t - P.doneT < 1); }); SHOWS.push(s => !!(s.flaps34 && s.flaps34.on && !s.flaps34.doneT));

  /* ---------------- a wave pool ----------------
     The water swings from end to end, up on one side while it is down on the other, like a tub that somebody has bumped into (and a little from the middle to both ends as well, twice as fast). Whoever lands in it pushes it down there, and it goes on swinging. So a splash where it is going down already makes the swing bigger, and one where it is coming up takes it away again.
     self: a machine that keeps it going, this much and no more. It does so from the start, before anybody has thrown anything */
  TOOLS.push((b, c) => Object.assign(b, { pool34(x0, x1, y0, o = {}) { return b.rig34('wave34', x0, x1, 0.1, o.top || 5.4, { x0, x1, y0, T1: 5, T2: 2.63, lose: 0.05, big: 1.33, small: 0.77, self: 0, ...o }); } }));
  SETS.push(s => {
    const C = rig(s, 'wave34'); if (!C) return null; const w1 = 2 * PI / C.T1, w2 = 2 * PI / C.T2, W = s.wave34 = { ...C, a1: C.self, v1: 0, a2: 0, v2: 0, most: 0, w1 }, z = C.lose, men = s.bots.filter(b => b.spec.wave34), at = x => clamp((x - C.x0) / (C.x1 - C.x0), 0, 1); W.at = x => C.y0 + W.a1 * cos(PI * at(x)) + W.a2 * cos(2 * PI * at(x)); for (const b of men) hold(b); W.idle = t => { if (C.self && !s.shots) { W.a1 = C.self * cos(w1 * t); W.v1 = -C.self * w1 * sin(w1 * t); } };
    return t => {
      W.v1 -= (w1 * w1 * W.a1 + 2 * z * W.v1) * STEP; W.a1 += W.v1 * STEP; W.v2 -= (w2 * w2 * W.a2 + 2 * z * W.v2) * STEP; W.a2 += W.v2 * STEP;
      for (const b of s.bunnies) {
        if (b.sling || b.inside || b.dead) continue; const p = pos(b); if (p.x < C.x0 || p.x > C.x1) continue; const h = W.at(p.x), d = h - p.y; if (d < 0) continue; const v = b.body.getLinearVelocity(), m = mass(b);
        if (!b.wet34) { b.wet34 = 1; if (b.touchT < 0) b.touchT = t; const J = (heavy(b) ? C.big : C.small) * clamp(-was(b)[1] / 9, 0.35, 1.15); W.v1 -= J * w1 * cos(PI * at(p.x)); W.v2 -= 0.4 * J * w2 * cos(2 * PI * at(p.x)); s.stat.plunged = (s.stat.plunged || 0) + 1; const E = hypot(W.a1, W.v1 / w1) + hypot(W.a2, W.v2 / w2); say(s, 'plunge34', { x: p.x, y: h, big: heavy(b), J, up: E - (W.E || 0) }); W.E = E; }
        b.body.applyForceToCenter(V(-v.x * 1.6 * m, (min(1.7, d / b.r) * 14 - v.y * 3) * m), true);
      }
      if (C.self) { const e = hypot(W.a1, W.v1 / w1); if (e < C.self) { const k = e < 0.05 ? 1 : min(1 + STEP * 0.5, C.self / e); W.a1 = W.a1 * k + (e < 0.05 ? 0.002 : 0); W.v1 *= k; } }
      W.E = hypot(W.a1, W.v1 / w1) + hypot(W.a2, W.v2 / w2); for (const x of [C.x0, C.x1]) W.most = max(W.most, W.at(x) - C.y0);
      for (const b of men) if (!b.out) { b.under34 = W.at(pos(b).x) > pos(b).y + 0.05 ? (b.under34 || 0) + STEP : 0; if (b.under34 > 0.1) { s.stat.dunked = (s.stat.dunked || 0) + 1; say(s, 'dunk', { id: b.id, x: b.x, y: b.y }); out(s, b, 'dunked'); b.body.setLinearVelocity(V(b.x < (C.x0 + C.x1) / 2 ? 2.4 : -2.4, 1.5)); } }
    };
  });
  WAITS.push(s => { const W = s.wave34; return !!W && s.bots.some(b => b.spec.wave34 && !b.out) && W.E > 0 && s.bunnies.some(b => b.wet34 && s.t - b.touchT < C34(W)); }); const C34 = W => W.T1 * 0.9;

  /* ---------------- a gun with a hair trigger ----------------
     The bullet flies straight and goes through anybody. Pans hang in the street, tilted one way or the other, and it comes off them at a right angle. Hitting a pan tilts it the other way. swing: so does a bullet */
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: the gun. o.dir: which way it points (1, -1). pans: [x, y, how it is tilted (1: /, -1: \)]. o.swing: see above */
    gun34(x, y, pans, o = {}) { b.rig34('gun34', min(x, ...pans.map(q => q[0])) - 1, max(x, ...pans.map(q => q[0])) + 1, 0.1, max(...pans.map(q => q[1])) + 1.2, { x, y, pans, dir: 1, ...o }); b.btn34('gun', x, y, { w: 1.4, h: 1.1 }); pans.forEach(([px, py], i) => b.btn34('pan', px, py, { w: 1, h: 1, with: { pan34: i } })); return b; }
  }));
  SETS.push(s => {
    const C = rig(s, 'gun34'); if (!C) return null; const G = s.gun34 = { ...C, P: C.pans.map(([x, y, o]) => ({ x, y, o, a: o })), B: [], shots: 0, trail: [] }, men = s.bots.filter(b => b.spec.shot34); for (const b of men) hold(b); const SPEED = 17;
    const tilt = (q, t, how) => { q.o = -q.o; q.turnT = t; say(s, 'pan34', { x: q.x, y: q.y, how, i: G.P.indexOf(q) }); };
    return t => {
      turns(s, buttons(s, 'pan'), o => tilt(G.P[o.spec.pan34], t, 'bunny'));
      turns(s, buttons(s, 'gun'), () => { G.shots++; G.shotT = t; s.stat.fired34 = G.shots; const m = C.x + C.dir * 0.8; G.trail = [[m, C.y, t]]; G.B.push({ x: m, y: C.y, dx: C.dir, dy: 0, last: null, n: 0 }); say(s, 'bang34', { x: m, y: C.y, n: G.shots, dir: C.dir }); });
      for (const q of G.P) q.a += clamp(q.o - q.a, -STEP * 12, STEP * 12);
      for (const B of G.B.slice()) {
        let d = SPEED * STEP; const hit = G.P.find(q => q !== B.last && (B.dx ? abs(q.y - B.y) < 0.05 && (q.x - B.x) * B.dx > 0 && (q.x - B.x) * B.dx <= d : abs(q.x - B.x) < 0.05 && (q.y - B.y) * B.dy > 0 && (q.y - B.y) * B.dy <= d));
        B.x += B.dx * d; B.y += B.dy * d; if (hit) { B.x = hit.x; B.y = hit.y; B.last = hit; B.n++; const e = hit.o; [B.dx, B.dy] = [B.dy * e, B.dx * e]; G.trail.push([hit.x, hit.y, t]); say(s, 'ping34', { x: hit.x, y: hit.y, n: B.n }); if (C.swing) tilt(hit, t, 'bullet'); } else B.last = B.last && hypot(B.last.x - B.x, B.last.y - B.y) < 0.5 ? B.last : null;
        for (const b of men) if (!b.out && abs(b.x - B.x) < 0.5 && abs(b.y - B.y) < 0.45) { out(s, b, 'shot'); b.body.setLinearVelocity(V(B.dx * 3, 3 + B.dy * 2)); s.stat.shot34 = (s.stat.shot34 || 0) + 1; say(s, 'shot34', { x: b.x, y: b.y }); }
        if (B.x > 25.5 || B.x < 5.6 || B.y > 9.5 || B.y < 0.05 || B.n > 40) { G.B.splice(G.B.indexOf(B), 1); G.trail.push([B.x, B.y, t]); G.endT = t; say(s, 'spent34', { x: B.x, y: B.y }); }
      }
    };
  });
  WAITS.push(s => { const G = s.gun34; return !!G && (G.B.length > 0 || s.t - (G.endT || -9) < 0.8); }); SHOWS.push(s => !!(s.gun34 && s.gun34.B.length));

  /* ---------------- a cable car ----------------
     She stands on the hill with the brake on. Ring the bell and she goes, slowly at first. Every wheel takes the track that the switch is set to when it gets there, the front ones and, a good while later, the back ones. If somebody throws the switch in between she goes down both tracks at once, sideways. Whoever is tied up on a track that she has a wheel on is run over */
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: where the middle of her stands. o.forks: [{ x (where the tracks part), xe (where they are one again, or null), set (1: up, -1: down) }]. o.high, o.low: how high the tracks run. o.v: how fast. o.end: where she stops. o.bell, o.lever: [x, y] */
    cable34(x, y, o) { b.rig34('cable34', x - 1.4, o.end + 1, 0.1, o.high + 3, { x, y, v: 1.45, len: 2.4, high: 2.9, low: 0.15, ...o }); b.btn34('bell', ...o.bell, { w: 0.9, h: 0.9 }); return b.btn34('lever', ...o.lever, { w: 0.9, h: 0.9 }); },
    /* somebody on the track. fork: which one, counted from 0. up: 1 or -1 */
    tied34(k, x, y, fork, up) { b.bot(k, x, y); return b.tag34({ fork34: fork, up34: up }); }
  }));
  SETS.push(s => {
    const C = rig(s, 'cable34'); if (!C) return null; const K = s.cable34 = { ...C, F: C.forks.map(f => ({ ...f, a: f.set })), go: 0, v: 0, front: C.forks.map(() => 0), rear: C.forks.map(() => 0), drift: 0 }, men = s.bots.filter(b => b.spec.fork34 !== undefined); for (const b of men) hold(b);
    const way = (px, sel) => { let y = C.y; C.forks.forEach((f, i) => { if (px < f.x) return; const to = sel[i] > 0 ? C.high : C.low, k = clamp((px - f.x) / 1.5, 0, 1), q = f.xe ? clamp((f.xe - px) / 1.5, 0, 1) : 1, z = min(k, q); if (!f.xe || px < f.xe) y = C.y + (to - C.y) * z * z * (3 - 2 * z); }); return y; }; K.way = way;
    return t => {
      for (const o of buttons(s, 'bell')) pressed(s, o, b => { if (K.go) return; o.turn = (o.turn || 0) + 1; b.body.setLinearVelocity(V(-0.7, 1)); K.go = t; say(s, 'bell34', { x: K.x, y: C.y + 1.6 }); });
      turns(s, buttons(s, 'lever'), o => { for (const f of K.F) { f.set = -f.set; f.turnT = t; } say(s, 'switch34', { x: o.x, y: o.y, up: K.F[0].set }); });
      for (const f of K.F) f.a += clamp(f.set - f.a, -STEP * 8, STEP * 8); if (!K.go || K.stop) return;
      const x0 = K.x; K.v += clamp(C.v * (K.drift ? 1.5 : 1) - K.v, -STEP * 1.2, STEP * 1.2); K.x += K.v * STEP; const L = C.len / 2;
      K.F.forEach((f, i) => { if (!K.front[i] && K.x + L >= f.x) { K.front[i] = f.set; say(s, 'points34', { x: f.x, y: C.y }); } if (!K.rear[i] && K.x - L >= f.x) { K.rear[i] = f.set; if (K.rear[i] !== K.front[i]) { K.drift = t; K.in = i; s.stat.drifts = (s.stat.drifts || 0) + 1; say(s, 'drift34', { x: K.x, y: C.y, n: s.stat.drifts }); } } if (K.drift && K.in === i && f.xe && K.x - L > f.xe) K.drift = 0; });
      K.fy = way(K.x + L, K.front); K.ry = way(K.x - L, K.rear);
      for (const b of men) { if (b.out) continue; const i = b.spec.fork34, u = b.spec.up34, p = pos(b); if (K.front[i] === u && K.x + L > p.x - 0.55 || K.rear[i] === u && K.x - L > p.x - 0.55) { out(s, b, 'run over'); b.body.setLinearVelocity(V(3.4, 5)); s.stat.ranover = (s.stat.ranover || 0) + 1; say(s, 'runover34', { x: p.x, y: p.y }); } }
      if (K.x + L >= C.end) { K.stop = t; K.v = 0; say(s, 'buffer34', { x: C.end, y: K.fy }); }
    };
  });
  WAITS.push(s => { const K = s.cable34; return !!K && K.go > 0 && (!K.stop || s.t - K.stop < 0.9); }); SHOWS.push(s => !!(s.cable34 && s.cable34.drift && !s.cable34.stop));

  /* ---------------- a wall with holes in it ----------------
     High water behind a wall, and a plug in every hole. A ring on a chain pulls a plug, or puts it back. What comes out of a hole lands farther out the more water there is on top of it, so as the water goes down every jet draws back toward the wall, and washes away whoever sits along the way. A hole that the water has sunk below is dry for good. An awning keeps dry whatever is under it */
  const REACH = 1.35, quick = (b, t) => { if (b.touchT < 0) b.touchT = t; };                    // and the next one may load right away
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: the wall. o.H: how high the water stands. o.D: how fast it goes down. o.holes: [how high, how wide]. o.rings: [x, y], one for each hole. o.roofs: [x0, x1, y] */
    tank34(x, o) { b.rig34('jets34', min(...o.rings.map(r => r[0])) - 0.6, x + 2.2, 0.1, o.H + 0.7, { x, ...o }); o.rings.forEach(([rx, ry], i) => b.btn34('ring', rx, ry, { w: 0.9, h: 1, with: { hole34: i } })); for (const [x0, x1, y] of o.roofs) b.land(o.look || 'dock', [[x0, y - 0.18], [x0, y], [x1, y], [x1, y - 0.18]]); return b; }
  }));
  SETS.push(s => {
    const C = rig(s, 'jets34'); if (!C) return null; const J = s.jets34 = { ...C, S: C.holes.map(([h, f]) => ({ h, f, open: 0, q: 0, len: 0, pull: 0 })), flow: 0, H0: C.H }, men = s.bots.filter(b => b.spec.wash34); for (const b of men) hold(b);
    /* where the water of this hole is, that far from the wall */
    J.y = (S, d) => S.h - d * d / (4 * REACH * REACH * S.q); J.reach = S => { let d = 2 * REACH * sqrt(S.q * S.h); for (const [x0, x1, y] of C.roofs) if (S.h > y) { const e = 2 * REACH * sqrt(S.q * (S.h - y)); if (C.x - e >= x0 && C.x - e <= x1) d = min(d, e); } return d; };
    return t => {
      turns(s, buttons(s, 'ring'), (o, b) => { quick(b, t); const S = J.S[o.spec.hole34]; S.open = S.open ? 0 : 1; S.pullT = t; const dry = J.H <= S.h + 0.02; if (S.open && !dry) S.len = 0; say(s, 'plug34', { x: C.x, y: S.h, i: o.spec.hole34, open: S.open, dry }); });
      let all = 0; for (const S of J.S) { S.pull += clamp(S.open - S.pull, -STEP * 7, STEP * 7); S.q = S.open && J.H > S.h + 0.02 ? J.H - S.h : 0; if (!S.q) { if (S.len) { S.len = 0; say(s, 'dribble34', { x: C.x, y: S.h }); } continue; } all += S.f * sqrt(S.q); S.max = J.reach(S); S.len = min(S.max, S.len + STEP * 13); S.y = J.y(S, S.len); }
      for (const S of J.S) if (S.len) for (const b of men) { if (b.out) continue; const d = C.x - b.x; if (d < 0 || d > S.len + 0.1 || abs(J.y(S, min(d, S.len)) - b.y) > 0.36) continue; out(s, b, 'washed'); b.body.setLinearVelocity(V(-5.5, 2.6)); s.stat.washed = (s.stat.washed || 0) + 1; say(s, 'wash34', { x: b.x, y: b.y }); }
      J.H = max(0.3, J.H - C.D * all * STEP); J.flow = all; if (all) J.flowT = t; if (all && s.n % 20 === 0) say(s, 'gush34', { x: C.x, J: all, S: J.S.filter(S => S.len).map(S => [C.x - S.len, S.y]) });
    };
  });
  WAITS.push(s => { const J = s.jets34; return !!J && s.bots.some(b => b.spec.wash34 && !b.out) && J.flow > 0; }); SHOWS.push(s => !!s.jets34);

  /* ---------------- magnetic buoys ----------------
     Two of a kind keep away from each other, two different ones cannot. A bunny turns one into the other kind. Next to each other counts, whoever is in between: he gets pushed along, and when the two of them have him squeezed tight they go off, both of them. Then the ones on either side are next to each other. Nothing moves before the first throw */
  const RB = 0.62, RR = 0.52, KISS = 0.42, PULL = 1.9, EASE = 0.33;
  TOOLS.push((b, c) => Object.assign(b, {
    /* line: `+` and `-` are buoys, `r` a mini in a rubber ring, `R` a sweeper. at: where each of them floats to begin with. o.w: [x, x] how far they can go. y: the water */
    buoys34(line, at, y, o) {
      const L = [...line], X = i => at[i], M = []; let n = 0;
      L.forEach((k, i) => { if (k === '+' || k === '-') { M.push([X(i), k === '+' ? 1 : -1, i]); } }); b.rig34('mags34', o.w[0], o.w[1], 0.1, y + 1.6, { y, M, w: o.w });
      L.forEach((k, i) => { if (k === '+' || k === '-') b.btn34('buoy', X(i), y + 0.5, { w: 1.15, h: 1.2, with: { mag34: n++ } }); else if (k !== '.') { b.bot(k === 'R' ? 'sweeper' : 'mini', X(i), y + 0.12); b.tag34({ ring34: i }); } }); return b;
    }
  }));
  SETS.push(s => {
    const C = rig(s, 'mags34'); if (!C) return null; const men = s.bots.filter(b => b.spec.ring34 !== undefined), btn = buttons(s, 'buoy'), A = s.mags34 = { ...C, M: C.M.map(([x, p, i], n) => ({ m: 1, x, x0: x, p, i, n, a: p, o: btn[n], sz: RB })), booms: 0, v: 0 }; for (const b of men) hold(b);
    const L = [...A.M, ...men.map(b => ({ x: b.x, i: b.spec.ring34, b, sz: RR, y: b.y }))].sort((p, q) => p.i - q.i); A.L = L;
    return t => {
      turns(s, btn.filter(o => !o.gone34), (o, b) => { quick(b, t); const m = A.M[o.spec.mag34]; if (m.kissT) return; m.p = -m.p; m.turnT = t; say(s, 'flip34', { x: m.x, y: C.y + 0.9, p: m.p, i: m.n }); });
      /* whoever is nearest pulls hardest, and somebody in the middle between two of them stays where he is. They are slow to start and quick to stop */
      const M = L.filter(o => o.m), v = M.map(() => 0), w = M.map(() => 0); let any = 0;
      for (let i = 0; i < M.length - 1; i++) { const a = M[i], b = M[i + 1], g = b.x - a.x, f = 1 / (g * g); if (a.kissT || b.kissT) continue; if (a.p !== b.p) { v[i] += f; v[i + 1] -= f; any = 1; } else if (g < 3.2) { v[i] -= f * 0.6; v[i + 1] += f * 0.6; } else continue; w[i] += f; w[i + 1] += f; }
      A.moving = any; M.forEach((o, i) => { const to = o.kissT || !w[i] ? 0 : PULL * v[i] / w[i], u = o.v || 0, k = to * u < 0 || abs(to) < abs(u) ? 2.6 : EASE; o.v = u + clamp(to - u, -STEP * k, STEP * k); if (!o.kissT) o.x += o.v * STEP; });
      for (let k = 0; k < 4; k++) { for (let i = 0; i < L.length - 1; i++) { const a = L[i], b = L[i + 1], d = a.sz + b.sz - (b.x - a.x); if (d <= 0) continue; if (a.m && !b.m) b.x += d; else if (b.m && !a.m) a.x -= d; else { a.x -= d / 2; b.x += d / 2; } } for (const o of L) o.x = clamp(o.x, C.w[0] + o.sz, C.w[1] - o.sz); }
      for (let i = 0; i < M.length - 1; i++) { const a = M[i], b = M[i + 1]; if (a.p === b.p || a.kissT || b.kissT) continue; const n = L.indexOf(b) - L.indexOf(a) - 1; if (b.x - a.x <= 2 * RB + n * 2 * RR + 0.05) { a.kissT = b.kissT = t; say(s, 'kiss34', { x: (a.x + b.x) / 2, y: C.y + 0.8 }); } }
      const due = M.filter(o => o.kissT && t - o.kissT > KISS); if (due.length) {
        const x0 = due[0].x, x1 = due[due.length - 1].x, dead = L.filter(o => due.includes(o) || !o.m && due.some((a, i) => i && a.x > o.x && due[i - 1].x < o.x)); A.booms++; s.stat.booms34 = A.booms; s.stat.most34 = max(s.stat.most34 || 0, dead.filter(o => o.b).length); A.boomT = t; say(s, 'bloop34', { x: (x0 + x1) / 2, y: C.y + 0.4, n: dead.filter(o => o.b).length, sea: 1 });
        for (const o of dead) { L.splice(L.indexOf(o), 1); if (o.m) { o.gone = t; o.o.gone34 = 1; } else { out(s, o.b, 'blown'); o.b.body.setLinearVelocity(V((o.x - (x0 + x1) / 2) * 3 + (o.i % 2 ? 1 : -1), 8.5)); } }
      }
      for (const o of L) if (o.m) o.o.x = o.x; else { const p = pos(o.b); if (abs(p.x - o.x) > 1e-5) o.b.body.setTransform(V(o.x, o.y), 0); }
      for (const o of A.M) o.a += clamp(o.p - o.a, -STEP * 6, STEP * 6);
    };
  });
  WAITS.push(s => { const A = s.mags34; return !!A && (s.bots.some(b => b.spec.ring34 !== undefined && !b.out) && !!A.moving || s.t - (A.boomT || -9) < 1.2 || A.L.some(o => o.kissT)); }); SHOWS.push(s => !!s.mags34);

  /* ---------------- everybody out ----------------
     The alarm starts with the first throw, and they walk, in the direction of the last arrow they have passed. Up against a wall they turn around. Through a hole in the floor they come down to the next one. The door on the ground floor is the way out, and whoever gets there is gone for good.
     The elevator stands on the middle floor and stays where it is until there are too many in it. Then it comes down, on whoever is underneath */
  const LOAD = 0.62, DROP = 0.55;
  TOOLS.push((b, c) => Object.assign(b, {
    /* o.y: how high the floors are, from the ground up. o.w: [x, x] the walls. o.signs: [floor, x, which way (-1, 1)]. o.holes: [floor, x, which way they go on]. o.door: x. o.lift: [x0, x1, how many it carries]. o.men: [kind, floor, x, which way]. o.pace: nobody waits at the bottom of the shaft */
    drill34(o) { b.rig34('drill34', o.w[0], o.w[1], 0.1, o.y[2] + 2.4, { v: 1.5, ...o }); o.signs.forEach(([f, x], i) => b.btn34('sign', x, o.y[f] + 1.62, { w: 1.3, h: 0.9, with: { sign34: i } })); for (const [k, f, x, d] of o.men) { b.bot(k, x, o.y[f]); b.tag34({ walk34: [f, d] }); } return b; }
  }));
  SETS.push(s => {
    const C = rig(s, 'drill34'); if (!C) return null; const men = s.bots.filter(b => b.spec.walk34), [X0, X1, MAX] = C.lift, D = s.drill34 = { ...C, S: C.signs.map(([f, x, d]) => ({ f, x, d, a: d })), men, load: 0, liftY: C.y[1], flipT: 0, safe: 0 }; for (const b of men) { hold(b); b.f34 = b.spec.walk34[0]; b.d34 = b.spec.walk34[1]; }
    const wall = f => f === 1 ? C.w[1] : f === 2 || D.fell ? X0 - 0.1 : C.w[1];
    return t => {
      if (!D.on) { D.on = t; say(s, 'alarm34', { x: (C.w[0] + C.w[1]) / 2, y: C.y[2] + 2.2 }); }
      turns(s, buttons(s, 'sign'), (o, b) => { quick(b, t); const S = D.S[o.spec.sign34]; S.d = -S.d; S.turnT = D.flipT = t; say(s, 'sign34', { x: S.x, y: o.y, d: S.d, i: o.spec.sign34 }); });
      for (const S of D.S) S.a += clamp(S.d - S.a, -STEP * 9, STEP * 9);
      for (const b of men) {
        if (b.out || b.home34 || b.in34 !== undefined) continue; const p = pos(b), h = b.h / 2; let x = p.x, y = p.y;
        if (b.fall34) { const F = b.fall34, k = min(1, (t - F.t0) / 0.6); y = F.y0 + (F.y1 - F.y0) * k * k; if (k >= 1) { b.fall34 = null; b.d34 = F.d; say(s, 'thud34', { x, y: y - h }); } b.body.setTransform(V(x, y), 0); continue; }
        const x0 = x; if (!(b.f34 === 0 && !C.pace && x > (X0 + X1) / 2 - 0.05 + (b.wait34 || 0) && b.d34 > 0)) x += b.d34 * C.v * STEP; else b.at34 = 1;
        for (const S of D.S) if (S.f === b.f34 && (x0 - S.x) * (x - S.x) <= 0 && x !== x0 && b.d34 !== S.d) { b.d34 = S.d; b.turn34 = t; say(s, 'obey34', { x, y: y + h }); }
        if (x > wall(b.f34) - b.w / 2 && b.d34 > 0) { x = wall(b.f34) - b.w / 2; b.d34 = -1; say(s, 'nose34', { x, y }); } if (x < C.w[0] + b.w / 2 && b.d34 < 0 && b.f34) { x = C.w[0] + b.w / 2; b.d34 = 1; say(s, 'nose34', { x, y }); }
        b.body.setTransform(V(x, y), 0);
        if (b.f34 === 0 && x < C.door) { b.home34 = t; D.safe++; b.body.setTransform(V(C.door - 0.9 - 0.95 * (D.safe - 1), y), 0); say(s, 'safe34', { x: C.door, y }); continue; }
        const H = C.holes.find(([f, hx]) => f === b.f34 && (x0 - hx) * (x - hx) <= 0); if (H) { b.f34--; b.fall34 = { t0: t, y0: y, y1: C.y[b.f34] + h, d: H[2] }; say(s, 'hole34', { x, y }); continue; }
        if (b.f34 === 1 && !D.fell && x > X0 + 0.35) { b.in34 = D.load++; b.body.setTransform(V(X0 + 0.45 + (b.in34 % 4) * (X1 - X0 - 0.9) / 3, C.y[1] + 0.1 + h), 0); say(s, 'aboard34', { x, y, n: D.load, max: MAX }); if (D.load > MAX && !D.snapT) { D.snapT = t; say(s, 'over34', { x: (X0 + X1) / 2, y: C.y[1] + 2 }); } }
      }
      if (D.snapT && !D.fell) {
        const q = t - D.snapT - LOAD; if (q > 0) { if (!D.goT) { D.goT = t; say(s, 'snapped34', { x: (X0 + X1) / 2, y: C.y[2] + 2 }); } const k = min(1, q / DROP); D.liftY = C.y[1] * (1 - k * k); for (const b of men) if (b.in34 !== undefined && !b.out) b.body.setTransform(V(pos(b).x, D.liftY + 0.1 + b.h / 2), 0); if (k >= 1) { D.fell = t; D.liftY = 0; let n = 0; for (const b of men) if (!b.out && !b.home34 && (b.in34 !== undefined || b.f34 === 0 && !b.fall34 && pos(b).x > X0 - 0.2)) { n++; out(s, b, b.in34 !== undefined ? 'crashed' : 'flattened'); b.body.setLinearVelocity(V(-2.5 - n * 0.7, 4 + n % 3)); } s.stat.crash34 = n; say(s, 'crash34', { x: (X0 + X1) / 2, y: 0.4, n }); } }
      }
    };
  });
  WAITS.push(s => { const D = s.drill34; if (!D || !D.on) return false; if (D.snapT) return !D.fell || s.t - D.fell < 1; return s.t - D.flipT < 15 && !D.safe && s.t < 60; }); SHOWS.push(s => !!s.drill34);

  /* ---------------- double or nothing ----------------
     A question, two answers. The right one doubles what is at stake, and so many of them have a red light on. The wrong one opens the trapdoor under every one of those, and it starts at one again. clock: so many seconds for the next answer, or it is back to one */
  TOOLS.push((b, c) => Object.assign(b, {
    /* o.x: where everybody stands. o.y: how high the stage is. o.who: kinds. o.ask: [[lines], the right answer, the wrong one, which side the right one is on (0: A, 1: B)]. o.at: [[x, y], [x, y]] the buttons. o.screen: [x, y, w, h] */
    quiz34(o) { b.rig34('quiz34', o.x[0] - 1, o.x[o.x.length - 1] + 1, 0.1, o.screen[1] + o.screen[3] / 2, o); const x0 = o.x[0] - 0.8, x1 = o.x[o.x.length - 1] + 0.8; b.land('show', [[x0, 0], [x0, o.y], [x1, o.y], [x1, 0]]); c.items[c.items.length - 1].stage34 = 1; o.at.forEach(([x, y], i) => b.btn34('answer', x, y, { w: 1.2, h: 1.2, with: { ans34: i } })); o.who.split(' ').forEach((k, i) => { b.bot(k, o.x[i], o.y); b.tag34({ trap34: i }); }); return b; }
  }));
  SETS.push(s => {
    const C = rig(s, 'quiz34'); if (!C) return null; const men = s.bots.filter(b => b.spec.trap34 !== undefined), Z = s.quiz34 = { ...C, n: 0, pot: 1, best: 1, drop: [], doors: C.x.map(() => 0), men }; for (const b of men) hold(b); for (const o of s.items) if (o.spec.stage34) layer(o.body, GEAR, 0);
    const left = () => men.filter(b => !b.out && !b.due34); Z.stake = () => left().slice(0, Z.pot);
    return t => {
      turns(s, buttons(s, 'answer'), (o, b) => {
        quick(b, t); const Q = C.ask[Z.n % C.ask.length], i = o.spec.ans34, ok = i === Q[3]; Z.said = { t, i, ok, n: Z.n }; Z.n++; say(s, 'answer34', { x: o.x, y: o.y, ok, pot: Z.pot });
        if (ok) { Z.pot = min(Z.pot * 2, 16); Z.best = max(Z.best, Z.pot); Z.potT = t; Z.clockT = C.clock ? t : 0; s.stat.streak34 = max(s.stat.streak34 || 0, Math.log2(Z.pot)); }
        else { const L = Z.stake(); L.forEach((b, j) => { b.due34 = t + 0.45 + j * 0.16; }); s.stat.most34 = max(s.stat.most34 || 0, L.length); Z.pot = 1; Z.clockT = 0; }
      });
      if (Z.clockT && t - Z.clockT > C.clock) { Z.clockT = 0; Z.pot = 1; Z.lateT = t; say(s, 'late34', { x: C.screen[0], y: C.screen[1] }); }
      for (const b of men) { const i = b.spec.trap34; if (b.due34 && t > b.due34 && !b.out) { Z.doors[i] = t; Z.dropT = t; out(s, b, 'dropped'); b.body.setLinearVelocity(V(0, -2)); say(s, 'trap34', { x: b.x, y: C.y }); } }
    };
  });
  WAITS.push(s => { const Z = s.quiz34; return !!Z && (Z.men.some(b => b.due34 && !b.out) || s.t - (Z.dropT || -9) < 1.1); }); SHOWS.push(s => !!s.quiz34);                    // and the whole board stays in the picture: there is something to read

  Object.assign(Sim.GOALS, {
    conduct: { ok: s => !!s.stat.conduct, say: () => 'Send lightning through a bunny and win' },
    zapped34: { ok: s => !!s.stat.zapped34, say: () => 'Let Shocker light the fuse and win' },
    drift34: { ok: (s, n) => (s.stat.drifts || 0) >= n, say: () => 'Take both tracks at once and win' },
    most34: { ok: (s, n) => (s.stat.most34 || 0) >= n, say: n => `Blow up ${['', '', 'two', 'three', 'four', 'five', 'six'][n]} at once and win` },
    drop34: { ok: (s, n) => (s.stat.most34 || 0) >= n, say: n => `Drop ${['', '', 'two', 'three', 'four', 'five', 'six', 'seven'][n]} at once and win` }
  });

  /* ---------------- how all of it hangs together ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => { for (const f of TOOLS) f(b, c); });
  const set0 = X.set, air0 = X.air, busy0 = X.busy, knock0 = X.knock, hurt0 = X.hurt, show0 = X.show;
  X.set = s => { const own = set0(s); s.run34 = SETS.map(f => f(s)).filter(Boolean); if (s.items.some(o => FLAT[o.style])) for (const o of s.items) if (FLAT[o.style]) o.body.setActive(false); return own || s.run34.length > 0; };
  X.air = (s, t, all) => { air0(s, t, all); if (s.wave34) s.wave34.idle(t); if (!s.run34.length || s.held || !s.shots) return; for (const f of s.run34) f(t); for (const b of s.bunnies) { const v = b.body.getLinearVelocity(); b.v34 = [v.x, v.y]; } };
  X.knock = (s, o, by, J) => { if (TOUGH[o.k]) { if (by && by.type === 'bunny') o.stir = 1; return true; } if (o.safe34) { if (by && by.type === 'bunny' && J > 2 && !(s.t - (o.tinkT || -9) < 0.5) && !s.potato34) { o.tinkT = s.t; say(s, 'tink34', { x: o.x, y: o.y + 0.4 }); } return true; } return knock0(s, o, by, J); };
  X.hurt = (s, o, d) => TOUGH[o.k] || o.safe34 && !s.hit34 ? true : hurt0(s, o, d);
  X.show = s => !!(show0 && show0(s)) || SHOWS.some(f => f(s));
  X.busy = s => busy0(s) || WAITS.some(f => f(s));
  return Sim;
});
