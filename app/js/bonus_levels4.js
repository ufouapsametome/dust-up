/* Dust-Up, bonus levels bx25 to bx32. Rules only: the pictures are in bonus_art4.js. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const { abs, min, max, hypot, cos, sin, PI, sign, sqrt, atan2, floor, round } = Math, rad = PI / 180, L = [];
  const has = (o, on) => { if (o.body.isActive() !== on) o.body.setActive(on); o.away13 = !on; };          // there, or not there at all

  /* ---------------- bx25  Same Shit, Different Day ----------------
     It is always the same day. One bunny can be thrown each day, and on every day after that she is thrown again, by herself, at the same moment and in the same way (with her tap, too). The robots are up again every morning. They all have to go down on one and the same day.
     The red button opens the red door for 1.7 seconds, the blue one the blue door. So whoever goes through a door needs somebody who has pressed the button on an earlier day.
     A day has seven seconds, or longer if somebody was thrown late. */
  const DAY = 7, OPEN25 = 1.7;
  L.push({ id: 'bx25', c: 4, by: ['star', 19], name: 'Same Shit, Different Day', q: 'fluff fluff fluff fluff fluff fluff fluff',
    tip: 'Every day the same. Except for the new one',
    rule: ['It’s today again', 'You get one bunny a day. The next morning everything starts over, and whoever you threw before gets thrown again, exactly the same way. Get all the robots down on the same day.'],
    hints: ['The robots get up again every morning. Your old throws do too.', 'A button opens its door for a moment. Press it one day, and the next day go through when it opens.', 'One for the red button, one for the blue one, one through each door, one for whoever’s left. Watch when the doors open before you let go.'],
    star: ['do13', 'Win with two bunnies to spare'], pom: [9000, 13000], lines: [],
    build(b) {
      const { fix, floor: slab, wall, man, edge } = b.k13; fix('btn25', 10.6, .8, 1.1, 1.6, { tag: 'btn', c: 'b' }); fix('btn25', 12.6, 7.9, 1.6, .9, { tag: 'btn', c: 'r' });
      slab('bed25', 11.9, 13.9, 3.2, .4); man('mini', 12.9, 3.2, { id: 'a', nailed: 1, safe: 1, tag: 'who', dress: 'nightcap' });
      slab('wall25', 15.6, 19.6, 3.2, .4); wall('wall25', 19.4, 0, 2.8, .4); fix('door25', 15.8, 1.4, .36, 2.76, { tag: 'door', c: 'r' }); man('sweeper', 17.8, 0, { id: 'b', nailed: 1, safe: 1, tag: 'who', dress: 'nightcap' });
      slab('wall25', 20.2, 24.8, 4.1, .4); slab('wall25', 20.2, 24.8, 7.4, .4); wall('wall25', 24.6, 4.1, 7, .4); fix('door25', 20.4, 5.55, .36, 2.86, { tag: 'door', c: 'b' }); man('mini', 22.8, 4.1, { id: 'c', nailed: 1, safe: 1, tag: 'who', dress: 'nightcap' }); edge(25, 9.6);
    },
    mod13(s, H) {
      const M = { day: 1, t0: 0, n0: 0, G: [], down: {}, press: {}, used: 0, now: null, end: DAY, won: 0, morning: 0 }, men = s.bots.slice(), D = {}; for (const o of H.tags('door')) { D[o.spec.c] = { o, y: o.y }; o.body.setType('kinematic'); }
      const again = q => { const [dx, dy] = q.from, d = hypot(dx, dy), ux = -dx / d, uy = -dy / d, v = Sim.speedFor(q.k, d, s.level), b = s.spawnBunny(q.k, H.SLING.x + dx, H.SLING.y + dy, ux * v, uy * v); b.body.setGravityScale(0); b.sling = { ux, uy }; b.from = [dx, dy]; b.ghost13 = q; b.new13 = 1; q.b = b; s.bunnies.sort((x, y) => (x.ghost13 ? 1 : 0) - (y.ghost13 ? 1 : 0)); };
      const dawn = () => { if (M.now) M.G.push({ from: M.now.b.from.slice(), k: M.now.b.k, n: M.now.n, tap: M.now.tap }); M.now = null; M.day++; M.t0 = s.t; M.n0 = s.n; M.used = 0; M.down = {}; M.press = {}; M.end = max(DAY, ...M.G.map(q => q.n * H.STEP + 3.4)); for (const b of s.bunnies.slice()) s.drop(b, true); for (const q of M.G) q.b = null; for (const c in D) { H.stop(D[c].o); H.put(D[c].o, D[c].o.x, D[c].y); } M.morning = s.t; H.fx(2.7, 5.6, { snd: ['alarm13'], say: `Day ${M.day}`, size: 1, col: '#ffe14a' }); };
      M.hold = () => !!M.used || !!M.won || s.t - M.morning < .5 && M.day > 1; M.thrown = b => { M.used = 1; M.now = { b, n: s.n - M.n0, tap: 0 }; M.end = max(M.end, s.t - M.t0 + 3.4); };
      M.touch = (a, b, v) => { if (b.type !== 'bunny' || b.sling) return; if (a.spec.tag === 'btn' && !(s.t - (M.press[a.spec.c] || -9) < .3)) { M.press[a.spec.c] = s.t; a.hit = s.t; H.fx(a.x, a.y + .7, { snd: ['plunk13'], ring: 1, col: a.spec.c === 'r' ? '#ff6a6a' : '#6ab8ff', buzz: 12 }); } else if (a.spec.tag === 'who' && !M.down[a.id] && v > 1.6 && !a.out) { M.down[a.id] = s.t; const n = Object.keys(M.down).length; H.fx(a.x, a.y + .8, { snd: ['bonk13'], say: n === men.length ? 'All of them!' : `${n} of ${men.length}`, stars: 5, size: .7, col: '#ffe14a', buzz: 20 }); if (n === men.length) { M.won = s.t; men.forEach((o, i) => H.later(.5 + i * .25, () => H.out(o))); H.later(.3, () => H.fx(16, 5.4, { snd: ['mate13'], say: 'It’s tomorrow!', size: 1, confetti: 30, col: '#8af08a' })); } } };
      M.step = () => {
        const n = s.n - M.n0; for (const q of M.G) { if (q.n === n) again(q); if (q.tap && q.tap === n && q.b && !q.b.dead && !q.b.used) s.usePower(q.b); } if (M.now && !M.now.tap && M.now.b.used) M.now.tap = n;
        for (const c in D) { const { o, y } = D[c], open = s.t - (M.press[c] || -9) < OPEN25, p = H.pos(o).y, dy = H.clamp((open ? y + 2.7 : y) - p, -11 * H.STEP, 11 * H.STEP); o.body.setLinearVelocity(H.V(0, dy / H.STEP)); }
        if (!M.won && s.t - M.t0 > M.end && (s.loaded || s.queue.length)) dawn();
      };
      M.busy = () => !M.won && s.t - M.t0 < M.end; M.star = () => s.shots <= 5; return M;
    } });

  /* ---------------- bx26  Swipe Left ----------------
     A dating app. Whoever is hit from the left goes to the right, and that is a match: he goes back to the bottom of the pile. They have to be hit from the right, so that they go left. The right edge of the screen is rubber.
     Four of them: one who stands still, one who goes up and down, a small one high up, and one who fills everything above, so that the only way is underneath and a hump on the way back. */
  const DATE = [{ x: 15.6, y: 3.2, w: 3, h: 4.4 }, { x: 15.6, y: 4, w: 2.8, h: 3.8, up: 1.5, T: 3.4 }, { x: 17.4, y: 6, w: 2.3, h: 2.9 }, { x: 18.4, y: 6.1, w: 3, h: 6.8 }], PARK26 = 30;
  L.push({ id: 'bx26', c: 4, by: ['pom', 21], name: 'Swipe Left', q: 'fluff fluff fluff fluff fluff',
    tip: 'Hit him from behind so he goes left',
    rule: ['There are plenty of robots in the sea', 'Left is no. Right is a match. You don’t want a match. The right edge of the screen is made of rubber.'],
    hints: ['Hit him on his left side and he goes right. So don’t.', 'Over the top, off the rubber edge, and into his back.', 'The last one reaches all the way up. Go underneath, bounce off the edge, and hump on the way back.'],
    star: ['do13', 'Win without a single match'], pom: [5500, 9500], lines: [],
    build(b) { const { fix, wall, man, edge } = b.k13; DATE.forEach((d, i) => { fix('card26', d.x, d.y, d.w, d.h, { tag: 'card', n: i }); man('mini', d.x, d.y - .28, { id: 'm' + i, nailed: 1, safe: 1, look: 'none' }); }); wall('edge26', 23.7, 0, 10.2, .5, { rest: .98 }); edge(24, 9.4); },
    mod13(s, H) {
      const M = { k: 0, deck: [0, 1, 2, 3], t0: 0, matches: 0, gone: 0, DATE }, C = H.tags('card'), man = i => H.man('m' + i), show = () => { M.t0 = s.t; C.forEach((o, i) => { if (o.dead) return; has(o, M.deck[0] === i); has(man(i), M.deck[0] === i); }); }; for (const o of C) o.body.setType('kinematic'); show();
      M.cur = () => M.deck[0];
      M.touch = (a, b) => {
        if (a.spec.tag !== 'card' || b.type !== 'bunny' || b.sling || M.fly) return; const p = H.pos(b), q = H.pos(a), i = a.spec.n; if (abs(p.x - q.x) < a.w / 2 - .02) { H.fx(p.x, p.y, { snd: ['nope13'] }); return; }          // on top or underneath is neither yes nor no
        const left = p.x > q.x; M.fly = { i, left, t: s.t }; H.fx(q.x, q.y + 1, { snd: [left ? 'swipe13' : 'match13'], say: left ? ['Nope', 'Hard pass', 'Bye', 'Blocked'][i] : 'It’s a match!', size: 1, col: left ? '#ff7a8a' : '#8af08a', buzz: left ? 24 : [40, 40, 40], ...(left ? {} : { confetti: 24 }) });
        a.body.setActive(false); a.body.setActive(true); for (const f of [a.body.getFixtureList()]) f.setSensor(true); H.glide(a, q.x + (left ? -14 : 12), q.y + 1.4, .6, { a: left ? .7 : -.7, ease: 0, then: () => { M.fly = null; f13(a); if (left) { H.put(a, 60, 20, 0); has(a, false); const o = man(i); has(o, true); H.out(o); M.gone++; M.deck.shift(); } else { M.matches++; const d = DATE[i]; H.put(a, d.x, d.y, 0); M.deck.push(M.deck.shift()); if (M.deck.length === 1) H.fx(d.x, d.y + 2.6, { say: 'He’s back', size: .6, col: '#ffffff' }); } if (M.deck.length) show(); } });
      }; const f13 = a => a.body.getFixtureList().setSensor(false);
      M.step = t => { const i = M.deck[0], d = DATE[i]; if (!d || M.fly || !d.up) return; const o = C[i], y = d.y + d.up * sin((t - M.t0) * 2 * PI / d.T); o.body.setLinearVelocity(H.V(0, (y - H.pos(o).y) / H.STEP)); };
      M.busy = () => !!M.fly; M.star = () => !M.matches; return M;
    } });

  /* ---------------- bx27  Meat Curtains ----------------
     A cold store. She flies as far as her ears carry her: every tap is one flap. Whatever she touches is meat, and meat is greasy: no more flapping after that.
     One robot sits on the floor behind the first curtain, one in the third gap, one at the very end. The one in the gap is in the way of the one at the end. */
  const MEAT = [[8.8, 2.6, 5.8], [13.6, 1.4, 4.6], [17.4, 3.2, 6.4], [21, 2, 5.2]], FLY = 5.2, FLAP = 4.8;
  L.push({ id: 'bx27', c: 5, by: ['pom'], name: 'Meat Curtains', q: 'flaps13 flaps13 flaps13 flaps13 flaps13 flaps13',
    tip: 'Tap, tap, tap. Don’t touch the meat',
    rule: ['Watch the curtains', 'She’s slow, but she’s got ears. Every tap is a flap, as many as you like. If she touches the meat she gets greasy, and then she can’t flap anymore.'],
    hints: ['Don’t flap in a panic. One flap carries her as far as from one curtain to the next.', 'She drops fast. Flap at the bottom of the gap, not in the middle of it.', 'The one on the floor behind the first curtain: just stop flapping. The one in the third gap has to go before you can get to the last one.'],
    star: ['do13', 'Win with two bunnies to spare'], pom: [13000, 17000], lines: [],
    build(b) { const { fix, man, floor: slab, edge } = b.k13; MEAT.forEach(([x, lo, hi], i) => { fix('ham27', x, lo / 2, 1.15, lo, { tag: 'meat', n: i }); fix('hang27', x, (hi + 10.6) / 2, 1.15, 10.6 - hi, { tag: 'meat', n: i }); }); man('mini', 12, 0, { id: 'a' }); man('mini', 17.4, 3.2, { id: 'b', nailed: 1 }); slab('tray27', 23, 25.4, 1.6, .3); man('sweeper', 24.2, 1.6, { id: 'c' }); edge(24.6, 9.4); },
    mod13(s, H) {
      const M = { flaps: 0 }; M.power = (b, ev, p) => { if (b.greasy) { H.fx(p.x, p.y, { snd: ['nope13'] }); return true; } if (b.touchT >= 0) return true; b.flap13 = s.t; M.flaps++; H.go(b, FLY, FLAP, 0); H.fx(p.x, p.y - .3, { snd: ['flap13'], buzz: 6 }); return true; };
      M.touch = (a, b) => { if (a.spec.tag !== 'meat' || b.type !== 'bunny' || b.greasy) return; b.greasy = s.t; const v = H.vel(b), p = H.pos(b); H.go(b, v.x * .15, min(v.y, 1), -2); H.fx(p.x, p.y, { snd: ['splat13'], say: ['Meaty', 'Raw!', 'Prime cut', 'Well hung'][a.spec.n], size: .7, goo: 8, col: '#ff9a9a', buzz: 24 }); }; M.step = () => { for (const b of s.bunnies) if (b.flap13 && !b.greasy && b.touchT < 0) { const v = H.vel(b); H.go(b, FLY, v.y); } };
      M.star = () => s.shots <= 4; return M;
    } });

  /* ---------------- bx28  Twisty Little Assages ----------------
     A text adventure. Every throw is a command: the verb is the row she flies through on the left, the noun the row she comes to on the right. TAKE LAMP, LIGHT LAMP, OPEN CHEST (there is a boot in it), KICK ROBOT. In the dark nobody finds a chest. */
  const VERBS = ['KICK', 'TAKE', 'OPEN', 'LIGHT'], NOUNS = ['ROBOT', 'LAMP', 'CHEST', 'ASS'], ROW28 = 2.15, VX = 10.6, NX = 19;
  const SAY28 = { 'KICK LAMP': 'Now it’s a floor lamp.', 'KICK CHEST': 'It has no feelings. Neither do you.', 'KICK ASS': 'And chew bubblegum. You’re all out of bubblegum.', 'TAKE ROBOT': 'He’s not that kind of robot. He says dinner first.', 'TAKE CHEST': 'It weighs more than your mother. No offense.', 'TAKE ASS': 'Yours or somebody else’s?', 'OPEN ROBOT': 'Warranty void if opened.', 'OPEN LAMP': 'A genie looks up from the toilet. He is furious.', 'OPEN ASS': 'The parser asks you to think about what you’ve done.', 'LIGHT ROBOT': 'He doesn’t smoke.', 'LIGHT CHEST': 'That’s arson.', 'LIGHT ASS': 'You had beans, didn’t you.' };
  L.push({ id: 'bx28', c: 5, by: ['star'], name: 'Twisty Little Assages', q: 'fluff fluff fluff fluff fluff',
    tip: 'Fly through a verb, then into a noun',
    rule: ['> LOOK', 'It is pitch dark. You are likely to be eaten by a robot. Every throw is a command: whatever verb she flies through, then whatever noun she hits.'],
    hints: ['Read what it says. It’s dark in here, and there’s a lamp.', 'TAKE LAMP. Then you’ll have to light it, and that’s a high one that comes down early: don’t pull all the way back.', 'TAKE LAMP, LIGHT LAMP, OPEN CHEST, KICK ROBOT.'],
    star: ['do13', 'Win in four moves'], pom: [4000, 8000], lines: [],
    build(b) { const { fix, wall, man, edge } = b.k13; fix('verbs28', VX, 4.3, 2.3, 8.6, { sensor: true }); fix('nouns28', NX + .95, 4.3, 1.5, 8.6, { tag: 'nouns' }); [22, 23.1, 24.2].forEach((x, i) => man('mini', x, 0, { id: 'r' + i, nailed: 1, safe: 1, dress: 'dark28' })); edge(24.8, 9.3); },
    mod13(s, H) {
      const M = { lamp: 0, boot: 0, moves: 0, log: [['Dark Room', 'You are in a maze of twisty little assages, all alike.', 'It is pitch dark. There is a lamp here, probably.']], t: 0, last: null }, say = (cmd, ...L) => { M.log.push(['> ' + cmd, ...L]); M.t = s.t; };
      const run = (v, n) => {
        const c = v + ' ' + n; M.moves++; M.last = [VERBS.indexOf(v), NOUNS.indexOf(n), s.t]; const ok = () => H.fx(NX - .4, (NOUNS.indexOf(n) + .5) * ROW28, { snd: ['ok13'], ring: 1, col: '#5aff8a', buzz: 14 }), no = () => H.fx(NX - .4, (NOUNS.indexOf(n) + .5) * ROW28, { snd: ['nope13'] });
        if (c === 'TAKE LAMP') { if (M.lamp) { no(); say(c, 'You’re already holding it. Awkwardly.'); } else { M.lamp = 1; ok(); say(c, 'Taken. It isn’t lit.'); } }
        else if (c === 'LIGHT LAMP') { if (!M.lamp) { no(); say(c, 'You’d have to be holding it.'); } else if (M.lamp > 1) { no(); say(c, 'It’s as lit as it gets.'); } else { M.lamp = 2; M.lit = s.t; ok(); say(c, 'Let there be light. Three robots are staring at you.', 'There is a chest here. It’s hairy.'); } }
        else if (c === 'OPEN CHEST') { if (M.lamp < 2) { no(); say(c, 'You feel around in the dark. That wasn’t a chest.'); } else if (M.boot) { no(); say(c, 'You’ve seen what’s in it.'); } else { M.boot = 1; ok(); say(c, 'Inside is a boot, size 69. You put it on.'); } }
        else if (c === 'KICK ROBOT') { if (M.lamp < 2) { no(); say(c, 'You kick something in the dark. It was a wall.'); } else if (!M.boot) { no(); say(c, 'Ow. You’re barefoot, remember?'); } else { ok(); M.kick = s.t; M.used = s.shots; say(c, 'You kick the robot into the robot into the robot.', '*** YOU HAVE WON ***'); s.all13.forEach((o, i) => H.later(.35 + i * .22, () => { H.fx(o.x, .8, { snd: ['squash13'], say: ['Kick!', 'Kick!', 'Kick!'][i], size: .8, col: '#5aff8a', shake: .16 }); H.out(o); H.go(o, 7 + i, 8 + i, -9); })); } }
        else { no(); say(c, SAY28[c]); }
      };
      M.step = () => { for (const b of s.bunnies) { if (b.sling || b.dead) continue; const p = H.pos(b), q = b.px13; b.px13 = p.x; if (q === undefined) continue; if (q < VX && p.x >= VX && b.verb === undefined && p.y < 8.6) { b.verb = min(3, floor(p.y / ROW28)); M.v = [b.verb, s.t]; H.fx(VX, (b.verb + .5) * ROW28, { snd: ['term13'] }); } if (q < NX - .28 && p.x >= NX - .28 && !b.said) { b.said = 1; if (p.y > 8.6) continue; const n = min(3, floor(p.y / ROW28)); if (b.verb === undefined) { say('…', 'I beg your pardon?'); continue; } if (!M.kick) run(VERBS[b.verb], NOUNS[n]); } } };
      M.hold = M.busy = () => !!M.kick; M.star = () => M.moves <= 4 && M.used <= 4; return M;
    } });

  /* ---------------- bx29  Past Tense, Future Tents ----------------
     The clock takes everybody a hundred years back, and forward again. It begins in the future. What is different in the past is different in the future as well:
       the sapling: pulled out, there is no tree in front of the first one
       the cheese: knocked down into the cellar, it has been lying there for a hundred years when the second one moves in
       the third one's grandfather: gone, and so is he
     Grandmother is ours. Whoever hits her was never born. */
  L.push({ id: 'bx29', c: 5, by: ['egg', 'clock'], name: 'Past Tense, Future Tents', q: 'fluff fluff fluff fluff fluff fluff fluff',
    tip: 'Hit the clock and it’s a hundred years ago',
    rule: ['What year is it?', 'The clock takes you a hundred years back, and back again. Whatever you change back then has been that way ever since. Be nice to your grandmother.'],
    hints: ['You can’t get at any of them now. So go back and see what was there before.', 'A tree was small once. Cheese gets worse with age. Everybody has a grandfather.', 'Hit the clock. Knock out the sapling, knock the cheese off its shelf, and get the old man with the beard. Then hit the clock again.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [11500, 15500], lines: [],
    build(b) {
      const { fix, floor: slab, wall, man, edge } = b.k13; fix('clock29', 9.6, 8.4, 2, 2, { r: 1, tag: 'clock' });
      fix('sapling29', 14.4, .55, .5, 1.1, { tag: 'sapling', era: 'p' }); fix('tree29', 14.4, 4.7, 1.5, 9.4, { tag: 'tree', era: 'f' }); slab('ledge29', 17, 19.4, 3.4, .4); man('sweeper', 18.2, 3.4, { id: 'a', era: 'f', look: 'era29', nailed: 1 });
      fix('gramps29', 12, .42, .9, .84, { tag: 'gramps', era: 'p' }); man('mini', 12, 0, { id: 'c', era: 'f', look: 'era29', nailed: 1, safe: 1 }); fix('dome29', 12, .7, 2, 1.4, { chain: [[-1, -.7], [-.9, .1], [-.5, .6], [0, .72], [.5, .6], [.9, .1], [1, -.7]], era: 'f', tag: 'dome' }); fix('granny29', 16.6, .45, .9, .9, { r: .45, tag: 'granny', era: 'p' });
      slab('ledge29', 20.3, 22, 5, .3); fix('cheese29', 21.2, 5.35, .9, .7, { tag: 'cheese', era: 'p' }); wall('ledge29', 21.7, 0, 2.2, .4, { era: 'f' }); slab('ledge29', 21.5, 25, 2.6, .4, { era: 'f' }); man('max', 23.3, 0, { id: 'b', era: 'f', look: 'era29', nailed: 1, safe: 1 }); edge(25, 9.4);
    },
    mod13(s, H) {
      const M = { era: 'f', t: -9, tree: 1, cheese: 0, gramps: 1, visits: 0 }, all = [...s.items, ...s.bots].filter(o => o.spec.era);
      const set = () => { for (const o of all) { if (o.dead || o.out) continue; const k = o.spec.tag; has(o, o.spec.era === M.era && !(k === 'tree' && !M.tree) && !(k === 'dome' && !M.gramps)); } }; set();
      const flip = () => { M.era = M.era === 'f' ? 'p' : 'f'; M.t = s.t; if (M.era === 'p') M.visits++; set(); H.fx(12.4, 8.6, { snd: ['time13', M.era], say: M.era === 'p' ? '100 years ago' : '100 years later', size: 1, col: M.era === 'p' ? '#ffd9a0' : '#8af0ff', shake: .2, buzz: [30, 30, 60] }); if (M.era !== 'f') return; if (!M.gramps) H.later(.8, () => { const o = H.man('c'); if (o.out) return; H.fx(12, 1.6, { snd: ['fade13'], say: 'Never existed', col: '#8af0ff', puff: 16 }); H.out(o); }); if (M.cheese) H.later(1.1, () => { const o = H.man('b'); if (o.out) return; H.fx(23.2, 1.4, { snd: ['fart13', .4], say: 'Aged a hundred years', col: '#c8f57c', puff: 26 }); H.later(.6, () => H.out(o)); }); };
      M.touch = (a, b, v) => {
        if (b.type !== 'bunny' || b.sling) return; const k = a.spec.tag; if (k === 'clock') { if (s.t - M.t > 1.1 && s.t - (b.clk || -9) > 1.6) { b.clk = s.t; a.hit = s.t; flip(); } return; }
        if (M.era !== 'p' || s.t - M.t < .1) return; if (k === 'sapling' && !a.off) { a.off = 1; M.tree = 0; H.fx(a.x, 1.2, { snd: ['pop13'], say: 'Sorry, tree', size: .7, puff: 6, col: '#c8f57c' }); H.drop(a); }
        else if (k === 'cheese' && !a.off) { a.off = 1; M.cheese = 1; a.body.setType('dynamic'); H.go(a, 1.9, 1.6, -3); for (let f = a.body.getFixtureList(); f; f = f.getNext()) f.setFriction(.9); H.fx(a.x, 6.4, { snd: ['pop13'], say: 'That’ll keep', size: .7, col: '#ffe14a' }); }
        else if (k === 'gramps' && !a.off && v > 1.5) { a.off = 1; M.gramps = 0; H.fx(a.x, 1.4, { snd: ['bonk13'], say: 'Think of the grandchildren!', size: .8, puff: 10, stars: 5, col: '#ffd9a0' }); H.drop(a); }
        else if (k === 'granny' && !M.oops && v > 2.6) { M.oops = s.t; H.fx(a.x, 1.6, { snd: ['wrong13'], say: 'That was YOUR grandma', size: 1, col: '#ff9a8a', buzz: [80, 40, 80], shake: .2 }); H.doom(1.8); }
      };
      M.pass = (a, b) => a.type === 'item' && a.spec.tag === 'cheese' && !!a.off && b.type === 'bunny'; M.busy = () => !!M.oops; M.star = () => s.shots <= 6; return M;
    } });

  /* ---------------- bx30  Now Serving: 69 ----------------
     Everybody has a number and waits for it. The bunny is rubber and counts her bounces: off the floor, the walls, the ceiling and off everybody whose turn it is not. Whoever has exactly that many when she gets to him is served. */
  L.push({ id: 'bx30', c: 5, by: ['pom', 23], name: 'Now Serving: 69', q: 'boing13 boing13 boing13 boing13 boing13',
    tip: 'Count her bounces. His number has to match',
    rule: ['Please take a number', 'She’s made of rubber, and every bounce counts. Each of them only goes when she’s had exactly as many bounces as his ticket says. Everybody else just bounces her off.'],
    hints: ['The sign over the counter counts for you.', 'Bouncing off somebody whose turn it isn’t counts too.', 'Number 0 has to be hit straight on, before she’s bounced at all. For the 2 use the floor twice, or the floor and the wall.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [7500, 11500], lines: [],
    build(b) { const { floor: slab, wall, man, edge } = b.k13; slab('lid30', 8.6, 25.2, 9.9, .4); wall('desk30', 25, 0, 9.5, .4); slab('desk30', 12.2, 15, 2.7, .35); slab('desk30', 17.6, 20.4, 5, .35); man('mini', 13.6, 2.7, { id: 'n1', nailed: 1, safe: 1, num: 1, dress: 'ticket30' }); man('sweeper', 19, 5, { id: 'n0', nailed: 1, safe: 1, num: 0, dress: 'ticket30' }); man('sweeper', 17.4, 0, { id: 'n2', nailed: 1, safe: 1, num: 2, dress: 'ticket30' }); man('mini', 23.6, 0, { id: 'n3', nailed: 1, safe: 1, num: 3, dress: 'ticket30' }); edge(24.8, 9.4); },
    mod13(s, H) {
      const M = { n: 0, b: null, served: [] }; s.world.on('begin-contact', c => { const a = c.getFixtureA().getBody().getUserData(), b = c.getFixtureB().getBody().getUserData(); for (const [q, o] of [[a, b], [b, a]]) if (q.type === 'bunny' && !q.sling && o.type !== 'bunny') (M.hits = M.hits || []).push([q, o]); });
      M.step = () => { const L = M.hits; M.hits = null; for (const [b, o] of L || []) { if (b.dead || b.done30 || s.t - (b.bT || -9) < .05) continue; b.bT = s.t; const p = H.pos(b), n = b.n13 || 0; if (o.type === 'bot' && !o.out && o.spec.num === n) { b.done30 = 1; M.served.push(n); H.fx(o.x, o.y + 1, { snd: ['ding13'], say: 'Next!', col: '#8af08a', buzz: 24, spark: 6 }); H.out(o); continue; } if (H.speed(b) < 1.2) { b.done30 = 1; continue; } b.n13 = n + 1; M.n = b.n13; M.at = s.t; H.fx(p.x, p.y + .5, { snd: ['boing13', b.n13], say: o.type === 'bot' && !o.out ? 'Take a number' : String(b.n13), size: o.type === 'bot' ? .55 : .7, col: '#ffffff' }); } const b = s.last; if (b && b !== M.b) { M.b = b; M.n = 0; } };
      M.idle = () => { const top = s.bots.reduce((a, o) => o.out ? a : max(a, o.spec.num), -1); return !s.bunnies.some(b => !b.done30 && (b.n13 || 0) <= top); }; M.star = () => s.shots <= 4; return M;
    } });

  /* ---------------- bx31  No Strings Attached ----------------
     A puppet show. The star hangs on four strings, and somebody up there ties them on again after five and a half seconds. A bunny goes through two strings, not more. So two of them, quickly. The two extras hang on one string each. */
  const S31 = [-1.15, -.4, .4, 1.15], TIE = 5.5;
  L.push({ id: 'bx31', c: 5, by: ['star', 22], name: 'No Strings Attached', q: 'fluff fluff fluff fluff fluff',
    tip: 'Don’t hit the puppet. Cut his strings',
    rule: ['The puppet show', 'Hitting a puppet does nothing at all. Fly through his strings and they’re cut, two for each bunny. But somebody up there keeps tying them back on.'],
    hints: ['Forget the puppets. Aim at the strings above them.', 'A bunny only cuts two. The big one hangs on four, and he’ll be tied back up in a few seconds.', 'Do the little ones first. Then throw two bunnies one right after the other, high, where he’ll be when they get there.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [10500, 14500], lines: [],
    build(b) { const { fix, man, edge } = b.k13; fix('stage31', 17, 9.95, 17, .4); man('max', 17, 2.9, { id: 'star', nailed: 1, safe: 1, dress: 'puppet31' }); man('mini', 11.2, 3.2, { id: 'l', nailed: 1, safe: 1, dress: 'puppet31' }); man('mini', 23.4, 3.4, { id: 'r', nailed: 1, safe: 1, dress: 'puppet31' }); edge(24.8, 9.5); },
    mod13(s, H) {
      const P = [{ o: H.man('star'), S: S31.map(dx => ({ dx, cut: 0 })), x: 17, y: 3.3, ax: 3.3, wx: 1.02, ay: .45, wy: 2.1 }, { o: H.man('l'), S: [{ dx: 0, cut: 0 }], x: 11.2, y: 3.4, ax: .7, wx: 1.7, ay: .3, wy: 2.4 }, { o: H.man('r'), S: [{ dx: 0, cut: 0 }], x: 23.4, y: 3.7, ax: .6, wx: 1.9, ay: .5, wy: 1.5 }], M = { P, cuts: 0 }; for (const p of P) p.o.body.setType('kinematic'); M.at = (p, t) => [p.x + p.ax * sin(t * p.wx), p.y + p.ay * sin(t * p.wy)];
      M.step = t => {
        for (const p of P) { if (p.o.out) continue; const [x, y] = M.at(p, t + H.STEP), q = H.pos(p.o), n = p.S.filter(z => z.cut).length; p.o.body.setLinearVelocity(H.V((x - q.x) / H.STEP, (y - q.y) / H.STEP)); let tilt = 0; if (n && n < p.S.length) tilt = p.S.reduce((a, z) => a + (z.cut ? -z.dx : 0), 0) * -.22; p.o.body.setAngularVelocity((tilt + .05 * sin(t * 5) - p.o.body.getAngle()) * 9); for (const z of p.S) if (z.cut && t - z.cut > TIE) { z.cut = 0; z.tied = t; H.fx(q.x + z.dx, 8.6, { snd: ['tie13'], say: 'Tied', size: .5, col: '#ffffff' }); } }
        for (const b of s.bunnies) { if (b.sling || b.dead) continue; const c = H.pos(b), a = b.pp13; b.pp13 = { x: c.x, y: c.y }; if (!a || (b.cut13 || 0) > 1) continue; for (const p of P) { if (p.o.out) continue; const q = H.pos(p.o); for (const z of p.S) { if (z.cut || (b.cut13 || 0) > 1) continue; const x = q.x + z.dx; if ((a.x - x) * (c.x - x) > 0 || a.x === c.x) continue; const y = (a.y + c.y) / 2; if (y < q.y + p.o.h * .4 || y > 9.7) continue; z.cut = t; b.cut13 = (b.cut13 || 0) + 1; M.cuts++; const left = p.S.filter(w => !w.cut).length, v = H.vel(b); H.go(b, v.x * .8, v.y); H.fx(x, y, { snd: ['snip13'], say: left ? 'Snip' : 'Snip!', size: .6, col: '#ffffff', buzz: 14 }); if (!left) { H.fx(q.x, q.y + 1.4, { snd: ['gasp13'], say: p.o.spec.id === 'star' ? 'I’m a real b…' : 'Free!', col: '#ffe14a', shake: .16 }); H.stop(p.o); H.out(p.o, 'fall'); } } } }
      };
      M.pass = (a, b) => a.type === 'bunny' && b.type === 'bot'; M.idle = t => !s.bunnies.some(b => { const p = H.pos(b); return (b.cut13 || 0) < 2 && t - (b.at13 || t) < 8 && p.x < 25.4 && (p.x > 7 || b.touchT < 0) && !(b.used && b.touchT >= 0 && p.y < 2.4); }); M.star = () => s.shots <= 4; return M;
    } });

  /* ---------------- bx32  Hot Singles in Your Vents ----------------
     Every window has one of them in it. The little X closes it. Anything else on a window opens another one, and nine are too many. One X runs away once when somebody comes near, and one window has a big X that is only a picture: the real one is small, down on the left. */
  const POP = [{ x: 12.6, y: 6.2, w: 4, h: 2.7 }, { x: 21.4, y: 5.4, w: 4.2, h: 2.8, run: 1 }, { x: 13.4, y: 2.2, w: 3.8, h: 2.7 }, { x: 19.4, y: 2.4, w: 4.4, h: 3, fake: 1 }], MORE = [{ x: 17.2, y: 8.2, w: 3, h: 1.7 }, { x: 23.8, y: 3.4, w: 2.8, h: 1.9 }, { x: 9.6, y: 3.4, w: 2.4, h: 1.8 }, { x: 16.6, y: 5, w: 2.8, h: 1.8 }, { x: 9.4, y: 8, w: 2.4, h: 1.7 }, { x: 23.6, y: 1, w: 2.6, h: 1.6 }];
  L.push({ id: 'bx32', c: 5, by: ['pom', 25], name: 'Hot Singles in Your Vents', q: 'fluff fluff fluff fluff fluff fluff fluff fluff',
    tip: 'Hit the X. Only the X',
    rule: ['You are the 1,000,000th visitor', 'Hit the little X and the window’s gone, with whoever’s in it. Hit anything else and you get another window. Nine of them and the whole thing crashes.'],
    hints: ['Come from above. Most of them have their X at the top right.', 'One of them has a big X that’s only a picture. Look for a small one down on the left.', 'One X runs away the first time you get close. Scare it first, then see where it’s gone.'],
    star: ['do13', 'Open one new window at most'], pom: [11000, 15000], lines: [],
    build(b) { const { fix, man, edge } = b.k13; POP.forEach((d, i) => { fix('pop32', d.x, d.y, d.w, d.h, { tag: 'win', n: i }); man('mini', d.x, d.y - .28, { id: 'w' + i, nailed: 1, safe: 1, look: 'none' }); }); edge(24.8, 9.6); },
    mod13(s, H) {
      const M = { W: [], n: 0, more: 0, crash: 0 }, add = (o, d, i) => { const q = { o, d, i, t: s.t, man: H.man('w' + i), x: d.fake ? [-d.w / 2 + .3, -d.h / 2 + .3] : [d.w / 2 - .34, d.h / 2 - .32], ran: 0 }; o.win13 = q; M.W.push(q); }; H.tags('win').forEach((o, i) => add(o, POP[i], i)); M.n = POP.length;
      const open = () => { const d = MORE[M.more % MORE.length], i = M.n++; M.more++; const o = H.make('iron', 'pop32', d.x, d.y, d.w, d.h, { fixed: true, tag: 'win', n: i }); H.recruit('mini', d.x, d.y - .28, { id: 'w' + i, nailed: 1, safe: 1, look: 'none' }).body.setType('static'); add(o, d, i); H.fx(d.x, d.y + d.h / 2, { snd: ['popup13'], say: ['Congratulations!', 'Click here!', 'You won!', 'She’s 2 miles away!', 'Act now!', 'Free!'][(M.more - 1) % 6], size: .7, col: '#ffe14a' }); if (M.W.filter(q => !q.shut).length >= 9) { M.crash = s.t; H.fx(16, 5, { snd: ['wrong13'], shake: .4, buzz: [80, 40, 80] }); H.doom(2); } };
      M.touch = (a, b) => { if (a.spec.tag !== 'win' || b.type !== 'bunny' || b.sling || b.did32 || M.crash) return; b.did32 = 1; const q = a.win13, p = H.pos(b), X = [q.o.x + q.x[0], q.o.y + q.x[1]]; if (hypot(p.x - X[0], p.y - X[1]) < 1.02) { q.shut = s.t; H.fx(X[0], X[1], { snd: ['shut13'], say: 'Closed', col: '#8af08a', puff: 6, buzz: 20 }); const o = q.man; H.drop(a); H.out(o); } else open(); };
      M.step = () => { for (const q of M.W) { if (!q.d.run || q.ran || q.shut) continue; for (const b of s.bunnies) { if (b.sling || b.dead) continue; const p = H.pos(b); if (hypot(p.x - q.o.x - q.x[0], p.y - q.o.y - q.x[1]) < 3.1) { q.ran = s.t; q.x = [-q.d.w / 2 + .34, q.d.h / 2 - .32]; H.fx(q.o.x, q.o.y + 1.8, { snd: ['swipe13'], say: 'Nope!', size: .7, col: '#ffffff' }); break; } } } };
      M.busy = () => !!M.crash; M.star = () => M.more <= 1; return M;
    } });

  Levels.bonus13.add(L);
});
