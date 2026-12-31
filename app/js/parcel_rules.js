/* Dust-Up: Nice Package, the parcel campaign. The rules and the building tools, no drawing (that is in parcel_art.js).
   What is new in here: parcels with something in them (`parcel`), the bunny who eats them (snacky, whom players know as Muncher) and the bunny who leaves one behind (scooter, Deuce);
   pneumatic tubes that suck at one end and blow at the other (`tube`), hover pads that sink under a load (`pad`), drones who only stay up while they can see their leader (`swarm`, `heed`),
   a tank that grabs whatever comes near him (`claw`), a rubber stamp the size of a car (`stamper`), a beam that must not be broken (`eye`), dark matter and the light switch it depends on (`ore`, `lights`),
   a roller coaster (`coaster`), springs (`boing`), jets out of a burst main that share one pressure (`jets`), and a wheel in the sewer that lifts whatever floats (`noria`).
   Like everything else in the game none of it does a thing until somebody has thrown something, and there is no luck in any of it, so replays always go the same way. A fort that uses none of it never comes near this file. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./gears4.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, SWITCH, STEP, MAT, KIND, BOT, BUNNY, BEST, GOALS } = Sim, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, atan2, PI, sqrt } = Math, TAU = PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, norm = a => { a = (a + PI) % TAU; return (a < 0 ? a + TAU : a) - PI; };

  /* ---------------- stuff ---------------- */
  Object.assign(MAT, {
    parcel: { density: 0.34, friction: 0.68, bounce: 0.05, hp: 1.8, hpA: 1.2, min: 0.85, keep: 0.84, score: 75 },        // cardboard, tape and wishful thinking
    dung:   { density: 4.40, friction: 0.95, bounce: 0.02, hp: 80,  hpA: 0,   min: 9,    keep: 0.40, score: 20 },         // what Deuce leaves behind
    vinyl7: { density: 0.07, friction: 0.50, bounce: 0.28, hp: 60,  hpA: 0,   min: 9,    keep: 0.70, score: 60 },         // an inflatable date
    drape:  { density: 0.10, friction: 0.30, bounce: 0,    hp: 0.2, hpA: 0,   min: 0.1,  keep: 0.99, score: 40 },         // cloth on a rail: it is in nobody's way
    dung7:  { density: 0.30, friction: 0.60, bounce: 0.03, hp: 60,  hpA: 0,   min: 9,    keep: 0.60, score: 40 },         // strong brown paper
    ore7:   { density: 2.60, friction: 0.55, bounce: 0.08, hp: 60,  hpA: 10,  min: 6,    keep: 0.30, score: 160 }         // dark matter
  });
  Object.assign(KIND, {
    parcel:  { mat: 'parcel', w: 1.15, h: 1.15, x: 1 },
    deuce:   { mat: 'dung', w: 0.66, h: 0.56, x: 1 },
    ball7:   { mat: 'bowl', r: 0.46, x: 1 },
    date7:   { mat: 'vinyl7', r: 0.42, x: 1 },
    pad7:    { mat: 'iron', w: 3.2, h: 0.36, x: 1 },
    bag7:    { mat: 'dung7', w: 2.7, h: 2.3, x: 1 },
    stamp7:  { mat: 'iron', w: 1.8, h: 0.6, still: true, moves: true, x: 1 },
    ore7:    { mat: 'ore7', r: 0.46, x: 1 },
    slab7:   { mat: 'ore7', w: 2.4, h: 0.5, x: 1 },
    drape7:  { mat: 'drape', w: 1.4, h: 2, still: true, x: 1 },
    cart7:   { mat: 'iron', w: 1.8, h: 0.62, still: true, moves: true, x: 1 }
  });
  Object.assign(BOT, {
    claw:    { w: 1.88, h: 1.42, hp: 10,  min: 1.35, density: 1.30, score: 4500, x: 1 },                                   // the Ball Crusher: grabs the first thing that comes within reach, and crushes it. If he can
    head7:   { w: 2.80, h: 2.20, hp: 26,  min: 2.2,  density: 0.46, score: 20000, cap: 10, hover: 1, chief: 1, x: 1 },    // Head Office. He holds his desk in front of him, and turns it toward whoever has hit him last
    plumb7:  { w: 2.30, h: 2.40, hp: 33,  min: 1.6,  density: 0.70, score: 20000, cap: 12, hover: 1, chief: 1, x: 1 },    // the Plumber. Hard as nails everywhere but in one place, and that is on show. Every time he is hit there he goes on to his next job
    ring7:   { w: 3.00, h: 2.70, hp: 23,  min: 2.2,  density: 1.10, score: 20000, cap: 10, chief: 1, x: 1 },               // the Ringmaster. Nothing hurts him but what he has picked up himself. And a train
    post7:   { w: 3.00, h: 6.00, hp: 29.5,  min: 1.2,  density: 0.40, score: 30000, cap: 10, hover: 1, chief: 1, x: 1 },    // the Postmaster General. Whatever comes over his counter goes back to the sender. While he is still swinging, he cannot do it again
    swarm:   { w: 1.02, h: 0.96, hp: 2.4, min: 0.70, density: 0.74, score: 2800, hover: 1, x: 1 }                         // a drone. He does what his leader does, for as long as he can see him
  });
  Object.assign(BUNNY, {
    snacky:  { r: 0.50, density: 1.75, power: 'spit', bounce: 0.24, roll: 0.04 },
    scooter: { r: 0.42, density: 2.40, power: 'dump', bounce: 0.36, roll: 0.06 }
  });
  Object.assign(BEST, { snacky: { parcel: 2, card: 1.5, cake: 1.6, wood: 1.2 }, scooter: { parcel: 1.4 } });
  BEST.shimmer.parcel = 1.4; BEST.glint.parcel = 1.6; BEST.achoo.parcel = 1.2;
  for (const k of ['lights7', 'brake7', 'hammer7']) SWITCH[k] = 1;
  const HARD = { bowl: 1, iron: 1, dung: 1, ore7: 1, metal: 1, magnet: 1, ceramic: 1 },                                     // too much for a claw, a stamp or a set of teeth
    CHEW = { wood: 1, card: 1, paper: 1, wax: 1, glass: 1, sugar: 1, soap: 1, foam: 1, cake: 1, hay: 1, veg: 1, parcel: 1, plastic: 1, vinyl: 1, can: 1, rock: 1, brick: 1, frost: 1, china: 1, gourd: 1, cork: 1, raft: 1 },
    FLAT = { tube7: 1, eye7: 1, track7: 1, frame7: 1, wheel7: 1, ferris7: 1, sign7: 1, main7: 1, tower7: 1, mirror7: 1, flap7: 1 },                                       // painted on the wall behind: nobody bumps into it
    TOUGH = { deuce: 1, ball7: 1, date7: 1, bag7: 1, pad7: 1, stamp7: 1, ore7: 1, slab7: 1, cart7: 1 };                             // what the machine depends on does not break
  X.shape.swarm = (body, f, w, h) => { const x = w / 2 - 0.02, y = h / 2 - 0.02; body.createFixture(new pl.Circle(V(0, 0), h * 0.42), f); body.createFixture(new pl.Box(x, 0.09, V(0, y * 0.5)), { ...f, density: f.density * 0.6 }); return w * h * 0.6; };
  X.shape.claw = (body, f, w, h) => { const x = w / 2 - 0.01, y = h / 2 - 0.01; body.createFixture(new pl.Polygon([V(-x, -y), V(x, -y), V(x, -y + 0.52), V(-x, -y + 0.52)]), { ...f, density: f.density * 1.5, friction: 0.8 }); body.createFixture(new pl.Polygon([V(-x * 0.62, -y + 0.52), V(x * 0.86, -y + 0.52), V(x * 0.7, y), V(-x * 0.42, y)]), f); return w * h; };
  /* a hover pad: a slab, and if it has a pole, a pole with a plate on top of it. A plate is as slippery as a wet bar, and stop is how high the stop at its far end is (below 0: at its near end) */
  X.shape.ring7 = X.shape.claw;
  X.shape.pad7 = (body, f, w, h, s) => { const D = s.pad || {}; body.createFixture(new pl.Box(w / 2 - 0.008, h / 2 - 0.008), { ...f, density: 0.6 }); if (D.pole) { const p = D.plate || 1.9, g = { ...f, density: 0.25, friction: D.slick === undefined ? 0.03 : D.slick, restitution: 0 }; body.createFixture(new pl.Box(0.09, D.pole / 2, V(0, h / 2 + D.pole / 2)), g); body.createFixture(new pl.Box(p / 2, 0.09, V(0, h / 2 + D.pole)), g); if (D.stop) body.createFixture(new pl.Box(0.07, abs(D.stop) / 2, V((p / 2 - 0.07) * (D.stop < 0 ? -1 : 1), h / 2 + D.pole + 0.09 + abs(D.stop) / 2)), g); } return w * h; };
  X.shape.bag7 = (body, f, w, h) => { const t = 0.12, y = h / 2 - 0.008, x = w / 2 - 0.008; body.createFixture(new pl.Box(x, t / 2, V(0, y - t / 2)), f); for (const e of [-1, 1]) body.createFixture(new pl.Box(t / 2, y - t / 2, V(e * (x - t / 2), -t / 2)), f); return t * (w + 2 * h); };          // a big paper bag, upside down
  X.shape.cart7 = (body, f, w, h) => { const x = w / 2, y = h / 2; body.createFixture(new pl.Polygon([V(-x * 0.86, -y), V(x * 0.86, -y), V(x, -y + h * 0.5), V(-x, -y + h * 0.5)]), f); for (const e of [-1, 1]) body.createFixture(new pl.Box(0.08, h * 0.32, V(e * (x - 0.08), y * 0.36)), f); return w * h; };

  /* ---------------- paths, with their corners rounded off ---------------- */
  function trace(pts, r = 0.9) {
    const P = [[pts[0][0], pts[0][1]]]; for (let i = 1; i < pts.length - 1; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1], u = hypot(b[0] - a[0], b[1] - a[1]) || 1, w = hypot(c[0] - b[0], c[1] - b[1]) || 1, q = min(b[2] === undefined ? r : b[2], u / 2, w / 2), s = [b[0] - (b[0] - a[0]) / u * q, b[1] - (b[1] - a[1]) / u * q], e = [b[0] + (c[0] - b[0]) / w * q, b[1] + (c[1] - b[1]) / w * q]; for (let k = 0; k <= 10; k++) { const t = k / 10, m = 1 - t; P.push([m * m * s[0] + 2 * m * t * b[0] + t * t * e[0], m * m * s[1] + 2 * m * t * b[1] + t * t * e[1]]); } }
    const z = pts[pts.length - 1]; P.push([z[0], z[1]]); return ruler(P);
  }
  const ruler = P => { const Q = [P[0]], D = [0]; for (let i = 1; i < P.length; i++) { const p = Q[Q.length - 1], d = hypot(P[i][0] - p[0], P[i][1] - p[1]); if (d < 1e-4) continue; Q.push(P[i]); D.push(D[D.length - 1] + d); } return { P: Q, D, L: D[D.length - 1] }; };
  /* where something is that has come d along it, and which way it is going there */
  function along(T, d) { const { P, D } = T; let a = 0, b = P.length - 1; if (d <= 0) b = 1; else if (d >= T.L) a = P.length - 2; else while (b - a > 1) { const m = a + b >> 1; if (D[m] > d) b = m; else a = m; } if (d <= 0) a = 0; const l = D[a + 1] - D[a] || 1, k = (d - D[a]) / l, u = [(P[a + 1][0] - P[a][0]) / l, (P[a + 1][1] - P[a][1]) / l]; return [P[a][0] + u[0] * l * k, P[a][1] + u[1] * l * k, u[0], u[1]]; }
  /* a track is a list of points with a smooth line through all of them */
  function smoothed(pts) { const P = [], n = pts.length, g = i => pts[clamp(i, 0, n - 1)]; for (let i = 0; i < n - 1; i++) { const [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; for (let k = 0; k < 14; k++) { const t = k / 14, t2 = t * t, t3 = t2 * t, f = j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3); P.push([f(0), f(1)]); } } P.push(pts[n - 1].slice(0, 2)); return ruler(P); }

  /* ---------------- building tools ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => {
    const { items, bots } = c, num = () => items.length - 1, wall = (style, x, y, w, h, more) => { items.push({ k: 'prop', x, y, w, h, a: 0, seed: c.next(), fixed: true, style, ...more }); return num(); };
    const box = pts => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = min(...xs), x1 = max(...xs), y0 = min(...ys), y1 = max(...ys); return [(x0 + x1) / 2, (y0 + y1) / 2, max(0.6, x1 - x0), max(0.6, y1 - y0)]; };
    (b.mail7 = b.mail7 || []).push({
      /* a parcel. has: what is in it. 'ball' (it is heavy), 'date' (it swells up and floats), 'beans' (it goes off), or nothing worth having ('junk'). It stands at height y, like anything else that is put down */
      parcel(has, x, y, o = {}) { return b.put('parcel', x, y, { ...o, with: { has, t: o.t, aim: o.aim } }); },
      /* ... on a string that goes up to height up */
      hung(has, x, y, up, o = {}) { b.hang('parcel', x, y, up, { ...o, with: { has, t: o.t, aim: o.aim } }); return b; },
      /* a pneumatic tube along pts: it sucks at the first point and blows at the last. Bunnies, parcels, balls and small robots all fit. by: the letter that throws the points over to the other branch, alt, which starts from the same place (or a list of letters, any of which does it; then the letters are painted on it, and on the buttons). turn: the letter that turns the fan round, so that it sucks where it blew.
         load: what is stuck in there already, the first one nearest to the way out: [[kind, options], ...]. A tube with something stuck in it is a tube where one has to go in before one comes out. v: how fast. both: it can be filled from either end. reach: how far it sucks. pull: how far the other end sucks, and in every direction, once the fan has turned round (that empties a room). slot: how far in the first thing sits, for a tube that forks after that */
      tube(pts, o = {}) {
        const all = o.alt ? [...pts, ...o.alt] : pts, B = box(all), i = wall('tube7', ...B, { aim: o.aim === undefined ? 1 : o.aim, at2: [pts[0][0] - B[0], pts[0][1] - B[1]], tube: { pts, alt: o.alt, by: o.by, turn: o.turn, v: o.v || 13, both: o.both ? 1 : 0, reach: o.reach || 1.9, pull: o.pull, load: null, slot: o.slot, gap: o.gap || 1.3, lid: o.lid, r: o.r, shut: o.shut } });
        if (o.load) { const T = trace(pts, o.r), L = items[i].tube.load = []; o.load.forEach(([k, q = {}], j) => { const [x, y, ux, uy] = along(T, (o.slot === undefined ? T.L - 0.8 : o.slot) - j * (o.gap || 1.3)), d = KIND[k]; b.lay(k, x, y, 0, q); Object.assign(items[num()], q.with || {}, q.has ? { has: q.has } : {}); L.push(num()); }); }
        return i;
      },
      /* a hover pad with its underside at y. It carries what is built inside fn, and floats exactly there as long as that is all on it. Take something off and it comes up; put something on and it goes down: sag is how far, for every bunny's weight. up, down: how far it can go. a: it leans, and is slippery, so that whoever is on it gets off as soon as there is a way out */
      pad(x, y, w, o = {}, fn) { const i = items.length; b.put('pad7', x, y, { w, a: o.a || 0, strong: 99, with: { pad: { sag: o.sag || 0.5, damp: o.damp, pole: o.pole, plate: o.plate, stop: o.stop, slick: o.slick } } }); items[i].slick = !!o.a; b.groove(i, -(o.down === undefined ? 3 : o.down), o.up === undefined ? 5 : o.up); const n = [items.length, bots.length]; if (fn) fn(y + KIND.pad7.h, y + KIND.pad7.h + (o.pole || 0) + 0.09); items[i].pad.load = [n[0], items.length, n[1], bots.length]; return i; },
      /* a booth of armored glass around x, y: nothing gets in, but one can see through it. open: 1, no roof; 2, no floor */
      booth(x, y, w = 1.7, h = 1.7, open) { const t = 0.16; for (const [u, v, p, q] of [[0, h / 2, w + t, t], [0, -h / 2, w + t, t], [-w / 2, 0, t, h - t], [w / 2, 0, t, h - t]].filter((q, i) => i !== (open || 0) - 1)) items.push({ k: 'prop', x: x + u, y: y + v, w: p, h: q, a: 0, seed: c.next(), fixed: true, style: 'booth7', clear: 1 }); return b; },
      /* a pane of the same glass, from corner to corner */
      glass(x0, y0, x1, y1) { items.push({ k: 'prop', x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, a: 0, seed: c.next(), fixed: true, style: 'booth7', clear: 1 }); return b; },
      /* a pane of it that hangs at an angle, from one end to the other */
      pane(x0, y0, x1, y1) { items.push({ k: 'prop', x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: hypot(x1 - x0, y1 - y0), h: 0.16, a: atan2(y1 - y0, x1 - x0), seed: c.next(), fixed: true, style: 'booth7', clear: 1 }); return b; },
      /* a sign on the wall behind: t is what it says, one string for every line, the first one big. Nobody bumps into it. feet: it stands on two posts that go down that far; up: it hangs from strings that long */
      notice(x, y, w, h, t, o = {}) { wall('sign7', x, y, w, h, { t: [].concat(t), hue: o.hue || 0, feet: o.feet || 0, up: o.up || 0, tilt: o.tilt || 0 }); return b; },
      /* the last robot is a leader, or follows one */
      leads(id = 'A', o = {}) { const q = bots[bots.length - 1]; q.lead = id; if (o.route) { q.route = o.route; q.call = o.by; q.pace = o.v || 3; } return b; }, heeds(id = 'A') { bots[bots.length - 1].heed = id; return b; },          // route: where he flies next every time the letter by is called, and round again. The whole flock keeps its places around him
      /* the last drone is carrying a parcel, on a string this long. When he goes, it goes */
      hauls(has, drop = 1, o = {}) { const n = bots.length - 1, q = bots[n], K = KIND.parcel, h = o.h || K.h; b.put('parcel', q.x, q.y - 0.4 - drop - h, { ...o, with: { has, aim: o.aim } }); c.ropes.push({ i: num(), at: [0, h / 2], a: [q.x, q.y - 0.4], la: [0, -0.4], bot: n, load7: 1 }); return b; },
      /* which way the last robot is looking: -1 is to the left, 1 to the right */
      facing(way) { bots[bots.length - 1].face = way; bots[bots.length - 1].way = way; return b; },
      /* the Postmaster General on his office chair. sink: how far the chair goes down every time he is hit */
      postmaster(x, y, o = {}) { b.bot('post7', x, y, o); bots[bots.length - 1].sink = o.sink || 0; return b; },
      /* a flap in the sorting rack: from the left anybody goes straight through it, but whatever is sent back hits it. Then it calls the letter by, or throws her out again (kick: how fast), or lets the gas into his chair (chair). Once */
      outlet(x, y, h, o = {}) { items.push({ k: 'prop', x, y, w: 0.3, h, a: 0, seed: c.next(), fixed: true, style: 'flap7', by: o.by, kick: o.kick, chair: o.chair }); return b; },
      /* the Plumber, and his jobs for today: [x, height of his feet, number of the hole he sits on, if any], ... */
      plumber(jobs, o = {}) { b.bot('plumb7', jobs[0][0], jobs[0][1], o); bots[bots.length - 1].jobs = jobs; return b; },
      /* a claw: way -1 is to the left, 1 to the right */
      claw(x, y, way = -1, o = {}) { b.bot('claw', x, y, o); bots[bots.length - 1].way = way; return b; },
      /* the big stamp: it hangs at top and comes down as far as foot when its letter is called */
      stamper(x, top, foot, by, o = {}) { const w = o.w || KIND.stamp7.w; wall('frame7', x, (top + 1.6) / 2, w + 0.9, top + 1.6, { press: { top, foot, w } }); items.push({ k: 'stamp7', x, y: top + 0.3, w, h: 0.6, a: 0, seed: c.next(), stamp: { top: top + 0.3, foot: foot + 0.3, by, hold: o.hold || 0.5 } }); return num(); },
      /* a beam of light from one place to another. Whatever breaks it calls the letter by */
      eye(x0, y0, x1, y1, by, o = {}) { return wall('eye7', (x0 + x1) / 2, (y0 + y1) / 2, max(0.3, abs(x1 - x0)), max(0.3, abs(y1 - y0)), { eye: [x0, y0, x1, y1], by, hue: o.hue }); },
      /* a lump of dark matter: heavy with the lights on, and it falls up with the lights off */
      ore(x, y, r = 0.46) { return b.put('ore7', x, y, { w: r * 2, h: r * 2 }); },
      slab(x, y, w = 2.4, h = 0.5) { return b.put('slab7', x, y, { w, h }); },
      lights(x, y, w = 0.9, off) { wall('lights7', x, y, w, w, off ? { off: 1 } : {}); return b; },          // off: it is dark already when the fort begins
      /* the last sliding door listens to a second letter as well */
      also(by) { items[num()].by2 = by; return b; },
      /* a roller coaster along pts, and its cart, waiting at number at (a point of the track; 1.5 is halfway between two). hold: the letter of the brake that keeps it there, or 1 if only a push will do; nothing, and it stands in a dip. mass: how hard it is to push. end: 'fly' (off it goes), 'stop'. solid: [from, to], the part of the track that is a wall to everybody else */
      coaster(pts, o = {}) {
        const T = smoothed(pts), t = o.at || 0, i = floorAt(T, pts, t), [x, y, ux, uy] = along(T, i), a = atan2(uy, ux); wall('track7', ...box(T.P), { track: { pts, solid: o.solid && o.solid.map(k => floorAt(T, pts, k)), at: i, hold: o.hold, mass: o.mass || 2.4, end: o.end || 'fly', mu: o.mu === undefined ? 0.1 : o.mu, posts: o.posts, gap: o.gap } });
        items.push({ k: 'cart7', x: x - sin(a) * 0.36, y: y + cos(a) * 0.36, w: KIND.cart7.w, h: KIND.cart7.h, a, seed: c.next(), track: num() }); return num();
      },
      /* a strength tester: hit the pad at x, y hard enough, from above, and the puck goes all the way up to the bell, which calls the letter by. high: how tall it is, need: how hard that is (a flat throw is worth about 10, a Fluff out of the sky 90, a Clod slam 600) */
      hammer(x, y, high, need, by, o = {}) { const X = x + (o.off === undefined ? 1.1 : o.off); wall('tower7', X, y + high / 2, 0.9, high, { tower: { need, high, size: o.size } }); const i = num(); items.push({ k: 'prop', x, y: y + 0.16, w: o.w || 1.3, h: 0.34, a: 0, seed: c.next(), fixed: true, style: 'hammer7', by, need, high, tower: i }); return num(); },
      /* a big wheel round x, y with a cabin for everybody in the list who, counterclockwise from the right: a robot, a parcel (what is in it), or 0 for nobody. A curtain hangs in front of every one of them. It stands still: this ride has been closed down */
      bigwheel(x, y, R, who, o = {}) {
        wall('ferris7', x, y, R * 2 + 2, R * 2 + 2, { ferris: { x, y, R, n: who.length } }); const n = who.length, W = o.w || 0.95, H = 0.8, S = 0.36; who.forEach((k, i) => { const a = (i + 0.5) * TAU / n, X = x + cos(a) * R, Y = y + sin(a) * R; b.land('cabin', [[X - W, Y - H - 0.16], [X - W, Y - H], [X - 0.62, Y - H], [X - 0.62, Y - H + S], [X + 0.62, Y - H + S], [X + 0.62, Y - H], [X + W, Y - H], [X + W, Y - H - 0.16]]); if (BOT[k]) b.bot(k, X, Y - H + S); else if (k) b.parcel(k, X, Y - H + S, { w: 0.85, h: 0.85 }); b.curtain(X, Y - H, W * 2 - 0.04, H * 2, { hue: i }); }); return b;
      },
      /* a mirror on the wall behind that shows who is behind the curtains of a big wheel: who, the same list. flips: how many mirrors it went through (one, and left is right). t: the sign that is also in the picture, so that one can tell. Nobody bumps into it */
      mirror(x, y, w, h, o = {}) { wall('mirror7', x, y, w, h, { who: o.who, flips: o.flips === undefined ? 1 : o.flips, t: o.t }); return b; },
      /* a curtain: a thin cloth that anything goes through, and that tells nobody what is behind it until then */
      curtain(x, y, w, h, o = {}) { b.put('drape7', x, y, { w, h, with: { drape: 1, hue: o.hue, t: o.t, aim: o.aim } }); return b; },
      /* a spring: whatever lands on it leaves at v, a degrees up (90 is straight up). by: it is folded away until its letter is called */
      boing(x, y, a, v = 12, o = {}) { const r = (a - 90) * PI / 180; items.push({ k: 'prop', x, y, w: o.w || 1.5, h: 0.42, a: r, seed: c.next(), fixed: true, style: 'boing7', aim: o.aim === undefined ? 1 : o.aim, kick: [cos(a * PI / 180) * v, sin(a * PI / 180) * v], by: o.by }); return num(); },
      /* holes in one main at height y: [[x, who], ...]. Every hole blows somebody (or something) up into the air; high is how high when all of them are open, and what one loses the others share. Something heavy over a hole plugs it. roof: how high the ceiling is */
      jets(y, list, o = {}) {
        const n = list.length, xs = list.map(q => q[0]), id = o.id || 'J'; wall('main7', (min(...xs) + max(...xs)) / 2, y - 0.45, max(...xs) - min(...xs) + 2.4, 0.9, { main: { id, y, xs, high: o.high || 2.4, n } });
        list.forEach(([x, k, q = {}], i) => { if (!k || k === '-') return; const h = o.high || 2.4; if (BOT[k]) { b.bot(k, x, y + h - BOT[k].h / 2, q); bots[bots.length - 1].jet = [id, i]; } }); return b;
      },
      /* a wheel with scoops on it, in the sludge at x, y (its axle), R across the arms. Once somebody has thrown something it goes round, and whatever floats up to it is lifted out and thrown off at off degrees (0 is to the right, 90 the top) */
      noria(x, y, R, o = {}) { wall('wheel7', x, y, R * 2.3, R * 2.3, { aim: o.aim === undefined ? 1.5 : o.aim, at2: [0, -R * 0.8], wheel: { x, y, R, w: o.w || 1.1, way: o.way || 1, off: o.off === undefined ? 60 : o.off, v: o.v || 5, n: o.n || 6 } }); return num(); }
    });
  });
  const floorAt = (T, pts, t) => { const i = Math.floor(t), a = pts[clamp(i, 0, pts.length - 1)], z = pts[clamp(i + 1, 0, pts.length - 1)], near = p => { let b = 0, e = 1e9; T.P.forEach((q, k) => { const d = hypot(q[0] - p[0], q[1] - p[1]); if (d < e) { e = d; b = k; } }); return T.D[b]; }; const u = near(a), w = near(z); return u + (w - u) * (t - i); };

  /* ---------------- getting ready ---------------- */
  const set0 = X.set, air0 = X.air, busy0 = X.busy, knock0 = X.knock, hurt0 = X.hurt, gone0 = X.gone, tick0 = X.tick, riders0 = X.riders, ko0 = X.ko;
  const awake = s => { for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still && !q.pin && !q.pipe7) q.body.setAwake(true); };
  const MINE = o => { const k = o.k, S = o.style; return KIND[k] && (k === 'parcel' || TOUGH[k]) || FLAT[S] || S === 'lights7' || S === 'boing7' || S === 'brake7'; };
  X.set = s => {
    const own = set0(s), lv = s.level, it = s.items, eaters = lv.q.includes('snacky'), mine = eaters || lv.q.includes('scooter') || it.some(MINE) || s.bots.some(b => b.k === 'claw' || b.k === 'swarm' || b.k === 'head7' || b.k === 'plumb7' || b.k === 'ring7' || b.k === 'post7' || b.spec.jet); if (!mine) return own;
    const P = s.post = { tubes: [], pads: [], eyes: [], stamps: [], flocks: {}, claws: s.bots.filter(b => b.k === 'claw' || b.k === 'ring7'), heads: s.bots.filter(b => b.k === 'head7'), plumbs: s.bots.filter(b => b.k === 'plumb7'), desk: s.bots.filter(b => b.k === 'post7'), flaps: it.filter(o => o.style === 'flap7'), ores: it.filter(o => o.mat === 'ore7'), dark: 0, carts: [], testers: it.filter(o => o.style === 'hammer7'), boings: it.filter(o => o.style === 'boing7'), mains: [], wheels: [], eat: [], back: [], todo: [], flung: [], later: [] };
    for (const o of it) if (FLAT[o.style]) o.body.setActive(false);
    for (const o of it) if (o.style === 'tube7') {
      const D = o.spec.tube, T = { o, D, way: 0, rev: 0, main: trace(D.pts, D.r), alt: D.alt ? trace(D.alt, D.r) : null, run: [], Q: [], shut: D.shut ? 1 : 0 }; o.tube = T; o.hue7 = P.tubes.length; P.tubes.push(T); if (D.load) for (const i of D.load) { const q = it[i], e = { o: q, d: 0 }; T.Q.push(e); } T.Q.forEach((e, j) => { e.d = e.goal = slot(T, j); hold7(e.o, T); place(e.o, T.main, e.d, 0); });
    }
    for (const o of it) if (o.k === 'pad7') { const D = o.spec.pad, L = D.load || [0, 0, 0, 0]; let m = 0; for (let i = L[0]; i < L[1]; i++) if (!it[i].fixed) m += it[i].body.getMass(); for (let i = L[2]; i < L[3]; i++) m += s.bots[i].body.getMass(); const M = o.body.getMass(), k = s.g / D.sag; o.body.setGravityScale(0); o.pad = { k, home: o.y + m * D.sag, c: D.damp || 0.62 * sqrt(k * (M + m)), m }; o.railed = 1; P.pads.push(o); }
    for (const o of P.heads) o.face7 = o.spec.face || -1; for (const o of P.plumbs) { o.job = 0; o.shiftT = 0; }
    for (const o of it) if (o.style === 'eye7') { o.seen = 0; P.eyes.push(o); }
    for (const o of it) if (o.k === 'stamp7') { o.st = 0; P.stamps.push(o); }
    for (const b of s.bots) for (const k of ['lead', 'heed']) { const id = b.spec[k]; if (!id) continue; const F = P.flocks[id] = P.flocks[id] || { lead: null, men: [] }; if (k === 'lead') F.lead = b; else F.men.push(b); }           // a leader can have a leader of his own
    for (const id in P.flocks) { const F = P.flocks[id], L = F.lead; for (const m of [L, ...F.men]) if (m && m.load && m.home) { m.sag7 = m.load.o.body.getMass() * s.g / (24 * m.body.getMass()); m.home[1] += m.sag7; } if (L && L.home) { F.at = [L.home[0], L.home[1]]; F.men.forEach(m => { if (m.home) m.off7 = [m.home[0] - F.at[0], m.home[1] - F.at[1]]; }); if (L.spec.route) { F.leg = 0; F.to = F.at; for (const m of [L, ...F.men]) solid7(m, -9); } } }          // everybody's place in the formation. Whoever flies in one does not bump into the others, not even on his way down
    for (const o of it) if (o.k === 'cart7') { const D = it[o.spec.track].spec.track, T = smoothed(D.pts); o.cart = { T, D, d: D.at, u: 0, held: D.hold ? 1 : 0, off: 0 }; P.carts.push(o); if (D.solid) { const Q = [], [d0, d1] = D.solid, n = Math.ceil((d1 - d0) / 0.3); for (let i = 0; i <= n; i++) { const [x, y, ux, uy] = along(T, d0 + (d1 - d0) * i / n); Q.push(V(x + uy * 0.06, y - ux * 0.06)); } const w = s.world.createBody(); w.createFixture(new pl.Chain(Q, false), { friction: 0.4, restitution: 0.1 }); w.setUserData({ type: 'ground', mat: 'metal', loop7: 1 }); } }
    if (it.some(o => o.style === 'lights7' && o.spec.off)) { P.dark = 1; for (const o of it) if (o.style === 'lights7') o.down = true; for (const q of P.ores) q.body.setGravityScale(-1); }
    for (const o of P.boings) { o.folded = o.spec.by ? 1 : 0; if (o.folded) o.body.setActive(false); }
    for (const o of it) if (o.style === 'main7') { const D = o.spec.main; o.main = { ...D, h: D.xs.map(() => D.high), to: D.xs.map(() => D.high), plug: D.xs.map(() => null), men: D.xs.map((x, i) => s.bots.find(b => b.spec.jet && b.spec.jet[0] === D.id && b.spec.jet[1] === i) || null) }; P.mains.push(o); for (const b of o.main.men) if (b) { b.home = [b.x, b.y]; b.body.setGravityScale(0); b.body.setAngularDamping(3); b.jetted = 1; } }
    for (const o of it) if (o.style === 'wheel7') { o.wheel = { ...o.spec.wheel, a: 0, on: [], way0: o.spec.wheel.way }; P.wheels.push(o); }
    /* Muncher goes straight through whatever he is about to eat. It cannot be taken out of the world in the middle of a bump, so it waits its turn */
    if (eaters) s.world.on('pre-solve', q => { const a = q.getFixtureA().getBody().getUserData(), z = q.getFixtureB().getBody().getUserData(), b = a.k === 'snacky' && a.type === 'bunny' ? a : z.k === 'snacky' && z.type === 'bunny' ? z : null; if (!b || b.sling || b.dead) return; const o = b === a ? z : a; if (o.eaten) { q.setEnabled(false); return; } if (o.type !== 'item' || o.dead || o.pipe7) return; if (o.k === 'parcel' && !b.belly7 || b.bite7 > s.t && edible(o)) { o.eaten = 1; q.setEnabled(false); P.eat.push([b, o]); } });
    if (it.some(o => o.k === 'drape7')) s.world.on('pre-solve', q => { const a = q.getFixtureA().getBody().getUserData(), z = q.getFixtureB().getBody().getUserData(), o = a.k === 'drape7' ? a : z.k === 'drape7' ? z : null; if (!o) return; q.setEnabled(false); const u = o === a ? z : a; if (o.eaten || !s.shots || u.type !== 'bunny' && !(u.type === 'item' && !u.fixed && hypot(u.body.getLinearVelocity().x, u.body.getLinearVelocity().y) > 1.5)) return; o.eaten = 1; P.todo.push(['drape', o]); });
    return true;
  };
  const slot = (T, j) => (T.D.slot === undefined ? T.main.L - 0.8 : T.D.slot) - j * T.D.gap, edible = o => CHEW[o.mat] && !o.fixed && !o.still && o.area < 2.6 && !(o.spec.strong >= 5) && !TOUGH[o.k] && !o.railed && !o.driven;
  /* something in a tube is out of the world for the time being */
  function hold7(o, T) { o.pipe7 = T; if (o.type === 'bunny') { if (o.touchT < 0) o.touchT = 0.0001; o.inside = { t: 1e9, tube: 1 }; } o.body.setActive(false); }
  function place(o, T, d, back) { const [x, y, ux, uy] = along(T, d), k = back ? -1 : 1; o.body.setTransform(V(x, y), o.r || o.type === 'bunny' ? o.body.getAngle() - 0.09 : o.body.getAngle()); o.vx = ux * k * 12; o.vy = uy * k * 12; }

  /* ---------------- who hits whom ---------------- */
  X.knock = (s, o, by, J) => {
    if (o.pipe7 || !(by && by.type === 'bunny') && (o.wind7 && s.t - o.wind7 < 0.45 || o.flungT && !o.out && s.t - o.flungT < 6)) return true;                             // in the draught: he bumps into things, but gently
    if (TOUGH[o.k]) { if (by && by.type === 'bunny') o.stir = 1; if (o.k === 'cart7' && by && by.type === 'bunny' && J > 0.6) s.post.todo.push(['push', o, by, J, by.vx, by.vy]); if ((o.k === 'ball7' || o.k === 'pad7') && J > 4 && s.t - (o.bongT || -9) > 0.3) { o.bongT = s.t; s.events.push({ e: 'clunk7', x: o.x, y: o.y, J }); } return true; }
    if (o.fallT || o.liftT) return true;                                                                                      // on his way up or down nobody can hurt him any more than he is about to be
    if (o.k === 'head7' && by) {
      const q = by.body ? by.body.getPosition() : null, e = o.body.getPosition(), dx = q ? (q.x - e.x) / o.w : 0, dy = q ? (q.y - e.y) / o.h : 0, f = o.face7 || -1; if (!q || by.type === 'ground') return true; const front = dx * f > 0 && abs(dx) > abs(dy) * 0.8, top = dy > 0 && !(abs(dx) > abs(dy) * 0.8);
      if (front || top) { if (J > 1 && s.t - (o.clangT || -9) > 0.25) { o.clangT = s.t; s.events.push({ e: 'clang', id: o.id, x: q.x, y: q.y }); } return true; }
      if (J * (by.slam ? 1.45 : 1) > o.min && s.t - (o.turnT || -9) > 0.3 && abs(dx) > abs(dy) * 0.8) s.post.todo.push(['turn', o, dx > 0 ? 1 : -1]);
    }
    if (o.k === 'post7') {
      if (!by || !by.body || by.type === 'ground' || by.fixed || by.still) return true; const q = by.body.getPosition(), e = o.body.getPosition(), t = s.t, front = q.x < e.x - o.w * 0.4; if (t - (by.backT || -9) < 0.2) return true;
      if (t < (o.swingT || -9) + 1.25) { if (J > o.min && !by.sorry7 && t - (o.sorryT || -9) > 0.9) { o.sorryT = t; by.sorry7 = 1; s.post.todo.push(['sorry', o, by]); } }
      else if (front && (by.type === 'bunny' || by.type === 'item')) { o.swingT = t; by.backT = t; s.post.todo.push(['return', o, by, q.y]); }
      else if (J > 1.5 && t - (o.clangT || -9) > 0.25) { o.clangT = t; s.events.push({ e: 'clang', id: o.id, x: q.x, y: q.y }); } return true;
    }
    if (o.k === 'ring7') { if (by && by.type === 'bunny' && J > 1.5 && s.t - (o.clangT || -9) > 0.25) { o.clangT = s.t; const q = by.body.getPosition(); s.events.push({ e: 'clang', id: o.id, x: q.x, y: q.y }); } return true; }
    if (o.k === 'plumb7' && by) {
      if (!by.body || by.type === 'ground' || by.fixed) return true; const q = by.body.getPosition(), e = o.body.getPosition(), dx = q.x - e.x, dy = q.y - e.y;
      if (dy > o.h * 0.3 && abs(dx) < 0.72 && J > o.min) { if (!o.shiftT && s.t - (o.crackT || -9) > 0.5) { o.crackT = s.t; s.post.todo.push(['crack', o, by]); } }
      else if (J > 1.5 && s.t - (o.clangT || -9) > 0.25) { o.clangT = s.t; s.events.push({ e: 'clang', id: o.id, x: q.x, y: q.y }); } return true;
    }
    if (o.type === 'bot' && by && by.k === 'date7') return true;                                                              // he is only air
    return knock0(s, o, by, J);
  };
  X.hurt = (s, o, d) => o.pipe7 || TOUGH[o.k] ? true : hurt0(s, o, d);
  X.gone = (s, o, p) => { gone0(s, o, p); if (o.k === 'parcel' && s.post && !o.eaten) open(s, o, p); };
  /* a parcel comes open, and there it is */
  function open(s, o, p) {
    const has = o.spec.has || 'junk', v = o.vel7 || [0, 0]; s.stat.opened = (s.stat.opened || 0) + 1; s.events.push({ e: 'unwrap', x: p.x, y: p.y, has });
    if (has === 'ball') { const q = s.addItem({ k: 'ball7', x: p.x, y: p.y, w: 0.92, h: 0.92, seed: 3 }); q.body.setAwake(true); q.body.setLinearVelocity(V(v[0] * 0.6, v[1] * 0.6)); q.fresh7 = s.t; }
    else if (has === 'date') date(s, p.x, p.y, v[0] * 0.3, v[1] * 0.3);
    else if (has === 'beans') fart(s, p.x, p.y, 3.1, 14, 6);
  }
  function date(s, x, y, vx = 0, vy = 0, by) { const q = s.addItem({ k: 'date7', x, y, w: 0.7, h: 0.7, seed: 5 }); q.body.setAwake(true); q.body.setGravityScale(0.16); q.body.setLinearDamping(1.1); q.body.setLinearVelocity(V(vx, vy)); q.blow7 = { t: s.t, r0: 0.35, r1: 1.12 }; (s.post.dates = s.post.dates || []).push(q); s.events.push({ e: 'inflate', x, y, id: q.id }); awake(s); return q; }
  function fart(s, x, y, R, push, dmg, from) { s.stat.farts = (s.stat.farts || 0) + 1; s.events.push({ e: 'fart7', x, y, r: R }); s.blast(x, y, R, push, dmg, from || null); }

  /* ---------------- Muncher ---------------- */
  const dense = (b, k) => { for (let f = b.body.getFixtureList(); f; f = f.getNext()) f.setDensity(BUNNY[b.k].density * k); b.body.resetMassData(); }, size7 = (s, b, r, k) => { const f0 = b.body.getFixtureList(); b.body.destroyFixture(f0); b.body.createFixture(new pl.Circle(r), { density: k, friction: 0.35, restitution: 0.2, filterGroupIndex: -7, filterCategoryBits: 5 }); b.r = r; }, way = v => { const n = hypot(v.x, v.y); return n > 1.5 ? [v.x / n, v.y / n] : [v.x < -0.2 ? -1 : 1, 0]; };
  function swallow(s, b, o, t) {
    const p = o.body.getPosition(), has = o.k === 'parcel' ? o.spec.has || 'junk' : null; if (has) s.stat.eaten = (s.stat.eaten || 0) + 1; else s.stat.bitten = (s.stat.bitten || 0) + 1; s.events.push({ e: 'chomp7', x: p.x, y: p.y, id: b.id, k: o.k, has }); s.kill(o, null); if (!has) return;
    b.belly7 = has; b.ateT = t; if (has === 'ball') { dense(b, 4.4); b.heavy7 = 1; }
    else if (has === 'date') { const v = b.body.getLinearVelocity(); b.trick = 'float7'; b.floatT = t; b.way7 = v.x < -0.5 ? -1 : 1; size7(s, b, 0.92, 0.5); b.body.setGravityScale(0); b.touchT = -1; }
  }
  /* whatever is in there comes back out */
  X.power.spit = (s, b, ev, p, v, u, low) => {
    let [dx, dy] = way(v); if (low && dy < 0) { dx = dx < 0 ? -1 : 1; dy = 0; }                        // on the ground, or as good as: not into the floor
    const has = b.belly7; ev.has = has || ''; b.belly7 = has ? 'empty' : b.belly7; b.heavy7 = 0;
    if (b.trick === 'float7') { sink(s, b); ev.has = 'date'; return; }
    if (has === 'ball') { dense(b, 1); const q = s.addItem({ k: 'ball7', x: p.x + dx * 0.98, y: max(0.48, p.y + dy * 0.98), w: 0.92, h: 0.92, seed: 3 }); q.body.setBullet(true); q.body.setAwake(true); q.body.setLinearVelocity(V(v.x + dx * 9, v.y + dy * 9 + (low ? 1.5 : 0))); b.body.setLinearVelocity(V(v.x * 0.25 - dx * 2.4, v.y * 0.2 + 5.2)); s.stat.spat = 1; }
    else if (has === 'beans') { b.trick = 'gas7'; b.gasT = s.t; const k = low && abs(dy) < 0.3 ? 0.12 : 0, n = hypot(dx, dy + k); b.gas7 = [dx / n * 18, (dy + k) / n * 18]; b.body.setGravityScale(0); b.body.setLinearVelocity(V(b.gas7[0], b.gas7[1])); fart(s, p.x - dx * 0.9, p.y - dy * 0.9, 2.1, 8, 4, b); s.stat.spat = 1; }
    else if (has === 'junk') { s.blast(p.x + dx, p.y + dy, 1.6, 6, 0.8, b); s.stat.spat = 1; }
    else { b.bite7 = s.t + 0.75; b.body.setLinearVelocity(V(v.x + dx * 4.5, v.y + dy * 4.5 + (low ? 2.2 : 0))); }
  };
  /* the air comes out of him, and down he comes */
  function sink(s, b) { const v = b.body.getLinearVelocity(), k = BUNNY.snacky; size7(s, b, k.r, k.density * 1.25); for (let f = b.body.getFixtureList(); f; f = f.getNext()) { f.setFriction(0.7); f.setRestitution(k.bounce); } b.trick = 0; b.belly7 = 'empty'; b.sunk = s.t; b.body.setGravityScale(1); b.body.setLinearVelocity(V(v.x * 0.25, -5)); s.events.push({ e: 'raspberry', x: b.x, y: b.y, id: b.id }); }
  X.tick = (s, b, t) => {
    /* up he goes. As long as he is up there he is still on his way: the next one waits, so the tap stays his */
    if (b.trick === 'float7') { const v = b.body.getLinearVelocity(), p = b.body.getPosition(), q = min(1, STEP * 5), up = p.y > s.level.top + 2.2 ? 0 : 2.7; b.body.setAwake(true); b.body.setLinearVelocity(V(v.x + (b.way7 * 2.1 - v.x) * q, v.y + (up - v.y) * q)); b.restT = 0; b.touchT = -1; b.born = max(b.born, t - 0.5); if (t - b.floatT > 6) { b.used = true; sink(s, b); } return; }
    if (b.trick === 'gas7') { if (t - b.gasT > 0.55) { b.trick = 0; b.body.setGravityScale(1); } else { const v = b.body.getLinearVelocity(), n = v.x * b.gas7[0] + v.y * b.gas7[1]; if (n > 0) b.body.setLinearVelocity(V(v.x + (b.gas7[0] - v.x) * 0.2, v.y + (b.gas7[1] - v.y) * 0.2)); if (s.n % 5 === 0) s.events.push({ e: 'puff7', x: b.x, y: b.y }); } return; }
    tick0(s, b, t);
  };
  /* ---------------- Deuce ---------------- */
  X.power.dump = (s, b, ev, p, v, u, low) => {
    const q = s.addItem({ k: 'deuce', x: p.x, y: low ? max(0.3, p.y - 0.1) : p.y - b.r - 0.32, w: 0.66, h: 0.56, seed: s.shots + 2 }); q.body.setBullet(true); q.body.setAwake(true); q.by7 = b.id; q.dropT = s.t; q.body.setLinearVelocity(V(low ? 0 : v.x * 0.08, low ? 0 : min(0, v.y * 0.35) - 5.5)); q.body.setAngularDamping(2.5); s.stat.dumped = (s.stat.dumped || 0) + 1;
    dense(b, 0.55); if (low) b.body.setTransform(V(p.x, p.y + 0.62), b.body.getAngle()); b.body.setLinearVelocity(V(low ? max(3.2, abs(v.x) * 0.6) * (v.x < -0.3 ? -1 : 1) : v.x * 0.4, 7.4)); b.body.setAngularVelocity(-6); if (low) b.restT = 0;
  };
  X.see.dump = (s, b, p, v, u, first) => { const low = b.touchT >= 0, v0 = low ? 0 : 5.5 - min(0, v.y * 0.35), T = (sqrt(v0 * v0 + 2 * s.g * max(0.1, p.y - 0.3)) - v0) / s.g, dx = low ? 0 : v.x * 0.08 * T, h = first(p.x, p.y - b.r, p.x + dx, 0), k = h ? h.k : 1, y = (p.y - b.r) * (1 - k); let vx = low ? max(3.2, abs(v.x) * 0.6) * (v.x < -0.3 ? -1 : 1) : v.x * 0.4, vy = 7.4, x = p.x, z = p.y; const pts = [x, z], dt = 1 / 30; for (let i = 0; i < 90; i++) { vy -= s.g * dt; const nx = x + vx * dt, ny = z + vy * dt, q = first(x, z, nx, ny); if (q) { pts.push(x + (nx - x) * q.k, z + (ny - z) * q.k); break; } x = nx; z = ny; pts.push(x, z); } return { kind: 'line', pts: [p.x, p.y, p.x + dx * k, y], bot: h && h.o.type === 'bot' ? h.o.id : 0, hop: pts }; };
  X.see.spit = (s, b, p, v, u, first) => {
    const [dx, dy] = way(v), has = b.belly7; if (b.trick === 'float7') { const h = first(p.x, p.y - b.r, p.x, p.y - 26); return { kind: 'line', pts: [p.x, p.y, p.x, h ? p.y - b.r - (26 - b.r) * h.k : 0], bot: h && h.o.type === 'bot' ? h.o.id : 0 }; }
    if (has === 'ball') { let x = p.x + dx, y = p.y + dy, vx = v.x + dx * 9, vy = v.y + dy * 9, bot = 0; const pts = [x, y], dt = 1 / 30; for (let i = 0; i < 80; i++) { vy -= s.g * dt; const nx = x + vx * dt, ny = y + vy * dt, h = first(x, y, nx, ny); if (h) { pts.push(x + (nx - x) * h.k, y + (ny - y) * h.k); bot = h.o.type === 'bot' ? h.o.id : 0; break; } x = nx; y = ny; pts.push(x, y); } return { kind: 'path', pts, bot }; }
    const far = has === 'beans' ? 9.9 : has === 'junk' ? 1.6 : 3.4, h = first(p.x, p.y, p.x + dx * far, p.y + dy * far), k = h ? h.k : 1; return { kind: 'line', pts: [p.x, p.y, p.x + dx * far * k, p.y + dy * far * k], bot: h && h.o.type === 'bot' ? h.o.id : 0 };
  };

  /* ---------------- letters: whatever answers to one does its thing ---------------- */
  const fork = T => { let d = 0; if (T.alt) while (d < T.main.L && d < T.alt.L) { const a = along(T.main, d), b = along(T.alt, d); if (hypot(a[0] - b[0], a[1] - b[1]) > 0.06) break; d += 0.1; } return along(T.main, d); };          // where it forks
  function signal(s, by, t, all) {
    const P = s.post; if (!P || !by) return;
    if (all) { for (const q of s.items) if ((q.style === 'trap' || q.style === 'latch') && !q.open && (q.spec.by || '') === by) { q.open = t; q.body.setActive(false); s.events.push({ e: 'trap', x: q.x, y: q.y, w: q.w }); } if (s.sliders) for (const q of s.sliders) if ((q.spec.by || '') === by) q.want = !q.want; }
    for (const T of P.tubes) { if (T.D.by === by || Array.isArray(T.D.by) && T.D.by.includes(by)) { T.way ^= 1; T.wayT = t; const [x, y] = T.forkAt || (T.forkAt = fork(T)); s.events.push({ e: 'points7', x, y, id: T.o.id }); } if (T.D.turn === by) { T.rev ^= 1; T.revT = t; s.events.push({ e: 'fan7', x: T.o.x, y: T.o.y, id: T.o.id }); uncork(s, T, t); } if (T.D.shut === by && T.shut) { T.shut = 0; T.openT = t; s.events.push({ e: 'lid7', x: T.D.pts[0][0], y: T.D.pts[0][1] }); } }
    if (s.sliders) for (const q of s.sliders) if (q.spec.by2 === by) q.want = !q.want;
    for (const id in P.flocks) { const F = P.flocks[id], L = F.lead; if (F.to && L.spec.call === by && !L.out && !L.dead && !L.lostT) { F.leg = (F.leg + 1) % L.spec.route.length; F.from = F.at; F.legT = t; F.to = L.spec.route[F.leg]; s.stat.legs = (s.stat.legs || 0) + 1; s.events.push({ e: 'route7', x: L.x, y: L.y, id: L.id }); } }
    for (const o of P.stamps) if (o.spec.stamp.by === by && (o.st === 0 || o.st === 3)) { o.st = 1; o.stT = t; s.events.push({ e: 'press7', x: o.x, y: o.y }); }
    for (const o of P.carts) if (o.cart.held && o.cart.D.hold === by) { o.cart.held = 0; o.cart.goT = t; s.events.push({ e: 'brake7', x: o.x, y: o.y }); }
    for (const o of P.boings) if (o.folded && o.spec.by === by) { o.folded = 0; o.popT = t; o.body.setActive(true); s.events.push({ e: 'boing7', x: o.x, y: o.y, id: o.id }); }
    if (by === 'FLOW' && s.sea) { s.sea.flow = -(s.sea.flow || 0); for (const o of P.wheels) o.wheel.way *= -1; s.events.push({ e: 'fan7', x: s.sea.x0, y: s.sea.y }); }
    if (X.call7) X.call7(s, by, t);
    awake(s);
  }
  for (const k of ['bell', 'tome', 'plunger']) { const f = X.press[k]; X.press[k] = (s, o, t) => { const was = o.pressT; f(s, o, t); if (o.pressT === was) return; signal(s, o.spec.by, t); if (k !== 'plunger' && s.post && s.sliders) for (const q of s.sliders) if ((q.spec.by || '') === (o.spec.by || '')) q.want = false; }; }
  X.press.brake7 = (s, o, t) => { if (o.down) return; o.down = 1; o.pressT = t; s.stat.pressed = 1; signal(s, o.spec.by, t, 1); };
  /* how hard was that? The puck knows */
  X.press.hammer7 = (s, o, t) => {
    let E = 0, who = null; for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!u || u.fixed || u.sling || !(u.type === 'bunny' || u.type === 'item')) continue; const v = min(0, c.other.getLinearVelocity().y, u.fell7 || 0), k = 0.5 * c.other.getMass() * v * v; if (k > E) { E = k; who = u; } } if (!who || E < 3 || t - (o.pressT || -9) < 0.5) return; o.pressT = t; const q = min(1, E / o.spec.need); o.puck = { t, q: q < 1 ? sqrt(q) * 0.9 : 1 }; s.stat.pressed = 1; s.stat.hardest = max(s.stat.hardest || 0, E); s.events.push({ e: 'hammer7', x: o.x, y: o.y, q, id: o.id }); if (q >= 1) s.post.later.push([t + 0.42, 'gong', o]);
  };
  X.press.lights7 = (s, o, t) => { if (t - (o.pressT || -9) < 0.7) return; const P = s.post; o.pressT = t; P.dark ^= 1; P.darkT = t; o.down = !!P.dark; s.stat.pressed = 1; s.events.push({ e: 'lights7', x: o.x, y: o.y, dark: P.dark }); for (const q of P.ores) if (!q.dead) q.body.setGravityScale(P.dark ? -1 : 1); awake(s); };

  /* ---------------- what happens ---------------- */
  /* Tubes. Whatever fits and comes near the end that sucks goes in, travels round, and comes out of the end that blows, always at the same speed */
  const fits = o => (o.r ? o.r * 2 : max(o.w, o.h)) <= 1.4, thing7 = o => !o.fixed && !o.still && !o.pin && !o.dead && !o.pipe7 && !o.railed && !o.held7 && !o.joint;
  function tubes(s, t) {
    for (const T of s.post.tubes) {
      const D = T.D, R = T.main, B = T.way && T.alt ? T.alt : R;
      if (s.shots && !T.shut) for (const end of D.both ? [0, 1] : [T.rev]) {
        const E = end ? B : R, [x, y, ux, uy] = along(E, end ? E.L : 0), nx = end ? ux : -ux, ny = end ? uy : -uy;
        const act = o => {
          if (!thing7(o) || t - (o.outT7 || -9) < 0.45) return; const p = o.body.getPosition(), dx = p.x - x, dy = p.y - y, out = dx * nx + dy * ny, side = abs(-dx * ny + dy * nx); const all = end && D.pull; if (out < -0.5 || (all ? hypot(dx, dy) > D.pull : out > D.reach || side > 0.62 + max(0, out) * 0.34)) return; if (o.type === 'bot' && (o.out ? all : o.home)) return;
          if (all) { if (o.type === 'bot') o.wind7 = t; const ok = fits(o); if (!ok ? out >= o.w * 0.6 : !(out < 0.42 && side < 0.6)) { const m = o.body.getMass(), d = hypot(dx, dy) || 1, v = o.body.getLinearVelocity(), w = ok ? 8 : 6; o.body.setAwake(true); o.body.applyForceToCenter(V((-dx / d * w - v.x) * 7 * m, (-dy / d * w - v.y) * 7 * m + s.g * m), true); return; } }
          if (!fits(o)) { if (out < o.w * 0.6 && o.body.isAwake()) { o.body.applyForceToCenter(V(-nx * 30 * o.body.getMass(), -ny * 30 * o.body.getMass()), true); if (!o.stuck7 && (o.type !== 'bot' || out < o.w * 0.5 + 0.12)) { o.stuck7 = o.type === 'bot' ? T : 1; s.stat.plugged = (s.stat.plugged || 0) + 1; s.events.push({ e: 'plug7', x, y, id: o.id }); } } return; }
          if (out < 0.42 && side < 0.6) { enter(s, T, o, end, t); return; }
          const m = o.body.getMass(), f = 70 * (1 - max(0, out) / (D.reach + 0.6)) * m, v = o.body.getLinearVelocity(), d = hypot(dx, dy) || 1; o.body.setAwake(true); o.body.applyForceToCenter(V(-dx / d * f - v.x * 2 * m * (side > 0.3 ? 1 : 0), -dy / d * f + (ny < -0.4 ? 9 * m : 0)), true);
        };
        for (const b of s.bunnies.slice()) if (!b.sling && !b.inside && !b.stuck) act(b); for (const o of s.items.slice()) if (o.type === 'item') act(o); for (const o of s.bots) act(o);
      }
      for (let i = T.run.length - 1; i >= 0; i--) {
        const e = T.run[i], q = e.o; if (q.dead) { T.run.splice(i, 1); continue; } e.d += (e.back ? -1 : 1) * D.v * STEP; const E = e.on || R;
        if (T.Q.length && !e.out) { const last = e.back ? T.Q[0].d + D.gap : T.Q[T.Q.length - 1].d - D.gap; if (e.back ? e.d <= last : e.d >= last) { e.d = last; T.run.splice(i, 1); thunk(s, T, e, t); continue; } }
        if (e.d >= E.L || e.d <= 0) { T.run.splice(i, 1); leave(s, T, e, t); continue; } place(q, E, e.d, e.back);
      }
      if (!s.loaded && !s.queue.length && !T.run.length && s.shots && !s.bunnies.some(b => !b.dead && !b.inside)) for (const e of T.Q) if (e.o.type === 'bunny' && !e.o.dead) s.drop(e.o, true);                                        // nobody is coming to push her out any more: from here on she is part of the plumbing (the picture still shows her)
      T.Q.forEach(e => { const go = abs(e.goal - e.d) > 1e-3; if (go) e.d += clamp(e.goal - e.d, -9 * STEP, 9 * STEP); const o = e.o; if (o.dead) return; if (go) place(o, R, e.d, 0); if (o.type === 'bunny') { o.vx = 1.5; o.vy = 0; } });
    }
  }
  function enter(s, T, o, end, t) {
    if (o.type === 'bunny') { o.trick = o.trick && o.trick !== 'dive' ? o.trick : 0; if (o.trick === 'float7') sink(s, o); o.slam = false; o.pound = 0; o.well = 0; o.again = 0; s.unstick(o); if (o.touchT < 0) o.touchT = t; o.body.setLinearDamping(BUNNY[o.k].roll); o.piped7 = (o.piped7 || 0) + 1; s.stat.piped = (s.stat.piped || 0) + 1; }
    const p = o.body.getPosition(); hold7(o, T); const E = end ? (T.way && T.alt ? T.alt : T.main) : T.way && T.alt ? T.alt : T.main; T.run.push({ o, d: end ? E.L - 0.05 : 0.05, back: end, on: E }); T.inT = t; s.stat.sucked = (s.stat.sucked || 0) + 1; s.events.push({ e: 'suck7', x: p.x, y: p.y, id: o.id, k: o.k, bunny: o.type === 'bunny' });
  }
  /* one in, one out: the newcomer shoves the whole lot along, and the one at the far end pops out */
  function thunk(s, T, e, t) { const back = e.back, z = back ? T.Q.pop() : T.Q.shift(); if (back) T.Q.unshift({ o: e.o, d: e.d }); else T.Q.push({ o: e.o, d: e.d }); T.Q.forEach((q, j) => { q.goal = slot(T, j); }); T.run.push({ o: z.o, d: z.d, back, on: !back && T.way && T.alt ? T.alt : T.main, out: 1 }); T.thunkT = t; s.stat.thunks = (s.stat.thunks || 0) + 1; const [x, y] = along(T.main, e.d); s.events.push({ e: 'thunk7', x, y }); }
  function leave(s, T, e, t) {
    const o = e.o, E = e.on || T.main, D = T.D, [x, y, ux, uy] = along(E, e.back ? 0 : E.L), k = e.back ? -1 : 1, nx = ux * k, ny = uy * k; o.pipe7 = null; if (o.type === 'bunny') { o.inside = null; o.restT = 0; o.touchT = min(o.touchT, t - 0.3); o.born = max(o.born, t - 12); } o.body.setActive(true); o.body.setTransform(V(x + nx * 0.42, y + ny * 0.42), o.body.getAngle()); o.body.setLinearVelocity(V(nx * D.v, ny * D.v)); o.body.setAngularVelocity(o.type === 'bunny' ? -6 : 0); o.body.setAwake(true); o.body.setBullet(true); o.outT7 = t; o.vx = nx * D.v; o.vy = ny * D.v; const p = o.body.getPosition(); o.x = p.x; o.y = p.y; T.outT = t; if (o.type === 'bot') { s.stat.posted = (s.stat.posted || 0) + 1; o.posted = t; o.flungT = t; s.post.flung.push(o); } s.events.push({ e: 'blow7', x, y, dx: nx, dy: ny, id: o.id, k: o.k, bunny: o.type === 'bunny' }); awake(s);
  }
  /* somebody too big for the hole is stuck in it, and now it blows: there he goes */
  function uncork(s, T, t) { const E = T.main, end = T.rev ? 0 : E.L, [x, y, ux, uy] = along(E, end), k = T.rev ? -1 : 1; for (const o of s.bots) { if (o.dead || o.stuck7 !== T) continue; o.stuck7 = 0; const p = o.body.getPosition(); if (hypot(p.x - x, p.y - y) > o.w / 2 + 1.1) continue; o.home = null; o.body.setGravityScale(1); o.body.setAwake(true); o.body.setBullet(true); o.body.setLinearVelocity(V(ux * k * 19, uy * k * 19 + 1.6)); o.flungT = t; s.post.flung.push(o); s.stat.uncorked = (s.stat.uncorked || 0) + 1; s.events.push({ e: 'pop77', x: p.x, y: p.y, id: o.id }); } }
  /* Hover pads: a spring you cannot see */
  function pads(s, t) {
    for (const o of s.post.pads) {
      if (!s.shots) continue; const p = o.body.getPosition(), v = o.body.getLinearVelocity(), q = o.pad; if (o.vy7 > 2.2) for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (u && u.type === 'bot' && u.cap < 900 && !u.out && c.contact.isTouching() && c.other.getPosition().y > p.y + 0.4 && t - (u.gooseT || -9) > 1.5) { u.gooseT = t; s.hurt(u, 11, true, 'goosed'); s.stat.goosed = (s.stat.goosed || 0) + 1; s.events.push({ e: 'goose7', x: c.other.getPosition().x, y: c.other.getPosition().y - u.h / 2 }); c.other.setLinearVelocity(V(0, 5)); } } o.body.applyForceToCenter(V(0, (q.home - p.y) * q.k - v.y * q.c), o.body.isAwake()); if (abs(v.y) > 0.7) o.moveT = t; o.vy7 = v.y; if (t - (o.moveT || -9) > 0.4) continue;
      for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!u || u.type !== 'bot' || u.out || u.dead || !c.contact.isTouching()) continue; const b = c.other.getPosition(), up = b.y > p.y ? 1 : -1; if (abs(b.x - p.x) > o.w / 2) continue; const hit = touching(u, z => z !== o && z.type !== 'bunny' && z.type !== 'bot' && (z.type === 'ground' || z.fixed) && (up > 0 ? above(u, z) : below(u, z))); if (hit) { s.hurt(u, 99, true, 'squeezed'); s.stat.squeezed = (s.stat.squeezed || 0) + 1; s.events.push({ e: 'squeeze7', x: b.x, y: b.y, up }); } }
    }
  }
  /* is it over him, or under him, that the two of them touch? */
  const side7 = (u, z) => { for (let c = u.body.getContactList(); c; c = c.next) if (c.other.getUserData() === z && c.contact.isTouching()) { const m = c.contact.getWorldManifold(null); if (m && m.points.length) return m.points[0].y - u.body.getPosition().y; } return 0; }, above = (u, z) => side7(u, z) > u.h * 0.2, below = (u, z) => side7(u, z) < -u.h * 0.2;
  /* Drones: no leader in sight, no idea what to do */
  function flocks(s, t) {
    for (const id in s.post.flocks) {
      const F = s.post.flocks[id], L = F.lead, gone = !L || L.out || L.dead || L.lostT;
      if (F.to && !gone && (F.to[0] !== F.at[0] || F.to[1] !== F.at[1])) { const e = (t - F.legT) * L.spec.pace / (1.5 * hypot(F.to[0] - F.from[0], F.to[1] - F.from[1])), q = e >= 1 ? 1 : e * e * (3 - 2 * e); F.at = q === 1 ? F.to : [F.from[0] + (F.to[0] - F.from[0]) * q, F.from[1] + (F.to[1] - F.from[1]) * q]; L.home[0] = F.at[0]; L.home[1] = F.at[1]; L.body.setAwake(true); for (const m of F.men) if (m.home && m.off7 && !m.lostT && !m.out) { m.home[0] = F.at[0] + m.off7[0]; m.home[1] = F.at[1] + m.off7[1]; m.body.setAwake(true); if (m.load && !m.load.cut) { m.load.o.body.setLinearDamping(1.6); m.load.o.body.setAwake(true); } } }
      for (const m of [L, ...F.men]) { const R = m && m.load; if (!R || R.free) continue; if (!R.cut && !m.out && !m.dead && !m.lostT) { const q = m.body.getWorldPoint(R.la); R.a[0] = q.x; R.a[1] = q.y; } else { R.free = 1; if (!R.cut) { R.cut = t; R.at = [R.x, R.y]; s.world.destroyJoint(R.j); R.j = null; s.events.push({ e: 'letgo', x: R.x, y: R.y }); } if (m.home && m.sag7) m.home[1] -= m.sag7; m.sag7 = 0; if (!R.o.dead) { solid7(R.o); R.o.body.setLinearDamping(0); R.o.body.setAwake(true); } } } if (gone && !F.goneT) { F.goneT = t; if (F.men.some(m => !m.out && !m.dead)) s.events.push({ e: 'leader7', x: L ? L.x : 0, y: L ? L.y : 0 }); }
      if (L && !L.out && !L.dead && !L.lostT && F.men.length && F.men.every(m => m.out || m.dead || m.lostT)) { L.aloneT = L.aloneT || t; if (t - L.aloneT > 0.9) { s.hurt(L, 99, true, 'lonely'); s.stat.lonely = (s.stat.lonely || 0) + 1; s.events.push({ e: 'lonely7', x: L.x, y: L.y }); } }          // and a leader with nobody left to lead goes to pieces
      F.men.forEach((m, i) => {
        if (m.out || m.dead) return; if (m.lostT) { if (t - m.lostT > 0.1 && touching(m, u => u.type !== 'bunny')) { s.hurt(m, 99, true, 'dropped'); s.stat.dropped = (s.stat.dropped || 0) + 1; } return; }
        if (gone) { if (t - F.goneT > 0.25 + i * 0.09) lose(s, m, t); return; }
        if (!s.shots || (s.n + i * 3) % 4) return; const p = m.body.getPosition(), q = L.body.getPosition(); let wall = false; s.world.rayCast(V(p.x, p.y), V(q.x, q.y), f => { const o = f.getBody().getUserData(); if (!o || f.isSensor() || o.type === 'bot' || o.type === 'bunny' || o.mat === 'glass' || o.spec && o.spec.clear) return -1; wall = true; return 0; }); m.blind = wall ? (m.blind || 0) + STEP * 4 : 0; m.sees = !wall; if (m.blind > 0.32) lose(s, m, t);
      });
    }
  }
  const solid7 = (o, g = 0) => { for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: g, categoryBits: f.getFilterCategoryBits(), maskBits: f.getFilterMaskBits() }); };
  function lose(s, m, t) { m.lostT = t; s.stat.lost7 = (s.stat.lost7 || 0) + 1; m.home = null; m.sees = false; m.body.setGravityScale(1); m.body.setAngularDamping(0.3); m.body.setAwake(true); s.events.push({ e: 'lost7', x: m.x, y: m.y, id: m.id }); }
  const touching = (o, f) => { for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (u && c.contact.isTouching() && !c.contact.getFixtureA().isSensor() && !c.contact.getFixtureB().isSensor() && (!f || f(u))) return u; } return null; };
  /* The Ball Crusher */
  const grip = o => { const p = o.body.getPosition(), a = o.body.getAngle(), e = o.spec.way || -1, r = o.w / 2 + 0.62 * o.w / 1.88, h = o.h * 0.1; return [p.x + e * r * cos(a) - h * sin(a), p.y + e * r * sin(a) + h * cos(a)]; };
  function claws(s, t) {
    for (const o of s.post.claws) {
      if (o.dead) continue; const G = o.grip7, [x, y] = grip(o), K = o.w / 1.88;
      if (o.out) { if (G) free7(s, o); continue; }
      if (o.liftT) { aloft(s, o, t); continue; }
      if (G) {
        const q = G.o; if (q.dead) { o.grip7 = null; o.idleT = t + 0.8; continue; } q.body.setTransform(V(x, y), q.body.getAngle()); q.body.setLinearVelocity(V(0, 0)); q.vx = q.vy = 0; if (q.type === 'bunny') { q.x = x; q.y = y; }
        const h = t - G.t; if (G.jam) { o.jam7 = 1; if (h > 1.25) { o.grip7 = null; loose7(q); s.hurt(o, o.cap < 900 ? 14 : 99, true, 'jammed'); o.idleT = t + 1.5; o.jam7 = 0; s.stat.jammed = (s.stat.jammed || 0) + 1; s.events.push({ e: 'jam7', x: o.x, y: o.y }); } continue; }
        if (h < 0.6) continue;
        if (q.type === 'bunny') { q.inside = null; s.events.push({ e: 'crush7', x, y, k: q.k, bunny: 1 }); s.drop(q, true); o.grip7 = null; o.idleT = t + 1.5; continue; }
        if (q.k === 'parcel') {
          const has = q.spec.has || 'junk'; q.eaten = 1; s.kill(q, null); o.grip7 = null; s.events.push({ e: 'unwrap', x, y, has });
          if (has === 'ball') { const n = s.addItem({ k: 'ball7', x, y, w: 0.92, h: 0.92, seed: 3 }); seize(o, n, t, 1); }
          else if (has === 'date') { o.liftT = t; o.lift0 = o.body.getPosition().y; o.home = null; s.stat.lifted = (s.stat.lifted || 0) + 1; s.events.push({ e: 'inflate', x, y, id: o.id }); }
          else if (has === 'beans') { fart(s, x, y, 3.1, 14, 6); s.hurt(o, o.cap < 900 ? 14 : 99, true, 'gassed'); o.idleT = t + 1.2; } else o.idleT = t + 1.4; continue;
        }
        s.events.push({ e: 'crush7', x, y, k: q.k }); s.kill(q, null); o.grip7 = null; o.idleT = t + 1.2; continue;
      }
      if (!s.shots || t < (o.idleT || 0) || abs(norm(o.body.getAngle())) > 0.8) continue; let best = null, bd = 0.82 * K;
      const see = q => { if (q === o || !thing7(q) || q.inside || q.sling || q.k === 'glint' || q.k === 'tuft' || q.k === 'date7' || (q.r ? q.r * 2 : max(q.w, q.h)) > 1.7 * K) return; const p = q.body.getPosition(), v = q.body.getLinearVelocity(), d = max(0, hypot(p.x - x, p.y - y) - (q.r || min(q.w, q.h) / 2) * 0.6); if (d < bd && (q.type === 'bunny' || hypot(v.x, v.y) > 0.5)) { bd = d; best = q; } };
      for (const b of s.bunnies) see(b); for (const q of s.items) see(q); if (best) { if (best.type === 'bunny') { best.trick = 0; best.well = 0; best.again = 0; best.pound = 0; best.slam = false; s.unstick(best); if (best.touchT < 0) best.touchT = t; } seize(o, best, t, best.type === 'item' && HARD[best.mat] ? 1 : 0); s.stat.grabbed = (s.stat.grabbed || 0) + 1; s.events.push({ e: 'grab7', x, y, id: o.id, k: best.k, bunny: best.type === 'bunny' }); }
    }
  }
  function seize(o, q, t, jam) { q.held7 = o; if (q.type === 'bunny') q.inside = { t: 1e9, claw: 1 }; q.body.setActive(false); o.grip7 = { o: q, t, jam }; }
  const loose7 = q => { q.held7 = null; if (q.dead) return; if (q.type === 'bunny') q.inside = null; q.body.setActive(true); q.body.setAwake(true); q.body.setLinearVelocity(V(0, 0)); };
  function free7(s, o) { const q = o.grip7.o; o.grip7 = null; o.jam7 = 0; loose7(q); }
  /* she fills up in his claw, and up they go together */
  function aloft(s, o, t) {
    const h = t - o.liftT, p = o.body.getPosition(), v = o.body.getLinearVelocity(), [x, y] = grip(o); o.puff7 = o.fallT ? 0 : min(1, h / 0.7);
    /* up or down, he goes straight through whatever is in the way, and that is a lot of whatever */
    if (h > 0.6) for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!u || !c.contact.isTouching() || u.fixed || u.dead || u.type === 'ground' || u.done7) continue; if (u.type === 'bot' && !u.out && u.cap > 900) { u.done7 = 1; s.post.todo.push(['under', u]); } else if (u.type === 'item' && !HARD[u.mat] && !TOUGH[u.k] && !(u.spec.strong >= 5) && !u.railed) { u.done7 = 1; s.post.todo.push(['smash', u]); if (o.fallT) o.body.setLinearVelocity(V(v.x * 0.9, min(v.y, -5))); } }
    if (o.fallT) {
      const f = t - o.fallT; o.slowT = f > 0.2 && hypot(v.x, v.y) < 1.4 && touching(o, u => u.type !== 'bunny') ? (o.slowT || t) : 0; if (o.slowT && t - o.slowT > 0.2 || f > 5) { o.liftT = 0; o.fallT = 0; s.hurt(o, o.cap < 900 ? 14 : 99, true, 'dropped'); s.stat.dropped = (s.stat.dropped || 0) + 1; s.events.push({ e: 'thud', x: p.x, y: p.y - o.h / 2 }); s.blast(p.x, p.y - o.h / 2, 1.9, 6, 3, null); } return;
    }
    if (h < 0.6) return;
    o.body.setAwake(true); o.body.setGravityScale(0); o.body.setLinearVelocity(V(v.x * 0.98, v.y + (2.6 - v.y) * 0.05)); o.body.setAngularVelocity(-norm(o.body.getAngle()) * 4); const cap = touching(o, u => u.type !== 'bunny' && (u.fixed || u.type === 'ground' || HARD[u.mat]) && above(o, u)), top = o.lift0 + 5.2;
    if (p.y > o.lift0 + 1 && cap || p.y > top || h > 4.5 || touching7(s, x, y + 1.2, o)) { o.fallT = t; o.puff7 = 0; o.body.setGravityScale(1.3); o.body.setLinearVelocity(V(0, -2)); s.events.push({ e: 'pop7', x, y: y + 1.1 }); }
  }
  const touching7 = (s, x, y, me) => { let hit = false; s.world.queryAABB(new pl.AABB(V(x - 0.7, y - 0.7), V(x + 0.7, y + 0.7)), f => { const u = f.getBody().getUserData(); if (u && u !== me && !f.isSensor() && u.style !== 'land' && (u.fixed || u.type === 'bunny') && u.type !== 'ground') hit = true; return !hit; }); return hit; };
  /* The stamp. It stops for nothing but something harder than it is */
  function stamps(s, t) {
    for (const o of s.post.stamps) {
      const D = o.spec.stamp, B = o.body, p = B.getPosition(); if (o.st === 0) { B.setLinearVelocity(V(0, 0)); continue; }
      if (o.st === 1) {
        if (t - o.stT < 0.12) continue; let hard = null; for (let c = B.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!u || !c.contact.isTouching() || u.fixed || u.type === 'ground') continue; const q = c.other.getPosition(); if (q.y > p.y) continue; if (u.type === 'bot') { if (!u.done7) { u.done7 = 1; s.post.todo.push(['squash', u]); } } else if (u.type === 'bunny') { if (!u.dead) s.post.todo.push(['flat', u]); } else if (HARD[u.mat] && u.k !== 'deuce' || u.spec.strong >= 9) hard = u; else if (!u.dead) s.post.todo.push(['smash', u]); }
        if (p.y <= D.foot || hard) { o.st = 2; o.stT = t; o.jam = hard; B.setLinearVelocity(V(0, 0)); if (!hard) B.setTransform(V(p.x, D.foot), 0); s.stat.stamped = (s.stat.stamped || 0) + 1; s.events.push({ e: 'stamp7', x: p.x, y: p.y - 0.3, hard: !!hard, id: o.id }); awake(s); } else B.setLinearVelocity(V(0, -max(3, min(17, (t - o.stT) * 60))));
      } else if (o.st === 2) { if (t - o.stT > D.hold) o.st = 3; } else { if (p.y >= D.top - 0.02) { o.st = 0; B.setLinearVelocity(V(0, 0)); B.setTransform(V(p.x, D.top), 0); } else B.setLinearVelocity(V(0, min(3.4, (D.top - p.y) * 8 + 0.4))); }
    }
  }
  /* a belt only pulls at whoever stands on it. If he is wearing something heavy, that has to come along too */
  function loads(s, t) { if (!s.moving1 || !(s.beltT > t)) return; for (const o of s.items) if (o.style === 'belt') { const v0 = o.spec.v || 2.4; for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!u || u.fixed || u.type === 'ground' || !c.contact.isTouching()) continue; for (let d = c.other.getContactList(); d; d = d.next) { const w = d.other.getUserData(); if (!w || w.fixed || w.still || w.type === 'ground' || w.type === 'bunny' || !d.contact.isTouching() || w.body.getPosition().y < u.body.getPosition().y + u.h * 0.4) continue; const f = clamp((v0 - w.body.getLinearVelocity().x) * 9, -22, 22) * w.body.getMass(); w.body.applyForceToCenter(V(f, 0), true); u.body.applyForceToCenter(V(f * 0.7, 0), true); } } } }
  /* The beam */
  function eyes(s, t) { if (s.n % 2) return; for (const o of s.post.eyes) { const [x0, y0, x1, y1] = o.spec.eye; let cut = 0; const see = (f, q, n, k) => { const u = f.getBody().getUserData(); if (!u || f.isSensor() || u.fixed || u.k === 'stamp7' || u.type === 'ground' || u.sling) return -1; cut = 1; return 0; }; s.world.rayCast(V(x0, y0), V(x1, y1), see); if (!cut) s.world.rayCast(V(x1, y1), V(x0, y0), see); if (o.cut === undefined) o.cut = cut; if (cut && !o.cut && s.shots && t - (o.pressT || -9) > 0.5) { o.pressT = t; s.stat.tripped = (s.stat.tripped || 0) + 1; s.events.push({ e: 'eye7', x: o.x, y: o.y, id: o.id }); signal(s, o.spec.by, t, 1); } if (cut && o.pressT && t - o.pressT > 0.3 && s.post.stamps.some(q => q.spec.stamp.by === o.spec.by && q.st !== 1 && q.st !== 2)) { o.pressT = t; signal(s, o.spec.by, t); } o.cut = cut; } }          // as long as something is standing in the beam, the stamp keeps coming
  /* The coaster. One number says how far along the cart is and another how fast it goes; hills do the rest */
  function carts(s, t) {
    for (const o of s.post.carts) {
      const C = o.cart; if (C.off) { const v = o.body.getLinearVelocity(); if (!o.dead && hypot(v.x, v.y) > 1.3) for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (u && u.type === 'bot' && !u.dead && !u.done7 && c.contact.isTouching()) { u.done7 = 1; s.stat.rode = (s.stat.rode || 0) + 1; if (!u.out) s.post.todo.push(['ride', u, v.x, v.y]); } } continue; }          // off the rails, and still nobody one wants to meet
      const { T, D } = C, B = o.body; if (!C.held && s.shots) { const [, , ux, uy] = along(T, C.d); C.u += (-s.g * uy - clamp(C.u, -1, 1) * D.mu * s.g * 0.5) * STEP; if (abs(C.u) < 0.05 && abs(uy) < 0.03) C.u = 0; C.d += C.u * STEP; }
      if (C.d <= 0) { C.d = 0; if (C.u < 0) { if (C.u < -1) s.events.push({ e: 'buffer7', x: o.x, y: o.y }); C.u *= -0.25; } } if (C.d >= T.L) { if (D.end === 'fly' && C.u > 0) { const [, , ux, uy] = along(T, T.L); C.off = t; B.setType('dynamic'); B.setBullet(true); for (let f = B.getFixtureList(); f; f = f.getNext()) f.setDensity(1.2); B.resetMassData(); B.setGravityScale(1); B.setLinearVelocity(V(ux * C.u, uy * C.u)); B.setAngularVelocity(0); o.still = false; s.events.push({ e: 'jump7', x: o.x, y: o.y }); continue; } C.d = T.L; if (C.u > 1) s.events.push({ e: 'buffer7', x: o.x, y: o.y }); C.u *= -0.3; }
      { const [, , ux, uy] = along(T, C.d), dir = C.u < 0 ? -0.35 : 0.35, [, , vx, vy] = along(T, clamp(C.d + dir, 0, T.L)), bend = abs(norm(atan2(vy, vx) - atan2(uy, ux))) / 0.35; if (ux < -0.25 && !D.back && C.u * C.u * bend < s.g * -ux * 0.9) { C.off = t; B.setType('dynamic'); B.setBullet(true); for (let f = B.getFixtureList(); f; f = f.getNext()) f.setDensity(2.6); B.resetMassData(); B.setGravityScale(1); B.setLinearVelocity(V(ux * C.u, uy * C.u)); B.setAngularVelocity(1.5); o.still = false; s.stat.fellOff = 1; s.events.push({ e: 'derail7', x: o.x, y: o.y }); awake(s); continue; } }          // upside down, and too slow to stay up there
      const [x, y, ux, uy] = along(T, C.d), a = atan2(uy, ux), px = x - sin(a) * 0.36, py = y + cos(a) * 0.36, p = B.getPosition(); B.setLinearVelocity(V((px - p.x) / STEP, (py - p.y) / STEP)); B.setAngularVelocity(norm(a - B.getAngle()) / STEP); if (abs(C.u) > 0.3) B.setAwake(true); o.going = abs(C.u) > 0.4 ? 1 : 0; C.top = max(C.top || 0, abs(C.u)); C.rollT = o.going ? t : C.rollT;
      if (abs(C.u) > 1.4) for (let c = B.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!u || !c.contact.isTouching() || u.fixed) continue; if (u.type === 'bot' && !u.dead && !u.done7) { u.done7 = 1; s.stat.rode = (s.stat.rode || 0) + 1; if (!u.out) s.post.todo.push(['ride', u, C.u * ux, C.u * uy]); } else if (u.type === 'item' && !HARD[u.mat] && !TOUGH[u.k] && !u.dead && !(u.spec.strong >= 5) && !u.railed) s.post.todo.push(['smash', u]); }
    }
  }
  /* Springs */
  function boings(s, t) { for (const o of s.post.boings) { if (o.folded) continue; const a = o.body.getAngle(), nx = -sin(a), ny = cos(a), p = o.body.getPosition(); for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!u || !c.contact.isTouching() || u.fixed || u.still || u.type === 'ground' || t - (u.boingT || -9) < 0.25) continue; const q = c.other.getPosition(), k = u.type === 'bunny' && u.slam ? 1.15 : 1; if ((q.x - p.x) * nx + (q.y - p.y) * ny < 0.05) continue; u.boingT = t; o.boingT = t; if (u.type === 'bunny') { u.slam = false; u.restT = 0; } const [vx, vy] = o.spec.kick; c.other.setAwake(true); c.other.setLinearVelocity(V(vx * k, vy * k)); c.other.setAngularVelocity(-vx * 0.3); s.stat.boings = (s.stat.boings || 0) + 1; s.events.push({ e: 'boing7', x: o.x, y: o.y, id: o.id }); } } }
  /* One main, so much pressure. Whoever is on a jet rides up and down with it */
  function mains(s, t) {
    for (const o of s.post.mains) {
      const M = o.main; if (s.shots && s.n % 4 === 0) { let open = 0; M.xs.forEach((x, i) => { let q = M.plug[i]; if (q && (q.dead || q.pipe7 || abs(q.body.getPosition().x - x) > 0.62 || q.body.getPosition().y - M.y > 1.3)) q = null; if (!q) for (const l of [s.items, s.bunnies]) for (const u of l) { if (u.fixed || u.still || u.dead || u.inside || u.sling || u.pipe7 || u.held7 || u.body.getMass() < 1.35) continue; const p = u.body.getPosition(); if (abs(p.x - x) < 0.5 && p.y - M.y > -0.1 && p.y - M.y < 0.95 && hypot(u.body.getLinearVelocity().x, u.body.getLinearVelocity().y) < 4) { q = u; s.events.push({ e: 'cork7', x, y: M.y, i }); s.stat.corked = (s.stat.corked || 0) + 1; break; } } M.plug[i] = q; if (!q && !s.post.plumbs.some(b => b.sits === i + 1 && !b.out)) open++; }); M.open = open; M.none = !open; M.xs.forEach((x, i) => { M.to[i] = M.plug[i] || !open || s.post.plumbs.some(b => b.sits === i + 1 && !b.out) ? 0 : M.high * M.n / open; }); }
      M.xs.forEach((x, i) => { const h0 = M.h[i]; M.h[i] += clamp((M.to[i] - M.h[i]) * 6, -14, 12) * STEP; const m = M.men[i]; if (m && !m.out && !m.dead && m.home) { m.home[0] = x; m.home[1] = M.y + M.h[i]; if (abs(M.h[i] - h0) > 1e-4) m.body.setAwake(true); const p = m.body.getPosition(); if (M.h[i] < 0.3) { m.home = null; m.body.setGravityScale(1); m.lostT = t; } else if (M.h[i] > M.high * 1.15) { const u = touching(m, z => z.type !== 'bunny' && z.type !== 'bot' && z.body && m.y < M.y + M.h[i] - 0.25); if (u && m.body.getPosition().y > M.y + M.high * 0.9) { m.squeezeT = m.squeezeT || t; if (t - m.squeezeT > 0.12) { s.hurt(m, 99, true, 'blown'); s.stat.blown = (s.stat.blown || 0) + 1; s.events.push({ e: 'blown7', x: p.x, y: p.y }); } } else m.squeezeT = 0; } } else if (m && m.lostT && !m.out && !m.dead && t - m.lostT > 0.2 && touching(m, u => u.type !== 'bunny')) { s.hurt(m, 99, true, 'dropped'); }
        if (s.shots && M.h[i] > 0.3) { const push = u => { if (u.fixed || u.still || u.dead || u.inside || u.sling || u.pipe7 || u.held7 || u === m || u.home && !u.out || !u.body.isAwake()) return; const p = u.body.getPosition(), dy = p.y - M.y; if (abs(p.x - x) > 0.55 || dy < -0.1 || dy > M.h[i] + 0.4) return; const w = u.body.getMass(), v = u.body.getLinearVelocity(), lift = w >= 1.35 ? 0.45 : min(1.9, 2 / w) * (1 - 0.7 * dy / (M.h[i] + 0.4)); u.body.applyForceToCenter(V((x - p.x) * 3 * w, (s.g * lift - v.y * 0.6) * w), true); }; for (const u of s.bunnies) push(u); for (const u of s.items) push(u); for (const u of s.bots) push(u); } });
    }
  }
  /* The Postmaster's rack, and his chair */
  function rack(s, t) {
    const P = s.post; for (let i = P.back.length - 1; i >= 0; i--) { const u = P.back[i]; if (u.dead || t - u.backT > 2.5) { P.back.splice(i, 1); continue; } const p = u.body.getPosition(), x0 = u.backX; u.backX = p.x; for (const f of P.flaps) if (!f.used7 && x0 > f.x && p.x <= f.x && abs(p.y - f.y) < f.spec.h / 2 + 0.05) { f.used7 = t; P.back.splice(i, 1); u.backT = 0; s.stat.flaps = (s.stat.flaps || 0) + 1; s.events.push({ e: 'flap7', x: f.x, y: p.y, id: f.id, by: f.spec.by || '' }); if (f.spec.kick) { u.body.setLinearVelocity(V(f.spec.kick, 2.2)); u.body.setAngularVelocity(-14); } else { u.body.setLinearVelocity(V(3, 2.5)); if (f.spec.chair) for (const o of P.desk) { if (o.out || o.dead) continue; o.popT = t; o.body.setLinearVelocity(V(0, 11)); s.events.push({ e: 'chair7', x: o.home ? o.home[0] : o.x, y: o.body.getPosition().y - o.h / 2 }); P.later.push([t + 0.28, 'bump', o]); } else signal(s, f.spec.by, t, 1); } break; } }
    for (const o of P.desk) if (o.sinkTo && o.home && o.home[1] > o.sinkTo) { o.home[1] = max(o.sinkTo, o.home[1] - 2.2 * STEP); o.body.setAwake(true); }
  }
  /* The Plumber: once hit, off to his next job. On a hole he is a plug himself, and if there is no other way out for the pressure, it finds one */
  function plumbs(s, t) {
    for (const o of s.post.plumbs) {
      if (o.out || o.dead || !o.home) continue; const Q = o.spec.jobs;
      if (o.shiftT) { if (t - o.shiftT < 0.8) continue; if (!o.going7) { o.going7 = 1; o.job = (o.job + 1) % Q.length; o.sits = 0; s.events.push({ e: 'waddle7', x: o.home[0], y: o.home[1], id: o.id }); } const [x, y] = Q[o.job], dx = x - o.home[0], dy = y + o.h / 2 - o.home[1], d = hypot(dx, dy), q = 5 * STEP; if (d > q) { o.home[0] += dx / d * q; o.home[1] += dy / d * q; o.body.setAwake(true); } else { o.home[0] = x; o.home[1] = y + o.h / 2; o.shiftT = 0; o.going7 = 0; } continue; }
      const n = Q[o.job][2], m = n && s.post.mains[0]; o.sits = m ? n : 0; if (m && s.shots && m.main.none && t - (o.crackT || -9) > 0.5) { o.crackT = t; s.post.todo.push(['crack', o, null]); s.stat.blown = (s.stat.blown || 0) + 1; s.events.push({ e: 'blown7', x: o.home[0], y: o.home[1] - o.h / 2 }); }
    }
  }
  /* The wheel: catches at the waterline, lets go where it was told to */
  const landed = (s, t) => { for (const q of s.post.flung) { if (q.out || q.dead || q.pipe7 || t - q.flungT < 0.12) continue; const u = touching(q, z => z.type !== 'bunny' && z.type !== 'bot'); if (!u) continue; const p = q.body.getPosition(); for (const o of s.items) if (o.style === 'plunger' && t - (o.pressT || -9) > 0.5 && abs(o.x - p.x) < (o.w + q.w) / 2 + 0.1 && abs(o.y - p.y) < (o.h + q.h) / 2 + 0.1) { o.pressT = t; o.down = !o.down; s.stat.plunged = (s.stat.plunged || 0) + 1; s.events.push({ e: 'plunge', x: o.x, y: o.y, by: o.spec.by, id: o.id }); signal(s, o.spec.by, t); } s.hurt(q, 99, true, 'flung'); } };          // and if he lands on a switch, he has pressed it
  function wheels(s, t) {
    for (const o of s.post.wheels) {
      const W = o.wheel, going = s.shots ? 1 : 0, w = W.w * W.way * going; W.a += w * STEP; W.turning = going; const Y = s.sea ? s.sea.y : 0;
      const take = q => { if (!thing7(q) || q.wheel7 || q.inside || q.sling || t - (q.wheelT || -9) < 1.2 || (q.r ? q.r * 2 : max(q.w, q.h)) > 1.5) return; const p = q.body.getPosition(), dx = p.x - W.x, dy = p.y - W.y, d = hypot(dx, dy); if (d < W.R * 0.5 || d > W.R + 0.8 || p.y > Y + 0.7 || q.type === 'bot' && q.home && !q.out) return; const a = atan2(dy, dx); let k = Math.round((a - W.a) / (TAU / W.n)) * (TAU / W.n) + W.a; if (abs(norm(a - k)) > 0.28) return; q.wheel7 = o; q.body.setActive(false); W.on.push({ o: q, a: norm(k - W.a), d }); if (q.type === 'bunny') { q.inside = { t: 1e9, wheel: 1 }; if (q.touchT < 0) q.touchT = t; } s.stat.scooped = (s.stat.scooped || 0) + 1; s.events.push({ e: 'scoop7', x: p.x, y: p.y, k: q.k }); };
      if (going) { for (const l of [s.items, s.bots, s.bunnies]) for (const q of l) take(q); }
      const off = (W.way === W.way0 ? W.off : 180 - W.off) * PI / 180; for (let i = W.on.length - 1; i >= 0; i--) { const e = W.on[i], q = e.o; if (q.dead) { W.on.splice(i, 1); continue; } e.d += (W.R * 0.86 - e.d) * 0.03; const a = W.a + e.a, x = W.x + cos(a) * e.d, y = W.y + sin(a) * e.d, r = norm(a - off) * W.way; q.body.setTransform(V(x, y), q.body.getAngle()); if (q.type === 'bunny') { q.vx = 1.5; q.vy = 0; q.x = x; q.y = y; } if (r >= 0 && r < 0.5) { W.on.splice(i, 1); q.wheel7 = null; q.wheelT = t; if (q.type === 'bunny') { q.inside = null; q.restT = 0; } q.body.setActive(true); q.body.setAwake(true); q.body.setLinearVelocity(V(-sin(a) * W.way * W.v * 0.45 + cos(a) * W.v, cos(a) * W.way * W.v * 0.45 + sin(a) * W.v * 0.6)); if (q.type === 'bot') { q.flungT = t; q.home = null; s.stat.flung = (s.stat.flung || 0) + 1; s.post.flung.push(q); } s.events.push({ e: 'fling7', x, y, k: q.k }); } }
    }
  }
  /* she fills up, and takes her time about it */
  function dates(s, t) { const L = s.post.dates; for (let i = L.length - 1; i >= 0; i--) { const o = L[i], S = o.blow7; if (o.dead) { L.splice(i, 1); continue; } if (!S) { if (!o.pipe7 && !o.held7 && o.body.isAwake() && t - o.fullT > 1.5) { const v = o.body.getLinearVelocity(); if (hypot(v.x, v.y) < 0.25) o.body.setLinearDamping(3); } continue; } if (s.n % 3) continue; const q = min(1, (t - S.t) / 0.7), r = S.r0 + (S.r1 - S.r0) * (1 - (1 - q) * (1 - q)); if (r - o.r > 0.004) { o.body.destroyFixture(o.body.getFixtureList()); o.body.createFixture(new pl.Circle(r), { density: MAT.vinyl7.density, friction: 0.5, restitution: 0.12 }); o.r = r; o.w = o.h = r * 2; o.body.setAwake(true); } if (q >= 1) { o.blow7 = null; o.fullT = t; } } }
  /* whatever could not be done in the middle of a bump */
  function todo(s, t) {
    const Q = s.post.todo; s.post.todo = [];
    for (const [what, o, a, b, vx, vy] of Q) {
      if (o.dead) continue;
      if (what === 'push') { const C = o.cart; if (C.off || C.D.hold && C.D.hold !== 1 && C.held) { s.events.push({ e: 'clunk7', x: o.x, y: o.y, J: 5 }); continue; } if (a.pushed7 && t - a.pushed7 < 0.35) continue; a.pushed7 = t; const [, , ux, uy] = along(C.T, C.d), m = a.body.getMass(), w = vx * ux + vy * uy; C.held = 0; C.u += clamp(w * m * 1.15 / (C.D.mass + m), -12, 12); o.stir = 1; s.stat.pushed = (s.stat.pushed || 0) + 1; s.events.push({ e: 'shove7', x: o.x, y: o.y, u: C.u }); }
      else if (what === 'squash') { s.stat.squashed = (s.stat.squashed || 0) + 1; s.hurt(o, 999, true, 'stamped'); if (!o.dead && (o.out || o.cap > 900)) { if (!o.out) s.knockOut(o); s.events.push({ e: 'reject7', x: o.x, y: o.y, w: o.w }); s.kill(o, null, true); } }
      else if (what === 'flat') { s.events.push({ e: 'flat7', x: o.x, y: o.y, k: o.k }); s.drop(o, true); }
      else if (what === 'turn') { if (o.face7 !== a) { o.face7 = a; o.turnT = t; s.events.push({ e: 'turn7', x: o.home ? o.home[0] : o.x, y: o.home ? o.home[1] : o.y, id: o.id }); } }
      else if (what === 'crack') { const p = o.body.getPosition(); s.events.push({ e: 'crack7', x: p.x, y: p.y + o.h / 2, k: a ? a.k : '', id: o.id }); if (a && !a.dead) { if (a.type === 'bunny') { a.slam = false; a.body.setLinearVelocity(V(-3, 8.5)); a.body.setAngularVelocity(9); } else s.kill(a, null); } else o.body.setLinearVelocity(V(0, 9)); s.stat.cracked = (s.stat.cracked || 0) + 1; o.shiftT = t; s.hurt(o, 12, true, a ? 'cracked' : 'blown'); }
      else if (what === 'under') { s.hurt(o, 99, true, 'flattened'); s.stat.under = (s.stat.under || 0) + 1; }
      else if (what === 'return') { const m = a.body; if (a.type === 'bunny') { a.slam = false; a.trick = 0; a.pound = 0; a.well = 0; a.restT = 0; s.unstick(a); if (a.touchT < 0) a.touchT = t; } m.setAwake(true); m.setGravityScale(1); m.setLinearVelocity(V(-17, 2.4)); m.setAngularVelocity(14); a.backX = m.getPosition().x; s.post.back.push(a); s.stat.returned = (s.stat.returned || 0) + 1; s.events.push({ e: 'return7', x: m.getPosition().x, y: b, id: o.id }); }
      else if (what === 'sorry') { s.stat.sorry = (s.stat.sorry || 0) + 1; s.events.push({ e: 'sorry7', x: a.body.getPosition().x, y: a.body.getPosition().y, id: o.id }); if (o.spec.sink && o.home) o.sinkTo = max(o.h / 2 + 0.3, (o.sinkTo || o.home[1]) - o.spec.sink); s.hurt(o, 11, true, 'returned'); }
      else if (what === 'smash') s.kill(o, null);
      else if (what === 'drape') { s.stat.peeked = (s.stat.peeked || 0) + 1; s.events.push({ e: 'drape7', x: o.x, y: o.y }); s.kill(o, null); }
      else if (what === 'ride') { s.hurt(o, 99, true, 'ride'); o.body.setAwake(true); if (o.cap < 900) o.body.setLinearVelocity(V(a * 0.08, 2.2)); else { o.body.setLinearVelocity(V(a * 0.9, abs(b) * 0.5 + 5)); o.body.setAngularVelocity(-6); } s.events.push({ e: 'ride7', x: o.x, y: o.y }); }
    }
  }
  X.power.yank = (s, b, ev) => { const o = b.stuck && b.stuck.o; if (!o || !o.cart || o.cart.off) return s.yank(b, ev); const C = o.cart, [, , ux] = along(C.T, C.d); b.pullT = s.t; ev.hard = true; s.unstick(b); b.body.setLinearVelocity(V(-9, 6)); b.body.setAngularVelocity(12); if (C.D.hold && C.D.hold !== 1 && C.held) return; C.held = 0; C.u = (ux > 0 ? -1 : 1) * 12.6; s.stat.pushed = (s.stat.pushed || 0) + 1; s.events.push({ e: 'shove7', x: o.x, y: o.y, u: C.u }); };          // Sticky pulls the cart back up the hill it came down
  X.air = (s, t, all) => {
    air0(s, t, all); const P = s.post; if (!P || s.held) return;
    if (P.eat.length) { const Q = P.eat; P.eat = []; for (const [b, o] of Q) if (!o.dead && !b.dead) { if (o.k === 'parcel' && b.belly7 && !(b.bite7 > t)) { o.eaten = 0; continue; } swallow(s, b, o, t); } }
    for (const o of s.items) if (o.k === 'parcel') { const v = o.body.getLinearVelocity(); o.vel7 = [v.x, v.y]; }
    if (P.testers.length) for (const l of [s.items, s.bunnies]) for (const o of l) if (!o.fixed && !o.still) o.fell7 = o.body.getLinearVelocity().y;          // how fast it was coming down a moment ago: by the time it touches the pad it has already stopped
    for (const b of s.bunnies) if (b.k === 'snacky' && !b.used && b.belly7 === 'beans' && b.touchT >= 0 && t - max(b.touchT, b.ateT) > 0.9) s.usePower(b);                 // what goes in has to come out
    if (P.later.length) P.later = P.later.filter(([at, what, o]) => { if (t < at) return true; if (what === 'bump' && !o.out && !o.dead && t - (o.sorryT || -9) > 0.9) { o.sorryT = t; const p = o.body.getPosition(); s.stat.sorry = (s.stat.sorry || 0) + 1; s.events.push({ e: 'sorry7', x: p.x, y: p.y + o.h / 2, id: o.id }); s.hurt(o, 11, true, 'returned'); } if (what === 'gong') { o.rung7 = t; s.stat.gongs = (s.stat.gongs || 0) + 1; s.events.push({ e: 'gong7', x: s.items[0] ? o.x : o.x, y: o.y + o.spec.high, id: o.id }); signal(s, o.spec.by, t, 1); } return false; });
    if (P.todo.length) todo(s, t); if (P.flung.length) landed(s, t); if (P.tubes.length) tubes(s, t); if (P.pads.length) pads(s, t); if (P.stamps.length) { stamps(s, t); loads(s, t); } if (P.eyes.length) eyes(s, t); for (const k in P.flocks) { flocks(s, t); break; } if (P.claws.length) claws(s, t); if (P.carts.length) carts(s, t); if (P.boings.length) boings(s, t); if (P.mains.length) mains(s, t); if (P.plumbs.length) plumbs(s, t); if (P.desk.length) rack(s, t); if (P.wheels.length) wheels(s, t); if (P.dates) dates(s, t);
  };
  X.busy = s => {
    const P = s.post; if (busy0(s)) return true; if (!P) return false; const t = s.t;
    return P.later.length > 0 || P.plumbs.some(o => o.shiftT && !o.out && !o.dead) || P.back.length > 0 || P.desk.some(o => o.sinkTo && o.home && o.home[1] > o.sinkTo + 0.02) || P.tubes.some(T => T.run.length || t - (T.outT || -9) < 0.6) || P.claws.some(o => !o.dead && !o.out && (o.grip7 || o.liftT)) || P.stamps.some(o => o.st === 1 || o.st === 2) || P.carts.some(o => !o.dead && !o.cart.off && (o.cart.going || o.going || o.cart.goT && t - o.cart.goT < 0.6)) || P.wheels.some(o => o.wheel.on.length > 0) || Object.values(P.flocks).some(F => F.to && F.to !== F.at && !F.goneT || F.men.some(m => m.lostT && !m.out && !m.dead && t - m.lostT < 3)) || !!P.dates && P.dates.some(o => o.blow7) || P.darkT !== undefined && t - P.darkT < 1.2 || P.mains.some(o => o.main.h.some((h, i) => abs(h - o.main.to[i]) > 0.15));
  };
  X.riders = s => { const M = riders0(s), P = s.post; if (!P) return M; const q = []; for (const o of P.pads) if (!M.has(o)) { M.set(o, 'hung'); q.push(o); } for (const o of P.stamps) M.set(o, 'hung'); while (q.length) { const o = q.pop(); for (let c = o.body.getContactList(); c; c = c.next) { if (!c.contact.isTouching()) continue; const u = c.other.getUserData(); if (!u || u.type !== 'item' && u.type !== 'bot' || u.fixed || u.still || u.dead || M.has(u)) continue; M.set(u, 'hung'); q.push(u); } } return M; };

  /* ---------------- stars ---------------- */
  const some = (n, one, more) => n < 2 ? one : `${['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] || n} ${more}`;
  Object.assign(GOALS, {
    fed7: { ok: (s, n) => (s.stat.eaten || 0) >= n, say: n => `Let Muncher eat ${some(n, 'a box', 'boxes')} and win` },
    dieting7: { ok: s => !s.stat.eaten, say: () => 'Win without anybody eating a box' },
    sealed7: { ok: (s, n) => (s.stat.broke.parcel || 0) <= n, say: n => n ? `Win and open no more than ${some(n, 'one box', 'boxes')}` : 'Win without opening a single box' },
    piped7: { ok: (s, n) => (s.stat.piped || 0) >= n, say: n => `Send ${some(n, 'a bunny', 'bunnies')} down the tube and win` },
    unpiped7: { ok: s => !s.stat.piped, say: () => 'Win without a bunny going down the tube' },
    posted7: { ok: (s, n) => (s.stat.posted || 0) >= n, say: n => `Send ${some(n, 'a robot', 'robots')} down the tube` },
    dropped7: { ok: (s, n) => (s.stat.lost7 || 0) >= n, say: n => `Drop ${some(n, 'a robot', 'robots')} out of the sky` },
    stamped7: { ok: (s, n) => (s.stat.squashed || 0) >= n, say: n => `Get ${some(n, 'a robot', 'robots')} rejected` },
    ride7: { ok: (s, n) => (s.stat.rode || 0) >= n, say: n => `Run over ${some(n, 'a robot', 'robots')} with the cart` },
    dumped7: { ok: (s, n) => (s.stat.dumped || 0) <= n, say: n => n ? `Win with ${some(n, 'one dump', 'dumps')} or fewer` : 'Win without taking a single dump' },
    jammed7: { ok: (s, n) => (s.stat.jammed || 0) >= n, say: n => `Break ${some(n, 'a crusher’s claw', 'crushers’ claws')} and win` },
    uncrushed7: { ok: s => !s.stat.grabbed, say: () => 'Win without anything getting grabbed' },
    boings7: { ok: (s, n) => (s.stat.boings || 0) >= n, say: n => `Get ${some(n, 'a bounce', 'bounces')} out of the springs and win` },
    lit7: { ok: s => !!s.post && !s.post.dark, say: () => 'Win with the lights on' }
  });
  Sim.Post = { trace, along, smoothed, grip, slot, signal, fork, FLAT, HARD, TOUGH };
  return Sim;
});
