/* Dust-Up: Nice Package, the second delivery. More rules and building tools for the parcel campaign; the first lot is in parcel_rules.js, and this file sits right on top of it. No drawing in here (that is in parcel_more_art.js).
   What is new: a bath that fills up as its drains are plugged, and the toaster that hangs over it (`drain`, `toaster`); gas that comes up from whatever drops into the muck, creeps along under the ceiling and goes off at the first naked flame (`muck`, `flame`, `manhole`).
   And at the fair: a tower that hauls people up and drops them (`freefall`), a big wheel that is only held by two bits of wood (`bigone`, `chock`).
   The same rules as everywhere: nothing happens until somebody has thrown something, and there is no luck in it. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./parcel_rules.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, SWITCH, STEP, MAT, KIND, BOT, BUNNY, GOALS, Post } = Sim, { FLAT, TOUGH } = Post, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, atan2, PI, sqrt } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const touching = (o, ok) => { for (let c = o.body.getContactList(); c; c = c.next) if (c.contact.isTouching()) { const u = c.other.getUserData(); if (u && ok(u)) return u; } return null; };
  const filter = (o, group, cat, mask) => { for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: group, categoryBits: cat, maskBits: mask }); }, awake = s => { for (const l of [s.items, s.bots]) for (const q of l) if (!q.fixed && !q.still && !q.pin && !q.pipe7) q.body.setAwake(true); };
  const away = (s, o) => { if (o.dead) return; o.dead = true; const p = o.body.getPosition(); o.x = p.x; o.y = p.y; s.world.destroyBody(o.body); const i = s.items.indexOf(o); if (i >= 0) s.items.splice(i, 1); };          // out of the world without a sound
  const speed = o => { const v = o.body.getLinearVelocity(); return hypot(v.x, v.y); }, GAS = 0x0020, DEEP = 1.02, UP7 = 0.26;          // how far down in his hole a robot hides, and how far over it he stands on his spring

  Object.assign(MAT, {
    toast7: { density: 1.6, friction: 0.5, bounce: 0.1, hp: 60, hpA: 0, min: 9, keep: 0.5, score: 100 },          // chrome
    seat7:  { density: 1, friction: 0.6, bounce: 0, hp: 999, hpA: 0, min: 99, keep: 0.4, score: 0 },               // what people sit in
    foam7:  { density: 0.45, friction: 0.6, bounce: 0.3, hp: 60, hpA: 0, min: 9, keep: 0.5, score: 60 },            // a mattress nobody asks questions about
    wheel7: { density: 0.9, friction: 0.9, bounce: 0.02, hp: 999, hpA: 0, min: 99, keep: 0.2, score: 0 },            // eleven tons of fun
    gas7:   { density: 0.05, friction: 0, bounce: 0.1, hp: 60, hpA: 0, min: 9, keep: 0.5, score: 20 }           // what comes up from a sewer
  });
  Object.assign(KIND, { toast7: { mat: 'toast7', w: 1.15, h: 0.86, x: 1 }, gas7: { mat: 'gas7', r: 0.42, x: 1 }, heap7: { mat: 'dung', r: 0.44, x: 1 }, fall7: { mat: 'seat7', w: 3.2, h: 0.36, still: true, moves: true, x: 1 }, buff7: { mat: 'foam7', w: 2.3, h: 0.9, x: 1 }, beam7: { mat: 'foam7', w: 3.9, h: 0.42, x: 1 }, roll7: { mat: 'wheel7', r: 2, x: 1 }, chock7: { mat: 'foam7', w: 2.7, h: 0.9, x: 1 },
    gun7: { mat: 'seat7', w: 4.1, h: 0.86, still: true, moves: true, x: 1 }, sack7: { mat: 'foam7', w: 0.86, h: 0.92, still: true, moves: true, x: 1 }, crash7: { mat: 'glass', w: 0.2, h: 2, still: true, x: 1 }, troj7: { mat: 'parcel', w: 1.6, h: 1.6, still: true, moves: true, x: 1 }, bat7: { mat: 'seat7', w: 1.5, h: 0.2, still: true, moves: true, x: 1 } });
  Object.assign(TOUGH, { toast7: 1, gas7: 1, heap7: 1, fall7: 1, buff7: 1, beam7: 1, roll7: 1, chock7: 1, gun7: 1, sack7: 1, crash7: 1, troj7: 1, bat7: 1 }); Object.assign(FLAT, { drain7: 1, tap7: 1, muck7: 1, flame7: 1, chain7: 1, rails7: 1, coil7: 1, card7: 1, lodge7: 1, eye8: 1, poster7: 1, scan7: 1, shred7: 1, rails8: 1, hole8: 1, cup7: 1 });

  /* the car of a tower: a floor, a roof, and glass on both sides */
  X.shape.fall7 = (body, f, w, h, o) => { const H = (o.fall && o.fall.cab) || 1.5; for (const [a, c, y] of [[w / 2 - 0.01, h / 2 - 0.008, 0], [w / 2 - 0.01, 0.1, H]]) body.createFixture(new pl.Box(a, c, V(0, y)), f); for (const e of [-1, 1]) body.createFixture(new pl.Box(0.05, H / 2, V(e * (w / 2 - 0.06), H / 2)), f); return w * h; };
  X.shape.chock7 = (body, f, w, h, o) => { const e = o.way || 1, x = w / 2 - 0.01, y = h / 2 - 0.01, P = [[-x, -y], [x, -y], [x, -y + 0.16], [-x, y]].map(([u, v]) => V(u * e, v)); body.createFixture(new pl.Polygon(e > 0 ? P : P.reverse()), f); return w * h * 0.6; };
  X.shape.gun7 = (body, f, w, h) => { body.createFixture(new pl.Box(w / 2, h / 2, V(GUN.fore - w / 2, 0)), f); return w * h; };          // its middle is where it hangs
  const GUN = { fore: 3.2 };
  /* an open box: three walls, and two flaps that show the way in. up: it stands with its opening on top, otherwise it lies on its side with the opening toward the sling */
  X.shape.troj7 = (body, f, w, h, o) => { const up = o.troj && o.troj.up, a = w / 2 - 0.01, t = 0.05, bar = (x0, y0, x1, y1) => { const L = hypot(x1 - x0, y1 - y0); body.createFixture(new pl.Box(L / 2, t, up ? V((x0 + x1) / 2, (y0 + y1) / 2) : V(-(y0 + y1) / 2, (x0 + x1) / 2), atan2(y1 - y0, x1 - x0) + (up ? 0 : PI / 2)), f); }; bar(-a, -a, a, -a); for (const e of [-1, 1]) { bar(e * a, -a, e * a, a); bar(e * a, a, e * (a + 0.42), a + 0.34); } return w * h; };
  /* ---------------- building tools ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => {
    const { items, bots } = c, num = () => items.length - 1, wall = (style, x, y, w, h, more) => { items.push({ k: 'prop', x, y, w, h, a: 0, seed: c.next(), fixed: true, style, ...more }); return num(); };
    (b.mail7 = b.mail7 || []).push({
      /* a plughole in the bottom of the bath, at x, y. The tap is always running, and an open one lets it all out again. Something heavy on it, and the water comes up by step. (The level needs water: { x0, x1, y, rate }, and y is how high it stands with all of them open.) aim: worth aiming at */
      drain(x, y, step) { wall('drain7', x, y + 0.02, 1.2, 0.24, { drain: step, aim: 2 }); return b; },
      /* the last robot is having a bath, and does not mind the water */
      soaks() { bots[bots.length - 1].wet = 1; return b; },
      /* the tap itself. Only a picture: it comes out of the wall at x, y and runs down to y0. way: which way it points */
      tap(x, y, y0 = 0, way = 1) { wall('tap7', x, y, 1.4, 1, { y0, way }); return b; },
      /* a toaster, and it is plugged in. Whoever is in the water when it gets there has had his last bath. up: the cord goes up to there, and can be cut; without it the thing stands on a shelf, screwed on */
      toaster(x, y, up) { if (up) b.hang('toast7', x, y, up, { two: false }); else b.put('toast7', x, y, { fixed: true }); return b; },
      /* muck from x0 to x1, y deep. Whatever Deuce drops into it, gas comes up */
      muck(x0, x1, y) { wall('muck7', (x0 + x1) / 2, y / 2, x1 - x0, y, { aim: 2 }); return b; },
      /* only a picture: chains that hold up whatever hangs between x0 and x1 with its top at y */
      chains(x0, x1, y) { wall('chain7', (x0 + x1) / 2, y + 1.7, x1 - x0, 3.4, {}); return b; },
      /* a ball of dung, at x and on y. It picks up every load it rolls over, and grows by it. aim: worth aiming at */
      dungball(x, y, o = {}) { return b.put('heap7', x, y, { ...o, with: { aim: 2 } }); },
      /* a tower at x. The car stands at y0 and goes up to y1; what is built inside fn rides in it. by: the letter that sends it up, and the next time down again, in free fall. At the foot lies a mattress, and as long as that is there nothing happens to anybody. As soon as the car is up it can be knocked away.
         shot: 1 is the other sort: it goes up like a shot, a beam at the top stops it, and it comes down gently. Here the beam only lies on it, and the mattress is screwed on. up: 1, it is at the top already. bare: 1, no mattress at all */
      freefall(x, y0, y1, o = {}, fn) {
        const w = o.w || 3.2, shot = o.shot ? 1 : 0, cab = o.cab || 1.5; wall('rails7', x, (y1 + cab + 0.9) / 2, w + 0.7, y1 + cab + 0.9, { rails: { shot, y0, y1, w } }); b.put('buff7', x, 0, { h: y0 - 0.04, w: w - 0.9 }); items[num()][shot ? 'fixed' : 'pin'] = true; items[num()].bolted = shot; b.put('beam7', x, y1 + cab + 0.5, { w: w + 0.7 }); items[num()][shot ? 'pin' : 'fixed'] = true; items[num()].bolted = !shot;
        if (o.bare) items.splice(items.length - 2, 1); const n = bots.length, i = items.length; b.put('fall7', x, y0, { w, with: { fall: { x, y0, y1, by: o.by || 'A', shot, cab, up: o.up || 0, buff: o.bare ? -1 : i - 2, beam: i - 1 } } }); if (fn) fn(y0 + 0.36); items[i].fall.men = [n, bots.length]; return b;
      },
      /* a big wheel, off its axle, standing at x on y. It rolls as soon as nothing holds it, and it stops for nobody */
      bigone(x, y, R = 2) { return b.put('roll7', x, y, { w: R * 2, h: R * 2 }); },
      /* a chock at x on y. way: 1, it is thick at its left end and thin at its right one; -1, the other way round. Knock it away, and whatever leaned on it is off. by: a button or a bell with that letter pulls it out. w: how long it is */
      chock(x, y, way = 1, by, w = 2.7) { b.put('chock7', x, y, { w }); items[num()].pin = true; items[num()].way = way; if (by) items[num()].by = by; return b; },
      /* the last plunger also goes in when a robot who has been knocked out flies into it */
      anybody() { items[num()].any7 = 1; return b; },
      /* a coil spring as thick as a leg, its loose end at x, y: a wheel that runs into it goes back where it came from, at speed v. Good for two goes. way: which way it pushes */
      coil(x, y, v = 9.5, way = 1) { wall('coil7', x - way * 0.75, y, 1.5, 1.1, { coil: { x, v, way } }); return b; },
      /* a cabinet full of robots who pop up and duck down again. There is a hole at every x in xs, in a top that lies at y (one height, or one for every hole). card: a row for every turn, one letter for every hole, and 'x' means that he is up; the card hangs over the cabinet from y0 up, for all to see, and comes down one row at a time. After the last row nobody comes up any more.
         hit: 1, and it moves on with every hit; otherwise it does so with every throw. kind: who lives in there */
      moles(xs, y, card, o = {}) {
        const ys = xs.map((x, i) => y.length ? y[i] : y), x0 = xs[0] - 1.2, x1 = xs[xs.length - 1] + 1.2, n = bots.length, y0 = o.y0 || max(...ys) + 2, H = card.length * 0.86 + 1.5; wall('card7', (x0 + x1) / 2, y0 + H / 2, x1 - x0, H, { xs, card, hit: o.hit || 0 });
        xs.forEach((x, i) => b.bot(o.kind || 'mini', x, ys[i])); let a = x0; xs.forEach((x, i) => { if (i < xs.length - 1 && ys[i + 1] === ys[i]) return; const z = i < xs.length - 1 ? (x + xs[i + 1]) / 2 : x1; wall('whack7', (a + z) / 2, ys[i] / 2, z - a, ys[i], { moles: { n, xs, ys, card, hit: o.hit || 0 } }); a = z; }); return b;
      },
      /* the big gun of the human cannonball. It hangs by its middle at x, y. bags: the sandbags that weigh it down, each as [how far along the barrel, how long its rope is]; one touch and they burst. aims: how many degrees it points up with all of them on, with one gone, and so on.
         It goes off at the slightest touch, balls times over, whether it points at anything or not */
      bigshot(x, y, o = {}) {
        const i = items.length; b.put('gun7', x, y - 0.43, { with: { gun: { x, y, aims: o.aims, n: o.bags.length, balls: o.balls || 1, v: o.v || 16 } } }); items[i].y = y; for (const [d, l] of o.bags) { b.put('sack7', x + d, 1); items[num()].hook7 = [d, l]; } return b;
      },
      /* a pane at x from y0 to y1 that no bunny gets through. An iron ball does */
      crash(x, y0, y1) { return b.put('crash7', x, y0, { h: y1 - y0 }); },
      /* a door at x, y up to h over it, like the one of an elevator: it stays open for as long as something stands in the beam with its letter, and comes down as soon as nothing does. The beam goes from x0, y0 to x1, y1. wire: where its wire runs to the door, only a picture. And doorman puts the cap on the last robot */
      autodoor(x, y, h, by) { b.slider(x, y, 0.26, h, '#' + by, { open: 1 }); items[num()].hold7 = by; return b; },
      keeps(x0, y0, x1, y1, by, wire) { wall('eye8', (x0 + x1) / 2, (y0 + y1) / 2, max(0.3, abs(x1 - x0)), max(0.3, abs(y1 - y0)), { eye8: [x0, y0, x1, y1], by, wire }); return b; },
      doorman() { bots[bots.length - 1].cap7 = 1; return b; },
      /* ping-pong. The orifice at x, y spits out a ball every few seconds, straight to the right. turns: only one ball after every throw (one that goes backwards does not count), and the balls turn the bats too.
         A bat turns on its middle; way: 1 is / and 0 is the other way round. A ball comes off it at a right angle, and a bunny who hits it turns it, one bat each. And a cup calls its letter when a ball lands in it; from: 'up' or 'left', where the ball has to come from */
      orifice(x, y, o = {}) { wall('hole8', x, y, 1.2, 1.2, { pong: { turns: o.turns || 0, every: o.every || 2.4 } }); return b; }, bat(x, y, way) { b.put('bat7', x, y - 0.1, { with: { way } }); return b; }, cup(x, y, by, from = 'up') { wall('cup7', x, y, 0.9, 0.9, { by, from }); return b; },
      /* an open box, addressed to them. It stands with its middle at x, y, and as soon as somebody (or something) is in it, it shuts and goes along the route, right through every hatch on its way: route is [[x, y], ...]. A tap, and she jumps out, and any plunger close by goes in.
         up: it is open at the top. scan: how far along the route they look into it, and a bunny goes back to where she came from. shred: at the end of the route there is a shredder; otherwise the bottom opens there */
      trojan(x, y, o = {}) { b.put('troj7', x, y - 0.8, { with: { troj: { up: o.up || 0, route: [[x, y], ...o.route], v: o.v || 2.2, scan: o.scan || 0, shred: o.shred || 0 } } }); wall('rails8', x, y, 0.3, 0.3, { path: [[x, y], ...o.route] }); if (o.shred) { const e = o.route[o.route.length - 1]; wall('shred7', e[0] + 0.5, e[1], 1.7, 1.9, {}); } return b; },
      /* a hatch that only opens for such a box. And the arch they look through it with, only a picture */
      mailhatch(x, y, h) { b.slider(x, y, 0.22, h, '#hatch'); items[num()].hatch7 = 1; return b; }, scanner(x, y, h = 2.3) { wall('scan7', x, y + h / 2, 1.1, h, {}); return b; },
      /* only a picture, in a frame */
      frame(x, y, w = 1.9, h = 2) { wall('poster7', x, y, w, h, {}); return b; },
      /* the copier. It stands on y between x0 and x1, H high, and whatever lies on the glass on top of it comes out on its right side as well, once for every good kick in its left side: balls, robots, anything. zoom: what its dial says, in percent, and the letter 'ZOOM' goes from the one to the other */
      copier(x0, x1, y, H, o = {}) { for (const x of [x0 + 0.06, x1 - 0.06]) wall('lip7', x, y + H + 0.07, 0.12, 0.14, {}); wall('copier7', (x0 + x1) / 2, y + H / 2, x1 - x0, H, { aim: 2, copier: { x0, x1, y, H, zoom: o.zoom || [100], v: o.v || 3 } }); return b; },
      /* only a picture: the red velvet at the back of a box in the theater */
      lodge(x0, y0, x1, y1) { wall('lodge7', (x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, {}); return b; },
      /* a naked flame. Gas goes off as soon as it gets there. A sneeze blows it out, and so does a bang */
      flame(x, y, o = {}) { wall('flame7', x, y, 0.5, 0.9, { flame: 1, R: o.R || 3, dmg: o.dmg || 16, held: o.held || 0 }); return b; },
      /* a manhole with rubber flaps, w wide: everything goes down through it, but no gas comes back up. Its top is at y. a: how much it leans, so that the gas under it knows where to go */
      manhole(x, y, w = 1.5, a = 0) { items.push({ k: 'prop', x, y: y - 0.09, w, h: 0.18, a, seed: c.next(), fixed: true, style: 'manhole7', aim: 1.5 }); return b; }
    });
  });

  /* ---------------- getting ready ---------------- */
  const set1 = X.set, air1 = X.air, busy1 = X.busy, knock1 = X.knock;
  X.set = s => {
    const own = set1(s), P = s.post, it = s.items; if (!P) return own;
    P.later7 = []; P.drains = it.filter(o => o.style === 'drain7'); P.toasts = it.filter(o => o.k === 'toast7'); P.muck = it.filter(o => o.style === 'muck7'); P.flames = it.filter(o => o.style === 'flame7'); P.falls = it.filter(o => o.k === 'fall7'); P.rolls = it.filter(o => o.k === 'roll7'); P.gas = []; P.heaps = it.filter(o => o.k === 'heap7'); P.low = s.sea ? s.sea.y : 0;
    if (P.muck.length) s.world.on('pre-solve', q => { const a = q.getFixtureA().getBody().getUserData(), z = q.getFixtureB().getBody().getUserData(); if (a.k === 'gas7' && z.type === 'bunny' || z.k === 'gas7' && a.type === 'bunny') q.setEnabled(false); });          // she flies right through it, and holds her breath
    for (const o of P.falls) { const D = o.spec.fall; o.st = D.up ? 2 : 0; o.topT = -9; o.v = 0; o.y7 = D.up ? D.y1 : D.y0; o.buff = it[D.buff]; o.beam = it[D.beam]; o.men = s.bots.slice(...D.men); for (const m of o.men) { m.ride7 = [m.x - o.x, m.y - o.y]; m.body.setGravityScale(0); m.body.setFixedRotation(true); if (D.up) m.body.setTransform(V(m.x, m.y + D.y1 - D.y0), 0); } if (D.up) o.body.setTransform(V(o.x, o.y7 + 0.18), 0); }
    if (P.rolls.length) s.world.on('pre-solve', q => { const a = q.getFixtureA().getBody().getUserData(), z = q.getFixtureB().getBody().getUserData(), o = a.k === 'roll7' ? a : z.k === 'roll7' ? z : null, u = o === a ? z : a; if (!o) return; if (u.type === 'bunny') { if (speed(u) < 3 && speed(o) > 0.3) q.setEnabled(false); return; } if (u.type !== 'bot') return; if (u.flat7) { q.setEnabled(false); return; } const v = o.body.getLinearVelocity(); if (hypot(v.x, v.y) > 0.12) { u.flat7 = 1; q.setEnabled(false); P.crush.push(u); } }); P.crush = []; P.coils = it.filter(o => o.style === 'coil7');
    const box = it.filter(o => o.style === 'whack7'); P.moles = null;
    if (box.length) { const D = box[0].spec.moles, M = P.moles = { ...D, box, row: 0, shots: 0, turnT: -9, men: s.bots.slice(D.n, D.n + D.xs.length) }; M.men.forEach((m, i) => { m.mole7 = i; m.up7 = D.card[0][i] === 'x'; m.y7 = m.up7 ? D.ys[i] + UP7 : D.ys[i] - DEEP; m.body.setGravityScale(0); m.body.setFixedRotation(true); m.body.setTransform(V(m.x, m.y7 + m.h / 2), 0); m.body.setActive(m.up7); });
      s.world.on('pre-solve', q => { const a = q.getFixtureA().getBody().getUserData(), z = q.getFixtureB().getBody().getUserData(), m = a.mole7 !== undefined ? a : z.mole7 !== undefined ? z : null; if (m && !m.hit7 && box.includes(m === a ? z : a)) q.setEnabled(false); }); }
    { const h = it.find(o => o.style === 'hole8'); P.pong = h ? { hole: h, bats: it.filter(o => o.k === 'bat7'), cups: it.filter(o => o.style === 'cup7'), balls: [], next: 0, shots: 0, serveT: 0, flipT: -9 } : null; if (h) for (const o of P.pong.bats) { o.s = o.spec.way ? 1 : 0; o.a7 = o.s ? PI / 4 : -PI / 4; o.turnT = -9; o.body.setTransform(V(o.x, o.y), o.a7); } }
    P.trojans = it.filter(o => o.k === 'troj7'); P.hatches = it.filter(o => o.spec.hatch7); for (const o of P.trojans) { o.st = 0; o.d = 0; o.T = way7(o.spec.troj.route); }
    P.copiers = it.filter(o => o.style === 'copier7'); for (const o of P.copiers) { o.dial = 0; o.kickT = -9; o.tray = []; o.kicks = []; }
    P.keeps = it.filter(o => o.style === 'eye8'); P.autos = it.filter(o => o.spec.hold7); for (const o of P.keeps) o.on = true; P.caps = s.bots.filter((o, i) => s.level.bots[i] && s.level.bots[i].cap7);
    P.anybody = it.filter(o => o.style === 'plunger' && o.spec.any7); P.guns = it.filter(o => o.k === 'gun7'); for (const o of P.guns) { const i = it.indexOf(o), D = o.spec.gun; o.sacks = it.slice(i + 1, i + 1 + D.n); o.balls = D.balls; o.a7 = o.from7 = D.aims[0] * PI / 180; o.va7 = 0; o.burst = 0; o.burstT = -9; swing(o, D, 0); }
    for (const o of P.flames) o.lit = 1; for (const o of it) if (o.style === 'manhole7') filter(o, 0, 1, GAS);
    return own;
  };

  /* ---------------- the bath ---------------- */
  function bath(s, t) {
    const P = s.post, S = s.sea; if (S && P.drains.length && s.shots) {
      let up = 0; for (const o of P.drains) { let q = o.plug; if (q && (q.dead || abs(q.body.getPosition().x - o.x) > 0.95 || q.body.getPosition().y - o.y > 1.1)) q = o.plug = null; if (!q && s.n % 3 === 0) for (const u of s.items) { if (u.fixed || u.still || u.dead || u.pipe7 || u.body.getMass() < 1.35) continue; const p = u.body.getPosition(); if (abs(p.x - o.x) < 0.82 && p.y - o.y < 0.9 && p.y > o.y - 0.2 && speed(u) < 2.5) { o.plug = u; s.stat.corked = (s.stat.corked || 0) + 1; s.events.push({ e: 'cork7', x: o.x, y: o.y, i: 0 }); break; } } if (o.plug) up += o.spec.drain; }
      S.to = P.low + up;
    }
    for (const o of P.toasts) { if (o.dead || o.fried) continue; const p = o.body.getPosition(), y = p.y - o.h / 2, v = o.body.getLinearVelocity(); if (S && s.shots && p.x > S.x0 && p.x < S.x1 && y < S.y - 0.04) zap(s, o, t); else if (!o.fixed) { const fell = o.fell8 || 0; o.fell8 = v.y; if (fell < -4 && touching(o, u => u.type !== 'bunny')) { o.fried = -1; s.events.push({ e: 'dud7', x: p.x, y: p.y }); } } }
  }
  function zap(s, o, t) {
    const S = s.sea, p = o.body.getPosition(); o.fried = t; let n = 0; for (const q of s.bots.slice()) { if (q.out || q.dead) continue; const u = q.body.getPosition(); if (u.x < S.x0 || u.x > S.x1 || u.y - q.h / 2 > S.y + 0.05) continue; s.hurt(q, 99, true, 'zapped'); if (!q.out && !q.dead && q.cap > 900) s.knockOut(q); n++; }
    for (const b of s.bunnies) if (!b.sling && !b.inside && !b.dead) { const u = b.body.getPosition(); if (u.x > S.x0 && u.x < S.x1 && u.y - b.r < S.y) { b.fried = t; b.body.setLinearVelocity(V(b.body.getLinearVelocity().x, 6)); } }
    for (const q of s.items) if (!q.fixed && !q.still && q !== o && q.body.getPosition().x > S.x0 && q.body.getPosition().x < S.x1 && q.body.getPosition().y - q.h / 2 < S.y) { q.body.setAwake(true); if (q.body.getMass() < 1.2) q.body.setLinearVelocity(V(0, 5)); }
    s.stat.zapped = (s.stat.zapped || 0) + n; s.events.push({ e: 'zap7', x: p.x, y: S.y, x0: S.x0, x1: S.x1, n });
  }

  /* ---------------- up, and down again ---------------- */
  X.call7 = (s, by, t) => {
    if (by === 'ZOOM') for (const o of s.post.copiers) { o.dial = (o.dial + 1) % o.spec.copier.zoom.length; o.dialT = t; s.events.push({ e: 'zoom7', x: o.x, y: o.y + o.h / 2, z: o.spec.copier.zoom[o.dial] }); }
    for (const o of s.items) if (o.k === 'chock7' && o.spec.by === by && !o.loose7) { o.loose7 = 1; s.post.later7.push([o, (o.way || o.spec.way || 1) * 4, 3]); }
    for (const o of s.post.falls || []) { const D = o.spec.fall; if (D.by !== by) continue; if (o.st === 0) { o.st = 1; o.v = D.shot ? 17 : 0; o.goT = t; s.stat.rides = (s.stat.rides || 0) + 1; s.events.push({ e: D.shot ? 'shot7' : 'haul7', x: o.x, y: o.y7 }); } else if (o.st === 2 && !D.shot) { o.st = 3; o.v = 0; s.events.push({ e: 'drop77', x: o.x, y: o.y7 }); } }
  };
  const there = (o, x, y) => { if (!o) return false; const p = o.body.getPosition(); return !o.dead && !o.loose7 && abs(p.x - x) < 0.8 && abs(p.y - y) < 0.4 && abs(sin(o.body.getAngle())) < 0.4; };
  function falls(s, t) {
    for (const o of s.post.falls) {
      const D = o.spec.fall, dt = STEP; if (o.st === 4 || o.st === 9) continue;
      if (o.buff && !o.buff.loose7) o.buff.free7 = o.st !== 0 && o.y7 > D.y0 + 0.4;          // nobody can pull it out from under them
      if (o.st === 1) {
        if (!D.shot) { const left = D.y1 - o.y7; o.v = min(o.v + 7 * dt, 3.4, sqrt(max(0.01, 2 * 5 * left))); o.y7 += o.v * dt; if (left < 0.02) { o.y7 = D.y1; o.v = 0; o.st = 2; o.topT = t; s.events.push({ e: 'atop7', x: o.x, y: o.y7 }); } }
        else { o.v -= s.g * 0.35 * dt; o.y7 += o.v * dt; const stop = there(o.beam, o.x, o.beam.spec.y); if (stop && o.y7 > D.y1 - 1.4) o.v = min(o.v, sqrt(max(0.02, 2 * 60 * (D.y1 - o.y7)))); if (stop && o.y7 > D.y1 - 0.02) { o.y7 = D.y1; o.v = 0; o.st = 2; o.topT = t; s.events.push({ e: 'bump7', x: o.x, y: o.y7 }); } else if (!stop && o.y7 > D.y1 + 0.9) { o.st = 5; o.body.setActive(false); o.vx = 3.2; o.x7 = o.x; o.a7 = 0; s.events.push({ e: 'bye7', x: o.x, y: o.y7 }); o.men.forEach((m, i) => { if (m.out || m.dead) return; m.ride7 = null; m.body.setGravityScale(1); m.body.setFixedRotation(false); m.body.setTransform(V(m.body.getPosition().x, o.y7 + 1.9 + i * 0.3), 0); m.body.setLinearVelocity(V((i - (o.men.length - 1) / 2) * 1.7 + 0.6, o.v * 0.95)); m.body.setAngularVelocity(5 - i * 3); m.flungT = t; s.post.flung.push(m); s.stat.launched7 = (s.stat.launched7 || 0) + 1; }); } }
      } else if (o.st === 2 && D.shot && t - o.topT > 1.1) { o.st = 6; } else if (o.st === 6) { const left = o.y7 - D.y0; o.v = -min(3, sqrt(max(0.01, 2 * 4 * left))); o.y7 += o.v * dt; if (left < 0.02) { o.y7 = D.y0; o.v = 0; o.st = 0; } }
      else if (o.st === 3) {
        const soft = there(o.buff, o.x, o.buff && o.buff.spec.y), left = o.y7 - D.y0; o.v -= s.g * dt; if (soft && left < 1.7) o.v = max(o.v, -sqrt(max(0.02, 2 * 32 * left))); o.y7 += o.v * dt;
        if (soft && left < 0.03) { o.y7 = D.y0; o.v = 0; o.st = 0; s.events.push({ e: 'soft7', x: o.x, y: D.y0 }); s.stat.soft = (s.stat.soft || 0) + 1; }
        else if (o.y7 < 0.2) { o.y7 = 0.2; o.v = 0; o.st = 4; o.crashT = t; s.events.push({ e: 'crash7', x: o.x, y: 0.2, w: o.w }); for (const m of o.men) if (!m.out && !m.dead) { m.ride7 = null; m.body.setGravityScale(1); s.hurt(m, 99, true, 'crashed'); s.stat.crashed7 = (s.stat.crashed7 || 0) + 1; } }
      } else if (o.st === 5) { o.v -= s.g * dt; o.x7 += o.vx * dt; o.y7 += o.v * dt; o.a7 -= 2.4 * dt; o.body.setTransform(V(o.x7, o.y7), o.a7); if (o.y7 < -4) { o.st = 9; } continue; }
      o.body.setTransform(V(o.x, o.y7 + 0.18), 0); o.body.setLinearVelocity(V(0, o.v)); if (o.v) o.body.setAwake(true); for (const m of o.men) if (m.ride7 && !m.out && !m.dead) { m.body.setTransform(V(o.x + m.ride7[0], o.y7 + 0.18 + m.ride7[1]), 0); m.body.setLinearVelocity(V(0, o.v)); if (o.v) m.body.setAwake(true); }
    }
  }
  function rolls(s, t) { const P = s.post; if (P.crush.length) { const Q = P.crush; P.crush = []; for (const u of Q) { if (u.dead) continue; const p = u.body.getPosition(); s.stat.under = (s.stat.under || 0) + 1; s.events.push({ e: 'squish7', x: p.x, y: p.y, w: u.w }); if (!u.out) s.hurt(u, 99, true, 'flattened'); if (!u.out && !u.dead) s.knockOut(u); } } for (const o of P.rolls) { const v = o.body.getLinearVelocity(), q = abs(v.x) > 0.8; for (const f of P.falls) { const u = f.buff; if (u && u.free7 && !u.loose7 && !u.spec.bolted && !u.dead && abs(u.x - o.body.getPosition().x) < o.r * 0.8 + u.w / 2) { u.loose7 = 1; P.later7.push([u, v.x * 2, 3]); } } if (q && !o.going) { o.going = 1; s.events.push({ e: 'roll77', x: o.body.getPosition().x, y: o.body.getPosition().y }); } if (!q) o.going = 0; for (const c of P.coils) { const C = c.spec.coil, x = o.body.getPosition().x; if ((c.n || 0) < 2 && v.x * C.way < -0.4 && (x - C.way * o.r * 0.86 - C.x) * C.way < 0) { c.n = (c.n || 0) + 1; c.boingT = t; o.body.setLinearVelocity(V(C.v * C.way, 0.5)); o.body.setAngularVelocity(-C.v * C.way / o.r); s.events.push({ e: 'sproing7', x: C.x, y: c.y, n: c.n }); } } } }
  /* a hit by a bunny knocks loose what was only leaning there */
  /* a bunny that merely rolls against a chock does not shift it: it takes a hit */
  const HIT7 = 7;
  X.knock = (s, o, by, J) => { if (o.pin && !o.spec.bolted && (o.k === 'chock7' || o.k === 'beam7' || o.k === 'buff7' && o.free7) && by && by.type === 'bunny' && J > 0.8 && !o.loose7 && (o.k !== 'chock7' || hypot(by.vx, by.vy) > HIT7)) { o.loose7 = 1; s.post.later7.push([o, by.vx, by.vy]); return true; } return knock1(s, o, by, J); };
  function loosen(s, t) { const Q = s.post.later7; s.post.later7 = []; for (const [o, vx, vy] of Q) { if (o.dead) continue; o.pin = false; o.body.setType('dynamic'); o.body.setAwake(true); filter(o, -8, 1, 0xFFFF); for (const u of s.post.rolls) filter(u, -8, 1, 0xFFFF); o.body.setLinearVelocity(V((vx < 0 ? -1 : 1) * max(4.5, abs(vx) * 0.5), max(2.6, vy * 0.3 + 2.6))); o.body.setAngularVelocity(vx > 0 ? -7 : 7); const p = o.body.getPosition(); s.stat.loosened = (s.stat.loosened || 0) + 1; s.events.push({ e: 'loose77', x: p.x, y: p.y, k: o.k }); for (const u of s.post.rolls) u.body.setAwake(true); } }

  /* ---------------- the show ---------------- */
  const PONG = 8.5, off = (o, [x, y]) => o.s ? [y, x] : [-y, -x];
  /* where a ball that is at x, y on its way along dx, dy gets to next: a bat, a cup, or out of here */
  function hop(Q, x, y, dx, dy, not) { let best = null, bd = 60; for (const L of [Q.bats, Q.cups]) for (const o of L) { if (o === not) continue; const u = o.x - x, v = o.y - y, d = u * dx + v * dy, w = abs(u * dy - v * dx); if (d > 1e-6 && d < bd && w < 0.3) { bd = d; best = o; } } return [best, bd]; }
  /* the whole way as the bats stand now */
  Post.serve7 = Q => { let x = Q.hole.x + 0.5, y = Q.hole.y, d = [1, 0], at = null; const L = [[x, y]]; for (let i = 0; i < 14; i++) { const [o, n] = hop(Q, x, y, d[0], d[1], at); if (!o) { L.push([x + d[0] * 30, y + d[1] * 30]); return { L, cup: null }; } x = o.x; y = o.y; L.push([x, y]); if (o.style === 'cup7') return { L, cup: o }; d = off(o, d); at = o; } return { L, cup: null, round: 1 }; };
  const flip = (s, o, t, by) => { o.s ^= 1; o.turnT = t; s.post.pong.flipT = t; s.events.push({ e: 'bat7', x: o.x, y: o.y, by, id: o.id }); };
  function pongs(s, t) {
    const Q = s.post.pong, D = Q.hole.spec.pong, b = s.last;
    for (const o of Q.bats) { if (t - o.turnT > 0.3) { const u = touching(o, u => bun(u) && !u.batted7); if (u) { u.batted7 = 1; s.stat.batted = (s.stat.batted || 0) + 1; flip(s, o, t, 1); } } const to = o.s ? PI / 4 : -PI / 4; if (o.a7 !== to) { o.a7 += clamp(to - o.a7, -STEP * 11, STEP * 11); o.body.setTransform(V(o.x, o.y), o.a7); } }
    if (b && !b.dead && b.body.getPosition().x > 4.5) Q.came = s.shots; let go = 0; if (!D.turns) { if (s.shots && t >= Q.next) { go = 1; Q.next = t + D.every; } } else { if (Q.shots < s.shots && !Q.serveT && !Q.balls.length && (!b || b.dead || b.inside || b.touchT >= 0 && (t - b.touchT > 1.2 || t - b.touchT > 0.5 && speed(b) < 1.4) || t - b.born > 3)) { Q.shots = s.shots; if (Q.came === s.shots) Q.serveT = t + 0.3; } if (Q.serveT && t >= Q.serveT) { Q.serveT = 0; go = 1; } }
    if (go) { Q.balls.push({ x: Q.hole.x + 0.5, y: Q.hole.y, d: [1, 0], n: 0, at: null }); Q.serves = (Q.serves || 0) + 1; s.events.push({ e: 'serve7', x: Q.hole.x + 0.5, y: Q.hole.y }); }
    for (let i = Q.balls.length - 1; i >= 0; i--) {
      const p = Q.balls[i]; let left = PONG * STEP; while (left > 0) { const [o, d] = hop(Q, p.x, p.y, p.d[0], p.d[1], p.at); if (!o || d > left) { p.x += p.d[0] * left; p.y += p.d[1] * left; left = 0; } else { p.x = o.x; p.y = o.y; left -= d; if (o.style === 'cup7') { Q.balls.splice(i, 1); o.hitT = t; s.stat.cups = (s.stat.cups || 0) + 1; s.events.push({ e: 'cup7', x: o.x, y: o.y, by: o.spec.by }); Post.signal(s, o.spec.by, t, 1); break; } p.at = o; p.n++; p.d = off(o, p.d); o.pongT = t; s.events.push({ e: 'pong7', x: o.x, y: o.y, n: p.n }); if (D.turns) flip(s, o, t, 0); } }
      if (Q.balls[i] !== p) continue; if (p.x < 3 && p.d[0] < 0) { Q.balls.splice(i, 1); s.events.push({ e: 'ow7', x: p.x, y: p.y }); } else if (p.x > 28 || p.y < 0.1 || p.y > 13) { Q.balls.splice(i, 1); s.events.push({ e: 'missed7', x: p.x, y: p.y }); }
    }
  }

  /* ---------------- what is in the box? ---------------- */
  const way7 = R => { let L = 0; const D = [0]; for (let i = 1; i < R.length; i++) D.push(L += hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1])); return { L, at: d => { let i = 1; while (i < R.length - 1 && D[i] < d) i++; const k = clamp((d - D[i - 1]) / max(0.01, D[i] - D[i - 1]), 0, 1); return [R[i - 1][0] + (R[i][0] - R[i - 1][0]) * k, R[i - 1][1] + (R[i][1] - R[i - 1][1]) * k]; } }; };
  const INTO = { deuce: 1, ball7: 1, ore7: 1, date7: 1 }, goods = s => s.items.filter(u => INTO[u.k] && !u.fixed && !u.still && !u.pipe7).concat(s.bots.filter(u => u.slick7 && !u.out));
  function pack(s, o, q, t) { o.cargo = q; o.st = 1; o.goT = t + 0.45; q.body.setActive(false); if (q.type === 'bunny') { q.touchT = max(q.touchT, 0.0001); q.inside = { t: 1e9, box7: o }; s.stat.boxed = (s.stat.boxed || 0) + 1; } else q.pipe7 = o; s.events.push({ e: 'pack7', x: o.x, y: o.y, k: q.k, bunny: q.type === 'bunny' ? 1 : 0 }); }
  function unpack(s, o, t, how) {
    const q = o.cargo, [x, y] = o.T.at(o.d); o.cargo = null; o.st = 2; o.outT = t; if (q && !q.dead) { q.body.setActive(true); q.body.setAwake(true); q.body.setTransform(V(x, y), 0); if (q.type === 'bunny') { q.inside = null; q.restT = 0; q.used = true; q.body.setLinearVelocity(V(3, 5.5)); } else { q.pipe7 = null; q.body.setLinearVelocity(V(0, 0)); if (q.type === 'bot') { slick(q, 0.6); q.body.setAngularVelocity(0); q.body.setTransform(V(x, y), 0); } } }
    s.events.push({ e: how, x, y, k: q ? q.k : '', bunny: q && q.type === 'bunny' ? 1 : 0 }); away(s, o); if (how !== 'surprise7') return;
    s.stat.surprised = (s.stat.surprised || 0) + 1; s.blast(x, y, 2, 9, 2.4, q); for (const p of s.items) if (p.style === 'plunger' && hypot(p.x - x, p.y - y) < 2.25 && t - (p.pressT || -9) > 0.5) { p.pressT = t; p.down = !p.down; if (q) (q.pressed = q.pressed || {})[p.id] = 1; s.stat.pressed = 1; s.events.push({ e: 'plunge', x: p.x, y: p.y, by: p.spec.by, id: p.id }); Post.signal(s, p.spec.by, t, 1); }
  }
  function trojans(s, t) {
    const P = s.post; for (const o of P.trojans) {
      const D = o.spec.troj; if (o.dead) continue; const R = o.w / 2 - 0.16;
      if (o.st === 0) { if (t - (o.backT || -9) < 0.6) continue; for (const q of s.bunnies.concat(goods(s))) { if (q.dead || q.sling || q.inside || q.stuck) continue; const p = q.body.getPosition(); if (abs(p.x - o.x) < R + 0.05 && abs(p.y - o.y) < R + 0.05) { pack(s, o, q, t); break; } } continue; }
      if (t < o.goT) continue; if (o.st === 1) o.d += D.v * STEP; else o.d -= D.v * 1.7 * STEP; const [x, y] = o.T.at(clamp(o.d, 0, o.T.L)); o.body.setTransform(V(x, y), 0); if (o.cargo) o.cargo.body.setTransform(V(x, y), 0);
      if (o.st === 1 && D.scan && o.d > D.scan && !o.seen7) { o.seen7 = 1; s.events.push({ e: 'scan8', x, y, bad: o.cargo.type === 'bunny' ? 1 : 0 }); if (o.cargo.type === 'bunny') { o.st = 3; o.goT = t + 0.7; } }
      else if (o.st === 1 && o.d >= o.T.L) { if (D.shred) { const q = o.cargo; o.cargo = null; s.events.push({ e: 'shred8', x, y, bunny: q.type === 'bunny' ? 1 : 0 }); if (q.type === 'bunny') { q.inside = null; s.drop(q, true); } else away(s, q); away(s, o); } else unpack(s, o, t, o.cargo.type === 'bunny' ? 'surprise7' : 'plop8'); }
      else if (o.st === 3 && o.d <= 0) { const q = o.cargo; o.cargo = null; o.st = 0; o.d = 0; o.seen7 = 0; o.backT = t; q.inside = null; q.used = true; q.restT = 0; q.body.setActive(true); q.body.setAwake(true); q.body.setTransform(V(o.x - (D.up ? 0 : 1.1), o.y + (D.up ? 1.5 : 0)), 0); q.body.setLinearVelocity(V(-5, D.up ? 6 : 3)); s.events.push({ e: 'reject8', x: o.x, y: o.y }); }
    }
    for (const q of P.hatches) q.want = !P.trojans.some(o => !o.dead && (o.st === 1 || o.st === 3) && o.d > 0.02 && abs(o.body.getPosition().x - q.x) < 1.9);
  }
  const active1 = Sim.prototype.active; Sim.prototype.active = function () { const b = this.last; if (b && b.inside && b.inside.box7 && !b.used && !b.dead && !this.over && b.inside.box7.st === 1 && this.t > b.inside.box7.goT) return b; return active1.call(this); };
  const power1 = Sim.prototype.usePower; Sim.prototype.usePower = function (b) { if (b.inside && b.inside.box7) { unpack(this, b.inside.box7, this.t, 'surprise7'); return; } return power1.call(this, b); };

  /* the copier: a kick, the light goes along under the glass, and out it comes */
  const SCAN = 0.75, slick = (o, f) => { for (let q = o.body.getFixtureList(); q; q = q.getNext()) q.setFriction(f); o.slick7 = f < 0.1; };          // whoever is fresh from the copier is still warm, and slides
  function copies(s, t) {
    for (const o of s.post.copiers) {
      const D = o.spec.copier, top = D.y + D.H; for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (!c.contact.isTouching() || !u || !bun(u) || u.kicked7 === o.id) continue; const p = c.other.getPosition(); if (p.x > D.x0 - u.r * 0.6 || p.y > top + 0.1 || hypot(u.vx || 0, u.vy || 0) < 4) continue; u.kicked7 = o.id; o.kicks.push(D.zoom[o.dial] / 100); s.stat.kicked7 = (s.stat.kicked7 || 0) + 1; s.events.push({ e: 'kick7', x: D.x0, y: p.y, id: o.id }); break; }
      if (o.kicks.length && t - o.kickT > SCAN + 0.5) { o.kickT = t; o.made = 0; o.set7 = o.kicks.shift(); }
      if (!o.made && t - o.kickT > SCAN && o.kickT > 0) {
        o.made = 1; const z = o.set7, on = q => { if (q.dead || q.out || q.fixed || q.inside) return false; const p = q.body.getPosition(), h = q.r || q.h / 2; return p.x > D.x0 && p.x < D.x1 && p.y - h > top - 0.12 && p.y - h < top + 0.2; };
        let n = 0; for (const q of s.items) if (on(q) && n < 3) { const w = q.w * z, h = q.h * z; o.tray.push([t + n++ * 0.4, () => { const c = s.addItem({ k: q.k, x: D.x1 + w / 2 + 0.05, y: D.y + h / 2 + 0.06, w, h, seed: q.seed }); c.body.setAwake(true); c.body.setLinearVelocity(V(D.v, 0)); c.copy7 = t; return c; }]); }
        for (const q of s.bots) if (on(q) && n < 3) o.tray.push([t + n++ * 0.4, () => { const c = s.addBot({ k: q.k, x: D.x1 + q.w / 2 + 0.05, y: D.y + q.h / 2 + 0.05 }); c.body.setAwake(true); c.body.setLinearVelocity(V(D.v, 0)); c.fresh = s.t; slick(c, 0.04); return c; }]);
        if (s.bunnies.some(b => !b.sling && on(b))) { s.stat.butts = (s.stat.butts || 0) + 1; o.buttT = t; s.events.push({ e: 'butt7', x: D.x1, y: D.y + 0.6 }); } else if (!n) s.events.push({ e: 'blank7', x: D.x1, y: D.y + 0.6 });
      }
      while (o.tray.length && t >= o.tray[0][0]) { const c = o.tray.shift()[1](); s.stat.copied = (s.stat.copied || 0) + 1; o.outT = t; s.events.push({ e: 'copy7', x: D.x1, y: D.y + 0.6, k: c.k, bot: c.type === 'bot' ? 1 : 0, r: c.w / 2, id: c.id }); }
    }
  }

  /* the doors that somebody is holding. A moment's grace, and down they come */
  function keepers(s, t) {
    const P = s.post; for (const o of P.keeps) { const [x0, y0, x1, y1] = o.spec.eye8; let k = 1; const see = (f, q, n, z) => { const u = f.getBody().getUserData(); if (!u || f.isSensor() || u.fixed || u.type === 'ground' || u.sling) return -1; k = min(k, z); return z; }; s.world.rayCast(V(x1, y1), V(x0, y0), see); const cut = k < 1 ? 1 : 0; o.reach = k; if (cut) o.cutT = t; o.cut = cut; const on = cut > 0 || t - (o.cutT === undefined ? -9 : o.cutT) < 0.5; if (on !== o.on) { o.on = on; s.events.push({ e: on ? 'held7' : 'shut7', x: (x0 + x1) / 2, y: (y0 + y1) / 2, by: o.spec.by }); } }
    for (const q of P.autos) q.want = !P.keeps.some(o => o.spec.by === q.spec.hold7 && o.on);
  }
  function anybody(s, t) { for (const o of s.post.anybody) if (t - (o.pressT || -9) > 0.6 && touching(o, u => u.type === 'bot' && u.out && !(u.pressed && u.pressed[o.id]))) { for (const u of s.bots) if (u.out) (u.pressed = u.pressed || {})[o.id] = 1; o.pressT = t; o.down = !o.down; s.stat.pressed = 1; s.events.push({ e: 'plunge', x: o.x, y: o.y, by: o.spec.by, id: o.id }); Post.signal(s, o.spec.by, t, 1); } }

  /* ---------------- the big gun ---------------- */
  function swing(o, D, t) { const c = cos(o.a7), n = sin(o.a7); o.body.setTransform(V(D.x, D.y), o.a7); for (const q of o.sacks) { const [d, l] = q.hook7 = q.hook7 || q.spec.hook7; q.body.setTransform(V(D.x + c * d + n * 0.43, D.y + n * d - c * 0.43 - l - q.h / 2), 0); } }
  const bun = u => u.type === 'bunny' && !u.sling;
  function guns(s, t) {
    for (const o of s.post.guns) {
      const D = o.spec.gun; if (!s.shots) continue; const W = D.way || 1;
      for (const q of o.sacks) if (!q.burstT && touching(q, bun)) { q.burstT = t; o.from7 = o.to7 === undefined ? D.aims[0] * PI / 180 : o.to7; o.burst++; o.burstT = t; const p = q.body.getPosition(); s.stat.emptied = (s.stat.emptied || 0) + 1; s.events.push({ e: 'sack7', x: p.x, y: p.y }); q.body.setActive(false); }
      const z = min(1, (t - o.burstT) / 0.8), w = o.from7 + (D.aims[o.burst] * PI / 180 - o.from7) * z * z * (3 - 2 * z); o.to7 = w; o.va7 += ((w - o.a7) * 130 - o.va7 * 11) * STEP; o.a7 += o.va7 * STEP; if (abs(w - o.a7) < 1e-4 && abs(o.va7) < 1e-3) { o.a7 = w; o.va7 = 0; } if (o.a7 !== o.was7) { swing(o, D, t); o.was7 = o.a7; }
      if (o.balls > 0 && t - (o.shotT || -9) > 1.3) { const u = touching(o, bun); if (u) { o.balls--; o.shotT = t; const c = cos(o.a7), n = sin(o.a7), L = GUN.fore + 0.2, x = D.x + c * L, y = D.y + n * L, q = s.addItem({ k: 'ball7', x, y, w: 0.92, h: 0.92, seed: 5 }); q.body.setBullet(true); q.body.setAwake(true); q.body.setLinearVelocity(V(c * D.v, n * D.v)); q.shot7 = t; (s.post.fired = s.post.fired || []).push(q); s.stat.fired = (s.stat.fired || 0) + 1; o.kickT = t; s.events.push({ e: 'cannon', x, y, a: o.a7 }); const good = s.items.some(w => w.k === 'crash7' && !w.dead && w.x > x && abs(y + n * D.v * ((w.x - x) / (c * D.v)) - s.g / 2 * ((w.x - x) / (c * D.v)) ** 2 - w.y) < w.h / 2); s.events.push({ e: 'shoot7', x, y, good, left: o.balls }); } }
    }
    for (const q of s.post.fired || []) if (!q.dead) { const p = q.body.getPosition(), v = q.body.getLinearVelocity(); for (const w of s.items) if (w.k === 'crash7' && !w.dead && abs(p.y - w.y) < w.h / 2 + 0.3 && (w.x - p.x) * v.x > 0 && abs(w.x - p.x) < q.r + 0.2 + abs(v.x) * STEP * 2 && abs(v.x) > 4) { away(s, w); s.events.push({ e: 'smash7', x: w.x, y: p.y, h: w.h, y0: w.y }); } }
  }

  /* ---------------- up, down, up, down ---------------- */
  function turn(s, M, t) { const who = () => (M.card[M.row] || ''); do M.row++; while (M.hit && M.row < M.card.length && !M.men.some(m => !m.hit7 && who()[m.mole7] === 'x')); M.turns = (M.turns || 0) + 1; M.turnT = t; s.events.push({ e: 'row7', x: (M.xs[0] + M.xs[M.xs.length - 1]) / 2, y: max(...M.ys), n: M.turns }); }
  function moles(s, t) {
    const M = s.post.moles, b = s.last; let n = 0;
    for (const m of M.men) if (!m.hit7 && (m.out || m.dead)) { m.hit7 = t; n++; s.stat.whacked = (s.stat.whacked || 0) + 1; if (!m.dead) { const p = m.body.getPosition(); m.body.setActive(true); m.body.setGravityScale(1); m.body.setFixedRotation(false); const y = M.ys[m.mole7]; if (p.y < y + m.h / 2) m.body.setTransform(V(p.x, y + m.h / 2), 0); } }
    if (M.hit) { while (n-- > 0) turn(s, M, t); } else if (M.shots < s.shots && (!b || b.dead || b.inside || b.touchT >= 0 && (t - b.touchT > 1.7 || t - b.touchT > 0.5 && speed(b) < 1.4) || t - b.born > 3.4)) { M.shots = s.shots; turn(s, M, t); }
    for (const m of M.men) {
      if (m.hit7) continue; const up = (M.card[M.row] || '')[m.mole7] === 'x', y = M.ys[m.mole7], y1 = up ? y + UP7 : y - DEEP; if (up !== m.up7) { m.up7 = up; s.events.push({ e: up ? 'pop78' : 'duck7', x: M.xs[m.mole7], y, last: !up && !M.card.some((c, i) => i > M.row && c[m.mole7] === 'x') }); if (up) for (const q of s.bunnies) { const p = q.body.getPosition(); if (!q.dead && !q.sling && !q.inside && abs(p.x - m.x) < q.r + m.w * 0.45 && p.y - q.r < y + 0.4) q.body.setLinearVelocity(V(p.x < m.x ? -2.2 : 2.2, 5)); } }
      if (m.y7 !== y1) { m.y7 = up ? min(y1, m.y7 + 9 * STEP) : max(y1, m.y7 - 7 * STEP); m.body.setActive(m.y7 > y - m.h * 0.75); } m.body.setTransform(V(M.xs[m.mole7], m.y7 + m.h / 2), 0); m.body.setLinearVelocity(V(0, 0)); m.body.setAngularVelocity(0);
    }
  }
  /* nobody else is up until the card has moved on, or as long as somebody is on her way in a box */
  const ref1 = Sim.prototype.referee; Sim.prototype.referee = function () { const M = this.post && this.post.moles; if (this.post && this.post.pong && this.post.pong.hole.spec.pong.turns && !this.loaded && this.queue.length && this.winT < 0 && (this.post.pong.shots < this.shots || this.post.pong.serveT || this.post.pong.balls.length)) return; if (this.post && this.post.trojans && !this.loaded && this.queue.length && this.winT < 0 && this.post.trojans.some(o => !o.dead && o.cargo && o.cargo.type === 'bunny')) return; if (M && !M.hit && M.shots < this.shots && !this.loaded && this.queue.length && this.winT < 0) return; return ref1.call(this); };

  /* ---------------- what rolls downhill ---------------- */
  function heaps(s, t) {
    for (const o of s.post.heaps) {
      if (o.dead) continue; const u = touching(o, z => z.k === 'deuce' && !z.dead && !z.plop); if (!u || t - (o.grewT || -9) < 0.05) continue; o.grewT = t; const v = o.body.getLinearVelocity(), p = o.body.getPosition(), r = sqrt(o.r * o.r + 0.2), f = o.body.getFixtureList(), w = o.body.getAngularVelocity();
      away(s, u); o.body.destroyFixture(f); o.body.createFixture(new pl.Circle(r), { density: MAT.dung.density, friction: 0.95, restitution: 0.02 }); o.body.setTransform(V(p.x, p.y + (r - o.r) * 0.95), o.body.getAngle()); o.body.setLinearVelocity(V(v.x, max(v.y, 0))); o.body.setAngularVelocity(w); o.r = r; o.w = o.h = r * 2; o.size = (o.size || 0) + 1; o.stir = 1; s.stat.rolled = (s.stat.rolled || 0) + 1; s.events.push({ e: 'grow7', x: p.x, y: p.y + r, n: o.size, id: o.id });
    }
  }

  /* ---------------- gas ---------------- */
  function gas(s, t) {
    const P = s.post;
    for (const m of P.muck) for (const o of s.items) { if (o.k !== 'deuce' || o.dead || o.plop) continue; const p = o.body.getPosition(); if (abs(p.x - m.x) < m.w / 2 && p.y - o.h / 2 < m.y + m.h / 2 - 0.05) { o.plop = t; o.muck = m; s.events.push({ e: 'plop7', x: p.x, y: m.y + m.h / 2 }); } }
    for (const o of s.items.slice()) if (o.plop && !o.gassed && t - o.plop > 0.45 && !o.dead) { o.gassed = 1; const p = o.body.getPosition(), m = o.muck, q = s.addItem({ k: 'gas7', x: p.x, y: m.y + m.h / 2 + 0.1, w: 0.84, h: 0.84, seed: 4 }); filter(q, 0, GAS, 0xFFFF); q.body.setGravityScale(-0.8); q.body.setLinearDamping(2.4); q.body.setFixedRotation(true); q.body.setAwake(true); q.body.setLinearVelocity(V(0, 1.2)); P.gas.push(q); s.stat.gassed = (s.stat.gassed || 0) + 1; }
    for (let i = P.gas.length - 1; i >= 0; i--) { const g = P.gas[i]; if (g.dead) { P.gas.splice(i, 1); continue; } g.body.setAwake(true); g.body.setLinearDamping(touching(g, u => u.fixed) ? 0.25 : 2.4); const p = g.body.getPosition(); if (!g.seen10 || hypot(p.x - g.seen10[0], p.y - g.seen10[1]) > 0.25) g.seen10 = [p.x, p.y, t]; if (p.y > max(s.level.top || 0, 11) + 4) { P.gas.splice(i, 1); away(s, g); s.events.push({ e: 'lostgas7', x: p.x, y: p.y }); continue; } for (const f of P.flames) if (f.lit && hypot(f.x - p.x, f.y + 0.25 - p.y) < g.r + 0.42) { f.lit = 0; f.outT = t; boom(s, g, f, t); break; } }
  }
  function boom(s, g, f, t) { const x = f.x, y = f.y + 0.2, D = f.spec; s.stat.booms = (s.stat.booms || 0) + 1; s.events.push({ e: 'boom7', x, y, r: D.R }); away(s, g); s.blast(x, y, D.R, 13, D.dmg, null); for (const u of s.post.gas) if (u !== g && !u.dead && hypot(u.body.getPosition().x - x, u.body.getPosition().y - y) < D.R) away(s, u); for (const u of s.post.flames) if (u !== f && u.lit && hypot(u.x - x, u.y - y) < D.R * 0.7) { u.lit = 0; u.outT = t; } }
  /* a sneeze blows out a candle */
  const blast1 = Sim.prototype.blast; Sim.prototype.blast = function (x, y, R, push, dmg, from) { const P = this.post; if (P && P.flames && from && from.power === 'sneeze') for (const f of P.flames) if (f.lit && hypot(f.x - x, f.y - y) < R + 0.6) { f.lit = 0; f.outT = this.t; this.stat.snuffed = (this.stat.snuffed || 0) + 1; this.events.push({ e: 'snuff7', x: f.x, y: f.y + 0.3 }); } return blast1.call(this, x, y, R, push, dmg, from); };

  X.air = (s, t, all) => { air1(s, t, all); const P = s.post; if (!P || s.held) return; if (P.drains.length || P.toasts.length) bath(s, t); if (P.muck.length) gas(s, t); if (P.heaps.length) heaps(s, t); if (P.later7.length) loosen(s, t); if (P.falls.length) falls(s, t); if (P.rolls.length) rolls(s, t); if (P.moles) moles(s, t); if (P.guns.length) guns(s, t); if (P.anybody.length && s.n % 2 === 0) anybody(s, t); if (P.keeps.length && s.n % 2 === 0) keepers(s, t); if (P.copiers.length) copies(s, t); if (P.trojans.length) trojans(s, t); if (P.pong) pongs(s, t); };
  X.busy = s => { if (busy1(s)) return true; const P = s.post; return !!P && (P.muck.length > 0 && (P.gas.some(g => !g.seen10 || s.t - g.seen10[2] < 4) || s.items.some(o => o.plop && !o.gassed && !o.dead)) || P.toasts.some(o => o.fried > 0 && s.t - o.fried < 0.6) || P.falls.some(o => o.st === 1 || o.st === 3 || o.st === 5 || o.st === 6 || o.st === 2 && o.spec.fall.shot) || P.rolls.some(o => { const v = o.body.getLinearVelocity(); return o.body.isAwake() && abs(v.x) > 0.25; }) || P.guns.some(o => s.t - o.burstT < 1.6 || s.t - (o.shotT || -9) < 2) || P.pong && (P.pong.balls.length > 0 && s.t - P.pong.flipT < 5 || P.pong.serveT > 0 || P.pong.hole.spec.pong.turns && P.pong.shots < s.shots || Post.serve7(P.pong).cup && s.t - P.pong.flipT < P.pong.hole.spec.pong.every + 3.2) || P.trojans.some(o => !o.dead && o.st % 2 === 1) || P.copiers.some(o => o.tray.length + o.kicks.length > 0 || s.t - o.kickT < 1.6)); };

  /* ---------------- stars ---------------- */
  const some = (n, one, more) => n < 2 ? one : `${['', '', 'two', 'three', 'four', 'five', 'six'][n] || n} ${more}`;
  Object.assign(GOALS, {
    rolled7: { ok: (s, n) => (s.stat.rolled || 0) >= n, say: n => `Roll up ${some(n, 'a load', 'loads')} and win` },
    bangs7: { ok: (s, n) => (s.stat.booms || 0) <= n && s.stat.booms > 0, say: n => `Win with ${some(n, 'a single bang', 'bangs')}` },
    crashed7: { ok: (s, n) => (s.stat.crashed7 || 0) + (s.stat.launched7 || 0) >= n, say: n => `Give ${some(n, 'a robot', 'robots')} the ride of a lifetime` },
    rolledover7: { ok: (s, n) => (s.stat.under || 0) >= n, say: n => `Let the wheel roll over ${some(n, 'a robot', 'robots')}` },
    zapped7: { ok: (s, n) => (s.stat.zapped || 0) >= n, say: n => `Electrocute ${some(n, 'a robot', 'robots')} in the bath` }
  });
  return Sim;
});
