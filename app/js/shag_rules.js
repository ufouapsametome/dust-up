/* Dust-Up, The Shag Lodge: the rules. Quilted pads that throw a bunny back, shag that builds up static, doorknobs that only answer to a shock, a waterbed, a rug that rolls itself out,
   lava lamps to ride up and down, a lamp on a boat and the eye it shines into, a bunny who gets big, a robot upholstered on both sides, one who leaves a mark, and the Pile Driver.
   A ski lift that tips out whatever is in it at the top, and a ball of hair that gets bigger the further it rolls.
   Rules and building tools only, no drawing. A level that uses none of it never goes near it, and nothing moves until somebody has thrown something.
   It comes after gears4.js and before the levels. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./gears4.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, STEP, MAT, KIND, BOT, BUNNY, BEST, SLING } = Sim, V = (x, y) => new pl.Vec2(x, y), SK = 0.008, PI = Math.PI, { abs, min, max, hypot, cos, sin, sqrt } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  /* ---------------- where the lodge sits ----------------
     Campaigns, places and rooms are counted, and the lodge takes the numbers after the last ones in use. install.js writes them in here. On 8.4 it is campaign 6 (The Shithole is 0), places 26 to 29 and rooms 24 to 27 (a room is a place less two), and its levels are batch 14.
     This is the only place where those numbers are written down: the rest of the lodge asks here, and so does whatever was added to the game. Its stories are 900 to 906, and nobody else is ever going to get that far: one for each place, how it ends, and the two prizes. */
  Sim.LODGE = { camp: 8, place: 34, room: 32, batch: 15, tale: 900 };

  /* ---------------- stuff ---------------- */
  Object.assign(MAT, {
    quilt5: { density: 0.30, friction: 0.30, bounce: 0.10, hp: 999, hpA: 0, min: 999, keep: 1.0, score: 0 },          // nylon, stuffed with more nylon
    shagw5: { density: 0.90, friction: 1.10, bounce: 0.10, hp: 60, hpA: 0, min: 6, keep: 0.5, score: 0 },            // all wool, no underwear
    chrome5: { density: 2.0, friction: 0.05, bounce: 0.97, hp: 999, hpA: 0, min: 999, keep: 0.4, score: 0 },
    bottle5: { density: 1.2, friction: 0.30, bounce: 0.20, hp: 999, hpA: 0, min: 999, keep: 1.0, score: 0 },          // thicker than it looks
    bedskin5: { density: 1, friction: 0.75, bounce: 0.05, hp: 999, hpA: 0, min: 999, keep: 1.0, score: 0 },
    hair5:    { density: 1.0, friction: 0.9, bounce: 0.05, hp: 999, hpA: 0, min: 999, keep: 0.8, score: 0 }             // nobody has asked whose
  });
  /* how hard the quilting throws things back. More than 1 is faster than they came */
  const BOING = { merkin: 1.42, clod: 1.0, pom: 1.0 }, BOING1 = 1.22, TOP = 23;
  Object.assign(KIND, {
    quilt5:    { mat: 'quilt5', w: 2.4, h: 0.5, still: true, x: 1 },
    knob5:     { mat: 'metal', w: 0.68, h: 0.68, r: 0.34, still: true, x: 1 },
    brass5:    { mat: 'metal', r: 0.5, hpk: 9, x: 1 },                                 // a brass ball. They come in pairs
    rail5:    { mat: 'metal', w: 3, h: 0.18, still: true, x: 1 },                      // a brass rail. A shock runs right along it
    swag5:     { mat: 'metal', w: 1.9, h: 0.8, hpk: 9, x: 1 },                          // a brass lamp the size of a dustbin lid, on a cord
    bust5:     { mat: 'metal', w: 1.1, h: 1.3, hpk: 9, x: 1 },
    chrome5:   { mat: 'chrome5', r: 0.5, x: 1 },                                        // one of a row of balls on strings: what hits the first comes out of the last
    sail5:     { mat: 'bottle5', w: 7, h: 0.8, x: 1 },                                    // a toy boat with a lamp on its nose. It rocks, and wherever the weight is, that end goes down
    spot5:     { mat: 'bottle5', w: 1.1, h: 0.8, still: true, x: 1 },                     // a spotlight
    fizz5:     { mat: 'bottle5', w: 0.8, h: 2.1, still: true, x: 1 },                    // champagne, and it has already been shaken
    magnum5:   { mat: 'bottle5', w: 0.8, h: 2.1, x: 1 },                                  // the same bottle, but strapped to something that moves
    fuzz5:     { mat: 'hair5', r: 0.34, x: 1 },                                          // a ball of hair. It picks up more on every bit of shag it rolls over
    dinghy5:   { mat: 'bottle5', w: 3.8, h: 1, still: true, moves: 1, x: 1 },             // a motorboat. What there is of a motor comes in a bottle
    gondola5:  { mat: 'metal', w: 2.4, h: 0.8, still: true, moves: 1, x: 1 },             // a basket on the ski lift. At the top it tips
    beads5:    { mat: 'bedskin5', w: 0.3, h: 1.7, still: true, x: 1 },                     // a bead curtain: light goes through it, and so does anything that rolls. A bunny gets her ears caught
    pane5:    { mat: 'bottle5', w: 0.2, h: 3, still: true, x: 1 },                       // a sheet of smoked glass, and thick. Light goes through it and that is all
    cork5:    { mat: 'card', r: 0.24, hpk: 60, x: 1 },
    disco5:    { mat: 'metal', r: 0.7, hpk: 30, x: 1 },                                  // light one side of it and it lights up everything it can see
    pouf5:     { mat: 'shagw5', r: 0.36, x: 1 },
    waterbed5: { mat: 'bedskin5', w: 6, h: 0.9, still: true, x: 1 },
    rugroll5:  { mat: 'shagw5', r: 0.8, still: true, moves: 1, x: 1 },
    lavablob5: { mat: 'bedskin5', w: 1.8, h: 0.36, still: true, moves: 1, x: 1 },
    parquet5:  { mat: 'wood', w: 3, h: 0.42, hpk: 1.4, x: 1 },
    corkslab5: { mat: 'card', w: 2.4, h: 0.42, hpk: 2, x: 1 },
    ottoman5:  { mat: 'foam', w: 1.5, h: 0.9, x: 1 }
  });
  Object.assign(BUNNY, { merkin: { r: 0.36, density: 1.60, power: 'puff5', speed: 1.0, bounce: 0.46, roll: 0.05 } });
  BEST.merkin = { quilt5: 1 };
  Object.assign(BOT, {
    humper: { w: 1.5, h: 1.0, hp: 4.4, min: 0.8, density: 1.6, score: 4000, x: 1 },
    skid:   { w: 0.98, h: 1.06, hp: 2.4, min: 0.7, density: 0.80, score: 3500, x: 1 },
    bouncer:{ w: 2.8, h: 1.8, hp: 40, min: 2.0, density: 2.4, score: 15000, cap: 80, x: 1 },
    pile:   { w: 2.7, h: 3.7, hp: 42, min: 2.4, density: 1.05, score: 20000, cap: 80, x: 1 }
  });

  /* ---------------- shapes ---------------- */
  X.shape.quilt5 = (body, f, w, h) => {
    const y = h / 2 - SK, x = w / 2 - SK; const F = body.createFixture(new pl.Box(x, h * 0.31, V(0, y - h * 0.31)), { ...f, friction: 0 }); F.puffy5 = 1;
    body.createFixture(new pl.Box(x * 0.97, h * 0.17, V(0, -y + h * 0.17)), { ...f, friction: 0.5, restitution: 0.05 }); return w * h;
  };
  X.shape.knob5 = (body, f) => { body.createFixture(new pl.Circle(0.34 - SK), { ...f, friction: 0.3, restitution: 0.25 }); return 0.36; };
  /* the hull, a quarterdeck behind, a seat exactly as wide as a brass ball, a low cabin, and a long flat bow. The mast and the lamp are only painted on */
  X.shape.sail5 = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK, g = { ...f, density: 0.5, friction: 1.2 }; body.createFixture(new pl.Polygon([V(-x + 0.7, -y), V(x - 1, -y), V(x, y - 0.1), V(x - 0.1, y), V(-x, y), V(-x, y - 0.15)]), g); body.createFixture(new pl.Polygon([V(-x, y), V(-x + 1.2, y), V(-x + 0.86, y + 0.55), V(-x, y + 0.55)]), g); body.createFixture(new pl.Polygon([V(-1.2, y), V(0, y), V(-0.1, y + 0.6), V(-0.86, y + 0.6)]), { ...g, density: 0.1 }); return w * h; };
  X.shape.fizz5 = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK, B = h * 0.6; body.createFixture(new pl.Polygon([V(-x, -y), V(x, -y), V(x, -y + B), V(0.16, y - 0.42), V(-0.16, y - 0.42), V(-x, -y + B)]), f); body.createFixture(new pl.Box(0.15, 0.21, V(0, y - 0.21)), f); return w * h * 0.8; };
  X.shape.magnum5 = X.shape.fizz5;
  /* a dish: whatever is in it stays in the middle, until it tips */
  X.shape.gondola5 = (body, f, w, h) => { const y = h / 2, x = w / 2, d = 0.15; for (const e of [-1, 1]) body.createFixture(new pl.Polygon([V(e * x, y), V(e * x, y - d), V(0, -y), V(0, -y + d)]), { ...f, friction: 0.5, restitution: 0.05 }); return w * h * 0.4; };
  /* the top of a lamp. Some of them have been put up crooked: whatever has a mind to roll does so, to the right */
  X.shape.lavablob5 = (body, f, w, h, s) => { const y = h / 2 - SK, x = w / 2 - SK, d = s && s.slant || 0; body.createFixture(d ? new pl.Polygon([V(-x, -y), V(x, -y), V(x, y - d), V(-x, y)]) : new pl.Box(x, y), f); return w * h; };
  /* a hull, a board across it to lean against, a seat exactly as long as a brass ball, a little sill, and a low bow */
  X.shape.dinghy5 = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK, g = { ...f, friction: 0.6, restitution: 0.02 }; body.createFixture(new pl.Polygon([V(-x + 0.35, -y), V(x - 0.7, -y), V(x, y), V(-x, y)]), g); body.createFixture(new pl.Box(0.08, 0.32, V(-0.5, y + 0.32)), g); body.createFixture(new pl.Polygon([V(0.62, y), V(0.98, y), V(0.86, y + 0.055), V(0.74, y + 0.055)]), g); return w * h; };
  X.shape.waterbed5 = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK, c = 0.16; body.createFixture(new pl.Polygon([V(-x, -y), V(x, -y), V(x, y - c), V(x - c, y), V(-x + c, y), V(-x, y - c)]), f); return w * h; };
  X.shape.swag5 = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK; body.createFixture(new pl.Polygon([V(-x, -y + 0.1), V(-x * 0.7, -y), V(x * 0.7, -y), V(x, -y + 0.1), V(x * 0.55, y * 0.6), V(0.2, y), V(-0.2, y), V(-x * 0.55, y * 0.6)]), f); return w * h * 0.7; };
  X.shape.bust5 = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK; body.createFixture(new pl.Box(x, 0.18, V(0, -y + 0.18)), f); body.createFixture(new pl.Polygon([V(-x * 0.85, -y + 0.37), V(x * 0.85, -y + 0.37), V(x * 0.95, -y + 0.8), V(x * 0.4, y), V(-x * 0.4, y), V(-x * 0.95, -y + 0.8)]), f); return w * h * 0.8; };
  /* treads underneath, a cushion on either side, and the one button that matters on top */
  X.shape.humper = (body, f, w, h, s) => {
    const y = h / 2 - SK, x = w / 2 - SK, P = 0.24; body.createFixture(new pl.Box(x - 0.1, 0.16, V(0, -y + 0.16)), { ...f, friction: s && s.pace && !s.pace.v ? 1.6 : 0.1 });          // parked, he has the brake on. There is nothing in the middle of him: he is mostly stuffing
    for (const e of [-1, 1]) body.createFixture(new pl.Polygon([V(e * (x - P), -y + 0.2), V(e * (x - 0.05), -y + 0.22), V(e * x, -y + 0.44), V(e * x, y - 0.4), V(e * (x - 0.05), y - 0.2), V(e * (x - P), y - 0.18)]), { ...f, friction: 0 }).puffy5 = 1;
    body.createFixture(new pl.Polygon([V(-0.34, y - 0.2), V(0.34, y - 0.2), V(0.24, y), V(-0.24, y)]), f); return w * h;
  };
  /* the same again, a good deal bigger, and he has the brake on */
  X.shape.bouncer = (body, f, w, h) => {
    const y = h / 2 - SK, x = w / 2 - SK, P = 0.42; body.createFixture(new pl.Box(x - 0.16, 0.24, V(0, -y + 0.24)), { ...f, friction: 1.8 }); body.createFixture(new pl.Box(x - P, (h - 0.8) / 2, V(0, -y + 0.48 + (h - 0.8) / 2)), f);
    for (const e of [-1, 1]) body.createFixture(new pl.Polygon([V(e * (x - P), -y + 0.3), V(e * (x - 0.08), -y + 0.34), V(e * x, -y + 0.7), V(e * x, y - 0.62), V(e * (x - 0.08), y - 0.34), V(e * (x - P), y - 0.3)]), { ...f, friction: 0 }).puffy5 = 1;
    body.createFixture(new pl.Polygon([V(-0.7, y - 0.33), V(0.7, y - 0.33), V(0.52, y), V(-0.52, y)]), f); return w * h;
  };
  /* an egg on one wheel */
  X.shape.skid = (body, f, w, h) => { const y = h / 2 - SK; body.createFixture(new pl.Circle(V(0, -y + 0.24), 0.24), { ...f, friction: 0.7 }); const P = []; for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI + PI / 8; P.push(V(cos(a) * (w / 2 - SK), 0.1 + sin(a) * (h / 2 - 0.1 - SK))); } body.createFixture(new pl.Polygon(P), f); return w * h; };
  /* a foot as wide as he is, and a ram in the middle of him */
  X.shape.pile = (body, f, w, h) => { const y = h / 2 - SK, x = w / 2 - SK; body.createFixture(new pl.Box(x, 0.36, V(0, -y + 0.36)), { ...f, density: 1.9, friction: 0.85 }); body.createFixture(new pl.Box(x * 0.82, (h - 1.5) / 2, V(0, -y + 0.72 + (h - 1.5) / 2)), f); body.createFixture(new pl.Box(x * 0.42, 0.36, V(0, y - 0.38)), { ...f, density: 0.5 }); return w * h * 0.8; };

  /* ---------------- building tools ----------------
     They are handed out to the lodge's own levels and lessons only (9.3): the fifth batch of clockwork (gears5.js) also has a tool called knob5, for the washing machine of The Laundry Room 18, and whoever comes last would have taken it away from the other. A lesson says lodge5 in its table, because it can be shown anywhere */
  const HOME = d => !!d && (d.lodge5 || d.id !== 'demo' && d.world >= Sim.LODGE.place && d.world < Sim.LODGE.place + 4);
  X.tools = [].concat(X.tools || [], (b, c) => {
    if (!HOME(c.def)) return;
    const { items, bots } = c, num = () => items.length - 1, prop = (style, x, y, w, h, o = {}) => { items.push({ k: 'prop', x, y, w, h, a: 0, seed: c.next(), fixed: true, style, ...o }); return b; };
    Object.assign(b, {
      /* a quilted pad, its middle at x, y. a: which way the cushion faces, in degrees: 90 is up, 0 to the right, 180 to the left, -90 down */
      quilt5(x, y, a, w = 2.4, o = {}) { const t = (a - 90) * PI / 180; items.push({ k: 'quilt5', x, y, w, h: o.h || 0.5, a: t, seed: c.next(), hue: o.hue || 0 }); return b; },
      /* deep shag, along whatever is underneath it from one point to the other. Rub along it for a bit and you are charged */
      shag5(x0, y0, x1, y1 = y0, o = {}) { const w = hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), h = 0.36; return prop('shag5', (x0 + x1) / 2 - sin(a) * h / 2, (y0 + y1) / 2 + cos(a) * h / 2, w, h, { a, hue: o.hue || 0, tame: o.tame || 0 }); },
      /* a brass doorknob. Knocking on it does nothing. A shock opens whatever has its letter */
      knob5(x, y, by, o = {}) { items.push({ k: 'knob5', x, y, w: 0.68, h: 0.68, a: 0, seed: c.next(), by, aim: o.aim === undefined ? 1 : o.aim, ...(o.pair ? { pair: 1 } : {}) }); return b; },
      /* a brass rail from one point to another: whatever touches it anywhere is touching all of it. o.earth: it goes to the ground, and a charge that touches it is gone */
      rail5(x0, y0, x1, y1, o = {}) { const w = hypot(x1 - x0, y1 - y0); items.push({ k: 'rail5', x: (x0 + x1) / 2, y: (y0 + y1) / 2, w, h: o.h || 0.18, a: Math.atan2(y1 - y0, x1 - x0), seed: c.next(), earth: o.earth ? 1 : 0 }); return b; },
      /* a waterbed from x0 to x1 with its top at y. Land on one end, and whoever is on the other end goes up */
      waterbed5(x0, x1, y, o = {}) { const h = o.h || 0.9; items.push({ k: 'waterbed5', x: (x0 + x1) / 2, y: y - h / 2, w: x1 - x0, h, a: 0, seed: c.next(), legs: o.legs || 0, firm: o.firm || 1 }); return y; },
      /* a rug, rolled up at the first of the points p. Let it go and it rolls itself out along the rest of them, flattens whoever is in the way, and stays there: a floor, and shag at that.
         by: the letter that lets it go. Without one, a good knock does it. r: how big the roll is to begin with */
      rug5(p, o = {}) { const r = o.r || 0.8, [x, y] = p[0]; items.push({ k: 'rugroll5', x, y: y + r, w: r * 2, h: r * 2, a: 0, seed: c.next(), rug: { p, r0: r, r1: o.r1 || 0.26 }, by: o.by, hue: o.hue || 0, aim: o.by ? 0 : 2 }); return b; },
      /* a platform on a blob of lava in a lamp: up and down between y0 and y1 (the height of its top), T seconds there and back. ph: 0 starts at the bottom, .5 at the top. slant: how much lower its right side is */
      lava5(x, y0, y1, o = {}) { const w = o.w || 1.8, h = o.h || 0.36, up = o.ph === undefined ? 0 : o.ph, y = y0 + (y1 - y0) * (0.5 - 0.5 * cos(up * 2 * PI)); if (o.lamp !== 0) prop('lavalamp5', x, (y0 + y1) / 2 + (o.lift || 0), w + 0.5, y1 - y0 + 1.8, { hue: o.hue || 0 }); items.push({ k: 'lavablob5', x, y: y - h / 2, w, h, a: 0, seed: c.next(), lift5: { y0, y1, T: o.T || 6, ph: up }, by: o.by, hue: o.hue || 0, slant: o.slant || 0 }); return y; },
      /* a bottle of champagne that has been shaken: its middle at x, y, the neck pointing a degrees up from straight ahead. One knock and the cork goes. o.lift: it goes up and down with a lamp of its own, as lava() */
      fizz5(x, y, a = 0, o = {}) { const L = o.lift; if (L) { const [y0, y1, T, ph = 0] = L; b.lava5(x, y0, y1, { T, ph, w: o.w || 2.2 }); y = items[num()].y + 0.18 + 0.4; items.push({ k: 'fizz5', x, y, a: (a - 90) * PI / 180, w: 0.8, h: 2.1, seed: c.next(), power: o.power || 17, lift5: { y0: y0 + 0.4 + 1.05, y1: y1 + 0.4 + 1.05, T, ph } }); } else items.push({ k: 'fizz5', x, y, a: (a - 90) * PI / 180, w: 0.8, h: 2.1, seed: c.next(), power: o.power || 17, aim: o.aim || 0 }); return b; },
      /* the same bottle, strapped to the thing made at i: its middle at x, y, the neck pointing a degrees up from straight ahead */
      magnum5(i, x, y, a = 0, o = {}) { b.lay('magnum5', x, y, (a - 90) * PI / 180, { heavy: o.heavy || 0.4 }); const q = num(); items[q].power = o.power || 17; items[q].aim = o.aim === undefined ? 2 : o.aim; b.bolt(q, i, x, y, { lo: 0, hi: 0 }); return q; },
      /* spin the bottle: a bottle of champagne pinned to the wall by its foot at x, y, pointing a degrees up from straight ahead to begin with, going round turn radians a second (less than 0: clockwise). Anything big and heavy in the way of it holds it still */
      spin5(x, y, a = 0, o = {}) { const R = 0.8, r = a * PI / 180; prop('spinner5', x, y, 2.6, 2.6, { hue: o.hue || 0 }); b.lay('magnum5', x + cos(r) * R, y + sin(r) * R, r - PI / 2, { heavy: 0.25 }); const q = num(); items[q].power = o.power || 17; items[q].aim = o.aim === undefined ? 2 : o.aim; b.bolt(q, -1, x, y, { turn: o.turn || -1.2, torque: o.torque || 8 }); return q; },
      /* a motorboat at x, with her deck at y. She runs between x0 and x1 (where her middle is), and stops dead at either end. She has a bottle on the back that points backwards: pop it and she goes to the right.
         o.back: another one on top of that, pointing the other way, that brings her back (more than 1: that far over the deck, on a stand). o.v: how fast she goes */
      dinghy5(x, y, x0, x1, o = {}) {
        items.push({ k: 'dinghy5', x, y: y - 0.5, w: 3.8, h: 1, a: 0, seed: c.next(), run: [x0, x1], v: o.v || 7, rack: o.back > 1 ? o.back : 0 }); const i = num(); const put = (dy, a) => { b.lay('magnum5', x - 1.68, y + dy, (a - 90) * PI / 180, { heavy: 0.4 }); const q = num(); items[q].power = 15; items[q].aim = 2; items[q].boat5 = i; b.bolt(q, i, x - 1.68, y + dy, { lo: 0, hi: 0 }); return q; };
        put(0.42, 180); if (o.back) put(o.back > 1 ? o.back : 1.28, 0); return i; },
      /* a ball of hair. o.r: how big it is to begin with */
      fuzz5(x, y, o = {}) { const r = o.r || KIND.fuzz5.r; b.lay('fuzz5', x, y + r, 0, { w: r * 2, h: r * 2 }); return b; },
      /* the ski lift: a basket that goes from x0, y0 to x1, y1 and back in T seconds, and tips over by tip degrees when it gets there (more than 0: to the right). ph: 0 starts at the bottom, .5 at the top */
      gondola5(x0, y0, x1, y1, o = {}) { const ph = o.ph || 0, u = 0.5 - 0.5 * cos(ph * 2 * PI), w = o.w || 2.4, h = o.h || 0.8; prop('skilift5', (x0 + x1) / 2, (y0 + y1) / 2, abs(x1 - x0) + 1, abs(y1 - y0) + 1, { line: [x0, y0, x1, y1], rise: o.rise || 1.9 }); items.push({ k: 'gondola5', x: x0 + (x1 - x0) * u, y: y0 + (y1 - y0) * u, w, h, a: 0, seed: c.next(), lift5: { x0, y0, x1, y1, T: o.T || 9, ph, tip: (o.tip === undefined ? 50 : o.tip) * PI / 180 }, by: o.by }); return b; },
      /* a sheet of glass, y0 to y1. Only light gets through */
      pane5(x, y0, y1, o = {}) { items.push({ k: 'pane5', x, y: (y0 + y1) / 2, w: o.w || 0.2, h: y1 - y0, a: 0, seed: c.next() }); return b; },
      /* a toy boat on a rocker, its middle at x and its deck at y, with a lamp on the nose that points a degrees up when she lies level. Returns her number. o.k: how stiff she is */
      sail5(x, y, a = 0, o = {}) {          // o.lean: how far she leans with nobody on board, in degrees: less than 0 is nose down
        b.put('sail5', x, y - 0.8, { with: { sail5: o.k || 200, lean: (o.lean || 0) * PI / 180 } }); const i = num(); b.bolt(i, -1, x, y - 0.5, { lo: -0.62, hi: 0.62 }); b.glow5(i, 2.95, 1.45, a); return i; },
      /* hang something on a brass chain that nobody can cut: its bottom at x, y, the hook at up */
      chain5(k, x, y, up, o = {}) { b.put(k, x, y, { ...o, with: { ...(o.with || {}), chain5: up } }); return b; },
      /* a spotlight at x, y that points a degrees up from straight ahead, or -90 for straight down */
      spot5(x, y, a) { items.push({ k: 'spot5', x, y, w: 1.1, h: 0.8, a: a * PI / 180, seed: c.next() }); b.glow5(num(), 0.6, 0, 0); return b; },
      /* a bead curtain, hanging from y1 down to y0. Only bunnies get caught in it */
      beads5(x, y0, y1, o = {}) { items.push({ k: 'beads5', x, y: (y0 + y1) / 2, w: o.w || 0.3, h: y1 - y0, a: 0, seed: c.next() }); return b; },
      /* an electric eye. Light on it for half a second opens whatever has its letter */
      eye5(x, y, by, o = {}) { return prop('eye5', x, y, 0.8, 0.8, { by, need: o.need || 0.45, a: o.a || 0 }); },
      /* a lamp on the thing made at i: dx, dy from its middle, pointing a degrees up from straight ahead */
      glow5(i, dx, dy, a = 0, o = {}) { (items[i].glow5 = items[i].glow5 || []).push({ dx, dy, a: a * PI / 180, far: o.far || 24 }); return b; },
      /* the one with the cushions, going up and down between two places. Only the button on top of him does anything (or a shock, or a long fall) */
      humper5(x, y, o = {}) { b.bot('humper', x, y, o); const q = bots[bots.length - 1]; q.pace = { x0: o.x0 === undefined ? x - 1.6 : o.x0, x1: o.x1 === undefined ? x + 1.6 : o.x1, v: o.v === undefined ? 1.4 : o.v, dir: o.dir || -1 }; return y + BOT.humper.h; },
      /* the one who leaves a mark: he goes along the points p and lays a quilted ribbon behind him, d below his middle. Stop him and it stops there */
      skid5(p, o = {}) { const [x, y] = p[0]; b.bot('skid', x, y + 0.08); bots[bots.length - 1].trail = { p, v: o.v || 1.6, wait: o.wait || 0, tail: o.tail === undefined ? 0.5 : o.tail, turn: o.turn || 0 }; return b; }
    });
  });

  /* ---------------- helpers ---------------- */
  const EARS = 512;                                                                             // what a bead curtain catches: bunnies have it and nobody else does
  const awake = s => { for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still && !q.pin) q.body.setAwake(true); };
  const touching = (o, fn) => { for (let c = o.body.getContactList(); c; c = c.next) if (c.contact.isTouching()) { const u = c.other.getUserData(); if (u && fn(u, c)) return u; } return null; };
  const METAL = { metal: 1, can: 1, iron: 1 };
  /* everything with this letter: trapdoors and pegs open, doors change over, rugs and lamps get going */
  function opens(s, by, t) {
    let n = 0; const same = q => (q.spec.by || '') === (by || '');
    for (const q of s.items) { if ((q.style === 'trap' || q.style === 'latch') && !q.open && same(q)) { q.open = t; q.body.setActive(false); n++; s.events.push({ e: 'trap', x: q.x, y: q.y, w: q.w }); } if (q.k === 'rugroll5' && !q.goT && q.spec.by && same(q)) { unroll(s, q, t); n++; } if (q.k === 'lavablob5' && q.spec.by && same(q) && !q.liftT) { q.liftT = t; n++; } }
    for (const q of s.sliders || []) if (same(q) && !q.turned5) { q.turned5 = 1; q.want = !q.want; n++; }          /* once, and it stays that way: a second shock changes nothing */ if (n) awake(s); return n;
  }
  X.opens5 = opens;

  /* ---------------- static ---------------- */
  const RUB = 2.2;                                                                              // how far along the shag it takes
  function inShag(s, x, y, r) { for (const z of s.shags5) { const dx = x - z.x, dy = y - z.y, k = cos(z.a), q = sin(z.a), u = dx * k + dy * q, v = dy * k - dx * q; if (abs(u) < z.w / 2 + 0.1 && v > -0.4 && v < r + 0.13) return z; } return null; }
  function rub(s, o, t) {
    const p = o.body.getPosition(), v = o.body.getLinearVelocity(), z = inShag(s, p.x, p.y, o.r); if (!z) { if (!o.static5) o.rubbed = max(0, (o.rubbed || 0) - STEP * 2); return; }
    const sp = hypot(v.x, v.y), k = z.spec.tame ? 0.25 : o.type === 'bunny' ? 0.95 : o.k === 'fuzz5' ? 0.35 + 0.1 * sp : 0.6; if (sp > 0.6) o.body.setLinearVelocity(V(v.x * (1 - k * STEP), v.y > 0 ? v.y : v.y * (1 - k * STEP)));
    if (o.static5 || z.spec.tame || o.k === 'fuzz5') return; o.rubbed = (o.rubbed || 0) + sp * STEP * (o.k === 'merkin' ? 1.6 : 1); if (o.rubbed >= RUB) { o.static5 = t; s.stat.charged = (s.stat.charged || 0) + 1; s.events.push({ e: 'static5', x: p.x, y: p.y, id: o.id }); }
  }
  /* a ball of hair picks up whatever has been shed on the shag: the further it rolls, the bigger and the heavier it gets */
  const FUZZ = 1.12, SHED = 0.085, CORE = 0.73, thick = r => MAT.hair5.density + CORE / (PI * r * r);          // there is something hard in the middle of it, and nobody wants to know what
  function grows(s, t) {
    for (const o of s.fuzzes5) {
      if (o.dead || o.r >= FUZZ || !o.body.isAwake()) continue; const p = o.body.getPosition(), v = o.body.getLinearVelocity(), z = inShag(s, p.x, p.y, o.r), sp = hypot(v.x, v.y); if (!z || z.spec.tame || sp < 0.25) continue;
      o.hair5 = (o.hair5 || 0) + sp * STEP * SHED; if (o.hair5 < 0.012) continue; const r = min(FUZZ, o.r + o.hair5), d = r - o.r, k = o.r * o.r / (r * r); o.hair5 = 0; o.body.destroyFixture(o.body.getFixtureList()); o.body.createFixture(new pl.Circle(r), { density: thick(r), friction: MAT.hair5.friction, restitution: MAT.hair5.bounce }); o.body.setTransform(V(p.x - sin(z.a) * d, p.y + cos(z.a) * d), o.body.getAngle()); o.body.setLinearVelocity(V(v.x * (0.4 + 0.6 * k), v.y * (0.4 + 0.6 * k)));
      o.r = r; o.w = o.h = r * 2; o.area = PI * r * r; s.stat.hair = max(s.stat.hair || 0, r); if (r - (o.saidR || 0.34) > 0.16) { o.saidR = r; s.events.push({ e: 'grow5', x: p.x, y: p.y, r, id: o.id }); }
    }
  }
  /* it goes into whatever is touched first, along every bit of metal that is touching that, and into everybody who is touching any of it */
  function shock(s, x, y, first, t, who) {
    const arcs = [], lit = [], hit = new Set(), strike = (b, fx, fy) => { hit.add(b); const p = b.body.getPosition(); arcs.push([fx, fy, p.x, p.y]); if (b.coat > 0) s.strip(b); b.body.setAwake(true); b.body.applyLinearImpulse(V(0, 1.3 * b.body.getMass()), p, true); s.stat.shocked = (s.stat.shocked || 0) + 1; s.hurt(b, 9, true, 'zap'); };
    let opened = 0, lost = 0; const press = o => { if (o.k !== 'knob5' || t - (o.pressT || -9) < 1) return; o.pressT = t; o.down = true; s.stat.pressed = 1; s.stat.knobs = (s.stat.knobs || 0) + 1; opened += opens(s, o.spec.by, t); };
    if (first.type === 'bot') { if (first.k !== 'bouncer' && first.k !== 'pile') strike(first, x, y); }          // they are upholstered against that
    else {
      const metal = s.items.filter(o => METAL[o.mat] && !o.dead && !o.spec.sealed); lit.push(first);
      for (let i = 0; i < lit.length && lit.length < 14; i++) { const a = lit[i].body.getPosition(); for (const o of metal) { if (lit.includes(o)) continue; const c = o.body.getPosition(), q = s.reach(lit[i], c.x, c.y), r = s.reach(o, q.x, q.y); if (r.d < 0.3) { lit.push(o); arcs.push([a.x, a.y, c.x, c.y]); } } }
      for (const o of lit) { if (o.spec.earth) lost = 1; if (o.k === 'rail5' || o === first) { const u = o.body.getWorldPoint(V(-o.w / 2, 0)), w = o.body.getWorldPoint(V(o.w / 2, 0)); arcs.push(o.k === 'rail5' ? [u.x, u.y, w.x, w.y] : [x, y, o.x, o.y]); } }
      if (!lost) { for (const o of lit) press(o); for (const b of s.bots.slice()) { if (b.dead || b.out || hit.has(b)) continue; if (b.k !== 'bouncer' && b.k !== 'pile') for (const o of lit) { const c = b.body.getPosition(), q = s.reach(o, c.x, c.y), r = s.reach(b, q.x, q.y); if (r.d < 0.22) { strike(b, q.x, q.y); break; } } } }
    }
    s.jolt5 = { arcs, t }; s.events.push({ e: 'jolt5', arcs, x, y }); s.events.push({ e: lost ? 'earthed5' : 'shock5', x, y, n: hit.size, opened }); if (hit.size > (s.stat.shockN || 0)) s.stat.shockN = hit.size;
    if (who) { who.static5 = 0; who.rubbed = 0; }
  }
  function spark(s, o, t) {
    if (t - o.static5 > 9) { o.static5 = 0; o.rubbed = 0; return; } const p = o.body.getPosition(); let to = null;
    touching(o, u => { if (u.dead || u.out) return false; if (u.type === 'bot') { to = u; return true; } if (u.type === 'item' && METAL[u.mat] && !u.spec.sealed && !to) to = u; return false; });
    if (to) { const q = s.reach(to, p.x, p.y); shock(s, q.x, q.y, to, t, o); }
  }
  /* Shocker does not have to rub up against anything first */
  const zap0 = Sim.prototype.zap; Sim.prototype.zap = function (x, y) { const arcs = zap0.call(this, x, y); if (this.knobs5 && this.knobs5.length) for (const o of this.knobs5) { const q = this.reach(o, x, y); if (q.d < 3.2 && this.t - (o.pressT || -9) > 1) { arcs.push([x, y, q.x, q.y]); o.pressT = this.t; o.down = true; this.stat.pressed = 1; this.stat.knobs = (this.stat.knobs || 0) + 1; opens(this, o.spec.by, this.t); this.events.push({ e: 'shock5', x: q.x, y: q.y, n: 0, opened: 1 }); } } return arcs; };

  /* ---------------- the waterbed ---------------- */
  const WAVE = 13;
  function slosh(s, o, x, J, t, own) { if (own && own.sloshT && t - own.sloshT < 0.5) return; if (own) own.sloshT = t; const A = 12.4 * (1 - Math.exp(-J * J / 1444)) * (o.spec.firm || 1); if (A < 1.2) return; s.swells5.push({ o, x, A, t, by: own }); s.stat.sloshed = max(s.stat.sloshed || 0, A); s.events.push({ e: 'slosh5', x, y: o.y + o.h / 2, a: A, id: o.id }); }
  function swells(s, t) {
    for (let i = s.swells5.length - 1; i >= 0; i--) {
      const w = s.swells5[i], o = w.o, x0 = o.x - o.w / 2, x1 = o.x + o.w / 2, top = o.y + o.h / 2, d0 = WAVE * (t - w.t), d1 = d0 + WAVE * STEP; if (d0 > o.w + 1) { s.swells5.splice(i, 1); continue; }
      for (const l of [s.items, s.bots, s.bunnies]) for (const q of l) {
        if (q.fixed || q.still || q.dead || q.sling || q.pin || q === w.by) continue; const p = q.body.getPosition(), hh = q.r || q.h / 2, d = abs(p.x - w.x); if (d < d0 || d >= d1 || p.x < x0 - 0.2 || p.x > x1 + 0.2 || p.y - hh > top + 0.3 || p.y < top) continue;
        const far = clamp((d - 0.9) / 1.7, 0, 1); if (far <= 0) continue; const up = w.A * (0.55 + 0.45 * far) * (far < 1 ? far : 1) / (1 + q.body.getMass() * 0.1), e = p.x > w.x ? 1 : -1, v = q.body.getLinearVelocity(); q.body.setAwake(true); q.body.setLinearVelocity(V(v.x + e * up * 0.27, max(v.y, 0) + up)); q.body.applyAngularImpulse(-e * up * 0.02 * q.body.getInertia(), true); q.tossT = t; s.stat.tossed = (s.stat.tossed || 0) + 1;
      }
    }
  }

  /* ---------------- the rug ---------------- */
  function unroll(s, o, t) { if (o.goT) return; o.goT = t; o.u = 0; o.v = 0.6; s.events.push({ e: 'unroll5', x: o.x, y: o.y, id: o.id }); }
  const along = (p, u) => { for (let i = 0; i + 1 < p.length; i++) { const dx = p[i + 1][0] - p[i][0], dy = p[i + 1][1] - p[i][1], l = hypot(dx, dy); if (u <= l || i === p.length - 2) { const k = min(1, u / l); return { x: p[i][0] + dx * k, y: p[i][1] + dy * k, i, dx: dx / l, dy: dy / l }; } u -= l; } return null; }, length = p => { let l = 0; for (let i = 0; i + 1 < p.length; i++) l += hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); return l; };
  const THICK = 0.13;
  /* what has been laid so far, as something to stand on */
  function lay(s, o, p, u, mat, thick, up) {
    if (o.laid) { while (o.laid.getFixtureList()) o.laid.destroyFixture(o.laid.getFixtureList()); } else { o.laid = s.world.createBody(); o.laid.setUserData({ type: 'ground', mat, laid: o.id }); }
    const q = along(p, u), P = [...p.slice(0, q.i + 1), [q.x, q.y]]; if (hypot(P[P.length - 1][0] - P[P.length - 2][0], P[P.length - 1][1] - P[P.length - 2][1]) < 0.06) P.pop(); if (P.length < 2) return; o.path5 = P;
    if (mat === 'shagw5') o.laid.createFixture(new pl.Chain(P.map(([x, y], i) => V(x, y + (i ? thick : 0.015))), false), { friction: 0.8, restitution: 0.04 });
    else for (let i = 0; i + 1 < P.length; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], l = hypot(bx - ax, by - ay); o.laid.createFixture(new pl.Box(l / 2 + (i + 2 === P.length ? 0 : 0.02), thick, V((ax + bx) / 2, (ay + by) / 2 + (up || 0)), Math.atan2(by - ay, bx - ax)), { friction: 0.45, restitution: 0.1 }).puffy5 = 1; }
  }
  /* whoever is underneath it now is swept under the rug: nothing gets at him any more */
  function hide(s, o) { const P = o.path5; if (P) for (const b of s.bots) { if (b.under5 || b.out || b.dead) continue; const p = b.body.getPosition(); for (let i = 0; i + 1 < P.length; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1]; if (p.x < min(x0, x1) || p.x > max(x0, x1)) continue; const d = y0 + (y1 - y0) * (p.x - x0) / (x1 - x0 || 1) - p.y; if (d > 0 && d < 1.4) { b.under5 = 1; s.events.push({ e: 'under5', x: p.x, y: p.y, id: b.id }); } break; } } }
  const harm0 = Sim.prototype.hurt; Sim.prototype.hurt = function (o, ...a) { if (o && o.under5) return; return harm0.call(this, o, ...a); };
  function rugs(s, t) {
    for (const o of s.rugs5) {
      if (o.dead || !o.goT || o.done5) continue; const R = o.spec.rug, L = o.L5 || (o.L5 = length(R.p)), q = along(R.p, o.u), a = -13 * 0.62 * q.dy + 1.1 - 0.12 * o.v * o.v * 0.35; o.v = clamp(o.v + a * STEP, 1.6, 8.5); o.u = min(L, o.u + o.v * STEP);
      const r = R.r0 + (R.r1 - R.r0) * o.u / L, z = along(R.p, o.u), up = z.dx < 0 ? -1 : 1, nx = -z.dy * up, ny = z.dx * up, tx = z.x + nx * (r + THICK * 0.5), ty = z.y + ny * (r + THICK * 0.5), p = o.body.getPosition(); if (abs(r - o.r) > 0.03) { o.body.destroyFixture(o.body.getFixtureList()); o.body.createFixture(new pl.Circle(r), { density: 1, friction: 0.9, restitution: 0 }); o.r = r; o.w = o.h = r * 2; }
      o.body.setLinearVelocity(V((tx - p.x) / STEP, (ty - p.y) / STEP)); o.body.setAngularVelocity(-o.v / max(r, 0.2) * (z.dx < 0 ? -1 : 1)); if (o.u - (o.laidU || 0) > 0.3 || o.u >= L) { o.laidU = o.u; lay(s, o, R.p, o.u, 'shagw5', THICK); if (s.n % 4 === 0) awake(s); hide(s, o); }
      for (const b of s.bots) if (!b.out && !b.dead && b.cap > 900) { const g = s.reach(b, tx, ty); if (g.d < r + 0.12) { s.blame(b, 'crushed', 50); s.hurt(b, 30, true, 'crushed'); s.stat.rugged = (s.stat.rugged || 0) + 1; } }
      if (o.u >= L) { o.done5 = t; o.body.setLinearVelocity(V(0, 0)); o.body.setAngularVelocity(0); s.events.push({ e: 'unrolled5', x: tx, y: ty, id: o.id }); const [ax, ay] = R.p[0]; for (let i = 0; i + 1 < R.p.length; i++) { const [x0, y0] = R.p[i], [x1, y1] = R.p[i + 1], w = hypot(x1 - x0, y1 - y0), an = Math.atan2(y1 - y0, x1 - x0); s.shags5.push({ x: (x0 + x1) / 2, y: (y0 + y1) / 2 + THICK, a: x1 < x0 ? an + PI : an, w, spec: {} }); } }
    }
  }

  /* ---------------- lamps to ride in ---------------- */
  function lifts(s, t) { for (const o of s.lifts5) { const L = o.spec.lift5, k = 2 * PI / L.T, half = o.k === 'fizz5' ? 1.05 : o.h / 2; if (!o.liftT && !o.spec.by && s.shots) o.liftT = t; if (!o.liftT) { o.body.setLinearVelocity(V(0, 0)); continue; }
    if (o.k === 'gondola5') { const u = t - o.liftT + STEP, q = L.ph * 2 * PI + k * (u < 0.8 ? u * u / 1.6 : u - 0.4), f = 0.5 - 0.5 * cos(q), p = o.body.getPosition(), g = clamp((f - 0.87) / 0.09, 0, 1), a = -L.tip * g * g * (3 - 2 * g); o.body.setLinearVelocity(V((L.x0 + (L.x1 - L.x0) * f - p.x) / STEP, (L.y0 + (L.y1 - L.y0) * f - p.y) / STEP)); o.body.setAngularVelocity((a - o.body.getAngle()) / STEP); if (g > 0.5 && !o.tipped) { o.tipped = 1; s.events.push({ e: 'tip5', x: p.x, y: p.y, id: o.id }); } else if (g === 0) o.tipped = 0; continue; } const u = t - o.liftT + STEP, q = L.ph * 2 * PI + k * (u < 0.8 ? u * u / 1.6 : u - 0.4), y = L.y0 + (L.y1 - L.y0) * (0.5 - 0.5 * cos(q)) - half, p = o.body.getPosition(); o.body.setLinearVelocity(V(0, (y - p.y) / STEP)); } if (s.n % 24 === 0 && s.shots) for (const o of s.lifts5) touching(o, u => { if ((u.type === 'item' || u.type === 'bot') && !u.fixed && !u.still) u.body.setAwake(true); }); }

  /* ---------------- champagne ---------------- */
  function pops(s, t) {
    for (const o of s.fizzes5) { if (o.popT !== -1) { if (o.k === 'magnum5') o.was5 = o.body.getAngle(); continue; } o.popT = t; const a = (o.popA === undefined ? o.body.getAngle() : o.popA) + PI / 2, c0 = o.body.getPosition(), p = V(c0.x + cos(a) * 1.25, c0.y + sin(a) * 1.25), P = o.spec.power, q = s.addItem({ k: 'cork5', x: p.x, y: p.y, w: 0.48, h: 0.48, a: a - PI / 2, seed: 1 }); q.body.setBullet(true); q.body.setAwake(true); q.body.setLinearVelocity(V(cos(a) * P, sin(a) * P)); q.px = q.x; q.py = q.y; q.corkT = t; q.body.setGravityScale(0.45); s.corks5.push(q); s.stat.popped = (s.stat.popped || 0) + 1; if (o.spec.boat5 !== undefined) { const B = s.items[o.spec.boat5]; if (B) { B.goT = t; B.way5 = cos(a) < 0 ? 1 : -1; s.events.push({ e: 'vroom5', x: B.x, y: B.y, id: B.id }); } } else if (o.k === 'magnum5') o.body.applyLinearImpulse(V(-cos(a) * P * 0.05, -sin(a) * P * 0.05), o.body.getPosition(), true); s.events.push({ e: 'pop5', x: p.x, y: p.y, a, id: o.id }); }
    for (const q of s.corks5) if (q.corkT && (t - q.corkT > 1.6 || q.bonked)) { q.corkT = 0; q.body.setGravityScale(1); }
  }

  /* ---------------- the motorboat ---------------- */
  /* she gets going in half a second, and she stops at once. Whatever is lying in her does not */
  function motors(s, t) {
    for (const o of s.dinghies5) {
      const p = o.body.getPosition(); let v = 0; if (o.goT) { const to = o.spec.run[o.way5 > 0 ? 1 : 0], u = t - o.goT; if ((to - p.x) * o.way5 < 0.03 || u > 5) { o.goT = 0; s.events.push({ e: 'moor5', x: p.x + o.way5 * o.w / 2, y: p.y, id: o.id }); } else v = o.way5 * min(1, (u + 0.05) / 0.5) * o.spec.v; if (v) awake(s); }
      o.body.setLinearVelocity(V(v, 0));
    }
  }

  /* ---------------- light ---------------- */
  function beams(s, t) {
    s.beams5.length = 0; for (const o of s.glows5) { if (o.dead) continue; for (const G of o.spec.glow5) {
      const p = o.body.getWorldPoint(V(G.dx, G.dy)), a = o.body.getAngle() + G.a, dx = cos(a), dy = sin(a); let k = 1, who = null; s.world.rayCast(V(p.x, p.y), V(p.x + dx * G.far, p.y + dy * G.far), (f, q, n, fr) => { const u = f.getBody().getUserData(); if (u === o || f.isSensor() || u.mat === 'glass' || u.k === 'beads5' || u.k === 'pane5') return -1; k = fr; who = u; return fr; });
      const B = { x: p.x, y: p.y, x1: p.x + dx * G.far * k, y1: p.y + dy * G.far * k, on: null }; s.beams5.push(B); if (who && who.k === 'disco5') { who.litT = t; B.disco = 1; }
      for (const E of s.eyes5) { const l = G.far * k, ex = E.x - p.x, ey = E.y - p.y, u = ex * dx + ey * dy, d = abs(ex * dy - ey * dx); if (u > 0 && u < l + 0.45 && d < 0.46) { E.seen = t; B.on = E.id; B.x1 = p.x + dx * u; B.y1 = p.y + dy * u; } }
    } }
    /* light on the ball is light on every eye it can see from where it is */
    for (const D of s.discos5) { if (D.dead || D.litT !== t) continue; const p = D.body.getPosition(); s.stat.disco = 1; for (const E of s.eyes5) { let k = 1; const l = hypot(E.x - p.x, E.y - p.y); s.world.rayCast(V(p.x, p.y), V(E.x, E.y), (f, q, n, fr) => { const u = f.getBody().getUserData(); if (u === D || f.isSensor() || u.mat === 'glass' || u.k === 'beads5' || u.k === 'pane5') return -1; k = fr; return fr; }); if (l * (1 - k) < 0.5) E.seen = t; s.beams5.push({ x: p.x, y: p.y, x1: p.x + (E.x - p.x) * k, y1: p.y + (E.y - p.y) * k, on: E.seen === t ? E.id : null, dot: 1 }); } }
    for (const E of s.eyes5) { const lit = E.seen === t; E.lit = clamp((E.lit || 0) + (lit ? STEP : -STEP * 0.6), 0, E.spec.need); if (lit && s.shots && !E.down && E.lit >= E.spec.need) { E.down = true; E.pressT = t; s.stat.pressed = 1; s.stat.eyes = (s.stat.eyes || 0) + 1; s.events.push({ e: 'eye5', x: E.x, y: E.y, id: E.id }); opens(s, E.spec.by, t); } }
  }

  /* ---------------- the bunny who gets big ---------------- */
  const BIG = 1.0;
  const RAYS = 16;
  /* how far it is to anything that will not move, all the way round */
  function room(s, x, y) { const D = []; for (let i = 0; i < RAYS; i++) { const a = i / RAYS * 2 * PI; let k = 1; s.world.rayCast(V(x, y), V(x + cos(a) * 1.8, y + sin(a) * 1.8), (f, _q, _n, fr) => { const u = f.getBody().getUserData(); if (f.isSensor() || u.k === 'gondola5' || !(u.type === 'ground' || u.fixed || u.still)) return -1; k = fr; return fr; }); D.push(k * 1.8); } return D; }
  /* she fills whatever room there is, and no more: how big she can get here, and where the middle of her ends up */
  function fits(s, x, y, r0) {
    let r = r0, held = false; for (let k = 1; k <= 14; k++) for (let j = 0; j < 2; j++) { const D = room(s, x, y), want = r0 + (BIG - r0) * k / 14; let top = 9; for (let i = 0; i < RAYS / 2; i++) top = min(top, (D[i] + D[i + RAYS / 2]) / 2); r = max(r0, min(want, top - 0.006)); held = top - 0.006 < BIG - 0.03; let mx = 0, my = 0; for (let i = 0; i < RAYS; i++) if (D[i] < r) { const a = i / RAYS * 2 * PI, m = r - D[i]; if (abs(cos(a) * m) > abs(mx)) mx = cos(a) * m; if (abs(sin(a) * m) > abs(my)) my = sin(a) * m; } x -= mx * 0.8; y -= my * 0.8; }
    return { x, y, r, held };
  }
  X.power.puff5 = (s, b, ev, p, v) => {
    const F = fits(s, p.x, p.y, b.r), q = s.addItem({ k: 'pouf5', x: p.x, y: p.y, w: b.r * 2, h: b.r * 2, a: b.body.getAngle(), seed: 1 }); q.body.setAwake(true); q.puff = { t: s.t, r0: b.r, r1: F.r, x0: p.x, y0: p.y, x1: F.x, y1: F.y, held: F.held, v: [v.x * 0.5, v.y * 0.5] }; if (F.held) q.body.setType('kinematic'); else { q.body.setBullet(true); q.body.setLinearVelocity(V(v.x * 0.5, v.y * 0.5)); } q.px = q.x; q.py = q.y; if (b.static5) q.static5 = b.static5;
    (s.poufs5 = s.poufs5 || []).push(q); ev.pouf = q.id; s.stat.puffed = (s.stat.puffed || 0) + 1; s.soft5 = 1; s.blast(p.x, p.y, 1.55, 6.5, 4.2, { k: 'merkin', power: 'puff5' }); s.soft5 = 0; s.drop(b, true);
  };
  X.see.puff5 = (s, b, p) => ({ kind: 'ring', x: p.x, y: p.y, r: BIG, bots: s.bots.filter(o => !o.out && s.reach(o, p.x, p.y).d < 1.1).map(o => o.id) });
  function puffs(s, t) {
    for (const o of s.poufs5) {
      if (o.dead) continue; const P = o.puff; if (P && s.n % 2 === 0) {
        const q = min(1, (t - P.t) / 0.17), k = 1 - (1 - q) * (1 - q), r = P.r0 + (P.r1 - P.r0) * k, p = o.body.getPosition();
        if (r > o.r + 0.004) { o.body.destroyFixture(o.body.getFixtureList()); o.body.createFixture(new pl.Circle(r), { density: MAT.shagw5.density, friction: MAT.shagw5.friction, restitution: 0.1 }).puffy5 = 2; const dr = r - o.r; o.r = r; o.w = o.h = r * 2; o.area = PI * r * r; const B = !P.held && s.lifts5.find(l => { const c = l.body.getPosition(); return l.k === 'gondola5' && abs(c.x - p.x) < l.w / 2 && p.y > c.y - 0.4 && p.y < c.y + 1.3; }); if (P.held) o.body.setTransform(V(P.x0 + (P.x1 - P.x0) * k, P.y0 + (P.y1 - P.y0) * k), o.body.getAngle()); else if (B) { const c = B.body.getPosition(); o.body.setTransform(V(p.x + (c.x - p.x) * 0.4, max(p.y, c.y + 1.2 * r - 0.24)), o.body.getAngle()); o.body.setLinearVelocity(B.body.getLinearVelocity()); }          /* in a basket she grows until she is sitting comfortably */ else { const D = room(s, p.x, p.y); let mx = 0, my = 0; for (let i = 0; i < RAYS; i++) if (D[i] < r) { const a = i / RAYS * 2 * PI, m = min(r - D[i], dr * 1.6); if (abs(cos(a) * m) > abs(mx)) mx = cos(a) * m; if (abs(sin(a) * m) > abs(my)) my = sin(a) * m; } if (mx || my) o.body.setTransform(V(p.x - mx, p.y - my), o.body.getAngle()); } o.body.setAwake(true); awake(s); }
        if (q >= 1) { o.puff = null; o.body.setBullet(false); if (P.held) { o.wedged5 = t; o.body.setType('static'); s.stat.wedged = (s.stat.wedged || 0) + 1; s.events.push({ e: 'wedged5', x: P.x1, y: P.y1, id: o.id }); } }          // a tight fit: she is not going anywhere
      }
      if (o.wedged5 || P && P.held) continue; const at = touching(o, u => u.type === 'ground' || u.type === 'item' || u.type === 'bot'); o.body.setLinearDamping(at ? 0.5 : 0); o.body.setAngularDamping(at ? 5 : 0.4);
    }
  }

  /* ---------------- robots ---------------- */
  const SHOVE = 6.4;                                                                            // whatever he humps goes flying, and he is not particular
  function pacing(s, o, t) {
    const P = o.spec.pace; if (!P || !P.v || !s.shots || o.out || o.dead || o.dozy) return; const p = o.body.getPosition(), v = o.body.getLinearVelocity(), a = o.body.getAngle(), it = o.wants && !o.wants.dead ? o.wants : null; o.wants = null; if (abs(a) > 0.75 || !it && t - (o.boffT || -9) < 0.45) return;
    if (!touching(o, u => u.type === 'ground' || u.fixed || u.still || u.type === 'item' && u.y < p.y - 0.2)) return; if (o.dir === undefined) o.dir = P.dir; if (p.x < P.x0 && o.dir < 0 || p.x > P.x1 && o.dir > 0) o.dir = -o.dir;
    const side = it || touching(o, (u, c) => u !== o && !u.out && (u.type === 'bot' || u.type === 'item' && u.y > p.y - 0.35) && (u.x - p.x) * o.dir > 0.3); if (side && t - (o.humpT || -9) > 0.55) { o.humpT = t; if (side.type === 'item' && !side.fixed && !side.still && !side.pin) { const w = side.body.getLinearVelocity(), k = SHOVE / (1 + side.body.getMass() * 0.12); side.body.setAwake(true); side.body.setLinearVelocity(V(o.dir > 0 ? max(w.x, k) : min(w.x, -k), max(w.y, 0.25))); s.stat.shoved = (s.stat.shoved || 0) + 1; } o.dir = -o.dir; s.stat.humped = (s.stat.humped || 0) + 1; s.events.push({ e: 'hump5', x: p.x - o.dir * o.w / 2, y: p.y, id: o.id }); }
    const z = s.shags5.length && inShag(s, p.x, p.y, 0.6), w = o.dir * P.v * (z && !z.spec.tame ? 0.6 : 1); o.body.setAwake(true); o.body.setLinearVelocity(V(v.x + clamp(w - v.x, -0.11, 0.11), v.y));
  }
  function trails(s, t) {
    for (const o of s.skids5) {
      const T = o.spec.trail; if (o.dead || o.out) { if (!o.body || o.dead) continue; if (o.driven) { o.driven = 0; o.body.setGravityScale(1); } continue; } const p = o.body.getPosition(), L = o.L5 || (o.L5 = length(T.p));
      if (!s.shots) { o.body.setLinearVelocity(V(0, 0)); continue; } o.goT = o.goT || t; if (t - o.goT > T.wait && !(s.held)) o.u = min(L, (o.u || 0) + T.v * STEP); const z = along(T.p, o.u || 0); o.way5 = z.dx < 0 ? -1 : 1; const ty = z.y + 0.08 + BOT.skid.h / 2 + (o.u >= L ? 0 : 0);
      const vx = (z.x - p.x) / STEP, vy = (ty - p.y) / STEP, q = hypot(vx, vy), k = q > 9 ? 9 / q : 1; o.body.setLinearVelocity(V(vx * k, vy * k)); o.body.setAngularVelocity((clamp(-z.dx * 0.16, -0.16, 0.16) * (o.u >= L ? 0 : 1) - o.body.getAngle()) * 8);
      const u = max(0, (o.u || 0) - T.tail * 0.2); if (u - (o.laidU || 0) > 0.18 || u >= L - 0.11 && !o.done5) { if (u >= L - 0.11) o.done5 = t; o.laidU = u; lay(s, o, T.p, u, 'quilt5', 0.08, 0); s.stat.ribbon = max(s.stat.ribbon || 0, u); }
    }
  }
  /* a second and a half after every throw has landed he lets it drop, and everything on the floor hops. Waterbeds do not like it at all */
  function pounding(s, o, t) {
    if (o.out || o.dead || s.held) return; const p = o.body.getPosition(); if (abs(o.body.getAngle()) > 0.5) return; const b = s.last; o.pounds = o.pounds || 0; if (!o.ramT && s.shots > o.pounds && b && (b.dead || b.touchT >= 0 && t - b.touchT > 0.9)) { o.ramT = t; o.pounds = s.shots; s.events.push({ e: 'ramup5', id: o.id, x: p.x, y: p.y }); }
    if (!o.ramT || t - o.ramT < 0.85) return; o.ramT = 0; o.ramD = t; const foot = p.y - o.h / 2; s.events.push({ e: 'pound5', x: p.x, y: foot, id: o.id }); s.stat.pounded = (s.stat.pounded || 0) + 1;
    for (const l of [s.items, s.bots]) for (const q of l) { if (q === o || q.fixed || q.still || q.dead || q.pin || q.home) continue; const c = q.body.getPosition(), d = abs(c.x - p.x); if (d > 7.5 || c.y - (q.r || q.h / 2) > foot + 0.35 || c.y < foot - 0.2) continue; const v = q.body.getLinearVelocity(), k = 3.6 * (1 - d / 9.5); q.body.setAwake(true); q.body.setLinearVelocity(V(v.x + (c.x < p.x ? -1 : 1) * k * 0.12, max(v.y, k))); }
    for (const q of s.beds5) if (o.x > q.x - q.w / 2 - 1.8 && o.x < q.x + q.w / 2 + 1.8) slosh(s, q, clamp(o.x, q.x - q.w / 2, q.x + q.w / 2), 20, t, o);
  }

  /* ---------------- hooks ---------------- */
  const set0 = X.set, air0 = X.air, busy0 = X.busy, knock0 = X.knock, hurt0 = X.hurt, riders0 = X.riders;
  X.set = s => {
    const own = set0(s), it = s.items, k = (...n) => it.filter(o => n.includes(o.k)), st = n => it.filter(o => o.style === n);
    s.quilts5 = k('quilt5'); s.shags5 = st('shag5').map(o => ({ x: o.x + sin(o.a) * o.h / 2, y: o.y - cos(o.a) * o.h / 2, a: o.a, w: o.w, spec: o.spec })); s.knobs5 = k('knob5'); s.beds5 = k('waterbed5'); s.swells5 = []; s.rugs5 = k('rugroll5'); s.lifts5 = it.filter(o => o.spec.lift5); for (const o of s.lifts5) o.body.setType('kinematic'); s.eyes5 = st('eye5'); s.glows5 = it.filter(o => o.spec.glow5); s.beams5 = []; s.fizzes5 = k('fizz5', 'magnum5'); s.dinghies5 = k('dinghy5'); s.fuzzes5 = k('fuzz5'); for (const o of s.fuzzes5) { o.body.getFixtureList().setDensity(thick(o.r)); o.body.resetMassData(); } s.corks5 = []; s.veils5 = k('beads5'); for (const o of s.veils5) for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: 0, categoryBits: 1, maskBits: EARS }); s.discos5 = k('disco5'); s.sails5 = it.filter(o => o.spec.sail5); s.chains5 = it.filter(o => o.spec.chain5).map(o => { const lp = V(0, o.h / 2 - 0.02), e = o.body.getWorldPoint(lp), a = [o.x, o.spec.chain5]; s.world.createJoint(new pl.RopeJoint({ maxLength: a[1] - e.y + 0.004, localAnchorA: V(a[0], a[1]), localAnchorB: lp, collideConnected: true }, s.floor, o.body)); return { a, o, lp }; });
    for (const n of ['shag5', 'eye5', 'lavalamp5', 'skilift5', 'spinner5']) for (const o of st(n)) o.body.setActive(false); s.humpers5 = s.bots.filter(b => b.k === 'humper'); s.skids5 = s.bots.filter(b => b.k === 'skid' && b.spec.trail); s.piles5 = s.bots.filter(b => b.k === 'pile'); for (const o of s.skids5) { o.driven = 1; o.body.setGravityScale(0); }
    for (const o of s.humpers5) { o.roam = null; if (o.spec.pace && o.spec.pace.v) o.driven = 1; } for (const o of it) if (o.spec.damp5) o.body.setLinearDamping(o.spec.damp5); const mine = !!(s.quilts5.length || s.shags5.length || s.knobs5.length || s.beds5.length || s.rugs5.length || s.fizzes5.length || s.fuzzes5.length || k('beads5', 'pane5', 'gondola5').length || s.lifts5.length || s.glows5.length || s.humpers5.length || s.chains5.length || s.bots.some(b => b.k === 'bouncer') || s.skids5.length || s.piles5.length || s.level.q.includes('merkin'));
    if (mine) s.world.on('pre-solve', c => {
      const A = c.getFixtureA(), B = c.getFixtureB(), F = A.puffy5 ? A : B.puffy5 ? B : null;
      const VEIL = { beads5: 1, pane5: 1 }, ka = A.getBody().getUserData().k, kb = B.getBody().getUserData().k, N = VEIL[ka] ? B : VEIL[kb] ? A : null; if (N) { const o = N.getBody().getUserData(); c.setRestitution(0); if (o.type === 'bunny' && o.beadT === undefined) { o.beadT = s.t; s.tangled5.push(o); } return; }
      if (ka === 'dinghy5' || kb === 'dinghy5') { const G = (ka === 'dinghy5' ? A : B).getBody(), o = (ka === 'dinghy5' ? B : A).getBody().getUserData(); if (o.type !== 'ground' && o.body.getPosition().y < G.getPosition().y + 0.4) c.setEnabled(false); return; }          // whoever is in the drink goes underneath her
      if (ka === 'gondola5' || kb === 'gondola5') {          // upholstered: nothing bounces out of it again. And on the way down it goes past whoever is waiting at the bottom, and picks them up on the way back
        c.setRestitution(0); const G = (ka === 'gondola5' ? A : B).getBody(), g = G.getUserData(), o = (ka === 'gondola5' ? B : A).getBody().getUserData(), w = g.wait5 || (g.wait5 = new Set()); if (G.getLinearVelocity().y > 0.02 || o.type === 'ground') { w.clear(); return; }
        const q = G.getLocalPoint(o.body.getPosition()); if (w.has(o.id) || G.getLinearVelocity().y < -0.02 && q.y < g.h * (abs(q.x) * 2 / g.w - 0.5)) { w.add(o.id); c.setEnabled(false); } return;
      }
      if (!F) { if (!s.shags5.length) return; const a = A.getBody().getUserData(), b = B.getBody().getUserData(), o = a.type === 'bunny' || a.r && !a.fixed && !a.still ? a : b.type === 'bunny' || b.r && !b.fixed && !b.still ? b : null, g = o === a ? b : a; if (!o || !(g.type === 'ground' || g.fixed)) return; const p = o.body.getPosition(); if (inShag(s, p.x, p.y, o.r)) { c.setRestitution(0); if (o.type === 'bunny') c.setFriction(0.12); } return; } const o = (F === A ? B : A).getBody().getUserData(), q = F.getBody().getUserData(); if (F.puffy5 === 2 && o.type !== 'bunny') return;
      if (o.type === 'bunny') { c.setRestitution(F.puffy5 === 2 ? max(1.05, (BOING[o.k] || BOING1) - 0.08) : BOING[o.k] || BOING1); c.setFriction(0); if (o.boingT !== s.t) { o.boingT = s.t; s.boings5.push([o, q]); } } else { c.setRestitution(o.k === 'pouf5' ? 0.9 : o.r ? 0.82 : 0.4); }
    });
    s.boings5 = []; s.tangled5 = []; s.lodge5 = mine; return own || mine;
  };
  X.air = (s, t, all) => {
    air0(s, t, all); if (!s.lodge5 || s.held) return;
    if (s.veils5.length) for (const b of s.bunnies) if (!b.ears5) { b.ears5 = 1; for (let f = b.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: f.getFilterGroupIndex(), categoryBits: f.getFilterCategoryBits() | EARS, maskBits: f.getFilterMaskBits() }); }
    if (s.tangled5.length) { for (const o of s.tangled5) if (!o.dead) { const v = o.body.getLinearVelocity(), p = o.body.getPosition(); o.body.setLinearVelocity(V(0, min(v.y, 0) * 0.3)); s.events.push({ e: 'beads5', x: p.x, y: p.y }); } s.tangled5.length = 0; }          // her ears get caught in it
    if (s.boings5.length) { for (const [o, q] of s.boings5) { if (o.dead) continue; const v = o.body.getLinearVelocity(), sp = hypot(v.x, v.y); if (sp > TOP) o.body.setLinearVelocity(V(v.x * TOP / sp, v.y * TOP / sp)); if (s.t - (o.boungT || -9) > 0.12 && sp > 2) { o.boungT = t; o.banks = (o.banks || 0) + 1; s.stat.banks = max(s.stat.banks || 0, o.banks); const p = o.body.getPosition(); s.events.push({ e: 'boing5', x: p.x, y: p.y, id: q.id || 0, n: o.banks, k: q.k || q.mat }); } } s.boings5.length = 0; }
    if (s.shags5.length) { for (const o of s.bunnies) if (!o.sling && !o.dead && !o.inside) rub(s, o, t); for (const o of s.items) if (o.r && !o.fixed && !o.still && !o.dead && o.body.isAwake()) rub(s, o, t); }
    for (const l of [s.bunnies, s.items]) for (const o of l) if (o.static5 && !o.dead) spark(s, o, t); if (s.fuzzes5.length) grows(s, t);
    if (s.beds5.length) { for (const o of s.beds5) if (o.hits5) { for (const [x, J, by] of o.hits5) slosh(s, o, x, J, t, by); o.hits5 = null; } if (s.swells5.length) swells(s, t); }
    for (const o of s.sails5) { const a = o.body.getAngle(), w = o.body.getAngularVelocity(); if (o.body.isAwake() || s.shots) o.body.applyTorque(-o.spec.sail5 * (a - (o.spec.lean || 0)) - o.spec.sail5 * 0.34 * w, false); } if (s.rugs5.length) rugs(s, t); if (s.lifts5.length) lifts(s, t); if (s.dinghies5.length) motors(s, t); if (s.glows5.length) beams(s, t); if (s.fizzes5.length) pops(s, t); if (s.poufs5) puffs(s, t); for (const b of s.bunnies) if (b.k === 'merkin' && !b.used && b.restT > 0.24 && (b.waits = (b.waits || 0) + STEP) < 1.2) b.restT = 0.24;          // she sits there for a moment and waits to be asked
    for (const o of s.humpers5) pacing(s, o, t); if (s.skids5.length) trails(s, t); for (const o of s.piles5) pounding(s, o, t);
  };
  const crackling = s => s.knobs5.some(o => !o.down) && s.bunnies.some(b => { if (!b.static5 || b.dead) return false; const v = b.body.getLinearVelocity(); return hypot(v.x, v.y) > 0.12; });          // she is still rolling, and still charged, and there is still a doorknob
  /* a ball that is charged, and a lamp that may yet take it somewhere: the charge lasts nine seconds, and so does the wait */
  const charged5 = s => s.lifts5.length > 0 && s.items.some(o => o.static5 && !o.dead);
  /* something is on its way up in a basket or on a stair, or waiting for one. It gets one trip, and a bit */
  const riding = s => s.lifts5.some(o => { const stair = o.k === 'lavablob5' && o.spec.slant; if (o.k !== 'gondola5' && !stair || !o.liftT) return false; const L = o.spec.lift5, c = o.body.getPosition(), on = !stair && touching(o, u => u.type === 'item' && !u.still && !u.fixed) || s.items.some(u => { if (!u.r || u.fixed || u.still || u.dead || u.pin) return false; const q = u.body.getPosition(); return stair ? abs(q.x - c.x) < o.w / 2 + 0.62 && q.y > L.y0 && q.y < L.y1 + 1.2 : abs(q.x - L.x0) < o.w / 2 && abs(q.y - L.y0) < 1.1; }); if (!on) { o.on5 = 0; return false; } o.on5 = o.on5 || s.t; return s.t - o.on5 < L.T * 1.7; });
  /* there is a ball lying about on his beat, and he will get round to it */
  const courting = s => s.humpers5.some(o => { const P = o.spec.pace; if (!P || !P.v || o.out || o.dead || !s.shots) return false; const p = o.body.getPosition(), on = s.items.some(u => { if (!u.r || u.fixed || u.still || u.dead || u.pin) return false; const q = u.body.getPosition(); return abs(q.y - p.y) < 0.8 && q.x > P.x0 - 0.8 && q.x < P.x1 + 0.8; }); if (!on) { o.eye5 = 0; return false; } o.eye5 = o.eye5 || s.t; return s.t - o.eye5 < 2.2 * (P.x1 - P.x0) / P.v; });
  X.busy = s => busy0(s) || !!s.lodge5 && (s.swells5.length > 0 || riding(s) || courting(s) || crackling(s) || charged5(s) || s.rugs5.some(o => o.goT && !o.done5) || s.dinghies5.some(o => o.goT) || s.skids5.some(o => !o.out && !o.dead && s.shots && o.u < (o.L5 || 0)) || s.piles5.some(o => !o.out && !o.dead && (o.ramT || s.shots > (o.pounds || 0))) || !!(s.poufs5 && s.poufs5.some(o => o.puff)));
  /* is his head against the ceiling? He cannot reach his own button, but a ceiling can */
  const overhead = (s, o) => { const p = o.body.getPosition(); let k = 0; for (const e of [-0.45, 0, 0.45]) s.world.rayCast(V(p.x + e, p.y), V(p.x + e, p.y + o.h / 2 + 0.16), (f, _q, _n, fr) => { const u = f.getBody().getUserData(); if (u === o || f.isSensor() || !(u.type === 'ground' || u.fixed || u.still) || u.k === 'beads5') return -1; k = 1; return 0; }); return k; };
  X.knock = (s, o, by, J) => {
    if (o.k === 'quilt5' || o.k === 'beads5' || o.k === 'pane5' || o.k === 'spot5') return true; if (s.lodge5 && s.beds5.length && J > 4 && s.shots && by && o.type === 'item' && o.k !== 'waterbed5') { const B = touching(o, u => u.k === 'waterbed5'); if (B && by !== B) (B.hits5 = B.hits5 || []).push([o.body.getPosition().x, J * 0.85, by]); }          // whatever is lying on it passes the knock on
    if (o.k === 'knob5') { if (by && by.type === 'bunny' && !by.static5 && J > 1.2 && s.t - (o.clangT || -9) > 0.35) { o.clangT = s.t; s.stat.knocked = (s.stat.knocked || 0) + 1; s.events.push({ e: 'clunk5', id: o.id, x: o.x, y: o.y }); } return true; }
    if (o.k === 'rail5' || o.k === 'lavablob5' || o.k === 'gondola5' || o.k === 'dinghy5') return true;
    if (o.k === 'fizz5' || o.k === 'magnum5') { if (!o.popT && s.shots && by && by.k !== 'pouf5' && (by.type === 'bunny' || by.type === 'item') && (by.k === 'cork5' ? !by.spent && J > 0.3 : J > 1.6)) { o.popT = -1; if (o.k === 'magnum5') o.popA = o.was5; }          /* it goes off the way it was pointing before anybody bumped into it */ if (by && by.k === 'cork5') by.bonked = 1; return true; }
    if (o.k === 'cork5') { o.bonked = 1; return true; } if (by && by.k === 'cork5' && by.corkT && !by.spent) { by.spent = 1; by.bonked = 1; if (o.type === 'bot' && !o.out && !o.dead) { s.blame(o, 'corked', 9); s.stat.corked = (s.stat.corked || 0) + 1; if (o.k === 'humper') return true; s.breaking.push(o, 9, null); return true; } if (o.type === 'item') { o.body.setAwake(true); o.body.applyLinearImpulse(V(by.body.getLinearVelocity().x * 0.12, 0), o.body.getPosition(), true); } }
    if (o.k === 'rugroll5') { if (!o.goT && !o.spec.by && s.shots && by && (by.type === 'bunny' && J > 2 || by.type === 'item' && J > 0.7)) o.goT = -1; return true; }
    if (o.k === 'waterbed5') { if (s.shots && J > 1.6 && by && by.body.getPosition().y - (by.r || by.h / 2) * 0.8 > o.y + o.h / 2 - 0.25) (o.hits5 = o.hits5 || []).push([by.body.getPosition().x, J, by]); return true; }
    if (by && by.k === 'waterbed5') return true;                                                                    // it gives
    if (o.k === 'pouf5') return true; if (o.k === 'skid' && o.driven && (!by || by.type === 'ground' || by.fixed || by.still)) return true;          // he goes where he is going
    if (o.k === 'skid' && o.driven && by && by.type !== 'bunny' && (by.body.getPosition().x - o.body.getPosition().x) * (o.way5 || 1) > 0.3 && abs(by.body.getLinearVelocity().x) < 3) return true; if (by && by.k === 'skid' && by.driven && o.type === 'bot' && J < 6) return true;          // and he pushes whatever is in front of him along with him. It does not hurt him, and it does not hurt them either. 9.7: where they are now, and not by.x and o.x: in the scripts those are where the two of them began (tools/after.js)
    if (o.k === 'humper' && by) {
      if (by.type === 'ground' || by.fixed || by.still) { if (J > 1.1 && !o.pressed && by.k !== 'quilt5' && overhead(s, o)) { const q = o.body.getPosition(); o.pressed = s.t; s.stat.topped = (s.stat.topped || 0) + 1; s.events.push({ e: 'press5', x: q.x, y: q.y + o.h / 2, id: o.id }); s.blame(o, 'crushed', 9); s.breaking.push(o, 99, null); return true; } if (J < 5) return true; return false; } if (by.static5) return true; const p = o.body.getPosition(), c = by.body.getPosition(), a = o.body.getAngle(), dx = c.x - p.x, dy = c.y - p.y, lx = dx * cos(a) + dy * sin(a), ly = dy * cos(a) - dx * sin(a), r = by.r || min(by.w || 1, by.h || 1) / 2;
      if (ly > o.h / 2 + r * 0.4 && abs(lx) < 0.56 + r * 0.8) { if (J > 1.1 && !o.pressed) { o.pressed = s.t; s.stat.topped = (s.stat.topped || 0) + 1; s.events.push({ e: 'press5', x: p.x, y: p.y + o.h / 2, id: o.id }); s.blame(o, by.type === 'bunny' ? 'direct' : 'crushed', 9); s.breaking.push(o, 99, null); } return true; }
      if (by.type === 'item' && by.r && !by.pin && o.driven && o.dir && dx * o.dir > 0.3 && abs(dy) < 0.75 && s.t - (o.humpT || -9) > 0.55) { o.wants = by; return true; }          // a ball, right in front of him
      if (J > 1 && s.t - (o.boffT || -9) > 0.2) { o.boffT = s.t; s.events.push({ e: 'boff5', x: (p.x + c.x) / 2, y: c.y, id: o.id }); } return true;
    }
    /* the Bouncer: the button takes some pushing. A brass ball will do it, or a colleague, or Chode coming down with all he has got */
    if ((o.k === 'bouncer' || o.k === 'pile') && by) {
      if (by.type === 'ground' || by.fixed || by.still) return J < 60; const p = o.body.getPosition(), c = by.body.getPosition(), a = o.body.getAngle(), dx = c.x - p.x, dy = c.y - p.y, lx = dx * cos(a) + dy * sin(a), ly = dy * cos(a) - dx * sin(a), r = by.r || min(by.w || 1, by.h || 1) / 2;
      if (o.k === 'pile' ? ly > o.h * 0.26 && abs(lx) < 1.3 : ly > o.h / 2 + r * 0.35 && abs(lx) < 1.35 + r * 0.4) { if (J > (by.type === 'bot' ? 5 : by.type === 'item' ? 17 : by.k === 'clod' ? 10 : 999) && s.t - (o.pressed || -9) > 0.6) { o.pressed = s.t; s.stat.topped = (s.stat.topped || 0) + 1; s.events.push({ e: 'press5', x: p.x, y: p.y + o.h / 2, id: o.id }); s.blame(o, by.type === 'bunny' ? 'direct' : 'crushed', 14); s.breaking.push(o, o.max / 3 + 0.5, null); }          // three of those and he is done, however tough he is
        else if (J > 2 && s.t - (o.boffT || -9) > 0.3) { o.boffT = s.t; s.events.push({ e: 'clunk5', x: c.x, y: p.y + o.h / 2, id: o.id }); } return true; }
      if (J > 1 && s.t - (o.boffT || -9) > 0.2) { o.boffT = s.t; s.events.push({ e: 'boff5', x: (p.x + c.x) / 2, y: c.y, id: o.id }); } return true;
    }
    return knock0(s, o, by, J);
  };
  X.hurt = (s, o, d) => o.k === 'quilt5' || o.k === 'beads5' || o.k === 'pane5' || o.k === 'spot5' || o.k === 'knob5' || o.k === 'rail5' || o.k === 'waterbed5' || o.k === 'lavablob5' || o.k === 'pouf5' || o.k === 'cork5' || o.k === 'gondola5' || o.k === 'dinghy5' || o.k === 'fuzz5' ? true : o.k === 'fizz5' || o.k === 'magnum5' ? (!o.popT && d > 0.5 && s.shots && !s.soft5 && (o.popT = -1), true)          /* Merkin is the only one who can get up against it without setting it off */ : o.k === 'rugroll5' ? (!o.goT && !o.spec.by && d > 1 && s.shots && (o.goT = -1), true) : hurt0(s, o, d);
  { const rugs0 = rugs; rugs = (s, t) => { for (const o of s.rugs5) { if (!o.goT && !o.spec.by && s.shots && touching(o, u => u.type === 'item' && u.lastBy && u.hitT > 0 && t - u.hitT < 0.1)) o.goT = -1; if (o.goT === -1) { o.goT = 0; unroll(s, o, t); awake(s); } } rugs0(s, t); }; }          // a knock goes right through a ball that is leaning on it
  /* what the Great Hairy Ball does in the lodge: he has been rubbing up against the shag all evening. Every doorknob opens, and the six robots nearest to him know about it */
  { const grand0 = X.grand; X.grand = (s, b) => { if (grand0) grand0(s, b); if (s.pomCamp !== Sim.LODGE.camp) return; const p = b.body.getPosition(), t = s.t, arcs = []; for (const o of s.knobs5 || []) if (!o.dead) { arcs.push([p.x, p.y, o.x, o.y]); shock(s, o.x, o.y, o, t); } const near = s.bots.filter(q => !q.out && !q.dead && q.k !== 'bouncer' && q.k !== 'pile').map(q => [hypot(q.body.getPosition().x - p.x, q.body.getPosition().y - p.y), q]).sort((u, v) => u[0] - v[0]).slice(0, 6); for (const [, q] of near) { const c = q.body.getPosition(); arcs.push([p.x, p.y, c.x, c.y]); s.hurt(q, 9, true, 'zap'); } s.jolt5 = { arcs, t }; s.events.push({ e: 'shock5', x: p.x, y: p.y, n: near.length, opened: 0 }); }; }
  X.riders = s => { const M = riders0(s); if (s.lodge5) for (const o of s.lifts5) touching(o, u => { if ((u.type === 'item' || u.type === 'bot') && !u.fixed && !u.still && !M.has(u)) M.set(u, 'hung'); }); return M; };

  /* ---------------- where a throw would go, quilting included ---------------- */
  const path0 = Sim.path; Sim.path = function (lv, x, y, vx, vy, secs, every = 0.05, kind = 'fluff') {
    const Q = lv.items && lv.items.filter(o => o.k === 'quilt5'); if (!Q || !Q.length || lv.planets || lv.globe || lv.tunnels || lv.water) return path0.call(this, lv, x, y, vx, vy, secs, every, kind);
    const pts = [], R = BUNNY[kind].r, e = BOING[kind] || BOING1, g = lv.g || Sim.GRAVITY; let next = every, last = null; for (let t = 0; t < secs; t += STEP) { vy -= g * STEP; x += vx * STEP; y += vy * STEP; if (y < R) { pts.push(x, R); break; } for (const o of Q) { const a = o.a, dx = x - o.x, dy = y - o.y, u = dx * cos(a) + dy * sin(a), n = dy * cos(a) - dx * sin(a), v = vy * cos(a) - vx * sin(a); if (abs(u) < o.w / 2 && n > 0 && n < o.h / 2 + R && v < 0 && last !== o) { const k = -v * (1 + e); vx -= sin(a) * k; vy += cos(a) * k; last = o; } else if (last === o && n > o.h / 2 + R + 0.2) last = null; } if (t >= next) { next += every; pts.push(x, y); } } return pts;
  };

  Object.assign(Sim.GOALS, {
    bank5: { ok: (s, n) => (s.stat.banks || 0) >= n, say: n => `Bounce one bunny off the quilting ${['', 'once', 'twice', 'three times', 'four times'][n]} and win` },
    shock5: { ok: (s, n) => (s.stat.shockN || 0) >= n, say: n => `Shock ${['', 'a robot', 'two robots', 'three robots'][n]} with one static charge` },
    knob5: { ok: (s, n) => (s.stat.knobs || 0) >= n, say: n => n === 1 ? 'Shock a doorknob and win' : `Shock ${['', '', 'both', 'all three'][n]} doorknobs and win` },
    dry5: { ok: s => !s.stat.puffed, say: () => 'Win without anybody getting big' },
    big5: { ok: (s, n) => (s.stat.puffed || 0) >= n, say: n => `Get big ${['', 'once', 'twice', 'three times'][n]} and win` },
    toss5: { ok: (s, n) => (s.stat.tossed || 0) >= n, say: n => `Bounce ${['', 'something', 'two things', 'three things', 'four things'][n]} off the waterbed and win` },
    rug5: { ok: (s, n) => (s.stat.rugged || 0) >= n, say: n => `Flatten ${['', 'a robot', 'two robots', 'three robots'][n]} with the rug` },
    top5: { ok: (s, n) => (s.stat.topped || 0) >= n, say: n => `Get on top of ${['', 'Humper', 'two Humpers', 'three Humpers'][n]}` },
    pop5: { ok: (s, n) => (s.stat.popped || 0) >= n, say: n => `Pop ${['', 'a cork', 'two corks', 'three corks', 'four corks'][n]} and win` },
    hair5: { ok: (s, n) => (s.stat.hair || 0) * 10 >= n, say: () => 'Grow the hairball as big as it gets and win' },
    shove5: { ok: (s, n) => (s.stat.shoved || 0) >= n, say: n => `Let Humper hump a ball ${['', 'once', 'twice', 'three times'][n]} and win` },
    eye5: { ok: (s, n) => (s.stat.eyes || 0) >= n, say: n => n === 1 ? 'Poke the electric eye and win' : 'Poke both electric eyes and win' }
  });
  return Sim;
});
