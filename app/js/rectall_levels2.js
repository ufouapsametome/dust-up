/* Dust-Up: Total Rectall, the second half: levels 6 to 10 of every place, both rounds of each side by side, written the way rectall_levels.js does it. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels, Sim) {
  'use strict';
  const { cos, sin, PI, min, max, abs } = Math, V = (x, y) => ({ x, y }), W = Levels.WORLDS.findIndex(w => w.key === 'rectall');
  const CLINIC = ['#3f7f92', '#2b5b6c'], CUSTOMS = ['#7a4a52', '#573640'], HEIGHTS = ['#4a2a5c', '#2e173e'], SHAFT = ['#3a2a4e', '#231733'], ad = (x, y, a, c, w = 1.15, h = 1.55, pic) => ['post9', x, y, a, w * 1.3, h * 1.25, c, pic];
  const box = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  /* cork(): the last robot made fits a hole in the road so well that a ball can roll right over him, and all he does is swear */
  /* drag(k): the last thing made goes down at its own pace, whoever is standing on it */
  Sim.X.tools = [].concat(Sim.X.tools || [], (b, c) => { if (c.def && c.def.n9 !== undefined) c.seed = c.def.n9 * 97 + 5;      // the first twenty have moved down in the list, but every brick of theirs stays as it was
    Object.assign(b, { cork() { c.bots[c.bots.length - 1].cork = 1; return b; }, drag(k) { c.items[c.items.length - 1].drag = k; return b; },
    /* late(): this cab also takes a passenger who has bounced around for a while before he drops into the seat */ late() { c.items[c.items.length - 1].late = 1; return b; },
    /* clear(): everybody can see through the last thing made */ clear() { c.items[c.items.length - 1].clear = 1; return b; },
    /* linger(sec): after a Recall the last thing made hangs up there on pause for so many seconds before it comes down again */ linger(sec) { c.items[c.items.length - 1].linger = sec; return b; },
    /* lift(): the vent just made is an elevator. A bunny who floats in it stays awake, so there is all the time in the world to tap */ lift() { c.items[c.items.length - 1].lift = 1; return b; } }); });
  { const X = Sim.X, set1 = X.set, who = f => f.getBody().getUserData();
    X.set = s => { const own = set1(s), L = s.items.filter(o => o.spec && o.spec.drag && !o.fixed), H = s.items.filter(o => o.spec && o.spec.linger); s.lift9 = L.length; s.hang9 = H.length ? H : null; if (!L.length) return own; for (const o of L) o.body.setLinearDamping(o.spec.drag);
      s.world.on('pre-solve', c => { const a = who(c.getFixtureA()), b = who(c.getFixtureB()); if (a && b && (a.style === 'latch' && b.type === 'bot' || b.style === 'latch' && a.type === 'bot')) c.setEnabled(false); }); return own; };      // the catches of an elevator hold the elevator, not whoever is in it
  }
  const lidded = o => { for (let c = o.body.getContactList(); c; c = c.next) { if (!c.contact.isTouching()) continue; const u = c.other.getUserData(), w = c.contact.getWorldManifold(null); if (u && u.fixed && u.style !== 'latch' && w && w.points[0] && abs(w.normal.y) > 0.6 && w.points[0].y > o.body.getPosition().y) return true; } return false; };
  { const X = Sim.X, knock2 = X.knock, pos = o => o.body.getPosition();
    X.knock = (s, o, by, J) => {
      if (o.k === 'plowboy' && o.spec.cork && by && by.type === 'item' && by.r > 0.4 && !by.rew && !o.out && pos(by).y - pos(o).y > o.h * (o.big || 1) / 2 + by.r * 0.55) { if (J > 1 && s.t - (o.clangT || -9) > 0.25) { o.clangT = s.t; s.events.push({ e: 'tr-clang', id: o.id, x: pos(by).x, y: pos(o).y + o.h / 2 }); } return true; }
      return knock2(s, o, by, J);
    };
  }

  /* ---------------- a few things the rules did not need to know before. Each one only touches levels that have what it is about: a wife and a cab, Plowboy and a pill, a plow in front of a cab, an elevator, an officer and a dome ---------------- */
  { const X = Sim.X, air1 = X.air, knock1 = X.knock;
    X.knock = (s, o, by, J) => o.k === 'wife' && by && by.k === 'cab' && abs(by.v9 || 0) <= 2.4 && s.tr && s.tr.on ? true : knock1(s, o, by, J);      // falling into the back of a parked cab does her no harm. Being in front of one that moves does
    X.air = (s, t, all) => {
      const R = s.tr, F = R && R.on && R.cabs.length && R.wives.length ? [] : null;
      if (F) for (const o of R.wives) { if (o.dead) continue; const up = !o.out && !o.out9; if (o.poise9 !== up) { o.poise9 = up; o.body.setFixedRotation(up); }      // she keeps her poise: no tripping over the edge of a hatch
        if (!o.out && o.out9 && t > o.thrown && t - o.thrown < 0.5) { const v = o.body.getLinearVelocity(); F.push([o, v.x, v.y]); } }
      const B = R && R.on && R.pills.length ? R.plows.filter(o => o.big && !o.out && !o.dead) : []; for (const o of B) { o.w *= o.big; o.h *= o.big; }      // Plowboy on the blue pill still knows how to drive: his wheels are farther down, that is all
      const K = R && R.on && R.cabs.length && R.plows.length ? R.cabs.filter(o => o.mode === 'go' && squeezed(s, o)).map(o => [o, o.spec.to]) : []; for (const [o] of K) o.spec.to = o.body.getPosition().x;      // the cab brakes for a plow that looks at it, even with a bunny in between
      if (R && R.on) for (const o of R.cabs) if (o.spec.late && o.mode === 'wait' && s.last && !s.last.thrown && !s.last.dead && s.last.touchT >= 0 && t - s.last.touchT > 1.1 && t - s.last.touchT < 5) { const b = s.last, p = b.body.getPosition(), c = o.body.getPosition(); if (abs(p.x - c.x - Sim.RECTALL.SEAT[0] * o.dir) < 0.8 && p.y < c.y + 1.4) b.touchT = t - 1; }
      if (s.lift9) for (const o of s.bots) if (o.pinch > 0 && !lidded(o)) o.pinch = 0;                    // rubbing along the wall of an elevator is not the same as hitting the roof of it
      air1(s, t, all); for (const [o, to] of K) o.spec.to = to;
      if (s.hang9) for (const o of s.hang9) { if (o.dead) continue; if (o.rew) o.was9 = 1; else if (o.was9) { o.was9 = 0; o.pause9 = t + o.spec.linger; o.body.setType('kinematic'); s.events.push({ e: 'tr-pause', id: o.id, x: o.x, y: o.y }); }
        if (o.pause9 && !o.rew) { if (t < o.pause9) { o.body.setLinearVelocity(V(0, 0)); o.body.setAngularVelocity(0); } else { o.pause9 = 0; o.body.setType('dynamic'); o.body.setAwake(true); s.events.push({ e: 'tr-play', id: o.id, x: o.x, y: o.y }); } } }      // the tape is back at the beginning, and somebody is leaning on the pause button
      for (const o of B) { o.w /= o.big; o.h /= o.big; }
      if (R && R.on) for (const o of R.vents) if (o.spec.lift) for (const b of s.bunnies) if (!b.used && !b.dead && b.jet && t - b.jet < 0.05 && abs(b.body.getPosition().x - o.x) < o.w / 2 + 0.2 && t - (b.lift9 = b.lift9 || t) < 9) { const v = b.body.getLinearVelocity(); b.restT = 0; b.body.setLinearVelocity(V(abs(v.x) < 0.25 ? 0.03 : v.x * 0.94, v.y)); }      // thick air: it catches her, and then it carries her
      if (R && R.leaks && R.pats.length) for (const L of R.leaks) if (!L.kept9) { L.kept9 = 1; for (const o of s.bots) if (o.bones > t) o.bones = max(o.bones, t + 1); }      // whoever was bones when the pane broke stays bones for as long as it takes to get through a grating
      if (F) for (const [o, x, y] of F) if (!o.out && !o.dead) { const v = o.body.getLinearVelocity(); v.x = x; v.y = y; o.body.setLinearVelocity(v); }      // she digs in her heels whenever she stands on something. Being thrown out of a cab is not standing
    };
  }

  function squeezed(s, o) { const p = o.body.getPosition(); return s.tr.plows.some(q => { if (q.out || q.dead || q.face !== -o.dir) return false; const c = q.body.getPosition(), d = (c.x - p.x) * o.dir - (o.w + q.w) / 2; return d > -0.1 && d < 1 && abs(c.y - p.y) < 1 && s.bunnies.some(b => { if (b.dead || b.cabbed) return false; const e = b.body.getPosition(); return (e.x - p.x) * o.dir > o.w / 2 && (c.x - e.x) * o.dir > 0 && e.y < p.y + 0.9; }); }); }
  { const X = Sim.X, busy1 = X.busy; X.busy = s => busy1(s) || !!(s.hang9 && s.hang9.some(o => o.pause9 && !o.dead)) || !!(s.tr && s.tr.on && s.tr.blades.length && (s.bots.some(o => o.out && !o.dead) || s.bots.some(o => !o.out && !o.dead && o.jet && s.t - o.jet < 0.1 && o.body.getLinearVelocity().y > 0.3))); }      // somebody on her way up to a fan is worth waiting for

  const FORTS = {
    tr21: {
      world: 0, name: 'Product Recall', q: 'quickie fluff quickie fluff', tough: 1, star: ['shots', 2], pom: [12000, 16000], tip: 'He is a plow. Let him push',
      hints: ['The ball has a sticker on it. Recall brings it back the way it came, through whoever is standing there.', 'It is on the wrong side of the hump. But right behind it there is somebody who does nothing but push.', 'A double over the roof, far enough back that he can see it through the skylight. When the ball is over the hump, hit Recall.'],
      lines: [['a ghost he can see through the skylight, then Recall', 'quickie:34:x19', 'fluff:23.4:-:1:3'], ['a ghost right over the ball: it never gets across the hump', 'quickie:30:x14', 'fluff:23.4:-:1:3']],
      two: { q: 'quickie quickie fluff fluff', tough: 1, star: ['ghosts', 1], pom: [8500, 12500],
        hints: ['There is another one at the far end now, and he is looking right at the ball.', 'He has to turn around first. A double behind him, out past the far end, will do.', 'The far one first. Then one over the roof for the pusher. Then Recall.'],
        lines: [['turn the far one around, then the pusher, then Recall', 'quickie:62:x25', 'quickie:34:x19:1:2', 'fluff:23.4:-:1:3'], ['the one spot they can both see', 'quickie:58:x26', 'quickie:23.4:-:1:3'], ['like last time: it bounces off the far one', 'quickie:34:x19', 'quickie:23.4:-:1:3']] },
      build(b, two) {
        b.placard(['RETURNS', 'THE WAY IT CAME'], 6.35, 0, 4, 2.15, { b: 1.3 }); const H = 3.3, T = 3.85;
        const R = two ? 26.8 : 24.4; b.panel(10.4, R, 0, T, { c: CLINIC, lines: 1.1, bits: [ad(two ? 25.3 : 18.6, two ? 2.3 : 2.12, ['LOST IT?', 'LOOK DEEPER'], '#e07a5a', 1.05, 1.45)] });
        b.land('clinic', [[10, 0], [R, 0], [R, .3], [19.6, .3], [15.9, 1.7], [15.5, 1.78], [15.1, 1.7], [14.5, 1.35], [14.1, 1.27], [13.7, 1.35], [13.2, 1.5], [10.4, 1.5], [10.4, H], [13.3, H], [13.3, T], [10, T]]);
        b.land('clinic', two ? [[15.4, H], [19.8, 1.95], [22.8, 1.95], [22.8, 2.5], [20, 2.5], [15.8, T], [15.4, T]] : [[15.4, H], [R, H], [R, 0], [R + .5, 0], [R + .5, T], [15.4, T]]); if (two) b.land('clinic', box(R, R + .5, 0, 3.4));
        b.guy('plowboy', 11.5, 1.5); b.put('bowling', 14.1, 1.27, { heavy: 2.2 }); b.tag(); b.recall(11.9, 4.75);
        if (two) { b.guy('plowboy', 21.7, .3); b.bot('mini', 24.4, .3); } else for (const x of [20.4, 21.8, 23.2]) b.bot('mini', x, .3);
      }
    },
    tr22: {
      world: 0, name: 'Clogged', q: 'quickie fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [8000, 12000], tip: 'First he is in the way. Then he is the way',
      hints: ['There is a toilet in the middle of the road, and the ball does not fly over toilets.', 'Plowboy has exactly the right size for it. He just has to be invited.', 'A double on the far side, and he drops in. Push the ball over his back. When it is through with them, flush.'],
      lines: [['into the bowl, the ball over his back, then flush', 'quickie:42:x18', 'fluff:28:-:1:2', 'fluff:31:-:1:3'], ['the ball first: it is gone', 'quickie:28', 'fluff:31:-:1:3']],
      two: { q: 'quickie fluff fluff fluff fluff', tough: 1, star: ['shots', 4], pom: [8000, 12000],
        hints: ['That is a bigger bowl. He goes all the way down, and the ball goes in right after him.', 'The nurse has a pill that makes a robot bigger. It hangs right over the bowl.', 'Get him in there first, then call the nurse. When he fills it out, the ball over his back, and flush.'],
        lines: [['into the bowl, the pill, the ball, then flush', 'quickie:44:x18', 'fluff:-6:-:1:1', 'fluff:30:-:1:2', 'fluff:33:-:1:3'], ['no pill: the ball goes in after him', 'quickie:44:x18', 'fluff:30:-:1:2', 'fluff:33:-:1:3']] },
      build(b, two) {
        b.placard(['RESTROOM', two ? 'FOR BIG JOBS ONLY' : 'PLEASE FLUSH'], 5.6, 0, 3.6, 2.15, { b: 1.3 });
        const Y = two ? 2.9 : 2.4, Q = Y + 1.3, x0 = 15.8, w = two ? 2.6 : 1.75, x1 = x0 + w, D = two ? 1.6 : 1.02, G = Y - D - .3, R = x1 + 7.4, S = .9;
        b.land('clinic', [[8, 0], [x0 - .3, 0], [x0 - .3, G], [x0, G], [x0, Y], [12.2, Y], [11.4, Y + .2], [10.6, Y + .75], [9.9, Y + 1.25], [9.55, Y + 1.4], [9.2, Q], [8, Q]]); b.put('bowling', 8.75, Q, { heavy: 2.2 });
        b.land('clinic', [[x1, G], [x1 + .3, G], [x1 + .3, 0], [R + .5, 0], [R + .5, Y + 1.9], [x1 + .4, Y + 1.9], [x1 + .4, Y + 1.35], [R, Y + 1.35], [R, Y - S], [x1 + .5, Y], [x1, Y]]); b.panel(x1 + .4, R, Y - S, Y + 1.35, { c: CLINIC, lines: 1.1 }); b.panel(x0 - .3, x1 + .3, 0, G, { c: ['#2b3a40', '#1c2a30'], lines: 1 }); b.panel(x0, x1, G, Y, { c: ['#5f838f', '#2c4752'] }); b.panel(x0 - .55, x1 + .4, Y, Y + 2.7, { c: CLINIC, lines: .8, bits: [['loo9', x0 + w / 2, Y + 1.24, w, 2.5]] });
        b.slider(x0 + w / 2, G, w, .3, 'A'); b.vat(x0 - .3, x1 + .3, 0, G - .35); b.plunger(x1 + 1.5, Y + 2.4, 'A'); if (two) { b.pill('blue', x0 + w / 2, Y + 3.2, { by: 'B' }); b.land('clinic', box(7.25, 8, 0, 1.1)); b.plunger(7.6, 1.6, 'B'); }
        b.guy('plowboy', 13.9, Y); b.cork(); for (const x of [x1 + 2.6, x1 + 4, x1 + 5.4]) b.bot('mini', x, Y - S * (x - x1 - .5) / (R - x1 - .5), { hpk: 1.5 });
      }
    },
    tr23: {
      world: 0, name: 'Call Her a Cab', q: 'quickie quickie fluff quickie', tough: 1, star: ['onefare', 0], pom: [6000, 10000], tip: 'A cab takes anybody',
      hints: ['The cab takes whoever lands in its seat. Nobody has to ask for a ride.', 'She would never climb in by herself. But she runs from whatever comes too close, and there is a hatch in that floor.', 'Scare her to the left until she stands on the hatch over the seat. That takes two. Then hit the plunger.'],
      lines: [['two scares, then the hatch', 'quickie:67:x19', 'quickie:71:x16.5:1:2', 'fluff:-5:-:1:1'], ['from the left: she runs the wrong way', 'quickie:60:x14.5', 'quickie:67:x19:1:2', 'fluff:-5:-:1:1']],
      two: { q: 'quickie quickie fluff quickie fluff', tough: 1, star: ['shots', 3], pom: [10000, 14000],
        hints: ['One cab, one seat, two ladies.', 'The plunger opens both hatches. One of them is over the seat, and the other one is over the road.', 'The near one first: one scare, and she stands on the near hatch. Then the far one, onto the far hatch. Then the plunger. One gets a ride, and the other one gets the cab.'],
        lines: [['the near one, the far one, both hatches', 'quickie:72.7:x15.4', 'quickie:56:x22.6:1:2', 'fluff:-5:-:1:2'], ['the far one first: she ends up in the way of the near one', 'quickie:60:x22.8', 'quickie:72.5:x15.4:1:2', 'fluff:-5:-:1:2']] },
      build(b, two) {
        b.placard(['TAXI STAND', two ? 'LADIES MAY SHARE' : 'SHE IS NOT DRIVING'], two ? 5.4 : 5.6, 0, two ? 3.4 : 3.6, 2.15, { b: 1.3 }); const Y = 3.9, C = two ? 12.3 : 13.3, S = C - .56, L = C - 4.5, E = two ? 21.8 : 21.4, R = two ? 23.2 : 20.6, V = two ? 25.2 : 24.4;
        b.panel(L + .4, R - .2, 0, 6.6, { c: CLINIC, lines: 1.2, bits: [['eye9', two ? 9.6 : 10.9, 5.35, .5], ad(two ? 19.7 : 18, 2.05, ['DIVORCE?', 'CALL BEFORE SHE DOES'], '#c85a9a', 1.2, 1.6)] }); b.cab(C, 0, E, { v: 8.4, u: 4 }); const hatch = x => b.slider(x, Y - .35, 2.12, .35, 'A');
        b.land('clinic', [[L, Y - .35], [S - 1.05, Y - .35], [S - 1.05, Y], [L + .4, Y], [L + .4, Y + 1.4], [L, Y + 1.4]]); hatch(S);
        if (two) { b.land('clinic', [[S + 1.05, Y - .35], [S + 3.3, Y - .35], [S + 3.3, Y - 1.2], [S + 5.6, Y - 1.2], [S + 5.6, Y], [S + 5.3, Y], [S + 5.3, Y - .9], [S + 3.6, Y - .9], [S + 3.6, Y], [S + 1.05, Y]]); hatch(S + 6.65); b.land('clinic', box(S + 7.7, R, Y - .35, Y)); } else b.land('clinic', box(S + 1.05, R, Y - .35, Y));
        b.land('clinic', box(L, L + .4, 0, Y - .3)); b.land('clinic', box(L - .75, L, 0, 1.1)); b.plunger(L - .4, 1.6, 'A');
        if (two) { b.guy('wife', S + 2.4, Y); b.guy('wife', S + 9.05, Y); } else { b.guy('wife', S + 4.8, Y); b.bot('mini', 17, 0); b.bot('mini', 19, 0); }
        b.land('clinic', box(V, V + .4, 0, 1.1)); b.vat(V + .4, V + 5.4, 0, .8); b.land('clinic', box(V + 5.4, V + 5.8, 0, 2.6));
      }
    },
    tr24: {
      world: 0, name: 'Maximum Occupancy', q: 'fluff quickie quickie fluff fluff', tough: 1, star: ['onecall', 0], pom: [9000, 13000], tip: 'It holds one robot. One thin robot',
      hints: ['That elevator was built for one robot, and he only just fits.', 'There is a blue pill on the ground floor. After that he would still get in. He just would not like the ceiling.', 'The bell takes him down. A double past the far end sends him over the pill and through the crowd. One in front of the house calls him back in. Then Recall.'],
      lines: [['down, out over the pill, back in, and up', 'fluff:10', 'quickie:54:x26.8:1:1', 'quickie:-4:x8:1:3', 'fluff:40:-:1:3'], ['down and up again: he enjoyed that', 'fluff:10', 'quickie:40:-:1:2']],
      two: { q: 'quickie fluff quickie fluff quickie', tough: 1, star: ['shots', 4], pom: [12500, 16500],
        hints: ['Somebody is downstairs already, right next to the pill.', 'It makes a difference who gets it. The one in the elevator can wait.', 'A double past the far end, and the one downstairs takes the pill on his way. The bell. A double in front of the house, and he squeezes in with the other one. Then Recall.'],
        lines: [['the one downstairs gets the pill, the other one comes down, and both go up', 'quickie:54:x26.8', 'fluff:10:-:1:2', 'quickie:-4:x8:1:2', 'fluff:40:-:1:3'], ['the bell first, like last time', 'quickie:10', 'fluff:80:-:1:1', 'quickie:54:x26.8:1:1', 'fluff:40:-:1:3']] },
      build(b, two) {
        b.placard(['ELEVATOR', 'MAX. ONE ROBOT'], 5.6, 0, 3.6, 2.15, { b: 1.3 }); const L = 9.8, S0 = L + .4, S1 = S0 + 2.9, Y = 4.3, F = .2, H = 2.35, R = 24, m = (S0 + S1) / 2, C = Y + .2 + 1.24;
        b.panel(S0, R, 0, H, { c: CLINIC, lines: 1.1, bits: [ad(22.7, 1.34, ['TOO TIGHT?', 'BREATHE OUT'], '#e07a5a', .95, 1.15)] }); b.panel(S0, S1, H, C, { c: CLINIC, lines: 1.1 });
        b.land('clinic', box(L, S0, 0, .55)); b.bars(S0 - .2, S0, .55, 1.95); b.land('clinic', [[L, 1.95], [S0, 1.95], [S0, C], [S1, C], [S1, H], [R, H], [R, 1.95], [R + .4, 1.95], [R + .4, H + .5], [S1 + .4, H + .5], [S1 + .4, C + .45], [L, C + .45]]);
        b.land('clinic', box(S1, R, 0, F)); b.land('clinic', box(R, R + .4, 0, .55)); b.bars(R, R + .2, .55, 1.95);
        for (const x of [S0 + .15, S1 - .15]) { b.latch(x, Y - .16, .3, .16, 'B'); b.tag(); } b.put('gurney', m, Y, { w: 2.7, h: .2, heavy: 6 }); b.tag(); b.slow(.15); b.drag(3); b.guy('plowboy', m, Y + .2);
        b.pill('blue', 16.2, F + .75); b.bot('mini', 18.4, F); b.bot('sweeper', 19.8, F); b.bot('mini', 21.2, F); if (two) b.guy('plowboy', 14.5, F); b.land('clinic', box(L - .7, L, 2.6, 2.85)); b.bell(L - .4, 2.85, 'B', .7); b.recall(m, C + 1.05);
      }
    },
    tr25: {
      world: 0, name: 'Second Marriage', boss: true, q: 'quickie fluff fluff quickie fluff quickie', tough: 1, star: ['shots', 4], pom: [13500, 17500], tip: 'What has come down goes back up. And then?',
      hints: ['A chandelier only falls once. Unless it has a sticker on it, and somebody presses Recall.', 'He runs over whoever stands between him and a double. Even family.', 'A double high over the chandelier: he runs over one of them and stops right under it. Cut the rope and open the door. Then Recall, and while it hangs up there, chase the other one in under it.'],
      lines: [['over the first one, the chandelier, and the second one under it when it comes down again', 'quickie:64:x15.4', 'fluff:44:-:1:2', 'fluff:19:-:1:2', 'quickie:-2:-:1:1.2'], ['the same, with the rope cut on the way to the plunger', 'quickie:73:x15.8', 'fluff:44:-:1:2', 'fluff:19:-:1:2', 'quickie:-2:-:1:1.2'], ['the chandelier first: there is nobody under it', 'quickie:44', 'fluff:19:-:1:2']],
      two: { q: 'fluff quickie fluff quickie fluff fluff', tough: 1, star: ['shots', 4], pom: [9500, 13500],
        hints: ['His wheels are clamped, and he could not stand in a worse place.', 'There is a wife behind each door. And every time the chandelier goes up, there is room under it for one more.', 'Cut the rope. A double behind the one on the right, and Recall: she runs in while it is up there. Then the one on the left, and Recall again.'],
        lines: [['the rope, then one wife at a time', 'fluff:46', 'quickie:63.5:l.4:1:2', 'fluff:20:-:1:.3', 'quickie:-4:x12.5:1:3', 'fluff:20:-:1:.3'], ['both of them at once', 'fluff:46', 'quickie:63.5:l.4:1:2', 'fluff:20:-:1:0', 'quickie:-4:x12.5:1:0'], ['Recall with nobody behind her: she stays where she is', 'fluff:46', 'quickie:20:-:1:2', 'fluff:20:-:1:3']] },
      build(b, two) {
        b.placard(two ? ['WEDDING HALL', 'THIRD ONE IS FREE'] : ['WEDDING HALL', 'NO REFUNDS ON THE FIRST ONE'], 5.6, 0, 3.6, 2.15, { b: 1.3 });
        const M = 17.8, R = two ? 23.6 : 25.6, D = 2.8; b.panel(10.2, R, 0, 11, { c: ['#5a3a5c', '#3b2440'], lines: 1.4, bits: [ad(13, 4.75, ['NO. 1', 'GOT THE HOUSE'], '#a87a3a', 1.2, 1.65), ad(two ? 21.6 : 22.8, two ? 4.75 : 4.9, ['NO. 2', 'GETS THE REST'], '#c85a9a', 1.2, 1.65), ['mars9', 13, 8.3, 2, 1.7], ['mars9', two ? 21.6 : 22.8, 8.3, 2, 1.7]] }); b.land('clinic', box(R, R + .6, 0, two ? 5 : 3.3)); b.plunger(R + .2, two ? 5.5 : 3.8, 'D');
        b.land('clinic', [[10.2, 2.5], [M - D + .3, 2.5], [M - D + .3, 2.85], [10.6, 2.85], [10.6, 5.4], [10.2, 5.4]]); b.slider(M - D, 0, .3, 2.5, 'D'); b.recall(9.65, 4.3);
        b.hang('lustre', M, 5.8, 10.2, { w: 3, h: 1.1, two: false }); b.tag(); b.linger(1.6);
        b.guy('wife', M - 4.1, 0); if (two) { b.land('clinic', box(M + 2.3, M + 2.9, 2.5, 2.85)); b.slider(M + 2.6, 0, .3, 2.5, 'D'); b.guy('wife', M + 3.5, 0); b.guy('plowboy', M, 0, { boot: 1 }); } else { b.guy('wife', 21, 0); b.guy('plowboy', 24, 0); }
      }
    },
    tr26: {
      world: 1, name: 'Tag Team', q: 'quickie fluff quickie fluff', tough: 1, star: ['ghosts', 1], pom: [10000, 14000], tip: 'One double, two admirers',
      hints: ['A plow on a grating is perfectly safe. A skeleton on a grating is not.', 'They both come running for a double. One of them on the ground, and one in the air.', 'Leave a double in the air, right over the grating. He stops under it, and the officer takes care of the rest. Then take care of the officer.'],
      lines: [['a ghost in the air over the grating, then the officer while he has his hands full', 'quickie:24:x16.2', 'fluff:29:-:1:.4'], ['the officer first: now there is nobody to x-ray anybody', 'quickie:50', 'fluff:29:-:1:1', 'quickie:24:x16.2:1:2']],
      two: { q: 'quickie quickie fluff quickie fluff', tough: 1, star: ['shots', 3], pom: [15500, 19500],
        hints: ['He is behind bars, they are in the middle, and the pit is on our side.', 'Bones go through bars sideways, too.', 'A double over the bars, and he drives through them as a skeleton. The next one over the pit, and he takes everybody along. Then the officer.'],
        lines: [['through the bars, over the crowd and into the pit, then the officer', 'quickie:26:x18', 'quickie:21:x11.2:1:1', 'fluff:24:-:1:.4'], ['straight over the pit: he never gets past the bars', 'quickie:21:x11.2', 'quickie:24:-:1:.4']] },
      build(b, two) {
        b.placard(two ? ['NO ENTRY', 'EXCEPT BONES'] : ['ROAD WORK', 'MIND THE GRATE'], 6.35, 0, 4, 2.15, { b: 1.3 }); const Y = 1.5, G0 = 15.2, G1 = 17.8, H = Y + 1.9;
        if (two) {
          const L = 10.2, P = 12.8, B = 17.6, h = Y + 1.7; b.panel(L + .4, 24, Y, h, { c: CUSTOMS, lines: 1.2, bits: [ad(19.3, 2.36, ['WIDE LOAD', 'THAT MEANS YOU'], '#3fa8c8', 1.05, 1.1)] }); b.panel(L + .4, P, 0, Y, { c: ['#3a2a30', '#241a20'], lines: 1 });
          b.land('customs', box(L, L + .4, 0, h + .2)); b.land('customs', [[P, 0], [24.4, 0], [24.4, h + .2], [20.7, h + .2], [20.7, h - .1], [24, h - .1], [24, Y], [P, Y]]); b.bars(L + .4, 20.7, h, h + .2); b.bars(B - .1, B + .1, Y, h); b.vat(L + .4, P, 0, .8, { look: 'shred' });
          b.bot('mini', 13.6, Y); b.bot('sweeper', 14.8, Y); b.bot('mini', 16, Y); b.guy('plowboy', 21.8, Y); b.guy('patdown', 22.6, 7.8); return;
        }
        b.panel(11.4, 23.6, Y, H, { c: CUSTOMS, lines: 1.2, bits: [ad(19.3, 2.46, ['WIDE LOAD', 'THAT MEANS YOU'], '#3fa8c8', 1.05, 1.2), ['lamp9', 12.9, 3.1]] }); b.panel(G0, G1, 0, Y, { c: ['#3a2a30', '#241a20'], lines: 1 });
        b.land('customs', [[11, 0], [G0, 0], [G0, Y], [11.4, Y], [11.4, H], [G0 - 1.1, H], [G0 - 1.1, H + .45], [11, H + .45]]); b.land('customs', [[G1, 0], [24, 0], [24, H + .45], [19.8, H + .45], [19.8, H], [23.6, H], [23.6, Y], [G1, Y]]);
        b.land('glass9', box(G0 - 1.1, 19.8, H + .1, H + .35)); b.clear(); b.bars(G0, G1, Y - .2, Y); b.vat(G0, G1, 0, .8, { look: 'shred' }); b.guy('plowboy', 21.8, Y); b.guy('patdown', 22.6, 7.8);
      }
    },
    tr27: {
      world: 1, name: 'Jaywalkers', q: 'fluff clod fluff', tough: 1, star: ['shots', 2], pom: [8000, 12000], tip: 'Everybody stops for a good show',
      hints: ['The cab runs over anybody who stands in the road. Right now nobody does.', 'They would all come down for a talking head. There is one up on that screen, and the bell on the roof turns him on.', 'Ring the bell, and wait until they are all in the road. Then Chode at the button over the cab. That opens the barrier, and he drops right into the back seat.'],
      lines: [['the show, and then one Chode for the barrier and the cab', 'fluff:35', 'clod:24:-:1:2'], ['the barrier first, but without a passenger', 'fluff:17', 'clod:38:-:1:2', 'fluff:-4:-:1:2'], ['the cab first: nobody is in the road yet', 'fluff:17', 'clod:-2:-:1:2', 'fluff:35:-:1:3']],
      two: { q: 'fluff quickie clod quickie', tough: 1, star: ['shots', 3], pom: [11500, 15500],
        hints: ['Plowboy does not watch television. He just stands in the road, and the cab does not run over a plow that is looking at it.', 'There is a window in the back wall. It has bars, but he can see out.', 'Ring the bell. When they are all in the road, leave a double out behind the house: he goes right through them. Then send the cab after him.'],
        lines: [['the show, the plow through the audience, and the cab up his behind', 'fluff:35', 'quickie:54:x27:1:2', 'clod:-2:-:1:3'], ['no cab: he runs them over and gets away with it', 'fluff:35', 'quickie:54:x27:1:2']] },
      build(b, two) {
        b.placard(two ? ['TONIGHT', 'STANDING ROOM ONLY'] : ['ROAD CLOSED', 'DURING THE SHOW'], 5.4, 0, 3.4, 2.15, { b: 1.3 }); const E = two ? 18.2 : 17.8, T = 16.9, L = 12.6, S = 19.6, R = 23.6, H = 5.4, h = 3;
        b.cab(10.2, 0, E, { v: 2.5, u: 2 }); b.late(); b.panel(L + .4, S - .6, 0, H, { c: CUSTOMS, lines: 1.2, bits: [ad(14.5, 3.6, ['FREE SHOW', 'HANDS WHERE WE SEE THEM'], '#c85a9a', 1.25, 1.65)] }); b.panel(S - .6, R, 0, h, { c: CUSTOMS, lines: 1.2, bits: [['lamp9', 21.4, 2.6]] });
        b.land('customs', [[L, 2.2], [L + .5, 2.2], [L + .5, H], [S - 1.1, H], [S - 1.1, h], [R, h], [R, two ? 1.9 : .3], [R + .4, two ? 1.9 : .3], [R + .4, h + .4], [S - .6, h + .4], [S - .6, H + .4], [L, H + .4]]); b.land('customs', [[S, 0], [R + .4, 0], [R + .4, .55], [R, .55], [R, .3], [S, .3]]); if (two) b.bars(R, R + .2, .55, 1.9);
        if (!two) { b.slider(L + .25, 0, .3, 2.2, 'A'); b.land('customs', box(L - .9, L, 2.6, 2.9)); b.plunger(L - .45, 3.4, 'A'); }
        /* the screen */ b.bars(T - .75, T + .75, 2.7, 2.9); b.bars(T - .85, T - .65, 2.9, H); b.bars(T + .65, T + .85, 2.9, H); b.latch(T, 3.5, .5, .16, 'B'); b.head(T, 3.582, { fuse: 14 }); b.bell(17, H + .4, 'B', .7);
        b.bot('mini', 20.06, .3); b.bot('max', 21.38, .3, { hpk: 2.4 }); b.bot('sweeper', 22.92, .3); if (two) b.guy('plowboy', 14.3, 0, { hpk: 1.5 });
      }
    },
    tr28: {
      world: 1, name: 'Press Conference', q: 'fluff clod quickie fluff', tough: 1, star: ['shots', 3], pom: [12000, 16000], tip: 'No further questions',
      hints: ['They all come when the head starts talking. If somebody opens the door for them.', 'Where they stand and listen, there is a grating, and a shredder under it. All that is missing is an x-ray.', 'Open the door and ring the bell. When they stand on the grating, a double on the roof right above it. They go down, and the head takes the officer with him.'],
      lines: [['the door, the show, and security', 'fluff:35', 'clod:16:-:1:2', 'quickie:33:x16.8:1:1.2'], ['no officer: they just stand there and listen', 'fluff:35', 'clod:16:-:1:2']],
      two: { q: 'fluff clod quickie quickie fluff', tough: 1, star: ['multi', 5], pom: [22500, 26500],
        hints: ['Two rooms, one plunger. When one door opens, the other one shuts.', 'The ones on the right can walk in right away. The ones on the left are waiting for you. And he is only going to talk for so long.', 'Ring the bell. When the right side is in, hit the plunger for the left side. Then a double on the roof before he is done.'],
        lines: [['the show, the other door, and security', 'fluff:13.5', 'clod:35:-:1:.4', 'quickie:33:x16.8:1:.6'], ['like last time: half of them stay in their room', 'fluff:35', 'clod:13.5:-:1:2', 'quickie:33:x16.8:1:1.2']] },
      build(b, two) {
        b.placard(['PRESS ROOM', 'NO FURTHER QUESTIONS'], 6, 0, 3.8, 2.15, { b: 1.3 }); const T = 17, Y = 1.3, L = two ? 10.4 : 14.2, R = 24.4, H = 4.95, h = 3.5, G = 2.2;
        b.panel(L + .4, R, Y, h, { c: CUSTOMS, lines: 1.2, bits: [ad(22, 2.74, ['NO COMMENT', 'NO PANTS'], '#3fa8c8', 1.25, 1), ...(two ? [ad(12.4, 2.74, ['LEAKS', 'ARE NORMAL AT HIS AGE'], '#e07a5a', 1.25, 1)] : [])] }); b.panel(T - 2.4, T + 2.4, h, H, { c: CUSTOMS, lines: 1.2 }); b.panel(T - G, T + G, 0, Y, { c: ['#3a2a30', '#241a20'], lines: 1 });
        b.land('customs', [[T + G, 0], [R + .4, 0], [R + .4, h + .3], [T + 2.8, h + .3], [T + 2.8, H + .25], [T - 2.8, H + .25], [T - 2.8, h + .3], [L, h + .3], [L, 0], [T - G, 0], [T - G, Y], [L + .4, Y], [L + .4, h], [T - 2.4, h], [T - 2.4, H], [T + 2.4, H], [T + 2.4, h], [R, h], [R, Y], [T + G, Y]]);
        b.bars(T - G, T + G, Y - .22, Y - .02); b.vat(T - G, T + G, 0, .7, { look: 'shred' }); b.slider(T + 2.6, Y, .3, h - Y, 'A', { open: two ? 1 : 0 }); if (two) b.slider(T - 2.6, Y, .3, h - Y, 'A');
        b.land('glass9', [[T - .85, 3.3], [T + .85, 3.3], [T + .85, H], [T + .7, H], [T + .7, 3.45], [T - .7, 3.45], [T - .7, H], [T - .85, H]]); b.clear(); b.latch(T, 3.95, .5, .16, 'B'); b.head(T, 4.032, { fuse: two ? 8 : 6 });
        b.plunger(T + 1.7, H + .7, 'A'); b.land('customs', box(L - .7, L, 2.5, 2.75)); b.bell(L - .4, 2.75, 'B', .7);
        b.bot('max', 20.68, Y, { hpk: 3 }); b.bot('mini', 22.02, Y); b.bot('max', 23.36, Y, { hpk: 3 }); if (two) { b.bot('max', 13.2, Y, { hpk: 3 }); b.bot('sweeper', 11.7, Y); } b.guy('patdown', 25, 7.4);
      }
    },
    tr29: {
      world: 1, name: 'Connecting Flight', q: 'fluff quickie fluff quickie fluff', tough: 1, star: ['shots', 3], pom: [16500, 20500], tip: 'One stop for a second x-ray',
      hints: ['Bones last for about a second. After that, a ball is a ball again.', 'The gate gets it through the first grating. For the second one it needs another x-ray, and there is an officer around.', 'Push the ball through the gate. Then a double over the second grating, so that he comes and has a look at it. Then the officer himself, while he is at it.'],
      lines: [['the ball, the officer over it, then the officer', 'fluff:41', 'quickie:42:x21:1:3', 'fluff:46:-:1:.4'], ['the officer first: the ball stays where it is', 'fluff:46', 'quickie:41:-:1:2']],
      two: { q: 'fluff quickie quickie fluff quickie fluff', tough: 1, star: ['shots', 4], pom: [16500, 20500],
        hints: ['The gate is out of order. There is only one x-ray left around here, and it wears a hat.', 'Nobody says he cannot look at the same ball twice.', 'Push the ball onto the first grating, and leave a double over it. When it is through, leave one over the second grating. Then him, before he flies home.'],
        lines: [['the ball, the officer over it, and over it again, then the officer', 'fluff:41', 'quickie:42:x15.5:1:3', 'quickie:42:x21:1:3', 'fluff:46:-:1:.4'], ['like last time: it never gets through the first one', 'fluff:41', 'quickie:42:x21:1:3', 'quickie:46:-:1:.4']] },
      build(b, two) {
        b.placard(['CONNECTING FLIGHT', 'PLEASE HOLD YOUR BALLS'], 5.8, 0, 3.8, 2.15, { b: 1.3 }); const L = 10.2, R = 22.4, G = 14, D = 20.2;
        b.panel(L + .4, R, 0, 2.8, { c: CUSTOMS, lines: 1.2, bits: [ad(12.6, 1.36, ['LAYOVER', 'ON TOP COSTS EXTRA'], '#3fa8c8', 1.2, 1.5)] }); b.panel(L + .4, R, 3.1, 6, { c: CUSTOMS, lines: 1.2, bits: [['lamp9', 17.6, 5.4]] });
        /* upstairs: the ball, a slope and the first gate, and then nothing but bars */ b.land('customs', [[L, 0], [L + .4, 0], [L + .4, 5.8], [G, 5.8], [G, 6.05], [12.9, 6.25], [12.1, 6.42], [11.8, 6.43], [11.3, 6.38], [10.8, 6.43], [L, 6.43]]); b.put('bowling', 11.3, 6.38, { heavy: 2.2, strong: 9 }); if (!two) b.xgate(G - .35, 6.1, 2.1); b.bars(G, 16.6, 5.8, 6); b.land('customs', two ? [[16.6, 5.75], [R, 5.75], [R, 6.05], [17.2, 6.05], [16.9, 6.5], [16.6, 6.5]] : box(16.6, R, 5.75, 6.05));
        /* the floor below, down to the second set of bars */ b.land('customs', [[L + .4, 4.6], [D, 2.75], [D, 3.1], [L + .4, 4.95]]); b.bars(D, R, 2.8, 3); b.land('customs', box(R, R + .4, 0, 6.05));
        b.land('customs', [[14.6, 0], [R, 0], [R, 1.25], [20.3, 1.1]]); b.bot('mini', 18.4, 3.45); b.bot('mini', 19.5, 3.24); b.bot('max', 21.4, 1.18); b.bot('mini', 17, .47); b.bot('mini', 15.6, .2); b.guy('patdown', 25, 7.6);
      }
    },
    tr30: {
      world: 1, name: 'Mile High Club', boss: true, q: 'quickie fluff quickie fluff', tough: 1, star: ['multi', 5], pom: [15500, 19500], tip: 'He is already looking at them. Leave him there',
      hints: ['Break the pane, and everything that is loose goes out through it. Bars do not hold bones.', 'The officer is on them already. The one who holds on is Plowboy, unless he has somebody to chase.', 'A double right under the officer: Plowboy comes running, and the officer stays where he is. Then the pane.'],
      lines: [['a ghost right under the officer, then the pane', 'quickie:22:x16', 'fluff:54:-:1:.8'], ['a ghost next to Plowboy: the officer goes there, and the bars hold the others', 'quickie:18:x19', 'fluff:54:-:1:.4'], ['the pane first: Plowboy holds on', 'quickie:54', 'fluff:0:-:1:1']],
      two: { q: 'fluff quickie fluff quickie fluff', tough: 1, star: ['shots', 3], pom: [18000, 22000],
        hints: ['They are under a solid roof this time, and he is shining his light on nobody.', 'They would get up and move for a talking head.', 'Ring the bell, so that they come and stand in his light. A double right under the officer. Then the pane.'],
        lines: [['the show, the ghost, the pane', 'fluff:4', 'quickie:22:x16:1:1', 'fluff:54:-:1:.4'], ['the pane first: nobody is standing in the light yet', 'fluff:54', 'quickie:22:x16']] },
      build(b, two) {
        b.placard(['MILE HIGH CLUB', 'MEMBERS ONLY'], 6, 0, 3.8, 2.15, { b: 1.3 });
        b.land('customs', [[11.4, 6.4], [12, 6.4], [15.4, 8.7], [15.4, 9.1], [11.4, 6.9]]); b.land('customs', [[18.6, 8.7], [23.4, 6.2], [23.4, 0], [24, 0], [24, 6.6], [18.6, 9.1]]); b.dome(17, 9.08, 3.2); b.panel(19.6, 23.4, 2, 5.7, { c: CUSTOMS, lines: 1.2, bits: [ad(21.5, 3.86, ['SEAT BELTS', 'OFF WHENEVER YOU FEEL LIKE IT'], '#c85a9a', 1.5, 1.9)] });
        const C0 = 14, C1 = 17.6, H = 1.25, A = two ? 10 : C0; b.land('customs', two ? [[A - .4, 0], [A, 0], [A, H], [C0, H], [C0, H + .2], [A - .4, H + .2]] : box(A - .4, A, 0, H + .2)); b.bars(C0, C1, H, H + .2); b.panel(A, C1, 0, H, { c: CUSTOMS, lines: 1.2 });
        if (two) { b.land('glass9', box(C1, C1 + .3, 0, H + .2)); b.clear(); b.land('customs', box(C1 + 1.6, C1 + 2, 0, 1.6)); b.latch(C1 + .95, .5, .5, .16, 'B'); b.head(C1 + .95, .582, { fuse: 9 }); b.bell(10.3, H + .2, 'B', .7); b.bot('max', 13, 0, { hpk: 3 }); b.bot('max', 11.2, 0, { hpk: 3 }); }
        else { b.land('customs', box(C1, C1 + .4, 0, H + .2)); b.bot('mini', 14.82, 0); b.bot('sweeper', 15.9, 0); b.bot('mini', 16.98, 0); } b.guy('plowboy', 22.5, 0, { hpk: 8 }); b.land('customs', box(21.2, 23.4, 1.7, 2)); b.guy('patdown', 15.9, 5);
      }
    },
    tr31: {
      world: 2, name: 'Going Up', q: 'quickie clod quickie quickie', tough: 1, star: ['shots', 3], pom: [6000, 10000], tip: 'Tap where you want to get off',
      hints: ['Gas lifts anybody, even you. And it holds you up there until you tap.', 'With two grates open it goes to the first floor. With one it goes to the second.', 'Throw Quickie in at the bottom, and tap when he floats at the first floor. Then Chode on the other grate, and ride to the second.'],
      lines: [['the first floor, a plug, and the second floor', 'quickie:0:2.2', 'clod:-12:-:1:2', 'quickie:0:2.6:1:2'], ['Chode in the elevator: now it is out of order', 'quickie:0:2.2', 'clod:0:-:1:2', 'quickie:0:2.6:1:2']],
      two: { q: 'quickie fluff quickie quickie', tough: 1, star: ['shots', 3], pom: [9500, 13500],
        hints: ['Plowboy sits on the other grate, and his behind is right there in front of you. Do not.', 'As long as he sits there, the elevator goes to the second floor. After that, it never will again.', 'The second floor first. Then his behind. Then the first floor.'],
        lines: [['the second floor while he is still sitting there, then his behind, then the first floor', 'quickie:0:2.6', 'fluff:-16:-:1:2', 'quickie:0:2.2:1:2'], ['his behind first: nobody gets to the second floor anymore', 'quickie:-16', 'fluff:70:-:1:1', 'quickie:0:2.2:1:2', 'quickie:0:2.2:1:2']] },
      build(b, two) {
        b.placard(['ELEVATOR', 'RUNS ON BEANS'], 17.4, 0, 2.8, 1.85, { b: 1.3 }); const F = .3, B = 7, V = 12.2, P = 6.6, A = V - 1.05, C = V + 1.05, R = 21.4, Y1 = 2.5, Y2 = 5.8, G = 1.75, T = 8.4;
        b.land('sleaze', [[B - 1.4, 0], [B + 1.4, 0], [B + 1.4, 1.1], [B + 1.05, 1.1], [B + 1.05, F], [B - 1.05, F], [B - 1.05, two ? .45 : .8], [B - 1.4, two ? .45 : .8]]); b.vent9(B, F, 2, P); if (two) b.guy('plowboy', B, F, { face: 1 });
        b.land('sleaze', [[A - .3, 0], [C + .3, 0], [C + .3, Y1 - .5], [C, Y1 - .5], [C, F], [A, F], [A, .5], [A - .3, .5]]); b.vent9(V, F, 1.9, P); b.lift(); b.land('glass9', [[A - .2, 2.85], [A, 2.85], [A, T], [C + .2, T], [C + .2, T + .2], [A - .2, T + .2]]); b.clear();
        for (const y of [Y1, Y2]) { const U = 17.5, W = 19.9; b.land('sleaze', [[C, y - .5], [R, y - .5], [R, y + G + .3], [C + .2, y + G + .3], [C + .2, y + G], [R - .4, y + G], [R - .4, y], [W, y], [W, y - .3], [U, y - .3], [U, y], [C, y]]); b.panel(C + .2, R - .4, y, y + G, { c: HEIGHTS, lines: 1.2, bits: [['neon9', 18.6, y + 1.16, y > 3 ? 'ALL THE WAY' : 'HEAVY PETTING', .42, y > 3 ? '#ff4fa2' : '#7af0ff', 4.4]] }); b.vat(U, W, y - .3, y - .06); b.guy('wife', 16.5, y); } b.land('glass9', box(C, C + .2, Y1 + G, Y2 - .5)); b.land('glass9', box(C, C + .2, Y2 + G, T));
      }
    },
    tr32: {
      world: 2, name: 'The Seven-Inch Itch', q: 'rebound clod rebound', tough: 1, star: ['shots', 2], pom: [3000, 7000], tip: 'The wind goes where it can',
      hints: ['There is a fan up there. All she needs is to stand on that grate, and a lot more wind.', 'She runs from whatever comes at her. So something has to come at her from behind.', 'Rebound off the far wall and in at the back window. When she floats over the grate, sit Chode on the other one.'],
      lines: [['off the far wall and in at the back window, then sit on the other grate', 'rebound:35', 'clod:-14:-:1:2'], ['she never gets to the grate: she has not been scared from behind', 'rebound:20', 'clod:-14:-:1:2']],
      two: { q: 'clod clod quickie clod', tough: 1, star: ['shots', 2], pom: [7000, 11000],
        hints: ['There is no wall back there anymore. There is another grate.', 'Chode is heavy enough to shut a grate, and ugly enough to scare a lady.', 'One Chode on the grate in front of you. The other one high over the house, right down onto the grate behind it. She will take off by herself.'],
        lines: [['sit on both: when he comes down behind the house, she runs', 'clod:-14', 'clod:69.5:-:1:2'], ['the one behind the house first', 'clod:69.5', 'clod:-14:-:1:2']] },
      build(b, two) {
        b.placard(['WINDY CORNER', two ? 'NOW WITH MORE WIND' : 'HOLD ON TO YOUR SKIRT'], 10, 0, 3, 2.15, { b: 1.3 }); const F = .3, A = 15.2, B = 7, L = 13.2, M = 16.9, R = 19, C = 20.9, T = 4.7, W = 23.4, P = 4.2, N = 2.7;
        b.land('sleaze', [[B - 1.4, 0], [B + 1.4, 0], [B + 1.4, 1.5], [B + 1.05, 1.5], [B + 1.05, F], [B - 1.05, F], [B - 1.05, .8], [B - 1.4, .8]]); b.vent9(B, F, 2, P);
        b.land('sleaze', [[L, 0], [W, 0], [W, F], [L + .4, F], [L + .4, T], [M, T], [M, N], [R, N], [R, N + .4], [M + .4, N + .4], [M + .4, T + .4], [L, T + .4]]); b.land('sleaze', box(R - .4, R, F, 1.2)); b.land('sleaze', two ? box(C + 1.15, C + 1.5, F, F + .9) : box(W, W + .6, 0, 8));
        b.vent9(A, F, 1.9, P); if (two) b.vent9(C, F, 1.9, P); b.panel(L + .4, M, F, T, { c: HEIGHTS, lines: 1.2, bits: [['neon9', 15.25, 3.46, 'BLOW DRY', .5, '#7af0ff', 2.8], ['neon9', 15.25, 3, 'WHILE YOU WAIT', .28, '#ff4fa2', 2.7]] }); b.panel(M, R, F, N, { c: HEIGHTS, lines: 1.2 }); b.blades(A, T - .55, 2.6, .26, { rod: .42 }); b.guy('wife', A + 2.4, F);
      }
    },
    tr33: {
      world: 2, name: 'Two for One', q: 'fluff quickie fluff quickie', tough: 1, star: ['multi', 4], pom: [12000, 16000], tip: 'Something for everybody',
      hints: ['They only lean out if there is something to look at. And there are windows on both sides.', 'A double in front does nothing for the ones in the back. But Fupa hangs back there, and a rub is good for one more tap.', 'Drop a coin and take a breath. Then Quickie high over the house: tap in front of it, touch the belly, tap again.'],
      lines: [['a coin, one ghost in front, the belly, and one ghost behind', 'fluff:24', 'quickie:39:x10+r.2:1:1'], ['one ghost: only half of them lean out', 'fluff:24', 'quickie:39:x10:1:1']],
      two: { q: 'fluff quickie fluff quickie', tough: 1, star: ['multi', 6], pom: [15000, 19000],
        hints: ['Three floors, a fence in front, and an awning in the back.', 'Behind that fence they only see what is right above them. Under that awning they only see what is way down.', 'The coin. The first tap when he is over the fence. Touch the belly, and wait with the second tap until he is almost down.'],
        lines: [['the first tap over the fence, the second one at the bottom', 'fluff:13', 'quickie:47:x12+r.6:1:1.2'], ['the second tap too high: the one under the awning sees nothing', 'fluff:13', 'quickie:47:x12+r.1:1:1.2']] },
      build(b, two) {
        b.placard(['PEEP SHOW', two ? 'THREE FLOORS, TWO SIDES' : 'FRONT AND BACK'], 5.8, 0, 3.8, 2.15, { b: 1.3 }); const F0 = 13.4, F1 = 19.2, M = (F0 + F1) / 2, H = 2.3, W = 23, N = two ? 3 : 2;
        b.panel(F0, M - .2, 0, N * H, { c: HEIGHTS, lines: 1.2 }); b.panel(M + .2, F1, 0, N * H, { c: HEIGHTS, lines: 1.2 }); b.land('sleaze', box(M - .2, M + .2, 0, N * H + .3)); b.land('sleaze', box(F0, F1, N * H, N * H + .3)); for (let i = 1; i < N; i++) b.land('sleaze', box(F0, F1, i * H, i * H + .25));
        for (const [x, d, who] of [[F0, -1, ['mini', 'sweeper', 'mini']], [F1, 1, ['sweeper', 'mini', 'mini']]]) who.slice(0, N).forEach((k, i) => { const y = i ? i * H + .25 : 0; b.booth(x - d * .14, y, H - (i ? .25 : 0), 'A', { dir: d }); b.bot(k, x - d * 1.4, y); });
        b.land('sleaze', box(W, W + .6, 0, two ? 11 : 9)); b.fupa(W - .55, two ? 6.6 : 4.6, { dir: -1 }); if (two) { b.land('sleaze', box(9.8, 10.2, 0, 4.4)); b.land('sleaze', box(F1, F1 + .7, 2.3, 2.5)); b.coinslot(9.4, 3.2, 'A'); } else b.coinslot(9.6, 4.6, 'A');
      }
    },
    tr34: {
      world: 2, name: 'Ding Dong Ditch', q: 'rebound rebound rebound', tough: 1, star: ['shots', 2], pom: [9000, 13000], tip: 'Ring once. Then let yourself in',
      hints: ['The doorbell is on the wall back there. It opens the back door. And it shuts it again, if you ring twice.', 'Rebound always comes back. If she hits the bell, the door is open by the time she gets there.', 'Ring, and she flies straight into his behind. The next one has to come off the wall above the bell, and run through to the button inside.'],
      lines: [['ring, and straight into his behind. The next one must not ring', 'rebound:34', 'rebound:43:-:1:2'], ['ring twice: the door is shut again', 'rebound:34', 'rebound:34:-:1:2']],
      two: { q: 'rebound rebound rebound', tough: 1, star: ['shots', 2], pom: [9000, 13000],
        hints: ['Now the bell is on the house, right over the door, and the alley is narrow.', 'She bounces all the way down between those walls. All that matters is where she touches them.', 'A flat one rings on its way down and goes in behind him. Then one a bit higher, so that she passes over the bell, and runs in to the button.'],
        lines: [['ring on the way down, then once without ringing', 'rebound:34', 'rebound:39:-:1:2'], ['the same angles as last time: she comes down on the edge of the roof', 'rebound:34', 'rebound:43:-:1:2']] },
      build(b, two) {
        b.placard(['DOORBELL', 'USE THE REAR ENTRANCE'], 5.8, 0, 3.8, 2.15, { b: 1.3 }); const L = 11.4, R = 17.6, H = 2.6, W = two ? 21.4 : 23.6, D = 1.9, T = 4.6, J = 12.2, K = 15.3;
        b.panel(L + .4, R, 0, H, { c: HEIGHTS, lines: 1.2, bits: [['lamp9', 13.9, 2.2, '#ff8ad0']] }); b.panel(L + .4, R, H + .3, T, { c: HEIGHTS, lines: 1.2, bits: [['neon9', 14.7, 4.16, 'KNOCK FIRST', .42, '#ffb43a', 4]] }); b.land('sleaze', [[L, 0], [L + .4, 0], [L + .4, H], [J, H], [J, H + .3], [L + .4, H + .3], [L + .4, T], [R, T], [R, H + .3], [K, H + .3], [K, H], [R, H], [R, D], [R + .4, D], [R + .4, T + .4], [L, T + .4]]);
        b.slider((J + K) / 2, H, K - J, .3, 'B'); b.slider(R + .2, 0, .3, D, 'A'); b.land('sleaze', box(W, W + .6, 0, two ? 10 : 8)); if (two) b.plunger(R + .8, 3.1, 'A'); else b.plunger(W - .4, 3.6, 'A'); b.plunger(L + .8, .45, 'B');
        b.bot('mini', 12.66, H + .3, { hpk: .7 }); b.bot('sweeper', 13.75, H + .3, { hpk: .6 }); b.bot('mini', 14.84, H + .3, { hpk: .7 }); b.guy('plowboy', 16.3, 0); b.land('sleaze', box(15.6, 16, 1.45, H));
      }
    },
    tr35: {
      world: 2, name: 'Sit on It and Spin', boss: true, q: 'quickie clod fluff quickie fluff', tough: 1, star: ['shots', 3], pom: [12000, 16000], tip: 'Every hole needs somebody to sit on it',
      hints: ['There is a crowd over one of the grates, and a fan over the crowd. But the wind has too many ways out.', 'Plowboy is heavy enough to shut one. Once he sits on it, he does not get up again.', 'A double over his grate, and Chode on the near one. And leave that behind of his alone until the crowd is gone.'],
      lines: [['a ghost over the grate for Plowboy, Chode on the other one, and only then his behind', 'quickie:22:x14', 'clod:-12:-:1:3', 'fluff:-2:-:1:3'], ['his behind too soon', 'quickie:22:x14', 'clod:-2:-:1:3', 'fluff:-12:-:1:3']],
      two: { q: 'quickie clod fluff rebound rebound', tough: 1, star: ['shots', 4], pom: [11500, 15500],
        hints: ['One more plow, one more grate. And still only one Chode.', 'They both come running for the same double.', 'A double between the two of them, and Chode on the near grate. When the crowd is gone, one behind from the front, and the other one off the wall.'],
        lines: [['one ghost between them, Chode, and then one behind from the front and one off the wall', 'quickie:22:x14.2', 'clod:-12:-:1:3', 'fluff:-2:-:1:3', 'rebound:24.5:-:1:2'], ['one behind too soon', 'quickie:22:x14.2', 'clod:-2:-:1:3', 'fluff:-12:-:1:3', 'rebound:24.5:-:1:2']] },
      build(b, two) {
        b.placard(['PLUMBING', two ? 'WE PLUG ANYTHING' : 'NO HOLE TOO SMALL'], two ? 19.9 : 23.2, 0, 2.8, 1.85, { b: 1.3 }); const F = .3, B = 7, S = two ? 18.2 : 15.8, X = two ? 21.6 : 17.2, V = X + 2, P = 6.4, H = 2, T = 6.8;
        b.land('sleaze', [[B - 1.4, 0], [B + 1.4, 0], [B + 1.4, 1.1], [B + 1.05, 1.1], [B + 1.05, F], [B - 1.05, F], [B - 1.05, .8], [B - 1.4, .8]]); b.vent9(B, F, 2, P);
        b.land('sleaze', two ? box(9.6, S, 0, F) : [[9.6, 0], [S + .4, 0], [S + .4, H + .2], [S, H + .2], [S, F], [9.6, F]]); b.bars(9.8, S, H, H + .2); for (const x of two ? [13, 15.4] : [14]) b.vent9(x, F, 2, P);
        b.land('sleaze', [[X, 0], [X + 4, 0], [X + 4, T + .4], [X, T + .4], [X, F], [X + .4, F], [X + .4, T], [X + 3.6, T], [X + 3.6, F], [X, F]]); b.vent9(V, F, 2.9, P); b.blades(V, T - .8, 2.9, .26, { rod: .67 }); b.panel(X + .4, X + 3.6, F, T, { c: HEIGHTS, lines: 1.2, bits: [['neon9', X + 2, 4.5, 'PIPES CLEANED', .4, '#7af0ff', 2.9], ['neon9', X + 2, 4.02, 'DAY AND NIGHT', .28, '#ff4fa2', 2.7]] });
        b.guy('plowboy', 10.7, F); if (two) b.guy('plowboy', S - .9, F, { face: 1 }); for (const x of [-.95, 0, .95]) b.bot('mini', V + x, F + .6);
      }
    },
    tr36: {
      world: 3, name: 'Push Comes to Shove', q: 'quickie quickie quickie', tough: 1, star: ['shots', 2], pom: [9000, 13000], tip: 'He can only push. So where does he have to be?',
      hints: ['The ball belongs in the cradle, and it is much too heavy for you.', 'Plowboy could do it. But he would have to stand on the other side of it.', 'A double far out on the right gets him down from that shelf. Then one over the cradle, and he shoves it all the way home.'],
      lines: [['off the shelf on the far side, and then back', 'quickie:42:x19', 'quickie:9:x8:1:3'], ['the near side first: he sits in the cradle himself', 'quickie:9:x8', 'quickie:42:x19:1:3']],
      two: { q: 'quickie zip quickie quickie', tough: 1, star: ['shots', 3], pom: [9000, 13000],
        hints: ['Somebody left the gravity off. Everything flies a little too far.', 'Even that ball. If he shoves it now, it goes right over the cradle.', 'Get him down on the far side. Shocker at the console. Then one over the cradle.'],
        lines: [['down on the far side, the console, and back', 'quickie:26:x20', 'zip:24:x16.4:1:2', 'quickie:9:x8:1:3'], ['Shocker misses the console: it flies right over the cradle', 'quickie:26:x20', 'zip:80:-:1:2', 'quickie:9:x8:1:3']] },
      build(b, two) {
        const o = -1.2, S = P => P.map(([x, y]) => [x + o, y]); b.placard(['HEAVY DUTY', 'NO HANDS'], 24.6, 0, 3, 2.15, { b: 1.3 });
        b.land('shaft', box(8 + o, 8.4 + o, 0, two ? .9 : 1.7)); b.cradle9(9.5 + o, 0, { top: 4 }); b.bars(12.2 + o, 12.4 + o, 2.25, 4);
        b.land('shaft', S([[10.5, 0], [15.3, 0], [15.05, .1], [14.8, .06], [14.5, .16], [13, .75], [12, 1.05], [11.2, 1.15], [10.5, 1.05]])); b.orb(15.05 + o, .08, { heavy: 1.4 }); b.land('shaft', box(13.4 + o, 16.8 + o, 2.5, 2.8)); b.guy('plowboy', 14.4 + o, 2.8);
        if (two) { b.float('wire', 16.4, 8.6, 2); b.console(16.4, 8.75, { on: 1 }); }
        const U = 27.6; b.land('shaft', [[U, 0], [U + .4, 0], [U + .4, 1.6], [U + 3.6, 1.6], [U + 3.6, 0], [U + 4, 0], [U + 4, 2], [U + .3, 2], [U, 1.7]]); b.panel(U + .4, U + 3.6, 0, 1.6, { c: SHAFT, lines: 1, bits: [ad(U + 2, 1.14, ['PUSH', 'HARDER'], '#e07a5a', 1.1, .62)] }); b.bot('mini', U + .92, 0); b.bot('sweeper', U + 2, 0); b.bot('mini', U + 3.08, 0);
      }
    },
    tr37: {
      world: 3, name: 'Undermined', q: 'quickie quickie quickie quickie', tough: 1, star: ['multi', 4], pom: [11500, 15500], tip: 'He will follow you anywhere. Take the long way',
      hints: ['Where he has been, there is no floor. They are standing on a lot of floor.', 'On the short way there is a rock, and it gets him before he gets to them.', 'A double low down in front of the hill. Then one past the far end, so that he comes up from below. Then one over the rock.'],
      lines: [['down in front, around below, and back to the rock', 'quickie:-8:x8.6', 'quickie:46:x22:1:2', 'quickie:60:x15.4:1:4'], ['straight across: the rock gets him first', 'quickie:46:x22', 'quickie:60:x15.4:1:4']],
      two: { q: 'quickie quickie quickie quickie quickie', tough: 1, star: ['shots', 4], pom: [14500, 18500],
        hints: ['Two rooms, one drill, and the rock is right between them.', 'He goes wherever you call him. So never call him across the middle.', 'One over the first room. One low in front of the hill. One past the far end. And when there is nothing left to dig, one over the rock.'],
        lines: [['under the first room, back out, around below, and to the rock', 'quickie:66:x15', 'quickie:-8:x8.6:1:3', 'quickie:46:x23:1:3', 'quickie:58:x17.4:1:4'], ['from the first room straight across: that is where the rock is', 'quickie:66:x15', 'quickie:46:x23:1:3', 'quickie:58:x17.4:1:4']] },
      build(b, two) {
        b.placard(['WE ARE HIRING', 'OWN DRILL REQUIRED'], 5.6, 0, 3.4, 2.15, { b: 1.3 }); const R = .8, Y = 3.7, D = 1.1, L = 10.4, S = 12, C = two ? 17.4 : 15, E = two ? 23.2 : 21, H = 6.2, K = Y + R;
        b.land('mine', [[L, 0], [E + 1.6, 0], [E + 1.6, H + .5], [C + .8, H + .5], [C + .8, K], [C + 1.4, K], [C + 1.4, H], [E - .9, H], [E - .9, K], [E + .8, K], [E + .8, D - R], [S - 1.1, D - R], [S - 1.1, D + R], [S - .9, D + R], [S - .9, K], ...(two ? [[13, K], [13, H], [15.8, H], [15.8, K]] : []), [C - .8, K], [C - .8, H + .5], [L, H + .5]]); for (const [x0, x1] of two ? [[S + .8, 13.1], [15.7, C + 1.4], [E - .9, E - .8]] : [[S + .8, C + 1.4], [E - .9, E - .8]]) b.land('mine', box(x0, x1, D + R, Y - R));
        for (const [x0, x1] of two ? [[13, 15.8], [C + 1.4, E - .9]] : [[C + 1.4, E - .9]]) { b.panel(x0, x1, K, H, { c: SHAFT, lines: 1, bits: [x0 < 14 ? ['lamp9', (x0 + x1) / 2, 6] : ad((x0 + x1) / 2, 5.6, ['DRILL SAFE', 'WEAR A HELMET'], '#2667ff', 1.3, .84)] }); b.panel(x0 + .1, x1, D + R, Y - R, { c: ['#43252b', '#371e24'], lines: 1.3 }); }
        b.veins([[S, Y], [C, Y], [E, Y], [S - .3, D], [E, D], [15.3, Y]], [...(two ? [[0, 5], [5, 1]] : [[0, 1]]), [1, 2], [0, 3, 1], [3, 4, 1], [4, 2, 1]], { r: R, cracks: [[C, K + .25, 1.56, .5]] }); b.guy('drilldo', S, Y - .46, { node: 0, rocks: 1 }); b.rock9(C, K + .52, { w: 1.5, h: 1.5, strong: 9, heavy: 1.6 });
        for (const [k, x] of two ? [['mini', 13.8], ['mini', 14.9], ['mini', 19.54], ['sweeper', 20.62], ['mini', 21.7]] : [['mini', 17.1], ['sweeper', 18.2], ['mini', 19.4]]) b.bot(k, x, K);
      }
    },
    tr38: {
      world: 3, name: 'Special Delivery', q: 'quickie quickie quickie', tough: 1, star: ['shots', 1], pom: [7500, 11500], tip: 'He shoves, the cab drives',
      hints: ['The ball has to get to the cradle, and there is a cab going that way.', 'Plowboy shoves whatever is in front of him. Off a ledge, for example.', 'Open the barrier with a high one. Then a double right over the end of the ledge. Any farther out, and he shoves too hard.'],
      lines: [['the barrier, and then a ghost over the end of the ledge', 'quickie:67.5', 'quickie:32:x11.6:1:2'], ['one bunny for everything: he takes the cab himself, it throws him at the button, and by the time it is back the ball is on its way', 'quickie:74:2.6'], ['the shove first: the cab stops at the barrier', 'quickie:32:x11.6', 'quickie:67.5:-:1:2'], ['a ghost too far out: the ball sails right over the seat', 'quickie:67.5', 'quickie:32:x15:1:2']],
      two: { q: 'rebound fluff quickie rebound quickie', tough: 1, star: ['shots', 3], pom: [15000, 19000],
        hints: ['There is a plow in the road, and the cab does not argue with plows.', 'He is showing his behind to that wall back there. Rebound knows about walls.', 'Rebound off the far wall and into his behind. The barrier. Then a double over the end of the ledge.'],
        lines: [['the one in the road first, off the far wall', 'rebound:35', 'fluff:67.5:-:1:2', 'quickie:32:x11.6:1:2'], ['like last time: the cab stops at the plow', 'rebound:67.5', 'fluff:80:-:1:1', 'quickie:32:x11.6:1:2']] },
      build(b, two) {
        const Y = 3.2, E = 20.9, X = 25; b.placard(['DELIVERIES', 'IN THE REAR'], 5.4, 0, 3, 2.15, { b: 1.3 }); b.land('shaft', [[7.4, Y - .35], [12.6, Y - .35], [12.6, Y], [11, Y], [10.75, Y - .05], [10.5, Y], [7.4, Y]]); b.guy('plowboy', 8.5, Y); b.orb(10.75, Y - .05, { heavy: 1.2 });
        b.cab(16.6, 0, E, { v: 4.2, u: 5 }); b.slider(19.7, 0, .3, 2, 'A'); b.land('shaft', box(19.3, 20.1, 2, 2.3)); b.plunger(19.7, 2.8, 'A'); b.land('shaft', box(X - 1.2, X - .85, 0, .7)); b.cradle9(X, 0, { top: 4 }); b.land('shaft', box(X + .85, X + 1.3, 0, 3));
        b.bot('mini', 28, 0); b.bot('sweeper', 29.2, 0); if (two) b.guy('plowboy', 21.8, 0, { hpk: 3.4 });
      }
    },
    tr39: {
      world: 3, name: 'Kicked Upstairs', q: 'zip rebound rebound', tough: 1, star: ['shots', 2], pom: [3000, 7000], tip: 'She gets up there if she is light enough',
      hints: ['The button up there opens the floor under them. And there is only one way up.', 'Rebound can kick herself up from a wall. She would get a lot higher if there were less of her.', 'Shocker at the console. Then Rebound low in at the tunnel, and tap when she hits the far wall.'],
      lines: [['the console, then in at the bottom, and up at the far wall', 'zip:38:x5.6', 'rebound:-8:l.57:1:2'], ['Shocker misses the console: she does not get half as high', 'zip:10', 'rebound:-7:l.8:1:1', 'rebound:-7:l.8:1:2']],
      two: { q: 'zip rebound rebound rebound', tough: 1, star: ['shots', 2], pom: [8000, 12000],
        hints: ['They moved up a couple of floors.', 'Even when she is light, she has to kick twice for that. Fupa lives halfway up.', 'The console. In at the tunnel, tap at the far wall, and tap again when she has touched the belly.'],
        lines: [['the console, up at the far wall, and once more off the belly', 'zip:38:x5.6', 'rebound:-8:l.57+r.3:1:2'], ['only as far as last time', 'zip:38:x5.6', 'rebound:-8:l.57:1:2']] },
      build(b, two) {
        b.placard(['STAIRS', 'FOR QUITTERS'], 5.6, 0, 3.2, 2.15, { b: 1.3 }); const A = 9.6, L = 15, R = 19.5, F = .3, Y = two ? 11.4 : 5.8, H = two ? 3.2 : 2.4, C = L - 3.3;
        b.land('mine', [[A, 1.95], [C + .5, 1.95], [C + .5, Y], [C, Y], [C, Y + H], [L, Y + H], [L, Y + H + .5], [A, Y + H + .5]]); b.land('mine', box(L - .35, L, 1.95, Y)); b.land('mine', box(C + .5, L - .35, 1.95, 2.3)); b.vat(C + .5, L - .35, 2.3, 2.9); b.land('mine', [[A, 0], [R + .8, 0], [R + .8, Y + H + .5], [R, Y + H + .5], [R, F], [A, F]]);
        b.panel(C, L, Y, Y + H, { c: SHAFT, lines: 1, bits: [ad(13.75, Y + (two ? 1.9 : 1.55), ['TOP FLOOR', 'SHE FAKES THE VIEW'], '#2667ff', 1.25, 1.1)] }); b.panel(C + .5, L - .35, 2.9, Y - .35, { c: ['#2c1d38', '#1c1226'], lines: 1.2 }); b.slider((C + .15 + L) / 2, Y - .35, L - C - .85, .35, 'A'); b.plunger(C + .45, Y + (two ? 1.7 : 1.45), 'A');
        b.bot('mini', C + 1.1, Y); b.bot(two ? 'sweeper' : 'mini', C + 2.25, Y); b.float('wire', 6.9, 6.4, 2); b.console(6.9, 6.55); if (two) b.fupa(R - .55, 6, { dir: -1 });
      }
    },
    tr40: {
      world: 3, name: 'Everybody Comes at Once', boss: true, q: 'zip quickie clod quickie quickie', tough: 1, star: ['multi', 5], pom: [39000, 43000], tip: 'One double, five admirers',
      hints: ['He will burst if he gets everything that is in that pipe. But there are four grates on it, and the gas is off.', 'Look at them one at a time. Most of them would shut a grate on the way to a double. If they can see it.', 'Shocker turns on the gas. Then one double, high up between the bowling ball and the last grate, where all five can see it.'],
      lines: [['the gas, and one ghost that everybody sees', 'zip:39:x15', 'quickie:38:x19.5:1:2'], ['Shocker misses the console: they all come, and nothing happens', 'zip:10', 'quickie:38:x19.5:1:2']],
      two: { q: 'zip clod clod quickie clod', tough: 1, star: ['shots', 4], pom: [35000, 39000],
        hints: ['Two more grates, and only one Quickie. So there will be only one double.', 'Everything has to be ready before he takes off. Everybody else knows what to do.', 'The gas. One Chode in the pit in front, one on top of the corridor. Then the double, in the same spot as last time.'],
        lines: [['the gas, somebody on each of the two new grates, and then the one ghost there is', 'zip:39:x15', 'clod:-18:-:1:2', 'clod:14:-:1:2', 'quickie:38:x19.5:1:2'], ['one of the new grates still open', 'zip:39:x15', 'clod:-18:-:1:2', 'clod:45:-:1:2', 'quickie:38:x19.5:1:2']] },
      build(b, two) {
        b.placard(['STAFF PARTY', two ? 'ONE ENTERTAINER' : 'ALL HOLES WELCOME'], two ? 30.4 : 5.8, 0, 3.2, 2.15, { b: 1.3 }); const F = .3, P = 6, H = 1.75;
        if (two) { b.land('shaft', [[4.8, 0], [7.4, 0], [7.4, 1], [7.1, 1], [7.1, F], [5.1, F], [5.1, .7], [4.8, .7]]); b.vent9(6.1, F, 1.9, P); b.land('shaft', [[8.4, H + .2], [11, H + .2], [11, H + 2], [10.75, H + 2], [10.75, H + .45], [8.65, H + .45], [8.65, H + .75], [8.4, H + .75]]); b.vent9(9.7, H + .45, 2, P); }
        /* Plowboy's corridor, with bars at the end of it and a grate right in front of them */
        b.land('shaft', [[8.6, 0], [15.4, 0], [15.4, F], [8.6, F]]); b.bars(8.6, 15.3, H, H + .2); b.bars(15.1, 15.3, F, H); b.vent9(14, F, 2, P); b.guy('plowboy', 9.7, F, { hpk: .75 });
        /* the ball on the bars, the slide under it, and the grate at the bottom of that */
        b.land('shaft', [[15.4, 0], [19.5, 0], [19.5, 4.2], [19.2, 4.2], [19.2, 1.4], [18.6, 1], [17.7, F], [15.4, F]]); b.vent9(16.5, F, 1.9, P); b.bars(17.5, 19.2, 2.5, 2.7); b.land('shaft', box(17.3, 17.5, 2.2, 3.9)); b.put('bowling', 18.5, 2.7, { heavy: 1.4, strong: 9 });
        /* the throne */
        b.land('shaft', box(19.5, 22.4, 0, F)); b.vent9(20.5, F, 1.9, P);
        /* the hill with Drilldo in it, and a rock over a grate */
        const Y = 1.35, R = .8; b.land('mine', [[22.2, F], [22.4, F], [22.4, Y - R], [28, Y - R], [28, 3.6], [25.8, 3.6], [25.8, Y + R], [27.4, Y + R], [27.4, Y - R], [22.4, Y - R], [22.4, 0], [28.4, 0], [28.4, 4], [25.8, 4], [25.8, 3.6], [28, 3.6]].slice(0, 0).concat([[22.2, 0], [28.4, 0], [28.4, 3.6], [25.6, 3.6], [25.6, Y + R], [27.6, Y + R], [27.6, Y - R], [22.2, Y - R]])); b.land('mine', box(22.2, 24, Y + R, 3.6));
        b.veins([[26.9, Y], [24.8, Y], [22.9, Y]], [[0, 1], [1, 2]], { r: R, cracks: [[24.8, Y + R + .25, 1.56, .5]] }); b.vent9(24.8, Y - R, 1.6, P); b.guy('drilldo', 26.9, Y - .46, { node: 0, rocks: 1 }); b.rock9(24.8, Y + R + .52, { w: 1.4, h: 1.4, strong: 9, heavy: 1.4 });
        b.guy('wife', 23.1, 3.6); b.guy('patdown', 26.6, 7.6); b.guy('clench', 10.6, 8.6, { sip: .9, holds: .6 }); b.float('wire', 16.4, 8.8, 1.8); b.console(16.4, 8.95, { gas: 1 });
      }
    }
  };
  /* ---------------- two more lessons: one small scene each, like the ones in rectall_levels.js ---------------- */
  const D = (place, q, o, build) => ({ id: 'demo', world: W + place, name: '', q, ...o, build });
  Object.assign(Levels.DEMOS, {
    blades: D(2, 'clod', { shot: [-2.232, 0.556] }, b => { b.land('sleaze', box(9.4, 13.4, 0, .3)); b.land('sleaze', [[13.4, 0], [17.4, 0], [17.4, 6.2], [13.4, 6.2], [13.4, 2.9], [13.8, 2.9], [13.8, 5.8], [17, 5.8], [17, .3], [13.4, .3]]); b.panel(13.8, 17, .3, 5.8, { c: HEIGHTS, lines: 1.2 }); b.vent9(11, .3, 2, 7); b.vent9(15.4, .3, 1.8, 7); b.blades(15.4, 5.2, 2.6, .26, { rod: .42 }); b.bot('mini', 15.4, 2.6); }),
    lift: D(2, 'quickie', { shot: [-2.3, 0], tap: 2.3 }, b => { const V = 12.2, A = V - 1.05, C = V + 1.05, F = .3, Y = 2.9, T = 5.4; b.land('sleaze', [[A - .3, 0], [C + .3, 0], [C + .3, Y - .5], [C, Y - .5], [C, F], [A, F], [A, .5], [A - .3, .5]]); b.vent9(V, F, 1.9, 3.7); b.lift(); b.land('glass9', [[A - .2, 2.85], [A, 2.85], [A, T], [C + .2, T], [C + .2, T + .2], [A - .2, T + .2]]); b.clear(); b.land('sleaze', [[C, Y - .5], [20, Y - .5], [20, T + .2], [C + .2, T + .2], [C + .2, Y + 1.75], [19.6, Y + 1.75], [19.6, Y], [C, Y]]); b.panel(C + .2, 19.6, Y, Y + 1.75, { c: HEIGHTS, lines: 1.2 }); b.bot('mini', 16.4, Y); b.bot('mini', 17.8, Y); })
  });

  const SET = {}; Levels.defs.forEach((d, i) => { if (d.world >= W && d.world < W + 4) d.n9 = i; });
  for (const id in FORTS) { const { world, name, boss, ...f } = FORTS[id], w = W + world; let at = Levels.defs.length; while (at > 0 && Levels.defs[at - 1].world > w) at--; Levels.defs.splice(at, 0, { id, world: w, name, ...(boss ? { boss: true } : {}), build: f.build, q: f.q }); SET[id] = f; }
  { const n = 'rectall2'; Levels.batch(n, SET); delete Levels.built[n]; }
  return Levels;
});
