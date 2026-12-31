/* Dust-Up: gears for the sixth batch of clockwork forts. In the order they come below:
   a folding bed on a catch with something in its way (`bed6`, `pouf6`), a bottle of cola and the mint that sets it off (`cola6`, `mint6`), a rack of dirty pages and the fans that carry them (`pages6`, `rack6`, `fan6`), a gramophone with three speeds (`gramo6`, `jar6`), a clothesline that runs into a wringer (`line6`), robots tied to one another with pantyhose (`hose6`), a lamp, its solar cells and whatever gets in the light (`sun6`, `cell6`, `dome6`, `crane6`), a rack that shakes everything downhill (`buzz6`), a vending machine (`vend6`), two worlds that grind against each other (`mill6`), a heart of iron that goes to whoever wants it most (`tug6`), socks that change partners (`swap6`), tanks of salt water (`brine6`), rubber hats and a pump (`hat6`, `pump6`), a pitching machine and a bat (`diamond6`), and a pebble that grows as it goes round (`pebble6`, `horn6`, `gate6`, `arch6`).
   Rules and building tools only: the pictures are in art11.js, the sparks and the noises in fx6.js. None of it does a thing until somebody has thrown something, and a fort that uses none of it never comes near this file.
   Each part is a block of its own, the way gears5.js does it: what it is made of (KIND, TOUGH), how it is built (TOOLS), what it does (SETS look over a fort when it is put together and hand back what has to be done in every step, if anything) and when a round is not over yet (WAITS). Every name in here ends in a 6. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./gears5.js'); module.exports = make(require('./sim.js'), require('../lib/planck.min.js')); }
  else make(root.Sim, root.planck);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, pl) {
  'use strict';
  const { X, SWITCH, STEP, MAT, KIND, BOT } = Sim, V = (x, y) => new pl.Vec2(x, y), { abs, min, max, hypot, cos, sin, atan2, PI } = Math, TAU = PI * 2, sign = Math.sign;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const TOOLS = [], SETS = [], WAITS = [], TOUGH = {};
  const say = (s, e, o) => s.events.push({ e, ...o });
  const loose = o => !o.fixed && !o.still && !o.pin && !o.dead;
  const wake = s => { for (const l of [s.items, s.bots]) for (const o of l) if (loose(o)) o.body.setAwake(true); };
  const up = b => !b.out && !b.dead;
  const at = o => o.body.getPosition();                                    // where it is right now. What stands in x and y is only as fresh as the last picture
  /* everything this thing is touching right now */
  const touching = (o, f) => { for (let c = o.body.getContactList(); c; c = c.next) { const u = c.other.getUserData(); if (u && c.contact.isTouching()) f(u, c.contact); } };
  const bumps = (o, category, mask) => { for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: 0, categoryBits: category, maskBits: mask }); };
  /* a robot marked safe6 can only be knocked out by the machine he sits in. This is how the machine does it */
  const ko = (s, b, how, e) => { if (!up(b)) return; b.coat = 0; s.hit6u = 1; s.hurt(b, 999, true, how); s.hit6u = 0; if (!b.out && !b.dead) s.knockOut(b); if (e) { const p = b.body.getPosition(); say(s, e, { x: p.x, y: p.y, id: b.id, k: b.k }); } };
  /* who pressed this? A bunny works one control on her way through and no more, however many she rolls over */
  const presser = (s, o, again) => { let best = null, bd = 2; for (const b of s.bunnies) { if (b.sling || b.dead) continue; const p = b.body.getPosition(), d = hypot(p.x - o.x, p.y - o.y); if (d < bd) { bd = d; best = b; } } if (!best || best.did6 && !again) return null; best.did6 = o.id; return best; };
  const heavy = b => b && (b.k === 'clod' || b.k === 'pom');
  const control = (c, style, x, y, w, h, o) => { c.items.push({ k: 'prop', x, y, w, h, a: 0, seed: c.next(), fixed: true, style, aim: 3, ...o }); };
  const drive = (o, x, y, a) => { const p = o.body.getPosition(); o.body.setLinearVelocity(V((x - p.x) / STEP, (y - p.y) / STEP)); if (a !== undefined) o.body.setAngularVelocity((a - o.body.getAngle()) / STEP); };
  /* how fast a bunny was going a moment ago: by the time anybody asks, the bump has already taken the speed */
  const pace = b => max(b.pace6 || 0, hypot(b.vx || 0, b.vy || 0));
  /* turns something about its hinge at x, y */
  const swing = (o, x, y, w) => { const p = o.body.getPosition(); o.body.setAwake(true); o.body.setAngularVelocity(w); o.body.setLinearVelocity(V(-w * (p.y - y), w * (p.x - x))); };
  /* can one spot see another? Only what is built in gets in the way */
  const sees = (s, x0, y0, x1, y1) => { if (hypot(x1 - x0, y1 - y0) < 0.05) return true; let ok = true; s.world.rayCast(V(x0, y0), V(x1, y1), f => { const u = f.getBody().getUserData(); if (!u || f.isSensor() || u.type !== 'ground' && !(u.fixed && u.k === 'prop')) return -1; ok = false; return 0; }); return ok; };
  /* bunnies go straight through it */
  const ghost = o => { for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: -7, categoryBits: f.getFilterCategoryBits(), maskBits: f.getFilterMaskBits() }); };

  /* ---------------- a bed that folds up into the wall ----------------
     A bed on a hinge. Standing up it leans on a catch, and it takes a good push high up to get it past that. Then it comes down, and whoever is underneath is in bed with it. Something solid under there holds it off the floor, and makes a tent of it.
     A bed with a foot sticking out behind the hinge can be stamped on: then it goes up instead, with everybody who was lying in it */
  KIND.bed6 = { mat: 'wood', w: 6.4, h: 0.5, x: 1 };
  KIND.pouf6 = { mat: 'wood', w: 1.3, h: 1.25, x: 1 };
  TOUGH.bed6 = TOUGH.pouf6 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: the hinge. len: from the hinge to the far end. foot: how much of it sticks out on the other side. flat: lying down to begin with */
    bed6(x, y, len, o = {}) { const foot = o.foot || 0, w = len + foot, at = foot / w * 2 - 1; const i = b.flap(x, y, o.flat ? 0 : 1.62, { k: 'bed6', w, h: 0.5, at, lo: o.flat ? -0.03 : 0, hi: 1.64, heavy: o.heavy || 2.6 }); Object.assign(c.items[i], { bed6: { x, y, len, foot, flat: o.flat ? 1 : 0 }, aim: 3, at2: o.flat ? [-w / 2 + 0.3, 0] : [w * 0.3, 0] }); return i; },
    /* a pouf. Nobody can shove it anywhere, it has grown into the carpet. Something heavy coming down on it is the end of it */
    /* a board over a roll, with somebody on the end that is down. When the bed lands on the other end he takes off */
    lob6(x, y, a, w, at, kind) { const i = b.flap(x, y, -a, { w, h: 0.2, at, lo: -a, hi: 0.5, heavy: 0.4 }), r = w / 2 * (1 - at) - 0.72; b.bot(kind, x + r * cos(a) + 0.34 * sin(a), y - r * sin(a) + 0.34 * cos(a) - BOT[kind].h / 2, { a: -a, hpk: 2.4 }); c.bots[c.bots.length - 1].lob6 = 1; return i; },
    pouf6(x, y = 0, o = {}) { b.put('pouf6', x, y, { w: o.w, h: o.h, fixed: true, with: { aim: 3 } }); return b.last(); }
  }));
  SETS.push(s => {
    const B = s.items.find(o => o.k === 'bed6'); if (!B) return null; const Q = B.spec.bed6, P = s.items.filter(o => o.k === 'pouf6'); s.bed6 = B; B.driven = 1; B.body.setAngularDamping(0.25);
    B.down6 = Q.flat; B.upT = Q.flat ? 0 : 1; for (const b of s.bots) { const p = b.body.getPosition(); b.lain6 = Q.flat && p.y > Q.y && p.x > Q.x && !b.spec.lob6; }
    return t => {
      const a = B.body.getAngle(), w = B.body.getAngularVelocity();
      /* there is a spring in the thing. Somebody heavy on the foot, and up it goes */
      if (Q.foot && !B.up6 && B.bump6 && t - B.bump6.t < 0.05 && !(t - (B.springT || -9) < 1)) { const u = B.bump6.by, p = u.dead ? null : B.body.getLocalPoint(u.body.getPosition()); if (p && p.x < -B.w / 2 + Q.foot + 0.1 && p.y > 0.3 && pace(u) > 6) { if (heavy(u)) { B.springT = t; B.down6 = 0; say(s, 'spring6', { x: Q.x, y: Q.y }); } else if (t - (B.squeakT || -9) > 0.5) { B.squeakT = t; say(s, 'boing6', { x: Q.x - Q.foot, y: Q.y }); } } }
      if (B.springT && t - B.springT < 0.9 && a < 1.5) swing(B, Q.x, Q.y, min(3.4, 1.4 + (t - B.springT) * 14));
      /* the catch: it holds her as long as nobody means it */
      if (a > 1.46) { if (!B.up6) { B.up6 = t; if (B.springT && !B.foldT) { B.foldT = t; s.stat.folded = 1; say(s, 'fold6', { x: Q.x, y: Q.y + Q.len * 0.6 }); } } if (w > -0.6) B.body.applyTorque(B.body.getInertia() * ((1.62 - a) * 90 - w * 8), true); }
      else if (B.up6 && a < 1.4) { B.up6 = 0; B.fallT = t; say(s, 'creak6', { x: Q.x, y: Q.y + Q.len * 0.8 }); }
      if (!B.up6 && !B.down6 && a < 0.06) { B.down6 = t; say(s, 'bedded6', { x: Q.x + Q.len * 0.5, y: Q.y, x1: Q.x + Q.len }); s.stat.bedded = (s.stat.bedded || 0) + 1; }
      /* whoever is under it when it comes down */
      for (const b of s.bots) {
        if (!up(b)) continue; const p = b.body.getPosition(), dx = p.x - Q.x, under = dx > 0.2 && dx * cos(a) < Q.len * cos(a) + 0.4 && p.y < Q.y + dx * Math.tan(min(a, 1.3)) - 0.1;
        if (under && B.fallT && dx > 0 && dx < Q.len + 0.3 && (Q.y - 0.25 + dx * Math.tan(max(a, 0)) < p.y + b.h * 0.5 + 0.02 || a < 0.02) && !B.up6 && !(B.springT > B.fallT)) { ko(s, b, 'bedded', 'squash6'); s.stat.under = (s.stat.under || 0) + 1; }
        /* thrown out of bed: he comes down hard, wherever that is */
        if (b.lain6 && B.up6 && !b.flungT) b.flungT = t; if (b.spec.lob6 && !b.flungT) { const v = b.body.getLinearVelocity(); if (v.y > 4 && !B.tent6) { b.flungT = t; b.body.setLinearVelocity(V(1, 10)); say(s, 'lob6', { x: p.x, y: p.y, id: b.id }); } }
        if (b.flungT && t - b.flungT > 0.2 && !b.landed6) touching(b, u => { if (u.type === 'bunny' || b.landed6 || u.type === 'bot' && b.lain6) return; if (b.lain6 && u === B) return; b.landed6 = 1; ko(s, b, 'swept', 'evict6'); });
      }
      for (const o of P) if (!o.dead && !B.tent6 && !B.up6) touching(o, u => { if (u === B) { B.tent6 = t; say(s, 'tent6', { x: o.x, y: o.y + 1 }); } });
      /* a pound on the bed while it lies on the pouf, on it or a little past it, where the bed is out on its own, and the pouf gives in */
      const pound = B.bump6 && t - B.bump6.t < 0.05 && heavy(B.bump6.by) && B.bump6.by.slam && B.bump6.by.born > B.tent6 && P.some(o => !o.dead && abs(at(B.bump6.by).x - o.x - 0.9) < 1.05) ? B.bump6 : null;
      for (const o of P) if (!o.dead) { let hit = null; if (pound) touching(o, u => { if (u === B) hit = B; }); touching(o, u => { if (u.type === 'bunny' && (u.slam || heavy(u)) && u.body.getPosition().y > o.y + o.h * 0.4 && pace(u) > 6) hit = u; }); if (hit) { say(s, 'pouf6', { x: o.x, y: o.y }); o.fixed = false; s.kill(o, null); wake(s); } }
    };
  });
  WAITS.push(s => !!(s.bed6 && !s.bed6.up6 && !s.bed6.down6 && abs(s.bed6.body.getAngularVelocity()) > 0.15));

  /* ---------------- a bottle of cola, and what a mint does to it ----------------
     The bottle stands in a cradle and can be knocked over to the side. It is open at the top. A mint that falls in there takes a while, and then everything in it comes out at once, whichever way it is pointing at the time. The jet carries off whatever is in front of it, and it cannot be stopped. One bottle, one load.
     A mint only gets in from above, so whoever knocks the bottle over first has had it */
  KIND.cola6 = { mat: 'iron', w: 1.3, h: 3.1, x: 1 }; TOUGH.cola6 = 1;
  X.shape.cola6 = (body, f, w, h) => { const y = -h / 2, B = (a, b, x, z, d) => body.createFixture(new pl.Box(a, b, V(x, z)), { ...f, density: d, friction: 0.3, restitution: 0.1 }); B(w / 2, 0.92, 0, y + 0.92, 0.5); body.createFixture(new pl.Polygon([V(-w / 2, y + 1.84), V(w / 2, y + 1.84), V(0.24, y + 2.5), V(-0.24, y + 2.5)]), { ...f, density: 0.4 }); B(0.24, 0.3, 0, y + 2.8, 0.3); return 3; };
  KIND.mint6 = { mat: 'sugar', r: 0.3, x: 1 }; TOUGH.mint6 = 1;
  const FUSE = 1.9, JET = 2.3;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: where it stands. to: how far it can fall over, in degrees, to the right (more than 0) or to the left. o.cap: a lid is on it, until something knocks it off */
    cola6(x, y, to, o = {}) { b.put('cola6', x, y, { with: { cola6: { to: to * PI / 180, R: o.R || 11, x, y, bolted: o.bolted }, aim: 3, at2: [0, 0.2] } }); const i = b.last(), a = -to * PI / 180; b.bolt(i, -1, x, y + 0.8, { lo: o.bolted ? 0 : min(0, -a) - 0.01, hi: o.bolted ? 0 : max(0, -a) + 0.01 }); c.items[i].name = o.name; return i; },
    /* a mint on a string. The string is tied at the first point and runs over the others */
    mint6(x, y, string, pipe) { b.put('mint6', x, y); const i = b.last(); b.string5(string, pipe); return i; }
  }));
  SETS.push(s => {
    const L = s.items.filter(o => o.k === 'cola6'); if (!L.length) return null; s.colas = L; const M = s.items.filter(o => o.k === 'mint6');
    for (const o of L) { o.driven = 1; o.body.setAngularDamping(0.6); o.jet6 = 0; }
    const mouth = o => { const p = o.body.getWorldPoint(V(0, o.h / 2 + 0.1)), a = o.body.getAngle(); return [p.x, p.y, -sin(a), cos(a)]; };
    s.mouth6 = mouth;
    return t => {
      for (const o of L) {
        const a = o.body.getAngle(), w = o.body.getAngularVelocity(), to = -o.spec.cola6.to, I = o.body.getInertia(), over = abs(a) / abs(to);
        /* it stands until somebody means it, and then it goes all the way */
        if (o.spec.cola6.bolted) { o.body.setAngularVelocity(0); } else if (!o.tipT) { const K = o.bump6 && t - o.bump6.t < 0.05 && o.bump6.J > 4 && !(o.bump6.by.cut6) && t - o.bump6.by.touchT < 0.4 && o.bump6.by; for (const q of s.strings || []) if (q.cut && t - q.cut < 0.02) for (const b of s.bunnies) if (hypot(at(b).x - q.at[0], at(b).y - q.at[1]) < 1.5) b.cut6 = 1; if (over > 0.16 || K && at(K).y > o.y - 0.5 && sign(K.vx || 1) === sign(-to)) { o.tipT = t; swing(o, o.spec.cola6.x, o.spec.cola6.y + 0.8, sign(to) * 0.8); say(s, 'tip6', { x: o.x, y: o.y + 1, d: sign(-to) }); } else o.body.applyTorque(I * (-a * 60 - w * 9), true); }
        else if (over < 0.96) o.body.applyTorque(I * sign(to) * (abs(w) < 1.6 ? 9 : 0), true);
        const [x, y, dx, dy] = mouth(o);
        if (!o.mintT) for (const m of M) { if (m.dead || m.in6) continue; const p = m.body.getPosition(), v = m.body.getLinearVelocity(); if (hypot(p.x - x, p.y - y) < 0.5 && dy > 0.75 && v.y < 0.5 && m.body.getType() === 'dynamic') { m.in6 = 1; o.mintT = t; s.stat.minted = (s.stat.minted || 0) + 1; say(s, 'plop6', { x, y, secs: FUSE, id: o.id }); s.kill(m, null, true); wake(s); break; } }
        if (o.mintT && !o.jetT && t - o.mintT > FUSE) { o.jetT = t; say(s, 'geyser6', { x, y, dx, dy, id: o.id, secs: JET }); s.stat.jets = (s.stat.jets || 0) + 1; wake(s); }
        const q = o.jetT ? t - o.jetT : -1; o.jet6 = 0; if (q < 0 || q > JET) continue;
        /* the jet: how far it reaches, and who is in it */
        let R = min(o.spec.cola6.R * (q > JET - 0.4 ? (JET - q) / 0.4 : 1), q * 30); s.world.rayCast(V(x, y), V(x + dx * R, y + dy * R), (f, p, n, k) => { const u = f.getBody().getUserData(); if (!u || f.isSensor() || u === o || !(u.type === 'ground' || u.fixed && u.k === 'prop')) return -1; R = R * k; return k; }); o.jet6 = R;
        for (const l of [s.bots, s.items, s.bunnies]) for (const u of l) {
          if (u.dead || u.k === 'cola6' || u.fixed || u.still || u.sling || u.inside) continue; const p = u.body.getPosition(), X0 = p.x - x, Y0 = p.y - y, k = X0 * dx + Y0 * dy, d = abs(X0 * dy - Y0 * dx); if (k < 0.1 || k > R + 0.4 || d > 0.32 + k * 0.07 + (u.r || min(u.w, u.h) / 2)) continue;
          if (u.type === 'bot') { if (up(u) && sees(s, x, y, p.x, p.y)) { s.stat.sprayed = (s.stat.sprayed || 0) + 1; ko(s, u, 'soaked', 'spray6'); u.body.setLinearVelocity(V(dx * 9, dy * 9 + 1.5)); u.body.setAngularVelocity(-dx * 7); } continue; }
          if (u.k === 'mint6' && u.body.getType() === 'static') { const Q = (s.strings || []).find(z => z.o === u); if (Q && !Q.cut) s.cut5(Q, p.x, p.y + 0.3); }
          if (u.k === 'mint6') continue; const m = u.body.getMass(); u.body.setAwake(true); u.body.applyForceToCenter(V(dx * 60 * m / (1 + m * 0.25), dy * 60 * m / (1 + m * 0.25)), true);
        }
      }
    };
  });
  WAITS.push(s => (s.colas || []).some(o => o.mintT && !(o.jetT && s.t - o.jetT > JET + 0.2)) || (s.strings || []).some(q => q.o.k === 'mint6' && q.cut && s.t - q.cut < 1.5));

  /* ---------------- dirty pages, and the wind that carries them ----------------
     A rack lets go of one page at a time (somebody heavy shakes two out of it). A page comes down slowly, and every fan that is running shoves it along by just so much on its way past: the little one by one booth, the big one by two. Whoever is in the booth where it lands reads it, and that is more than he can take. A slow reader needs two.
     The fans can be switched while a page is still in the air */
  KIND.page6 = { mat: 'card', w: 0.86, h: 0.12, x: 1 }; TOUGH.page6 = 1;
  SWITCH.rack6 = SWITCH.pull6 = 1;
  const FALL = 1.55, BAND = 1.1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: where a page starts out. n: how many there are. gap: from one booth to the next. y0: the floor of the booths. who: one letter for each booth, r: somebody is in it, x: a shredder, -: nothing */
    pages6(x, y, n, gap, y0, who) { c.items[0].pages6 = { x, y, n, gap, y0, who }; return b; },
    rack6(x, y) { control(c, 'rack6', x, y, 0.8, 0.9); return b; },
    /* a fan, and the chain that switches it. push: by how many booths. on: running to begin with */
    fan6(y, push, on, px, py) { control(c, 'pull6', px, py, 0.8, 0.9, { fan6: { y, push, on: on ? 1 : 0 } }); return b; }
  }));
  X.press.rack6 = (s, o, t) => { const Q = s.pages6, b = Q && !(t - (o.pressT || -9) < 0.5) && presser(s, o); if (!b) return; o.pressT = t; s.stat.pressed = 1; const k = min(heavy(b) ? 2 : 1, Q.left); if (!k) { say(s, 'click6', { x: o.x, y: o.y }); return; } Q.left -= k; s.stat.racked6 = (s.stat.racked6 || 0) + 1; for (let i = 0; i < k; i++) Q.due.push({ t: t + 0.12 + i * 0.85, hit: s.stat.racked6 }); say(s, 'rack6', { x: o.x, y: o.y, n: Q.left }); };
  X.press.pull6 = (s, o, t) => { if (t - (o.pressT || -9) < 0.5 || !presser(s, o)) return; o.pressT = t; o.on6 = o.on6 ? 0 : 1; o.onT = t; s.stat.pressed = 1; s.stat.pulled = (s.stat.pulled || 0) + 1; say(s, 'pull6', { x: o.x, y: o.y, on: o.on6, big: o.spec.fan6.push }); };
  Object.assign(Sim.GOALS, { split6: { ok: s => !!s.stat.split6, say: () => 'Two pages from one hit, for two different readers' } });
  SETS.push(s => {
    const q = s.items.find(o => o.spec.pages6); if (!q) return null; const Q = s.pages6 = { ...q.spec.pages6, due: [], out: [], left: q.spec.pages6.n }, F = Q.fans = s.items.filter(o => o.style === 'pull6'); for (const f of F) f.on6 = f.spec.fan6.on;
    const near = i => s.bots.find(b => up(b) && abs(b.body.getPosition().x - (Q.x + i * Q.gap)) < Q.gap * 0.45); for (const b of s.bots) if (abs((b.x - Q.x) / Q.gap - Math.round((b.x - Q.x) / Q.gap)) < 0.2 && b.x > Q.x - 0.5 && abs(b.y - Q.y0) < 1) { b.safe6 = 1; b.read6 = 0; b.slow6 = b.k === 'max' ? 2 : 1; }
    return t => {
      for (let i = Q.due.length - 1; i >= 0; i--) if (t >= Q.due[i].t) { const hit6 = Q.due[i].hit; Q.due.splice(i, 1); const o = s.addItem({ k: 'page6', x: Q.x, y: Q.y, w: KIND.page6.w, h: KIND.page6.h, a: 0, seed: Q.out.length + 1 }); o.body.setType('kinematic'); bumps(o, 1, 0); o.air6 = t; o.hit6 = hit6; o.dx6 = Q.x; o.driven = 1; Q.out.push(o); say(s, 'page6', { x: Q.x, y: Q.y }); }
      for (const o of Q.out) {
        if (o.dead) continue; const p = o.body.getPosition(), k = t - o.air6;
        if (!o.at6) {
          let push = 0; o.blown6 = 0; for (const f of F) { const G = f.spec.fan6; if (abs(p.y - G.y) < BAND / 2 && f.on6) { push += G.push; o.blown6 = G.push; } } o.dx6 += push * Q.gap * FALL / BAND * STEP;
          const y = Q.y - k * FALL, sway = push ? 0 : 0.16 * sin(k * 4.2); drive(o, o.dx6 + sway, y, push ? -0.5 : 0.35 * cos(k * 4.2));
          if (y < Q.y0 + 0.75) { const i = Math.round((o.dx6 - Q.x) / Q.gap), b = near(i), w = Q.who[i] || '-'; o.at6 = t; o.booth6 = i; o.body.setLinearVelocity(V(0, 0)); o.body.setAngularVelocity(0); if (b) { o.reader6 = b; b.read6++; if (Q.out.some(q => q !== o && q.hit6 === o.hit6 && q.by6 !== undefined && q.by6 !== i)) s.stat.split6 = 1; o.by6 = i; s.stat.read6 = (s.stat.read6 || 0) + 1; say(s, 'read6', { x: b.x, y: b.y, id: b.id, more: b.read6 < b.slow6 }); if (b.read6 >= b.slow6) b.hotT = t; } else say(s, w === 'x' ? 'shred6' : 'waste6', { x: Q.x + i * Q.gap, y: Q.y0 + 0.6 }); }
        } else if (o.reader6) { const b = o.reader6; if (b.dead || b.out && t - b.outT > 0.3) { s.kill(o, null, true); continue; } const e = b.body.getPosition(); drive(o, e.x, e.y + 0.55 + (b.read6 > 1 ? 0.05 : 0), 0); } else if (t - o.at6 > (Q.who[o.booth6] === 'x' ? 0.8 : 3)) s.kill(o, null, true);
      }
      for (const b of s.bots) if (b.hotT && up(b) && t - b.hotT > 1.35) ko(s, b, 'smut', 'climax6');
    };
  });
  WAITS.push(s => !!(s.pages6 && (s.pages6.due.length || s.pages6.out.some(o => !o.dead && !o.at6) || s.bots.some(b => b.hotT && up(b)))));

  /* ---------------- a gramophone with three speeds ----------------
     45 makes them dance. 78 is so shrill that glass goes to pieces. 33 is the brown note, and nobody who hears it stays dry. Whoever is under glass, under a pillow or behind a pair of earmuffs hears nothing.
     The needle starts the record, and it plays for a while. The knob goes round, 45, 33, 78 and 45 again, one place for somebody light and two for somebody heavy, and it can be turned while the record is on */
  KIND.jar6 = { mat: 'glass', w: 1.5, h: 1.5, x: 1 }; KIND.pane6 = { mat: 'glass', w: 2.6, h: 0.16, x: 1 }; KIND.pillow6 = { mat: 'soft', w: 1.9, h: 0.7, x: 1 };
  TOUGH.jar6 = TOUGH.pane6 = TOUGH.pillow6 = 1; SWITCH.speed6 = SWITCH.needle6 = 1; const PLAY = 7;
  X.shape.jar6 = (body, f, w, h) => { const t = 0.07; body.createFixture(new pl.Box(w / 2, t, V(0, h / 2 - t)), f); for (const e of [-1, 1]) body.createFixture(new pl.Box(t, h / 2 - t, V(e * (w / 2 - t), -t)), f); return 1; };
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: the left side of the box it stands on. at: 0 for 45, 1 for 33, 2 for 78 */
    gramo6(x, at) { b.land('oak', [[x, 0], [x + 0.15, 2.6], [x + 3.05, 2.6], [x + 3.2, 0]]); control(c, 'speed6', x - 0.3, 1.45, 0.9, 1.1); control(c, 'needle6', x + 0.7, 3.5, 0.95, 1.0); c.items[0].gramo6 = { x, at }; return b; },
    jar6(x, y, kind, o) { b.bot(kind, x, y, o); b.put('jar6', x, y, { w: BOT[kind].w + 0.55, fixed: true }); return b; },
    pane6(x, y, w) { b.put('pane6', x, y, { w, fixed: true }); return y + 0.16; },
    /* earmuffs for the robot made last */
    deaf6() { c.bots[c.bots.length - 1].deaf6 = 1; return b; }
  }));
  X.press.speed6 = (s, o, t) => { const Q = s.gramo6, b = Q && !(t - (o.pressT || -9) < 0.5) && presser(s, o); if (!b) return; o.pressT = t; Q.at = (Q.at + (heavy(b) ? 2 : 1)) % 3; Q.setT = t; s.stat.pressed = 1; say(s, 'speed6', { x: o.x, y: o.y, n: Q.at, on: !!Q.playT }); };
  X.press.needle6 = (s, o, t) => { const Q = s.gramo6; if (!Q || t - (o.pressT || -9) < 0.8 || !presser(s, o)) return; o.pressT = t; Q.playT = t; Q.setT = t; s.stat.pressed = 1; s.stat.played = (s.stat.played || 0) + 1; say(s, 'needle6', { x: o.x, y: o.y, n: Q.at }); };
  SETS.push(s => {
    const q = s.items.find(o => o.spec.gramo6); if (!q) return null; const Q = s.gramo6 = { ...q.spec.gramo6, playT: 0, setT: 0 }, J = s.items.filter(o => o.k === 'jar6'), P = s.items.filter(o => o.k === 'pillow6'), G = s.items.filter(o => o.k === 'pane6' || o.k === 'jar6'); s.deaf6 = [];
    for (const b of s.bots) { b.safe6 = 1; if (b.spec.deaf6) b.muffs6 = 1; }
    /* can he hear it? */
    const hears = b => { const p = b.body.getPosition(); if (b.muffs6) return false; if (J.some(o => !o.dead && abs(o.x - p.x) < o.w / 2 && abs(o.y - p.y) < o.h)) return false; if (P.some(o => { if (o.dead) return false; const u = o.body.getPosition(); return abs(u.x - p.x) < 1.15 && u.y - p.y > -0.1 && u.y - p.y < 1; })) return false; return true; }; s.hears6 = hears;
    return t => {
      for (const o of s.items) if (o.k === 'bowling' && !o.dead) { const v = o.body.getLinearVelocity(); if ((o.was6 || 0) > 2) touching(o, b => { if (b.type === 'bot' && up(b)) ko(s, b, 'crushed', 'flat6'); }); o.was6 = hypot(v.x, v.y); }
      for (const o of P) if (!o.dead && !o.muffT) touching(o, b => { if (b.type === 'bot' && up(b) && !o.muffT) { o.muffT = t; const p = at(b); say(s, 'muff6', { x: p.x, y: p.y, id: b.id }); } });
      if (!Q.playT) return; const k = t - Q.setT; if (t - Q.playT > PLAY) { Q.playT = 0; say(s, 'stop6', { x: Q.x + 1.6, y: 3 }); return; } if (k < 0.45) return;
      if (!Q.say || Q.say !== Q.setT) { Q.say = Q.setT; say(s, 'tune6', { x: Q.x + 3, y: 6, n: Q.at, secs: PLAY - (t - Q.playT) }); }
      if (Q.at === 2 && k > 0.8) { const o = G.find(o => !o.dead && k > 0.8 + 0.13 * G.indexOf(o)); if (o) { say(s, 'shrill6', { x: o.x, y: o.y, w: o.w }); s.stat.shattered = (s.stat.shattered || 0) + 1; o.fixed = false; s.kill(o, null); wake(s); } }
      if (Q.at === 1 && k > 0.75) { const b = s.bots.find(b => up(b) && hears(b) && !(b.waitT > t)); if (b && t - (Q.lastT || -9) > 0.28) { Q.lastT = t; ko(s, b, 'browned', 'brown6'); s.stat.browned = (s.stat.browned || 0) + 1; } }
    };
  });
  WAITS.push(s => !!(s.gramo6 && s.gramo6.playT && s.t - s.gramo6.playT < PLAY + 0.3));

  /* ---------------- washing on a line, and the wringer at the end of it ----------------
     Every turn of the crank brings everything on the line one place nearer to the wringer, two if somebody heavy does it. Whoever is still in his pants when they get there is wrung out with them. Iron does not go through a wringer: it stops the whole thing for good. But it hangs on a string, and strings can be cut */
  KIND.iron6 = { mat: 'iron', w: 1.15, h: 0.8, x: 1 }; TOUGH.iron6 = 1; SWITCH.crank6 = 1; const RUN = 2.1;
  X.shape.iron6 = (body, f, w, h) => { const x = w / 2, y = h / 2; body.createFixture(new pl.Polygon([V(-x, -y), V(x, -y), V(x, -y + 0.16), V(x * 0.5, y * 0.4), V(-x * 0.7, y * 0.4), V(-x, -y + 0.3)]), { ...f, density: 2.2 }); body.createFixture(new pl.Box(x * 0.6, 0.08, V(0, y - 0.08)), { ...f, density: 1 }); return 1; };
  TOOLS.push((b, c) => Object.assign(b, {
    /* x: the crank at the left end. y: the line. end: where the wringer is. L: what hangs on it, [kind, how many places it still has to go] */
    line6(x, y, end, gap, L, o = {}) {
      control(c, 'crank6', x, y, 1.5, 1.5); const M = []; for (const [k, n] of L) { const u = end - n * gap; if (k === 'iron') { b.put('iron6', u, y - 2.1, { with: { aim: 3, at2: [0, 1.1] } }); M.push({ i: c.items.length - 1, n }); } else { b.bot(k, u, y - 1.75); M.push({ b: c.bots.length - 1, n }); } }
      c.items[0].line6 = { x, y, end, gap, M }; return b;
    }
  }));
  X.press.crank6 = (s, o, t) => { const Q = s.line6, b = Q && !(t - (o.pressT || -9) < 0.4) && presser(s, o); if (!b) return; o.pressT = t; s.stat.pressed = 1; if (Q.jamT) { say(s, 'click6', { x: o.x, y: o.y }); return; } const n = heavy(b) ? 2 : 1; Q.to += n; say(s, 'crank6', { x: o.x, y: o.y, n }); };
  SETS.push(s => {
    const q = s.items.find(o => o.spec.line6); if (!q) return null; const Q = s.line6 = { ...q.spec.line6, at: 0, to: 0, jamT: 0, flat: [] }, all = [...s.items, ...s.bots];
    Q.hung = Q.M.map(m => { const o = m.i !== undefined ? s.items[m.i] : s.bots[m.b]; o.hung6 = m.n; o.body.setType('kinematic'); o.driven = 1; o.y6 = o.y; if (o.type === 'bot') { o.safe6 = 1; bumps(o, 2, 65535); } return o; });
    for (const b of s.bots) if (!Q.hung.includes(b)) b.safe6 = 1;
    return t => {
      const was = Q.at; if (!Q.jamT && Q.at < Q.to) Q.at = min(Q.to, Q.at + RUN / Q.gap * STEP); Q.v = (Q.at - was) / STEP; const go = Q.at !== was;
      for (const o of Q.hung) {
        if (o.dead || o.down6 || o.out) continue; const x = Q.end - (o.hung6 - Q.at) * Q.gap, p = o.body.getPosition(), sw = 0.09 * sin(t * 2.3 + o.id) + (go ? -0.16 : 0); o.sw6 = (o.sw6 || 0) + (sw - (o.sw6 || 0)) * 0.03; drive(o, x + o.sw6 * 1.2, o.y6, o.sw6 * 0.5);
        if (o.k === 'iron6') {
          for (const b of s.bunnies) { if (b.sling || b.dead || b.snip6 || pace(b) < 3.4) continue; const e = b.body.getPosition(); if (abs(e.x - x) < b.r * 1.05 && e.y > p.y + 0.3 && e.y < Q.y + b.r * 0.5) { b.snip6 = 1; o.down6 = t; ghost(o); o.body.setType('dynamic'); o.body.setAwake(true); o.body.setLinearVelocity(V(Q.v * Q.gap * 0.3, 0)); s.stat.cut = (s.stat.cut || 0) + 1; say(s, 'snap', { x, y: Q.y - 0.6 }); say(s, 'drop6', { x, y: p.y }); break; } }
          if (!o.down6 && x > Q.end - 0.6 && !Q.jamT) { Q.jamT = t; Q.to = Q.at; say(s, 'jam6', { x: Q.end, y: Q.y - 1 }); }
        } else if (x > Q.end - 0.35) { Q.flat.push({ k: o.k, t }); s.stat.wrung = (s.stat.wrung || 0) + 1; o.body.setType('dynamic'); bumps(o, 1, 0); o.body.setGravityScale(0); ko(s, o, 'wrung', 'wring6'); o.body.setLinearVelocity(V(1.6, 0)); o.wrungT = t; }
      }
      for (const o of Q.hung) if (o.k === 'iron6' && o.down6 && !o.dead) { const v = o.body.getLinearVelocity(); if ((o.was6 || 0) > 3) touching(o, b => { if (b.type === 'bot' && up(b) && !b.hung6) ko(s, b, 'ironed', 'press6'); }); o.was6 = hypot(v.x, v.y); }
    };
  });
  WAITS.push(s => !!(s.line6 && (!s.line6.jamT && s.line6.at < s.line6.to || s.line6.hung.some(o => o.down6 && s.t - o.down6 < 1.5))));

  /* ---------------- everybody tied to somebody ----------------
     Robots tied to one another, and to their baggage, with pantyhose. Whatever goes over an edge takes the next one with it as soon as the hose is taut, and he takes the one after him. Any bunny who flies through a hose at speed cuts it, and whoever is behind the cut stays where he is */
  KIND.bag6 = { mat: 'iron', w: 1.4, h: 1.0, x: 1 }; KIND.rad6 = { mat: 'iron', w: 0.7, h: 1.0, x: 1 }; TOUGH.bag6 = TOUGH.rad6 = 1;
  X.shape.bag6 = (body, f, w, h, s) => { body.createFixture(new pl.Box(w / 2 - 0.01, h / 2 - 0.01), { ...f, density: s.load6 || 3, friction: s.grip6 === undefined ? 0.6 : s.grip6 }); return 1; };
  TOOLS.push((b, c) => Object.assign(b, {
    /* a suitcase. load: how heavy it is. grip: how well it stands (wheels: next to nothing) */
    bag6(x, y, load, grip, o = {}) { b.put('bag6', x, y, { w: o.w, h: o.h, with: { load6: load, grip6: grip, aim: o.aim === undefined ? 3 : o.aim } }); return c.items.length - 1; },
    /* a radiator. Whoever is tied to that is going nowhere */
    rad6(x, y) { b.put('rad6', x, y, { fixed: true }); return c.items.length - 1; },
    /* hangs the thing made at i from a hook. free: between which heights the hose can be cut, the rest of it is chain */
    hook6(i, x, y, free) { const q = c.items[i]; (c.items[0].chain6 = c.items[0].chain6 || { L: [], corners: [] }).L.push({ a: { i }, hook: [x, y], len: hypot(q.x - x, q.y + q.h / 2 - y), free }); return b; },
    /* ties a row together, from left to right: numbers are things (what bag6 gives back), the rest are robots standing at that x, [kind, x, y]. slack: how much longer than the distance each hose is. corners: the edges a hose lies over, for the picture */
    chain6(row, slack, corners) {
      const R = row.map(q => { if (typeof q === 'number') return { i: q }; b.bot(q[0], q[1], q[2], { hpk: 9 }); return { b: c.bots.length - 1 }; }), at = r => r.i !== undefined ? c.items[r.i] : c.bots[r.b]; const L = []; for (let i = 0; i + 1 < R.length; i++) { const p = at(R[i]), q = at(R[i + 1]); L.push({ a: R[i], b: R[i + 1], len: hypot(p.x - q.x, p.y - q.y) + (Array.isArray(slack) ? slack[i] : slack) }); }
      const C = c.items[0].chain6 = c.items[0].chain6 || { L: [], corners: [] }; C.L.push(...L); C.corners.push(...(corners || [])); return b;
    }
  }));
  SETS.push(s => {
    const q = s.items.find(o => o.spec.chain6); if (!q) return null; const of = r => r.i !== undefined ? s.items[r.i] : s.bots[r.b], C = q.spec.chain6;
    s.hoses = C.L.map(l => { if (l.hook) { const a = of(l.a); return { a, b: { body: s.floor, dead: false, w: 0, hook: l.hook }, hook: l.hook, free: l.free, len: l.len, cut: 0, j: s.world.createJoint(new pl.RopeJoint({ maxLength: l.len, localAnchorA: V(0, a.h / 2), localAnchorB: V(...l.hook), collideConnected: true }, a.body, s.floor)) }; } const a = of(l.a), b = of(l.b); return { a, b, len: l.len, cut: 0, j: s.world.createJoint(new pl.RopeJoint({ maxLength: l.len, localAnchorA: V(0, 0), localAnchorB: V(0, 0), collideConnected: true }, a.body, b.body)) }; }); s.corners6 = C.corners;
    for (const h of s.hoses) for (const o of [h.a, h.b]) { if (o.type === 'bot') o.tied6 = o.y; else if (o.k === 'bag6') { o.body.setAngularDamping(2.5); o.driven = 1; if (h.hook) o.body.setLinearDamping(3); } }
    /* where a hose runs: over the edges it lies on, with a bit of a belly when it is slack */
    s.hose6 = h => {
      const p = h.hook ? h.a.body.getWorldPoint(V(0, h.a.h / 2)) : h.a.body.getPosition(), q = h.hook ? { x: h.hook[0], y: h.hook[1] } : h.b.body.getPosition(), L = [[p.x, p.y]], d = hypot(p.x - q.x, p.y - q.y), lo = min(p.x, q.x), hi = max(p.x, q.x);
      if (!h.hook) for (const [x, y] of (s.corners6 || []).slice().sort((m, n) => (m[0] - n[0]) * (p.x < q.x ? 1 : -1))) if (x > lo + 0.1 && x < hi - 0.1 && p.y + (q.y - p.y) * (x - p.x) / (q.x - p.x) < y + 0.06 && max(p.y, q.y) > y - 0.1) L.push([x, y + 0.06]);
      if (L.length === 1 && !h.hook && d < h.len - 0.04) L.push([(p.x + q.x) / 2, (p.y + q.y) / 2 - min(0.25, Math.sqrt(h.len * h.len - d * d) * 0.3)]); L.push([q.x, q.y]); return L;
    };
    return t => {
      for (const h of s.hoses) {
        if (h.cut) continue; if (h.a.dead || h.b.dead) { h.cut = t; h.at = null; continue; }
        const p = h.hook ? h.a.body.getWorldPoint(V(0, h.a.h / 2)) : h.a.body.getPosition(), q = h.hook ? { x: h.hook[0], y: h.hook[1] } : h.b.body.getPosition(), d = hypot(p.x - q.x, p.y - q.y), taut = d > h.len - 0.03; if (taut && !h.hook && !h.taut && t - (h.tautT || -9) > 0.4) { h.tautT = t; const v = h.a.body.getLinearVelocity(), u = h.b.body.getLinearVelocity(), z = hypot(v.x - u.x, v.y - u.y); if (z > 1.2 || hypot(v.x, v.y) + hypot(u.x, u.y) > 3) say(s, 'twang6', { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, v: z }); } h.taut = taut;
        /* it sags when it is slack, and that is where it is cut */
        const P = s.hose6(h);
        for (const b of s.bunnies) { if (b.sling || b.dead || pace(b) < 3.4) continue; const e = b.body.getPosition(); let hit = null; for (let i = 1; i < P.length; i++) { const A = P[i - 1], B = P[i], dx = B[0] - A[0], dy = B[1] - A[1], k = clamp(((e.x - A[0]) * dx + (e.y - A[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1), x = A[0] + dx * k, y = A[1] + dy * k; if (hypot(x - e.x, y - e.y) < b.r * 0.7 && !(h.free && (y < h.free[0] || y > h.free[1]))) hit = [x, y]; } if (!hit) continue; if (hypot(hit[0] - p.x, hit[1] - p.y) < (h.a.w || 1) * 0.5 || hypot(hit[0] - q.x, hit[1] - q.y) < (h.b.w || 1) * 0.5) continue; h.cut = t; h.at = hit; s.world.destroyJoint(h.j); if (b.touchT < 0) s.firstTouch(b); if (h.hook) h.a.body.setLinearDamping(0); s.stat.cut = (s.stat.cut || 0) + 1; say(s, 'snap', { x: hit[0], y: hit[1] }); wake(s); break; }
      }
      for (const b of s.bots) if (b.tied6 && up(b)) { const p = b.body.getPosition(), v = b.body.getLinearVelocity(), z = hypot(v.x, v.y); if (b.tied6 - p.y > 1.6 && (b.was6 || 0) > 3) touching(b, u => { if (up(b) && (u.type === 'ground' || u.fixed || u.k === 'bag6' || u.type === 'bot')) { s.stat.dragged = (s.stat.dragged || 0) + 1; ko(s, b, 'dragged', 'drag6'); } }); b.was6 = z; }
      for (const o of s.items) if (o.k === 'bag6' && !o.dead) { const v = o.body.getLinearVelocity(), z = hypot(v.x, v.y); if ((o.was6 || 0) > 3.5) touching(o, b => { if (b.type === 'bot' && up(b)) ko(s, b, 'crushed', 'flat6'); else if ((b.type === 'ground' || b.fixed) && t - (o.thudT || -9) > 0.6) { o.thudT = t; say(s, 'bag6', { x: o.x, y: o.y - o.h / 2 }); } }); o.was6 = z; }
    };
  });
  WAITS.push(s => (s.hoses || []).some(h => !h.cut && !h.hook && !h.a.dead && !h.b.dead && hypot(h.a.body.getLinearVelocity().x, h.a.body.getLinearVelocity().y) + hypot(h.b.body.getLinearVelocity().x, h.b.body.getLinearVelocity().y) > 0.8));

  /* ---------------- a lamp, what it runs, and what gets in the light ----------------
     Every solar cell gets a beam of its own from the lamp. As long as it is lit, whatever is wired to it has power: a bubble that nothing gets through, or a magnet with a rock on it. Whatever gets in between puts out that one cell. A magnet that loses its power for a moment has lost its rock for good, a bubble comes back.
     A whoopee cushion marked gas lets go of a cloud. It climbs slowly, swells on its way up, and blocks one beam after another */
  KIND.rock6 = { mat: 'bowl', r: 0.85, x: 1 }; KIND.dome6 = { mat: 'iron', w: 4, h: 2, x: 1 }; TOUGH.rock6 = TOUGH.dome6 = 1;
  X.shape.dome6 = (body, f, w, h) => { const R = w / 2, n = 14, P = []; for (let i = 0; i <= n; i++) { const a = PI * i / n; P.push(V(cos(a) * R, sin(a) * h - h / 2)); } body.createFixture(new pl.Chain(P, false), { ...f, density: 0, friction: 0.2, restitution: 0.45 }); return 1; };
  const LAG = 0.16, GASLIFE = 10;
  TOOLS.push((b, c) => Object.assign(b, {
    things6: () => c.items,
    sun6(x, y) { c.items[0].sun6 = { x, y }; return b; },
    /* a cell on its stand. wire: the letter of what it runs */
    cell6(x, y, wire) { b.put('prop', x, y, { w: 1.1, h: 0.3, fixed: true, style: 'cell6', with: { wire6: wire } }); return b; },
    dome6(x, y, R, wire) { b.put('dome6', x, y, { w: R * 2, h: R * 0.95, fixed: true, with: { wire6: wire } }); return b; },
    /* a magnet up on a beam at height y, and the rock on it */
    crane6(x, y, wire, r) { b.put('rock6', x, y - (r || 0.85) * 2, { w: (r || 0.85) * 2, h: (r || 0.85) * 2, with: { wire6: wire, top6: y } }); return b; }
  }));
  SETS.push(s => {
    const q = s.items.find(o => o.spec.sun6); if (!q) return null; const S = s.sun6 = { ...q.spec.sun6 }, C = s.items.filter(o => o.style === 'cell6'), D = s.items.filter(o => o.k === 'dome6'), R = s.items.filter(o => o.k === 'rock6'), W = s.items.filter(o => o.k === 'whoop' && o.spec.gas6); s.cells6 = C; s.clouds6 = [];
    for (const o of C) { o.lit6 = 1; o.offT = 0; } for (const o of R) { o.held6 = 1; o.body.setType('static'); } for (const o of D) { o.on6 = 1; for (const b of s.bots) if (hypot(b.x - o.x, b.y - (o.y - o.h / 2)) < o.w / 2) { b.safe6 = 1; b.dome6 = o; } }
    const seg = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, k = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); return hypot(ax + dx * k - px, ay + dy * k - py); };
    return t => {
      for (const o of W) if (o.pressT && o.gasT !== o.pressT) { o.gasT = o.pressT; s.clouds6.push({ x: o.neck[0], y: o.neck[1], t0: t, r: 0.3, id: s.clouds6.length }); say(s, 'gas6', { x: o.neck[0], y: o.neck[1] }); for (const b of s.bots) { const p = b.body.getPosition(); if (up(b) && abs(p.x - o.x) < o.w / 2 && p.y > o.y && p.y < o.y + 1.4) { ko(s, b, 'blown', 'blown6'); b.body.setLinearVelocity(V(-1.5, 7)); b.body.setAngularVelocity(8); } } }
      for (const c of s.clouds6) {
        const k = t - c.t0; c.r = (0.35 + 0.8 * min(1, k / 2.2)) * (k > GASLIFE - 1 ? max(0, GASLIFE - k) : 1); c.vy = (c.vy || 0) + ((k < 0.5 ? 2.1 : 1.7) - (c.vy || 0)) * 0.02; c.vx = (c.vx || 0) * 0.992; c.x += (c.vx + 0.05) * STEP; c.y += c.vy * STEP;
        /* a sneeze blows it about */
        for (const b of s.bunnies) if (b.k === 'achoo' && b.powT && t - b.powT < 0.05) { const p = b.body.getPosition(), dx = c.x - p.x, dy = c.y - p.y, d = hypot(dx, dy) || 1; if (d < 4.5) { c.vx += dx / d * 0.5; c.vy += dy / d * 0.5; } }
      }
      while (s.clouds6.length && t - s.clouds6[0].t0 > GASLIFE) s.clouds6.shift();
      for (const o of C) {
        let by = null; for (const c of s.clouds6) if (seg(c.x, c.y, S.x, S.y, o.x, o.y + 0.2) < c.r * 0.88) by = by || { gas: 1 };
        for (const l of [s.bunnies, s.items]) for (const u of l) { if (u.dead || u.fixed || u.still || u.sling || u.held6 || u === o) continue; const p = u.body.getPosition(); if (seg(p.x, p.y, S.x, S.y, o.x, o.y + 0.2) < (u.r || min(u.w, u.h) / 2) * 0.8) by = by || { u }; }
        if (by) { o.offT = o.offT || t; o.onT = 0; } else { o.offT = 0; o.onT = o.onT || t; }
        const lit = o.lit6 ? !(o.offT && t - o.offT > LAG) : !!(o.onT && t - o.onT > LAG); if (lit === !!o.lit6) continue; o.lit6 = lit ? 1 : 0; say(s, lit ? 'dawn6' : 'dusk6', { x: o.x, y: o.y, wire: o.spec.wire6 }); if (!lit) s.stat.eclipsed = (s.stat.eclipsed || 0) + 1;
        for (const d of D) if (d.spec.wire6 === o.spec.wire6) { d.want6 = lit; }
        if (!lit) for (const r of R) if (r.spec.wire6 === o.spec.wire6 && r.held6) { r.held6 = 0; r.dropT = t; r.body.setType('dynamic'); r.body.setAwake(true); say(s, 'letgo6', { x: r.x, y: r.y + r.r }); }
      }
      for (const d of D) if (d.want6 !== undefined && !!d.on6 !== !!d.want6) {
        const rim = d.want6 && [...s.items, ...s.bunnies].some(u => { if (u.dead || u.fixed || u.still) return false; const p = u.body.getPosition(), k = hypot(p.x - d.x, p.y - (d.y - d.h / 2)); return p.y > d.y - d.h / 2 - 0.2 && abs(k - d.w / 2) < (u.r || 0.4) + 0.1; }); if (rim) continue; d.on6 = d.want6 ? 1 : 0; bumps(d, 1, d.on6 ? 65535 : 0); say(s, d.on6 ? 'domeon6' : 'domeoff6', { x: d.x, y: d.y, r: d.w / 2 });
      }
      for (const r of R) if (!r.held6 && !r.dead) { const v = r.body.getLinearVelocity(), z = hypot(v.x, v.y), p = r.body.getPosition(); if ((r.was6 || 0) > 3 && z < r.was6 - 1.5) for (const b of s.bots.slice()) { const e = b.body.getPosition(); if (up(b) && b.dome6 && !b.dome6.on6 && abs(p.x - b.dome6.x) < b.dome6.w / 2 - 0.55) { ko(s, b, 'crushed', 'flat6'); b.body.applyLinearImpulse(V((e.x - p.x) * 0.4, 1.4), e, true); } } if ((r.was6 || 0) > 3 && z < r.was6 - 1.5 && t - (r.boomT || -9) > 0.6) { r.boomT = t; say(s, D.some(d => d.on6 && hypot(p.x - d.x, p.y - (d.y - d.h / 2)) < d.w / 2 + r.r + 0.4) ? 'bonk6' : 'boom6', { x: p.x, y: p.y - r.r }); } r.was6 = z; }
    };
  });
  WAITS.push(s => !!(s.sun6 && (s.clouds6.some(c => c.y < s.sun6.y + 1) && s.bots.some(up) || s.items.some(o => o.k === 'rock6' && o.dropT && s.t - o.dropT < 3.5))));

  /* ---------------- a board that lies on one side or the other, and something that makes it buzz ----------------
     Nobody on a slope like this moves by himself. But as long as it buzzes everybody on it creeps downhill, and off the end. The button gives it a couple of seconds. A spark right beside the thing shorts it out, and then it won't stop for a good long while.
     Somebody heavy who comes down on the end that is up turns the board over to the other side */
  KIND.board6 = { mat: 'iron', w: 8, h: 0.24, x: 1 }; TOUGH.board6 = 1; SWITCH.buzz6 = 1; const BUZZ = 1.6, BERSERK = 9, CREEP = 1.7;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x, y: the middle of it. side: which end is down, -1 or 1. tilt: how steep, in degrees. who: [kind, how far from the middle] */
    board6(x, y, w, side, tilt, who) { const a = -side * tilt * PI / 180; b.lay('board6', x, y, a, { w, h: 0.24 }); const i = c.items.length - 1; Object.assign(c.items[i], { board6: { x, y, side, tilt: tilt * PI / 180 }, aim: 3, at2: [-side * w * 0.4, 0] }); for (const [k, d] of who) { b.bot(k, x + d * cos(a) - 0.13 * sin(a), y + d * sin(a) + 0.13 * cos(a) + 0.01, { a, hpk: 3 }); c.bots[c.bots.length - 1].board6 = 1; } return i; },
    /* the thing itself, lying on a shelf at x, y, and its button */
    buzz6(x, y, px, py) { c.items[0].buzz6 = { x, y }; control(c, 'buzz6', px, py, 0.8, 0.9); return b; }
  }));
  X.press.buzz6 = (s, o, t) => { const Q = s.buzz6; if (!Q || t - (o.pressT || -9) < 0.6 || !presser(s, o)) return; o.pressT = t; s.stat.pressed = 1; if (Q.wild) return; Q.on = max(Q.on, t + BUZZ); say(s, 'buzz6', { x: Q.x, y: Q.y, bx: o.x, by: o.y, secs: BUZZ }); wake(s); };
  SETS.push(s => {
    const q = s.items.find(o => o.spec.buzz6); if (!q) return null; const Q = s.buzz6 = { ...q.spec.buzz6, on: 0, wild: 0 }, L = s.items.filter(o => o.k === 'board6'); for (const o of L) { o.body.setType('kinematic'); o.driven = 1; o.side6 = o.spec.board6.side; } for (const b of s.bots) if (b.spec.board6) { b.y06 = b.y; b.safe6 = 1; b.body.setAngularDamping(3); }
    return t => {
      for (const b of s.bunnies) if (b.k === 'zip' && b.powT && t - b.powT < 0.03 && !Q.wild && hypot(at(b).x - Q.x, at(b).y - Q.y) < 3.4) { Q.wild = t; Q.on = t + BERSERK; s.stat.shorted = 1; say(s, 'short6', { x: Q.x, y: Q.y, secs: BERSERK }); wake(s); }
      const on = t < Q.on; if (Q.was && !on) say(s, 'limp6', { x: Q.x, y: Q.y }); Q.was = on;
      for (const o of L) {
        const G = o.spec.board6, h = o.bump6; if (h && t - h.t < 0.05 && heavy(h.by) && (at(h.by).x - G.x) * -o.side6 > o.w * 0.27 && !h.by.turned6 && !(t - (o.turnT || -9) < 0.8) && h.J > 5) { h.by.turned6 = 1; o.side6 = -o.side6; o.turnT = t; s.stat.turned = (s.stat.turned || 0) + 1; say(s, 'tilt6', { x: G.x + o.side6 * o.w * 0.4, y: G.y, d: o.side6 }); wake(s); }
        const a = o.body.getAngle(), to = -o.side6 * G.tilt, d = to - a, w = abs(d) < 0.002 ? d / STEP : sign(d) * min(1.1, abs(d) * 9 + 0.08); o.body.setLinearVelocity(V(0, 0)); o.body.setAngularVelocity(w);
      }
      for (const l of [s.bots, s.items]) for (const u of l) {
        if (u.dead || u.fixed || u.driven || u.still || u.type === 'bot' && !u.spec.board6) continue; let O = null, G = false; touching(u, k => { if (k.k === 'board6') O = k; else if (k.type === 'ground' || k.fixed) G = true; }); const v = u.body.getLinearVelocity(), p = u.body.getPosition();
        if (O && !(u.type === 'bot' && u.out)) { const a = O.body.getAngle(), dn = -sign(a), c1 = cos(a) * dn, s1 = sin(a) * dn; if (on && !(t - (O.turnT || -9) < 0.5)) { u.body.setAwake(true); const z = v.x * c1 + v.y * s1; if (z < CREEP) { const n = min(CREEP - z, 0.35); u.body.setLinearVelocity(V(v.x + c1 * n, v.y + s1 * n)); } } else if (hypot(v.x, v.y) < 1.2 && t - (O.turnT || -9) > 0.1) u.body.setLinearVelocity(V(v.x * 0.86, v.y * 0.98)); }
        if (u.type === 'bot' && up(u) && G && p.y >= 1.1 && u.y06 - p.y > 2 && !u.pitT) { u.pitT = t; say(s, 'pit6', { x: p.x, y: p.y, id: u.id }); }
        /* a long way down */
        if (u.type === 'bot' && up(u) && G && p.y < 1.1 && u.y06 - p.y > 2.4) { s.stat.shaken = (s.stat.shaken || 0) + 1; ko(s, u, 'shaken', 'drop66'); }
      }
    };
  });
  WAITS.push(s => !!(s.buzz6 && s.t < s.buzz6.on));

  /* ---------------- a vending machine ----------------
     One button for each thing in there. Things drop into the tray, and the robots in the tray come running for whatever they like to eat, and stand around it until it is gone. A tin of beans goes off when it lands, and takes everybody who is standing there. But the beans have a way of getting stuck, and then only a good thump gets them down. Somebody heavy who hits the machine anywhere at all is a thump, and no more than that */
  KIND.snack6 = { mat: 'iron', w: 0.8, h: 1.0, x: 1 }; TOUGH.snack6 = 1; SWITCH.vend6 = 1; const MUNCH = 4, SPLASH = 1.25;
  TOOLS.push((b, c) => Object.assign(b, {
    /* x0, x1: the machine. h: how high. slots: [button letter, x, y, what, stuck], button heights from the top. who: [kind, x, what he likes] */
    vend6(x0, x1, h, slots, buttons, who) {
      b.land('tin', [[x0, 0], [x0, h], [x1, h], [x1, 0], [x1 - 0.35, 0], [x1 - 0.35, h - 0.35], [x0 + 0.35, h - 0.35], [x0 + 0.35, 0]]); c.items[c.items.length - 1].vendbox6 = 1; c.items[0].vend6 = { x0, x1, h };
      buttons.forEach(([k, y]) => control(c, 'vend6', x0 - 0.3, y, 0.7, 0.8, { by: k })); for (const [k, x, y, what, stuck] of slots) { b.put('snack6', x, y, { with: { snack6: what, by: k, stuck: stuck ? 1 : 0 } }); }
      for (const [k, x, likes] of who) { b.bot(k, x, 0); c.bots[c.bots.length - 1].likes6 = likes; } return b;
    }
  }));
  X.press.vend6 = (s, o, t) => {
    const Q = s.vend6; if (!Q || t - (o.pressT || -9) < 0.5) return; const b = presser(s, o); if (!b) return; if (heavy(b)) return; o.pressT = t; s.stat.pressed = 1; const n = Q.snacks.find(q => !q.dead && !q.goT && q.spec.by === o.spec.by); say(s, 'vend6', { x: o.x, y: o.y, by: o.spec.by, empty: !n }); if (n) { n.goT = t; o.sold = 1; }
  };
  SETS.push(s => {
    const q = s.items.find(o => o.spec.vend6); if (!q) return null; const Q = s.vend6 = { ...q.spec.vend6, snacks: s.items.filter(o => o.k === 'snack6'), box: s.items.find(o => o.spec.vendbox6), thumpT: -9 };
    for (const o of Q.snacks) { o.driven = 1; o.body.setType('static'); bumps(o, 4, 0); } for (const b of s.bots) if (b.spec.likes6) { b.safe6 = 1; b.home6 = b.x; b.roam6 = 1; bumps(b, 2, 65535 & ~2 & ~4); }
    const thump = (t, x, y) => { if (t - Q.thumpT < 0.6) return; Q.thumpT = t; s.stat.thumped = (s.stat.thumped || 0) + 1; say(s, 'thump6', { x, y }); };
    return t => {
      for (const b of s.bunnies) if (heavy(b) && !b.thump6 && pace(b) > 6) touching(b, u => { if (u === Q.box && !b.thump6) { b.thump6 = 1; const p = at(b); thump(t, p.x, p.y); } });
      for (const o of Q.snacks) {
        if (o.dead || !o.goT) continue; const k = t - o.goT, h0 = o.spec.y;
        if (!o.fallT) {
          if (o.spec.stuck && !o.stuckT && k > 0.55) { o.stuckT = t; say(s, 'stuck6', { x: o.x, y: h0 }); }
          if (o.stuckT) { o.body.setTransform(V(o.spec.x + 0.12, h0 - 0.34), -0.42 + 0.05 * sin(t * 5) * max(0, 1 - (t - o.stuckT) / 1.5)); if (t - Q.thumpT < 0.05) o.fallT = t; } else { o.body.setTransform(V(o.spec.x, h0), 0.09 * sin(k * 26)); if (k > 0.55) o.fallT = t; }
          if (o.fallT) { o.body.setType('dynamic'); bumps(o, 4, 1); o.body.setAwake(true); o.body.setAngularVelocity(o.stuckT ? -1.4 : 0.6); say(s, 'fall6', { x: o.x, y: h0 }); } continue;
        }
        const p = at(o); if (!o.landT && t - o.fallT > 0.15) { let hit = false; touching(o, u => { if (u.type === 'ground' || u.fixed) hit = true; }); if (hit || p.y < 1.0) { o.landT = t; const X0 = p.x; if (o.spec.snack6 === 'beans') { say(s, 'beans6', { x: X0, y: 0.5 }); let n = 0; for (const b of s.bots.slice()) { const e = at(b); if (up(b) && b.roam6 && abs(e.x - X0) < SPLASH) { n++; ko(s, b, 'beaned', 'splash6'); b.body.setLinearVelocity(V((e.x - X0) * 2.4, 3.5)); b.body.setAngularVelocity((X0 - e.x) * 4); } } s.stat.beaned = max(s.stat.beaned || 0, n); s.kill(o, null, true); for (const u of s.bots) if (up(u) && u.roam6) u.scareT = t; } else { say(s, 'treat6', { x: X0, y: 0.6, what: o.spec.snack6 }); } } }
        if (!o.dead && o.landT && t - o.landT > MUNCH) { say(s, 'gone6', { x: p.x, y: 0.6 }); s.kill(o, null, true); }
      }
      /* where everybody would like to be */
      const food = Q.snacks.filter(o => !o.dead && o.landT); let any = 0;
      for (const b of s.bots) {
        if (!b.roam6 || !up(b)) continue; const p = at(b), f = food.filter(o => b.spec.likes6.includes(o.spec.snack6)).sort((a, c) => c.landT - a.landT)[0], i = b.id % 4 - 1.5; const to = f ? clamp(at(f).x + i * 0.34, Q.x0 + 0.9, Q.x1 - 0.9) : b.home6, d = to - p.x; b.eat6 = f && abs(d) < 0.3 ? f.landT : 0; if (b.eat6) any = 1; if (abs(d) < 0.05) { if (abs(b.body.getLinearVelocity().x) > 0.01) b.body.setLinearVelocity(V(0, b.body.getLinearVelocity().y)); continue; } b.body.setAwake(true); b.body.setLinearVelocity(V(clamp(d * 5, -2.6, 2.6), b.body.getLinearVelocity().y));
      }
    };
  });
  WAITS.push(s => !!(s.vend6 && s.vend6.snacks.some(o => !o.dead && o.goT && (!o.stuckT || o.fallT) && !(o.landT && s.t - o.landT > 1.5))));

  /* ---------------- worlds that roll against each other ----------------
     Two worlds that touch turn each other like cogs. Whoever stands on one of them is carried along, and whoever is carried into the place where they meet is ground up. A rock does not grind: it stops the lot. How they turn depends on where they are hit: over the middle the one way, under it the other. Somebody heavy turns them twice as far */
  KIND.chock6 = { mat: 'iron', w: 0.8, h: 0.7, x: 1 }; TOUGH.chock6 = 1;
  X.shape.chock6 = (body, f, w, h) => { body.createFixture(new pl.Polygon([V(-w / 2, -h / 2), V(w / 2, -h / 2), V(w * 0.42, h * 0.2), V(w * 0.12, h / 2), V(-w * 0.3, h * 0.42), V(-w * 0.5, 0)]), { ...f, density: 1 }); return 1; };
  const ARC = 2.3, PACE6 = 3.4, HALF = 0.36;
  TOOLS.push((b, c) => Object.assign(b, {
    /* somebody, or a rock, standing on world i, deg degrees clockwise from its top, and carried along with it */
    ride6(kind, i, deg) { const n = [c.items.length, c.bots.length]; b.on(i, deg, () => kind === 'chock6' ? b.put('chock6', 0, 0) : b.bot(kind, 0, 0)); const o = c.items.length > n[0] ? c.items[n[0]] : c.bots[n[1]]; o.ride6 = { i, deg }; if (kind === 'chock6') o.aim = 2; c.items[0] && (c.items[0].mill6 = 1); return b; },
    mill6() { c.items[0].mill6 = 1; return b; }
  }));
  SETS.push(s => {
    if (!s.items.some(o => o.spec.mill6)) return null; const W = s.level.planets.map((p, i) => ({ p, i, rot: 0, to: 0 })), PAIRS = []; for (let i = 0; i < W.length; i++) for (let j = i + 1; j < W.length; j++) { const a = W[i].p, b = W[j].p; if (hypot(a.x - b.x, a.y - b.y) < a.r + b.r + 0.3) PAIRS.push([i, j]); }
    const R = [...s.items, ...s.bots].filter(o => o.spec.ride6); for (const o of R) { const G = o.spec.ride6, p = W[G.i].p; o.body.setType('kinematic'); o.driven = 1; o.on6 = G.i; o.th6 = atan2(o.y - p.y, o.x - p.x); o.far6 = hypot(o.x - p.x, o.y - p.y); o.a06 = o.a - o.th6; if (o.type === 'bot') o.safe6 = 1; }
    const Q = s.mill6 = { W, PAIRS, jamT: 0, turns: 0, left: 0 }; const span = (o, r) => (o.type === 'bot' ? HALF : 0.42) / r;
    /* one step of all of them: d is how far the rims move. Which way each world goes is settled by who touches whom */
    const dir = W.map(() => 0); dir[0] = 1; for (let k = 0; k < W.length; k++) for (const [i, j] of PAIRS) { if (dir[i] && !dir[j]) dir[j] = -dir[i]; if (dir[j] && !dir[i]) dir[i] = -dir[j]; }
    const meets = PAIRS.flatMap(([i, j]) => { const a = W[i].p, b = W[j].p, q = atan2(b.y - a.y, b.x - a.x); return [[i, q, j], [j, q + PI, i]]; }), norm = v => ((v + PI) % TAU + TAU) % TAU - PI;
    return t => {
      for (const b of s.bunnies) {
        if (b.sling || b.mill6 || b.k === 'glint') continue; let hit = null; touching(b, u => { if (u.planet) hit = W.find(w => w.p.x === u.planet.x && w.p.y === u.planet.y); else if (u.type === 'bot' && u.on6 !== undefined && !u.free6) hit = hit || W[u.on6]; });
        if (hit) { const p = at(b), v = b.last6 || [b.vx, b.vy], rx = p.x - hit.p.x, ry = p.y - hit.p.y, L = hypot(rx, ry), z = (rx * v[1] - ry * v[0]) / L; b.mill6 = 1; if (abs(z) < 0.8) { say(s, 'dud6', { x: p.x, y: p.y }); continue; } const n = ARC * (heavy(b) ? 2 : 1) * sign(z) * dir[hit.i]; Q.left = n; Q.turns++; Q.jam = 0; s.stat.turned = (s.stat.turned || 0) + 1; say(s, 'grind6', { x: p.x, y: p.y, d: sign(z), big: heavy(b), i: hit.i }); }
        const v = b.body.getLinearVelocity(); b.last6 = [v.x, v.y];
      }
      let d = 0; if (Q.left) { d = sign(Q.left) * min(abs(Q.left), PACE6 * STEP); Q.left -= d; if (abs(Q.left) < 1e-6) Q.left = 0; } Q.v = d / STEP;
      if (d) {
        /* does a rock get in between with this step? */
        for (const [i, q, j] of meets) for (const o of R) { if (o.dead || o.free6 || o.on6 !== i || o.type === 'bot') continue; const g = norm(o.th6 + dir[i] * d / W[i].p.r - q), was = norm(o.th6 - q), e = span(o, W[i].p.r) + 0.34 / W[i].p.r; if (abs(g) < e && abs(g) < abs(was)) { Q.left = 0; d = 0; if (!Q.jam) { Q.jam = t; s.stat.jammed = (s.stat.jammed || 0) + 1; const m = W[i].p; say(s, 'chock6', { x: m.x + cos(q) * m.r, y: m.y + sin(q) * m.r }); } } }
        for (const w of W) w.rot += dir[w.i] * d / w.p.r;
      }
      for (const o of R) {
        if (o.dead || o.free6 || o.out) continue; const w = W[o.on6], G = w.p; if (d) o.th6 += dir[o.on6] * d / G.r; const x = G.x + cos(o.th6) * o.far6, y = G.y + sin(o.th6) * o.far6; drive(o, x, y, o.a06 + o.th6);
        if (d && o.type === 'bot') for (const [i, q] of meets) if (i === o.on6 && abs(norm(o.th6 - q)) < span(o, G.r) + 0.06) { o.free6 = 1; o.body.setType('dynamic'); bumps(o, 1, 0); s.stat.ground = (s.stat.ground || 0) + 1; ko(s, o, 'ground', 'mince6'); o.body.setLinearVelocity(V(-sin(q) * 2.4, cos(q) * 2.4)); break; }
        /* a rock can be knocked off */
        if (o.k === 'chock6' && o.bump6 && t - o.bump6.t < 0.05 && o.bump6.J > 3) { o.free6 = 1; o.body.setType('dynamic'); o.body.setAwake(true); const v = o.bump6.by.last6 || [8, 2], z = hypot(v[0], v[1]) || 1; o.body.setLinearVelocity(V(v[0] / z * 9 + cos(o.th6) * 3, v[1] / z * 9 + sin(o.th6) * 3)); o.body.setAngularVelocity(-7); s.stat.unchocked = (s.stat.unchocked || 0) + 1; say(s, 'unchock6', { x, y }); }
      }
      for (const o of R) if (o.type === 'bot' && o.out && !o.free6) { o.free6 = 1; o.body.setType('dynamic'); o.body.setAwake(true); }
      for (const b of s.bunnies.slice()) if (d && !b.sling && !b.dead && b.mill6) for (const [i, q] of meets) { const m = W[i].p, p = at(b); if (hypot(p.x - m.x - cos(q) * m.r, p.y - m.y - sin(q) * m.r) < 0.5) { s.drop(b); break; } }
    };
  });
  WAITS.push(s => !!(s.mill6 && s.mill6.left));

  /* ---------------- a heart that goes to whoever wants it most ----------------
     The iron heart falls for the world that has been hit on most, and rolls over whoever is standing there. Every bunny who lands on a world is one hit, somebody heavy is two. A world can only take so many: that is what the pips over it say. A blue heart is the other way round: it runs to whoever has been hit on least.
     If two of them want it just as much, a heart stays where it is */
  KIND.heart6 = { mat: 'bowl', r: 0.52, x: 1 }; TOUGH.heart6 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* caps: how many hits each world can take. from: how many it has had already */
    tug6(caps, from) { c.items[0].tug6 = { caps, from: from || caps.map(() => 0) }; return b; },
    heart6(x, y, blue, home) { b.put('heart6', x, y - KIND.heart6.r, { with: { blue6: blue ? 1 : 0, home6: home === undefined ? -1 : home } }); return b; },
    /* stuck to her for good: only a heart gets him off */
    fan66(kind, i, deg) { b.on(i, deg, () => b.bot(kind, 0, 0)); c.bots[c.bots.length - 1].fan66 = i + 1; return b; },
    /* on a bit of wire out in the open */
    wire66(kind, x, y) { b.perch(kind, x, y, 0, 1.4); c.bots[c.bots.length - 1].fan66 = 99; return b; }
  }));
  SETS.push(s => {
    const q = s.items.find(o => o.spec.tug6); if (!q) return null; const Q = s.tug6 = { ...q.spec.tug6, n: q.spec.tug6.from.slice(), p: s.level.planets }, H = s.items.filter(o => o.k === 'heart6');
    for (const o of H) { ghost(o); o.well = 1; o.driven = 1; o.to6 = o.spec.home6; o.body.setAngularDamping(0.4); o.body.setLinearDamping(0.5); o.nearT = o.to6 >= 0 ? 1 : 0; o.x06 = at(o).x; o.y06 = at(o).y; } for (const b of s.bots) if (b.spec.fan66) { b.safe6 = 1; if (b.spec.fan66 === 99) { b.body.setType('kinematic'); b.driven = 1; } }
    const want = o => { const n = Q.n, blue = o.spec.blue6, best = blue ? min(...n) : max(...n); if (!blue && best <= 0) return o.to6; const L = n.map((v, i) => v === best ? i : -1).filter(i => i >= 0); return L.length > 1 ? o.to6 : L[0]; };
    return t => {
      for (const b of s.bunnies) { if (b.sling || b.tug6 || b.k === 'glint') continue; let hit = null; touching(b, u => { if (u.planet) hit = Q.p.findIndex(p => p.x === u.planet.x && p.y === u.planet.y); else if (u.type === 'bot' && up(u) && u.spec.fan66 < 99 && hit === null) hit = u.spec.fan66 - 1; }); if (hit === null || hit < 0) continue; b.tug6 = 1; const was = Q.n[hit]; Q.n[hit] = min(Q.caps[hit], was + (heavy(b) ? 2 : 1)); const p = Q.p[hit]; s.stat.flirts = (s.stat.flirts || 0) + 1; say(s, 'flirt6', { x: p.x, y: p.y, r: p.r, i: hit, n: Q.n[hit] - was, full: Q.n[hit] >= Q.caps[hit] }); }
      for (const o of H) {
        if (o.dead) continue; const w = want(o); if (w !== o.to6) { o.to6 = w; o.goT = t; o.body.setAwake(true); say(s, 'crush6', { x: at(o).x, y: at(o).y, i: w, blue: o.spec.blue6 }); }
        const p = at(o), v = o.body.getLinearVelocity(), m = o.body.getMass(); if (o.to6 < 0) { drive(o, o.x06 + 0.1 * sin(t * 1.3), o.y06 + 0.1 * cos(t * 1.7)); o.body.setAwake(true); continue; }
        const G = Q.p[o.to6], dx = G.x - p.x, dy = G.y - p.y, d = hypot(dx, dy), near = d < G.r + o.r + 0.4; o.body.setAwake(true); o.body.setLinearDamping(d < G.r + o.r + 0.1 && t - (o.goT || -9) > 0.35 ? 7 : 0.4); o.body.applyForceToCenter(V(dx / d * 24 * m, dy / d * 24 * m), true); const z = hypot(v.x, v.y); if (z > 9) o.body.setLinearVelocity(V(v.x / z * 9, v.y / z * 9)); if (near) { if (!o.nearT) { o.nearT = t; say(s, 'smooch6', { x: p.x, y: p.y, i: o.to6 }); const h = atan2(p.y - G.y, p.x - G.x); for (const b of s.bots.slice()) { const e = at(b), k = hypot(e.x - G.x, e.y - G.y); if (up(b) && b.spec.fan66 && k < G.r + 0.9 && abs(((atan2(e.y - G.y, e.x - G.x) - h + PI) % TAU + TAU) % TAU - PI) < 1.35) { s.stat.hearts = (s.stat.hearts || 0) + 1; ko(s, b, 'heartbroken', 'broken6'); bumps(b, 1, 0); } } } } else o.nearT = 0;
        if (max(z, o.was6 || 0) > 1.2) touching(o, b => { if (b.type === 'bot' && up(b)) { s.stat.hearts = (s.stat.hearts || 0) + 1; if (b.spec.fan66 === 99) { b.body.setType('dynamic'); b.body.setLinearVelocity(V(v.x * 0.6, v.y * 0.6)); } ko(s, b, 'heartbroken', 'broken6'); bumps(b, 1, 0); } }); o.was6 = z;
      }
    };
  });
  WAITS.push(s => !!(s.tug6 && s.items.some(o => o.k === 'heart6' && !o.dead && o.goT && s.t - o.goT < 7 && hypot(o.body.getLinearVelocity().x, o.body.getLinearVelocity().y) > 0.6)));

  /* ---------------- socks that change partners ----------------
     A ball that falls into the lower sock comes out of the upper one, right above it, and falls again, a little faster every time. The peg swaps partners: from then on whatever goes into the lower sock comes out of the one that was paired with somebody else. The faster it is by then, the more of them it bowls over, and the farther it flies */
  SWITCH.peg6 = 1; const LIFT = 3.2, TOPV = 25;
  KIND.ball6 = { mat: 'bowl', r: 0.5, x: 1 }; TOUGH.ball6 = 1;
  TOOLS.push((b, c) => Object.assign(b, {
    /* the peg that swaps them. x: the column the ball falls in */
    peg6(px, py, x, o = {}) { control(c, 'peg6', px, py, 0.8, 1.1); c.items[0].swap6 = { x, toll: o.toll === undefined ? 3.2 : o.toll, pit: o.pit }; return b; },
    /* the robot made last stands in the lane: only the ball gets him */
    lane6() { c.bots[c.bots.length - 1].lane6 = 1; return b; },
    ball6(x, y, string, pipe) { b.put('ball6', x, y); const i = b.last(); b.string5(string, pipe); return i; }
  }));
  X.press.peg6 = (s, o, t) => { const Q = s.swap6; if (!Q || t - (o.pressT || -9) < 0.6 || !presser(s, o)) return; o.pressT = t; s.stat.pressed = 1; const T = s.level.tunnels, [p, q] = T, L = s.level.tunnels = [{ ...p, b: q.b }, { ...q, b: p.b }]; Q.flip = !Q.flip; Q.swapT = t; s.stat.swapped = (s.stat.swapped || 0) + 1; say(s, 'swap6', { x: o.x, y: o.y, on: Q.flip, a: L[0].a, b: L[0].b }); };
  SETS.push(s => {
    const q = s.items.find(o => o.spec.swap6); if (!q) return null; s.level = { ...s.level, tunnels: s.level.tunnels.map(T => ({ ...T })) }; const Q = s.swap6 = { ...q.spec.swap6, flip: false, v: 0 }, B = s.items.find(o => o.k === 'ball6'); s.ball6 = B; if (B) B.driven = 1; for (const b of s.bots) if (b.spec.lane6) { b.safe6 = 1; bumps(b, 2, 65535); } if (B) { bumps(B, 1, 65535 & ~2); ghost(B); for (let f = B.body.getFixtureList(); f; f = f.getNext()) f.setRestitution(0); }
    return t => {
      if (!B || B.dead || B.body.getType() === 'static') return; const p = at(B), v = B.body.getLinearVelocity(), z = hypot(v.x, v.y), loop = abs(p.x - Q.x) < 0.8 && !B.out6; Q.v = z; if (B.warps !== B.w06) { B.w06 = B.warps; B.wT6 = t; } if (t - (B.wT6 || 0) > 0.1) B.warpT = -9;          // a sock lets go of things for .4 of a second. This one is faster than that
      if (loop) { B.body.setGravityScale(LIFT / s.g); if (B.warps) B.loopT = B.loopT || t; if (abs(p.x - Q.x) > 0.02) B.body.setLinearVelocity(V((Q.x - p.x) * 6, v.y)); if (z > TOPV) B.body.setLinearVelocity(V(v.x * TOPV / z, v.y * TOPV / z)); }
      else if (!B.out6) { B.out6 = t; B.body.setGravityScale(1); B.v06 = z; say(s, 'shot6', { x: p.x, y: p.y, v: z }); }
      if (B.out6) { for (const b of s.bots) if (up(b) && b.spec.lane6) { const e = at(b); if (hypot(e.x - p.x, e.y - p.y) < B.r + 0.5 && z > 2.2) { ko(s, b, 'bowled', 'strike6'); bumps(b, 2, 1); b.body.setLinearVelocity(V(v.x * 0.35 + 1, 5)); b.body.setAngularVelocity(-9); s.stat.struck6 = (s.stat.struck6 || 0) + 1; const k = max(0, (z - Q.toll) / z); B.body.setLinearVelocity(V(v.x * k, Q.pit ? v.y * k : min(0, v.y * k))); if (Q.pit) for (const u of s.bots.slice()) if (up(u) && u.spec.lane6 && abs(at(u).x - e.x) < 2.6) { ko(s, u, 'bowled', 'strike6'); bumps(u, 2, 1); u.body.setLinearVelocity(V((at(u).x - p.x) * 2, 6)); } break; } } }
    };
  });
  WAITS.push(s => !!(s.ball6 && !s.ball6.dead && s.ball6.body.getType() !== 'static' && (s.ball6.out6 ? hypot(s.ball6.body.getLinearVelocity().x, s.ball6.body.getLinearVelocity().y) > 0.8 && s.t - s.ball6.out6 < 6 : s.loaded || s.queue.length || s.bunnies.length || s.t - (s.swap6.swapT || -9) < 2)));

  /* ---------------- salt water ----------------
     Plain water does nothing: it lies on the bottom of the tank and so does everybody in it. Salt makes them float, and it lets the current through. The battery is good for one jolt.
     The shaker gives one pinch for somebody light and two for somebody heavy. A tank takes TASTE pinches before everybody is up. What a tank spills over takes half of its salt along to the next one */
  SWITCH.shaker6 = SWITCH.knife6 = 1; const TASTE = 2, MELT = 1.5;
  TOOLS.push((b, c) => Object.assign(b, {
    /* L: tanks from left to right, [left, right, floor, how high the glass is, how high the water is]. n: what is in the shaker */
    brine6(L, n, jolts = 1) { c.items[0].brine6 = { L, n, jolts }; for (const [x0, x1, y, h] of L) for (const x of [x0, x1]) c.items.push({ k: 'prop', x, y: y + h / 2, w: 0.16, h, a: 0, seed: c.next(), fixed: true, style: 'glass6' }); return b; },
    shaker6(x, y) { control(c, 'shaker6', x, y, 1.0, 1.5); return b; },
    knife6(x, y) { control(c, 'knife6', x, y, 0.9, 1.1); return b; },
    /* the robot made last sits in tank i */
    sunk6(i) { c.bots[c.bots.length - 1].sunk6 = i + 1; return b; }
  }));
  X.press.shaker6 = (s, o, t) => { const Q = s.brine6, b = Q && !(t - (o.pressT || -9) < 0.5) && presser(s, o); if (!b) return; o.pressT = t; s.stat.pressed = 1; const n = min(Q.n, heavy(b) ? 2 : 1); if (!n) { say(s, 'click6', { x: o.x, y: o.y }); return; } Q.n -= n; Q.pour.push({ t: t + 0.55, n }); Q.shakeT = t; Q.shaken = n; s.stat.salted = (s.stat.salted || 0) + n; say(s, 'pour6', { x: o.x, y: o.y, n }); };
  X.press.knife6 = (s, o, t) => { const Q = s.brine6; if (!Q || t - (o.pressT || -9) < 0.6 || !presser(s, o)) return; o.pressT = t; s.stat.pressed = 1; if (!Q.jolts) { say(s, 'click6', { x: o.x, y: o.y }); return; } Q.jolts--; Q.joltT = t; const lit = Q.T.map(T => T.c >= TASTE * 0.93); Q.lit = lit; say(s, 'jolt6', { x: o.x, y: o.y, on: lit.some(v => v), left: Q.jolts }); Q.T.forEach((T, i) => { if (!lit[i]) say(s, 'fresh6', { x: (T.x0 + T.x1) / 2, y: T.top }); }); };
  SETS.push(s => {
    const q = s.items.find(o => o.spec.brine6); if (!q) return null; const Q = s.brine6 = { ...q.spec.brine6, pour: [], T: q.spec.brine6.L.map(([x0, x1, y0, h, w]) => ({ x0, x1, y0, h, top: y0 + w, c: 0, to: 0 })) }; Q.n0 = Q.n; const B = s.bots.filter(b => b.spec.sunk6);
    for (const b of B) { b.safe6 = 1; b.body.setType('kinematic'); b.driven = 1; b.x06 = at(b).x; b.y06 = at(b).y; bumps(b, 1, 0); }
    const W = s.items.filter(o => o.k === 'bowling'); for (const o of W) o.brineless = 1;
    return t => {
      for (let i = Q.pour.length - 1; i >= 0; i--) if (t >= Q.pour[i].t) { Q.T[0].to += Q.pour[i].n; say(s, 'melt6', { x: (Q.T[0].x0 + Q.T[0].x1) / 2, y: Q.T[0].top, n: Q.pour[i].n }); Q.pour.splice(i, 1); }
      Q.T.forEach((T, i) => { const d = T.to - T.c; if (d > 0) { T.c = min(T.to, T.c + MELT * STEP); if (T.c >= TASTE && !T.said) { T.said = 1; say(s, 'afloat6', { x: (T.x0 + T.x1) / 2, y: T.top, i }); } } });
      for (const b of B) if (up(b)) { const T = Q.T[b.spec.sunk6 - 1], k = clamp(T.c / TASTE, 0, 1), y = b.y06 + (T.top - b.y06 - 0.12) * k + (k > 0 ? 0.05 * sin(t * 2.6 + b.id) : 0), p = at(b); b.brY = b.brY === undefined ? p.y : b.brY + clamp(y - b.brY, -1.6 * STEP, 1.6 * STEP); drive(b, b.x06 + (k > 0 ? 0.08 * k * sin(t * 1.3 + b.id * 2) : 0), b.brY, k * 0.12 * sin(t * 2.1 + b.id)); }
      if (Q.joltT && Q.lit) for (const b of B) if (up(b) && Q.lit[b.spec.sunk6 - 1] && t - Q.joltT > 0.25 + 0.22 * B.indexOf(b)) { ko(s, b, 'fried', 'fried6'); b.body.setType('dynamic'); b.body.setLinearVelocity(V(0, 5)); b.body.setAngularVelocity(6); }
      /* something big goes in, and what was in there goes over */
      for (const o of W) if (!o.dead && !o.sankT) { const p = at(o), T = Q.T.find(T => p.x > T.x0 && p.x < T.x1 && p.y < T.top); if (!T) continue; o.sankT = t; ghost(o); o.body.setLinearDamping(3); const N = Q.T[Q.T.indexOf(T) + 1]; say(s, 'sink6', { x: p.x, y: T.top, salt: T.c }); s.stat.sunk6 = 1; if (N) { N.to += T.c * 0.5; Q.spillT = t; Q.spill = T.c; } }
    };
  });
  WAITS.push(s => { const Q = s.brine6; return !!(Q && (Q.pour.length || Q.T.some(T => T.to > T.c) || Q.joltT && s.t - Q.joltT < 2.2 || s.items.some(o => o.k === 'bowling' && !o.dead && !o.sankT && hypot(o.body.getLinearVelocity().x, o.body.getLinearVelocity().y) > 0.5))); });

  /* ---------------- rubber hats and a pump ----------------
     Everybody has one on, and all of them hang on the same pump. Somebody light on it is one puff, somebody heavy two. With enough in his hat a robot goes up (`lift`), and with too much the hat bursts (`full`). A hat that bursts on the ground hurts nobody. A hat that bursts up there does.
     They take their time going up. If nobody pumps for a while, a hat leaks and he comes down again as gently as he went */
  SWITCH.pump6 = 1; const RISE = 1.35, FALLS = 2.5, LEAK = 9;
  TOOLS.push((b, c) => Object.assign(b, {
    /* roof: as high as anybody gets */
    pump6(x, y, roof) { control(c, 'pump6', x, y, 1.7, 1.0); c.items[0].hats6 = { x, y, roof }; return b; },
    /* a hat for the robot made last. lift: how many puffs before he goes up. full: with how many it bursts. hi: how high the first one takes him, and more for each one after that */
    hat6(lift, full, hi = 3.4, more = 2) { c.bots[c.bots.length - 1].hat6 = { lift, full, hi, more }; return b; }
  }));
  const burst = (s, b, t, by) => { const p = at(b); b.hatT6 = t; b.fell6 = p.y; b.body.setType('dynamic'); b.driven = 0; b.body.setGravityScale(1.25); b.body.setAwake(true); b.body.setLinearVelocity(V(0, 0)); bumps(b, 1, 65535); s.stat.burst6 = (s.stat.burst6 || 0) + 1; if (by) s.stat.pinned6 = (s.stat.pinned6 || 0) + 1; say(s, 'burst6', { x: p.x, y: p.y + 1.2, id: b.id, high: p.y - b.y06, by: by ? 1 : 0 }); };
  Object.assign(Sim.GOALS, { pins6: { ok: (s, n) => (s.stat.pinned6 || 0) >= n, say: n => `Pop ${['', 'a hat', 'two hats', 'three hats'][n]} with a bunny and win` } });
  X.press.pump6 = (s, o, t) => { const Q = s.hats6, b = Q && !(t - (o.pressT || -9) < 0.5) && presser(s, o); if (!b) return; o.pressT = t; s.stat.pressed = 1; const n = heavy(b) ? 2 : 1; Q.puffT = t; Q.puffs = (Q.puffs || 0) + n; for (const r of Q.R) if (up(r) && !r.hatT6) r.puff6 += n; say(s, 'puff6', { x: o.x, y: o.y, n }); };
  SETS.push(s => {
    const q = s.items.find(o => o.spec.hats6); if (!q) return null; const Q = s.hats6 = { ...q.spec.hats6, puffT: 0 }, R = Q.R = s.bots.filter(b => b.spec.hat6);
    for (const b of R) { b.safe6 = 1; b.puff6 = 0; b.size6 = 0; b.body.setType('kinematic'); b.driven = 1; b.x06 = at(b).x; b.y06 = at(b).y; bumps(b, 1, 0); }
    /* where the middle of his hat is, and how big it is */
    s.hatAt6 = b => { const p = at(b), r = 0.16 + 0.62 * clamp((b.size6 || 0) / b.spec.hat6.full, 0, 1); return [p.x, p.y + b.h / 2 + r * 1.15 - 0.05, r]; };
    return t => {
      if (Q.puffT && t - Q.puffT > LEAK) { Q.puffT = t - LEAK + 2.4; let any = 0; for (const b of R) if (up(b) && !b.hatT6 && b.puff6 > 0) { b.puff6--; any = 1; } if (any) say(s, 'leak6', { x: Q.x, y: Q.y }); }
      for (const b of R) {
        if (!up(b)) continue; const G = b.spec.hat6, p = at(b);
        if (b.hatT6) { const v = b.body.getLinearVelocity(); if (!b.down6 && t - b.hatT6 > 0.12) touching(b, u => { if (b.down6 || !(u.type === 'ground' || u.fixed || u.type === 'item')) return; b.down6 = 1; const fell = b.fell6 - at(b).y; if (fell > FALLS) { s.stat.dropped6 = (s.stat.dropped6 || 0) + 1; ko(s, b, 'dropped', 'splat66'); } else { say(s, 'plop66', { x: p.x, y: p.y, id: b.id }); bumps(b, 1, 65535); } }); void v; continue; }
        b.size6 += clamp(b.puff6 - b.size6, -2 * STEP, 5 * STEP); if (b.size6 >= G.full - 0.02) { burst(s, b, t); continue; }
        const hi = b.size6 >= G.lift - 0.05 ? min(Q.roof - b.h - 0.3, b.y06 + G.hi + G.more * (b.puff6 - G.lift)) : b.y06, y = p.y + clamp(hi - p.y, -0.9 * STEP, RISE * STEP), on = y > b.y06 + 0.05; if (on && !b.air6) { b.air6 = 1; say(s, 'liftoff6', { x: p.x, y: p.y, id: b.id }); } else if (!on) b.air6 = 0;
        drive(b, b.x06 + (on ? 0.12 * sin(t * 1.4 + b.id) : 0), y, on ? 0.09 * sin(t * 1.9 + b.id) : 0);
        /* a bunny is as good as a pin */
        if (b.size6 > 0.5) { const [hx, hy, hr] = s.hatAt6(b); for (const u of s.bunnies) { if (u.sling || u.dead || pace(u) < 2.5) continue; const e = at(u); if (hypot(e.x - hx, e.y - hy) < hr + u.r * 0.85) { if (u.touchT < 0) s.firstTouch(u); burst(s, b, t, u); break; } } }
      }
    };
  });
  WAITS.push(s => { const Q = s.hats6; return !!(Q && (Q.R.some(b => up(b) && b.hatT6 && !b.down6) || (s.loaded || s.queue.length) && Q.puffT && s.t - Q.puffT < 12)); });

  /* ---------------- baseball on the Moon ----------------
     The gong has a ball thrown, and up here it takes its time. The pedal swings the bat. Where the ball is just then decides where it goes: still on its way, and it goes up; right over the plate, and it goes straight; nearly past, and it goes along the ground.
     Everybody has a helmet on. A bunny bounces off a helmet. A baseball does not */
  KIND.base6 = { mat: 'bowl', r: 0.3, x: 1 }; TOUGH.base6 = 1; SWITCH.gong6 = SWITCH.pedal6 = 1; const ZONE = 0.85;
  TOOLS.push((b, c) => Object.assign(b, {
    /* the machine at mx, my throws to the plate at px, py. V: how fast each of its balls is. hits: a high one, [where it comes down, how fast it goes up], and a straight and a low one, [across, up] */
    diamond6(mx, my, px, py, V, hits, wind) { c.items[0].diamond6 = { mx, my, px, py, V, hits, wind }; return b; },
    gong6(x, y) { control(c, 'gong6', x, y, 1.1, 1.1); return b; }, pedal6(x, y) { control(c, 'pedal6', x, y, 1.3, 0.9); return b; },
    helmet6() { c.bots[c.bots.length - 1].helmet6 = 1; return b; }
  }));
  X.press.gong6 = (s, o, t) => { const Q = s.diamond6; if (!Q || t - (o.pressT || -9) < 0.6 || !presser(s, o)) return; o.pressT = t; s.stat.pressed = 1; const v = Q.V[Q.n]; if (v === undefined) { say(s, 'click6', { x: o.x, y: o.y }); return; } Q.n++; Q.windT = t; Q.due.push({ t: t + (Q.wind || 1.3), v }); say(s, 'gong6', { x: o.x, y: o.y, left: Q.V.length - Q.n }); };
  X.press.pedal6 = (s, o, t) => { const Q = s.diamond6, b = Q && !(t - (o.pressT || -9) < 0.5) && presser(s, o); if (!b) return; o.pressT = t; s.stat.pressed = 1; Q.swingT = t; Q.hard = heavy(b) ? 1.3 : 1; Q.met = 0; say(s, 'swing6', { x: Q.px, y: Q.py }); };
  SETS.push(s => {
    const q = s.items.find(o => o.spec.diamond6); if (!q) return null; const Q = s.diamond6 = { ...q.spec.diamond6, n: 0, due: [], balls: [], swingT: -9 }; for (const b of s.bots) if (b.spec.helmet6) { b.safe6 = 1; bumps(b, 2, 65535); }
    return t => {
      for (let i = Q.due.length - 1; i >= 0; i--) if (t >= Q.due[i].t) { const v = Q.due[i].v; Q.due.splice(i, 1); const o = s.addItem({ k: 'base6', x: Q.mx, y: Q.my, w: 0.6, h: 0.6, a: 0, seed: Q.balls.length + 1 }); o.body.setType('kinematic'); bumps(o, 1, 0); o.driven = 1; o.v6 = v; o.t6 = t; o.x66 = Q.mx; Q.balls.push(o); say(s, 'pitch6', { x: Q.mx, y: Q.my, v }); }
      for (const o of Q.balls) {
        if (o.dead) continue; const p = at(o);
        if (!o.hit6) {
          /* it comes out fast and takes its time over the plate */
          o.x66 -= (o.v6 + (4.6 - o.v6) * clamp((o.x66 - Q.px - 3) / 5, 0, 1)) * STEP; const x = o.x66, k = (Q.mx - x) / (Q.mx - Q.px); if (x < Q.px - 2.2) { if (!o.missed) { o.missed = 1; say(s, 'strike66', { x, y: p.y }); s.stat.missed6 = (s.stat.missed6 || 0) + 1; } s.kill(o, null, true); continue; }
          drive(o, x, Q.my + (Q.py - Q.my) * k + 0.8 * 4 * k * (1 - min(k, 1)), t * 4);
          /* the bat is through the zone a tenth of a second after the pedal */
          if (t - Q.swingT > 0.1 && t - Q.swingT < 0.16) { const d = x - Q.px; if (d < 3 * ZONE && d > -1.5 * ZONE - 0.25) { const z = d > 0.5 * ZONE ? 0 : d > -0.5 * ZONE ? 1 : 2, [X, vy] = Q.hits[z], vx = z ? X : (X - p.x) / ((vy + Math.sqrt(vy * vy + 2 * s.g * (p.y - 0.3))) / s.g); Q.met = 1; o.hit6 = t; o.zone6 = z; o.driven = 0; o.body.setType('dynamic'); o.body.setAwake(true); bumps(o, 1, 65535 & ~2); ghost(o); o.body.setBullet(true); o.body.setLinearVelocity(V(vx * Q.hard, vy * Q.hard)); o.body.setAngularVelocity(-12); s.stat.batted = (s.stat.batted || 0) + 1; say(s, 'crack6', { x: p.x, y: p.y, z, hard: Q.hard > 1 }); } }
        } else {
          const v = o.body.getLinearVelocity(), z = hypot(v.x, v.y), n = max(z, o.was6 || 0); for (const b of s.bots) if (up(b) && b.spec.helmet6) { const e = at(b); if (hypot(e.x - p.x, (e.y - p.y) * 1.1) < o.r + 0.5 && n > 1.6) { ko(s, b, 'beaned', 'beaned6'); bumps(b, 2, 1); b.body.setLinearVelocity(V(v.x * 0.3 + 1, 3.5)); b.body.setAngularVelocity(-8); s.stat.beaned = (s.stat.beaned || 0) + 1; } } o.was6 = z;
          if (!o.gone6 && (p.x > s.right + 1 || p.y > 13)) { o.gone6 = 1; say(s, 'homer6', { x: min(p.x, s.right), y: min(p.y, 11) }); }
        }
      }
      if (Q.swingT > 0 && t - Q.swingT > 0.17 && !Q.told && !Q.met) { Q.told = Q.swingT; say(s, 'whiff6', { x: Q.px, y: Q.py + 0.5 }); } if (t - Q.swingT < 0.1) Q.told = 0;
    };
  });
  WAITS.push(s => { const Q = s.diamond6; return !!(Q && (Q.due.length || Q.balls.some(o => !o.dead && (!o.hit6 ? true : s.t - o.hit6 < 5 && hypot(o.body.getLinearVelocity().x, o.body.getLinearVelocity().y) > 1)))); });

  /* ---------------- a pebble that goes round and a horn it goes through ----------------
     It sits on its tee until somebody knocks it off, and then it goes round and round, the way it was knocked. In at the narrow end of the horn and out at the wide one it is half as big again. The other way round it is that much smaller, until there is nothing left of it. The bigger it is, the lower it hangs, and whoever is in its way is through.
     A pebble that has got too big for the horn sticks in it. An arch turns back whatever does not fit under it. A cat flap that is up lets it through the one way and turns it back the other. Hit a horn that is not bolted down and it turns round */
  KIND.pebble6 = { mat: 'bowl', r: 0.36, x: 1 }; KIND.horn6 = { mat: 'iron', w: 1.4, h: 1.5, x: 1 }; KIND.arch6 = { mat: 'iron', w: 0.5, h: 0.9, x: 1 }; KIND.gate6 = { mat: 'iron', w: 0.7, h: 0.9, x: 1 }; TOUGH.pebble6 = TOUGH.horn6 = TOUGH.arch6 = TOUGH.gate6 = 1; const GROWS = 1.5, LAP = 2.3, THROAT = 1.12, CRUMB = 0.1;
  const rad = d => PI / 2 - d * PI / 180, norm2 = v => ((v + PI) % TAU + TAU) % TAU - PI;
  TOOLS.push((b, c) => Object.assign(b, {
    /* all angles in degrees, clockwise from the top. alt: how high over the ground it flies. wide: 1 if the wide end of the horn looks clockwise. bolt: it does not turn */
    pebble6(i, deg, alt, size) { b.on(i, deg, () => b.put('pebble6', 0, alt - KIND.pebble6.r, { with: { aim: 3 } })); c.items[0].horns6 = { i, deg, alt, size }; return b; },
    horn6(i, deg, alt, wide, bolt) { b.on(i, deg, () => b.put('horn6', 0, alt - KIND.horn6.h / 2, { with: { aim: 3, horn6: { deg, wide, bolt: bolt ? 1 : 0 } } })); return b; },
    /* clear: how big a pebble gets under it */
    arch6(i, deg, clear) { b.on(i, deg, () => b.put('arch6', 0, 0, { with: { aim: 3, arch6: { deg, clear } } })); return b; },
    /* a cat flap. It lies flat until somebody hits it, and lies down again if somebody else does. way: the direction it lets through, 1 for clockwise */
    gate6(i, deg, way, up) { b.on(i, deg, () => b.put('gate6', 0, 0, { with: { aim: 3, gate6: { deg, way, up: up ? 1 : 0 } } })); return b; },
    /* somebody on that world, on stilts if post is given */
    round6(kind, i, deg, post) { b.on(i, deg, () => b.bot(kind, 0, post || 0)); c.bots[c.bots.length - 1].round6 = { i, deg, post: post || 0 }; return b; }
  }));
  SETS.push(s => {
    const q = s.items.find(o => o.spec.horns6); if (!q) return null; const G = q.spec.horns6, P = s.level.planets[G.i], Q = s.horns6 = { ...G, P, th: rad(G.deg), s: G.size, dir: 0, laps: 0, w: 1 }, B = s.items.find(o => o.k === 'pebble6'), H = s.items.filter(o => o.k === 'horn6'), A = s.items.filter(o => o.k === 'arch6'), F = s.items.filter(o => o.k === 'gate6'), R = s.bots.filter(b => b.spec.round6); Q.B = B;
    for (const o of [B, ...H, ...A, ...F]) { o.body.setType('kinematic'); o.driven = 1; o.x06 = at(o).x; o.y06 = at(o).y; o.a06 = o.body.getAngle(); } for (const o of H) o.wide6 = o.spec.horn6.wide; for (const o of F) o.up6 = o.spec.gate6.up; for (const b of R) { b.safe6 = 1; b.body.setType('kinematic'); b.driven = 1; b.top6 = b.spec.round6.post + b.h; b.th6 = rad(b.spec.round6.deg); }
    return t => {
      for (const b of s.bunnies) { const v = b.body.getLinearVelocity(); b.fast6 = [b.last66 || [v.x, v.y], [v.x, v.y]][0]; b.last66 = [v.x, v.y]; }
      if (!Q.dir && !Q.done && B.bump6 && t - B.bump6.t < 0.05) { const u = B.bump6.by, v = u.dead ? [1, 0] : u.fast6 || [1, 0], a = Q.th, z = -sin(a) * v[0] + cos(a) * v[1]; Q.dir = z >= 0 ? 1 : -1; Q.offT = t; ghost(B); for (let f = B.body.getFixtureList(); f; f = f.getNext()) f.setFilterData({ groupIndex: 0, categoryBits: 1, maskBits: 0 }); s.stat.orbit6 = 1; say(s, 'off6', { x: at(B).x, y: at(B).y, dir: Q.dir }); }
      for (const o of H) if (o.bump6 && t - o.bump6.t < 0.05 && !(t - (o.flipT || -9) < 0.7) && o.bump6.J > 1.5 && !o.bump6.by.flip66) { o.flipT = t; o.bump6.by.flip66 = 1; if (o.spec.horn6.bolt) say(s, 'click6', { x: o.x, y: o.y }); else { o.wide6 = o.wide6 ? 0 : 1; s.stat.flipped6 = 1; say(s, 'flip6', { x: o.x, y: o.y, wide: o.wide6 }); } }
      for (const o of F) if (o.bump6 && t - o.bump6.t < 0.05 && !o.bump6.by.flap66 && !(t - (o.flipT || -9) < 0.5) && o.bump6.J > 0.8) { o.bump6.by.flap66 = 1; o.flipT = t; o.up6 = o.up6 ? 0 : 1; s.stat.gated6 = 1; say(s, 'gate6', { x: o.x, y: o.y, up: o.up6 }); }
      for (const o of A) if (!o.off6 && o.bump6 && t - o.bump6.t < 0.05 && heavy(o.bump6.by) && o.bump6.J > 3) { o.off6 = t; o.body.setType('dynamic'); o.body.setAwake(true); ghost(o); const v = o.bump6.by.fast6 || [8, 2], z = hypot(v[0], v[1]) || 1; o.body.setLinearVelocity(V(v[0] / z * 8, v[1] / z * 8 + 2)); o.body.setAngularVelocity(-6); s.stat.arched6 = 1; say(s, 'unchock6', { x: o.x, y: o.y }); }
      for (const o of A) if (o.off6 && !o.dead && t - o.off6 > 0.9) s.kill(o, null, true);
      if (!Q.dir) return; const w = TAU / LAP * Q.dir * STEP, was = Q.th, k = min(1, 0.35 + (t - Q.offT) * 1.6); Q.th += w * k; const met = d => { const g = norm2(rad(d) - was), h = norm2(rad(d) - Q.th); return Q.dir > 0 ? g > 0 && h <= 0 && g < 1 : g < 0 && h >= 0 && g > -1; };
      drive(B, P.x + cos(Q.th) * (P.r + Q.alt), P.y + sin(Q.th) * (P.r + Q.alt), Q.th * 3); const x = P.x + cos(Q.th) * (P.r + Q.alt), y = P.y + sin(Q.th) * (P.r + Q.alt);
      for (const o of A) if (!o.off6 && met(o.spec.arch6.deg) && Q.s > o.spec.arch6.clear) { Q.dir = -Q.dir; Q.th = was; s.stat.turned6 = (s.stat.turned6 || 0) + 1; say(s, 'bonk66', { x, y }); return; }
      for (const o of F) if (o.up6 && met(o.spec.gate6.deg)) { if ((Q.dir < 0) === (o.spec.gate6.way > 0)) { o.swungT = t; say(s, 'thru6', { x, y }); } else { Q.dir = -Q.dir; Q.th = was; s.stat.turned6 = (s.stat.turned6 || 0) + 1; say(s, 'bonk66', { x, y }); return; } }
      for (const o of H) if (met(o.spec.horn6.deg)) {
        /* clockwise is minus */
        const grow = (Q.dir < 0) === !!o.wide6; if (Q.s > THROAT) { Q.dir = 0; Q.done = 1; say(s, 'wedge6', { x, y }); s.stat.wedged = 1; return; }
        Q.s *= grow ? GROWS : 1 / GROWS; Q.laps++; Q.growT = t; say(s, grow ? 'grow6' : 'shrink6', { x, y, s: Q.s }); if (Q.s < CRUMB) { Q.dir = 0; Q.done = 1; say(s, 'crumb6', { x, y }); s.kill(B, null, true); return; }
      }
      for (const b of R) if (up(b) && b.top6 > Q.alt - Q.s && abs(norm2(b.th6 - Q.th)) < (Q.s + 0.3) / (P.r + Q.alt)) { ko(s, b, 'bowled', 'swept6'); b.body.setType('dynamic'); bumps(b, 1, 0); const e = -sin(Q.th) * Q.dir, f = cos(Q.th) * Q.dir; b.body.setLinearVelocity(V(e * 6 + cos(Q.th) * 3, f * 6 + sin(Q.th) * 3)); b.body.setAngularVelocity(-Q.dir * 8); s.stat.swept6 = (s.stat.swept6 || 0) + 1; }
    };
  });
  WAITS.push(s => !!(s.horns6 && s.horns6.dir && (s.t - s.horns6.offT < 14 || s.t - (s.horns6.growT || 0) < 3 && s.t - s.horns6.offT < 26)));

  /* ---------------- how all of it hangs together ---------------- */
  X.tools = [].concat(X.tools || [], (b, c) => { for (const f of TOOLS) f(b, c); });
  const set0 = X.set, air0 = X.air, busy0 = X.busy, knock0 = X.knock, hurt0 = X.hurt;
  X.set = s => { const own = set0(s); s.run6u = SETS.map(f => f(s)).filter(Boolean); return own || s.run6u.length > 0; };
  X.air = (s, t, all) => { air0(s, t, all); if (s.held || !s.shots || !s.run6u.length) return; for (const f of s.run6u) f(t); for (const b of s.bunnies) b.pace6 = max((b.pace6 || 0) * 0.94, hypot(b.vx || 0, b.vy || 0)); };
  X.knock = (s, o, by, J) => { if (o.safe6) return true; if (TOUGH[o.k]) { if (by && by.type === 'bunny') { o.stir = 1; o.bump6 = { J, by, t: s.t }; } return true; } return knock0(s, o, by, J); };
  X.hurt = (s, o, d) => TOUGH[o.k] || o.safe6 && !s.hit6u ? true : hurt0(s, o, d);
  X.busy = s => busy0(s) || WAITS.some(f => f(s));
  return Sim;
});
