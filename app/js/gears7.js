/* Dust-Up: gears for the eighth batch of clockwork forts, the opposites. Six forts that were each one of several near-copies in the game, rebuilt as the opposite of what they were. In the order they come below:
   gift boxes with a boxing glove in each (`gifts21`), a typewriter (`typer21`), a banana on ropes that wants to go up (`blimp21`), a hot spring that blows when it is tickled (`spring21`), a boat lying upside down on a bubble of air (`bell21`), and a shop where whoever breaks it has bought it (`shop21`).
   Rules and building tools only: the pictures are in art12.js, the sparks and the noises in fx7.js. None of it does a thing until somebody has thrown something, and a fort that uses none of it never comes near this file.
   Each part is a block of its own, the way gears5.js does it: what it is made of (KIND, TOUGH), how it is built (TOOLS), what it does (SETS look over a fort when it is put together and hand back what has to be done in every step, if anything) and when a round is not over yet (WAITS). Every name in here ends in 21, the number of the batch. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./tidetv_rules.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, STEP, KIND, BOT, MAT } = Sim, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, atan2, sqrt, PI } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const TOOLS = [], SETS = [], WAITS = [], TOUGH = {};
  const say = (s, e, o) => s.events.push({ e, ...o });
  const at = o => o.body.getPosition();                                    // where it is right now. What stands in x and y is only as fresh as the last picture
  const up = b => !b.out && !b.dead, flying = b => !b.sling && !b.dead && !b.inside;
  const loose = o => !o.fixed && !o.still && !o.pin && !o.dead;
  const wake = s => { for (const l of [s.items, s.bots]) for (const o of l) if (loose(o)) o.body.setAwake(true); };
  const count = (s, k, n = 1) => { s.stat[k] = (s.stat[k] || 0) + n; };
  const seed = c => c.next ? c.next() : 1;
  /* a robot marked safe21 can only be knocked out by the machine he is part of. This is how the machine does it */
  const ko = (s, b, how, e, o) => { if (!up(b)) return false; b.coat = 0; s.hit21 = 1; s.hurt(b, 999, true, how); s.hit21 = 0; if (!b.out && !b.dead) s.knockOut(b); count(s, how); if (e) { const p = at(b); say(s, e, { x: p.x, y: p.y, id: b.id, k: b.k, ...o }); } return true; };
  /* what a fort has to tell its machine hangs on its first thing */
  const put21 = (c, k, v) => { const q = c.items[0]; q.for21 = { ...(q.for21 || {}), [k]: v }; }, got21 = (s, k) => { for (const o of s.items) if (o.spec.for21) return o.spec.for21[k]; return null; };
  /* has this bunny just done what a tap makes her do? Once for each tap */
  const tapped = (b, k) => { if (!b.used || b['tap' + k]) return false; b['tap' + k] = 1; return true; };
  /* is she up against this thing right now? */
  const touches = (s, b, o, slack = 0.07) => { const p = at(b), far = o.spec.a ? max(o.w, o.h) / 2 + b.r + 0.12 : 0; return abs(p.x - o.x) <= (far || o.w / 2 + b.r + 0.12) && abs(p.y - o.y) <= (far || o.h / 2 + b.r + 0.12) && s.reach(o, p.x, p.y).d <= b.r + slack; };
  const speed = b => { const v = b.body.getLinearVelocity(); return hypot(v.x, v.y); };
  /* a thing you hit once and something happens: a key, a lever, a tap, a bung. is: what it is (HIT below says what happens) */
  const HIT = {};
  KIND.knob21 = { mat: 'iron', w: 1, h: 1, x: 1 }; TOUGH.knob21 = 1;
  X.shape.knob21 = (body, f, w, h, s) => { body.createFixture(s.round21 ? new pl.Circle(w / 2) : new pl.Box(w / 2 - 0.008, h / 2 - 0.008), { ...f, restitution: s.bounce21 === undefined ? 0.25 : s.bounce21, isSensor: !!s.ghost21 }); return 1; };
  TOOLS.push((b, c) => Object.assign(b, {
    /* r for a round one, w and h for a box. ghost: nobody bumps into it, it only notices them. aim: how much the automated player wants to hit it */
    knob21(is, x, y, o = {}) { const w = o.r ? o.r * 2 : o.w || 1, h = o.r ? w : o.h || 1; c.items.push({ k: 'knob21', x, y, w, h, a: o.a || 0, seed: seed(c), fixed: true, is21: is, round21: !!o.r, ghost21: o.ghost, bounce21: o.bounce, n21: o.n, t21: o.t, aim: o.aim === undefined ? 3 : o.aim }); return c.items.length - 1; },
    for21(k, v) { put21(c, k, v); return b; }
  }));
  SETS.push(s => {
    const L = s.items.filter(o => o.spec.is21); if (!L.length) return null; s.knobs21 = L;
    return t => {
      for (const b of s.bunnies.slice()) {
        if (!flying(b)) continue;
        for (const o of L) { if (o.dead || o.off21 || t - (o.hitT21 || -9) < (o.spec.is21 === 'keys' ? 0.08 : 0.4) || b.knob21 && b.knob21[o.id] || !touches(s, b, o)) continue; (b.knob21 = b.knob21 || {})[o.id] = 1; if (HIT[o.spec.is21](s, o, b, t) === false) continue; o.hitT21 = t; o.hits21 = (o.hits21 || 0) + 1; s.stat.pressed = 1; }
      }
    };
  });

  /* something built in, any outline at all, with a picture of its own (art12.js knows it by its look) */
  KIND.solid21 = { mat: 'iron', w: 1, h: 1, x: 1 }; TOUGH.solid21 = 1;
  X.shape.solid21 = (body, f, w, h, s) => { body.createFixture(new pl.Chain(s.pts21.map(([x, y]) => V(x, y)), true), { ...f, friction: s.grip21 === undefined ? 0.7 : s.grip21, restitution: 0.1 }); return 1; };
  TOOLS.push((b, c) => Object.assign(b, {
    solid21(look, P, o = {}) { const xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; c.items.push({ k: 'solid21', x: cx, y: cy, w: x1 - x0, h: y1 - y0, a: 0, seed: seed(c), fixed: true, look21: look, pts21: P.map(([x, y]) => [x - cx, y - cy]), grip21: o.grip, t21: o.t, aim: 0 }); return b; }
  }));

  /* ---------------- gift boxes with a boxing glove in each ----------------
     A pile of parcels that nobody can knock down. Every one has a glove on a spring in it, and the arrow on the wrapping says which way it comes out (some have two). A bunny opens the first one she runs into, and one more after every tap.
     The glove reaches into the next square. A parcel there is set off in its turn. Somebody standing there is knocked out, and carries the punch on with his face: the parcel behind him goes off as well, or the next man goes flying. So whoever stands between two parcels is part of the fuse, and a fuse with a man missing stops there.
     A parcel goes off once. Whoever stands on the pile is strapped to it and wears a helmet: nothing else gets him off. */
  const GLOVE = { L: [-1, 0], R: [1, 0], U: [0, 1], D: [0, -1] }, POP = 0.17, NEXT = 0.26;
  KIND.gift21 = { mat: 'card', w: 1.16, h: 1.16, x: 1 }; TOUGH.gift21 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x0: the left edge. size: how big a square is. cols: one string for each column, from the floor up, parcels separated by spaces: R, U, LD ... men: [kind, column], standing on top of that column (or on the floor where there is none). aim: the parcels the automated player goes for, 'column,row' */
    gifts21(o) {
      const C = o.size || 1.2, cx = i => o.x0 + (i + 0.5) * C; o.cols.forEach((col, i) => col.split(' ').filter(Boolean).forEach((d, r) => c.items.push({ k: 'gift21', x: cx(i), y: (r + 0.5) * C, w: C - 0.04, h: C - 0.04, a: 0, seed: seed(c), fixed: true, gift21: { c: i, r, d }, aim: (o.aim || []).includes(i + ',' + r) ? 3 : 0 })));
      for (const [k, i, q] of o.men) { const r = o.cols[i].split(' ').filter(Boolean).length; b.bot(k, cx(i), r * C, q); c.bots[c.bots.length - 1].gift21 = { c: i, r }; }
      put21(c, 'gifts', { x0: o.x0, C }); return b;
    }
  }));
  SETS.push(s => {
    const B = s.items.filter(o => o.spec.gift21); if (!B.length) return null; const { x0, C } = got21(s, 'gifts'), key = (c, r) => c + ',' + r, at0 = new Map(B.map(o => [key(o.spec.gift21.c, o.spec.gift21.r), o]));
    const G = s.gifts21 = { B, q: [], x0, C }, M = s.bots.filter(b => b.spec.gift21), cell = p => [Math.floor((p.x - x0) / C), Math.floor(p.y / C + 0.08)];
    for (const b of M) { b.safe21 = 1; b.strap21 = s.world.createJoint(new pl.WeldJoint({}, s.floor, b.body, at(b))); }
    const open = (o, t, by) => { if (o.open21) return; o.open21 = t; count(s, 'opened21'); say(s, 'gift21', { x: o.x, y: o.y, id: o.id, d: o.spec.gift21.d, by: by ? 1 : 0 }); G.q.push({ o, t: t + POP }); };
    const punch = (o, dx, dy, t) => {
      /* the square the glove reaches, and on from there for as long as there is somebody in the way to carry it */
      let c = o.spec.gift21.c + dx, r = o.spec.gift21.r + dy, hit = 0;
      for (let far = 0; far < 6; far++) {
        const men = M.filter(b => up(b) && !b.hit19T && cell(at(b))[0] === c && cell(at(b))[1] === r);
        for (const b of s.bunnies) { if (!flying(b) || far) continue; const q = cell(at(b)); if (q[0] !== c || q[1] !== r) continue; b.body.setLinearVelocity(V(dx * 13, dy * 12 + (dx ? 5 : 0))); b.did21 = 0; b.restT = 0; hit = 1; say(s, 'relay21', { x: at(b).x, y: at(b).y }); }
        if (!men.length) break; hit = 1;
        for (const b of men) { b.hit19T = t; s.world.destroyJoint(b.strap21); b.strap21 = null; ko(s, b, 'punched', 'pow21', { dx, dy, far }); b.body.setAwake(true); b.body.setLinearVelocity(V(dx * 8.5, dy * 9 + (dx ? 4.5 : 0))); b.body.setAngularVelocity(-dx * 7 + (dy ? 5 : 0)); count(s, 'punched21'); }
        c += dx; r += dy;
      }
      const n = at0.get(key(c, r)); if (n && !n.open21) { G.q.push({ open: n, t: t + (hit ? 0.2 : NEXT - POP) }); hit = 1; }
      if (!hit) say(s, 'whiff21', { x: o.x + dx * C, y: o.y + dy * C });
    };
    return t => {
      for (const b of s.bunnies.slice()) {
        if (!flying(b)) continue; if (tapped(b, 'G')) { b.did21 = 0; if (b.k === 'zip') { const p = at(b); let n = 0; for (const o of B) if (!o.open21 && hypot(o.x - p.x, o.y - p.y) < C * 1.2) { open(o, t + n * 0.05, b); n++; } b.did21 = 1; continue; } }
        if (b.did21 || speed(b) < 1.2 && !b.used) continue; for (const o of B) if (!o.open21 && touches(s, b, o)) { open(o, t, b); b.did21 = 1; break; }
      }
      for (let i = G.q.length - 1; i >= 0; i--) { const e = G.q[i]; if (t < e.t) continue; G.q.splice(i, 1); if (e.open) { open(e.open, t); continue; } for (const ch of e.o.spec.gift21.d) punch(e.o, GLOVE[ch][0], GLOVE[ch][1], t); }
    };
  });
  WAITS.push(s => !!(s.gifts21 && s.gifts21.q.length));

  /* ---------------- a typewriter ----------------
     The hammer never moves: the page does. A hit on the keys and the hammer comes up at the printing point, and the carriage goes one place to the left with everybody on it. The space bar moves it on without a blow. The lever at the end of the carriage sends it all the way back.
     Whoever stands on the line at the printing point when the hammer comes up is typed. Something made of iron there bends the hammer, and that is the end of the typing. A bunny works one of these on her way through, and another one after a tap. Robots on the line hold on to the paper: only the hammer gets them off.
     Whoever rides on top of the carriage is thrown off when it comes back from far enough (`far` places or more). */
  const STEP21 = 0.16, BACK21 = 0.5, HAMMER = 0.1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: the printing point. y: where the line is. cell: how wide a place is. line: what stands on it from the printing point to the right, 'mini', 'sweeper', 'iron' or ''. at: the place that is under the hammer to begin with. keys, bar: where those are, [x, y, w, h]. lever: how far left of the first place it sits, and how high above the line.
       riders: [kind, place] on top of the carriage, and far: how far it has to come back to throw them. left: how far the carriage sticks out to the left of the first place */
    typer21(o) {
      const T = { x: o.x, y: o.y, cell: o.cell || 1, n: o.line.length, at: o.at || 0, far: o.far || 3, left: o.left || 4.2, lever: o.lever || [0.45, 0.75], top: o.top || 2.75, keys: o.keys, bar: o.bar }; put21(c, 'typer', T);
      b.knob21('keys', o.keys[0], o.keys[1], { w: o.keys[2], h: o.keys[3], a: o.keys[4] || 0, aim: 3 }); b.knob21('bar', o.bar[0], o.bar[1], { w: o.bar[2], h: o.bar[3], aim: 2 });
      const x0 = i => T.x + (i - T.at) * T.cell; b.knob21('lever', x0(0) - T.left + T.lever[0], T.y + T.lever[1], { r: 0.5, aim: o.at ? 3 : 1 });
      b.knob21('carriage', x0(0) - T.left + (T.left + T.n * T.cell + 0.9) / 2, T.y - 0.26, { w: T.left + T.n * T.cell + 0.9, h: 0.5, aim: 0 });
      o.line.forEach((k, i) => { if (!k) return; if (k === 'iron') { b.knob21('weight', x0(i), T.y + 0.36, { w: 0.7, h: 0.72, aim: 1, n: i }); return; } b.bot(k, x0(i), T.y); c.bots[c.bots.length - 1].typer21 = { i }; });
      for (const [k, i] of o.riders || []) { b.bot(k, x0(i), T.y + T.top); c.bots[c.bots.length - 1].typer21 = { i, top: 1 }; }
      return b;
    }
  }));
  SETS.push(s => {
    const T0 = got21(s, 'typer'); if (!T0) return null; const K = s.knobs21, T = s.typer21 = { ...T0, pos: T0.at, was: T0.at, moveT: -9, jam: 0, typed: '', page: {}, q: [], lever: K.find(o => o.spec.is21 === 'lever'), W: K.filter(o => o.spec.is21 === 'weight'), men: s.bots.filter(b => b.spec.typer21) };
    for (const b of T.men) { b.safe21 = 1; b.cell21 = b.spec.typer21.i; b.top21 = b.spec.typer21.top; b.dx21 = 0; b.y21 = at(b).y; b.body.setType('kinematic'); } for (const o of T.W) { o.cell21 = o.spec.n21; o.y21 = o.y; o.body.setType('kinematic'); } T.lever.body.setType('kinematic'); T.lx = T.lever.x - (T.x - T.at * T.cell); T.car = K.find(o => o.spec.is21 === 'carriage'); T.car.body.setType('kinematic'); T.cx = T.car.x - (T.x - T.at * T.cell);
    /* how far along the carriage is just now: it takes a moment to get from one place to the next */
    T.now = t => { const d = T.pos - T.was, all = d < 0 ? BACK21 : STEP21, q = clamp((t - T.moveT) / all, 0, 1); return T.was + d * (d < 0 ? q * q : q); };
    const x0 = (i, t) => T.x + (i - T.now(t)) * T.cell, move = (to, t) => { T.was = T.now(t); T.pos = to; T.moveT = t; };
    const strike = t => {
      const i = T.pos, letter = 'OHPOOS'[T.typed.length % 6]; count(s, 'struck21'); say(s, 'hammer21', { x: T.x, y: T.y + 0.4, letter });
      const w = T.W.find(o => !o.off21 && o.cell21 === i); if (w) { T.jam = t; s.stat.jam21 = 1; T.page[i] = '#'; say(s, 'jam21', { x: T.x, y: T.y + 0.8 }); return; }
      let n = 0; for (const b of T.men) if (up(b) && !b.top21 && b.cell21 === i) { n++; b.body.setType('dynamic'); b.off21 = 1; ko(s, b, 'typed', 'typed21', { letter }); b.body.setLinearVelocity(V(-1.5 - (b.id % 3), 10.5)); b.body.setAngularVelocity(7); }
      T.typed += letter; T.page[i] = letter; if (!n) say(s, 'blank21', { x: T.x, y: T.y + 0.5, letter });
    };
    const act = (what, t) => {
      if (what === 'lever') { const far = T.pos; if (!far) { say(s, 'ding21', { x: T.lever.x, y: T.lever.y, none: 1 }); return; } move(0, t); T.backT = t; T.backFar = far; count(s, 'returned21'); say(s, 'return21', { x: T.lever.x, y: T.lever.y, far }); return; }
      if (T.pos >= T.n) { say(s, 'margin21', { x: T.x, y: T.y + 1 }); return; }                                     // the end of the line: the keys lock
      if (what === 'keys') { if (T.jam) { say(s, 'dead21', { x: T.x, y: T.y + 0.8 }); return; } T.hamT = t; strike(t); } else say(s, 'space21', { x: T.bar[0], y: T.bar[1] });
      move(T.pos + 1, t + (what === 'keys' ? HAMMER : 0)); if (T.pos === T.n) say(s, 'ding21', { x: T.x + 2, y: T.y + 1.6 });
    };
    HIT.carriage = () => false;
    HIT.keys = (s, o, b, t) => { if (b.one21) return false; b.one21 = 1; T.q.push(['keys', t, b.slam ? 1 : 0]); say(s, 'key21', { x: at(b).x, y: o.y + o.h / 2 }); };
    HIT.bar = (s, o, b, t) => { if (b.one21) return false; b.one21 = 1; T.q.push(['bar', t]); };
    HIT.lever = (s, o, b, t) => { if (b.one21) return false; b.one21 = 1; T.q.push(['lever', t]); };
    HIT.weight = (s, o, b, t) => { if (speed(b) < 2.5 && hypot(b.vx || 0, b.vy || 0) < 2.5) return false; o.off21 = t; o.fixed = false; o.body.setType('dynamic'); o.body.setLinearVelocity(V((b.vx || 3) * 0.5 + 1, 5)); o.body.setAngularVelocity(-6); for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setSensor(true); count(s, 'cleared21'); say(s, 'clear21', { x: o.x, y: o.y }); };
    return t => {
      for (const b of s.bunnies) if (tapped(b, 'T')) { b.one21 = 0; b.knob21 = null; }
      /* one thing at a time: the carriage has to have arrived before the next key does anything */
      if (T.q.length && t - T.moveT > (T.pos < T.was ? BACK21 : STEP21) + 0.05 && t >= T.q[0][1]) { const [what] = T.q.shift(); act(what, t); }
      const p = T.now(t), moving = p !== T.pos;
      for (const b of T.men) { if (!up(b) || b.off21) continue; const x = T.x + (b.cell21 - p) * T.cell, q = at(b); b.body.setLinearVelocity(V((x - q.x) / STEP, (b.y21 - q.y) / STEP)); b.body.setAngularVelocity(-b.body.getAngle() / STEP * 0.5); }
      for (const o of T.W) { if (o.off21) { if (t - o.off21 > 2.5 && !o.dead) s.kill(o, null, true); continue; } const x = T.x + (o.cell21 - p) * T.cell, q = at(o); o.body.setLinearVelocity(V((x - q.x) / STEP, 0)); o.x = q.x; }
      { const x = T.x - p * T.cell + T.cx, q = at(T.car); T.car.body.setLinearVelocity(V((x - q.x) / STEP, 0)); T.car.x = q.x; }
      { const x = T.x - p * T.cell + T.lx, q = at(T.lever); T.lever.body.setLinearVelocity(V((x - q.x) / STEP, 0)); T.lever.x = q.x; }
      /* back with a bang: whoever was riding on top goes over the end */
      if (T.backT && !moving && t - T.backT < BACK21 + 0.1 && !T.banged) { T.banged = t; say(s, 'bang21', { x: T.x - T.left + 1, y: T.y + 0.6, far: T.backFar }); if (T.backFar >= T.far) for (const b of T.men) if (up(b) && b.top21 && !b.off21) { b.off21 = 1; b.body.setType('dynamic'); ko(s, b, 'thrown', 'thrown21'); b.body.setLinearVelocity(V(7.5, 6.5)); b.body.setAngularVelocity(-8); } }
      if (T.banged && t - T.banged > 0.3) { T.banged = 0; T.backT = 0; }
    };
  });
  WAITS.push(s => { const T = s.typer21; return !!T && (T.q.length > 0 || s.t - T.moveT < 0.8); });

  /* ---------------- a banana full of hot air, on ropes ----------------
     It wants to go up, and the ropes will not let it: it floats as high as they allow, which is straight above the stake when there is one rope left. Cut a rope (any bunny who goes through one at speed does) and it drifts to wherever the others let it go. With none left it is off into the leaves, and so is everybody in the basket.
     Nothing gets at the basket: it is wicker, and the banana is overhead. But the banana is a balloon. A thorn lets the air out, and then they come down the fast way. A porch is a place to get off: if the basket comes to rest beside one, they step out and shut the door. */
  KIND.blimp21 = { mat: 'rubber', w: 4.6, h: 3.2, x: 1 }; TOUGH.blimp21 = 1;
  const BLIMP = { lift: 6.0, bag: [2.25, 0.78], up: 2.0, deep: 0.4, wide: 2.0 };          // the bag: half as long and half as high; up: how far its middle is above the floor of the basket
  X.shape.blimp21 = (body, f) => {
    const n = 14, P = []; for (let i = 0; i < n; i++) { const a = i / n * PI * 2; P.push(V(cos(a) * BLIMP.bag[0], BLIMP.up + sin(a) * BLIMP.bag[1] - cos(a) * cos(a) * 0.22)); }
    for (const q of [P.slice(0, 8), [P[0], ...P.slice(7)]]) body.createFixture(new pl.Polygon(q), { ...f, density: 0.05, restitution: 0.55, friction: 0.3 });
    const w = BLIMP.wide / 2, d = BLIMP.deep; body.createFixture(new pl.Box(w, 0.07, V(0, -0.07)), { ...f, density: 1.1 }); for (const e of [-1, 1]) body.createFixture(new pl.Box(0.07, d / 2, V(e * w, d / 2 - 0.1)), { ...f, density: 0.6 }); return 6;
  };
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: the middle of the floor of the basket. ropes: [[x, y, length], ...], from a stake to the basket. thorns: [[x, y], ...]. porch: [[x, y, side], ...]: the end of the boards nearest the banana, how high, and which way they run from there (1: to the right). men: kinds, side by side in the basket. top: as high as it goes with no rope left */
    blimp21(x, y, o) {
      c.items.push({ k: 'blimp21', x, y, w: KIND.blimp21.w, h: KIND.blimp21.h, a: 0, seed: seed(c), blimp21: { ropes: o.ropes, thorns: o.thorns || [], porch: o.porch || [], top: o.top || 9.2 }, aim: 0 });
      const n = o.men.length; o.men.forEach((k, i) => { b.bot(k, x + (i - (n - 1) / 2) * (BLIMP.wide - 0.5) / Math.max(1, n - 1) * (n > 1 ? 1 : 0), y + 0.02); c.bots[c.bots.length - 1].blimp21 = 1; });
      for (const [rx, ry, L] of o.ropes) { const k = 0.45; b.knob21('rope', rx + (x - rx) * k, ry + (y - ry) * k, { r: 0.2, ghost: 1, aim: 2 }); }
      for (const [tx, ty] of o.thorns || []) b.knob21('thorn', tx, ty, { r: 0.3, ghost: 1, aim: 0 });
      return b;
    }
  }));
  HIT.rope = () => false; HIT.thorn = () => false;
  SETS.push(s => {
    const o = s.items.find(q => q.spec.blimp21); if (!o) return null; const Q = o.spec.blimp21, B = s.blimp21 = { o, ropes: Q.ropes.map(([x, y, L], i) => ({ x, y, L, i, cut: 0 })), thorns: Q.thorns, porch: Q.porch, men: s.bots.filter(b => b.spec.blimp21), popped: 0, off: 0, away: 0, restT: 0 }, body = o.body, m = body.getMass();
    body.setGravityScale(0); body.setLinearDamping(2.6); body.setAngularDamping(4); body.setSleepingAllowed(false); let load = 0;
    for (const b of B.men) { b.safe21 = 1; b.strap21 = s.world.createJoint(new pl.WeldJoint({}, body, b.body, at(b))); load += b.body.getMass(); b.body.setGravityScale(0); }
    for (const R of B.ropes) R.j = s.world.createJoint(new pl.RopeJoint({ maxLength: R.L, localAnchorA: V(R.x, R.y), localAnchorB: V(0, -0.14), collideConnected: true }, s.floor, body));
    const marks = s.knobs21.filter(k => k.spec.is21 === 'rope'), hook = () => body.getWorldPoint(V(0, -0.14));
    const segd = (p, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, q = clamp(((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1), 0, 1); return hypot(p.x - a.x - q * dx, p.y - a.y - q * dy); };
    const pop = (t, x, y) => { B.popped = t; count(s, 'popped21'); say(s, 'pop21', { x, y }); body.setGravityScale(1); body.setLinearDamping(0.1); body.setAngularDamping(0.4); for (const R of B.ropes) if (!R.cut) { R.cut = t; s.world.destroyJoint(R.j); } for (const b of B.men) { if (b.strap21) { s.world.destroyJoint(b.strap21); b.strap21 = null; } b.body.setGravityScale(1); if (up(b)) { ko(s, b, 'dropped', 'fell21'); b.body.setLinearVelocity(V(((b.id * 7) % 5 - 2) * 0.8, 2.5)); b.body.setAngularVelocity(((b.id * 3) % 7 - 3) * 2); } } };
    return t => {
      if (B.popped) { if (t - B.popped > 0.12 && !o.flat21) { o.flat21 = 1; for (let f = body.getFixtureList(); f; f = f.getNext()) if (f.getDensity() < 0.1) f.setSensor(true); } return; }
      const h = hook(), c = body.getWorldPoint(V(0, BLIMP.up)), left = B.ropes.filter(R => !R.cut);
      /* ropes, and who goes through them */
      for (const b of s.bunnies) if (tapped(b, 'B')) b.cut21 = 0;
      for (const R of left) for (const b of s.bunnies) { if (!flying(b) || speed(b) < 2.2 || b.cut21 || R.cut) continue; if (segd(at(b), V(R.x, R.y), h) < b.r * 0.7 && hypot(at(b).x - h.x, at(b).y - h.y) > 0.9) { R.cut = t; b.cut21 = 1; s.world.destroyJoint(R.j); count(s, 'snipped21'); say(s, 'snip21', { x: at(b).x, y: at(b).y, i: R.i, left: left.length - 1 }); body.setAwake(true); } }
      marks.forEach((k, i) => { const R = B.ropes[i]; if (R.cut) { k.off21 = 1; k.spec.aim = 0; return; } k.x = R.x + (h.x - R.x) * 0.45; k.y = R.y + (h.y - R.y) * 0.45; k.body.setTransform(V(k.x, k.y), 0); });
      /* up, and upright. With no rope left, up as far as the leaves and no further */
      const free = !B.ropes.some(R => !R.cut), top = Q.top, lift = free ? clamp((top - h.y) * 3 - body.getLinearVelocity().y * 2.4, -5, BLIMP.lift) : BLIMP.lift; body.applyForce(V(0, (m + load) * (lift + (free ? 0 : 0))), c, true); body.applyTorque(-body.getAngle() * 26 * body.getInertia() - 0 * body.getAngularVelocity(), true);
      if (free && !B.away) { B.away = t; s.stat.away21 = 1; say(s, 'away21', { x: h.x, y: h.y + 2 }); }
      /* thorns */
      for (const [x, y] of B.thorns) { const lp = body.getLocalPoint(V(x, y)), ex = lp.x / (BLIMP.bag[0] + 0.12), ey = (lp.y - BLIMP.up) / (BLIMP.bag[1] + 0.12); if (ex * ex + ey * ey < 1) { pop(t, x, y); return; } }
      /* a porch: when she has come to rest beside one */
      const v = body.getLinearVelocity(); B.restT = hypot(v.x, v.y) < 0.35 && s.shots ? B.restT + STEP : 0;
      if (!B.off && B.restT > 0.7) for (const [x, y, d = 1] of B.porch) if (hypot(h.x - x, h.y - y) < 1.9) { B.off = t; s.stat.porch21 = 1; say(s, 'porch21', { x: x + d * 1.5, y: y + 0.6 }); for (const b of B.men) if (up(b)) { s.world.destroyJoint(b.strap21); b.strap21 = null; b.body.setGravityScale(1); b.body.setTransform(V(x + d * (0.45 + B.men.indexOf(b) * 0.85), y + b.h / 2 + 0.03), 0); b.body.setLinearVelocity(V(0, 0)); b.body.setType('static'); b.home21 = 1; } }
    };
  });
  WAITS.push(s => { const B = s.blimp21; if (!B) return false; if (B.popped) return s.t - B.popped < 2.5; if (B.off || B.away && s.t - B.away > 3) return false; const v = B.o.body.getLinearVelocity(); return hypot(v.x, v.y) > 0.3; });

  /* ---------------- a hot spring that blows when it is tickled ----------------
     A pool in a crater with a hole at the bottom. Whoever lies in it is asleep in his rubber ring and stays where he is until something touches him. Then he drifts, and whatever is loose in the pool ends up over the hole. A bunny who gets there tickles it (and so does one who lands on whatever is stuck in it), and a moment later it blows, once for each bunny.
     What is light goes up with it, and on the Moon that is the last anybody sees of it. What is heavy (a boulder, somebody very fat) sits on the hole like a cork: the blow goes nowhere. But a blow that went nowhere is not lost. After `burst` of them the next one takes the cork with it, and everybody else in the pool, awake or not.
     Whoever is in this level cannot be hurt by a bunny: it only wakes him, or gives him a push. */
  const SPR = { wait: 1.25, blow: 1.0, column: 1.0, drift: 5.5, rim: 0 };            // rim: a bunny who comes to rest this near the pool slides in
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: the hole. pool: [left, right, surface]. burst: how many blows that went nowhere it takes (0: it never bursts). corks: the kinds of robot too fat to go up. in: [kind, x, sound], asleep in the water. A sound sleeper (the third one is 1) is not woken by anything a bunny does: only a burst gets him */
    spring21(x, y, o) {
      put21(c, 'spring', { x, y, pool: o.pool, burst: o.burst || 0, corks: o.corks || ['max'] }); b.knob21('vent', x, y + 0.1, { w: 1.1, h: 0.3, ghost: 1, aim: o.aim === undefined ? 2 : o.aim });
      for (const [k, bx, deep] of o.in || []) { b.bot(k, bx, o.pool[2] - 0.22); c.bots[c.bots.length - 1].doze21 = deep ? 2 : 1; } return b;
    }
  }));
  HIT.vent = () => false;
  SETS.push(s => {
    const Q = got21(s, 'spring'); if (!Q) return null; const G = s.spring21 = { ...Q, due: 0, blowT: 0, held: 0, n: 0, last: null, burstT: 0, more: 0 }, [x0, x1, top] = Q.pool, fat = o => o.type === 'item' ? (o.k === 'boulder' || o.k === 'rock' || o.spec.heavy > 2) : o.type === 'bot' && Q.corks.includes(o.k);
    for (const o of s.items) if (fat(o)) { o.hp = o.max = 1e6; }
    for (const b of s.bots) { b.safe21 = 1; if (b.spec.doze21) { b.doze21 = b.spec.doze21; b.body.setType('static'); } }
    const over = (o, w) => { const p = at(o); return abs(p.x - G.x) < (w || SPR.column) && p.y > G.y - 0.3 && p.y < G.y + 3.2; }, inPool = p => p.x > x0 && p.x < x1 && p.y < top + 0.35;
    const rouse = (b, t, big) => { if (!b.doze21) return; if (b.doze21 === 2 && !big) { if (t - (b.snoreT || -9) > 1.2) { b.snoreT = t; say(s, 'snore21', { x: at(b).x, y: at(b).y + 0.5, id: b.id }); } return; } b.doze21 = 0; b.body.setType('dynamic'); b.body.setAwake(true); count(s, 'roused21'); say(s, 'rouse21', { x: at(b).x, y: at(b).y, id: b.id }); };
    const blast = (t, big) => {
      const cork = !big && [...s.items, ...s.bots].find(o => loose(o) && fat(o) && over(o, 0.85) && !o.out);
      G.n++; if (cork) { G.held++; s.stat.corked21 = (s.stat.corked21 || 0) + 1; G.last = 'cork'; G.corkT = t; cork.body.setAwake(true); cork.body.applyLinearImpulse(V(0, cork.body.getMass() * 2.2), at(cork), true); say(s, 'cork21', { x: G.x, y: G.y + 0.8, held: G.held, burst: G.burst }); return; }
      G.last = big ? 'burst' : 'blow'; G.blowT = t; G.big = big ? 1 : 0; if (!big && !s.bots.some(b => up(b) && !b.doze21 && loose(b) && over(b))) s.stat.wasted21 = (s.stat.wasted21 || 0) + 1; if (big) { G.held = 0; G.burstT = t; for (const b of s.bots) if (inPool(at(b))) rouse(b, t, 1); } say(s, big ? 'burst21' : 'blow21', { x: G.x, y: G.y });
    };
    return t => {
      /* a touch wakes a sleeper */
      for (const b of s.bots) if (b.doze21 && up(b)) for (const q of s.bunnies) if (flying(q) && s.reach(b, at(q).x, at(q).y).d < q.r + 0.12) { rouse(b, t); break; }
      /* whatever is loose in the pool: the light things float, and everything drifts to the hole */
      for (const l of [s.items, s.bots, s.bunnies]) for (const o of l) { if (o.type !== 'bunny' && !loose(o) || o.type === 'bunny' && !flying(o) || o.doze21 || o.out) continue; const p = at(o); if (!inPool(p) && !(o.type === 'bunny' && p.x > x0 - SPR.rim && p.x < x1 && p.y < top + 1.5)) continue; const m = o.body.getMass(), v = o.body.getLinearVelocity(); o.body.setAwake(true);
        if (!fat(o) && p.y < top - 0.1) o.body.applyForceToCenter(V(0, m * (s.g + min(9, 14 * (top - 0.1 - p.y))) - v.y * 3.2 * m), true);
        const d = G.x - p.x; o.body.applyForceToCenter(V((abs(d) > 0.1 ? Math.sign(d) * SPR.drift * min(1, abs(d) / 0.6) : 0) * m - v.x * 1.6 * m, 0), true); }
      /* a bunny over the hole: once each */
      { const plug = s.items.find(o => loose(o) && fat(o) && over(o, 0.85) && !o.out); for (const b of s.bunnies) { if (!flying(b) || b.tick21) continue; const p = at(b); if (abs(p.x - G.x) < 0.8 && inPool(p) && p.y < top + 0.1 || plug && hypot(p.x - at(plug).x, p.y - at(plug).y) < plug.w / 2 + b.r + 0.2) { b.tick21 = 1; G.due = G.due && G.due > t ? G.due : t + SPR.wait; G.more++; count(s, 'tickled21'); say(s, 'tickle21', { x: G.x, y: top }); } } }
      if (G.due && t >= G.due && !(G.blowT && t - G.blowT < SPR.blow + 0.2)) { G.more--; G.due = G.more > 0 ? t + SPR.blow + 0.7 : 0; blast(t, G.burst && G.held >= G.burst); }
      /* up she goes */
      if (G.blowT && t - G.blowT < SPR.blow) {
        for (const l of [s.bots, s.items, s.bunnies]) for (const o of l) { if (o.type !== 'bunny' && !loose(o) || o.type === 'bunny' && !flying(o)) continue; const p = at(o); if (G.big ? !inPool(p) && !o.up21 : (abs(p.x - G.x) > SPR.column || p.y < G.y - 0.3 || p.y > G.y + 3.2 && !o.up21)) continue; if (!G.big && (fat(o) || o.doze21)) continue;
          o.body.setAwake(true); const v = o.body.getLinearVelocity(), want = G.big ? 12.5 : 11.5; if (v.y < want) o.body.setLinearVelocity(V(v.x * 0.96 + (p.x - G.x) * 0.3, min(want, v.y + 80 * STEP))); o.up21 = t;
          if (o.type === 'bot' && up(o)) { ko(s, o, 'launched', 'launch21'); o.body.setAngularVelocity(((o.id * 5) % 7 - 3) * 1.5); count(s, 'launched21'); } }
      }
    };
  });
  WAITS.push(s => { const G = s.spring21; return !!G && (G.due > 0 || G.blowT > 0 && s.t - G.blowT < 2.5 || s.bots.some(b => up(b) && !b.doze21 && b.safe21 && abs(at(b).x - G.x) > 0.5 && at(b).x > G.pool[0] && at(b).x < G.pool[1] && at(b).y < G.pool[2] + 0.35 && hypot(b.body.getLinearVelocity().x, b.body.getLinearVelocity().y) > 0.2)); });

  /* ---------------- a boat lying upside down on a bubble of air ----------------
     A hull, keel up, on the floor of the dock, shackled to a ring. Whoever is under it stays dry when the tide comes in, for as long as the air is in there.
     Let go of it under water and it comes up like a cork, and goes a good deal higher than it will float: whoever stands on the gangway overhead gets the keel from below. Let go of it dry and nothing happens, and when the tide comes in afterwards it rides up with the water and never touches anybody.
     The shackle is rusty: it takes somebody heavy (`heavy`, which Fluffer is not), and once the tide is in nobody else gets down there anyway. The bung is on top now, and it takes a proper knock (`yank`) while it is dry: under water the water holds it in. Pull it and the air is gone: whoever is under there is as wet as anybody, and the hull is so much iron. Those on the gangway wear harnesses: nothing but the keel gets them off. */
  KIND.bell21 = { mat: 'iron', w: 4.4, h: 1.75, x: 1 }; TOUGH.bell21 = 1;
  const BELL = { rides: 1.2, spring: 20, drag: 1.2, ram: 2.6, sink: 2.4, heavy: 1.8, yank: 3.5 };            // rides: how much of it is under water when it floats
  X.shape.bell21 = (body, f, w, h) => { const y0 = -h / 2, y1 = h / 2, a = w / 2, c = w * 0.36, t = 0.2; for (const e of [-1, 1]) body.createFixture(new pl.Polygon([V(e * a, y0), V(e * (a - t * 1.3), y0), V(e * (c - t * 1.3), y1 - t), V(e * c, y1)]), f); body.createFixture(new pl.Box(c, t / 2, V(0, y1 - t / 2)), f); return 3; };
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: the middle. under: who is under it. deck: [left, right, height of its underside], and on: who stands on it, [kind, x]. floats: it has been let go already */
    bell21(x, o) {
      const h = KIND.bell21.h, w = KIND.bell21.w; c.items.push({ k: 'bell21', x, y: h / 2, w, h, a: 0, seed: seed(c), fixed: true, bell21: { deck: o.deck, floats: o.floats ? 1 : 0, leak: o.leak || 0, open: o.cork ? 1 : 0 }, aim: 0 });
      const n = o.under.length; o.under.forEach((k, i) => { b.bot(k, x + (i - (n - 1) / 2) * 1.35, 0); c.bots[c.bots.length - 1].bell21 = 'under'; });
      if (o.cork) b.knob21('cork', o.cork[0], o.cork[1], { r: 0.3, aim: 3 });
      if (!o.floats) b.knob21('shackle', x + (o.shackle === undefined ? -w * 0.3 : o.shackle), h + 0.26, { w: 1.4, h: 0.52, aim: 3 }); b.knob21('bung', x + (o.bung === undefined ? -w * 0.08 : o.bung), h + 0.2, { r: 0.27, aim: o.cork ? 0 : 2 });
      for (const [k, bx] of o.on || []) { b.bot(k, bx, o.deck[3] || o.deck[2] + 0.3); c.bots[c.bots.length - 1].bell21 = 'deck'; }
      return b;
    }
  }));
  SETS.push(s => {
    const o = s.items.find(q => q.spec.bell21); if (!o) return null; const Q = o.spec.bell21, h = o.h, K = s.knobs21 || [], B = s.bell21 = { o, y: 0, v: 0, air: Q.open ? 0 : 1, hole: Q.open, cork: K.find(k => k.spec.is21 === 'cork'), free: Q.floats, deck: Q.deck, ramT: 0, bungT: 0, freeT: 0, under: s.bots.filter(b => b.spec.bell21 === 'under'), on: s.bots.filter(b => b.spec.bell21 === 'deck'), shackle: K.find(k => k.spec.is21 === 'shackle'), bung: K.find(k => k.spec.is21 === 'bung') };
    o.body.setType('kinematic'); for (const k of [B.shackle, B.bung]) if (k) { k.body.setType('kinematic'); k.dy21 = k.y; k.dx21 = k.x - o.x; } if (B.hole) B.bung.off21 = 1; for (const b of B.on) { b.safe21 = 1; b.body.setType('static'); }
    HIT.shackle = (s, k, b, t) => { if (B.free) return false; if (b.body.getMass() < BELL.heavy) { if (!b.clink21) { b.clink21 = 1; say(s, 'clink21', { x: k.x, y: k.y }); } return false; } B.free = 1; B.freeT = t; k.off21 = 1; k.spec.aim = 0; count(s, 'unshackled21'); say(s, 'shackle21', { x: k.x, y: k.y, wet: s.sea.y > B.y + h ? 1 : 0 }); };
    /* the cork: a knock and it is back where it belongs. It only keeps in what air is still under there */
    HIT.cork = (s, k, b, t) => { if (!B.hole) return false; B.hole = 0; B.corkT = t; k.off21 = 1; k.spec.aim = 0; B.bung.off21 = 0; const dry = s.sea.y < 0.8; B.air = dry ? 1 : 0; count(s, 'plugged21'); say(s, 'plug21', { x: B.bung.x, y: B.bung.y, dry: dry ? 1 : 0, from: [k.x, k.y] }); };
    HIT.bung = (s, k, b, t) => { if (B.bungT || B.hole || s.sea.y > B.y + h - 0.1 || speed(b) < BELL.yank && hypot(b.vx || 0, b.vy || 0) < BELL.yank) return false; B.bungT = t; k.off21 = 1; k.spec.aim = 0; count(s, 'bunged21'); say(s, 'bung21', { x: k.x, y: k.y, wet: s.sea.y > B.y + h ? 1 : 0 }); };
    /* where it would float: so much of it under water, and never through the floor */
    const rest = () => B.air > 0.5 ? max(0, s.sea.y - BELL.rides) : 0;
    if (Q.floats) { B.y = rest(); o.body.setTransform(V(o.x, h / 2 + B.y), 0); }
    return t => {
      if (B.bungT && B.air > 0) B.air = max(0, B.air - STEP / 1.1);
      if (Q.leak && s.sea.y > h && B.air > 0 && !B.free) B.air = max(0, B.air - STEP / Q.leak);
      /* up like a cork, or down like a stone */
      if (B.free) {
        const to = rest(), a = B.air > 0.5 ? BELL.spring * (to - B.y) - BELL.drag * B.v - (B.y > to ? 3 : 0) : -9; B.v = clamp(B.v + a * STEP, -BELL.sink, 9); let y = B.y + B.v * STEP;
        if (y <= 0) { y = 0; if (B.v < -1) say(s, 'thunk21', { x: o.x, y: 0.2 }); B.v = 0; }
        const roof = B.deck[2] - h; if (y >= roof && B.v > 0) { if (B.v > BELL.ram && !B.ramT) { B.ramT = t; count(s, 'rammed21'); say(s, 'ram21', { x: o.x, y: B.deck[2], v: B.v }); for (const b of B.on) if (up(b)) { b.body.setType('dynamic'); ko(s, b, 'rammed', 'keel21'); b.body.setLinearVelocity(V(((b.id * 7) % 5 - 2) * 1.2, 7 + B.v * 0.5)); b.body.setAngularVelocity(((b.id * 3) % 5 - 2) * 3); } } else if (!B.ramT && !B.softT) { B.softT = t; say(s, 'soft21', { x: o.x, y: B.deck[2] }); } y = roof; B.v = -B.v * 0.25; }
        o.body.setLinearVelocity(V(0, (y - B.y) / STEP)); B.y = y; wake(s);
      } else o.body.setLinearVelocity(V(0, 0));
      o.y = h / 2 + B.y; for (const k of [B.shackle, B.bung]) if (k) { k.y = k.dy21 + B.y; k.body.setTransform(V(o.x + k.dx21, k.y), 0); }
      /* dry under there, while it is down and the air is in */
      const dry = B.y < 0.3 && B.air > 0.3; B.dry = dry; for (const b of B.under) { if (!up(b)) continue; const p = at(b); if (dry && abs(p.x - o.x) < o.w * 0.4 && p.y < h) { b.dunkT = 0; b.uw = 0; b.safe21 = 1; } else b.safe21 = 0; }
    };
  });
  WAITS.push(s => { const B = s.bell21; return !!B && (abs(B.v) > 0.15 || B.bungT > 0 && B.air > 0 || B.ramT > 0 && s.t - B.ramT < 1.5); });

  /* ---------------- a shop where whoever breaks it has bought it ----------------
     Glass and china with a price on it. Whoever breaks a piece pays for it, and it is the last one to have touched it who did: a bunny who flies into it, a robot who is shoved into it, a robot it lands on.
     A robot cannot pay: he is thrown out. That is the only thing that gets a robot out of this shop, for nothing else in here hurts anybody. A bunny pays with the last one in the line behind her, once, however much she broke with that throw.
     What stands together is one lot (`near`), and a lot is sold once: whoever breaks the first piece has bought all of it, and after that anybody may break the rest. So a lot a bunny has bought is no use against a robot any more.
     `coupons`: the shop gives away that many today, to the first robots who need one. A coupon pays for one lot, and that lot is gone all the same. */
  const GOODS = { glass: 1, china: 1 }, SHOP = { heavy: 2.2, owes: 4, near: 1.15, prices: [19.99, 49.95, 129, 8.99, 899, 64.5] };
  TOOLS.push((b, c) => Object.assign(b, {
    /* after everything has been put in: the robots here are customers. coupons: how many free breakages the shop gives away, first come, first served. near: how close two pieces have to be to belong to one lot. prices: what the lots cost, in the order they were put in (for the look of it) */
    shop21(o = {}) { put21(c, 'shop', { ...o }); return b; }
  }));
  SETS.push(s => {
    const Q = got21(s, 'shop'); if (!Q) return null; const S = s.shop21 = { sold: [], paid: new Set(), took: 0, coupons: Q.coupons || 0, free: Q.coupons || 0, lots: [] };
    for (const b of s.bots) { b.safe21 = 1; for (let f = b.body.getFixtureList(); f; f = f.getNext()) f.setDensity(f.getDensity() * SHOP.heavy); b.body.resetMassData(); }
    /* what stands together is sold together: a lot. The first piece of it that breaks sells all of it, and the rest is no longer anybody's business */
    const G = s.items.filter(o => GOODS[o.mat] && !o.fixed), near = Q.near || SHOP.near, P = Q.prices || SHOP.prices;
    for (const o of G) { o.goods21 = 1; if (o.lot21 !== undefined) continue; const lot = { id: S.lots.length, sold: null, items: [] }, todo = [o]; o.lot21 = lot.id; while (todo.length) { const a = todo.pop(); lot.items.push(a); for (const q of G) if (q.lot21 === undefined && hypot(a.x - q.x, a.y - q.y) < near) { q.lot21 = lot.id; todo.push(q); } }
      lot.x = lot.items.reduce((n, q) => n + q.x, 0) / lot.items.length; lot.y = Math.max(...lot.items.map(q => q.y + q.h / 2)); lot.price = P[lot.id % P.length]; S.lots.push(lot); }
    /* china goes to pieces before it has properly been touched (gears.js), so ask at the moment two things meet */
    s.world.on('pre-solve', c => { const a = c.getFixtureA().getBody().getUserData(), b = c.getFixtureB().getBody().getUserData(); if (!a || !b || !s.shots) return; if (a.goods21 && b.type && !b.fixed && b.type !== 'ground') owner(s, a, b); if (b.goods21 && a.type && !a.fixed && a.type !== 'ground') owner(s, b, a); });
    return t => {
      for (const e of S.sold.splice(0)) {
        const lot = S.lots[e.o.lot21], by = e.by, who = by && t - by.t < SHOP.owes ? by : null, at0 = { x: e.x, y: e.y, lot: lot.id, price: lot.price };
        if (lot.sold || !who || who.bot && !up(who.bot)) { say(s, 'smash21', { ...at0, more: lot.sold ? 1 : 0 }); continue; }                     // paid for already, or nobody did it: then it is still for sale
        lot.sold = { t, bot: who.bot ? who.bot.id : 0, shot: who.shot || 0 }; count(s, 'sold21');
        if (who.bot) { const b = who.bot;
          if (S.free > 0) { S.free--; count(s, 'coupons21'); say(s, 'coupon21', { ...at0, bx: at(b).x, by: at(b).y, id: b.id, k: b.k, left: S.free }); continue; }
          ko(s, b, 'billed', 'billed21', { price: lot.price, lot: lot.id }); b.body.setAwake(true); const v = b.body.getLinearVelocity(); b.body.setLinearVelocity(V(v.x * 0.5, max(v.y, 5.5))); b.body.setAngularVelocity(6); count(s, 'billed21'); continue; }
        /* a bunny: the last one in the line goes to the till, once for each throw */
        const id = who.shot; if (S.paid.has(id)) { say(s, 'fined21', { ...at0, k: null, more: 1, n: s.queue.length }); continue; } S.paid.add(id); s.stat.fined21 = (s.stat.fined21 || 0) + 1;
        const k = s.queue.length ? s.queue.pop() : null; if (k) S.took++; say(s, 'fined21', { ...at0, k, n: s.queue.length });
      }
    };
  });
  /* who touched it last: what a bunny or a robot knocks is theirs, and so is whatever that then falls on */
  const owner = (s, o, by) => { if (!by || !o.goods21) return; const t = s.t; if (by.type === 'bunny') o.by21 = { shot: by.shot21 || (by.shot21 = s.shots), t }; else if (by.type === 'bot') o.by21 = { bot: by, t }; else if (by.type === 'item' && by.by21 && by.goods21 && (!o.by21 || by.by21.t > o.by21.t)) o.by21 = { ...by.by21 }; };

  /* a star of its own */
  Object.assign(Sim.GOALS, { tight21: { ok: s => !s.stat.wasted21, say: () => 'Win without letting one rip for nothing' } });

  /* ---------------- how all of it hangs together ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => { for (const f of TOOLS) f(b, c); });
  const set0 = X.set, air0 = X.air, busy0 = X.busy, knock0 = X.knock, hurt0 = X.hurt, gone0 = X.gone;
  X.set = s => { const own = set0(s); s.run21 = SETS.map(f => f(s)).filter(Boolean); return own || s.run21.length > 0; };
  X.air = (s, t, all) => { air0(s, t, all); if (s.held || !s.shots || !s.run21.length) return; for (const f of s.run21) f(t); };
  X.knock = (s, o, by, J) => { if (s.shop21) { owner(s, o, by); if (by && by.type === 'item') owner(s, by, o); } if (o.safe21) return true; if (TOUGH[o.k]) { if (by && by.type === 'bunny') o.stir = 1; return true; } return knock0(s, o, by, J); };
  X.hurt = (s, o, d) => { return TOUGH[o.k] || o.safe21 && !s.hit21 ? true : hurt0(s, o, d); };
  X.gone = (s, o, p) => { if (gone0) gone0(s, o, p); if (s.shop21 && o.goods21) s.shop21.sold.push({ o, by: o.by21, x: p.x, y: p.y }); };
  X.busy = s => busy0(s) || WAITS.some(f => f(s));
  return Sim;
});
