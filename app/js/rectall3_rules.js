/* Dust-Up: Total Rectall, levels 11 to 20 of every place: the rules. Four more robots, two more pills and five more machines. No drawing in here, so the same file runs in the game and in the test scripts.
   It hangs itself onto rectall_rules.js the way that file hangs itself onto sim.js, and changes nothing in either. A level that uses none of this never comes near it. What it remembers while a level is being played is in s.tr (as for the first forty levels), and every event it sends starts with "tr-".

   STILL THE ONE IDEA: everybody here falls for Quickie's double, each in a way of his own. The new ones:
     matron   Head Nurse. She rolls over to a double, and the first robot she meets on the way gets a shot of whatever is next on her tray
     sarge    Sergeant Discharge. He shoots at it. It goes right through, and on, until something stops it. And every shot kicks him back a step
     flasher  he opens his coat at it. Whoever is in front of him goes stiff, and whoever is stiff goes to pieces at a touch. His coat is armor, so he can only be had while it is open
     thighs   Thunder Thighs. She jumps it, and comes down right where it was, with everything she's got
   PILLS: pink (whoever swallows it grows ears, and everybody falls for HIM) and green (whoever swallows it goes up like a balloon, until he lets go).
   MACHINES: the two-way mirror (a double in front of it makes another one behind it), steel plates (the Sergeant's shots bounce off them), gas bottles (knock the valve off and they take off), the planet's rods (up and down, by the plunger with their letter) and the organ that was donated to the clinic. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./rectall_rules.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, SWITCH, STEP, MAT, KIND, BOT, BUNNY } = Sim, { sees, spots, T: OLD } = Sim.RECTALL, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, PI, sign, sqrt, atan2 } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  /* how long things last and how fast they go, in the game's own seconds and units (the page shows them at two thirds of the speed) */
  const T = {
    EARS: 6,           // how long the pink pill lasts
    GAS: 5,            // and the green one
    BURP: 3.4,         // a bunny does not hold it in that long
    RISE: 2.7,         // how fast somebody goes up on it
    DRIFT: 0.5,        // whoever was on the move goes on moving: how much of it he loses every second
    ROLL: 4.4,         // how fast Head Nurse goes on her rounds
    JAB: 0.42,         // how long she takes over a shot
    AIM: 0.55,         // how long the Sergeant thinks about it. It has never been longer
    SLUG: 25,          // how fast it leaves
    KICK: 5.6,         // how fast he goes the other way, for a fifth of a second: a bit more than a step
    COAT: 0.9,         // how long the coat stays open once the double is gone. As long as somebody is looking, it stays open
    FLASH: 11,         // how far one can see it from
    WIDE: 0.42,        // how wide it opens: the slope of the edge of what he shows
    STIFF: 5,        // how long they stay stiff
    CROUCH: 0.42,      // Thunder Thighs, getting ready
    OVER: 1.5,         // how far above the double she goes
    JET: 13.5,         // how fast a gas bottle flies
    BURN: 1.7,         // and for how long, if nothing stops it
    ROD: 3.6           // how fast the rods go up and down
  };

  /* ---------------- who is new, and what ---------------- */
  Object.assign(BOT, {
    matron:  { w: 1.0, h: 1.36, hp: 2.6, min: 0.8, density: 0.95, score: 3500 },
    sarge:   { w: 1.5, h: 1.06, hp: 2.3, min: 0.8, density: 1.5, score: 4000 },
    flasher: { w: 0.96, h: 1.44, hp: 2.0, min: 0.6, density: 0.95, score: 4000 },
    thighs:  { w: 1.66, h: 1.3, hp: 9, min: 1.2, density: 1.9, score: 6000 }
  });
  Object.assign(KIND, {
    bottle9: { mat: 'iron', w: 1.6, h: 0.56, x: 1 },                           // contents under pressure
    organ9:  { mat: 'iron', w: 2.2, h: 1.9, x: 1 },                              // they had asked for a donor
    rod9:    { mat: 'iron', w: 1.4, h: 4, still: true, moves: 1, x: 1 },         // older than the shaft, and it still gets up
    slab9:   { mat: 'cast', w: 3, h: 0.4, still: true, x: 1 }                    // a drop ceiling. It holds a plow, but not an organ, and not Thunder Thighs
  });
  const hull = (body, f, L, o) => body.createFixture(new pl.Polygon(L.map(([x, y]) => V(x, y))), { ...f, ...o });
  X.shape.matron = (body, f, w, h) => { const x = w / 2 - 0.008, y = h / 2 - 0.008; hull(body, f, [[-x + 0.06, -y], [x - 0.06, -y], [x, -y + 0.12], [x * 0.86, y * 0.1], [x * 0.5, y], [-x * 0.5, y], [-x * 0.86, y * 0.1], [-x, -y + 0.12]], { friction: 0.6, density: f.density }); low(body, y * 0.45); return w * h; };
  X.shape.sarge = (body, f, w, h) => { const x = w / 2 - 0.008, y = h / 2 - 0.008; hull(body, f, [[-x + 0.1, -y], [x - 0.1, -y], [x, -y + 0.14], [x * 0.9, y * 0.2], [x * 0.5, y], [-x * 0.5, y], [-x * 0.9, y * 0.2], [-x, -y + 0.14]], { friction: 0.7 }); low(body, y * 0.4); return w * h; };
  X.shape.flasher = (body, f, w, h) => { const x = w / 2 - 0.008, y = h / 2 - 0.008; hull(body, f, [[-x + 0.04, -y], [x - 0.04, -y], [x, -y + 0.1], [x * 0.7, y * 0.5], [x * 0.4, y], [-x * 0.4, y], [-x * 0.7, y * 0.5], [-x, -y + 0.1]], { friction: 0.7 }); low(body, y * 0.5); return w * h; };
  X.shape.thighs = (body, f, w, h) => { const x = w / 2 - 0.008, y = h / 2 - 0.008; hull(body, f, [[-x + 0.12, -y], [x - 0.12, -y], [x, -y + 0.2], [x * 0.9, y * 0.2], [x * 0.5, y], [-x * 0.5, y], [-x * 0.9, y * 0.2], [-x, -y + 0.2]], { friction: 0.8, restitution: 0.02 }); return w * h; };
  /* heavy underneath, so that nobody falls over for no reason */
  function low(body, d) { const m = { mass: 0, center: V(0, 0), I: 0 }; body.getMassData(m); body.setMassData({ mass: m.mass, center: V(0, -d), I: m.I }); }
  X.shape.bottle9 = (body, f, w, h) => { const x = w / 2 - 0.008, y = h / 2 - 0.008; hull(body, f, [[-x, -y * 0.5], [-x + 0.14, -y], [x - 0.34, -y], [x, -y * 0.35], [x, y * 0.35], [x - 0.34, y], [-x + 0.14, y], [-x, y * 0.5]], { friction: 0.75, density: 1.5 }); return w * h; };

  /* ---------------- building tools ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => {
    const { items, bots } = c, last = () => items[items.length - 1], prop = (style, x, y, w, h, o = {}) => { items.push({ k: 'prop', x, y, w, h, a: 0, seed: c.next(), fixed: true, style, ...o }); return items.length - 1; };
    Object.assign(b, {
      /* Head Nurse, and what is on her tray, in the order in which she hands it out: 'red', 'blue', 'pink', 'green' */
      matron9(x, y, tray, o = {}) { b.guy('matron', x, y, o); Object.assign(bots[bots.length - 1], { tray: tray.split(' ') }); return b; },
      /* the lid just made (slider) has a second letter: either plunger moves it */
      also9(by) { last().by9 = by; return b; },
      /* the Sergeant. heavy9: he is dug in, and no shot moves him */
      sarge9(x, y, o = {}) { b.guy('sarge', x, y, o); Object.assign(bots[bots.length - 1], { heavy9: o.dug }); return b; },
      flasher9(x, y, o = {}) { b.guy('flasher', x, y, o); return b; },
      thighs9(x, y, o = {}) { b.guy('thighs', x, y, o); return b; },
      /* a mirror from one spot to another. It shines on the side that is on the left when you walk along it, and is a window from behind */
      mirror9(x0, y0, x1, y1, o = {}) { return prop('twoway9', (x0 + x1) / 2, (y0 + y1) / 2, hypot(x1 - x0, y1 - y0), o.h || 0.22, { a: atan2(y1 - y0, x1 - x0), ...o }); },
      /* a steel plate, turned by a (in degrees: 0 lies flat). by and to: the plunger with that letter turns it over to the other angle, and back */
      plate9(x, y, a, w = 1.6, o = {}) { return prop('plate9', x, y, w, o.h || 0.24, { a: a * PI / 180, by: o.by, to9: o.to === undefined ? undefined : o.to * PI / 180 }); },
      /* a gas bottle lying on something. a: which way it will fly, in degrees, 0 to the right */
      bottle9(x, y, a = 0, o = {}) { const w = o.w || KIND.bottle9.w, h = o.h || KIND.bottle9.h; b.lay('bottle9', x, y + h / 2, a * PI / 180, { w, h }); last().aim = o.aim === undefined ? 2 : o.aim; return items.length - 1; },
      /* one of the rods: it is w wide, and its top is at y. The plunger or the bell with its letter sends it up (up, how far) and down again. o.up9: it starts out raised */
      rod9(x, y, w, up, by, o = {}) { const h = o.h || y + 1.6; items.push({ k: 'rod9', x, y: y - h / 2 + (o.raised ? up : 0), w, h, a: 0, seed: c.next(), up, by, raised: o.raised ? 1 : 0, slope: o.slope }); return items.length - 1; }
    });
  });

  /* ---------------- small helpers ---------------- */
  const pos = o => o.body.getPosition(), vel = o => o.body.getLinearVelocity(), say = (s, e, o) => s.events.push({ e: 'tr-' + e, ...o }), who = f => f.getBody().getUserData();
  const out = (s, o, how) => { if (o.out || o.dead) return; s.blame(o, how, 99); if (o.coat > 0) s.strip(o); s.knockOut(o); };
  const loose = s => [...s.items.filter(o => !o.fixed && !o.still && !o.dead && !o.pin), ...s.bots.filter(o => !o.dead)];
  const wake = s => { for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still && !q.pin && q.body.isActive()) q.body.setAwake(true); };
  const gone = (s, o) => { if (o.dead) return; o.dead = true; const p = pos(o); o.x = p.x; o.y = p.y; s.world.destroyBody(o.body); s.items.splice(s.items.indexOf(o), 1); };
  const reshape = (o, shape, f) => { const L = []; for (let q = o.body.getFixtureList(); q; q = q.getNext()) L.push(q); for (const q of L) o.body.destroyFixture(q); o.body.createFixture(shape, f); };
  /* what he is standing on, or null */
  function ground(s, o, reach = 0.16) { let hit = null; for (const e of [-0.36, 0, 0.36]) { const p = o.body.getWorldPoint(V(e * o.w, -o.h / 2 + 0.1)); s.world.rayCast(p, V(p.x, p.y - 0.1 - reach), f => { const u = f.getBody().getUserData(); if (f.isSensor() || u === o || u.type === 'bunny') return -1; hit = u; return 0; }); if (hit) return hit; } return null; }
  /* is there a floor in front of him? */
  const floorAt = (s, o, dx) => { const p = pos(o), x = p.x + dx; let ok = false; s.world.rayCast(V(x, p.y), V(x, p.y - o.h / 2 - 0.4), f => { const u = who(f); if (f.isSensor() || u === o || u.type === 'bunny' || u.type === 'bot') return -1; ok = true; return 0; }); return ok; };

  /* While somebody has ears, floats, or is stiff, he has no eyes for anybody else: he is taken off the list of those who chase doubles, and put back afterward */
  const LISTS = ['plows', 'pats', 'wives', 'drills', 'matrons', 'sarges', 'flashers', 'thighs9'];
  function bench(s, o, why) { const R = s.tr; o.bench9 = o.bench9 || {}; o.bench9[why] = 1; if (o.off9) return; o.off9 = LISTS.filter(k => R[k] && R[k].includes(o)); for (const k of o.off9) R[k] = R[k].filter(q => q !== o); o.go = 0; o.prey = null; o.turnT = 0; o.turned = 0; o.stuck = 0; o.slide = null; o.fright = null; }
  function unbench(s, o, why) { const R = s.tr; if (!o.bench9 || !o.bench9[why]) return; delete o.bench9[why]; if (Object.keys(o.bench9).length || !o.off9) return; for (const k of o.off9) R[k].push(o); o.off9 = null; }

  /* ---------------- when a level starts ---------------- */
  const set3 = X.set, air3 = X.air, busy3 = X.busy, knock3 = X.knock, hurt3 = X.hurt, tick3 = X.tick, show3 = X.show, riders3 = X.riders;
  X.set = s => {
    const own = set3(s), R = s.tr, it = s.items; if (!R) return own; const by = k => it.filter(o => o.style === k), kind = k => it.filter(o => o.k === k), bot = k => s.bots.filter(o => o.k === k);
    Object.assign(R, { matrons: bot('matron'), sarges: bot('sarge'), flashers: bot('flasher'), thighs9: bot('thighs'), mirrors: by('twoway9'), plates: by('plate9'), bottles: kind('bottle9'), rods: kind('rod9'), slugs: [], floaty: [], stiffs: [], live: [] });
    const mine = R.matrons.length + R.sarges.length + R.flashers.length + R.thighs9.length + R.mirrors.length + R.plates.length + R.bottles.length + R.rods.length + kind('organ9').length + kind('slab9').length || R.pills.some(o => o.spec.hue === 'pink' || o.spec.hue === 'green'); R.new9 = !!mine; if (!mine) return own;
    for (const o of [...R.matrons, ...R.sarges, ...R.flashers, ...R.thighs9]) { o.face = o.spec.face || -1; o.seen9 = new Set(); }
    for (const o of R.matrons) o.next9 = 0;
    for (const o of R.thighs9) o.body.setFixedRotation(true);
    for (const o of R.rods) { o.body.setType('kinematic'); o.y1 = o.y - (o.spec.raised ? o.spec.up : 0); o.want9 = o.spec.raised ? 1 : 0; o.at9 = o.want9; }
    if (R.thighs9.length) R.heavy9 = it.filter(o => !o.fixed && !o.still && o.body.getMass() > 1.4);
    R.on = true; s.world.on('pre-solve', c => meet(s, c)); return true;
  };
  /* whoever is stiff is made of china: whatever hits him goes on as if he had not been there */
  function meet(s, c) {
    const a = who(c.getFixtureA()), b = who(c.getFixtureB()); if (!a || !b) return;
    for (const [q, o] of [[a, b], [b, a]]) {
      if (q.shat9) { c.setEnabled(false); return; }
      if (q.style === 'twoway9' && !q.broke9 && !o.fixed && o.body) { const v = vel(o), sp = hypot(v.x, v.y); if (o.hard || o.k === 'plowboy' && !o.out && sp > 4 || o.type !== 'bunny' && sp > 4 && o.body.getMass() > 2.6) { c.setEnabled(false); const p = pos(o); (s.tr.glass9 = s.tr.glass9 || []).push([q, p.x, p.y]); return; } }      // safety glass: bunnies bounce off it. A plow does not
      if (q.stiff9 && q.type === 'bot' && !q.out && o.type !== 'ground' && !o.fixed && !o.stiff9) { const v = vel(o); if (hypot(v.x, v.y) > 1.1) { c.setEnabled(false); q.shat9 = 1; (s.tr.china = s.tr.china || []).push(q); return; } }
    }
  }

  /* ---------------- pills: pink and green. The blue ones and the red ones are taken care of where they always were ---------------- */
  function take(s, t) {
    const R = s.tr, L = R.dose; if (!L.length) return; const rest = [];
    for (const q of L) { const hue = q.spec.hue, o = q.taken; if (hue !== 'pink' && hue !== 'green') { rest.push(q); continue; } if (q.dead || !o || o.dead) continue; if (o.type === 'bot' && o.dosed) { q.taken = null; continue; } gone(s, q); give(s, o, hue, t, 0); }
    R.dose = rest;
  }
  /* o swallows it. dir: which way he was pushed, for whoever gets the runs */
  function give(s, o, hue, t, dir) {
    const p = pos(o), bunny = o.type === 'bunny', R = s.tr; if (!bunny) o.dosed = 1; s.stat.pills = (s.stat.pills || 0) + 1; say(s, 'pill', { hue, x: p.x, y: p.y, id: o.id, bunny });
    if (hue === 'pink') { const g = { x: p.x, y: p.y, t, end: t + T.EARS, id: ++R.count, dir: 1, by: -1, live: o }; R.ghosts.push(g); R.live.push(g); o.ears9 = g; if (!bunny) bench(s, o, 'ears'); return; }
    if (hue === 'green') {
      if (bunny) { const v = vel(o); o.trick = 'gas9'; o.gas9 = t; o.body.setGravityScale(0); o.body.setLinearDamping(0); o.body.setLinearVelocity(V(v.x * 0.5, clamp(v.y * 0.3, -1, 2.5))); }
      else { o.gas9 = t; R.floaty.push(o); bench(s, o, 'gas'); o.body.setGravityScale(0); o.body.setAwake(true); slip(o, 0.02); }
      return;
    }
    if (bunny) return;
    if (hue === 'red') { o.runT = t; o.runDir = dir || o.spec.runs || 1; o.body.setAwake(true); return; }
    if (hue === 'blue' && !o.big) { o.big = 1.55; o.hp *= 4; o.max *= 4; o.bigT = t; const w = o.w * o.big / 2, h = o.h * o.big / 2; reshape(o, new pl.Polygon([V(-w * 0.9, -h), V(w * 0.9, -h), V(w, -h * 0.4), V(w * 0.8, h), V(-w * 0.8, h), V(-w, -h * 0.4)]), { density: 2, friction: 0.6, restitution: 0.05 }); o.body.setTransform(V(p.x, p.y + (o.big - 1) * o.h / 2 + 0.02), 0); o.body.setAwake(true); if (o.spec.tube) o.burstT = t + 0.55; }
  }
  /* whoever has ears is a double that walks about */
  function ears(s, t) { const R = s.tr; if (!R.live.length) return; for (const g of R.live) { const o = g.live; if (o.dead || o.out) { g.end = min(g.end, t - STEP); continue; } const p = pos(o), v = vel(o); g.x = p.x; g.y = p.y; if (abs(v.x) > 0.4) g.dir = v.x < 0 ? -1 : 1; } for (const g of R.live) if (t > g.end && g.live.ears9 === g) { g.live.ears9 = null; if (g.live.type === 'bot' && !g.live.dead) unbench(s, g.live, 'ears'); } R.live = R.live.filter(g => t <= g.end); }
  /* up they go, like balloons, and then they let go */
  const slip = (o, k) => { for (let f = o.body.getFixtureList(); f; f = f.getNext()) { if (f.slip9 === undefined) f.slip9 = f.getFriction(); f.setFriction(k === undefined ? f.slip9 : k); } };
  function float(s, t) {
    const R = s.tr; for (const o of R.floaty) {
      if (o.dead) { o.gas9 = 0; continue; } const q = t - o.gas9; if (o.out || q > T.GAS) { o.gas9 = 0; slip(o); if (!o.home || o.out) o.body.setGravityScale(1); o.body.setAwake(true); unbench(s, o, 'gas'); if (!o.out) { const p = pos(o); say(s, 'relief', { id: o.id, x: p.x, y: p.y }); } continue; }
      if (o.stiff9) continue; const v = vel(o), m = o.body.getMass(), a = o.body.getAngle(), w = o.body.getAngularVelocity(); o.jet = t; o.body.setAwake(true); o.body.setLinearVelocity(V(v.x * (1 - T.DRIFT * STEP), v.y + clamp(T.RISE - v.y, -40 * STEP, 14 * STEP))); o.body.applyTorque(-(a * 10 + w * 4) * o.body.getInertia(), true); if (o.home) o.home = [pos(o).x, pos(o).y];
    }
    R.floaty = R.floaty.filter(o => o.gas9);
  }
  X.tick = (s, b, t) => { if (b.trick !== 'gas9') return tick3(s, b, t); if (b.powT > b.gas9 || t - b.gas9 > T.BURP) { b.trick = null; b.body.setGravityScale(1); const p = pos(b); say(s, 'relief', { id: b.id, x: p.x, y: p.y, bunny: 1 }); return; } const v = vel(b), k = s.level.v || 1; b.restT = 0; b.body.setLinearVelocity(V(v.x * (1 - 0.22 * STEP), v.y + clamp(T.RISE * k - v.y, -60 * STEP, 12 * STEP))); };

  /* ---------------- Head Nurse ---------------- */
  /* the first one standing in her way, close enough for the needle */
  function patient(s, o, dir) { const p = pos(o); let best = null, bd = 9; for (const q of s.bots) { if (q === o || q.out || q.dead || q.k === 'matron' || q.home) continue; const c = pos(q), w = (q.w * (q.big || 1) + o.w) / 2, d = (c.x - p.x) * dir - w; if (d < -0.5 || d > 0.32 || abs(c.y - p.y) > (q.h * (q.big || 1) + o.h) / 2 - 0.05) continue; if (d < bd) { bd = d; best = q; } } return best; }
  function rounds(s, o, t) {
    const R = s.tr, p = pos(o), v = vel(o), B = o.body; if (o.out || o.dead) return;
    if (o.jab9) { const J = o.jab9, w = J.who; if (!J.done && t - J.t > T.JAB) { J.done = 1; const hue = o.spec.tray[o.next9]; if (w.out || w.dead || w.dosed || !hue) say(s, 'huh', { id: o.id, x: p.x, y: p.y }); else { o.next9++; give(s, w, hue, t, o.face); } } if (t - J.t > T.JAB + 0.45) { o.jab9 = null; if (o.prey) o.seen9.add(o.prey); o.prey = null; } B.setLinearVelocity(V(v.x * 0.8, v.y)); return; }
    if (o.prey && t >= o.prey.end) { o.prey = null; say(s, 'huh', { id: o.id, x: p.x, y: p.y }); }
    if (!o.prey) { let best = null, bd = 1e9; for (const g of R.ghosts) { if (g.live === o || o.seen9.has(g) || t - g.t < 0.12 || t > g.end - 0.2) continue; const d = hypot(g.x - p.x, g.y - p.y); if (d < bd && spots(s, o, g)) { bd = d; best = g; } } if (best) { o.prey = best; o.spotT = t; B.setAwake(true); say(s, 'spot', { id: o.id, x: p.x, y: p.y }); } }
    const on = ground(s, o); if (!on) return; const dx = o.prey ? o.prey.x - p.x : 0, want = abs(dx) > 0.25 ? sign(dx) : 0;
    if (o.prey && want && want !== o.face && !o.turnT) o.turnT = t; if (o.turnT) { if (t - o.turnT > 0.14 && !o.turned) { o.turned = 1; o.face = want || -o.face; } if (t - o.turnT > 0.34) { o.turnT = 0; o.turned = 0; } }
    const go = o.prey && want && want === o.face && !o.turnT && t - o.spotT > 0.25; if (!go) { if (abs(v.x) > 0.02 && B.isAwake()) B.setLinearVelocity(V(v.x * 0.82, v.y)); return; }
    const w = patient(s, o, o.face); if (w) { o.jab9 = { t, who: w }; w.body.setAwake(true); say(s, 'jab', { id: o.id, to: w.id, x: p.x + o.face * o.w * 0.6, y: p.y, hue: w.dosed ? '' : o.spec.tray[o.next9] || '' }); return; }
    if (!floorAt(s, o, o.face * (o.w / 2 + 0.12))) { B.setLinearVelocity(V(v.x * 0.7, v.y)); return; }                    // she minds the step
    B.setAwake(true); B.setLinearVelocity(V(v.x + clamp(o.face * T.ROLL - v.x, -24 * STEP, 24 * STEP), v.y));
  }

  /* ---------------- Sergeant Discharge ---------------- */
  /* His gun is bolted on, at the height where he feels it belongs, so he shoots straight ahead. All a double can do is make him face the other way, and pull the trigger */
  const PIVOT = -0.21, BARREL = 0.98;
  function guard(s, o, t) {
    const R = s.tr, p = pos(o), B = o.body; if (o.out || o.dead) return;
    if (o.kickT) { if (t - o.kickT < 0.2) { const v = vel(o), a = B.getAngle(), k = o.kickD * T.KICK * (s.level.v || 1); B.setAwake(true); B.setLinearVelocity(ground(s, o) ? V(k * cos(a), k * sin(a)) : V(k * cos(a), v.y)); } else o.kickT = 0; } else { const v = vel(o); if (abs(v.x) > 0.02) { if (ground(s, o)) B.setLinearVelocity(V(v.x * 0.86, v.y)); else if (t - (o.kickAt || -9) < 0.7 && abs(v.x) > 1.1) B.setLinearVelocity(V(1.1 * sign(v.x), v.y)); } }      /* he drops. He does not sail */
    const y = p.y + 0.3; if (o.prey && t >= o.prey.end) { o.seen9.add(o.prey); o.prey = null; if (!o.shot9) say(s, 'huh', { id: o.id, x: p.x, y: p.y }); }
    if (!o.prey && !o.kickT) { let best = null, bd = OLD.LOOK; for (const g of R.ghosts) { if (g.live === o || o.seen9.has(g) || t - g.t < 0.12 || t > g.end - 0.35 || abs(g.x - p.x) < 0.3) continue; const d = hypot(g.x - p.x, g.y - y); if (d < bd && (sees(s, p.x, y, g.x, g.y) || sees(s, p.x, y, g.x, g.y + 0.3))) { bd = d; best = g; } } if (best) { o.prey = best; o.spotT = t; o.shot9 = 0; B.setAwake(true); say(s, 'spot', { id: o.id, x: p.x, y: p.y }); } }
    if (!o.prey || o.shot9) return; const d = o.prey.x < p.x ? -1 : 1; if (d !== o.face && t - o.spotT > 0.18) { o.face = d; say(s, 'turn', { id: o.id }); }
    if (t - o.spotT < T.AIM || o.face !== d) return; if (!ground(s, o)) return; o.shot9 = 1; o.seen9.add(o.prey); o.prey = null; const a = B.getAngle(), ux = cos(a) * d, uy = sin(a) * d, m = B.getWorldPoint(V(d * BARREL, PIVOT)); shoot(s, m.x - ux * 0.3, m.y - uy * 0.3, ux, uy, o, t); say(s, 'shot', { id: o.id, x: m.x, y: m.y, a: atan2(uy, ux) });
    if (!o.spec.heavy9) { o.kickT = o.kickAt = t; o.kickD = -d; }
  }
  const shoot = (s, x, y, ux, uy, by, t) => { const q = { x, y, ux, uy, by, t, bones: 0, hits: new Set(), n: 0, trail: [[x, y, t]] }; if (by.bones > t) q.bones = by.bones; s.tr.slugs.push(q); s.stat.shots9 = (s.stat.shots9 || 0) + 1; return q; };
  /* a shot has no weight and no size: it is a line that gets longer. It goes through the small ones, comes back from steel, and stops at everything else */
  function fly(s, t) {
    const R = s.tr; for (const q of R.slugs) {
      if (q.end) continue; let left = T.SLUG * (s.level.v || 1) * STEP, turns = 0;
      while (left > 1e-5 && !q.end && turns++ < 5) {
        const x0 = q.x, y0 = q.y, x1 = x0 + q.ux * left, y1 = y0 + q.uy * left, L = []; s.world.rayCast(V(x0, y0), V(x1, y1), (f, p, n, k) => { L.push({ u: who(f), x: p.x, y: p.y, nx: n.x, ny: n.y, k, sensor: f.isSensor() }); return 1; }); L.sort((a, b) => a.k - b.k); let stop = null;
        for (const h of L) { const r = struck(s, q, h, t); if (r) { stop = [h, r]; break; } }
        for (const g of R.gates) if (max(x0, x1) > g.x - g.w / 2 && min(x0, x1) < g.x + g.w / 2 && max(y0, y1) > g.y - g.h / 2 && min(y0, y1) < g.y + g.h / 2) { if (!(q.bones > t)) say(s, 'bones', { id: 's' + R.slugs.indexOf(q), x: x0, y: y0, gate: g.id }); q.bones = t + OLD.BONE; }
        for (const o of R.pats) if (!o.out && !o.dead && o.beam) { const p = pos(o), e = p.y - o.h * 0.4 - y1; if (e > 0.1 && e < Sim.RECTALL.CONE && abs(x1 - p.x) < Sim.RECTALL.coneW(e)) q.bones = max(q.bones, t + 0.14); }
        const ex = stop ? stop[0].x : x1, ey = stop ? stop[0].y : y1; for (const r of s.ropes || []) if (!r.cut && r.j && !r.o.dead && cross(x0, y0, ex, ey, r.a[0], r.a[1], r.x, r.y)) snap(s, r, t);
        if (!stop) { q.x = x1; q.y = y1; break; }
        const [h, r] = stop; left *= 1 - h.k; if (r === 'stop') { q.x = h.x; q.y = h.y; q.end = t; q.trail.push([h.x, h.y, t]); break; }
        let nx = h.nx, ny = h.ny; if (r === 'flat') { nx = -sign(q.ux) || 1; ny = 0; } const d = q.ux * nx + q.uy * ny; q.ux -= 2 * d * nx; q.uy -= 2 * d * ny; q.x = h.x + nx * 0.03; q.y = h.y + ny * 0.03; q.hits.clear(); q.n++; q.trail.push([h.x, h.y, t]); s.stat.ping9 = max(s.stat.ping9 || 0, q.n); say(s, 'ping', { x: h.x, y: h.y, n: q.n }); if (q.n > 9) q.end = t;
      }
      if (t - q.t > 2.2 || q.x > s.right + 9 || q.x < -9 || q.y > s.level.top + 14 || q.y < -1) q.end = q.end || t;
    }
    if (R.slugs.length && R.slugs.every(q => q.end && t - q.end > 0.6)) R.slugs = [];
  }
  /* what a shot does to what it meets. Nothing: it goes on. 'stop', 'bounce', or 'flat' (straight back, whatever the shape of it) */
  function struck(s, q, h, t) {
    const u = h.u, R = s.tr; if (!u || u.type === 'bunny' || u.dead || q.hits.has(u)) return null;
    if (h.sensor) { if (SWITCH[u.style] && u.type === 'item') { q.hits.add(u); push(s, u, t); } return null; }
    if (u.type === 'ground') { say(s, 'spent', { x: h.x, y: h.y }); return 'stop'; }
    if (u.type === 'bot') {
      if (u.out || u === q.by && t - q.t < 0.12) return null; q.hits.add(u); u.body.setAwake(true);
      if (u.stiff9) { u.shat9 = 1; (R.china = R.china || []).push(u); return null; }
      if (u.k === 'plowboy' && q.ux * u.face < 0) { say(s, 'clang', { id: u.id, x: h.x, y: h.y }); return 'flat'; }                     // a plow is a plate
      if (u.k === 'wife') { say(s, 'buff', { id: u.id, x: h.x, y: h.y }); return 'flat'; }                                                  // and so is she
      if (u.k === 'clench' || u.k === 'thighs' || u.k === 'flasher' && !u.open9 || u.k === 'drilldo' && q.ux * u.face < 0) { say(s, 'clang', { id: u.id, x: h.x, y: h.y, glass: u.k === 'clench' }); return 'stop'; }
      const m = u.body.getMass(); u.body.applyLinearImpulse(V(q.ux * 4 * m, (q.uy * 4 + 1.5) * m), pos(u), true); s.stat.shot9 = (s.stat.shot9 || 0) + 1; if (u.cap < 900) { s.hurt(u, 9, true, 'shot'); return 'stop'; } out(s, u, 'shot'); return u.w * u.h > 1.2 ? 'stop' : null;
    }
    if (u.fixed) { if (u.style === 'bars' && q.bones > t) return null; if (u.style === 'plate9') return 'bounce'; if (u.style === 'nail') return null; if (u.style === 'twoway9') { smash(s, u, h.x, h.y); return null; } say(s, 'spent', { x: h.x, y: h.y }); return 'stop'; }
    q.hits.add(u); if (u.k === 'rod9' || u.k === 'cab') { say(s, 'spent', { x: h.x, y: h.y }); return 'stop'; }
    if (u.k === 'cast' || u.k === 'slab9' || u.k === 'domepane' || u.mat === 'glass' || u.mat === 'wood' || u.mat === 'card' || u.mat === 'seed' || u.k === 'head' && !u.lit) { if (u.k === 'head') { u.lit = t; return null; } s.struck = s.struck || t; s.kill(u, null); return null; }
    if (u.k === 'bottle9') { light(s, u, t); return null; } if (u.k === 'pill') return null;
    if (!u.still) { u.body.setAwake(true); u.stir = 1; u.body.applyLinearImpulse(V(q.ux * 7, q.uy * 7), V(h.x, h.y), true); } say(s, 'spent', { x: h.x, y: h.y }); return 'stop';
  }
  /* do two stretches cross? */
  const cross = (ax, ay, bx, by, cx, cy, dx, dy) => { const o = (px, py, qx, qy, rx, ry) => (qx - px) * (ry - py) - (qy - py) * (rx - px); return o(ax, ay, bx, by, cx, cy) * o(ax, ay, bx, by, dx, dy) < 0 && o(cx, cy, dx, dy, ax, ay) * o(cx, cy, dx, dy, bx, by) < 0; };
  const snap = (s, r, t) => { r.cut = t; r.at = [r.x, r.y]; s.world.destroyJoint(r.j); r.j = null; r.o.body.setAwake(true); s.stat.cut = (s.stat.cut || 0) + 1; s.events.push({ e: 'snap', x: (r.a[0] + r.x) / 2, y: (r.a[1] + r.y) / 2 }); };
  /* somebody or something that is not there to be asked has pressed a button */
  function push(s, u, t) {
    if (u.style !== 'plunger') { if (X.press[u.style]) X.press[u.style](s, u, t); return; }
    if (t - (u.pressT || -9) < 0.5) return; u.pressT = t; u.down = !u.down; s.stat.pressed = 1; s.events.push({ e: 'plunge', x: u.x, y: u.y, by: u.spec.by, id: u.id }); for (const q of s.sliders || []) if ((q.spec.by || '') === (u.spec.by || '')) q.want = !q.want; answer(s, u, t);
    for (const q of s.tr.pills) if (!q.dead && q.pin && !q.taken && q.spec.by && q.spec.by === u.spec.by) { q.pin = false; q.body.setType('dynamic'); for (let f = q.body.getFixtureList(); f; f = f.getNext()) f.setSensor(false); q.body.setAwake(true); say(s, 'nurse', { x: u.x, y: u.y, id: u.id }); }
  }

  /* ---------------- the Flasher ---------------- */
  function flash(s, o, t) {
    const R = s.tr, p = pos(o), B = o.body, v = vel(o); if (o.out || o.dead) { o.open9 = 0; return; } if (abs(v.x) > 0.02 && ground(s, o)) B.setLinearVelocity(V(v.x * 0.84, v.y));
    if (o.open9 && t > o.show9.end + T.COAT) { o.open9 = 0; o.shutT = t; say(s, 'coat', { id: o.id, x: p.x, y: p.y }); } if (o.open9) return; const x = p.x, y = p.y + o.h * 0.12;
    if (o.prey && t >= o.prey.end) { o.prey = null; say(s, 'huh', { id: o.id, x: p.x, y: p.y }); }
    if (!o.prey) { let best = null, bd = OLD.LOOK; for (const g of R.ghosts) { if (g.live === o || o.seen9.has(g) || t - g.t < 0.12 || t > g.end - 0.3) continue; const d = hypot(g.x - x, g.y - y); if (d < bd && (sees(s, x, y, g.x, g.y) || sees(s, x, y, g.x, g.y + 0.3))) { bd = d; best = g; } } if (best) { o.prey = best; o.spotT = t; B.setAwake(true); say(s, 'spot', { id: o.id, x: p.x, y: p.y }); } }
    if (!o.prey) return; const dx = o.prey.x - p.x; if (abs(dx) > 0.2 && sign(dx) !== o.face && t - o.spotT > 0.16) o.face = sign(dx); if (t - o.spotT < 0.45) return;
    const a = atan2(o.prey.y - y, o.prey.x - x); o.open9 = t; o.aim9 = a; o.show9 = o.prey; o.seen9.add(o.prey); o.prey = null; s.stat.flashed = (s.stat.flashed || 0) + 1; let n = 0;
    for (const q of loose(s)) { if (q === o || q.out || q.tagged9 || !q.body.isDynamic() && !q.stiff9) continue; const c = pos(q), ux = c.x - x, uy = c.y - y, d = ux * cos(a) + uy * sin(a), e = abs(-ux * sin(a) + uy * cos(a)); if (d < 0.2 || d > T.FLASH || e > 0.55 + d * T.WIDE || !sees(s, x, y, c.x, c.y)) continue; stiffen(s, q, t); n++; }
    say(s, 'flash', { id: o.id, x, y, a, n });
  }
  function stiffen(s, o, t) { if (o.stiff9) { o.stiff9 = t + T.STIFF; return; } const v = vel(o); o.held9 = [v.x, v.y, o.body.getAngularVelocity()]; o.stiff9 = t + T.STIFF; o.body.setType('static'); s.tr.stiffs.push(o); if (o.type === 'bot') bench(s, o, 'stiff'); }
  function thaw(s, t) {
    const R = s.tr; if (R.crack9) { for (const o of R.crack9) if (t >= o.crackT && !o.out && !o.dead && o.stiff9) { o.shat9 = 1; (R.china = R.china || []).push(o); } R.crack9 = R.crack9.filter(o => !o.shat9 && !o.out && !o.dead && o.stiff9); }
    if (R.china) { for (const o of R.china) if (!o.out && !o.dead) { for (const q of R.stiffs) if (q !== o && q.type === 'bot' && !q.out && !q.dead && !q.shat9 && !q.crackT) { const a = pos(o), b = pos(q); if (abs(a.x - b.x) - (o.w + q.w) / 2 < 0.45 && abs(a.y - b.y) - (o.h + q.h) / 2 < 0.2) { q.crackT = t + 0.09; (R.crack9 = R.crack9 || []).push(q); } }      /* and whoever is pressed up against him goes with him */
      const p = pos(o); s.stat.shattered = (s.stat.shattered || 0) + 1; out(s, o, 'stiff'); o.fade = 0.03; say(s, 'shatter', { id: o.id, k: o.k, x: p.x, y: p.y, w: o.w * (o.big || 1), h: o.h * (o.big || 1) }); } R.china = null; }
    if (!R.stiffs.length) return; for (const C of R.cabs) if (abs(C.v9 || 0) > 1) { const p = pos(C); for (const o of R.stiffs) if (o.type === 'bot' && !o.out && !o.dead) { const c = pos(o); if (abs(c.x - p.x) < (C.w + o.w) / 2 && abs(c.y - p.y) < (C.h + o.h) / 2) { o.shat9 = 1; (R.china = R.china || []).push(o); } } }
    for (const o of R.stiffs) if (o.dead) o.stiff9 = 0; else if (t > o.stiff9) { o.stiff9 = 0; o.body.setType('dynamic'); o.body.setAwake(true); o.body.setLinearVelocity(V(o.held9[0], o.held9[1])); o.body.setAngularVelocity(o.held9[2]); if (o.type === 'bot') unbench(s, o, 'stiff'); }
    R.stiffs = R.stiffs.filter(o => o.stiff9);
  }

  /* ---------------- Thunder Thighs ---------------- */
  /* is there plaster under her, with or without somebody she has just sat on in between? */
  function plaster(s, o) { let hit = null; for (const e of [-0.4, 0, 0.4]) { const p = o.body.getWorldPoint(V(e * o.w, -o.h / 2 + 0.1)); let first = null, bk = 2; s.world.rayCast(p, V(p.x, p.y - 1.5), (f, q, n, k) => { const u = who(f); if (f.isSensor() || u === o || u.type === 'bunny' || u.type === 'bot' && u.out) return -1; if (k < bk) { bk = k; first = u; } return k; }); if (first && (first.k === 'cast' || first.k === 'slab9') && !first.dead) hit = first; } return hit; }
  /* has she run into something that does not move? */
  const bumped = o => { const p = pos(o); for (let c = o.body.getContactList(); c; c = c.next) { if (!c.contact.isTouching()) continue; const u = c.other.getUserData(), w = c.contact.getWorldManifold(null); if (u && (u.type === 'ground' || u.fixed) && w && w.points[0] && w.points[0].y > p.y - o.h / 2 + 0.2) return true; } return false; };
  function leap(s, o, t) {
    const R = s.tr, p = pos(o), v = vel(o), B = o.body, g = s.g; if (o.out || o.dead) { o.go = 0; return; } const on = ground(s, o);
    if (o.jump9) {
      const J = o.jump9; if (J.up) { if ((J.x - p.x) * J.d <= 0.06 || t - J.t > J.long + 0.25) { J.up = 0; J.fallT = t; B.setLinearVelocity(V(0, min(v.y, -4 * sqrt(g / 13)))); say(s, 'drop9', { id: o.id, x: p.x, y: p.y }); } else { if (!J.bump && t - J.t > 0.05 && bumped(o)) J.bump = 1; B.setLinearVelocity(V(J.vx, J.bump ? v.y : J.vy - g * (t - J.t))); } }      /* a bunny in the way does not slow her down */
      else { B.setLinearVelocity(V(0, v.y)); o.go = v.y < -2 ? t : 0; const soft = v.y > -3 && t - J.fallT > 0.05 ? plaster(s, o) : null; if (soft && (on || v.y > -0.5)) { s.struck = s.struck || t; s.breaking.push(soft, 99, null); J.landT = 0; J.t = t; }      /* plaster does not hold her, however softly she sits down on it */
        else if (on && v.y > -0.6 && t - J.fallT > 0.05) { if (!J.landT) { J.landT = t; o.go = 0; say(s, 'stomp', { id: o.id, x: p.x, y: p.y - o.h / 2 }); } if (t - J.landT > 0.3) { o.jump9 = null; } } else J.landT = 0; }
      if (o.jump9 && t - J.t > 6) o.jump9 = null; return;
    }
    if (on && abs(v.x) > 0.02) B.setLinearVelocity(V(v.x * 0.8, v.y)); if (o.prey && t >= o.prey.end) { o.prey = null; say(s, 'huh', { id: o.id, x: p.x, y: p.y }); }
    const y = p.y + o.h * 0.25; if (!o.prey) { let best = null, bd = OLD.LOOK; for (const q of R.ghosts) { if (q.live === o || o.seen9.has(q) || t - q.t < 0.12 || t > q.end - 0.3) continue; const d = hypot(q.x - p.x, q.y - y); if (d < bd && (sees(s, p.x, y, q.x, q.y) || sees(s, p.x, y, q.x, q.y + 0.3))) { bd = d; best = q; } } if (best) { o.prey = best; o.spotT = t; B.setAwake(true); say(s, 'spot', { id: o.id, x: p.x, y: p.y }); } }
    if (!o.prey || !on) return; const q = o.prey, dx = q.x - p.x; if (abs(dx) > 0.2) o.face = sign(dx); if (t - o.spotT < T.CROUCH + min(0.6, abs(dx) * 0.06)) return;                    /* the farther it is, the longer she thinks about it: two of them never get there at once */
    const top = max(p.y, q.y) + T.OVER, vy = sqrt(2 * g * (top - p.y)), long = vy / g + sqrt(2 * (top - q.y) / g); o.seen9.add(q); o.prey = null; o.jump9 = { up: 1, x: q.x, d: sign(dx) || 1, vx: dx / long, vy, long, t }; B.setLinearVelocity(V(dx / long, vy)); s.stat.leaps = (s.stat.leaps || 0) + 1; say(s, 'leap', { id: o.id, x: p.x, y: p.y - o.h / 2 });
  }

  /* The Governor. One reflection is as good as a double to him, and he never goes for the same one twice, so in front of a mirror he is done after the first. And when he finally lets go, it goes back down the pipe he got it from: whoever is sitting on another vent of that pipe comes out like a cork */
  { const gov3 = X.governor; X.governor = (s, o, t) => { const R = s.tr; if (!R.new9) return gov3(s, o, t); const G = R.ghosts, had = o.had, was = o.out; if (had && !o.prey) R.ghosts = G.filter(q => q === had || q.t !== had.t || q.by !== had.by); const L = R.ghosts; gov3(s, o, t); if (R.ghosts === L) R.ghosts = G; if (o.out && !was && o.vent) for (const q of R.thighs9) if (!q.out && !q.dead && q.plugs && q.plugs.plug && q.plugs.spec.net === o.vent.spec.net && abs(pos(q).x - q.plugs.x) < q.plugs.w / 2 + 0.3 && abs(pos(q).y - q.plugs.y) < 1.4) { const p = pos(q); out(s, q, 'corked'); q.body.setLinearVelocity(V(0.4, 17)); q.body.setAngularVelocity(2.4); s.stat.corked = 1; say(s, 'cork', { id: q.id, x: p.x, y: p.y }); } }; }

  /* ---------------- the two-way mirror ---------------- */
  /* where a double would be seen in it: [x, y], or null */
  function image(s, M, x, y) {
    const c = cos(M.a), n = sin(M.a), dx = x - M.x, dy = y - M.y, u = dx * c + dy * n, d = -dx * n + dy * c; if (d < 0.12 || d > 9.5 || abs(u) > M.w / 2 + 0.1) return null; const fx = M.x + c * u - n * 0.16, fy = M.y + n * u + c * 0.16; if (!sees(s, x, y, fx, fy)) return null; return [x + 2 * d * n, y - 2 * d * c];
  }
  /* every double that shows up somewhere, mirrors of mirrors included: [x, y, the mirror, how often she has been turned around] */
  function images(s, x, y) { const L = [[x, y, null, 0, 0]]; for (let i = 0; i < L.length && L.length < 9; i++) { const [a, b, from, flips, ups] = L[i]; for (const M of s.tr.mirrors) { if (M.broke9 || M === from) continue; const q = image(s, M, a, b), up = abs(cos(M.a)) > 0.7; if (q && !L.some(p => hypot(p[0] - q[0], p[1] - q[1]) < 0.3)) L.push([q[0], q[1], M, flips + (up ? 0 : 1), ups + (up ? 1 : 0), a, b]); } } return L.slice(1); }
  { const ghost3 = X.power.ghost; X.power.ghost = (s, b, ev, p, v, u, low) => { const vx = v.x; ghost3(s, b, ev, p, v, u, low); const R = s.tr; if (!R.new9) return;
    if (b.rubT && s.t - b.rubT < 1) { const F = R.fupas.find(q => q.id === b.rubF), d = F && F.spec.dir; if (d && abs(vx) < 6) { const k = s.level.v || 1; b.body.setLinearVelocity(V(d * 7 * k, 1.6 * k)); } }      /* the belly gives her a push, the way it points */
    if (!R.mirrors.length) return; const g = R.ghosts[R.ghosts.length - 1]; for (const [x, y, M, flips, ups, fx, fy] of images(s, g.x, g.y)) { R.ghosts.push({ x, y, t: g.t, end: g.end, id: ++R.count, dir: flips % 2 ? -g.dir : g.dir, by: g.by, seen9: M.id, flip9: ups % 2 }); s.stat.mirrored = (s.stat.mirrored || 0) + 1; say(s, 'mirror', { x, y, from: [fx, fy], id: M.id }); } }; }
  { const see3 = X.see.ghost, more = (s, x, y) => { const R = s.tr, g = { x, y }, ids = []; for (const o of R.matrons) if (!o.out && spots(s, o, g)) ids.push(o.id); for (const o of [...R.sarges, ...R.flashers, ...R.thighs9]) if (!o.out && !o.dead) { const p = pos(o); if (hypot(x - p.x, y - p.y) < OLD.LOOK && (sees(s, p.x, p.y + 0.25, x, y) || sees(s, p.x, p.y + 0.25, x, y + 0.3))) ids.push(o.id); } return ids; };
    X.see.ghost = (s, b, p, v, u, first) => { const q = see3(s, b, p, v, u, first), R = s.tr; if (!q || !R || !R.new9) return q; const bots = new Set([...q.bots, ...more(s, p.x, p.y)]); for (const m of images(s, p.x, p.y)) { for (const id of [...see3(s, b, { x: m[0], y: m[1] }, v, u, first).bots, ...more(s, m[0], m[1])]) bots.add(id); } return { ...q, bots: [...bots] }; }; }
  /* Drilldo has been to the reflection. The same double, seen from the other side of the glass, is no reason to go anywhere */
  const twin = (R, o, t) => { let g = null; for (const q of R.ghosts) if (t - q.t > 0.12 && t < q.end - 0.2 && q !== o.had) g = q; return g && g.t === o.had.t && g.by === o.had.by; };
  function smash(s, M, x, y) { if (M.broke9) return; M.broke9 = s.t; M.body.setActive(false); say(s, 'crash', { x, y, id: M.id, w: M.w, a: M.a, mx: M.x, my: M.y }); wake(s); }

  /* ---------------- gas bottles ---------------- */
  function light(s, o, t) { if (o.lit9 || o.dead) return; o.lit9 = t; o.body.setAwake(true); const p = pos(o); say(s, 'hiss', { id: o.id, x: p.x, y: p.y }); }
  function rockets(s, t) {
    const R = s.tr; for (const o of R.bottles) {
      if (o.dead || !o.lit9 || o.stiff9) continue; const q = t - o.lit9, B = o.body, p = pos(o);
      if (o.spec.rc) o.lit9 = o.rew ? 0 : o.lit9; if (q < 0.32) continue;
      if (!o.fly9) { if (o.cabbed) continue; const a = B.getAngle(); o.fly9 = t; o.dir9 = [cos(a), sin(a)]; B.setGravityScale(0); B.setFixedRotation(true); B.setBullet(true); o.thrown9 = 1; s.stat.bottles = (s.stat.bottles || 0) + 1; say(s, 'launch', { id: o.id, x: p.x, y: p.y, a }); }
      if (o.fly9 < 0) continue; const f = t - o.fly9; if (f > T.BURN || o.stop9) { if (o.stop9) { pop(s, o); continue; } o.fly9 = -1; B.setGravityScale(1); B.setFixedRotation(false); say(s, 'fizzle', { id: o.id, x: p.x, y: p.y }); continue; }
      const sp = min(T.JET, 3 + f * 42) * (s.level.v || 1); B.setAwake(true); B.setLinearVelocity(V(o.dir9[0] * sp, o.dir9[1] * sp));
      if (f > 0.12) { const x = p.x + o.dir9[0] * o.w * 0.5, y = p.y + o.dir9[1] * o.w * 0.5; let hit = null; s.world.rayCast(V(p.x, p.y), V(x + o.dir9[0] * 0.24, y + o.dir9[1] * 0.24), g => { const u = who(g); if (g.isSensor() || u === o || u.type === 'bunny' || u.type === 'bot' && !(u.k === 'plowboy' && !u.out && o.dir9[0] * u.face < 0) || u.type === 'item' && !u.fixed && !u.still || u.style === 'bars' && o.bones > t || u.k === 'cast') return -1; hit = u; return 0; }); if (hit) o.stop9 = t; }
    }
    R.bottles = R.bottles.filter(o => !o.dead);
  }
  function pop(s, o) { const p = pos(o), x = p.x, y = p.y; gone(s, o); say(s, 'boom', { x, y, gas: 1 }); s.blast(x, y, 2.5, 12, 9, null); wake(s); }

  /* ---------------- the planet's rods ---------------- */
  /* a plunger or a bell has been pressed: what else has its letter? */
  function answer(s, o, t) { const R = s.tr; if (!R || !o.spec.by) return; let n = 0; for (const q of s.sliders || []) if (q.spec.by9 && q.spec.by9 === o.spec.by) { q.want = !q.want; n++; } if (!R.new9) return; for (const q of R.rods) if (q.spec.by === o.spec.by || q.spec.by9 === o.spec.by) { q.want9 = q.want9 ? 0 : 1; n++; } for (const q of R.plates) if ((q.spec.by === o.spec.by || q.spec.by9 === o.spec.by) && q.spec.to9 !== undefined) { const a = abs(q.a - q.spec.a) < 0.01 ? q.spec.to9 : q.spec.a; q.from9 = q.a; q.turnT9 = t; q.a = a; q.body.setTransform(V(q.x, q.y), a); n++; } if (n) { say(s, 'rods', { x: o.x, y: o.y, id: o.id }); wake(s); } }
  for (const k of ['plunger', 'bell']) { const press3 = X.press[k]; X.press[k] = (s, o, t) => { const was = o.pressT; const r = press3(s, o, t); if (o.pressT !== was) answer(s, o, t); return r; }; }
  function rods(s, t) {
    for (const o of s.tr.rods) {
      const goal = o.y1 + (o.want9 ? o.spec.up : 0), p = pos(o), d = goal - p.y; let v = 0; if (abs(d) > 1e-4) { const top = T.ROD * (o.spec.v9 || 1); v = clamp(d / STEP, -top, top); o.sp9 = (o.sp9 || 0) + clamp(v - (o.sp9 || 0), -26 * STEP, 26 * STEP); v = abs(d) < abs(o.sp9) * STEP ? d / STEP : o.sp9; } else o.sp9 = 0;
      const was = o.mv9; o.mv9 = v; o.body.setLinearVelocity(V(0, v)); if (v) { for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still && !q.pin && !q.dead && abs(pos(q).x - o.x) < (o.w + (q.w || 1)) / 2 + 0.6) q.body.setAwake(true); if (!was) say(s, 'rod', { x: o.x, y: p.y + o.h / 2, id: o.id, up: v > 0 }); } else if (was) say(s, 'clunk', { x: o.x, y: p.y + o.h / 2, id: o.id });
      o.at9 = clamp((p.y - o.y1) / (o.spec.up || 1), 0, 1);
      if (v > 0.6) for (const q of s.bots) { if (q.out || q.dead || abs(pos(q).x - o.x) > (o.w + q.w) / 2) continue; let up = 0, lid = 0; for (let c = q.body.getContactList(); c; c = c.next) { if (!c.contact.isTouching()) continue; const u = c.other.getUserData(), c0 = pos(q), w = c.contact.getWorldManifold(null), at = w && w.points[0] ? w.points[0].y : c0.y; if (u === o && at < c0.y) up = 1; else if ((u.fixed || u.type === 'ground') && at > c0.y + 0.1) lid = 1; } q.pinch9 = up && lid ? (q.pinch9 || 0) + STEP : 0; if (q.pinch9 > 0.03) { s.stat.rodded = (s.stat.rodded || 0) + 1; out(s, q, 'crushed'); } }
    }
  }

  /* ---------------- every step ---------------- */
  X.air = (s, t, all) => {
    const R = s.tr; if (!R || !R.new9 || s.held) return air3(s, t, all);
    if (s.shots) { take(s, t); ears(s, t); } const deaf = R.mirrors.length && R.drills.length ? R.drills.filter(o => !o.way && o.had && !o.out && !o.dead && twin(R, o, t)) : [];
    for (const o of deaf) { o.way = [o.node]; o.leg = 0; o.spotT = t; } air3(s, t, all); for (const o of deaf) o.way = null; if (!s.shots) return;
    if (R.heavy9) for (const o of R.heavy9) if (!o.dead) o.fall9 = vel(o).y;                                                               // how fast it was coming down before it hit somebody
    if (R.floaty.length) float(s, t); for (const o of R.matrons) if (!o.dead) rounds(s, o, t); for (const o of R.sarges) if (!o.dead) guard(s, o, t); for (const o of R.flashers) if (!o.dead) flash(s, o, t); for (const o of R.thighs9) if (!o.dead) leap(s, o, t);
    if (R.glass9) { for (const [M, x, y] of R.glass9) smash(s, M, x, y); R.glass9 = null; } if (R.slugs.length) fly(s, t); if (R.stiffs.length || R.china || R.crack9) thaw(s, t); if (R.bottles.length) rockets(s, t); if (R.rods.length) rods(s, t);
  };

  /* ---------------- knocks ---------------- */
  X.knock = (s, o, by, J) => {
    const R = s.tr; if (!R || !R.new9) return knock3(s, o, by, J);
    if (o.k === 'bottle9') { if (by && by.type === 'bunny' && J > 1.2) { o.stir = 1; light(s, o, s.t); } else if (by && by.type !== 'ground' && !by.fixed && J > 5) light(s, o, s.t); return true; }
    if (o.k === 'organ9' || o.k === 'rod9') return true;
    if (o.k === 'slab9') { if (by && (by.k === 'organ9' && J > 3 || by.k === 'thighs' && !by.out && by.go || by.k === 'bottle9' && by.fly9 > 0 || by.hard && J > 2 || by.type === 'item' && !by.fixed && by.body.getMass() > 3 && J > 14)) s.breaking.push(o, 99, null); return true; }
    if (o.k === 'cast' && by && (by.k === 'bottle9' && by.fly9 > 0 || by.k === 'organ9' && J > 3)) { s.breaking.push(o, 99, null); return true; }
    if (o.type === 'bot' && by) {
      if (by.k === 'rod9' || by.k === 'slab9' && !by.dead) return true;                                                                  // a floor that moves is still a floor. See rods() for what happens under a ceiling
      if (o.ears9 && by.type === 'bot' && by.out) return true;                                                                         // with ears like that he hears them coming: it takes more than what is left of a friend
      if (by.k === 'thighs' && by.out) return true;                                                                                    // once she is gone there is nothing behind it anymore
      if (o.stiff9) return true;                                                                                                       // see meet()
      if (by.k === 'bottle9' && by.fly9 > 0 && s.t - by.fly9 > 0.04) { if (o.k === 'plowboy' && by.dir9[0] * o.face < 0) return true; s.breaking.push(o, 99, null); s.blame(o, 'rocket', 99); return true; }
      if (by.k === 'organ9' && pos(by).y > pos(o).y + 0.4 && J > 2) { s.breaking.push(o, 99, null); s.blame(o, 'crushed', 99); s.stat.organ = (s.stat.organ || 0) + 1; return true; }
      if (o.k === 'clench') return knock3(s, o, by, J);                                                                                  // nothing gets through that dome. Not even Thunder Thighs
      if (by.k === 'thighs' && !by.out && (by.go || by.jump9 && by.jump9.up === 0) && pos(by).y > pos(o).y + 0.15) { s.stat.sat9 = (s.stat.sat9 || 0) + 1; s.breaking.push(o, 99, null); s.blame(o, 'sat on', 99); return true; }      /* and nobody but another one of her could do that to her */
      if (o.k === 'drilldo' && by.type === 'bot') return true;                                                                         // he wears a hard hat, and he digs the floor out from under people for a living
      if (o.k === 'thighs') {                                                                                                          // she shrugs off whatever a bunny can do. Something heavy on her head is another matter
        if (by.type === 'item' && !by.fixed && by.body.getMass() > 1.4 && by.fall9 < -2.6 && pos(by).y > pos(o).y + 0.2 && J > 2.5) { s.breaking.push(o, 99, null); s.blame(o, 'crushed', 99); return true; }
        if (by.type === 'bunny') { if (J > 1.5 && s.t - (o.clangT || -9) > 0.25) { o.clangT = s.t; say(s, 'clang', { id: o.id, x: pos(by).x, y: pos(by).y }); } return true; } if (by.style !== 'blades') return true;                          // and whatever only bumps into her from the side can go around
      }
      if (o.k === 'flasher' && !o.open9) { if (by.type === 'bunny' && !by.hard) { if (J > 1.2 && s.t - (o.clangT || -9) > 0.25) { o.clangT = s.t; say(s, 'coatup', { id: o.id, x: pos(by).x, y: pos(by).y }); } return true; } }
      if (o.k === 'sarge' && (by.type === 'ground' || by.fixed) && s.t - (o.kickAt || -9) < 1) return true;                                                 // backing into a wall is part of the job
    }
    return knock3(s, o, by, J);
  };
  X.hurt = (s, o, d) => { const R = s.tr; if (!R || !R.new9) return hurt3(s, o, d); if (o.k === 'bottle9') { if (d > 3) light(s, o, s.t); return true; } if (o.k === 'organ9' || o.k === 'rod9' || o.k === 'slab9' || o.k === 'thighs') return true; if (o.k === 'flasher' && !o.open9) return true; return hurt3(s, o, d); };
  X.riders = s => { const M = riders3(s), R = s.tr; if (R && R.new9) for (const o of R.rods) if (o.want9 !== undefined && !o.mv9) continue; return M; };

  /* ---------------- is anything still going on ---------------- */
  const running = s => { const R = s.tr; if (!R || !R.new9) return false; const t = s.t; return R.live.length > 0 && (R.plows.length || R.pats.length || R.wives.length || R.drills.length || R.boss) || R.ghosts.length > 0 && (R.matrons.length || R.sarges.length || R.flashers.length || R.thighs9.length) || R.floaty.length > 0 || R.stiffs.length > 0 || R.slugs.some(q => !q.end) || R.matrons.some(o => !o.out && (o.jab9 || o.prey)) || R.sarges.some(o => !o.out && (o.kickT || o.prey)) || R.flashers.some(o => !o.out && o.open9) || R.thighs9.some(o => !o.out && !o.dead && (o.jump9 || o.prey)) || R.bottles.some(o => !o.dead && o.lit9 && o.fly9 !== -1) || R.rods.some(o => o.mv9 || abs(pos(o).y - o.y1 - (o.want9 ? o.spec.up : 0)) > 0.01); };
  X.busy = s => busy3(s) || !!running(s);
  X.show = s => { const R = s.tr; return show3(s) || !!(R && R.new9 && (R.slugs.some(q => !q.end) || R.bottles.some(o => o.fly9 > 0) || R.thighs9.some(o => o.jump9) || R.matrons.some(o => o.jab9))); };

  /* the Great Hairy Ball gives everybody he misses the runs. These four are no exception */

  Object.assign(Sim.GOALS, {
    friendly9: { ok: (s, n) => (s.kos || []).filter(k => k.how === 'shot').length >= n, say: n => `Get ${['', 'a robot', 'two robots', 'three robots', 'four robots', 'five robots'][n]} shot by their own side` },
    china9: { ok: (s, n) => (s.kos || []).filter(k => k.how === 'stiff').length >= n, say: n => `Break ${['', 'a stiff one', 'two stiff ones', 'three stiff ones', 'four stiff ones', 'five stiff ones'][n]}` },
    sat9: { ok: (s, n) => (s.kos || []).filter(k => k.how === 'sat on').length >= n, say: n => `Have Thunder Thighs sit on ${['', 'somebody', 'two of them', 'three of them', 'four of them'][n]}` },
    clean9: { ok: s => !s.stat.pills, say: () => 'Win without anybody taking anything' },
    ping9: { ok: (s, n) => (s.stat.ping9 || 0) >= n, say: n => `Win with a shot that bounced ${['', 'once', 'twice', 'three times'][n]}` }
  });
  Sim.RECTALL3 = { T, PIVOT, BARREL, image, images, give };
  return Sim;
});
