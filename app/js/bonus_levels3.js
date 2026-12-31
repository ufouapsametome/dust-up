/* Dust-Up, bonus levels bx17 to bx24. Rules only: the pictures are in bonus_art3.js. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const { abs, min, max, hypot, cos, sin, PI, sign, sqrt, atan2, floor, round } = Math, rad = PI / 180, L = [];

  /* ---------------- bx17  Cream Pies ----------------
     A silent movie. Nothing hurts anybody in here except gravity. A bunny who flies through a pie takes it along; a pie in the face (the side he looks to) and he walks straight ahead, blind, for six and a half seconds. A drop of 1.1 is enough.
     There is a pie at every height up to about 45 degrees, and a new one four seconds after. The beam on the crane and the elevator come and go: whoever steps on them at the right moment gets away with it, as they always do in these movies. */
  const PIES = [1.75, 2.85, 3.95, 5.05, 6.15], PIEX = 6.3, WALK = 1.25;
  L.push({ id: 'bx17', c: 3, by: ['pom'], name: 'Cream Pies', q: 'fluff fluff fluff fluff fluff',
    tip: 'Take a pie along. It goes in his face',
    rule: ['A silent movie', 'Nothing hurts them but a long fall. Fly through a pie and hit somebody in the face with it, and he’ll walk straight ahead, blind. Mind which way he’s looking.'],
    hints: ['No pie, no luck. They’re stacked at five heights, but a steep throw goes right over them.', 'The one at the top is looking away from you. Pull back a little less and come down on the far side of him.', 'Count how long he has to walk. The elevator has to be down when he gets there, and the crane has to be gone.'],
    star: ['do13', 'Win with two bunnies to spare'], pom: [11500, 15500], lines: [],
    build(b) {
      const { fix, floor: slab, wall, man, edge } = b.k13; PIES.forEach((y, i) => fix('pie17', PIEX, y, .8, .5, { sensor: true, tag: 'pie', n: i }));
      slab('girder17', 11.4, 15, 3, .35); man('mini', 13.4, 3, { id: 'a', nailed: 1, safe: 1, tag: 'who', dir: -1, dress: 'bowler' });
      slab('girder17', 14.4, 19.2, 6.2, .35); man('sweeper', 16.4, 6.2, { id: 'b', nailed: 1, safe: 1, tag: 'who', dir: 1, dress: 'bowler' }); fix('crane17', 20.5, 6.025, 2.4, .35, { tag: 'crane' }); wall('bill17', 23.7, 6.4, 9.4, .4, { rest: 1.05 });
      slab('girder17', 17.6, 22.8, 2, .35); man('max', 21.3, 2, { id: 'c', nailed: 1, safe: 1, tag: 'who', dir: -1, dress: 'bowler' }); fix('lift17', 16.4, 1.825, 2.2, .35, { tag: 'lift' }); wall('post17', 15.12, 0, 2.6, .24); edge(25.2, 9.8);
    },
    mod13(s, H) {
      const M = { got: {}, card: ['', -9], W: {}, tall: 0 }, crane = H.tag('crane'), lift = H.tag('lift'), men = ['a', 'b', 'c'].map(H.man); for (const o of [crane, lift]) o.body.setType('kinematic'); for (const o of men) { M.W[o.id] = { dir: o.spec.dir, blind: 0, foot: o.y - o.h / 2, x: o.x, vy: 0, fall: null }; }
      const yCrane = t => 4.3 + 1.9 * cos(t * 2 * PI / 5.4), yLift = t => 1.07 + .93 * cos(t * 2 * PI / 6.2), P = () => [[11.4, 15, 3], [14.4, 19.2, 6.2], [17.6, 22.8, 2], [19.3, 21.7, H.pos(crane).y + .175], [15.3, 17.5, H.pos(lift).y + .175], [-20, 60, 0]], POSTS = [[15.12, 0, 2.6], [22.9, 2, 3]];
      const card = (...q) => { M.card = [q, s.t]; };
      M.touch = (a, b) => {
        if (b.type !== 'bunny' || b.sling) return; if (a.spec.tag === 'pie') { if (s.t - (M.got[a.spec.n] || -9) < 4 || b.pie) return; M.got[a.spec.n] = s.t; b.pie = 1; H.fx(a.x, a.y, { snd: ['splat13'], puff: 6, col: '#ffffff' }); return; }
        if (a.spec.tag !== 'who' || a.out || b.did17) return; b.did17 = 1; const w = M.W[a.id], face = (H.pos(b).x - w.x) * w.dir > -.12; if (!b.pie) { card('“You forgot', 'the pie.”'); H.fx(a.x, a.y + .6, { snd: ['nope13'] }); return; } b.pie = 0; if (!face) { card('“Wrong end,', 'sir.”'); H.fx(a.x, a.y + .5, { snd: ['splat13'], puff: 8, col: '#ffffff' }); w.back = s.t; return; }
        w.blind = s.t; H.fx(a.x, a.y + .3, { snd: ['pie13'], goo: 14, col: '#fffdf4', shake: .14, buzz: 30, face: [a.id, 'ouch', 1] }); card(...[['“My eyes!”'], ['“Banana cream!”'], ['“At last,', 'dessert!”']][men.indexOf(a)]);
      };
      M.step = t => {
        for (const [o, y] of [[crane, yCrane], [lift, yLift]]) o.body.setLinearVelocity(H.V(0, (y(t + H.STEP) - .0 - H.pos(o).y) / H.STEP)); const Q = P();
        for (const o of men) {
          if (o.out || o.dead) continue; const w = M.W[o.id]; if (w.blind && t - w.blind > 6.5 && w.fall === null) { w.blind = 0; card('“Never', 'mind.”'); H.fx(w.x, w.foot + .8, { snd: ['pop13'] }); }
          if (w.blind && t - w.blind > .45) { w.x += w.dir * WALK * H.STEP; for (const [x, y0, y1] of POSTS) if (abs(w.x + w.dir * o.w / 2 - x) < .05 && w.foot < y1 && w.foot + .3 > y0) { w.dir = -w.dir; w.x += w.dir * .06; H.fx(x, w.foot + .4, { snd: ['bonk13'], stars: 3 }); } }
          const on = Q.find(([x0, x1, y]) => w.x > x0 - .1 && w.x < x1 + .1 && abs(y - w.foot) < .24); if (w.fall === null) { if (on) w.foot = on[2]; else if (w.blind) { w.fall = w.foot; w.vy = 0; if (w.foot > 1.1) card(...(o.spec.id === 'b' ? ['“Taxi!”'] : ['“Watch your step,”', 'said nobody.'])); } }
          if (w.fall !== null) { w.vy += 13 * H.STEP; const y0 = w.foot, y1 = w.foot - w.vy * H.STEP, land = Q.find(([x0, x1, y]) => w.x > x0 - .1 && w.x < x1 + .1 && y <= y0 + .02 && y > y1 - .001); w.foot = y1; if (land) { w.foot = land[2]; const d = w.fall - land[2]; w.fall = null; if (d >= 1.1) { H.put(o, w.x, w.foot + o.h / 2); H.fx(w.x, w.foot + .3, { snd: ['crash13'], say: '', puff: 14, col: '#ffffff', shake: .24, buzz: 40 }); H.out(o, 'fall'); card(...[['He is survived', 'by his hat.'], ['“I regret', 'nothing.”'], ['THE END', '(of him)']][men.indexOf(o)]); continue; } } }
          o.body.setTransform(H.V(w.x, w.foot + o.h / 2), w.fall !== null ? o.body.getAngle() - w.dir * 2.4 * H.STEP : w.blind ? .1 * sin(t * 11) : 0);
        }
      };
      M.busy = () => men.some(o => !o.out && M.W[o.id].blind); M.idle = t => !M.busy() && !s.bunnies.some(b => !b.did17 && t - (b.at13 || t) < 7 && (b.touchT < 0 || b.pie && H.pos(b).x > 9 && H.pos(b).x < 25)); M.star = () => s.shots <= 3; M.yLift = yLift; M.yCrane = yCrane; return M;
    } });

  /* ---------------- bx18  Now in 3-D! ----------------
     She is wearing the glasses. With the red eye open, whatever is red is not there: she flies through it, and through red robots too. With the blue one, the same for blue. Every tap changes eyes, as often as you like. She starts with the red one.
     High road: red panel, blue panel, a red robot. Middle: blue, red, a blue robot. Low: blue, red, a red robot. Far: red, blue, blue, red, and a blue robot. */
  L.push({ id: 'bx18', c: 3, by: ['star'], name: 'Now in 3-D!', q: 'specs13 specs13 specs13 specs13 specs13',
    tip: 'She flies through whatever’s in her color',
    rule: ['Put on your glasses', 'While she looks through the red lens, nothing red is really there. Same for blue. Every tap switches lenses, as often as you like. To hit a robot she has to be wearing the other color.'],
    hints: ['She starts red. So red panels are nothing to her, and neither are red robots.', 'Say it out loud on the way: red, blue, red. Tap in the gaps between the panels.', 'The last lens has to be the opposite of the robot’s color. Down low that’s three taps in a row: blue, red, blue.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [7500, 11500], lines: [],
    build(b) {
      const { floor: slab, wall, man, edge } = b.k13, R = { hue: 1 }, C = { hue: 2 };
      wall('panel18', 11.2, 5, 9.8, .3, R); wall('panel18', 14.6, 5.9, 9.8, .3, C); slab('reel18', 14.2, 24.2, 5.6, .45); man('sweeper', 17, 5.6, { id: 'a', hue: 1, dress: 'red18' });
      wall('panel18', 11.2, 1.5, 4.4, .3, C); wall('panel18', 15.6, 2.2, 5.1, .3, R); slab('reel18', 17.4, 21.6, 1.9, .45); man('sweeper', 19.8, 1.9, { id: 'b', hue: 2, dress: 'blue18' });
      wall('panel18', 8.4, 0, 2.5, .3, C); wall('panel18', 11.2, 0, 1.4, .3, R); man('mini', 14.6, 0, { id: 'c', hue: 1, dress: 'red18' }); wall('panel18', 19.4, 5.7, 9.8, .3, C); wall('panel18', 21.6, 5.7, 9.8, .3, R); man('mini', 23.2, 5.6, { id: 'd', hue: 2, dress: 'blue18' }); edge(25, 9.6);
    },
    mod13(s, H) {
      const M = { flips: 0 }, eye = b => b.eye13 || 1; M.eye = eye;
      M.power = (b, ev, p) => { b.eye13 = 3 - eye(b); M.flips++; H.fx(p.x, p.y, { snd: ['lens13', b.eye13], ring: 1, col: b.eye13 === 1 ? '#ff4a5a' : '#4ad8ff', buzz: 8 }); return true; };
      M.pass = (a, b) => a.type === 'bunny' && !!b.spec && b.spec.hue === eye(a); M.star = () => s.shots <= 4; return M;
    } });

  /* ---------------- bx19  Loading... 69% ----------------
     An easy one. The bar has been at 69 percent since anybody can remember. The big key marked ANY does it. */
  L.push({ id: 'bx19', c: 3, by: ['egg', 'skip'], name: 'Loading… 69%', q: 'fluff fluff fluff',
    tip: 'Press any key to continue',
    rule: ['Please wait', 'The level is loading. It’s been loading for a while.'],
    hints: ['It says what to do. It’s written right there.', 'Which key is it asking for?', 'The big one. The one that says ANY.'],
    star: ['do13', 'Press it with your first bunny'], pom: [9500, 13500], lines: [],
    build(b) { const { fix, floor: slab, wall, man, edge } = b.k13; slab('bar19', 8.8, 23.6, 4.1, .3); slab('bar19', 8.8, 23.6, 6.6, .3); wall('bar19', 8.95, 4.1, 6.3, .3); wall('bar19', 23.45, 4.1, 6.3, .3); fix('fill19', 14.1, 5.2, 9.7, 2.1, { tag: 'fill' }); [19.8, 20.8, 21.8, 22.7].forEach((x, i) => man('mini', x, 4.1, { id: 'w' + i, nailed: 1, safe: 1, dress: 'wait19' })); fix('key19', 14.6, .95, 3.6, 1.9, { tag: 'any' }); edge(24, 9.2); },
    mod13(s, H) {
      const M = { pct: 69, go: 0 }, F = H.tag('fill'), X0 = F.x, LEN = 4.1;
      M.touch = (a, b) => { if (a.spec.tag !== 'any' || b.type !== 'bunny' || M.go) return; M.go = s.t; H.fx(a.x, a.y + 1.6, { snd: ['key13'], say: 'Any!', size: 1, col: '#8af08a', shake: .14, buzz: 40 }); H.glide(F, X0 + LEN + .25, F.y, 2.3, { wait: .45, ease: 0, then: () => H.fx(16, 7.8, { snd: ['mate13'], say: 'Done!', size: 1, confetti: 40, col: '#8af08a' }) }); };
      M.step = t => { const x = H.pos(F).x; M.pct = 69 + (x - X0) / LEN * 31; if (!M.go) M.pct = 69 + .9 * (1 - Math.exp(-t * .06)); for (const o of s.bots.slice()) if (!o.out && x + 4.85 > o.x - o.w / 2 + .05) { H.fx(o.x, o.y + .4, { snd: ['squash13'], puff: 8, spark: 6, buzz: 14 }); H.out(o, 'crushed'); } }; M.star = () => s.shots <= 1; return M;
    } });

  /* ---------------- bx20  Roll Credits ----------------
     Every line of the credits is a plank that goes up, with a robot riding on some of them. Hit a line and it falls, with whoever is on it. Whoever touches the bottom is cut. One of them at the top and the movie has won. They start moving with the first throw. */
  const CRED = [['STARRING', 13.4, .9], ['NOBODY YOU KNOW', 17.6, 2.65, 'sweeper', 20.4], ['AND INTRODUCING', 12.9, 4.4, 'mini', 10.8], ['HIS LAWYER', 20, 4.4, 'mini', 21.4], ['DIRECTED BY', 12, 6.15, 'mini', 13.2], ['SOMEBODY’S MOTHER', 19.6, 6.15], ['STUNTS: YES', 12.2, -.85, 'sweeper', 13], ['CATERING: NO', 19.6, -.85], ['BEST BOY: ADEQUATE', 16.6, -2.55, 'mini', 20.2], ['NO BUNNIES WERE HARMED', 15.4, -4.2, 'sweeper', 11.6], ['OKAY, SOME', 19.4, -5.9]];
  L.push({ id: 'bx20', c: 3, by: ['pom', 14], name: 'Roll Credits', q: 'fluff fluff fluff fluff fluff fluff',
    tip: 'Knock them down before they reach the top',
    rule: ['And that’s the movie', 'The credits roll with your first throw. Hit a line and it falls, with whoever’s riding on it. If a robot makes it to the top, he gets his name in it.'],
    hints: ['Highest one first. He’s got the least time left.', 'You don’t have to hit the robot. Hit the words he’s standing on.', 'They go up while your bunny’s in the air. Aim a little above where he is now.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [13000, 17000], lines: [],
    build(b) { const { item, man, edge } = b.k13; for (const [t, x, y, who, mx] of CRED) { const w = t.length * .47 + .5; item('iron', 'word20', x, y, w, .75, { t, tag: 'word', dens: .5, below13: y < 0 }); if (who) man(who, mx, y + .75, { id: 'c' + t[0] + t[1], below13: y < 0 }); } edge(25, 9.8); },
    mod13(s, H) {
      const M = { v: .56, dead: 0, cut: 0 }, W = H.tags('word'); for (const o of W) o.body.setType('kinematic'); for (const o of s.bots) if (o.y < .2) o.hid13 = 1;          // the picture need not reach down to them yet
      M.pass = (a, b) => (a.type === 'bot' || a.type === 'item') && b.type === 'ground' && !a.fell || a.type === 'item' && !!a.fell && (b.type === 'item' || b.type === 'bot') && !b.fell;          // what has fallen goes past everything that is still on its way up
      M.touch = (a, b) => { if (a.fell || a.spec.tag !== 'word' || b.type !== 'bunny') return; a.fell = s.t; a.body.setType('dynamic'); a.body.setAwake(true); const v = H.vel(b); H.go(a, v.x * .16, -1, -sign(H.pos(b).x - H.pos(a).x || 1) * 1.1); H.fx(H.pos(b).x, H.pos(b).y, { snd: ['reel13'], say: 'Cut!', size: .7, col: '#ffe14a', buzz: 16 }); for (const o of s.bots) if (!o.out && abs(H.pos(o).y - H.pos(a).y) < 1 && abs(H.pos(o).x - H.pos(a).x) < a.w / 2 + .3) { o.fell = s.t; H.wake(o); } };
      M.step = (t, T) => {
        for (const o of W.slice()) { if (o.dead) continue; const p = H.pos(o); if (o.fell) { if (p.y < .6) { o.low = o.low || t; if (t - o.low > .5) { H.fx(p.x, .5, { puff: 8, col: '#ffffff' }); H.drop(o); } } continue; } o.body.setLinearVelocity(H.V(0, T && !M.dead ? M.v : 0)); if (p.y > 12.4) H.drop(o); }
        for (const o of s.bots.slice()) { if (o.out) continue; const p = H.pos(o); if (o.hid13 && p.y > .3) o.hid13 = 0; if (!o.fell && !W.some(w => !w.dead && !w.fell && abs(H.pos(w).x - p.x) < w.w / 2 + o.w / 2 && abs(p.y - o.h / 2 - H.pos(w).y - .375) < .3)) o.fell = o.fell || (p.y > .8 ? t : 0); if (o.fell && p.y < .6 || p.y < .5 && p.y > 0 && !o.fell && T > 9) { M.cut++; H.fx(p.x, 1.2, { snd: ['crash13'], say: 'And cut', size: .7, puff: 8, col: '#ffffff' }); H.out(o, 'fall'); } else if (p.y > 9.7 && !M.dead) { M.dead = t; H.fx(p.x, 8.8, { snd: ['wrong13'], say: 'He got top billing', size: 1, col: '#ff9a8a', face: ['all', 'smug', 4] }); H.doom(1.4); } }
      };
      M.busy = () => s.shots > 0 && !M.dead && s.bots.some(o => !o.out && !o.fell); M.star = () => s.shots <= 5; return M;
    } });

  /* ---------------- bx21  I See You Coming ----------------
     Three fortune-tellers. The moment she is thrown they see her whole flight and the first two bounces, and whoever would be hit moves over to the other end of his rail, or rises above it. What they cannot see is what has not been decided yet: her hump. */
  const SEER = [['p0', 'sweeper', 0, [10.4, 14.4]], ['p1', 'mini', 3.6, [15.6, 19]], ['p2', 'mini', 6.2, [20.4, 23.4]]];
  L.push({ id: 'bx21', c: 3, by: ['star', 16], name: 'I See You Coming', q: 'fluff fluff fluff fluff',
    tip: 'They can’t see the tap coming',
    rule: ['The spirits have told them', 'They see the whole flight the moment you let go, bounces included, and get out of the way. But they only see what’s going to happen by itself. They don’t see you tap.'],
    hints: ['Throw where they aren’t, and hump over to where they are.', 'Watch the crystal ball: it shows what they’re expecting.', 'If he thinks you’re going to miss him, he’ll stay right where he is. So miss him, and then don’t.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [9000, 13000], lines: [],
    build(b) { const { floor: slab, man, edge } = b.k13; SEER.forEach(([id, k, y, X], i) => { if (y) slab('rail21', X[0] - .9, X[1] + .9, y, .4); man(k, X[i === 1 ? 0 : 1], y, { id, nailed: 1, dress: 'turban' }); }); edge(25, 9.6); },
    mod13(s, H) {
      const M = { saw: null, moved: 0 }, men = SEER.map(q => H.man(q[0])); for (const o of men) o.body.setType('kinematic');
      M.thrown = b => {
        const [dx, dy] = b.from, d = hypot(dx, dy), v = Sim.speedFor(b.k, d, s.level); let x = H.SLING.x, y = H.SLING.y, vx = -dx / d * v, vy = -dy / d * v, hops = 0, end = null; const way = [], dt = .025;
        /* the whole flight, and the first two bounces with it */
        for (let t = 0; t < 4.5 && hops < 3; t += dt) { const u = x + vx * dt, w = y + vy * dt - 6.5 * dt * dt; vy -= 13 * dt; const h = H.hit(x, y, u, w, o => o.type === 'bot'); if (h || w < .45) { const n = h ? h.n : [0, 1], k = vx * n[0] + vy * n[1]; vx = (vx - 1.42 * k * n[0]) * .92; vy = vy - 1.42 * k * n[1]; if (h) { x = h.x + n[0] * .06; y = h.y + n[1] * .06; } else { x = u; y = .46; } hops++; if (!end) end = [x, y]; way.push([x, y]); if (abs(vy) < 1.2 && abs(vx) < 1.2) break; continue; } x = u; y = w; way.push([x, y]); if (x > 28 || x < -3) break; }
        M.saw = [...(end || [x, y]), s.t]; const near = (X, Y) => min(...way.map(q => hypot(q[0] - X, q[1] - Y)));
        men.forEach((o, i) => { if (o.out) return; const y0 = SEER[i][2] + o.h / 2, p = H.pos(o); if (near(p.x, y0) > 1.3) return; M.moved++; const to = SEER[i][3].slice().sort((a, b) => near(b, y0) - near(a, y0))[0]; H.fx(p.x, y0 + .9, { snd: ['woo13'], say: ['I saw that', 'Predictable', 'Ommm'][M.moved % 3], size: .6, col: '#d8b0ff', face: [o.id, 'smug', 1.6] }); if (near(to, y0) > 1.3) H.glide(o, to, y0, .3); else H.glide(o, p.x, y0 + 2.5, .35, { then: () => H.glide(o, H.pos(o).x, y0, .5, { wait: 1.7 }) }); });          // nowhere to go: he rises above it
      };
      M.star = () => s.shots <= 3; return M;
    } });

  /* ---------------- bx22  Tipping Is Expected ----------------
     Cows sleep standing up. A nudge between 2.5 and 9 tips one over, away from the nudge, onto whatever is lying beside her. Anything harder wakes her; then something comes and gets her, looks at her, and puts her back. The same if she has fallen on nobody.
     A full throw is nearly 18 fast. A bunny who humps loses more than half of her way forward: so tap shortly before. The last one has to go over toward the launcher: off the barn door, from behind. */
  const COWS = [[12, 0, 1], [17.4, 2.4, 1], [24.1, 0, -1]], SOFT = [2.4, 9.4];
  L.push({ id: 'bx22', c: 4, by: ['pom'], name: 'Tipping Is Expected', q: 'fluff fluff fluff fluff',
    tip: 'Gently. Wake her and you’ve got a problem',
    rule: ['Cow tipping', 'They sleep standing up. Nudge one softly and she goes over, onto whoever’s lying next to her. Hit her hard and she wakes up, and they’ll come for her.'],
    hints: ['At full speed you’ll wake her every time. She has to be slow when she gets there.', 'A hump takes most of the speed out of her. Tap just before the cow.', 'The last one has to fall toward you. Bounce off the barn and come back.'],
    star: ['do13', 'Win without waking anybody up'], pom: [10000, 14000], lines: [],
    build(b) {
      const { fix, floor: slab, wall, man, edge } = b.k13; COWS.forEach(([x, y, d], i) => { fix('cow22', x, y + .8, 1.9, 1.6, { tag: 'cow', n: i, d }); man(i === 1 ? 'mini' : 'sweeper', x + d * 2, y, { id: 'r' + i, nailed: 1, safe: 1, dress: 'straw22' }); });
      fix('mound22', 18.4, 1.2, 5.6, 2.4, { polys: [[[-2.3, 1.2], [2.4, 1.2], [2.8, -1.2], [-2.8, -1.2]]] }); wall('barn22', 27, 0, 7, .5, { rest: .35 }); edge(27.2, 9.6);
    },
    mod13(s, H) {
      const M = { C: [], woke: 0, ufo: null }, home = COWS.map(([x, y]) => [x, y + .8]), cow = H.tags('cow'); cow.forEach((o, i) => { o.body.setType('kinematic'); M.C[i] = { o, st: 'zz', t: 0 }; });
      const back = i => { const q = M.C[i], [x, y] = home[i]; q.st = 'up'; q.t = s.t; H.later(.5, () => { H.fx(q.o.x, q.o.y + 1, { snd: ['ufo13'] }); H.glide(q.o, x, 13, 1.1, { a: 0, then: () => H.glide(q.o, x, y, 1.3, { a: 0, wait: 1.1, then: () => { q.st = 'zz'; q.t = s.t; } }) }); }); };
      M.touch = (a, b, v) => {
        if (a.spec.tag !== 'cow' || b.type !== 'bunny' || b.sling) return; const i = a.spec.n, q = M.C[i]; if (q.st !== 'zz' || H.gliding(a)) return; const p = H.pos(b), dir = p.x < a.x ? 1 : -1; if (s.t - (q.poke || -9) < .3) return; q.poke = s.t;
        if (v < SOFT[0]) { H.fx(a.x, a.y + 1.2, { say: 'Zzz', size: .6, col: '#ffffff' }); return; }
        if (v > SOFT[1]) { M.woke++; q.st = 'woke'; q.t = s.t; H.fx(a.x, a.y + 1.5, { snd: ['moo13', 1], say: 'MOOO', size: 1, col: '#ff9a8a', shake: .16, buzz: 50 }); H.later(.6, () => back(i)); return; }
        q.st = 'tip'; q.t = s.t; H.fx(a.x, a.y + 1.2, { snd: ['moo13', .5], say: 'Moo?', size: .7, col: '#c8f57c', buzz: 16 }); H.glide(a, a.x + dir * 1.75, home[i][1] - .8 + .95, .7, { a: -dir * PI / 2, ease: undefined, then: () => { const p2 = H.pos(a); let hit = 0; H.fx(p2.x, home[i][1] - .5, { snd: ['crash13'], shake: .26, puff: 14, col: '#e8d8b0' }); for (const o of s.bots.slice()) if (!o.out && abs(o.x - p2.x) < 1.35 && abs(o.y - p2.y) < 1.4) { hit = 1; H.fx(o.x, o.y + 1.4, { snd: ['squash13'], say: 'Udderly crushed', col: '#c8f57c' }); H.out(o, 'crushed'); } if (hit) q.st = 'down'; else { H.fx(p2.x, p2.y + 1, { say: 'She missed him', size: .6, col: '#ffffff' }); M.woke++; back(i); } } });
      };
      M.busy = () => M.C.some(q => q.st === 'tip' || q.st === 'up' || q.st === 'woke'); M.star = () => !M.woke; return M;
    } });

  /* ---------------- bx23  Gold Digger ----------------
     Earth in squares of .6. A digger who hits it digs a hole of 1.32 all round herself, and another one when tapped. Only a rolling boulder hurts anybody down there. The gray rock cannot be dug.
     The left boulder has to break through into the tunnel, where a ramp takes it past two robots. The right one lies on rock that slopes to the left: open the shaft beside it and it rolls in. */
  const SO = { x: 9.6, s: .6, c: 24, r: 8 }, ramp = x => x < 12 ? 2.5 : x < 17 ? 2.5 - (x - 12) * .36 : .7;
  const hollow = (x, y) => x > 12 && x < 18.6 && y > ramp(x) && y < max(ramp(x) + 1.55, 2.35) || x > 12.3 && x < 14.3 && y > 2 && y < 3.6 || x > 19.2 && x < 21.6 && y > .6 && y < 3;
  const rock23 = (x, y) => x < 18.6 && y < ramp(x) || x >= 18.6 && x < 19.2 && y < 3 || x >= 21.6 && y < 3 + (x - 21.6) * .2 || y < .6;
  L.push({ id: 'bx23', c: 4, by: ['star'], name: 'Gold Digger', q: 'mole13 mole13 mole13 mole13 mole13 mole13',
    tip: 'She digs when she lands, and again when you tap',
    rule: ['She’s only after one thing', 'A digger who hits the ground makes a hole. Tap and she makes another one, wherever she is by then. The robots are too deep for her. The boulders aren’t.'],
    hints: ['Don’t dig toward the robots. Dig under a boulder.', 'She can’t dig through a boulder, only next to it. It’ll roll into the hole by itself.', 'Land, wait until she’s dropped to the bottom of her hole, then tap. That’s twice as deep. The right one needs its hole on its left.'],
    star: ['do13', 'Win with two bunnies to spare'], pom: [9000, 13000], lines: [],
    build(b) {
      const { fix, ball, man, edge } = b.k13, bed = (cx, cy, w, h, P) => fix('bed23', cx, cy, w, h, { polys: [P.map(([x, y]) => [x - cx, y - cy])], fric: .5 });
      bed(10.8, 1.25, 2.4, 2.5, [[9.6, 0], [12, 0], [12, 2.5], [9.6, 2.5]]); bed(14.5, 1.25, 5, 2.5, [[12, 0], [17, 0], [17, .7], [12, 2.5]]); bed(17.8, .35, 1.6, .7, [[17, 0], [18.6, 0], [18.6, .7], [17, .7]]); bed(18.9, 1.5, .6, 3, [[18.6, 0], [19.2, 0], [19.2, 3], [18.6, 3]]); bed(20.4, .3, 2.4, .6, [[19.2, 0], [21.6, 0], [21.6, .6], [19.2, .6]]); bed(22.8, 1.75, 2.4, 3.5, [[21.6, 0], [24, 0], [24, 3.5], [21.6, 3]]); fix('bed23', 24.2, 2.9, .4, 5.8);
      for (let r = 0; r < SO.r; r++) for (let c = 0; c < SO.c; c++) { const x = SO.x + SO.s * (c + .5), y = SO.s * (r + .5); if (hollow(x, y) || rock23(x, y)) continue; fix('soil23', x, y, SO.s, SO.s, { tag: 'soil', hue: r === SO.r - 1 ? 1 : 0 }); }
      ball('iron', 'boulder23', 13.2, 4.8, .55, { tag: 'boulder', dens: 5, fric: .5 }); ball('iron', 'boulder23', 22.8, 4.8, .55, { tag: 'boulder', dens: 5, fric: .5 });
      const on = (k, x, id) => man(k, x, ramp(x) + .04, { id, nailed: 1, safe: 1, tag: 'digger', a: x < 17 ? -.34 : 0, dress: 'miner23' }); on('mini', 15.7, 'a'); on('mini', 17.8, 'b'); man('sweeper', 20.4, .6, { id: 'c', nailed: 1, safe: 1, tag: 'digger', dress: 'miner23' }); edge(25.2, 9.4);
    },
    mod13(s, H) {
      const M = { digs: 0 }, R = 1.32;
      const dig = (b, down) => { const p = H.pos(b), v = H.vel(b), k = max(H.speed(b), .1), x = p.x + (down ? 0 : v.x / k * .3), y = p.y + (down ? -.34 : v.y / k * .3); let n = 0; for (const o of s.items.slice()) if (o.spec.tag === 'soil' && !o.dead && hypot(o.x - x, o.y - y) < R) { n++; if (n % 3 === 0) H.fx(o.x, o.y, { puff: 3, col: '#a8743c' }); H.drop(o); } if (n) { M.digs++; H.fx(x, y, { snd: ['dig13'], say: down ? 'Deeper!' : 'Dig!', size: .7, col: '#ffe14a', shake: .12, buzz: 20 }); } for (const o of s.items) if (o.spec.tag === 'boulder') H.wake(o); return n; };
      M.touch = (a, b, v) => { if (a.spec.tag === 'soil' && b.type === 'bunny' && !b.dug13) { b.dug13 = 1; const w = b.w13 || H.vel(b); H.go(b, w.x, w.y); dig(b); H.go(b, w.x * .12, min(w.y * .12, 0), 0); } if (a.spec.tag === 'digger' && b.spec && b.spec.tag === 'boulder' && !a.out) { H.fx(a.x, a.y + .7, { snd: ['squash13'], say: ['Rock on', 'Gravel', 'Struck something'][s.all13.indexOf(a)], col: '#ffe14a', shake: .2, puff: 8 }); H.out(a, 'crushed'); } };
      M.power = (b, ev, p) => { if (!dig(b, true)) H.fx(p.x, p.y, { snd: ['nope13'] }); return false; };
      M.step = () => { for (const b of s.bunnies) if (!b.dug13 && !b.sling) { const v = H.vel(b); b.w13 = { x: v.x, y: v.y }; } };          // how she was going before she hit it
      M.pass = (a, b) => a.type === 'bunny' && !!b.spec && b.spec.tag === 'boulder' && !!a.dug13 || a.type === 'item' && a.spec.tag === 'boulder' && b.type === 'bot'; M.busy = () => s.items.some(o => o.spec.tag === 'boulder' && H.speed(o) > .25); M.star = () => s.shots <= 4; return M;
    } });

  /* ---------------- bx24  The Elephant in the Room ----------------
     Nobody wants to talk about it. The elephant is afraid of the mouse and keeps five steps away from him. The mouse goes wherever there is cheese on the ground. Whoever is in the elephant's way is flattened; nothing else hurts them.
     The mouse lives on the left. Cheese under the shelf takes him along the floor, and the elephant away to the right. Cheese on the shelf takes him up the pipe, along the shelf and down again on the far right, behind the elephant. After that, cheese on the floor drives the elephant to the left. So: floor, shelf, floor. */
  const CH = [[12.4, 2.1, 'f'], [18, 4.3, 'f'], [15.6, 8.3, 's'], [20.6, 8.3, 's']], SHELF = { x0: 12.8, x1: 24.6, y: 5.6 };
  L.push({ id: 'bx24', c: 4, by: ['pom', 18], name: 'The Elephant in the Room', q: 'fluff fluff fluff fluff',
    tip: 'Nobody’s mentioned the elephant',
    rule: ['We need to talk about the elephant', 'He’s scared of the mouse. The mouse is crazy about cheese. The robots are pretending not to see any of it. Nothing hurts them but the elephant.'],
    hints: ['Knock down a cheese and the mouse goes and gets it. The elephant goes the other way.', 'There are two kinds of cheese: over the shelf and under it. On the shelf the mouse walks all the way to the right.', 'First one from under the shelf, on the right. Then one from on top. Then the other one from under the shelf.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [6000, 10000], lines: [],
    build(b) { const { fix, floor: slab, man, edge } = b.k13; slab('shelf24', SHELF.x0, SHELF.x1, SHELF.y, .35); CH.forEach(([x, y, k], i) => fix('cheese24', x, y, .8, .62, { tag: 'cheese', n: i, kind: k })); fix('elephant24', 15.6, 1.15, 3.1, 2.3, { tag: 'ele' }); man('sweeper', 10.4, 0, { id: 'l', nailed: 1, safe: 1, dress: 'party24' }); man('mini', 20.2, 0, { id: 'm', nailed: 1, safe: 1, dress: 'party24' }); man('sweeper', 23.2, 0, { id: 'r', nailed: 1, safe: 1, dress: 'party24' }); edge(26.2, 9.6); },
    mod13(s, H) {
      const M = { mouse: { x: 8.5, y: 0, up: 0, dir: 1, path: [], eat: 0 }, ele: H.tag('ele'), q: [], fed: 0, C: H.tags('cheese'), v: 0 }, m = M.mouse, E = M.ele; E.body.setType('kinematic'); const V = 2.7;
      /* the way to a cheese: along the floor, or left to the pipe, up, and along the shelf */
      const route = (x, y) => { const P = [], up = y > 2; if (m.y > 2 && up) { P.push([x, SHELF.y]); } else if (m.y > 2) { P.push([25.4, SHELF.y], [25.4, 0], [x, 0]); } else if (up) { P.push([8.5, 0], [8.5, SHELF.y], [x, SHELF.y]); } else P.push([x, 0]); return P; };
      M.touch = (a, b) => { if (a.spec.tag !== 'cheese' || a.off || b.type !== 'bunny' || b.sling || b.fed || b.touchT >= 0 && s.t - b.touchT > .03) return; b.fed = 1; a.off = s.t;          // only a straight hit gets one down, and one is all a bunny gets
        a.body.setType('dynamic'); const v = H.vel(b); H.go(a, H.clamp(v.x * .12, -1.2, 1.2), .5, -1); H.fx(a.x, a.y, { snd: ['pop13'], say: 'Cheese!', size: .6, col: '#ffe14a' }); };
      M.pass = (a, b) => a.type === 'item' && !!a.off && (b.type === 'bot' || b === E || b.type === 'bunny');
      M.step = (t, T) => {
        const p = H.pos(E); let v = 0; for (const c of M.C) { if (c.dead || !c.off || c.lies) continue; const q = H.pos(c), k = H.speed(c); if (k < .5 && t - c.off > .25 && (q.y < .7 || abs(q.y - SHELF.y - .31) < .3)) { c.lies = t; c.body.setType('static'); M.q.push(c); H.fx(m.x, m.y + .6, { snd: ['squeak13'] }); } }
        if (!m.want && M.q.length && !m.path.length && !(m.rest > t)) { const c = M.q.shift(), q = H.pos(c); m.want = c; m.path = route(q.x, q.y); }
        if (m.path.length) { const [x, y] = m.path[0], dx = x - m.x, dy = y - m.y, d = hypot(dx, dy), k = V * H.STEP * (dy > .1 ? .8 : dy < -.1 ? 1.6 : 1), wayBlocked = m.y < .5 && abs(p.x - m.x) < 2 && sign(dx) === sign(p.x - m.x); if (wayBlocked) { m.stuck = (m.stuck || 0) + H.STEP; if (m.stuck > 1.2) { m.path = []; m.want = null; m.stuck = 0; H.fx(m.x, 1, { say: 'Excuse me', size: .5, col: '#ffffff' }); } } else if (d <= k) { m.x = x; m.y = y; m.path.shift(); m.stuck = 0; if (!m.path.length) { if (m.want && !m.want.dead && abs(H.pos(m.want).x - m.x) < .3) { m.eat = t; M.fed++; H.fx(m.x, m.y + .5, { snd: ['munch13'], say: 'Nom', size: .5, col: '#ffe14a' }); H.drop(m.want); m.want = null; if (m.y > 2) { m.path = [[25.4, SHELF.y], [25.4, 0]]; m.rest = t + .5; } } } } else if (!(m.rest > t)) { m.x += dx / d * k; m.y += dy / d * k; if (abs(dx) > .05) m.dir = sign(dx); } }
        if (m.y < 1.6) { const d = p.x - m.x; if (abs(d) < 5) { const dir = d >= 0 ? 1 : -1, x = H.clamp(p.x + dir * 3.3 * H.STEP, 10.3, 23.4); v = (x - p.x) / H.STEP; if (abs(v) > .1) { M.ran = t; if (!M.fright || t - M.fright > 2.6) { M.fright = t; H.fx(p.x, 3.4, { snd: ['trumpet13'], say: 'MOUSE!', size: 1, col: '#ffffff', shake: .2, buzz: 40 }); } } } } M.v = v; E.body.setLinearVelocity(H.V(v, 0)); if (abs(v) > .2) M.dir = sign(v);
        for (const o of s.bots.slice()) if (!o.out && abs(o.x - p.x) < 1.55 + o.w * .28) { H.fx(o.x, 1, { snd: ['squash13'], say: ['Now he sees it', 'What elephant', 'Fine. I saw it'][M.sq = ((M.sq || 0) + 1) % 3], puff: 10, shake: .2, col: '#c8f57c' }); H.out(o, 'crushed'); }
      };
      M.busy = () => m.path.length > 0 || abs(M.v) > .1 || M.C.some(c => !c.dead && c.off && !c.lies); M.star = () => s.shots <= 3; return M;
    } });

  Levels.bonus13.add(L);
});
