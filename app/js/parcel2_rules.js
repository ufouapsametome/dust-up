/* Dust-Up: Nice Package, levels 11 to 20 of every place. The rules and the building tools of what is new in them, and no drawing (that is in parcel2_art.js and parcel2_props.js). It sits on top of parcel_rules.js and parcel_more.js and is loaded behind the rules of every other campaign.
   Over the city: a pigeon who drops a stool whenever something startles him (`pigeon`), windows that open and shut with every ring (`sash`), boxes that set one another off (`touchy`), a weathercock that covers one of two holes (`vane`), a letter opener (`opener`), gentlemen with golden parachutes (`suit66`), and Blowhard, who has to be blown up until he pops (`blowhard`).
   Under it: a robot who carries every load to the can (`pooper`, `can`), boards that bear him but not him and a load (`board`), holes that go by size (`sized`), a cistern on a chain (`cistern`), neighbors who answer the door (`neighbor`), an alligator (`gator`), blue balls on strings (`cradle`), a fan that gets hit (`fan`), and the Fatberg, whom somebody upstairs keeps feeding (`fatberg`, `soap`, `grease`).
   At the fair: a juggler (`juggler`), a scale that wants to see one number exactly (`scale`, `iron`), musical chairs (`phono`, `chair`), a dunk tank (`dunktank`, `seat`), a claw machine that always lets go (`grabber`), the balloon man (`balloons`), the shell game (`shells`), and the Great Ballsini (`ballsini`).
   At Returns: a clerk who presses everything back (`clerk`), a coffee break (`brew`, `thirsty`), a filing cabinet with one drawer open at a time (`cabinet`), a room where up is wherever the sign points (`upside`), office chairs that roll square by square (`swivels`), and the Big Package (`bigpack`).
   How it hangs together: every part is one part('name', {...}) below. It looks over a level when it is put together (set) and is left out if there is nothing of its own in there. What a level has to remember is in s.mail66, and only levels with the invisible mark66 in them have that at all, so no older level ever gets here.
   Every name ends in 66, or it is a building tool in b.mail7, which only this campaign's own levels are handed. Nothing happens until somebody has thrown something, and there is no luck in any of it.
   One thing to know before changing something: in the page, o.x and o.y are written back after every step (Sim.after), and in the scripts they are not. So nothing in here may take the o.x or o.y of something that moves for the place where it began. tools/after.js finds that kind of mistake. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./parcel_more.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, SWITCH, STEP, MAT, KIND, BOT, BUNNY, GOALS, Post } = Sim, { FLAT, TOUGH, HARD } = Post, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, atan2, PI, sqrt, round, floor, sign } = Math, TAU = PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const pos = o => o.body.getPosition(), vel = o => o.body.getLinearVelocity(), speed = o => { const v = o.body.getLinearVelocity(); return hypot(v.x, v.y); }, bun = u => u.type === 'bunny' && !u.sling && !u.inside && !u.dead;
  const touching = (o, ok) => { for (let c = o.body.getContactList(); c; c = c.next) if (c.contact.isTouching() && !c.contact.getFixtureA().isSensor() && !c.contact.getFixtureB().isSensor()) { const u = c.other.getUserData(); if (u && ok(u)) return u; } return null; };
  /* is he standing on something? Whoever it is that holds him up, or null */
  const footing = o => { const y = pos(o).y - o.h * 0.25; for (let c = o.body.getContactList(); c; c = c.next) { if (!c.contact.isTouching() || c.contact.getFixtureA().isSensor() || c.contact.getFixtureB().isSensor()) continue; const u = c.other.getUserData(), m = c.contact.getWorldManifold(null); if (u && u.type !== 'bunny' && m && m.points.length && m.points[0].y < y) return u; } return null; };
  const awake = s => { for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still && !q.pin && !q.pipe7 && !q.held66) q.body.setAwake(true); };
  const filter = (o, group, cat, mask) => { for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: group, categoryBits: cat, maskBits: mask }); };
  const away = (s, o) => { if (o.dead) return; o.dead = true; const p = pos(o); o.x = p.x; o.y = p.y; s.world.destroyBody(o.body); const L = o.type === 'bot' ? s.bots : s.items, i = L.indexOf(o); if (i >= 0) L.splice(i, 1); };          // out of the world without a sound
  const solid = u => u.type === 'ground' || u.fixed && !FLAT[u.style] && !SWITCH[u.style] || u.k === 'vane66';
  const wallAhead = (s, x0, y0, x1, y1) => { let hit = null; s.world.rayCast(V(x0, y0), V(x1, y1), (f, q, n, k) => { const u = f.getBody().getUserData(); if (!u || f.isSensor() || !solid(u)) return -1; hit = { x: q.x, y: q.y, u, nx: n.x }; return k; }); return hit; };
  const letterOf = (o, by) => o.spec && (o.spec.by === by || Array.isArray(o.spec.by) && o.spec.by.includes(by)), say = (s, e, o, more) => { const p = o.dead ? o : o.body.getPosition(); s.events.push({ e, x: p.x, y: p.y, id: o.id, ...more }); };
  const LEVELS = {};          // all a part can have: set(s, Q) (false: not in this level), tick(s, Q, t) every step, busy(s, Q, t) while the round is not over yet, call(s, Q, by, t) when a letter is called, knock(s, Q, o, by, J) and hurt(s, Q, o, d) (true: he does not mind; Q.pass = 1 gets through all the same), gone(s, Q, o, p) when something breaks, pulled(s, Q, o, t) for chains, noise and boom(s, Q, x, y, R), gas(s, Q, x, y, R)
  const part = (name, o) => { LEVELS[name] = o; };

  /* ==================== over the city ==================== */
  Object.assign(MAT, {
    soap66:  { density: 1.1, friction: 0.5, bounce: 0.1, hp: 999, hpA: 0, min: 99, keep: 0.5, score: 100 },              // dish soap, the big bottle
    chair66: { density: 0.45, friction: 0.5, bounce: 0.15, hp: 999, hpA: 0, min: 99, keep: 0.86, score: 60 },             // a folding chair
    mass66:  { density: 3, friction: 0.12, bounce: 0.05, hp: 999, hpA: 0, min: 99, keep: 0.4, score: 30 },               // a weight out of cast iron, freshly oiled
    bulb66:  { density: 0.3, friction: 0.4, bounce: 0.1, hp: 0.4, hpA: 0, min: 0.4, keep: 0.05, score: 120 },            // a floodlight that shines on a doorstep. Whoever smashes it stops right there
    stool66: { density: 4.2, friction: 0.8, bounce: 0.03, hp: 999, hpA: 0, min: 99, keep: 0.4, score: 20 },            // solid oak
    cock66:  { density: 1, friction: 0.4, bounce: 0.3, hp: 999, hpA: 0, min: 99, keep: 0.5, score: 0 }                  // cast iron, and proud of it
  }); HARD.stool66 = 1;
  Object.assign(KIND, { stool66: { mat: 'stool66', w: 0.62, h: 0.62, x: 1 }, half66: { mat: 'stool66', w: 1.4, h: 0.16, x: 1 }, pop66: { mat: 'cock66', r: 0.15, x: 1 }, piston66: { mat: 'cock66', w: 2, h: 0.5, still: true, moves: true, x: 1 }, bulb66: { mat: 'bulb66', r: 0.38, still: true, x: 1 }, gator66: { mat: 'cock66', w: 2.2, h: 0.8, still: true, x: 1 }, blue66: { mat: 'cock66', r: 0.5, still: true, moves: true, x: 1 }, soap66: { mat: 'soap66', w: 0.62, h: 1.1, x: 1 }, mass66: { mat: 'mass66', w: 0.9, h: 0.9, x: 1 }, prize66: { mat: 'stool66', w: 2.6, h: 1.8, x: 1 }, chair66: { mat: 'chair66', w: 0.86, h: 1.24, x: 1 }, hook66: { mat: 'cock66', w: 0.9, h: 0.7, still: true, moves: true, x: 1 }, cup66: { mat: 'cock66', w: 1.5, h: 1.24, still: true, moves: true, x: 1 }, mallet66: { mat: 'cock66', w: 1.5, h: 0.9, still: true, moves: true, x: 1 }, mat66: { mat: 'cock66', w: 0.55, h: 3, still: true, x: 1 }, tray66: { mat: 'cock66', w: 3.2, h: 0.2, still: true, moves: true, x: 1 }, sign66: { mat: 'cock66', w: 1.9, h: 1.9, still: true, x: 1 }, swiv66: { mat: 'cock66', w: 0.84, h: 0.56, still: true, moves: true, x: 1 }, knot66: { mat: 'cock66', r: 0.32, still: true, x: 1 }, vane66: { mat: 'cock66', w: 1.9, h: 0.26, still: true, moves: true, x: 1 } });
  Object.assign(TOUGH, { stool66: 1, vane66: 1, half66: 1, pop66: 1, piston66: 1, gator66: 1, blue66: 1, soap66: 1, mass66: 1, prize66: 1, chair66: 1, hook66: 1, cup66: 1, mallet66: 1, mat66: 1, knot66: 1, tray66: 1, sign66: 1, swiv66: 1 });
  Object.assign(BOT, {
    pigeon66: { w: 0.92, h: 0.84, hp: 2.4, min: 0.7, density: 0.6, score: 3500, x: 1 },                                  // the Stool Pigeon. Nobody gets near him. He has to be sent where there is a window
    suit66:   { w: 0.84, h: 0.98, hp: 2.8, min: 0.8, density: 0.8, score: 3000, x: 1 },                                   // somebody from upstairs, with a golden parachute
    fat66:    { w: 3.40, h: 3.40, hp: 27, min: 2, density: 1.2, score: 22000, cap: 12, chief: 1, x: 1 },                       // the Fatberg. Whatever sticks to him makes him bigger. There is only one thing grease is afraid of
    juggle66: { w: 1.20, h: 1.90, hp: 6,  min: 0.8, density: 0.7, score: 5000, x: 1 },                                    // the Juggler. He catches everything. Up to a point
    loon66:   { w: 0.90, h: 1.30, hp: 5,  min: 0.8, density: 0.5, score: 4000, x: 1 },                                    // the balloon man. Up there on his balloons nothing can happen to him, and down here neither
    balls66:  { w: 1.50, h: 1.80, hp: 27, min: 2, density: 0.8, score: 22000, cap: 12, chief: 1, x: 1 },                       // the Great Ballsini. He has never missed the mattress yet. He has never had to
    tidy66:   { w: 0.96, h: 1.50, hp: 5,  min: 0.8, density: 0.6, score: 4000, x: 1 },                                    // the clerk. Everything has its place, and that is where it goes
    pack66:   { w: 3.40, h: 3.40, hp: 27, min: 2, density: 1.4, score: 22000, cap: 12, chief: 1, x: 1 },                       // the Big Package. It is what is inside that counts
    neigh66:  { w: 1.00, h: 1.50, hp: 5,  min: 0.8, density: 0.5, score: 3500, x: 1 },                                    // the neighbor, in his bathrobe. He opens when it rings, he always does
    pooper66: { w: 1.10, h: 1.36, hp: 5,  min: 0.8, density: 0.45, score: 4000, x: 1 },                                   // the Pooper Scooper. Somebody has to do it. Stainless, washable, and he goes after every load there is
    blow66:   { w: 2.30, h: 2.30, hp: 27, min: 2, density: 0.3, score: 22000, cap: 12, hover: 1, chief: 1, x: 1 }          // Blowhard. Everything bounces off him. He is full of hot air, and there is only so much that fits in there
  });
  X.shape.pigeon66 = (body, f, w, h) => { body.createFixture(new pl.Circle(V(0, 0), h * 0.46), f); return w * h * 0.7; };
  X.shape.blow66 = (body, f, w) => { body.createFixture(new pl.Circle(w / 2 - 0.02), { ...f, restitution: 0.85, friction: 0.2 }); return w * w * 0.78; };

  X.shape.tray66 = (body, f, w, h) => { const x = w / 2; body.createFixture(new pl.Polygon([V(-x, -h / 2), V(x, -h / 2), V(x, h / 2), V(-x, h / 2)]), { ...f, friction: 0.9, restitution: 0 }); body.createFixture(new pl.Polygon([V(-x, h / 2 - 0.02), V(-x + 0.14, h / 2 - 0.02), V(-x + 0.14, h / 2 + 0.34), V(-x, h / 2 + 0.34)]), { ...f, friction: 0.2, restitution: 0, userData: 'lip66' }); return w * h; };
  /* somebody in here calls a letter: whatever listens to it moves, exactly as if a button with that letter had been pressed */
  const call = (s, by, t) => Post.signal(s, by, t, 1);

  X.shape.fat66 = (body, f, w, h) => { const x = w / 2, y = h / 2; body.createFixture(new pl.Polygon([V(-x * 0.96, -y), V(x * 0.96, -y), V(x, -y * 0.2), V(x * 0.72, y * 0.72), V(x * 0.2, y), V(-x * 0.3, y * 0.94), V(-x * 0.8, y * 0.62), V(-x, -y * 0.3)]), { ...f, restitution: 0 }); return w * h * 0.8; };

  /* ---------------- building tools: they go into the bag with the others, and only the campaign's own levels take them out ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => {
    const { items, bots } = c, num = () => items.length - 1, wall = (style, x, y, w, h, more) => { items.push({ k: 'prop', x, y, w, h, a: 0, seed: c.next(), fixed: true, style, ...more }); return num(); };
    (b.mail7 = b.mail7 || []).push({
      /* the stool pigeon. perches: [[x, y], ...], where his feet are, one after the other and round again. at: which one he begins on. Whatever comes close, every bell and every bang sends him on to the next one, and each time he leaves a stool behind, which drops straight down. The only thing that stops him is something solid on his way that he does not see: a clean window */
      pigeon(perches, at = 0, o = {}) { const [x, y] = perches[at]; b.bot('pigeon66', x, y, o); Object.assign(bots[bots.length - 1], { perches, at }); return b; },
      /* the last parcel is touchy: when beans go off within 2.8 of it, it goes off too, a moment later. (Only beans do anything; anything else in there breaks the chain) */
      touchy() { items[num()].chain66 = 1; return b; },
      /* the last parcel is taped down: a bang next to it does nothing to it. Something has to land on it */
      taped() { items[num()].tape66 = 1; return b; },
      /* a sash window at x from y0 to y1: its frame is always there, and every call of its letter opens it or shuts it. open: 1, it begins open. Nobody sees whether there is glass in it, and pigeons least of all */
      sash(x, y0, y1, by, open) { wall('sash66', x, (y0 + y1) / 2, 0.16, y1 - y0, { by, open: open ? 1 : 0, clear: 1 }); return b; },
      /* a weathercock on a pole at x, y. The cock is as solid as a lid and covers w to one side of the pole (way: 1 is to the right). Hit him and he swings round to the other side, and after hold seconds the wind turns him back; hold 0, and he stays that way until somebody hits him again. by: a letter that turns the wind for good. feet: how far down the pole goes */
      vane(x, y, w, o = {}) { const g = o.way || 1; items.push({ k: 'vane66', x: x + g * (w / 2 + 0.1), y, w, h: 0.26, a: 0, seed: c.next(), aim: o.aim === undefined ? 2 : o.aim, by: o.by, vane: { x, way: g, hold: o.hold === undefined ? 6 : o.hold, feet: o.feet || 0 } }); return b; },
      /* a creaky board, w wide, its top at y. It bears anybody but the heavy ones: need is how much weight breaks it (Fluffer 1, Muncher 1.4, Chode 3, Muncher with a bowling ball in him more than that) */
      board(x, y, w, need = 2.2) { wall('board66', x, y - 0.09, w, 0.18, { need }); items[num()].aim = 1; return b; },
      /* a letter opener, stuck in a wall or a floor at x, y with its point toward a degrees: it slits open any box that comes near its tip */
      opener(x, y, a = 90) { const r = a * PI / 180; items.push({ k: 'prop', x: x + cos(r) * 0.4, y: y + sin(r) * 0.4, w: 0.3, h: 0.8, a: r - PI / 2, seed: c.next(), fixed: true, style: 'opener66', tip: [x + cos(r) * 0.8, y + sin(r) * 0.8] }); return b; },
      /* the Pooper Scooper, with his feet at x, y. He stands there until a load lies somewhere on his floor between lo and hi. Then he goes and gets it, and takes it to the can at can. Nothing that is thrown at him bothers him. lazy: he carries things much more slowly than he walks, and takes his time at the can */
      pooper(x, y, o = {}) { b.bot('pooper66', x, y, o); Object.assign(bots[bots.length - 1], { beat66: [o.lo, o.hi], can66: o.can, v66: o.v || 2.4, lazy66: o.lazy || 0 }); return b; },
      /* the can. For every load in it, the plate under it goes down by step, from top (its underside) on, and squeezes whoever is there. plate: how wide it is, and at: where its middle is. by: letters that are called, one for every load */
      can(x, y, o = {}) { const n = num() + 1; wall('can66', x, y + 0.55, 1, 1.1, { by: o.by }); if (o.top !== undefined) { items.push({ k: 'piston66', x: o.at === undefined ? x : o.at, y: o.top + 0.25, w: o.plate || 1.8, h: 0.5, a: 0, seed: c.next(), piston: { can: n, step: o.step || 0.6, foot: o.foot || 0, rod: y - 0.3 } }); } return b; },
      /* a hole in a hill, w wide, with its middle at x and its rim at y: a ball of dung that fits goes down, and one that does not rolls on over it. Only that they do it neatly; the hole itself has to be there already */
      sized(x, y, w) { wall('hole66', x, y, w, 0.3, { gapw: w }); return b; },
      /* a cistern on the wall, its tank at x, y, and its chain with the handle at hx, hy. Pull it, and a wave comes out at x0 and takes along whatever stands loose in the gutter (floor: how high that is). It gets as far as dip. Only if the dip is still full from the last time does it go on, over the hump and to end. fill: how long the tank takes to fill up again; pull it sooner, and it only gurgles and starts all over. hold: how long the water stays in the dip. leak: where there is a hole in the dip: unless something heavy lies on that, the water is gone in no time */
      cistern(x, y, o) { wall('tank66', x, y, 2.2, 1.5, { flush: { fill: 4.5, hold: 9, v: 6.5, ...o } }); const n = num(); wall('pull66', o.hx, o.hy, 0.6, 0.6, { tank: n, up: y - 0.75 - o.hy }); items[num()].aim = 2; return b; },
      /* a neighbor who lives behind a door at x, on the floor y, with his doorstep to the left of it (way: 1, to the right). When the letter by rings, he comes out and has a look, and goes back in again. If there is a load on his doorstep, he steps right in it. peep: he looks through the peephole first, and if he sees one lying there he stays in. light: [x, y], a floodlight that shines on his doorstep; without it he sees nothing at all out there */
      neighbor(x, y, by, o = {}) { const g = o.way || -1; if (o.light) items.push({ k: 'bulb66', x: o.light[0], y: o.light[1], w: 0.76, h: 0.76, a: 0, seed: c.next(), to: [x + g * 0.7, y + 0.75] }); const n = wall('door66', x, y + 0.95, 0.2, 1.9, { by, peep: o.peep ? 1 : 0, lamp: o.light ? num() : undefined }); b.bot('neigh66', x - g * 0.85, y, o); Object.assign(bots[bots.length - 1], { door66: n, porch: o.porch || 1.9, way66: g }); return b; },
      /* the alligator who lives down there, lying on y with his middle at x. way: which way he looks. Whatever lands in front of his nose is gone: he chews robots, spits out bunnies, and a load turns him right around. A bowling ball costs him his teeth, and then he eats nothing any more. lo, hi: the walls of his pit */
      gator(x, y, way = -1, lo = -99, hi = 99) { items.push({ k: 'gator66', x, y: y + 0.4, w: 2.2, h: 0.8, a: 0, seed: c.next(), aim: 1, way66: way, pit66: [lo, hi] }); return b; },
      /* blue balls: n of them in a row, the first one at x0, all of them at y, on strings of length L. Whoever hits the first one makes the last one swing out on the other side, and somebody heavy makes it two. Then they come back, and it goes the other way. calls: the letters of the buttons they reach over there, the last ball first; back: the same for the way back */
      cradle(x0, y, n, L, o = {}) { const id = 'C' + x0; wall('cradle66', x0 + (n - 1) / 2, y + L, n + 0.8, 0.3, { cradle: { id, x0, y, n, L, calls: o.calls || [], back: o.back || [], amp: o.amp || 0.95 } }); for (let i = 0; i < n; i++) items.push({ k: 'blue66', x: x0 + i, y, w: 1, h: 1, a: 0, seed: c.next(), aim: i ? 0 : 2, blue: [id, i] }); return b; },
      /* a fan with its hub at x, y, R tall from there, blowing to the right as far as far. The letter by turns it on, or off again. When it is running and a load falls past it, everybody over there who can see it gets some */
      fan(x, y, R, by, far, o = {}) { wall('fan66', x, y, 0.9, R * 2, { by, far, on66: o.on ? 1 : 0, aim: 1 }); return b; },
      /* the Fatberg, with his feet at x, y; and a big bottle of dish soap (put it down, or hang it) */
      /* a pipe that ends at x, y: somebody up there pours his frying fat down the sink, and every so many seconds a lump of it comes out. If the Fatberg stands under it, he is a size bigger again, though never bigger than he was to begin with. The clock starts with the first throw. wheel: how high up the pipe the red wheel sits that shuts it, and opens it again. It is turned in passing, like the chain. arm: [x, y], a bracket for something to hang from */
      grease(x, y, o = {}) { wall('grease66', x, y + 0.35, 0.8, 0.7, { every: o.every || 7.5, arm: o.arm }); const n = num(); wall('wheel66', x, o.wheel, 0.9, 0.9, { pipe: n }); items[num()].aim = 2; return b; },
      fatberg(x, y, o = {}) { b.bot('fat66', x, y, o); return b; }, soap(x, y, up) { if (up) b.hang('soap66', x, y, up, { two: false }); else b.put('soap66', x, y); items[num()].aim = 2; return b; },
      /* a weight of n pounds on a hook at x, y. The letter by lets go of it. And the scale that it should end up on: its pan at x, y and w wide, and what it wants to see, exactly. When it does, it calls its letter. A pound too much, and it wants nothing more to do with you */
      iron(n, x, y, by) { b.put('mass66', x, y, { with: { pin: true, n66: n, by66: by } }); return b; }, scale(x, y, w, want, by, o = {}) { wall('scale66', x, y - 0.14, w, 0.28, { want, by, dial: o.dial }); return b; },
      /* musical chairs. A record player that starts and stops with the letter by, and stops by itself after secs. As long as it plays, everybody in the round gets up and dances between lo and hi, on the floor y; when it stops, everybody looks for a chair that is still standing, and whoever does not find one is out. chair: a folding chair at x on y, and who: the robot who is sitting on it when the round begins */
      phono(x, y, o) { wall('phono66', x, y + 0.7, 1.5, 1.4, { party: { secs: 10, ...o } }); return b; }, chair(x, y, who) { b.put('chair66', x, y); const n = num(); if (who) { b.bot(who, x, y + 0.55); bots[bots.length - 1].chair66 = n; } return b; },
      /* the Juggler, with his feet at x, y. n: how many bowling balls he has in the air already, and those are his. Whatever comes flying his way he catches, and keeps it up for hold seconds, and then he passes it on: toss is how fast, [to the right, up]. One more than cap, and it all comes down */
      juggler(x, y, o = {}) { b.bot('juggle66', x, y, o); const i = bots.length - 1, L = [], n = o.n === undefined ? 2 : o.n; for (let k = 0; k < n; k++) { const a = k * TAU / n; b.put('ball7', x + cos(a) * 0.95, y + 1.9 + 0.85 + sin(a) * 0.75 + 0.1 - 0.46, {}); L.push(num()); } Object.assign(bots[i], { own66: L, cap66: o.cap || 3, hold66: o.hold || 4.5, toss66: o.toss || [7, 9] }); return b; },
      /* a dunk tank between x0 and x1 on the floor y, with so much water in it (deep), and a seat over it. Hit the bell with his letter, and whoever sits there goes in. As long as he is in there the water stands higher (by vol), and whoever is not tall enough for it (need) does not come up again. Anybody else climbs out after stay seconds, and the small ones are quicker. A bowling ball in there takes up as much room as a little one, and does not climb out */
      dunktank(x0, x1, y, h, deep) { wall('dunk66', (x0 + x1) / 2, y + h / 2, x1 - x0, h, { deep }); return b; }, seat(who, x, y, by, o = {}) { const Z = { mini: [0.35, 1.05, 1.6], sweeper: [0.5, 1.45, 2.1], max: [0.85, 2, 9] }[who]; wall('seat66', x, y - 0.1, 1.3, 0.2, { by }); const n = num(); b.bot(who, x, y); bots[bots.length - 1].seat66 = { by, vol: Z[0], need: Z[1], stay: o.stay || Z[2], n }; return b; },
      /* a claw machine. xs: where its columns are, from left to right, and one more for the chute behind the last one; y: the height of the rail. The claw goes on by one column with every bunny that is thrown, whether she hits anything or not, and after the last one it begins at the first again. The letter by makes it reach down: it takes whatever lies on top there, goes on by plus columns, and lets go. It always lets go. The big ones are too heavy for it. way -1: from right to left */
      grabber(xs, y, by, o = {}) { items.push({ k: 'hook66', x: o.way < 0 ? xs[xs.length - 2] + 1.2 : xs[0] - 0.5, y: y - 0.5, w: 0.9, h: 0.7, a: 0, seed: c.next(), rail: { xs, y, by, plus: o.plus || 2, way: o.way || 1 } }); return b; },
      /* the balloon man, over the floor y, with n balloons. Every balloon is worth step meters. One bunny pops one balloon, and he goes down by one step; when he gets down to the floor that way, he only stretches his legs, blows up new ones and goes up again. A bang pops all of them at once, and then it depends on how high up he was */
      balloons(x, y, n, o = {}) { const step = o.step || 1.3; b.bot('loon66', x, y + n * step, o); Object.assign(bots[bots.length - 1], { bn66: { n, y, step } }); return b; },
      /* the shell game. xs: where the cups stand, on the counter y; what: what is under each of them (a robot, 'beans', 'salami' or nothing); moves: { letter: [i, j] }, the letter makes those two trade places (counted from 1); at: over which of them the mallet hangs, and by: its letter. Whatever is under the cup that gets hit has had it, and beans get whoever is under the cups next to it. The cups themselves are iron */
      shells(xs, y, what, o) { const L = [], B = []; xs.forEach((x, i) => { items.push({ k: 'cup66', x, y: y + 0.62, w: 1.5, h: 1.24, a: 0, seed: c.next(), aim: 0, in66: what[i] || '' }); L.push(num()); if (BOT[what[i]]) { b.bot(what[i], x, y); B.push([bots.length - 1, i]); } }); items.push({ k: 'mallet66', x: xs[o.at - 1], y: y + 4.6, w: 1.5, h: 0.9, a: 0, seed: c.next(), aim: 0, shell: { xs, y, cups: L, who: B, moves: o.moves, at: o.at, by: o.by, R: o.R || 2.5 } }); return b; },
      /* the Great Ballsini and his gun, its middle at x, y. After every throw he does the next act on his bill: 'wall', 'net' or 'tub'. mat: [x, y], the mattress against the wall (only somebody heavy knocks it over); net: [x0, x1, y], with a knot at its left end; tub: [x0, x1, height], full of water, until somebody has left something in it. If what he counts on is not there any more, he comes down hard, and that act is off the bill. The last robot made before him beats the drum: no drum roll, no show */
      ballsini(x, y, o) {
        const drum = bots.length - 1; items.push({ k: 'mat66', x: o.mat[0], y: o.mat[1] + 1.5, w: 0.55, h: 3, a: 0, seed: c.next(), aim: 1 }); wall('net66', (o.net[0] + o.net[1]) / 2, o.net[2], o.net[1] - o.net[0], 0.3, {}); items.push({ k: 'knot66', x: o.net[0], y: o.net[2] + 0.1, w: 0.64, h: 0.64, a: 0, seed: c.next(), aim: 2 }); wall('tub66', (o.tub[0] + o.tub[1]) / 2, o.tub[2] / 2, o.tub[1] - o.tub[0], o.tub[2], { aim: 1 });
        wall('gun66', x, y, 2.6, 1.3, { show: { ...o, x, y, drum } }); b.bot('balls66', x + 1.2, y - 0.9, o); return b;
      },
      /* the clerk, with his feet at x, y. Everything that has been pressed anywhere, he goes and presses back, and the last thing first. An open drawer he shuts. v: how fast he walks */
      clerk(x, y, o = {}) { b.bot('tidy66', x, y, o); Object.assign(bots[bots.length - 1], { v66: o.v || 2.4, mug66: o.mug }); return b; },          // mug: he drinks coffee, too (that far from the middle of the machine), but only when there is nothing left to do
      /* the coffee machine at x on the floor y. When the letter by rings, everybody who drinks coffee and is at his desk goes there, has some, and goes back again. Whoever has just had one does not listen before he is back at his desk. thirsty: the last robot is one of those: v is how fast he walks, sip how long he takes over it, at where he stands (from the middle of the machine). guard: a letter that is called when he leaves his place, and again when he is back */
      brew(x, y, by, o = {}) { wall('brew66', x, y + 0.8, 1.1, 1.6, { by, foot: y }); return b; }, thirsty(o) { bots[bots.length - 1].cup66 = o; if (o.guard) { const q = bots[bots.length - 1]; wall('plate66', q.x, q.y + 0.04, 1.3, 0.08, { by: o.guard }); } return b; },
      /* a filing cabinet with its front at x, reaching back to x1 and up to top. drawers: [[y, letter, who], ...], from the top down: flat ones, y is where one stands on them, and w is how far they come out. The letter opens its drawer and shuts whichever one is open, because there is only ever one open at a time; ringing for an open one shuts it. Whoever is in there rides along, in and out. A bowling ball does not fit in there: it gets scraped off, right in front of the cabinet. open: which one is open to begin with (from 0) */
      cabinet(x, x1, top, w, drawers, open = -1) {
        const L = 'dark', box = (x0, y0, xx, yy) => b.land(L, [[x0, y0], [x0, yy], [xx, yy], [xx, y0]]); let hi = top; for (const [y] of drawers) { box(x, y + 0.72, x + 0.3, hi); wall('slot66', x + 0.12, y + 0.26, 0.24, 0.92, {}); hi = y - 0.2; } box(x, 0, x + 0.3, hi); box(x, top, x1, top + 0.25); box(x1 - 0.3, 0, x1, top);
        wall('cabin66', (x + 0.3 + x1 - 0.3) / 2, top / 2, x1 - x - 0.6, top, {}); drawers.forEach(([y, by, who, more], i) => { const o = i === open; items.push({ k: 'tray66', x: x + (o ? -1 : 1) * w / 2, y: y - 0.1, w, h: 0.2, a: 0, seed: c.next(), tray: { x, w, y, by, open: o ? 1 : 0 } }); const n = num(); if (who) { b.bot(who, x + (o ? 0 : w) - 1.2, y, more || {}); bots[bots.length - 1].tray66 = n; } }); return b;
      },
      /* THIS SIDE UP. A room, and a sign outside with an arrow on it, and wherever that points, that is up in there. Hit the sign in its upper half, and it turns a quarter clockwise; in its lower half, and it turns back. x0, y0: the lower left corner of the room; c: how big one square is; map: rows from the top down, # is a wall, o the ball, x a lump of dark matter, m, s and M the robots, each with the side he is strapped to right behind him in straps (d, u, l, r), in reading order. holes: [[side, number], ...], squares where the outer wall is missing (counted from the left, or from below). sign: [x, y], and how big */
      upside(x0, y0, c0, map, straps, o) {
        const L = 'dark', R = map.length, C = map[0].length, x1 = x0 + C * c0, y1 = y0 + R * c0, T = 0.3, box = (a, d, e, f) => b.land(L, [[a, d], [a, f], [e, f], [e, d]]), hole = (s, i) => (o.holes || []).some(h => h[0] === s && h[1] === i), run = (s, n, f) => { let a = 0; for (let i = 0; i <= n; i++) if (i === n || hole(s, i)) { if (i > a) f(a, i); a = i + 1; } };
        run('d', C, (a, z) => box(x0 + a * c0 - (a ? 0 : T), y0 - T, x0 + z * c0 + (z === C ? T : 0), y0)); run('u', C, (a, z) => box(x0 + a * c0 - (a ? 0 : T), y1, x0 + z * c0 + (z === C ? T : 0), y1 + T)); run('l', R, (a, z) => box(x0 - T, y0 + a * c0, x0, y0 + z * c0)); run('r', R, (a, z) => box(x1, y0 + a * c0, x1 + T, y0 + z * c0));
        let n = 0; map.forEach((row, i) => { const y = y1 - (i + 1) * c0; [...row].forEach((k, j) => { const x = x0 + j * c0; if (k === '#') box(x, y, x + c0, y + c0); else if (k === 'o') b.put('ball7', x + c0 / 2, y); else if (k === 'x') b.ore(x + c0 / 2, y); else if ('msM'.includes(k)) { const who = { m: 'mini', s: 'sweeper', M: 'max' }[k], B = BOT[who], s = straps[n++], h = B.h / 2 + 0.01, X = s === 'l' ? x + h : s === 'r' ? x + c0 - h : x + c0 / 2, Y = s === 'd' ? y + h : s === 'u' ? y + c0 - h : y + c0 / 2; b.bot(who, X, Y - B.h / 2); bots[bots.length - 1].strap66 = { x: X, y: Y, a: { d: 0, u: PI, l: -PI / 2, r: PI / 2 }[s] }; } }); });
        const [sx, sy, w] = o.sign; items.push({ k: 'sign66', x: sx, y: sy, w: w || 1.9, h: w || 1.9, a: 0, seed: c.next(), aim: 2, room: { x0, y0, x1, y1 } }); return b;
      },
      /* office chairs on a row of n squares, each d wide, the first one's middle at x0, on the floor y. who: { square: robot }. Whoever gets hit rolls on by one square, or by two if it was somebody heavy, and runs into the next one, who gets what is left of it. When somebody stops at square stop (counted from 1), the letter by is called */
      swivels(x0, y, d, n, who, stop, by) { wall('carpet66', x0 + (n - 1) * d / 2, y + 0.02, n * d, 0.1, { rows66: { x0, y, d, n, stop, by } }); for (const p in who) { const x = x0 + (p - 1) * d; items.push({ k: 'swiv66', x, y: y + 0.29, w: 0.84, h: 0.56, a: 0, seed: c.next(), aim: 1 }); const i = num(); b.bot(who[p], x, y + 0.58); bots[bots.length - 1].swiv66 = { p: +p, i }; } return b; },
      /* the Big Package, with its feet at x, y: a box in a box in a box, and right in the middle one little prick. labels: what it says on each of them, from the outside in: 'eat', 'clean', 'crush' or 'drop'. That is what one is not supposed to do, and it is the only thing that helps: Muncher eats it, Deuce's load gets on it, Chode comes down on it from above (or the big stamp does, but that breaks after the first time), or it falls down a floor */
      bigpack(x, y, labels, o = {}) { b.bot('pack66', x, y, o); Object.assign(bots[bots.length - 1], { labels, strong: 9 }); b.bot('mini', x, y + 0.02); bots[bots.length - 1].inside66 = 1; return b; },
      /* Blowhard. pops: [[size, x, y], ...]: when he has swollen to that size (1, 2), a button bursts off his vest and flies to x, y, and whatever is there has been pressed */
      blowhard(x, y, o = {}) { b.bot('blow66', x, y, o); Object.assign(bots[bots.length - 1], { pops: o.pops || [], lift66: o.lift }); return b; }
    });
  });

  /* the pigeon */
  const FLY = 8.6, SHY = 1.32;
  function scare(s, o, t) {
    const B = o.bird66; if (!B || o.out || o.dead || B.st || t - B.landT < 0.08 || !s.shots) return false; const p = pos(o), n = B.P.length;
    const q = s.addItem({ k: 'stool66', x: p.x, y: p.y - 0.76, w: 0.62, h: 0.62, seed: 3 + (s.stat.stools || 0) }); q.body.setAwake(true); q.body.setBullet(true); q.body.setAngularDamping(4); q.body.setLinearVelocity(V(0, -0.5)); q.poop66 = t; s.stat.stools = (s.stat.stools || 0) + 1;
    B.st = 1; B.t0 = t; B.from = [p.x, p.y]; B.i = (B.i + 1) % n; B.to = [B.P[B.i][0], B.P[B.i][1] + o.h / 2]; B.L = hypot(B.to[0] - p.x, B.to[1] - p.y) || 0.01; say(s, 'flap66', o, { dx: B.to[0] - p.x }); return true;
  }
  part('birds', {
    set(s, Q) { Q.birds = s.bots.filter(o => o.k === 'pigeon66'); if (!Q.birds.length) return false; for (const o of Q.birds) { o.bird66 = { P: o.spec.perches, i: o.spec.at || 0, st: 0, landT: -9, t0: -9 }; o.body.setGravityScale(0); o.body.setFixedRotation(true); }
      /* he is gone before anybody gets there */ s.world.on('pre-solve', c => { const a = c.getFixtureA().getBody().getUserData(), z = c.getFixtureB().getBody().getUserData(), o = a.bird66 ? a : z.bird66 ? z : null, d = a.k === 'stool66' ? a : z.k === 'stool66' ? z : null; if (d && (d === a ? z : a).type === 'bunny' && s.t - d.poop66 < 0.4) { c.setEnabled(false); return; } if (!o) return; const u = o === a ? z : a, B = o.bird66; if (u.k === 'stool66' || !o.out && (!B.st || s.t - B.t0 < 0.4 || u.type === 'item' && !u.fixed)) c.setEnabled(false); }); return true; },
    noise(s, Q, x, y, R) { for (const o of Q.birds) if (hypot(pos(o).x - x, pos(o).y - y) < R) scare(s, o, s.t); },
    tick(s, Q, t) {
      for (const o of Q.birds) {
        if (o.dead) continue; const B = o.bird66; if (o.out) { if (!B.down) { B.down = 1; o.body.setGravityScale(1); o.body.setFixedRotation(false); o.body.setAngularVelocity(4); } continue; }
        if (!B.st) { const [x, y] = B.P[B.i], p = pos(o); if (abs(p.x - x) + abs(p.y - y - o.h / 2) > 1e-4) o.body.setTransform(V(x, y + o.h / 2), 0); o.body.setLinearVelocity(V(0, 0)); if (!s.shots) continue; for (const b of s.bunnies) if (bun(b) && hypot(pos(b).x - p.x, pos(b).y - p.y) < SHY) { scare(s, o, t); break; } if (!B.st) for (const q of s.items) if (!q.fixed && !q.still && !q.pin && q.k !== 'stool66' && !q.pipe7 && speed(q) > 2.5 && hypot(pos(q).x - p.x, pos(q).y - p.y) < SHY) { scare(s, o, t); break; } continue; }
        const d = (t - B.t0) * FLY, ux = (B.to[0] - B.from[0]) / B.L, uy = (B.to[1] - B.from[1]) / B.L, x = B.from[0] + ux * min(d, B.L), y = B.from[1] + uy * min(d, B.L), w = wallAhead(s, x, y, x + ux * 0.5, y + uy * 0.5); o.body.setAwake(true); o.body.setTransform(V(x, y), 0); o.body.setLinearVelocity(V(ux * FLY, uy * FLY));
        if (w) { B.st = 2; s.stat.bonks = (s.stat.bonks || 0) + 1; o.x = x; o.y = y; say(s, 'bonk66', o, { x: w.x, y: w.y, glass: !!(w.u.spec && w.u.spec.clear) || w.u.style === 'slider', dx: ux }); s.hurt(o, 99, true, 'bonk'); o.body.setGravityScale(1); o.body.setLinearVelocity(V(-ux * 2, 1.5)); continue; }
        if (d >= B.L) { B.st = 0; B.landT = t; o.body.setLinearVelocity(V(0, 0)); say(s, 'perch66', o); for (const q of Q.birds) if (q !== o && !q.out && !q.dead && !q.bird66.st && q.bird66.P[q.bird66.i][0] === B.P[B.i][0] && q.bird66.P[q.bird66.i][1] === B.P[B.i][1]) { q.bird66.landT = -9; scare(s, q, t); } }
      }
    },
    busy: (s, Q) => Q.birds.some(o => !o.out && !o.dead && o.bird66.st)
  });

  part('sashes', {
    set(s, Q) { Q.sashes = s.items.filter(o => o.style === 'sash66'); for (const o of Q.sashes) { o.open66 = !!o.spec.open; o.slidT = -9; if (o.open66) o.body.setActive(false); } return Q.sashes.length > 0; },
    call(s, Q, by, t) { for (const o of Q.sashes) if (letterOf(o, by)) { o.open66 = !o.open66; o.slidT = t; o.body.setActive(!o.open66); say(s, 'sash66', o, { open: o.open66 ? 1 : 0 }); awake(s); } }
  });

  /* boxes that go off one after the other. A box that has been lit holds still and trembles until it is its turn */
  const FUSE = 0.34, REACH66 = 2.8;
  part('chain', {
    set(s, Q) { Q.boxes = s.items.filter(o => o.k === 'parcel' && o.spec.chain66); Q.taped = s.items.filter(o => o.k === 'parcel' && (Q.boxes.length || o.spec.tape66)); return Q.taped.length > 0; },          // taped: where there is a chain, every box stays where it stands when something goes off next to it
    gone(s, Q, o, p) { if (o.k !== 'parcel' || o.spec.has !== 'beans' || o.eaten) return; let n = 0; for (const q of Q.boxes) { if (q.dead || q.lit66) continue; const u = pos(q); if (hypot(u.x - p.x, u.y - p.y) < REACH66) { q.lit66 = s.t + FUSE; q.at66 = [u.x, u.y, q.body.getAngle()]; n++; } } if (o.lit66 || n) { Q.run = o.lit66 ? (Q.run || 1) + 1 : 1; s.stat.chain66 = max(s.stat.chain66 || 0, Q.run); } },
    tick(s, Q, t) { for (const q of Q.boxes) { if (!q.lit66 || q.dead) continue; q.body.setTransform(V(q.at66[0], q.at66[1]), q.at66[2]); q.body.setLinearVelocity(V(0, 0)); q.body.setAngularVelocity(0); if (t >= q.lit66) s.kill(q, null); } },
    busy: (s, Q) => Q.boxes.some(q => q.lit66 && !q.dead)
  });

  /* the weathercock */
  part('vanes', {
    set(s, Q) { Q.vanes = s.items.filter(o => o.k === 'vane66'); for (const o of Q.vanes) { const D = o.spec.vane; o.way66 = o.wind66 = D.way; o.turnT = -9; } return Q.vanes.length > 0; },
    call(s, Q, by, t) { for (const o of Q.vanes) if (letterOf(o, by)) { o.wind66 *= -1; say(s, 'wind66', o, { way: o.wind66 }); if (o.way66 !== o.wind66 && !o.turning66) turn66(s, o, o.wind66, t); } },
    knock(s, Q, o, by, J) { if (o.k !== 'vane66' || !by || by.type !== 'bunny' || J < 0.5 || o.turning66 || s.t - o.turnT < 0.5) return; const v = by.v66 || [1, 0]; if (abs(v[0]) < max(7, abs(v[1]) * 0.9)) return; Q.todo.push(() => turn66(s, o, -o.way66, s.t)); },          // from the side, that is. Whoever comes down on him from above only bounces off
    tick(s, Q, t) { for (const o of Q.vanes) { const D = o.spec.vane; if (o.turning66) { if (t - o.turnT < 0.32) continue; const x = D.x + o.turning66 * (o.w / 2 + 0.1); let free = true; s.world.queryAABB(new pl.AABB(V(x - o.w / 2, o.y - 0.16), V(x + o.w / 2, o.y + 0.16)), f => { const u = f.getBody().getUserData(); if (u && u !== o && !f.isSensor() && (u.type === 'bunny' || u.type === 'bot' || u.type === 'item' && !u.fixed && !u.still)) free = false; return free; }); if (!free) continue; o.way66 = o.turning66; o.turning66 = 0; o.body.setTransform(V(x, o.y), 0); o.body.setActive(true); o.x = x; o.setT = t; continue; } if (D.hold && o.way66 !== o.wind66 && t - (o.setT || -9) > D.hold) turn66(s, o, o.wind66, t, 1); } }
  });
  function turn66(s, o, way, t, wind) { if (o.turning66 || way === o.way66) return; o.turning66 = way; o.turnT = t; o.from66 = o.way66; o.body.setActive(false); s.stat.cocks = (s.stat.cocks || 0) + (wind ? 0 : 1); say(s, 'cock66', o, { wind: wind ? 1 : 0, way }); awake(s); }

  /* golden parachutes. They open by themselves as soon as the floor is gone, and come down so slowly that it hurts to watch. A rip in one is another matter */
  const DRIFT = 1.5, UP66 = 1.72, RX = 1.12, RY = 0.62;
  const ripped = (s, o, t, u) => { o.body.setGravityScale(1); o.chute66 = 0; o.rip66 = t; o.torn66 = 1; s.stat.rips = (s.stat.rips || 0) + 1; if (u && u.type === 'bunny') { u.rips66 = (u.rips66 || 0) + 1; s.stat.riprun = max(s.stat.riprun || 0, u.rips66); } say(s, 'rip66', o, { y: pos(o).y + UP66 }); };
  part('suits', {
    set(s, Q) { Q.suits = s.bots.filter(o => o.k === 'suit66'); return Q.suits.length > 0; },
    knock(s, Q, o, by) { if (o.k === 'suit66' && !o.torn66 && by && (by.type === 'ground' || by.fixed || by.type === 'bot' || by.k === 'trap')) return true; },
    tick(s, Q, t) {
      for (const o of Q.suits) {
        if (o.dead || o.out) continue; const v = vel(o);
        if (o.torn66) { if (t - o.rip66 > 0.12 && footing(o)) s.hurt(o, 99, true, 'dropped'); continue; }
        if (!o.chute66) { if (s.shots && v.y < -2 && !footing(o)) { o.chute66 = t; o.body.setGravityScale(0.1); say(s, 'chute66', o); } }
        else { o.body.setLinearVelocity(V(v.x * 0.985, v.y < -DRIFT ? v.y + ((-DRIFT) - v.y) * 0.08 : v.y)); o.body.setAngularVelocity(-o.body.getAngle() * 5); if (t - o.chute66 > 0.3 && footing(o)) { o.chute66 = 0; o.foldT = t; o.body.setGravityScale(1); say(s, 'fold66', o); continue; } }
        if (o.chute66) { const y = pos(o).y + UP66, x = pos(o).x; for (const l of [s.bunnies, s.items]) { for (const u of l) { if (u.dead || u.type === 'bunny' ? !bun(u) : u.fixed || u.still || u.pin || u.pipe7 || speed(u) < 2 || u.k === 'parcel') continue; const q = pos(u), r = u.r || 0.3; if (((q.x - x) / (RX + r)) ** 2 + ((q.y - y) / (RY + r)) ** 2 < 1) { const w = vel(u); u.body.setLinearVelocity(V(w.x * 0.95, w.y * 0.95)); ripped(s, o, t, u); break; } } if (o.torn66) break; } }
      }
    },
    busy: (s, Q, t) => Q.suits.some(o => !o.out && !o.dead && (o.chute66 || o.torn66)) });

  /* Blowhard. Every time beans go off right beside him he swells up a size, and after the third time there is nothing left to swell */
  const PUFF66 = [1.15, 1.5, 1.88, 2.3];
  part('blowhard', {
    set(s, Q) { Q.blows = s.bots.filter(o => o.k === 'blow66'); for (const o of Q.blows) { o.puff66 = 0; o.r66 = PUFF66[0]; } return Q.blows.length > 0; },
    knock(s, Q, o, by, J) { if (o.k !== 'blow66') return; if (by && by.body && J > 1.2 && s.t - (o.clangT || -9) > 0.25) { o.clangT = s.t; const q = pos(by); s.events.push({ e: 'boink66', id: o.id, x: q.x || o.x, y: q.y || o.y }); } return true; },
    hurt(s, Q, o) { return o.k === 'blow66' && !Q.pass; },
    gas(s, Q, x, y, R) { for (const o of Q.blows) { if (o.out || o.dead || s.t - (o.gasT || -9) < 0.4) continue; const p = pos(o); if (hypot(p.x - x, p.y - y) > R + o.r66 + 0.5) continue; o.gasT = s.t; Q.todo.push(() => { if (o.out || o.dead) return; o.puff66++; o.r66 = PUFF66[min(3, o.puff66)]; const f = o.body.getFixtureList(); o.body.destroyFixture(f); o.body.createFixture(new pl.Circle(o.r66 - 0.02), { density: 0.3 * (PUFF66[0] / o.r66) ** 2, friction: 0.2, restitution: 0.85 }); o.w = o.h = o.r66 * 2; if (o.home) o.home[1] += (o.spec.lift66 === undefined ? 0.25 : o.spec.lift66); s.stat.puffs = (s.stat.puffs || 0) + 1; say(s, 'swell66', o, { n: o.puff66 }); Q.pass = 1; s.hurt(o, 12, true, 'gassed'); Q.pass = 0; if (o.out) say(s, 'burst66', o);  else for (const [n, x, y] of o.spec.pops || []) if (n === o.puff66) { const p = pos(o), l = hypot(x - p.x, y - p.y), u = (x - p.x) / l, w = (y - p.y) / l, q = s.addItem({ k: 'pop66', x: p.x + u * (o.r66 + 0.2), y: p.y + w * (o.r66 + 0.2), w: 0.3, h: 0.3, seed: n }); q.body.setBullet(true); q.body.setGravityScale(0); q.body.setAwake(true); q.body.setLinearVelocity(V(u * 15, w * 15)); q.popT = s.t; Q.pops = (Q.pops || []).concat(q); say(s, 'pop66', o, { x: q.x, y: q.y }); } }); } },
    tick(s, Q, t) { for (const q of Q.pops || []) if (!q.dead && !q.fell && t - q.popT > 0.5) { q.fell = 1; q.body.setGravityScale(1); } }
  });

  /* creaky boards: too much weight, and they are gone */
  part('boards', {
    set(s, Q) { Q.boards = s.items.filter(o => o.style === 'board66'); return Q.boards.length > 0; },
    tick(s, Q, t) { for (const o of Q.boards) { if (o.dead) continue; if (o.crackT) { if (t - o.crackT > 0.1) snap66(s, o); continue; } let m = o.load66 || 0; for (let c = o.body.getContactList(); c; c = c.next) { if (!c.contact.isTouching() || c.contact.getFixtureA().isSensor() || c.contact.getFixtureB().isSensor()) continue; const u = c.other.getUserData(); if (u && !u.fixed && !u.td66 && !u.cf66 && u.type !== 'ground' && c.other.getPosition().y > o.y) m += c.other.getMass(); } if (m >= o.spec.need) { o.crackT = t; o.stir = 1; say(s, 'creak66', o); } else if (m > 0.3 && t - (o.groanT || -9) > 1.2) { o.groanT = t; say(s, 'groan66', o); } } },
    busy: (s, Q) => Q.boards.some(o => !o.dead && o.crackT)
  });
  function snap66(s, o) { s.stat.boards = (s.stat.boards || 0) + 1; say(s, 'snap66', o, { w: o.w }); const w = o.w / 2 - 0.04; for (const e of [-1, 1]) { const q = s.addItem({ k: 'half66', x: o.x + e * (w / 2 + 0.02), y: o.y, w, h: 0.16, seed: 7 + e }); q.body.setAwake(true); q.body.setAngularVelocity(e * 1.6); q.body.setLinearVelocity(V(0, -3)); } away(s, o); awake(s); }          // and down they come, both halves

  /* letter openers */
  part('openers', {
    set(s, Q) { Q.openers = s.items.filter(o => o.style === 'opener66'); return Q.openers.length > 0; },
    tick(s, Q) { for (const o of Q.openers) { const [x, y] = o.spec.tip; for (const q of s.items) { if (q.k !== 'parcel' || q.dead || q.pipe7 || q.eaten || q.fixed) continue; const l = q.body.getLocalPoint(V(x, y)); if (abs(l.x) < q.w / 2 + 0.02 && abs(l.y) < q.h / 2 + 0.02) { say(s, 'slit66', o); s.kill(q, null); break; } } } }
  });

  /* ==================== under the city ==================== */
  /* the Pooper Scooper. He is not a machine one can push: he goes where the loads are. A board that bears him does not bear him and a load */
  part('scoopers', {
    set(s, Q) { Q.scoops = s.bots.filter(o => o.k === 'pooper66'); Q.cans = s.items.filter(o => o.style === 'can66'); for (const o of Q.scoops) { o.sc66 = { x: o.x, y: o.y, home: o.x, st: 'idle', t: 0, way: -1 }; o.body.setGravityScale(0); o.body.setFixedRotation(true); } for (const c of Q.cans) c.n66 = 0; if (!Q.scoops.length) return false; s.world.on('pre-solve', c => { const a = c.getFixtureA().getBody().getUserData(), z = c.getFixtureB().getBody().getUserData(), o = a.sc66 ? a : z.sc66 ? z : null, u = o === a ? z : a; if (o && o.sc66.st !== 'fall' && (u.type === 'bot' || u.k === 'deuce')) c.setEnabled(false); }); return true; },          // he steps around everybody else
    knock(s, Q, o, by, J) { if (o.k !== 'pooper66' || !o.sc66 || o.sc66.st === 'fall') return; if (by && by.body && J > 1.2 && s.t - (o.clangT || -9) > 0.3) { o.clangT = s.t; say(s, 'clang66', o); } return true; },
    hurt(s, Q, o) { return o.k === 'pooper66' && o.sc66 && o.sc66.st !== 'fall' && !Q.pass && !(s.post && s.post.toasts && s.post.toasts.some(z => z.fried === s.t)); },          // but he is not waterproof
    tick(s, Q, t) {
      for (const o of Q.scoops) {
        const S = o.sc66; if (o.dead) continue; if (S.st === 'fall') { if (!o.out && t - S.t > 0.15 && footing(o)) { Q.pass = 1; s.hurt(o, 99, true, 'fell'); Q.pass = 0; } continue; }
        const feet = S.y - o.h / 2, [lo, hi] = o.spec.beat66, can = Q.cans.reduce((a, c) => !a || abs(c.x - o.spec.can66) < abs(a.x - o.spec.can66) ? c : a, null), hole = (Q.boards || []).filter(z => z.dead && abs(z.y + 0.09 - feet) < 0.3), cut = x => hole.some(z => (z.x - S.x) * (x - z.x) > 0 || abs(x - z.x) < z.w / 2), go = x => { const d = x - S.x, v = o.spec.v66 * (o.spec.lazy66 && S.st === 'carry' ? 0.55 : 1); S.way = sign(d) || S.way; if (abs(d) < v * STEP) { S.x = x; return true; } S.x += sign(d) * v * STEP; S.step = (S.step || 0) + v * STEP; return false; };
        if (S.st === 'idle' || S.st === 'home') { let best = null; if (s.shots) for (const q of s.items) { if (q.k !== 'deuce' || q.dead || q.held66 || q.binned || q.pipe7 || speed(q) > 0.35) continue; const p = pos(q); if (p.x < lo || p.x > hi || abs(p.y - q.h / 2 - feet) > 0.35 || cut(p.x)) continue; if (!best || abs(p.x - S.x) < abs(pos(best).x - S.x)) best = q; } if (best) { S.st = 'fetch'; S.q = best; S.t = t; say(s, 'sniff66', o); } else if (S.st === 'home' && go(S.home)) S.st = 'idle'; }
        else if (S.st === 'fetch') { const q = S.q; if (q.dead || q.pipe7) S.st = 'home'; else { const x = pos(q).x; if (go(x - sign(x - S.x || S.way) * 0.72) || abs(x - S.x) < 0.75) { S.st = 'scoop'; S.t = t; say(s, 'scoop66', o); } } }
        else if (S.st === 'scoop') { if (t - S.t > 0.32) { const q = S.q; if (q.dead) S.st = 'home'; else { q.held66 = o; q.body.setActive(false); S.st = 'carry'; S.t = t; } } }
        else if (S.st === 'carry') { if (go(can.x + sign(S.x - can.x || 1) * 0.95)) { S.st = 'dump'; S.t = t; } }
        else if (S.st === 'dump') { if (t - S.t > (o.spec.lazy66 ? 1.2 : 0.3)) { const q = S.q; q.binned = 1; q.held66 = null; away(s, q); can.n66++; can.fullT = t; s.stat.binned = (s.stat.binned || 0) + 1; say(s, 'bin66', can, { n: can.n66 }); const by = [].concat(can.spec.by || [])[can.n66 - 1]; if (by) call(s, by, t); awake(s); S.q = null; S.st = 'home'; } }
        if (S.st === 'carry') for (const z of Q.boards || []) if (!z.dead && !z.crackT && abs(z.y + 0.09 - feet) < 0.3 && abs(S.x - z.x) < z.w / 2 - 0.15) { z.crackT = t; say(s, 'creak66', z); }
        if ((Q.boards || []).some(z => z.dead && abs(z.y + 0.09 - feet) < 0.3 && abs(S.x - z.x) < z.w / 2 + 0.1)) { const q = S.q; if (q && q.held66) { q.held66 = null; q.body.setActive(true); q.body.setAwake(true); } S.st = 'fall'; S.t = t; o.body.setGravityScale(1); o.body.setFixedRotation(false); o.body.setAngularVelocity(-S.way * 1.5); o.body.setAwake(true); say(s, 'whoa66', o); continue; }
        o.body.setTransform(V(S.x, S.y), 0); o.body.setLinearVelocity(V(0, 0)); o.x = S.x; if (S.q && S.q.held66 === o) { S.q.body.setTransform(V(S.x + S.way * 0.72, feet + 0.55), S.way * -0.25); S.q.body.setLinearVelocity(V(0, 0)); }
      }
    },
    busy: (s, Q) => Q.scoops.some(o => !o.dead && !o.out && o.sc66.st !== 'idle')
  });

  /* cisterns */
  SWITCH.pull66 = SWITCH.wheel66 = 1;
  part('cisterns', {
    set(s, Q) { Q.tanks = s.items.filter(o => o.style === 'tank66'); for (const h of s.items) if (h.style === 'pull66') h.of66 = s.items[h.spec.tank]; for (const o of Q.tanks) { o.D66 = o.spec.flush; o.full66 = 1; o.wet66 = 0; o.wave66 = null; } return Q.tanks.length > 0; },
    knock(s, Q, o, by) { if (o.type === 'bot' && !o.home && !(by && by.type === 'bunny')) { const y = pos(o).y; return Q.tanks.some(z => y > z.D66.floor - 1.3 && y < z.D66.floor + 2); } },          // being washed away does not hurt. Arriving does
    pulled(s, Q, h, t) { const o = h.of66; if (!o) return; if (o.full66 < 1 || o.wave66) { o.full66 = 0; o.gurgleT = t; s.stat.gurgles = (s.stat.gurgles || 0) + 1; say(s, 'gurgle66', o); return; } o.full66 = 0; o.flushT = t; s.stat.flushes = (s.stat.flushes || 0) + 1; o.wave66 = { t, x: o.D66.x0, far: o.wet66 > 0 }; say(s, 'flush66', o, { far: o.wet66 > 0 ? 1 : 0 }); awake(s); },
    tick(s, Q, t) {
      for (const o of Q.tanks) {
        const D = o.D66, W = o.wave66; if (!W && o.full66 < 1 && t - (o.gurgleT || -9) > 0.6) { o.full66 = min(1, o.full66 + STEP / D.fill); if (o.full66 === 1) say(s, 'refill66', o); }
        const leaky = D.leak !== undefined && !s.items.some(q => !q.dead && !q.fixed && (q.k === 'deuce' || q.k === 'ball7' || q.k === 'heap7') && !q.pipe7 && !q.held66 && abs(pos(q).x - D.leak) < 0.6 && abs(pos(q).y - q.h / 2 - D.dipy) < 0.5); o.leaky66 = leaky;
        if (!W && o.wet66 > 0) { o.wet66 = max(0, o.wet66 - STEP / (leaky ? 1.2 : D.hold)); if (!o.wet66) say(s, 'dry66', o); }
        for (const q of s.bots.slice()) { if (q.dead || q.out || q.home) continue; const p = pos(q); if (p.x > D.end - 1.8 && p.y < D.floor - 1.5) { s.stat.flushed = (s.stat.flushed || 0) + 1; say(s, 'gone66', q); s.hurt(q, 99, true, 'flushed'); } }
        if (!W) continue; W.x += D.v * STEP; const stop = W.far ? D.end : D.dip; for (const l of [s.items, s.bots, s.bunnies]) for (const q of l) { if (q.dead || q.fixed || q.still || q.pin || q.inside || q.home || q.pipe7 || q.held66 || q.k === 'pad7' || q.k === 'deuce') continue; const p = pos(q), v = vel(q); if (p.x < D.x0 - 0.4 || p.x > min(W.x, stop) || p.y < D.floor - 1.4 || p.y > D.floor + 1.5) continue; q.body.setAwake(true); const up = W.far && D.hump !== undefined && abs(p.x + 0.6 - D.hump) < 1.1; const u = W.far ? D.v * 0.92 : D.v * clamp((D.dip + 0.9 - p.x) / 1.8, 0, 0.92); q.body.setLinearVelocity(V(W.far ? max(v.x, u) : v.x > u ? v.x + (u - v.x) * 0.2 : u, up ? max(v.y, 3.2) : v.y)); q.body.setAngularVelocity(q.body.getAngularVelocity() * 0.9); }
        if (W.x > stop + 1.5 + (W.far ? D.v * 1.6 : 0)) { o.wave66 = null; o.wet66 = 1; if (!W.far) say(s, 'dip66', o, { x: D.dip }); }
      }
    },
    busy: (s, Q) => Q.tanks.some(o => o.wave66)
  });
  X.press.pull66 = (s, o, t) => { const by = ringer(o); if (!by || t - (o.pullT || -9) < 0.3) return; (by.rang66 = by.rang66 || {})[o.id] = 1; o.pullT = t; say(s, 'chain66', o); if (s.mail66) each(s, 'pulled', o, t); };

  X.press.wheel66 = (s, o, t) => { const by = ringer(o), p = o.of66; if (!by || !p || t - (o.turnT || -9) < 0.3) return; (by.rang66 = by.rang66 || {})[o.id] = 1; o.turnT = t; p.on66 = p.on66 ? 0 : 1; say(s, 'wheel66', o, { on: p.on66 }); };

  /* the Fatberg. Soap takes him down a size, twice, and then he can be flushed. Whatever else touches him stays there, and he puts it on again */
  const FAT66 = [3.4, 2.7, 2.0];
  part('fatberg', {
    set(s, Q) { Q.pipes = s.items.filter(o => o.style === 'grease66'); for (const o of Q.pipes) { o.on66 = 1; o.q66 = 0; o.dropT = 0; } for (const h of s.items) if (h.style === 'wheel66') h.of66 = s.items[h.spec.pipe]; Q.fats = s.bots.filter(o => o.k === 'fat66'); for (const o of Q.fats) { o.ft66 = { n: 0, x: o.x, foot: o.y - o.h / 2, st: 'sit', t: -9 }; o.w0 = o.w; o.body.setGravityScale(0); o.body.setFixedRotation(true); } return Q.fats.length > 0; },
    knock(s, Q, o, by, J) { const f = o.k === 'fat66' ? o : by && by.k === 'fat66' ? by : null, u = f === o ? by : o; if (!f) return; if (f.ft66.st === 'go') return f === o; if (u && !u.dead && (u.k === 'soap66' || u.type === 'bunny' && !u.sling || u.k === 'deuce') && !u.fat66) { u.fat66 = 1; Q.todo.push(() => feed66(s, Q, f, u)); } return true; },
    hurt(s, Q, o) { return o.k === 'fat66' && !Q.pass; },
    tick(s, Q, t) {
      for (const o of Q.fats) {
        const F = o.ft66; if (o.dead || o.out) continue; const W = (Q.tanks || []).map(z => z.wave66 && { z, W: z.wave66 }).find(q => q && q.W.x > F.x - o.w / 2 && q.W.x < F.x + 3);
        if (F.st === 'sit') { if (W && !W.W.met66) { W.W.met66 = 1; if (F.n >= 2) { F.st = 'go'; F.t = t; F.z = W.z; say(s, 'loose66', o); } else { W.W.x = 99; s.stat.blocked66 = (s.stat.blocked66 || 0) + 1; F.t = t; say(s, 'block66', o); } } }
        else { F.x += 5 * STEP; const D = F.z.D66; if (F.x > D.end - 0.6) { F.vy = (F.vy || 0) - s.g * STEP; F.foot += F.vy * STEP; if (F.foot < D.floor - 1.7) { say(s, 'gone66', o); Q.pass = 1; s.hurt(o, 99, true, 'flushed'); Q.pass = 0; if (!o.out && !o.dead) s.knockOut(o); continue; } } }
        o.body.setTransform(V(F.x, F.foot + o.h / 2), 0); o.body.setLinearVelocity(V(0, 0)); o.x = F.x; o.y = F.foot + o.h / 2;
      }
      if (s.shots) for (const p of Q.pipes) {          // the lump swells at the end of the pipe, and then it falls
        if (!p.on66) p.q66 = max(0, p.q66 - 2 * STEP); else if ((p.q66 += STEP / p.spec.every) >= 1) { p.q66 = 0; p.dropT = t; }
        if (!p.dropT) continue; const f = Q.fats.find(o => !o.dead && !o.out && o.ft66.st === 'sit' && abs(o.ft66.x - p.x) < o.w / 2), y = p.y - p.h / 2, foot = f ? f.ft66.foot + f.h : p.spec.floor || 0; if (y - s.g * (t - p.dropT) ** 2 / 2 > foot) continue;
        p.dropT = 0; say(s, 'drip66', p, { x: p.x, y: foot, n: f ? f.ft66.n : -1 }); if (f && f.ft66.n > 0) { const F = f.ft66; F.n--; F.fatT = t; f.hp += 12; resize66(s, f); say(s, 'grow66', f); }
      }
    },
    busy: (s, Q) => Q.fats.some(o => !o.out && !o.dead && o.ft66.st === 'go')
  });
  function resize66(s, o) { const w = FAT66[o.ft66.n], f = o.body.getFixtureList(); if (f) o.body.destroyFixture(f); o.w = o.h = w; X.shape.fat66(o.body, { density: 1.2, friction: 0.9 }, w, w); }
  function feed66(s, Q, o, u) { if (o.out || o.dead || u.dead) return; const F = o.ft66, p = pos(u); if (u.k === 'soap66') { if (F.n >= 2) return; F.n++; F.sudT = s.t; s.stat.soaped = (s.stat.soaped || 0) + 1; say(s, 'suds66', o, { x: p.x, y: p.y, n: F.n }); away(s, u); resize66(s, o); Q.pass = 1; s.hurt(o, 12, true, 'soap'); Q.pass = 0; } else { say(s, 'gulp66', o, { x: p.x, y: p.y, k: u.k }); if (u.type === 'bunny') s.drop(u, true); else away(s, u); s.stat.fattened = (s.stat.fattened || 0) + 1; if (F.n > 0) { F.n--; F.fatT = s.t; o.hp += 12; resize66(s, o); say(s, 'grow66', o); } } }

  /* the fan */
  part('fans', {
    set(s, Q) { Q.fans = s.items.filter(o => o.style === 'fan66'); for (const f of Q.fans) { f.on66 = f.spec.on66; f.onT = -9; } return Q.fans.length > 0; },
    call(s, Q, by, t) { for (const f of Q.fans) if (f.spec.by === by) { f.on66 = f.on66 ? 0 : 1; f.onT = t; say(s, 'fan66', f, { on: f.on66 }); } },
    tick(s, Q, t) {
      for (const f of Q.fans) { if (!f.on66) continue; const near = q => { const p = pos(q); return p.x > f.x + 0.2 && p.x < f.x + 1.5 && abs(p.y - f.y) < f.h / 2; }, hit = s.items.find(q => q.k === 'deuce' && !q.dead && !q.held66 && !q.pipe7 && near(q)) || s.bots.find(o => o.k === 'pooper66' && !o.dead && !o.out && o.sc66 && o.sc66.st === 'fall' && near(o)); if (!hit) continue;
        const p = pos(hit); s.stat.splats = (s.stat.splats || 0) + 1; f.splatT = t; say(s, 'splat66', f, { x: p.x, y: p.y, far: f.spec.far, h: f.h }); if (hit.type === 'item') away(s, hit); else { Q.pass = 1; s.hurt(hit, 99, true, 'splat'); Q.pass = 0; if (!hit.dead) hit.body.setLinearVelocity(V(11, 3)); for (const q of s.items.slice()) if (q.k === 'deuce' && !q.dead && near(q)) away(s, q); }
        for (const o of s.bots.slice()) { if (o.dead || o.out || o === hit) continue; const q = pos(o); if (q.x < f.x || q.x > f.spec.far || abs(q.y - f.y) > f.h / 2 + 0.6) continue; let free = true; for (const z of s.items) if ((z.style === 'slider' || z.style === 'sash66') && z.body.isActive() && z.x > f.x && z.x < q.x && abs(z.body.getPosition().y - q.y) < z.h / 2 + 0.2) free = false; if (!free) continue; o.browned66 = t; s.stat.browned = (s.stat.browned || 0) + 1; o.body.setAwake(true); s.hurt(o, 99, true, 'splat'); if (!o.dead) o.body.setLinearVelocity(V(4.5, 3)); } }
    }
  });

  /* blue balls */
  const poke = (s, by, t) => { const o = s.items.find(q => q.style === 'plunger' && (q.spec.by || '') === by); if (o) { o.pressT = t; o.down = !o.down; s.stat.pressed = 1; s.stat.plunged = (s.stat.plunged || 0) + 1; s.events.push({ e: 'plunge', x: o.x, y: o.y, by, id: o.id }); } call(s, by, t); };
  part('cradles', {
    set(s, Q) { Q.cradles = s.items.filter(o => o.style === 'cradle66'); for (const o of Q.cradles) { o.C66 = { ...o.spec.cradle, run: null, balls: s.items.filter(q => q.k === 'blue66' && q.spec.blue[0] === o.spec.cradle.id) }; for (const q of o.C66.balls) q.cr66 = o; } return Q.cradles.length > 0; },
    knock(s, Q, o, by, J) { if (o.k !== 'blue66' || !by || by.type !== 'bunny' || J < 1.2) return; const C = o.cr66.C66, i = o.spec.blue[1], v = by.v66 || [1, 0], side = v[0] > 0 ? 1 : -1; if (s.t - (o.clackT || -9) > 0.3) { o.clackT = s.t; say(s, 'tick66', o); } if (C.run && C.run.k < 2 || hypot(v[0], v[1]) < 5 || i !== (side > 0 ? 0 : C.n - 1)) return; const m = by.body.getMass() >= 2 ? 2 : 1; Q.todo.push(() => { if (C.run && C.run.k < 2) return; for (const z of C.balls) { const i = z.spec.blue[1]; z.body.setTransform(V(C.x0 + i, C.y), 0); z.ang66 = 0; z.off66 = false; } C.run = { t: s.t, side, m, A: C.amp, k: 0, hit: 0 }; s.stat.swings = (s.stat.swings || 0) + 1; say(s, 'clack66', C.balls[side > 0 ? C.n - 1 : 0], { m }); }); },
    tick(s, Q, t) {
      for (const o of Q.cradles) {
        const C = o.C66, R = C.run; if (!R) continue; const half = 2.1 * sqrt(C.L / s.g), q = (t - R.t) / half, a = R.A * sin(PI * min(q, 1)) * R.side;
        C.balls.forEach((z, i) => { const out = R.side > 0 ? i >= C.n - R.m : i < R.m, g = out ? a : 0, x = C.x0 + i + sin(g) * C.L, y = C.y + (1 - cos(g)) * C.L; z.ang66 = g; if (out || z.off66) { z.body.setTransform(V(x, y), -g); z.off66 = out; } if (out) for (const b of s.bots) { if (b.dead || b.out) continue; const p = pos(b); if (hypot(max(0, abs(p.x - x) - b.w / 2), max(0, abs(p.y - y) - b.h / 2)) < 0.52 && abs(g) > 0.12) { say(s, 'balls66', b); s.stat.balls66 = (s.stat.balls66 || 0) + 1; b.body.setAwake(true); s.hurt(b, 99, true, 'balls'); b.body.setLinearVelocity(V(R.side * 7, 3)); } } });
        if (q >= 0.42 && !R.hit) { R.hit = 1; if (R.k === 0 || R.k === 1) { const L = R.side > 0 ? C.calls : C.back; for (let j = 0; j < R.m; j++) if (L[j]) poke(s, L[j], t); } }
        if (q >= 1) { if (++R.k > 5) { C.run = null; continue; } R.t = t; R.side *= -1; R.A *= 0.72; R.hit = 0; say(s, 'clack66', C.balls[R.side > 0 ? C.n - 1 : 0], { m: R.m, k: R.k }); }
      }
    },
    busy: (s, Q) => Q.cradles.some(o => o.C66.run && o.C66.run.k < 2)
  });

  /* the alligator */
  part('gators', {
    set(s, Q) { Q.gators = s.items.filter(o => o.k === 'gator66'); for (const o of Q.gators) o.gt66 = { way: o.spec.way66, st: 'wait', t: -9 }; return Q.gators.length > 0; },
    knock(s, Q, o, by) { if (o.type === 'bot' && !o.home && by && by.type !== 'bunny' && by.k !== 'ball7') { const p = pos(o); return Q.gators.some(g => abs(p.x - g.x) < 4.2 && p.y < g.y + 2.6); } },          // down there it is soft
    tick(s, Q, t) {
      for (const g of Q.gators) {
        const G = g.gt66, y0 = g.y - g.h / 2; if (G.st === 'chew' && t - G.t > 1.4 || G.st === 'spit' && t - G.t > 0.8) G.st = 'wait'; if (G.st === 'yuck' && t - G.t > 0.9) { G.st = 'turn'; G.t = t; G.from = G.way; G.way *= -1; s.stat.turned = (s.stat.turned || 0) + 1; say(s, 'turn66', g, { way: G.way }); } if (G.st === 'turn' && t - G.t > 0.7) G.st = 'wait';
        for (const q of s.bots) { if (q.dead || q.out || q.home) continue; const p = pos(q); if (abs(p.x - g.x) < 1.45 && p.y > g.y && abs(p.y - q.h / 2 - g.y - g.h / 2) < 0.4) { q.body.setAwake(true); q.body.setLinearVelocity(V((q.nb66 ? q.nb66.g : sign(p.x - g.x) || 1) * 2.8, vel(q).y)); } }          // nobody can stand on his back
        if (G.st !== 'wait' || !s.shots) continue; let best = null; const near = q => { const p = pos(q), d = (p.x - g.x) * G.way; return p.x > g.spec.pit66[0] && p.x < g.spec.pit66[1] && d > 0.9 && d < (q.k === 'ball7' ? 6.4 : 5.5) && p.y > y0 - 0.6 && p.y - (q.r || q.h / 2) < y0 + 1.1; };
        for (const q of s.items) if (!q.fixed && !q.still && !q.dead && !q.pipe7 && (q.k === 'deuce' || q.k === 'ball7' && !q.bit66) && near(q)) { best = q; break; } if (!best) for (const q of s.bots) if (!q.dead && !q.out && !q.home && near(q)) { best = q; break; } if (!best) for (const q of s.bunnies) if (bun(q) && !q.spat66 && near(q)) { best = q; break; } if (!best) continue;
        G.t = t; G.what = best.k; const p = pos(best); if (best.type === 'bot') { G.st = 'chew'; s.stat.eaten66 = (s.stat.eaten66 || 0) + 1; say(s, 'crunch66', g, { x: p.x, y: p.y }); Q.pass = 1; s.hurt(best, 99, true, 'eaten'); Q.pass = 0; if (!best.dead) s.kill(best, null, true); }
        else if (best.k === 'deuce') { G.st = 'yuck'; away(s, best); say(s, 'yuck66', g, { x: p.x, y: p.y }); } else if (best.k === 'ball7') { G.st = 'toothless'; best.bit66 = 1; say(s, 'teeth66', g, { x: p.x, y: p.y }); best.body.setLinearVelocity(V(G.way * 3, 4)); } else { G.st = 'spit'; best.spat66 = 1; best.body.setLinearVelocity(V(-6, 12)); best.body.setAwake(true); say(s, 'spit66', g, { x: p.x, y: p.y }); }
      }
    },
    busy: (s, Q) => Q.gators.some(g => g.gt66.st !== 'wait' && g.gt66.st !== 'toothless')
  });

  /* the neighbors */
  part('neighbors', {
    set(s, Q) { Q.folks = s.bots.filter(o => o.k === 'neigh66'); Q.lamps = s.items.slice(); for (const o of Q.folks) { const d = s.items[o.spec.door66]; o.nb66 = { st: 'in', t: 0, door: d, x: o.x, y: o.y, home: o.x, open: 0, way: o.spec.way66, g: o.spec.way66 }; d.who66 = o; o.body.setGravityScale(0); o.body.setFixedRotation(true); } if (Q.folks.length > 1) s.world.on('pre-solve', c => { if (c.getFixtureA().getBody().getUserData().nb66 && c.getFixtureB().getBody().getUserData().nb66) c.setEnabled(false); }); return Q.folks.length > 0; },
    knock(s, Q, o, by, J) { if (o.k === 'neigh66' && o.nb66 && o.nb66.st !== 'slip') { if (by && by.body && J > 1.2 && s.t - (o.clangT || -9) > 0.3) { o.clangT = s.t; say(s, 'clang66', o); } return true; } },
    hurt(s, Q, o) { return o.k === 'neigh66' && o.nb66 && o.nb66.st !== 'slip' && !Q.pass; },
    call(s, Q, by, t) { for (const o of Q.folks) { const N = o.nb66; if (o.dead || o.out || N.st !== 'in' || N.door.spec.by !== by) continue; N.st = 'ring'; N.t = t; } },
    tick(s, Q, t) {
      for (const o of Q.folks) {
        const N = o.nb66, d = N.door, g = N.g; if (o.dead) continue; if (N.st === 'slip') { const f = !o.out && t - N.t > 0.25 && footing(o); if (f && !f.nb66 && !(Q.gators && Q.gators.some(z => pos(o).x > z.spec.pit66[0] && pos(o).x < z.spec.pit66[1] && pos(o).y < z.y + 2))) { Q.pass = 1; s.stat.slipped = (s.stat.slipped || 0) + 1; s.hurt(o, 99, true, 'slipped'); Q.pass = 0; } continue; } if (o.out) continue;
        const feet = N.y - o.h / 2, L = s.items.filter(q => q.k === 'deuce' && !q.dead && !q.held66 && !q.pipe7 && (pos(q).x - d.x) * g > 0 && (pos(q).x - d.x) * g < o.spec.porch + 0.1 && abs(pos(q).y - q.h / 2 - feet) < 0.4 && speed(q) < 1), lit = d.spec.lamp === undefined || !Q.lamps[d.spec.lamp].dead;
        if (N.st === 'ring' && t - N.t > 0.45) { if (d.spec.peep && lit && L.length) { N.st = 'no'; N.t = t; s.stat.peeped = (s.stat.peeped || 0) + 1; say(s, 'peep66', o, { x: d.x }); } else { N.st = 'out'; N.t = t; d.open66 = t; d.body.setActive(false); say(s, 'door66', o, { x: d.x, open: 1 }); awake(s); } }
        else if (N.st === 'no' && t - N.t > 1.2) N.st = 'in';
        else if (N.st === 'out') { N.way = g; if (t - N.t > 0.25) N.x += g * 2.2 * STEP; const q = L.find(q => abs(pos(q).x - N.x) < 0.92); if (q) { N.st = 'slip'; N.t = t; say(s, 'slip66', o); o.body.setGravityScale(1); o.body.setFixedRotation(false); o.body.setAwake(true); o.body.setTransform(V(N.x, N.y + 0.05), 0); o.body.setLinearVelocity(V(g * 4.2, 4.4)); o.body.setAngularVelocity(-g * 7); q.body.setAwake(true); q.body.setLinearVelocity(V(g, 1.5)); continue; } if ((N.x - d.x) * g > o.spec.porch - 0.95) { N.st = 'look'; N.t = t; say(s, 'hello66', o); } }
        else if (N.st === 'look' && t - N.t > 1.5) { N.st = 'back'; N.way = -g; }
        else if (N.st === 'back') { N.x -= g * 2.2 * STEP; if ((N.x - N.home) * g <= 0) { N.x = N.home; N.st = 'in'; N.way = g; d.shutT = t; d.open66 = 0; d.body.setActive(true); say(s, 'door66', o, { x: d.x, open: 0 }); } }
        o.body.setTransform(V(N.x, N.y), 0); o.body.setLinearVelocity(V(0, 0)); o.x = N.x;
      }
    },
    busy: (s, Q) => Q.folks.some(o => !o.dead && !o.out && o.nb66.st !== 'in')
  });

  /* holes that go by size */
  part('sizes', {
    set(s, Q) { Q.holes = s.items.filter(o => o.style === 'hole66'); return Q.holes.length > 0; },
    tick(s, Q, t) { for (const q of s.items) { if (q.k !== 'heap7' || q.dead || q.pipe7) continue; const p = pos(q), v = vel(q); for (const h of Q.holes) { if (abs(p.x - h.x) > h.w / 2 + 0.05 || abs(p.y - q.r - h.y) > 0.6) continue; if (q.r * 2 < h.w) { q.body.setLinearVelocity(V(v.x * 0.86 + (h.x - p.x) * 0.5, v.y)); if (!q.fits66) { q.fits66 = h; h.got66 = (h.got66 || 0) + 1; s.stat.sizes = Q.holes.filter(z => z.got66).length; say(s, 'plop66', q, { n: q.size || 0 }); } } else if (v.x < 2.6) q.body.setLinearVelocity(V(2.6, v.y)); } } }
  });

  /* plates that come down a step at a time */
  const goal66 = o => max((o.spec.piston.foot || 0) + o.h / 2, o.top66 - o.spec.piston.step * (o.can66.n66 || 0));          // never through the floor. top66: where it began, because o.y goes along with it in the page
  part('pistons', {
    set(s, Q) { Q.pistons = s.items.filter(o => o.k === 'piston66'); for (const o of Q.pistons) { o.can66 = s.items[o.spec.piston.can]; o.top66 = o.y66 = o.y; } return Q.pistons.length > 0; },
    tick(s, Q, t) { for (const o of Q.pistons) { const to = goal66(o); if (o.y66 - to < 1e-4) continue; o.y66 = max(to, o.y66 - 1.6 * STEP); o.goT = t; o.body.setTransform(V(o.x, o.y66), 0); for (const b of s.bots) { if (b.dead || b.out) continue; const p = pos(b); if (abs(p.x - o.x) < o.w / 2 + b.w * 0.25 && p.y < o.y66 && p.y + b.h * 0.42 > o.y66 - o.h / 2) { b.body.setAwake(true); s.stat.squeezed = (s.stat.squeezed || 0) + 1; say(s, 'squish66', b); s.hurt(b, 99, true, 'squeezed'); } } } },
    busy: (s, Q) => Q.pistons.some(o => o.y66 - goal66(o) > 1e-3)
  });

  /* a pile on a lift does not sag before somebody has thrown something */
  part('hushed', {
    set(s, Q) { Q.pile = []; for (const o of s.items) if (o.k === 'pad7' && o.pad) { const L = o.spec.pad.load || [0, 0, 0, 0]; Q.pile.push(o, ...s.items.filter((q, i) => i >= L[0] && i < L[1] && !q.fixed), ...s.bots.slice(L[2], L[3])); } return Q.pile.length > 0; },
    tick(s, Q) { if (s.shots) return; for (const o of Q.pile) if (!o.dead && o.body.isAwake()) { o.body.setLinearVelocity(V(0, 0)); o.body.setAngularVelocity(0); o.body.setAwake(false); } }
  });

  /* ==================== at the fair ==================== */
  /* the Juggler */
  part('jugglers', {
    set(s, Q) { Q.jugs = s.bots.filter(o => o.k === 'juggle66'); for (const o of Q.jugs) { o.jg66 = { L: o.spec.own66.map(i => ({ o: s.items[i], own: 1, t: -9 })), a: 0, st: 'go', x: o.x, y: o.y }; for (const e of o.jg66.L) { e.o.held66 = o; e.o.body.setActive(false); } o.body.setGravityScale(0); o.body.setFixedRotation(true); } return Q.jugs.length > 0; },
    knock(s, Q, o, by) { return o.k === 'juggle66' && o.jg66 && o.jg66.st === 'go'; },
    hurt(s, Q, o) { return o.k === 'juggle66' && o.jg66 && o.jg66.st === 'go' && !Q.pass; },
    tick(s, Q, t) {
      for (const o of Q.jugs) {
        const J = o.jg66; if (o.dead || o.out || J.st !== 'go') continue; o.body.setTransform(V(J.x, J.y), 0); o.body.setLinearVelocity(V(0, 0)); const cx = J.x, cy = J.y + o.h / 2 + 0.85; if (s.shots) J.a += STEP * 3.4;
        const catchIt = q => { if (q.dead || q.held66 || q.inside || q.pipe7 || t - (q.toss66 || -9) < 1.2) return; const p = pos(q); if (hypot((p.x - cx) / 1.15, (p.y - cy + 0.5) / 1.6) > 1) return; q.held66 = o; if (q.type === 'bunny') { q.inside = o; q.used = true; s.unstick(q); if (q.touchT < 0) q.touchT = t; } q.body.setActive(false); J.L.push({ o: q, t }); s.stat.juggled = (s.stat.juggled || 0) + 1; say(s, 'catch66', o, { n: J.L.length }); };
        for (const q of s.bunnies) if (!q.sling && !q.dead) catchIt(q); for (const q of s.items) if (!q.fixed && !q.still && !q.pin && (q.k === 'ball7' || q.k === 'deuce' || q.k === 'mass66') && speed(q) > 1.5) catchIt(q);
        J.L = J.L.filter(e => !e.o.dead); J.L.forEach((e, i) => { const a = J.a + i * TAU / J.L.length, x = cx + cos(a) * 0.95, y = cy + sin(a) * 0.75 + 0.1; e.o.body.setTransform(V(x, y), a); if (e.o.type === 'bunny') { e.o.x = x; e.o.y = y; e.o.restT = 0; } });
        const let66 = (e, vx, vy) => { const q = e.o; q.held66 = null; if (q.type === 'bunny') q.inside = null; q.toss66 = t; q.body.setActive(true); q.body.setAwake(true); q.body.setBullet(true); q.body.setLinearVelocity(V(vx, vy)); };
        if (J.L.length > o.spec.cap66) { J.st = 'oops'; s.stat.dropped66 = (s.stat.dropped66 || 0) + J.L.length; say(s, 'oops66', o, { n: J.L.length }); J.L.forEach((e, i) => { const p = pos(e.o); let66(e, (p.x - cx) * 1.6, 1.5); }); J.L = []; o.body.setGravityScale(1); o.body.setFixedRotation(false); Q.pass = 1; s.hurt(o, 99, true, 'overload'); Q.pass = 0; awake(s); continue; }
        const old = J.L.find(e => !e.own && t - e.t > o.spec.hold66); if (old) { J.L.splice(J.L.indexOf(old), 1); const p = V(J.x + 0.9, cy + 0.3); old.o.body.setTransform(p, 0); let66(old, o.spec.toss66[0], o.spec.toss66[1]); say(s, 'toss66', o, { n: J.L.length }); }
      }
    },
    busy: (s, Q) => Q.jugs.some(o => !o.out && !o.dead && o.jg66.L.some(e => !e.own))
  });

  /* the Great Ballsini */
  part('ballsini', {
    set(s, Q) {
      const z = Q.gun66 = s.items.find(o => o.style === 'gun66'); if (!z) return false; const D = z.spec.show, o = Q.star66 = s.bots.find(q => q.k === 'balls66'), g = Q.act66 = { ...D, bill: D.bill.map(k => ({ k, off: 0 })), i: -1, st: 'in', t: -9, shots: 0, a: 0.9, o, drum: s.bots[D.drum], mat: s.items.find(q => q.k === 'mat66'), knot: s.items.find(q => q.k === 'knot66'), net: s.items.find(q => q.style === 'net66'), tub: s.items.find(q => q.style === 'tub66'), N: D.net, U: D.tub }; o.body.setActive(false); o.body.setGravityScale(0); o.show66 = g; z.show66 = g; this.sit(g); return true;
    },
    sit(g) { const o = g.o, L = 1.55; o.a66 = g.a - PI / 2; o.body.setTransform(V(g.x + cos(g.a) * L, g.y + sin(g.a) * L), o.a66); o.x = g.x + cos(g.a) * L; o.y = g.y + sin(g.a) * L; },
    hurt(s, Q, o) { return o === Q.star66 && !Q.pass; },
    knock(s, Q, o, by, J) { const g = Q.act66; if (o === Q.star66) return true; if (o === g.knot && !g.loose && by && by.type === 'bunny' && J > 0.3) { g.loose = s.t; s.stat.spoiled66 = (s.stat.spoiled66 || 0) + 1; say(s, 'untie66', o); o.gone66 = s.t; Q.todo.push(() => o.body.setActive(false)); } if (o === g.mat && !g.down && by && by.type === 'bunny') { if (by.body.getMass() >= 2 && J > 0.8) { g.down = s.t; s.stat.spoiled66 = (s.stat.spoiled66 || 0) + 1; say(s, 'flop66', o); o.gone66 = s.t; Q.todo.push(() => o.body.setActive(false)); } else if (s.t - (o.clangT || -9) > 0.3) { o.clangT = s.t; say(s, 'soft66', o); } } },
    tick(s, Q, t) {
      const g = Q.act66, o = g.o; if (o.dead || o.out) return;
      if (!g.dirty) { const q = s.items.find(q => q.k === 'deuce' && !q.dead && !q.held66 && pos(q).x > g.U[0] && pos(q).x < g.U[1] && pos(q).y < g.U[2]); if (q) { g.dirty = t; s.stat.spoiled66 = (s.stat.spoiled66 || 0) + 1; say(s, 'dirty66', q); } }
      const b = s.last, k = g.st === 'in' ? 0 : t - g.t, from = a => [g.x + cos(a) * 1.55, g.y + sin(a) * 1.55], at = (x, y, a) => { o.body.setTransform(V(x, y), a); o.a66 = a; o.x = x; o.y = y; };
      if (g.st === 'in') {
        this.sit(g); if (g.shots >= s.shots || !(!b || b.dead || b.inside || b.touchT >= 0 && (t - b.touchT > 1.7 || t - b.touchT > 0.6 && speed(b) < 1.4) || t - b.born > 3.6)) return; g.shots = s.shots;
        if (g.drum.out || g.drum.dead) { if (!g.sulk) { g.sulk = t; say(s, 'sulk66', o); } return; } do g.i = (g.i + 1) % g.bill.length; while (g.bill[g.i].off); const what = g.act = g.bill[g.i].k, h = 0.8; g.from = g.a;
        const T = what === 'wall' ? 0.62 : what === 'net' ? 1.5 : 2, to = what === 'wall' ? [g.mat.x - (g.down ? -0.25 : 0.3) - h, 2.1] : what === 'net' ? [(g.N[0] + g.N[1]) / 2, g.N[2] + h] : g.dirty ? [g.U[1] + 1.1, h] : [(g.U[0] + g.U[1]) / 2, h + 0.2]; let a = 0.9; for (let n = 0; n < 6; n++) { const [x0, y0] = from(a); g.v = [(to[0] - x0) / T, (to[1] - y0) / T + s.g * T / 2]; a = atan2(g.v[1], g.v[0]); } g.T = T; g.aim = a; g.st = 'drum'; g.t = t; say(s, 'drum66', g.drum, { act: what }); return;
      }
      if (g.st === 'drum') { const e = min(1, k / 0.9); g.a = g.from + (g.aim - g.from) * e * e * (3 - 2 * e); this.sit(g); if (k > 1.25) { if (g.drum.out || g.drum.dead) { g.st = 'in'; return; } g.st = 'fly'; g.t = t; g.p0 = from(g.a); g.kickT = t; s.stat.acts66 = (s.stat.acts66 || 0) + 1; say(s, 'cannon66', o, { a: g.a }); } }
      else if (g.st === 'fly') { const e = min(k, g.T), x = g.p0[0] + g.v[0] * e, y = g.p0[1] + g.v[1] * e - s.g * e * e / 2; at(x, y, atan2(g.v[1] - s.g * e, g.v[0]) - PI / 2); if (k >= g.T) { const bad = g.act === 'wall' ? g.down : g.act === 'net' ? g.loose : g.dirty; g.t = t; g.p0 = [x, y]; if (g.act === 'net' && bad) { g.st = 'through'; say(s, 'through66', o); } else this.land(s, Q, g, bad, t); } }
      else if (g.st === 'through') { const y = g.p0[1] - 3 * k - s.g * k * k / 2; if (y <= 0.8) { at(g.p0[0], 0.8, PI); g.p0 = [g.p0[0], 0.8]; this.land(s, Q, g, 1, t); } else at(g.p0[0], y, PI); }
      else if (g.st === 'tada') { const y = g.p0[1] + (g.act === 'tub' ? -0.2 : abs(sin(k * 5)) * 0.4 * max(0, 1 - k)); at(g.p0[0], y, 0); if (k > 1.1) { g.st = 'back'; g.t = t; } }
      else if (g.st === 'crash') { at(g.p0[0], g.p0[1], o.a66); if (k > 1.2) { g.st = 'back'; g.t = t; } }
      else if (g.st === 'back') { const e = min(1, k / 0.9), [x1, y1] = from(g.a); at(g.p0[0] + (x1 - g.p0[0]) * e, g.p0[1] + (y1 - g.p0[1]) * e + sin(PI * e) * 3, (g.a - PI / 2) * e); if (e >= 1) { g.st = 'in'; g.t = t; } }
    },
    land(s, Q, g, bad, t) { const o = g.o; g.t = t; if (!bad) { g.st = 'tada'; s.stat.tadas66 = (s.stat.tadas66 || 0) + 1; say(s, 'tada66', o, { act: g.act }); return; } g.st = 'crash'; g.bill[g.i].off = t; const n = s.stat.crashes66 = (s.stat.crashes66 || 0) + 1, last = g.bill.every(z => z.off); say(s, 'crash66', o, { act: g.act, n }); Q.pass = 1; if (last) { o.body.setActive(true); o.body.setGravityScale(1); o.body.setAwake(true); } s.hurt(o, last ? 99 : 9, true, 'crash'); if (last && !o.out && !o.dead) s.knockOut(o); Q.pass = 0; },
    busy: (s, Q) => !Q.star66.out && !Q.star66.dead && (Q.act66.st !== 'in' || Q.act66.shots < s.shots)
  });
  /* nobody else is up before he is back in his gun */
  const ref66 = Sim.prototype.referee; Sim.prototype.referee = function () { const g = this.mail66 && this.mail66.act66; if (g && !g.o.out && !g.o.dead && !this.loaded && this.queue.length && this.winT < 0 && (g.st !== 'in' || g.shots < this.shots)) return; return ref66.call(this); };

  /* the shell game */
  part('shells', {
    set(s, Q) {
      Q.mallet = s.items.find(o => o.k === 'mallet66'); if (!Q.mallet) return false; const D = Q.mallet.spec.shell; Q.cups = D.cups.map((n, i) => { const o = s.items[n]; o.cu66 = { p: i, x: o.x, y: o.y }; o.in66 = o.spec.in66; return o; }); for (const [n, i] of D.who) { const u = s.bots[n]; u.under66 = Q.cups[i]; u.body.setActive(false); u.body.setGravityScale(0); u.dy66 = u.h / 2 - 0.62 + 0.04; } Q.shell66 = { ...D, L: [], st: 'idle', t: -9, y0: Q.mallet.y, y: Q.mallet.y }; return true;
    },
    call(s, Q, by) { const G = Q.shell66; if (by === G.by) G.L.push('hit'); else if (G.moves[by]) { G.L.push(G.moves[by]); s.stat.swaps66 = (s.stat.swaps66 || 0) + 1; } },
    hurt(s, Q, o) { return !!o.under66 && !Q.pass; },
    tick(s, Q, t) {
      const G = Q.shell66, at = i => Q.cups.find(c => c.cu66.p === i);
      if (G.st === 'idle' && G.L.length) { const a = G.L.shift(); G.t = t; if (a === 'hit') { G.st = 'down'; G.v = 0; say(s, 'whistle66', Q.mallet); } else { G.st = 'swap'; G.two = [at(a[0] - 1), at(a[1] - 1)]; say(s, 'swap66', G.two[0], { to: G.two[1].x }); } }
      if (G.st === 'swap') { const k = min(1, (t - G.t) / 0.55), e = k * k * (3 - 2 * k), [a, z] = G.two, xa = G.xs[a.cu66.p], xz = G.xs[z.cu66.p]; const put = (o, x, y) => { o.body.setTransform(V(x, y), 0); o.x = x; }; put(a, xa + (xz - xa) * e, a.cu66.y + sin(PI * k) * 0.55); put(z, xz + (xa - xz) * e, z.cu66.y); a.front66 = 1; z.front66 = 0; if (k >= 1) { const p = a.cu66.p; a.cu66.p = z.cu66.p; z.cu66.p = p; put(a, G.xs[a.cu66.p], a.cu66.y); put(z, G.xs[z.cu66.p], z.cu66.y); G.st = 'idle'; say(s, 'settle66', a); } }
      else if (G.st === 'down') {
        G.v += 40 * STEP; G.y -= G.v * STEP; const o = at(G.at - 1), low = G.y0 - 4.6 + (o.flat66 ? 0.3 : 0.42) + 0.45; if (G.y <= low) { G.y = low; G.st = 'up'; G.t = t; const what = o.in66; o.in66 = ''; say(s, 'smash66', o, { what }); s.stat.smashed66 = (s.stat.smashed66 || 0) + 1; if (what === 'salami') s.stat.salami66 = 1;
          if (!o.flat66) { o.flat66 = t; const f = o.body.getFixtureList(); o.body.destroyFixture(f); o.h = 0.3; o.y = o.cu66.y = G.y0 - 4.6 + 0.15; o.body.setTransform(V(o.x, o.y), 0); o.body.createFixture(new pl.Box(0.85, 0.15), { friction: 0.5 }); }
          Q.pass = 1; for (const u of s.bots.slice()) if (u.under66 === o && !u.dead && !u.out) { free66(u); s.hurt(u, 99, true, 'smashed'); } Q.pass = 0; if (what === 'beans') Q.todo.push(() => { say(s, 'fart7', o); s.blast(o.x, o.y + 0.3, G.R, 8, 6, null); for (const z of Q.cups) if (z !== o && abs(z.cu66.p - o.cu66.p) === 1) { z.in66 = z.in66 === 'salami' ? 'salami' : ''; z.shook66 = s.t; Q.pass = 1; for (const u of s.bots.slice()) if (u.under66 === z && !u.dead && !u.out) { free66(u); s.hurt(u, 99, true, 'boxed'); } Q.pass = 0; } }); } }
      else if (G.st === 'up') { if (t - G.t > 0.35) { G.y = min(G.y0, G.y + 6 * STEP); if (G.y === G.y0) G.st = 'idle'; } }
      Q.mallet.body.setTransform(V(Q.mallet.x, G.y), 0); for (const u of s.bots) if (u.under66 && !u.dead && !u.out) { const c = u.under66, p = pos(c); u.body.setTransform(V(p.x, p.y + u.dy66), 0); u.x = p.x; u.y = p.y + u.dy66; }
    },
    busy: (s, Q) => Q.shell66.st !== 'idle' || Q.shell66.L.length > 0
  });
  function free66(u) { u.under66 = null; u.body.setActive(true); u.body.setGravityScale(1); u.body.setAwake(true); }

  /* the balloon man. Where his balloons are, seen from the middle of him */
  const BALL66 = [[0, 2.75], [-0.62, 2.45], [0.62, 2.45], [-0.36, 1.85], [0.36, 1.85]], LOON = 0.4, BUNCH = 2.3;
  part('loons', {
    set(s, Q) { Q.loons = s.bots.filter(o => o.k === 'loon66'); for (const o of Q.loons) { o.bn66 = { ...o.spec.bn66, max: o.spec.bn66.n, x: o.x, foot: o.y - o.h / 2, st: 'hang', t: -9 }; o.body.setGravityScale(0); o.body.setFixedRotation(true); } if (Q.loons.length) s.world.on('pre-solve', c => { const a = c.getFixtureA().getBody().getUserData(), z = c.getFixtureB().getBody().getUserData(), o = a.bn66 ? a : z.bn66 ? z : null; if (o && o.bn66.st === 'fall' && (o === a ? z : a).type === 'bunny') c.setEnabled(false); }); return Q.loons.length > 0; },
    knock(s, Q, o, by, J) { if (o.k !== 'loon66' || !o.bn66 || o.bn66.st === 'splat') return; if (o.bn66.st === 'fall' && by && by.type === 'bot' && !by.dead && !by.out && o.bn66.top - (pos(o).y - o.h / 2) > 2) { const u = by; Q.todo.push(() => { if (!u.dead && !u.out) s.hurt(u, 99, true, 'dropped'); }); } return true; },
    hurt(s, Q, o) { return o.k === 'loon66' && !Q.pass; },
    boom(s, Q, x, y, R) { for (const o of Q.loons) { const B = o.bn66; if (o.dead || o.out || B.n < 1 || B.st !== 'hang') continue; const p = pos(o); if (hypot(p.x - x, p.y + BUNCH - y) > R + 0.5) continue; const n = B.n; B.n = 0; s.stat.burst66 = (s.stat.burst66 || 0) + 1; say(s, 'burstall66', o, { y: p.y + BUNCH, n }); drop66(s, o); } },
    tick(s, Q, t) {
      for (const o of Q.loons) {
        const B = o.bn66; if (o.dead || o.out) continue; const p = pos(o);
        if (B.st === 'fall') { const v = vel(o); o.body.setLinearVelocity(V(0, v.y)); if (t - B.t > 0.1 && footing(o)) { const h = B.top - (p.y - o.h / 2); if (h > 1.6) { B.st = 'splat'; const z = s.items.find(q => q.style === 'hammer7' && abs(q.x - p.x) < q.w / 2 && abs(q.y - p.y) < 1.4); if (z) { z.pressT = t; z.puck = { t, q: 1 }; s.stat.pressed = 1; s.events.push({ e: 'hammer7', x: z.x, y: z.y, q: 1, id: z.id }); s.post.later.push([t + 0.42, 'gong', z]); } Q.pass = 1; s.hurt(o, 99, true, 'dropped'); Q.pass = 0; } else { B.st = 'blow'; B.t = t; B.foot = p.y - o.h / 2; s.stat.soft66 = (s.stat.soft66 || 0) + 1; say(s, 'soft66', o); } } continue; }
        if (B.st === 'blow') { if (t - B.t > 3) { B.st = 'hang'; B.n = B.max; say(s, 'blown66', o); } o.body.setLinearVelocity(V(0, min(0, vel(o).y))); if (B.st === 'hang') o.body.setGravityScale(0); else continue; }
        const to = B.y + B.n * B.step; B.foot += clamp(to - B.foot, -2.6 * STEP, 2.6 * STEP); o.body.setTransform(V(B.x, B.foot + o.h / 2), 0); o.body.setLinearVelocity(V(0, 0)); o.x = B.x; o.y = B.foot + o.h / 2;
        for (const l of [s.bunnies, s.items]) { let done = false; for (const u of l) { if (u.type === 'bunny' ? !bun(u) || u.popped66 : u.fixed || u.still || u.pin || u.dead || speed(u) < 3 || u.popped66) continue; const q = pos(u), r = (u.r || 0.4) + LOON; for (let i = B.max - B.n; i < B.max; i++) { const [dx, dy] = BALL66[i % 5]; if (hypot(q.x - B.x - dx, q.y - o.y - dy) > r) continue; u.popped66 = 1; B.n--; B.popT = t; s.stat.popped66 = (s.stat.popped66 || 0) + 1; say(s, 'balloon66', o, { x: B.x + dx, y: o.y + dy, i }); if (!B.n) drop66(s, o); done = true; break; } if (done) break; } if (done) break; }
      }
    },
    busy: (s, Q) => Q.loons.some(o => !o.dead && !o.out && (o.bn66.st !== 'hang' || abs(o.bn66.foot - o.bn66.y - o.bn66.n * o.bn66.step) > 0.01))
  });
  function drop66(s, o) { const B = o.bn66; B.st = 'fall'; B.t = s.t; B.top = pos(o).y - o.h / 2; o.body.setGravityScale(1); o.body.setAwake(true); say(s, 'aaah66', o); }

  /* the claw machine. It counts throws, not seconds, so it does not matter how long anybody takes over them */
  part('hooks', {
    set(s, Q) { Q.hook = s.items.find(o => o.k === 'hook66'); if (!Q.hook) return false; const D = Q.hook.spec.rail; Q.hook.hk66 = { ...D, n: D.xs.length - 1, p: D.way > 0 ? 0 : D.xs.length, x: Q.hook.x, h: D.y - 0.5, st: 'idle', L: [], shots: 0, open: 1 }; return true; },
    call(s, Q, by) { if (by === Q.hook.hk66.by) { Q.hook.hk66.L.push('grab'); s.stat.grabs66 = (s.stat.grabs66 || 0) + 1; } },
    knock(s, Q, o, by, J) {
      const d = o.drop66 ? o : by && by.drop66 ? by : null; if (!d) return; const u = d === o ? by : o;
      if (u && u.type === 'bot' && !u.dead && !u.out && !u.hit66 && (d.type !== 'bot' || u.k !== 'max')) { u.hit66 = 1; Q.todo.push(() => { if (!u.dead && !u.out) s.hurt(u, 99, true, 'dropped'); }); }
      if (d.type === 'bot') { if (!d.hit66) { d.hit66 = 1; Q.todo.push(() => { if (!d.dead && !d.out) s.hurt(d, 99, true, 'dropped'); }); } } else if (d.drop66 && s.t - d.drop66 > 0.3) Q.todo.push(() => { d.drop66 = 0; });
      return o === d;
    },
    tick(s, Q, t) {
      const o = Q.hook, H = o.hk66; while (H.shots < s.shots) { H.shots++; H.L.push('step'); } const top = H.y - 0.5, near = (v, to, by) => abs(to - v) <= by ? to : v + sign(to - v) * by, colX = i => H.xs[i - 1];
      if (H.st === 'idle' && H.L.length) { const a = H.L.shift(); if (a === 'step') { H.p += H.way; if (H.p > H.n) H.p = 1; if (H.p < 1) H.p = H.n; H.st = 'move'; H.to = colX(H.p); say(s, 'whirr66', o); } else { H.st = 'down'; H.open = 1; const x = colX(H.p); let best = null, y = -99; for (const l of [s.bots, s.items]) for (const q of l) { if (q.dead || q.out || q.fixed || q.still || q.pin || q === o || q.type !== 'bot' && q.k !== 'ball7' && q.k !== 'date7' && q.k !== 'parcel') continue; const p = pos(q); if (abs(p.x - x) < 0.85 && p.y < H.y - 1 && p.y + q.h / 2 > y) { y = p.y + q.h / 2; best = q; } } H.want = best; H.low = best ? y + 0.25 : 1.2; say(s, 'reach66', o); } }
      else if (H.st === 'move') { H.x = near(H.x, H.to, 5.5 * STEP); if (H.x === H.to) { H.st = 'idle'; } }
      else if (H.st === 'down') { H.h = near(H.h, H.low, 8 * STEP); if (H.h === H.low) { const q = H.want; H.open = 0; H.t = t; if (q && !q.dead && !q.out && q.k !== 'max') { H.hold = q; q.held66 = o; q.body.setActive(false); say(s, 'got66', o, { k: q.k }); } else say(s, q ? 'slipoff66' : 'miss66', o); H.st = 'up'; } }
      else if (H.st === 'up') { if (t - H.t < 0.25) { if (H.hold) return; } H.h = near(H.h, top, 6 * STEP); if (H.h === top) { if (H.hold) { const to = H.p + H.plus * H.way; H.st = 'carry'; H.out = to > H.n || to < 1; H.to = H.out ? H.xs[H.n] : colX(to); H.p = H.out ? (H.way > 0 ? H.n : 1) : to; } else { H.st = 'idle'; H.open = 1; } } }
      else if (H.st === 'carry') { H.x = near(H.x, H.to, 4.5 * STEP); if (H.x === H.to) { const q = H.hold; H.hold = null; H.open = 1; q.held66 = null; q.drop66 = t; q.body.setActive(true); q.body.setAwake(true); q.body.setBullet(true); q.body.setLinearVelocity(V(0, -1)); q.body.setAngularVelocity(0); say(s, 'letgo66', o, { k: q.k }); H.st = 'wait'; H.t = t; } }
      else if (H.st === 'wait') { if (t - H.t > 0.9) { if (H.out) { H.st = 'move'; H.to = colX(H.p); H.out = 0; } else H.st = 'idle'; } }
      o.body.setTransform(V(H.x, H.h), 0); o.x = H.x; o.y = H.h; if (H.hold) { const q = H.hold; q.body.setTransform(V(H.x, H.h - 0.25 - q.h / 2), 0); q.x = H.x; q.y = H.h - 0.25 - q.h / 2; }
    },
    busy: (s, Q) => Q.hook.hk66.st !== 'idle' || Q.hook.hk66.L.length > 0
  });

  /* the dunk tank */
  part('dunks', {
    set(s, Q) { Q.pool = s.items.find(o => o.style === 'dunk66'); if (!Q.pool) return false; Q.pool.level66 = Q.pool.spec.deep; Q.sitters = s.bots.filter(o => o.spec.seat66); for (const o of Q.sitters) { o.dk66 = { st: 'seat', t: -9, x: o.x, y: o.y, ...o.spec.seat66, prop: s.items[o.spec.seat66.n] }; o.body.setGravityScale(0); o.body.setFixedRotation(true); } return true; },
    knock(s, Q, o, by) { return !!o.dk66 && o.dk66.st !== 'done'; },
    hurt(s, Q, o) { return !!o.dk66 && !Q.pass; },
    call(s, Q, by, t) { for (const o of Q.sitters) { const D = o.dk66; if (o.dead || o.out || D.by !== by || D.st !== 'seat') continue; D.st = 'fall'; D.t = t; D.vy = 0; D.prop.dropT = t; say(s, 'seat66', o); } },
    tick(s, Q, t) {
      const P = Q.pool, base = P.y - P.h / 2; let d = P.spec.deep; for (const o of Q.sitters) if (!o.dead && (o.dk66.st === 'in' || o.dk66.st === 'done')) d += o.dk66.vol;          // whoever is in there takes up room, for as long as one can see him
      for (const q of s.items) if (q.k === 'ball7' && !q.dead && !q.pipe7) { const p = pos(q); if (abs(p.x - P.x) < P.w / 2 && p.y < base + 1.2) { d += 0.35; if (!q.sunk66) { q.sunk66 = t; say(s, 'dunk66', q); } } }          // and so does a bowling ball
      P.level66 += clamp(d - P.level66, -2 * STEP, 2.4 * STEP);
      for (const o of Q.sitters) {
        const D = o.dk66; if (o.dead || o.out) continue; const p = pos(o); let x = p.x, y = p.y;
        if (D.st === 'seat') { x = D.x; y = D.y; } else if (D.st === 'fall') { D.vy -= s.g * STEP; y += D.vy * STEP; if (y < base + o.h / 2 + 0.02 || y < base + P.level66 - o.h * 0.2) { D.st = 'in'; D.t = t; D.vy *= 0.25; say(s, 'dunk66', o); } }
        else if (D.st === 'in') { y = max(base + o.h / 2, y + (D.vy - 1) * STEP); D.vy *= 0.95; if (P.level66 >= D.need - 0.02) { D.underT = D.underT || t; if (t - D.underT > 0.7) { D.st = 'done'; D.doneT = t; s.stat.dunked66 = (s.stat.dunked66 || 0) + 1; say(s, 'glub66', o); Q.pass = 1; s.hurt(o, 99, true, 'dunked'); Q.pass = 0; o.fade = 5; continue; } } else { D.underT = 0; if (t - D.t > D.stay) { D.st = 'climb'; D.t = t; D.at = [x, y]; say(s, 'climb66', o); } } }
        else if (D.st === 'climb') { const k = min(1, (t - D.t) / 0.9); x = D.at[0] + (D.x - D.at[0]) * k; y = D.at[1] + (D.y - D.at[1]) * k; if (k >= 1) { D.st = 'seat'; D.prop.dropT = 0; } }
        o.body.setTransform(V(x, y), 0); o.body.setLinearVelocity(V(0, 0)); o.x = x; o.y = y;
      }
    },
    busy: (s, Q) => Q.sitters.some(o => !o.dead && !o.out && (o.dk66.st === 'fall' || o.dk66.st === 'in' || o.dk66.st === 'climb'))
  });

  /* the scale and its weights */
  part('scales', {
    set(s, Q) { Q.scales = s.items.filter(o => o.style === 'scale66'); Q.irons = s.items.filter(o => o.k === 'mass66'); for (const o of Q.scales) { o.sum66 = 0; o.show66 = 0; o.st66 = 'wait'; o.t66 = -9; } return Q.irons.length > 0; },
    call(s, Q, by, t) { for (const q of Q.irons) if (!q.dead && q.pin && q.spec.by66 === by) { q.pin = false; q.body.setType('dynamic'); for (let f = q.body.getFixtureList(); f; f = f.getNext()) f.setSensor(false); q.body.setAwake(true); q.body.setBullet(true); q.freeT = t; say(s, 'unhook66', q); } },
    tick(s, Q, t) {
      for (const o of Q.scales) {
        let n = 0; for (const q of Q.irons) if (!q.dead && !q.pin) { const p = pos(q); if (abs(p.x - o.x) < o.w / 2 + 0.3 && p.y > o.y && p.y < o.y + 3 && speed(q) < 2.5) n += q.spec.n66; } if (n !== o.sum66) { o.sum66 = n; o.t66 = t; say(s, 'weigh66', o, { n }); } o.show66 += (o.sum66 - o.show66) * min(1, STEP * 6);
        if (o.st66 !== 'done' && t - o.t66 > 0.5 && o.sum66 === o.spec.want) { o.st66 = 'done'; o.doneT = t; s.stat.exact66 = 1; say(s, 'exact66', o, { n }); call(s, o.spec.by, t); } else if (o.st66 === 'wait' && t - o.t66 > 0.4 && o.sum66 > o.spec.want) { o.st66 = 'over'; o.doneT = t; say(s, 'over66', o, { n }); }
      }
    },
    busy: (s, Q, t) => Q.irons.some(q => q.freeT && t - q.freeT < 2.5)
  });

  /* musical chairs */
  part('party', {
    set(s, Q) { Q.phono = s.items.find(o => o.style === 'phono66'); if (!Q.phono) return false; const P = Q.party = { ...Q.phono.spec.party, on: 0, t: -9 }; Q.seats = s.items.filter(o => o.k === 'chair66'); Q.dancers = s.bots.filter(o => o.spec.chair66 !== undefined); for (const o of Q.dancers) { o.seat66 = s.items[o.spec.chair66]; o.seat66.sat66 = o; o.up66 = o.body.getPosition().y - o.seat66.body.getPosition().y; o.body.setGravityScale(0); o.body.setFixedRotation(true); } s.world.on('pre-solve', c => { const a = c.getFixtureA().getBody().getUserData(), z = c.getFixtureB().getBody().getUserData(); if (a.k === 'chair66' && z.type === 'bot' || z.k === 'chair66' && a.type === 'bot') c.setEnabled(false); }); return true; },
    knock(s, Q, o, by, J) { if (o.k === 'chair66') { if (!o.sat66 && !o.down66 && by && by.body && J > 0.45) { o.down66 = 1; Q.todo.push(() => { if (o.dead) return; const f = o.body.getFixtureList(), p = pos(o), v = vel(o), y = p.y - o.h / 2 + 0.12; o.body.destroyFixture(f); o.h = 0.22; o.w = 1.1; o.body.createFixture(new pl.Box(0.54, 0.1), { density: 0.8, friction: 0.5, restitution: 0.1 }); o.body.setTransform(V(p.x, y), 0); o.body.setLinearVelocity(V(clamp(v.x * 0.4, -3, 3), 1)); o.fallT = s.t; s.stat.folded = (s.stat.folded || 0) + 1; say(s, 'clap66', o); }); } return true; } if (!Q.dancers.includes(o)) return; if (by && by.type === 'bunny' && J > 1.2 && s.t - (o.clangT || -9) > 0.3) { o.clangT = s.t; say(s, 'clang66', o); } return true; },
    hurt(s, Q, o) { return Q.dancers.includes(o) && !Q.pass; },
    call(s, Q, by, t) { const P = Q.party; if (by !== P.by) return; if (P.on) stop66(s, Q, t); else if (t - P.t > 0.6) { P.on = 1; P.t = t; s.stat.records = (s.stat.records || 0) + 1; say(s, 'music66', Q.phono, { on: 1 }); let i = 0; for (const o of Q.dancers) { if (o.out || o.dead) continue; o.seat66.sat66 = null; o.seat66 = null; o.dance66 = i++; o.from66 = [pos(o).x, pos(o).y]; o.body.setActive(false); } P.m = i; awake(s); } },
    tick(s, Q, t) {
      const P = Q.party; if (P.on && t - P.t > P.secs) stop66(s, Q, t); if (P.on) { const n = Math.floor((t - P.t) / 0.21); if (n !== P.beat) { P.beat = n; say(s, 'beat66', Q.phono, { n }); } }
      for (const o of Q.dancers) {
        if (o.out || o.dead) continue; let x, y; if (P.on) { const f = t - P.t, a = f * 1.5 + o.dance66 * TAU / max(1, P.m), k = min(1, f / 0.6); o.depth66 = sin(a); x = (P.lo + P.hi) / 2 + cos(a) * (P.hi - P.lo) / 2; y = P.y + o.h / 2 + abs(sin(f * 6 + o.dance66)) * 0.22; x = o.from66[0] + (x - o.from66[0]) * k; y = o.from66[1] + (y - o.from66[1]) * k; }
        else if (o.seat66) { const c = pos(o.seat66), k = min(1, (t - (o.sitT || -9)) / 0.4); x = c.x; y = c.y + o.up66; if (k < 1) { x = o.from66[0] + (x - o.from66[0]) * k; y = o.from66[1] + (y - o.from66[1]) * k; } o.depth66 = 0; } else continue;
        o.body.setTransform(V(x, y), 0); if (!P.on) o.body.setLinearVelocity(V(0, 0)); o.x = x; o.y = y;
      }
      if (!P.on) for (const c of Q.seats) if (c.sat66 && !c.dead) { c.home66 = c.home66 || [pos(c).x, pos(c).y]; c.body.setTransform(V(c.home66[0], c.home66[1]), 0); c.body.setLinearVelocity(V(0, 0)); c.body.setAngularVelocity(0); } else c.home66 = null;
    },
    busy: (s, Q) => !!Q.party.on
  });
  function stop66(s, Q, t) {
    const P = Q.party; P.on = 0; P.t = t; say(s, 'music66', Q.phono, { on: 0 }); const free = Q.seats.filter(c => !c.dead && !c.sat66 && !c.down66 && abs(sin(c.body.getAngle() / 2)) < 0.2 && abs(pos(c).y - c.h / 2 - P.y) < 0.4 + (P.up || 0) && pos(c).x > P.lo - 1.5 && pos(c).x < P.hi + 1.5), all = Q.dancers.filter(o => !o.out && !o.dead), pairs = []; for (const o of all) for (const c of free) pairs.push([hypot(pos(o).x - pos(c).x, pos(o).y - pos(c).y), o, c]); pairs.sort((a, b) => a[0] - b[0]);
    for (const [, o, c] of pairs) if (!o.seat66 && !c.sat66) { o.seat66 = c; c.sat66 = o; }
    for (const o of all) { o.from66 = [pos(o).x, pos(o).y]; o.sitT = t; o.body.setActive(true); if (o.seat66) continue; s.stat.chairless = (s.stat.chairless || 0) + 1; say(s, 'nochair66', o); o.body.setGravityScale(1); o.body.setFixedRotation(false); o.body.setAwake(true); Q.pass = 1; s.hurt(o, 99, true, 'chairless'); Q.pass = 0; }
  }

  /* ==================== at Returns ==================== */
  /* the clerk. He cannot leave anything the way it is */
  const FALLS66 = { ball7: 1, ore7: 1, anvil: 1 };
  part('clerks', {
    set(s, Q) { Q.clerks = s.bots.filter(o => o.k === 'tidy66'); if (!Q.clerks.length) return false; Q.knobs = s.items.filter(o => o.style === 'plunger' || o.style === 'lights7'); Q.mess = []; for (const z of Q.knobs) z.was66 = !!z.down; for (const o of Q.clerks) { o.td66 = { x: o.x, y: o.y, home: o.x, st: 'idle', t: -9, way: -1, step: 0 }; o.body.setGravityScale(0); o.body.setFixedRotation(true); } s.world.on('pre-solve', c => { const a = c.getFixtureA().getBody().getUserData(), z = c.getFixtureB().getBody().getUserData(), o = a.td66 ? a : z.td66 ? z : null; const u = o === a ? z : a; if (o && !o.out && o.td66.st !== 'fall' && u.k !== 'stamp7' && !(FALLS66[u.k] && speed(u) > 3)) c.setEnabled(false); }); return true; },          // he keeps to the wall at the back, where nobody gets at him
    knock(s, Q, o, by, J) { if (o.k !== 'tidy66' || by && by.k === 'stamp7') return; if (by && FALLS66[by.k]) { if (!o.hit66 && J > 1) { o.hit66 = 1; Q.todo.push(() => { if (o.dead || o.out) return; Q.pass = 1; s.hurt(o, 99, true, 'dropped'); Q.pass = 0; }); } return true; } if (by && by.body && J > 1.2 && s.t - (o.clangT || -9) > 0.3) { o.clangT = s.t; say(s, 'clang66', o); } return true; },
    hurt(s, Q, o, d) { return o.k === 'tidy66' && !Q.pass && d < 20; },
    tick(s, Q, t) {
      for (const z of Q.knobs) if (!!z.down !== z.was66) { z.was66 = !!z.down; const i = Q.mess.indexOf(z); if (i >= 0) Q.mess.splice(i, 1); if (z.down) Q.mess.push(z); }
      for (const z of Q.trays || []) if (!s.shots) z.was66 = !!z.draw66.open; else if (!!z.draw66.open !== !!z.was66) { z.was66 = !!z.draw66.open; const i = Q.mess.indexOf(z); if (i >= 0) Q.mess.splice(i, 1); if (z.was66) Q.mess.push(z); }          // an open drawer is just as bad, unless it was open when he came to work: then that is how it has to be
      const at66 = z => z.draw66 ? z.draw66.x - 0.55 : z.x;
      for (const o of Q.clerks) {
        const T = o.td66; if (o.dead) continue; if (T.st === 'fall') { if (!o.out && t - T.t > 0.15 && footing(o)) { Q.pass = 1; s.hurt(o, 99, true, 'fell'); Q.pass = 0; } continue; } if (o.out) { o.body.setGravityScale(1); continue; } if ((Q.boards || []).some(q => q.dead && abs(q.y + 0.09 - T.y + o.h / 2) < 0.3 && abs(T.x - q.x) < q.w / 2)) { T.st = 'fall'; T.t = t; T.free = 1; o.body.setGravityScale(1); o.body.setFixedRotation(false); o.body.setAwake(true); o.body.setLinearVelocity(V(T.way * 0.6, 0)); o.body.setAngularVelocity(-T.way); say(s, 'whoa66', o); continue; } const z = Q.mess[Q.mess.length - 1], go = x => { const d = x - T.x, v = o.spec.v66; T.way = sign(d) || T.way; if (abs(d) <= v * STEP) { T.x = x; return true; } T.x += sign(d) * v * STEP; T.step += v * STEP; return false; };
        if (T.cup && !z && o.spec.mug66 !== undefined && (T.st === 'idle' || T.st === 'home' || T.st === 'mug')) { if (t - T.cup > 14) { T.cup = 0; T.st = 'home'; } else { T.st = 'mug'; if (go(Q.brew.x + o.spec.mug66)) { if (!T.sipT) { T.sipT = t; say(s, 'sip66', o); } if (t - T.sipT > 3) { T.cup = 0; T.sipT = 0; T.st = 'home'; } } else T.sipT = 0; } }
        else if (T.st === 'mug') { T.st = 'home'; T.sipT = 0; }
        else if (T.st === 'idle' || T.st === 'home') { if (z) { T.st = 'huh'; T.t = t; T.z = z; T.way = sign(at66(z) - T.x) || T.way; say(s, 'huh66', o); } else if (T.st === 'home' && go(T.home)) T.st = 'idle'; }
        else if (T.st === 'huh') { if (t - T.t > 0.3) T.st = 'walk'; }
        else if (T.st === 'walk') { if (!z) T.st = 'home'; else { if (z !== T.z) { T.z = z; T.t = t; T.st = 'huh'; T.way = sign(at66(z) - T.x) || T.way; say(s, 'huh66', o); } else if (go(at66(z))) { T.st = 'fix'; T.t = t; say(s, 'tut66', o); } } }
        else if (T.st === 'ahh') { if (t - T.t > T.rest) T.st = z ? 'walk' : 'home'; }          // that is better
        else if (T.st === 'fix') { if (!Q.mess.includes(T.z)) T.st = z ? 'walk' : 'home'; else if (t - T.t > 0.7) { const k = T.z; s.stat.tidied66 = (s.stat.tidied66 || 0) + 1; Q.mess.splice(Q.mess.indexOf(k), 1); if (k.draw66) { call(s, k.draw66.by, t); k.was66 = !!k.draw66.open; } else if (k.style === 'lights7') { k.pressT = -9; X.press.lights7(s, k, t, o); k.was66 = !!k.down; } else { k.pressT = t; k.down = !k.down; k.was66 = !!k.down; s.events.push({ e: 'plunge', x: k.x, y: k.y, by: k.spec.by, id: k.id }); call(s, k.spec.by, t); } T.st = 'ahh'; T.rest = k.draw66 ? 1.8 : 1; T.t = t; } }
        o.body.setTransform(V(T.x, T.y), 0); o.body.setLinearVelocity(V(0, 0)); o.x = T.x;
      }
    },
    busy: (s, Q) => Q.clerks.some(o => !o.out && !o.dead && o.td66.st !== 'idle') || !!Q.mess.length && Q.clerks.some(o => !o.out && !o.dead)
  });

  /* the coffee break */
  part('breaks', {
    set(s, Q) { Q.brew = s.items.find(o => o.style === 'brew66'); if (!Q.brew) return false; Q.drinkers = s.bots.filter(o => o.spec.cup66); for (const o of Q.drinkers) { o.cf66 = { ...o.spec.cup66, st: 'home', t: -9, x: o.x, y: o.y, home: o.x, to: Q.brew.x + (o.spec.cup66.at || 0), way: sign(Q.brew.x - o.x), step: 0 }; o.body.setActive(false); } return true; },
    hurt(s, Q, o) { return !!o.cf66 && o.cf66.st !== 'fall' && !Q.pass; },
    call(s, Q, by, t) { if (by !== Q.brew.spec.by) return; Q.brew.brewT = t; for (const o of Q.clerks || []) if (o.spec.mug66 !== undefined) o.td66.cup = t; s.stat.breaks66 = (s.stat.breaks66 || 0) + 1; say(s, 'coffee66', Q.brew); for (const o of Q.drinkers) { const C = o.cf66; if (o.dead || o.out) continue; if (C.st === 'home') { C.st = 'go'; C.t = t; if (C.guard) { C.off = 1; call(s, C.guard, t); } } } },
    tick(s, Q, t) {
      const B = Q.brew, F = B.spec.foot, boards = (Q.boards || []).filter(z => abs(z.y + 0.09 - F) < 0.3); for (const z of boards) { z.load66 = 0; for (const o of Q.clerks || []) if (!o.out && !o.dead && o.td66.st !== 'fall' && !z.dead && abs(o.td66.x - z.x) < z.w / 2) z.load66 += o.body.getMass(); }
      for (const o of Q.drinkers) {
        const C = o.cf66; if (o.dead) continue; if (C.st === 'fall') { if (!o.out && t - C.t > 0.15 && footing(o)) { Q.pass = 1; s.hurt(o, 99, true, 'fell'); Q.pass = 0; } continue; } if (o.out) continue;
        const go = x => { const d = x - C.x; C.way = sign(d) || C.way; if (abs(d) <= C.v * STEP) { C.x = x; return true; } C.x += sign(d) * C.v * STEP; C.step += C.v * STEP; return false; };
        const shut = C.st === 'go' && s.items.find(z => z.style === 'slider' && z.body.isActive() && abs(z.x - C.x) < 0.75 && (z.x - C.x) * (C.to - C.x) > 0 && abs(z.body.getPosition().y - C.y) < z.h / 2 + 0.2);          // he cannot get out by himself
        if (shut) { if (!C.stuck) { C.stuck = t; say(s, 'knock66', o); } if (t - C.stuck > 9) { C.st = 'back'; C.stuck = 0; } } else if (C.st === 'go') { C.stuck = 0; if (t - C.t > 0.3 && go(C.to)) { C.st = 'sip'; C.t = t; say(s, 'sip66', o); } } else if (C.st === 'sip') { C.way = sign(B.x - C.x) || C.way; if (t - C.t > C.sip) { C.st = 'back'; C.t = t; } } else if (C.st === 'back') { if (go(C.home)) { C.st = 'home'; C.way = sign(B.x - C.x); if (C.off) { C.off = 0; call(s, C.guard, t); } } }
        o.body.setTransform(V(C.x, C.y), 0); o.x = C.x; const z = boards.find(z => abs(C.x - z.x) < z.w / 2);
        if (z && z.dead) { C.st = 'fall'; C.t = t; o.body.setActive(true); o.body.setAwake(true); o.body.setLinearVelocity(V(C.way * 0.6, 0)); o.body.setAngularVelocity(-C.way); say(s, 'whoa66', o); } else if (z) z.load66 += o.body.getMass();
      }
    },
    busy: (s, Q) => Q.drinkers.some(o => !o.dead && !o.out && o.cf66.st !== 'home')
  });

  /* the Big Package */
  const SIZE66 = [1.7, 2.2, 2.8, 3.4];          // how big the box is that has so many more in it
  part('package', {
    set(s, Q) { const o = Q.pack = s.bots.find(q => q.k === 'pack66'); if (!o) return false; const i = Q.prick = s.bots.find(q => q.spec.inside66); o.pk66 = { L: o.spec.labels, i: 0, t: -9 }; o.body.setFixedRotation(true); i.body.setActive(false); i.hidden66 = 1; this.fit(s, o); o.pk66.y = pos(o).y - o.h / 2; return true; },
    fit(s, o) { const P = o.pk66, w = SIZE66[P.L.length - 1 - P.i], foot = pos(o).y - o.h / 2, f = o.body.getFixtureList(); if (f) o.body.destroyFixture(f); o.w = o.h = w; o.body.createFixture(new pl.Box(w / 2 - 0.01, w / 2 - 0.01), { density: 1.4, friction: 0.9, restitution: 0 }); o.body.setTransform(V(pos(o).x, foot + w / 2 + 0.01), 0); o.body.setAwake(true); },
    is(Q, what) { const o = Q.pack; return !o.out && !o.dead && o.pk66.L[o.pk66.i] === what && !o.pk66.busy; },
    peel(s, Q, why) { const o = Q.pack, P = o.pk66; P.busy = 1; Q.todo.push(() => { P.busy = 0; if (o.out || o.dead) return; const n = P.i++; P.t = s.t; s.stat.peeled66 = (s.stat.peeled66 || 0) + 1; say(s, 'peel66', o, { why, n, w: o.w }); Q.pass = 1; if (P.i < P.L.length) { this.fit(s, o); s.hurt(o, 3, true, why); } else { const i = Q.prick, p = pos(o); i.hidden66 = 0; i.freeT = s.t; i.body.setActive(true); i.body.setTransform(V(p.x, p.y - o.h / 2 + 0.5), 0); i.body.setLinearVelocity(V(0, 5)); i.body.setAwake(true); say(s, 'popout66', i); s.hurt(o, 99, true, why); if (!o.out && !o.dead) s.knockOut(o); filter(o, 0, 1, 0); o.body.setGravityScale(0); o.body.setLinearVelocity(V(0, 0)); } Q.pass = 0; awake(s); }); },
    knock(s, Q, o, by, J) {
      if (o === Q.prick) return s.t - (o.freeT || 0) < 0.7 || !by || by.type !== 'bunny'; if (o !== Q.pack) return; if (!by || by.dead) return true; const top = pos(o).y + o.h / 2;
      if (by.type === 'bunny' && by.k === 'snacky' && !by.belly7 && this.is(Q, 'eat')) { by.belly7 = 'empty'; this.peel(s, Q, 'eaten'); say(s, 'burp66', by); }
      else if (by.k === 'deuce' && !by.used66 && this.is(Q, 'clean')) { by.used66 = 1; Q.todo.push(() => { if (!by.dead) away(s, by); }); this.peel(s, Q, 'soiled'); }
      else if (by.type === 'bunny' && by.body.getMass() >= 2 && !by.sat66 && pos(by).y > top - 0.1 && (by.v66 || [0, 0])[1] < -3 && this.is(Q, 'crush')) { by.sat66 = 1; this.peel(s, Q, 'crushed'); }
      else if (J > 1.2 && s.t - (o.clangT || -9) > 0.3) { o.clangT = s.t; say(s, 'thud66', o); } return true;
    },
    hurt(s, Q, o, d) { if (o === Q.prick) return !!o.hidden66 || d > 100; return o === Q.pack && !Q.pass; },
    tick(s, Q, t) { const o = Q.pack, P = o.pk66; if (o.dead || o.out) return; for (const z of s.post.stamps) { if (Q.broke66 && z.st === 1) { z.st = 0; say(s, 'creak66', z); } if (z.st === 1 && z.body.getPosition().y > pos(o).y) { let on = false; for (let c = z.body.getContactList(); c; c = c.next) if (c.other === o.body && c.contact.isTouching()) on = true; if (on) { z.st = 2; z.stT = t; z.jam = o; z.body.setLinearVelocity(V(0, 0)); s.events.push({ e: 'stamp7', x: z.x, y: z.body.getPosition().y - 0.3, hard: true, id: z.id }); if (this.is(Q, 'crush')) { Q.broke66 = t; z.broke66 = t; say(s, 'jam66', z); this.peel(s, Q, 'crushed'); } } } }          /* the stamp is good for one of them */ const p = pos(o), y = p.y - o.h / 2, v = vel(o); o.body.setLinearVelocity(V(0, v.y)); if (P.y - y > 1.2 && footing(o)) { say(s, 'boom66', o); const h = P.y - y; P.y = y; s.shakeT = t; if (h > 1.2 && this.is(Q, 'drop')) this.peel(s, Q, 'dropped'); } else if (footing(o) && y > P.y - 0.5) P.y = y; const i = Q.prick; if (i.hidden66) { i.body.setTransform(V(p.x, y + i.h / 2 + 0.1), 0); i.x = p.x; i.y = y + i.h / 2 + 0.1; } },
    busy: (s, Q, t) => !!Q.pack.pk66.busy || !!Q.prick.freeT && t - Q.prick.freeT < 0.8
  });

  /* office chairs */
  part('swivels', {
    set(s, Q) { const c = s.items.find(o => o.style === 'carpet66'); if (!c) return false; const G = Q.row66 = { ...c.spec.rows66, L: [], st: 'idle', t: -9 }; Q.sitting = s.bots.filter(o => o.spec.swiv66); for (const o of Q.sitting) { o.sw66 = { p: o.spec.swiv66.p, x: o.x, y: o.y, chair: s.items[o.spec.swiv66.i] }; o.sw66.foot = o.sw66.chair.y; o.sw66.chair.sw66 = o; o.body.setGravityScale(0); o.body.setFixedRotation(true); } G.at = p => G.x0 + (p - 1) * G.d; return true; },
    knock(s, Q, o, by, J) { const u = Q.sitting.includes(o) ? o : o.k === 'swiv66' ? o.sw66 : null; if (!u) return; if (by && by.k === 'stamp7') return; if (by && by.type === 'bunny' && !by.shoved66 && J > 0.25 && !u.out && !u.dead) { by.shoved66 = 1; Q.row66.L.push([u, by.body.getMass() >= 2 ? 2 : 1]); s.stat.shoves66 = (s.stat.shoves66 || 0) + 1; } return true; },
    hurt(s, Q, o, d) { return Q.sitting.includes(o) && !o.out && d < 100 && !Q.pass; },
    tick(s, Q, t) {
      const G = Q.row66, live = Q.sitting.filter(o => !o.out && !o.dead);
      if (G.st === 'idle' && G.L.length) { const [u, k] = G.L.shift(); if (!u.out && !u.dead) { G.u = u; G.k = k; G.st = 'next'; say(s, 'shove66', u, { k }); } }
      if (G.st === 'next') { const n = G.u.sw66.p + 1, o = live.find(q => q !== G.u && q.sw66.p === n); if (G.k <= 0 || n > G.n) { G.st = 'rest'; G.t = t; } else if (o) { say(s, 'bump66', o); G.u = o; } else { G.st = 'roll'; G.to = n; } }
      else if (G.st === 'roll') { const S = G.u.sw66, x = G.at(G.to); S.x = min(x, S.x + (G.k > 1 ? 6 : 4.4) * STEP); S.spin = (S.spin || 0) + STEP * 9; if (S.x === x) { S.p = G.to; G.k--; G.st = 'next'; } }
      else if (G.st === 'rest') { if (t - G.t > 0.25) { const o = live.find(q => q.sw66.p === G.stop && !q.sw66.done); if (o) { o.sw66.done = 1; call(s, G.by, t); G.st = 'stamp'; G.t = t; } else { const far = live.find(q => q.sw66.p > G.stop && !q.sw66.far); if (far) { far.sw66.far = 1; say(s, 'toofar66', far); } G.st = 'idle'; } } }
      else if (G.st === 'stamp') { if (t - G.t > 1.3) G.st = 'idle'; }
      for (const o of Q.sitting) { const S = o.sw66; if (o.out || o.dead) { if (S.chair && !S.chair.dead) { away(s, S.chair); } if (!o.dead && !S.free) { S.free = 1; o.body.setGravityScale(1); o.body.setFixedRotation(false); } continue; } o.body.setTransform(V(S.x, S.y), 0); o.body.setLinearVelocity(V(0, 0)); o.x = S.x; S.chair.body.setTransform(V(S.x, S.foot), 0); S.chair.x = S.x; }
    },
    busy: (s, Q) => Q.row66.st !== 'idle' || Q.row66.L.length > 0
  });

  /* this side up */
  const DOWN66 = [[0, -1], [-1, 0], [0, 1], [1, 0]];          // where everything falls to, for every quarter the sign has been turned clockwise
  part('upside', {
    set(s, Q) { const o = Q.sign66 = s.items.find(q => q.k === 'sign66'); if (!o) return false; o.up66 = { ...o.spec.room, d: 0, a: 0, from: 0, t: -9, turning: 0 }; Q.strapped = s.bots.filter(q => q.spec.strap66); for (const q of Q.strapped) { q.st66 = q.spec.strap66; q.body.setGravityScale(0); q.body.setFixedRotation(true); q.body.setTransform(V(q.st66.x, q.st66.y), q.st66.a); q.x = q.st66.x; q.y = q.st66.y; } return true; },
    knock(s, Q, o, by, J) {
      if (o === Q.sign66) { const U = o.up66; if (!by || by.type !== 'bunny' || U.turning || by.tip66 || J < 0.5) return; const p = pos(by), v = by.v66 || [1, 0], z = (p.x - o.x) * v[1] - (p.y - o.y) * v[0]; if (hypot(v[0], v[1]) < 3) return; by.tip66 = 1; U.turning = z < 0 ? 1 : -1; U.t = s.t; U.from = U.a; s.stat.tips66 = (s.stat.tips66 || 0) + 1; say(s, 'tip66', o, { way: U.turning }); return; }
      if (o.st66 && !o.out) return true;
    },
    hurt(s, Q, o) { return !!o.st66 && !Q.pass; },
    tick(s, Q, t) {
      const o = Q.sign66, U = o.up66; if (U.turning) { const k = min(1, (t - U.t) / 0.5), e = k * k * (3 - 2 * k); U.a = U.from - U.turning * e * PI / 2; if (k >= 0.6 && !U.over) { U.over = 1; U.d = (U.d + U.turning + 4) % 4; s.stat.down66 = U.d; for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still) q.body.setAwake(true); say(s, 'fallover66', o, { d: U.d }); } if (k >= 1) { U.turning = 0; U.over = 0; } }
      const [gx, gy] = DOWN66[U.d]; for (const l of [s.items, s.bots, s.bunnies]) for (const q of l) { if (q.dead || q.fixed || q.still || q.pin || q.sling || q.inside || q.st66) continue; const p = pos(q), inside = p.x > U.x0 && p.x < U.x1 && p.y > U.y0 && p.y < U.y1; if (inside !== !!q.room66) { q.room66 = inside; q.body.setGravityScale(inside ? 0 : 1); q.body.setAwake(true); } if (inside && q.body.getGravityScale() !== 0) { q.body.setGravityScale(0); q.body.setAwake(true); } if (inside && q.body.isAwake()) { const v = vel(q), w = q.type === 'bunny' ? 1 : 0.9, G = s.g * STEP * (q.k === 'ore7' && s.post && s.post.dark ? -1 : 1); q.body.setLinearVelocity(V(v.x * (gx ? 1 : w) + gx * G, v.y * (gy ? 1 : w) + gy * G)); if (q.k === 'ball7' || q.k === 'ore7') q.body.setAngularVelocity(q.body.getAngularVelocity() * 0.9); } }          // straight down, whichever way that is
      for (const q of Q.strapped) if (q.st66 && !q.out && !q.dead) { const side = abs(sin(q.st66.a)) > 0.5, hx = (side ? q.h : q.w) / 2, hy = (side ? q.w : q.h) / 2, hit = s.items.find(z => (z.k === 'ball7' || z.k === 'ore7') && !z.dead && s.shots && hypot(max(0, abs(pos(z).x - q.st66.x) - hx), max(0, abs(pos(z).y - q.st66.y) - hy)) < z.r + 0.06);
        if (hit) { q.st66 = null; Q.pass = 1; s.hurt(q, 99, true, 'dropped'); Q.pass = 0; q.body.setFixedRotation(false); filter(q, 0, 1, 65531); for (const z of s.items) if (z.k === 'ball7' || z.k === 'ore7') filter(z, 0, 4, 65535); continue; }          // a bowling ball goes right through them
        q.body.setTransform(V(q.st66.x, q.st66.y), q.st66.a); q.body.setLinearVelocity(V(0, 0)); q.body.setAngularVelocity(0); }
    },
    busy: (s, Q) => !!Q.sign66.up66.turning
  });

  /* the filing cabinet */
  part('cabinets', {
    set(s, Q) { Q.trays = s.items.filter(o => o.k === 'tray66'); if (!Q.trays.length) return false; for (const o of Q.trays) o.draw66 = { ...o.spec.tray, e: o.spec.tray.open, was: o.spec.tray.open, t: -9, y0: o.y }; Q.files = s.bots.filter(o => o.spec.tray66 !== undefined); for (const o of Q.files) { o.file66 = s.items[o.spec.tray66]; o.body.setGravityScale(0); o.body.setFixedRotation(true); o.y66 = o.y; } this.seat(s, Q); s.world.on('pre-solve', c => { const f = c.getFixtureA(), g = c.getFixtureB(), a = f.getBody().getUserData(), z = g.getBody().getUserData(), o = a.draw66 ? a : z.draw66 ? z : null; if (a.style === 'slot66' || z.style === 'slot66') { if ((a.style === 'slot66' ? z : a).type === 'bot') c.setEnabled(false); return; } if (o && !o.draw66.open && (o === a ? f : g).getUserData() === 'lip66') c.setEnabled(false); }); return true; },
    seat(s, Q) { for (const o of Q.files) { if (o.dead || o.out) continue; const T = o.file66.draw66, x = T.x + T.w * (1 - T.e) - 1.2; o.body.setActive(T.e > 0.3); o.body.setTransform(V(x, o.y66), 0); o.body.setLinearVelocity(V(0, 0)); o.x = x; o.in66 = T.e < 0.05; } },
    hurt(s, Q, o) { return !!o.file66 && !o.out && o.file66.draw66.e < 0.3 && !Q.pass; },
    call(s, Q, by, t) { const me = Q.trays.find(o => o.draw66.by === by); if (!me) return; const open = me.draw66.open; for (const o of Q.trays) if (o.draw66.open) { o.draw66.open = 0; o.draw66.t = t; say(s, 'shut66', o); } if (!open) { me.draw66.open = 1; me.draw66.t = t; s.stat.drawers66 = (s.stat.drawers66 || 0) + 1; say(s, 'pull66', me); } awake(s); },
    tick(s, Q, t) { for (const o of Q.trays) { const T = o.draw66, v = 4.6 / T.w * STEP, d = T.open - T.e; if (!d) { if (o.body.isActive() && o.v66) { o.v66 = 0; } continue; } T.e = abs(d) <= v ? T.open : T.e + sign(d) * v; o.body.setTransform(V(T.x + T.w * (0.5 - T.e), T.y0), 0); awake(s); if (T.e === T.open) say(s, 'slam66', o, { open: T.open }); } for (const o of Q.files) if (o.out && !o.fell66) { o.fell66 = 1; o.body.setGravityScale(1); o.body.setFixedRotation(false); } this.seat(s, Q); },
    busy: (s, Q) => Q.trays.some(o => o.draw66.e !== o.draw66.open)
  });

  /* ==================== how all of it hangs together ==================== */
  const set2 = X.set, air2 = X.air, busy2 = X.busy, knock2 = X.knock, hurt2 = X.hurt, gone2 = X.gone, call2 = X.call7, bell2 = X.press.bell;
  FLAT.mark66 = 1; for (const k of ['opener66', 'hole66', 'tank66', 'cradle66', 'fan66', 'phono66', 'dunk66', 'seat66', 'net66', 'tub66', 'gun66', 'brew66', 'plate66', 'cabin66', 'carpet66', 'grease66']) FLAT[k] = 1;
  X.set = s => {
    const own = set2(s); if (!s.items.some(o => o.style === 'mark66')) return own; const Q = s.mail66 = { todo: [], on: [] };
    for (const k in LEVELS) if (LEVELS[k].set(s, Q)) Q.on.push(LEVELS[k]); return true;
  };
  const each = (s, f, ...a) => { let r; for (const L of s.mail66.on) if (L[f]) r = L[f](s, s.mail66, ...a) || r; return r; };
  X.air = (s, t, all) => { air2(s, t, all); const Q = s.mail66; if (!Q || s.held) return; for (const b of s.bunnies) if (!b.dead) { const v = vel(b); b.v66 = [v.x, v.y]; } if (Q.todo.length) { const L = Q.todo; Q.todo = []; for (const f of L) f(); } each(s, 'tick', t); };
  X.busy = s => { if (busy2(s)) return true; return !!s.mail66 && !!each(s, 'busy', s.t); };
  X.knock = (s, o, by, J) => { if (s.mail66 && each(s, 'knock', o, by, J)) return true; return knock2(s, o, by, J); };
  X.hurt = (s, o, d) => { if (s.mail66 && each(s, 'hurt', o, d)) return true; return hurt2(s, o, d); };
  X.gone = (s, o, p) => { gone2(s, o, p); if (s.mail66) each(s, 'gone', o, p); };
  X.call7 = (s, by, t) => { call2(s, by, t); if (s.mail66) each(s, 'call', by, t); };
  /* a bell in here can be rung again right away, but only once by the same bunny, or the same stool */
  const ringer = o => { for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (u && (u.type === 'bunny' || u.type === 'item' && !u.fixed && c.other.isAwake()) && !(u.rang66 && u.rang66[o.id])) return u; } return null; };
  const lamp2 = X.press.lights7; X.press.lights7 = (s, o, t, who) => { if (s.mail66 && !who) { let ok = false; for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (u && u.type === 'bunny') ok = true; } if (!ok) return; } lamp2(s, o, t); };          // a lump that comes down on the switch does nothing to it
  X.press.bell = (s, o, t) => { if (!s.mail66) return bell2(s, o, t); const by = ringer(o); if (!by || t - (o.pressT || -9) < 0.3) return; (by.rang66 = by.rang66 || {})[o.id] = 1; o.pressT = -9; bell2(s, o, t); each(s, 'noise', o.x, o.y, 99); };
  const blast2 = Sim.prototype.blast; Sim.prototype.blast = function (x, y, R, push, dmg, from) { const e = this.mail66 && this.events.slice(-3).find(q => q.e === 'fart7' && abs(q.x - x) < 0.01 && abs(q.y - y) < 0.01), hold = this.mail66 && this.mail66.taped ? this.mail66.taped.filter(q => !q.dead && !q.inside) : []; for (const q of hold) q.inside = true; const r = blast2.call(this, x, y, R, push, dmg, from); for (const q of hold) q.inside = false; if (this.mail66) { if (R > 1.5) each(this, 'boom', x, y, R); if (R > 2) each(this, 'noise', x, y, R + 5); if (e) each(this, 'gas', x, y, R); } return r; };

  /* ---------------- stars ---------------- */
  const some = (n, one, more) => n < 2 ? one : `${['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'][n] || n} ${more}`;
  Object.assign(GOALS, {
    chain66: { ok: (s, n) => (s.stat.chain66 || 0) >= n, say: n => `Set off ${some(n, 'a box', 'boxes')} in one chain and win` },
    rips66: { ok: (s, n) => (s.stat.riprun || 0) >= n, say: n => `Rip ${some(n, 'a parachute', 'parachutes')} with one bunny` },
    eaten66: { ok: (s, n) => (s.stat.eaten66 || 0) >= n, say: n => `Feed ${some(n, 'a robot', 'robots')} to the alligator` },
    chairless66: { ok: (s, n) => (s.stat.records || 0) <= n, say: n => n < 2 ? 'Win with the first song' : `Win within ${some(n, 'one song', 'songs')}` },
    salami66: { ok: s => !s.stat.salami66, say: () => 'Win without anything happening to the salami' },
    unseen66: { ok: s => !s.stat.peeped, say: () => 'Win without anybody seeing you through the peephole' },
    flushes66: { ok: (s, n) => (s.stat.flushes || 0) <= n && !s.stat.gurgles, say: n => `Win with ${some(n, 'one flush', 'flushes')} and not a single gurgle` },
    sizes66: { ok: (s, n) => (s.stat.sizes || 0) >= n, say: n => `Get a ball into every one of the ${some(n, 'holes', 'holes')}` },
    binned66: { ok: (s, n) => (s.stat.binned || 0) >= n, say: n => `Get ${some(n, 'a load', 'loads')} into the can and win` },
    cocks66: { ok: (s, n) => (s.stat.cocks || 0) <= n, say: n => n ? `Win and turn the cock no more than ${n < 2 ? 'once' : 'twice'}` : 'Win without touching the cock' }
  });
  Sim.Mail66 = { PUFF66, UP66, RX, RY, FLY, SHY, REACH66, FUSE, pos, scare, part, some };
  return Sim;
});
