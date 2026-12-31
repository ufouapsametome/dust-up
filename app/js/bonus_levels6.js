/* Dust-Up, bonus levels bx41 to bx48. Rules only: the pictures are in bonus_art6.js. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const { abs, min, max, hypot, cos, sin, PI, sign, sqrt, atan2, floor, round } = Math, rad = PI / 180, L = [];
  const has = (o, on) => { if (o.body.isActive() !== on) o.body.setActive(on); o.away13 = !on; };

  /* ---------------- bx41  Wall Street ----------------
     Everything is going to the wall: things fall to the right, and so does she. Up and down nothing pulls at all, so the only way round a corner is off the ceiling or off the floor.
     One stands in the open. One has a shield to his left, open at the top. One sits right in line with a safe that hangs on a rope. */
  L.push({ id: 'bx41', c: 7, by: ['pom', 31], name: 'Wall Street', q: 'fluff fluff fluff', planets: [], field13: () => [13, 0],
    tip: 'Down is to the right today',
    rule: ['The market’s going sideways', 'Everything in here falls to the right. She does too. Up and down there’s nothing pulling at her at all, so off the ceiling she goes, and off the floor.'],
    hints: ['Throw her up and she’ll keep going up, and right, faster and faster.', 'You can’t get behind the shield from the front. Bounce off the ceiling.', 'The safe’s hanging on a rope, sideways. Hit the rope.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [7500, 11500], lines: [],
    build(b) {
      const { fix, floor: slab, wall, man, edge } = b.k13; slab('ceil41', 6, 26, 10.2, .6, { rest: .75 }); wall('curb41', 25.2, 0, 9.6, .6); const on = (k, x, y, o) => { man(k, x, y, { a: PI / 2, ...o }); const q = Sim.BOT[k], d = b.k13.men(); d.x = x - q.h / 2; d.y = y; };
      wall('ledge41', 15.6, 3.2, 5.6, .35); on('sweeper', 15.42, 4.4, { id: 'a', dress: 'suit41' }); wall('shield41', 21.4, 0, 3.9, .4); on('max', 24.9, 1.9, { id: 'b', hpk: .5, dress: 'suit41' });
      wall('shield41', 21.4, 5.6, 6.7, .4); fix('safe41', 14, 7.9, 1.5, 1.5, { tag: 'safe' }); fix('rope41', 10.8, 7.9, 5, .5, { sensor: true, tag: 'rope' }); wall('shield41', 17.2, 7, 7.15, .2, { look: 'none', sensor: true }); on('mini', 24.9, 7.9, { id: 'c', safe: 1, tag: 'who', dress: 'suit41' }); edge(25.4, 9.8);
    },
    mod13(s, H) {
      const M = { cut: 0 }, safe = H.tag('safe'); M.touch = (a, b, v) => {
        if (a.spec.tag === 'rope' && b.type === 'bunny' && !b.sling && !M.cut) { M.cut = s.t; safe.fixed = false; H.fx(H.pos(b).x, 7.9, { snd: ['snip13'], say: 'Sell! Sell!', size: .8, col: '#ff9a8a', buzz: 20 }); safe.body.setType('dynamic'); H.go(safe, 1, 0, 0); }
        if (a.spec.tag === 'who' && b === safe && !a.out) { H.fx(a.x - .6, a.y, { snd: ['crash13'], say: 'Market crash', size: 1, shake: .34, buzz: 60, puff: 14, col: '#c8f57c' }); H.out(a, 'crushed'); } };
      M.pass = (a, b) => a.type === 'bunny' && b === safe; M.busy = () => !!M.cut && H.speed(safe) > .3; M.star = () => s.shots <= 2; return M;
    } });

  /* ---------------- bx42  Shhhhit ----------------
     The librarian hears everything. About a second after she has touched something, a very large book comes down on the spot where the loudest noise of that throw was made. How loud: how fast she was, times what she hit. Carpet swallows nearly all of it, wood is wood, brass is a good deal louder. Nothing else hurts the robots, and the book flattens whoever is under it. That goes for the old bunny with the newspaper, too, and then it is over. */
  const LOUD = { carpet: .12, wood: 1, brass: 2.6, glass: 1.8, bot: .3 };
  L.push({ id: 'bx42', c: 7, by: ['star', 33], name: 'Shhhhit', q: 'fluff fluff fluff fluff',
    tip: 'She slams the book wherever it was loudest',
    rule: ['Shhh', 'Every throw makes noise. A moment later the librarian brings her book down on the loudest spot. Hitting the robots does nothing. Making a racket right next to them does. And leave the old bunny alone, he’s a member.'],
    hints: ['Carpet’s quiet, wood isn’t, brass is the worst.', 'If her first landing’s on the carpet, the loudest noise is whatever comes after that.', 'For the one in the middle of the carpet, hit the brass lamp over his head. The one on the shelf shares it with a gong.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [6500, 10500], lines: [],
    build(b) { const { fix, floor: slab, wall, man, edge } = b.k13; const T = (t, o = {}) => ({ tag: 'noise', mat13: t, ...o });
      slab('carpet42', 7.4, 19.6, .12, .12, T('carpet', { rest: .55 })); fix('bell42', 10.4, .5, .8, .76, T('brass')); man('mini', 11.9, .12, { id: 'a', nailed: 1, safe: 1, dress: 'hush42' }); fix('lamp42', 16.4, 4.2, 1.5, .8, T('brass')); man('sweeper', 16.4, .12, { id: 'b', nailed: 1, safe: 1, dress: 'hush42' });
      slab('shelf42', 20.8, 25.2, 3.4, .4, T('wood')); fix('gong42', 24.4, 4.5, .4, 2, T('brass')); man('mini', 23.1, 3.4, { id: 'c', nailed: 1, safe: 1, dress: 'hush42' }); man('mini', 21, 0, { id: 'd', nailed: 1, safe: 1, dress: 'hush42' }); fix('vase42', 22.6, .55, .7, 1.1, T('glass')); fix('reader42', 14.1, .56, .9, .88, { sensor: true, tag: 'reader' }); edge(25, 9.6); },
    mod13(s, H) {
      const M = { top: null, first: 0, slam: null, shh: 0, oops: 0 }, R = H.tag('reader'); let who = null;
      s.world.on('begin-contact', c => { const A = c.getFixtureA().getBody(), B = c.getFixtureB().getBody(), a = A.getUserData(), b = B.getUserData(); for (const [q, o, Q, O] of [[a, b, A, B], [b, a, B, A]]) { if (q.type !== 'bunny' || q.sling || o.type === 'bunny') continue; const v = Q.getLinearVelocity(), w = O.getLinearVelocity(), k = hypot(v.x - w.x, v.y - w.y), p = Q.getPosition(), mat = o.type === 'bot' ? 'bot' : o.spec && o.spec.mat13 || 'wood', n = k * LOUD[mat]; (M.ears = M.ears || []).push([q, n, p.x, p.y, mat, o]); } });
      M.step = t => {
        const E = M.ears; M.ears = null; for (const [b, n, x, y, mat, o] of E || []) { if (M.slam) continue; if (who !== b) { who = b; M.top = null; M.first = t; } if (n > 1.2) H.fx(x, y + .6, { snd: ['noise13', mat, n], ring: n > 9 ? 1 : 0, col: '#ffffff' }); if (!M.top || n > M.top.n) M.top = { n, x: H.clamp(o.type === 'item' && o.w < 2 ? o.x : x, 7.6, 25), y, t }; }
        if (M.top && !M.slam && t - M.first > 1.25) { const x = M.top.x; M.shh = t; M.slam = { x, t }; const bk = H.make('iron', 'book42', x, 13.6, 2.5, 1.1, { fixed: true, tag: 'book', sensor: true }); M.book = bk; H.fx(x, 8.4, { snd: ['shh13'], say: 'SHHHH!', size: 1, col: '#ffffff' }); let y = .6; for (const o of s.items) if (o.fixed && o.spec.look === 'shelf42' && abs(o.x - x) < o.w / 2 + .3) y = 4; H.glide(bk, x, y + .1, .22, { wait: .5, ease: 0, then: () => { H.fx(x, y, { snd: ['slam13'], shake: .42, puff: 18, buzz: 80, col: '#e8dcc0' }); if (y < 1 && abs(R.x - x) < 1.6 && !M.oops) { M.oops = s.t; H.fx(R.x, 1.8, { snd: ['wrong13'], say: 'He was only reading!', size: 1, col: '#ff9a8a', buzz: [80, 40, 80] }); H.doom(1.8); } else for (const o of s.bots.slice()) if (!o.out && abs(o.x - x) < 1.25 + o.w / 2 && o.y < y + 1.4) { H.fx(o.x, o.y + 1.2, { say: ['Overdue', 'Bookmarked', 'Checked out', 'The end'][s.all13.indexOf(o)], col: '#c8f57c' }); H.out(o, 'crushed'); } H.glide(bk, x, 14, .5, { wait: .35, then: () => { H.drop(bk); M.slam = null; M.top = null; who = null; M.book = null; } }); } }); }
      };
      M.hold = () => !!M.top || !!M.slam || !!M.oops; M.busy = () => !!M.top || !!M.slam || !!M.oops; M.star = () => s.shots <= 3; return M;
    } });

  /* ---------------- bx43  Switcheroo ----------------
     Every tap changes her place with that of the nearest robot. He goes on from where she was, with her speed, and she stands where he stood. They sit in cages nobody gets into, and nothing hurts them but the two pits. So the tap has to come when he is the nearest one, and when she is where he would fall into a pit. */
  const PITS = [[13.1, 15.9], [19.7, 22.3]];
  L.push({ id: 'bx43', c: 8, by: ['pom'], name: 'Switcheroo', q: 'swap13 swap13 swap13 swap13 swap13',
    tip: 'Tap and she trades places with the nearest one',
    rule: ['Put your keys in the bowl', 'Tap and she and the nearest robot swap places. He gets her speed along with it. Nothing hurts them except the pits, so make sure that’s where he’s headed.'],
    hints: ['Nobody can get into those cages. But he can get out, if she’s willing to take his place.', 'It’s always the nearest one, in a straight line. There’s a line between them while she flies.', 'He goes on flying the way she was going. Over the pit on the way down is good. Over the pit and still going fast is not.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [5500, 9500], lines: [],
    build(b) {
      const { floor: slab, wall, fix, man, edge } = b.k13; slab('deck43', 7.4, 13.1, 1.6, 1.6); slab('deck43', 15.9, 19.7, 1.6, 1.6); slab('deck43', 22.3, 26, 1.6, 1.6); PITS.forEach(([a, c]) => fix('pit43', (a + c) / 2, .5, c - a, 1, { sensor: true, tag: 'pit' }));
      const cage = (x, y, id, k) => { slab('cage43', x - .95, x + .95, y, .2); slab('cage43', x - .95, x + .95, y + 1.7, .2); wall('cage43', x - .95, y - .2, y + 1.7, .14); wall('cage43', x + .95, y - .2, y + 1.7, .14); man(k, x, y, { id, safe: 1, tag: 'who', dress: 'swing43' }); }; cage(12, 4.6, 'a', 'mini'); cage(17.8, 1.8, 'b', 'mini'); cage(18.4, 6.8, 'c', 'mini'); cage(24.2, 3.6, 'd', 'mini'); edge(25.4, 9.4);
    },
    mod13(s, H) {
      const M = { near: null, swaps: 0 }; M.next = b => { const p = H.pos(b); let best = null, d = 1e9; for (const o of s.bots) { if (o.out || o.dead) continue; const q = H.pos(o), k = hypot(p.x - q.x, p.y - q.y); if (k < d) { d = k; best = o; } } return best; };
      M.power = (b, ev, p, v) => { const o = M.next(b); if (!o) return false; const q = H.pos(o), qx = q.x, qy = q.y; M.swaps++; H.put(o, p.x, p.y, 0); H.go(o, v.x, v.y, -2); H.put(b, qx, qy + .08, 0); H.go(b, 0, 0, 0); b.touchT = max(b.touchT, s.t); o.loose13 = s.t; H.fx(p.x, p.y, { snd: ['swap13'], ring: 1, col: '#ff8ad0', say: 'Swap!', size: .6, buzz: 24 }); H.fx(qx, qy, { ring: 1, col: '#a8dc5a' }); return false; };
      M.touch = (a, b) => { if (a.spec.tag !== 'pit' || b.type !== 'bot' || b.out) return; H.fx(b.x, 1.4, { snd: ['splat13'], say: ['Oh no, the pit', 'Not my turn', 'I came with him', 'Wrong bowl'][s.all13.indexOf(b)], goo: 12, puff: 8, col: '#c8f57c', buzz: 30 }); H.out(b, 'fall'); };
      M.busy = () => s.bots.some(o => o.loose13 && !o.out && s.t - o.loose13 < 6 && H.speed(o) > .4); M.star = () => s.shots <= 4; return M;
    } });

  /* ---------------- bx44  Modern Fart ----------------
     Four paintings. In each of them things fall the way the painter felt that day: in the first one round and round, in the second one up, in the third one back to the left, in the last one three times as hard. The dots at the launcher know. */
  const ART4 = [{ x0: 8, x1: 12.2, y0: 1, y1: 6.4 }, { x0: 13, x1: 16.6, y0: .8, y1: 5.6 }, { x0: 17.4, x1: 21, y0: 3.4, y1: 9 }, { x0: 21.8, x1: 25.4, y0: .8, y1: 5.2 }];
  const FIELD4 = (x, y) => { for (let i = 0; i < 4; i++) { const A = ART4[i]; if (x < A.x0 || x > A.x1 || y < A.y0 || y > A.y1) continue; if (i === 0) { const cx = (A.x0 + A.x1) / 2, cy = (A.y0 + A.y1) / 2, dx = x - cx, dy = y - cy, d = max(.6, hypot(dx, dy)); return [-dy / d * 26 - dx * 4, dx / d * 26 - dy * 4]; } if (i === 1) return [0, 22]; if (i === 2) return [-26, -6]; return [0, -39]; } return [0, -13]; };
  L.push({ id: 'bx44', c: 8, by: ['star'], name: 'Modern Fart', q: 'fluff fluff fluff fluff fluff', planets: [], field13: FIELD4,
    tip: 'Every painting has its own idea of down',
    rule: ['Please touch the art', 'Four paintings, and in each of them things fall in a different direction. The bunny doesn’t care about art, but she’s got to go through it. Follow the dots.'],
    hints: ['The dots at the launcher bend with the paintings. Trust them.', 'In the second one everything falls up, so he’s sitting on the ceiling. In the third one it goes back the way you came.', 'You can also go over a painting. Between the frames down is still down.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [9000, 13000], lines: [],
    build(b) {
      const { floor: slab, wall, man, edge } = b.k13; ART4.forEach((A, i) => { slab('frame44', A.x0 - .2, A.x1 + .2, A.y0, .2, { hue: i, rest: .1 }); }); const [A, B, C, E] = ART4; wall('stroke44', 10.1, 3.1, 4.3, 1.2, { hue: 0 }); man('mini', 10.1, 4.3, { id: 'a', nailed: 1, dress: 'beret44' }); slab('stroke44', B.x0, B.x1, B.y1 + .2, .3, { hue: 1 }); man('sweeper', 15.2, 0, { id: 'b', a: PI, dress: 'beret44' }); b.k13.men().y = B.y1 - .1 - .25 - .02;
      wall('stroke44', C.x0 + .1, C.y0, C.y1 - 1.6, .3, { hue: 2 }); man('mini', 0, 0, { id: 'c', a: -PI / 2, dress: 'beret44' }); { const m = b.k13.men(); m.x = C.x0 + .25 + .28 + .02; m.y = 5; } slab('stroke44', 23, 25.4, 3.2, .3, { hue: 3 }); man('max', 24, .8, { id: 'd', hpk: .45, dress: 'beret44' }); edge(25.8, 9.4);
    },
    mod13(s, H) { const M = { ART: ART4 }; M.star = () => s.shots <= 4; return M; } });

  /* ---------------- bx45  Hex Toys ----------------
     Three dolls hang over three little things: a candle, a toilet and a fan. What happens to the doll happens to its robot, only bigger. Hit a doll from the left and it swings one over to the right and drops; from the right, one over to the left; from above or below, straight down. But every doll hangs over the one thing its robot does not mind: he wears an asbestos suit, or water wings, or he is simply too fat to fly. */
  const HEX = [9.8, 13.2, 16.6], WHAT = ['fire', 'water', 'wind'];
  L.push({ id: 'bx45', c: 8, by: ['egg', 'doll'], name: 'Hex Toys', q: 'fluff fluff fluff fluff',
    tip: 'Whatever happens to the doll happens to him',
    rule: ['Batteries not included', 'Every doll’s got a robot. Hit a doll and it drops onto one of the little things below, and the robot gets the same, only bigger. Each of them can take one of the three, and guess which one he’s hanging over.'],
    hints: ['Look at what they’re wearing. That’s what doesn’t work on them.', 'From the left it swings to the right. From the right it swings to the left. From above it drops straight down.', 'The first one goes in the toilet, the second one in the fan. The third one has to go back to the left, so hit him from behind.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [6500, 10500], lines: [],
    build(b) { const { fix, floor: slab, wall, man, edge } = b.k13; HEX.forEach((x, i) => { fix('doll45', x, 5.4, .95, 1.1, { tag: 'doll', n: i }); fix('toy45', x, 1.05, 1.5, .9, { sensor: true, kind: i, look: 'toy45' }); }); slab('altar45', 8.6, 17.8, .6, .6, { sensor: true }); [['mini', 20, 0], ['mini', 22.2, 1.5], ['max', 24.6, 0]].forEach(([k, x, y], i) => { if (y) slab('altar45', x - .8, x + .8, y, .3); man(k, x, y, { id: 'r' + i, nailed: 1, safe: 1, dress: 'suit45' }); }); wall('post45', 19.2, 4.4, 8.6, .5, { rest: .95 }); edge(26, 9.4); },
    mod13(s, H) {
      const M = { D: HEX.map((x, i) => ({ at: i, st: 'hang', t: 0 })), HEX }, C = H.tags('doll'); for (const o of C) o.body.setType('kinematic');
      M.touch = (a, b) => {
        if (a.spec.tag !== 'doll' || b.type !== 'bunny' || b.sling) return; const i = a.spec.n, d = M.D[i], o = H.man('r' + i); if (d.st !== 'hang' || o.out) return; const p = H.pos(b), dx = p.x - a.x, side = abs(dx) < .4 ? 0 : dx < 0 ? 1 : -1, to = i + side; d.st = 'go'; d.t = s.t; H.fx(a.x, a.y, { snd: ['voodoo13'], ring: 1, col: '#c8f57c', buzz: 14 });
        const x = to < 0 ? HEX[0] - 2 : to > 2 ? HEX[2] + 1.5 : HEX[to]; H.glide(a, (a.x + x) / 2, 5.9, .22, { a: -side * .5, ease: 0, then: () => H.glide(a, x, 1.6, .4, { a: -side * 1.2, then: () => land(i, to) }) });
      };
      const back = i => { const a = C[i]; H.glide(a, HEX[i], 5.4, .7, { a: 0, wait: .9, then: () => { M.D[i].st = 'hang'; } }); };
      const land = (i, to) => {
        const o = H.man('r' + i), d = M.D[i]; if (to < 0 || to > 2) { H.fx(H.pos(C[i]).x, 2, { snd: ['nope13'], say: 'Nothing there', size: .6, col: '#ffffff' }); back(i); return; } d.hex = [to, s.t]; H.fx(HEX[to], 2, { snd: ['hex13', to], puff: 6 });
        if (to === i) { H.fx(o.x, o.y + 1.3, { say: ['That’s cozy', 'Whee', 'Refreshing'][i], size: .7, col: '#ffffff', face: [o.id, 'smug', 1.6] }); H.later(1.4, () => back(i)); return; }
        H.later(.35, () => { H.fx(o.x, o.y + 1.3, { snd: ['hex13', to, 1], say: ['Hot! Hot! Hot!', 'Flushed', 'Blown away'][to], size: 1, col: '#c8f57c', shake: .2, puff: 16, buzz: 50 }); H.out(o); H.go(o, to === 2 ? 9 : 0, to === 1 ? -2 : to === 2 ? 11 : 6, 8); });
      };
      M.busy = () => M.D.some(d => d.st === 'go' && !H.man('r' + M.D.indexOf(d)).out && s.t - d.t < 2); M.star = () => s.shots <= 3; return M;
    } });

  /* ---------------- bx46  No Vacancy ----------------
     Twelve rooms. The bell on top moves every guest one room up, the one in the middle to twice his room number, the one at the bottom lets neighbors change places (1 with 2, 3 with 4 and so on). Something is waiting in three of the rooms, once each. Whoever is sent to a room that is not there leaves without paying, and that is the end of it.
     The guests start in 1, 2 and 3; something is waiting in 8, 9 and 10. The only way in five: neighbors, twice, twice, one up, twice. */
  const HOTEL = { x: 11.2, y: .9, w: 3, h: 2, start: [1, 2, 3], traps: [8, 9, 10] }, room46 = n => [HOTEL.x + ((n - 1) % 4 + .5) * HOTEL.w, HOTEL.y + floor((n - 1) / 4) * HOTEL.h];
  L.push({ id: 'bx46', c: 8, by: ['pom', 34], name: 'No Vacancy', q: 'fluff fluff fluff fluff fluff fluff',
    tip: 'Ring a bell and everybody has to move',
    rule: ['Welcome to the hotel', 'Three bells. The top one sends every guest one room up, the middle one to twice his room number, and at the bottom one neighbors switch: 1 with 2, 3 with 4. Three rooms have something in them. Send anybody past room 12 and it’s over.'],
    hints: ['There are twelve rooms. Count before you ring.', 'Something’s waiting in 8, 9 and 10, but only once in each. So they can’t all go to the same one.', 'Bottom, middle, middle, top, middle.'],
    star: ['do13', 'Win in five moves'], pom: [4000, 8000], lines: [],
    build(b) { const { fix, man, edge } = b.k13; ['up', 'twice', 'swap'].forEach((t, i) => fix('bell46', 8.4, 6.6 - i * 2.4, 1, 1.5, { tag: t, n: i })); fix('hotel46', HOTEL.x + 6, HOTEL.y + 3, 12.4, 6.4, { sensor: true }); HOTEL.start.forEach((n, i) => { const [x, y] = room46(n); man('mini', x, y + .16, { id: 'g' + i, nailed: 1, safe: 1, dress: 'guest46' }); }); edge(24.2, 9.6); },
    mod13(s, H) {
      const M = { rest: 0, at: HOTEL.start.slice(), traps: HOTEL.traps.map(n => ({ n, used: 0 })), q: [], mv: null, moves: 0, lost: 0, HOTEL, room: room46 }, men = HOTEL.start.map((_, i) => H.man('g' + i)); for (const o of men) o.body.setType('kinematic');
      M.touch = (a, b) => { const k = a.spec.tag; if (b.type !== 'bunny' || b.sling || b.did46 || !/^(up|twice|swap)$/.test(k)) return; b.did46 = 1; a.hit = s.t; M.q.push(k); H.fx(a.x, a.y + .8, { snd: ['ding13'], ring: 1, col: '#ffe14a', buzz: 14 }); };
      M.step = t => {
        if (!M.mv && M.q.length && !M.lost && t > M.rest) { const k = M.q.shift(); M.moves++; M.mv = { k, t }; const to = M.at.map((n, i) => !n ? 0 : k === 'up' ? n + 1 : k === 'twice' ? n * 2 : n % 2 ? n + 1 : n - 1); M.mv.to = to; H.fx(17, 4.6, { say: { up: 'Everybody one up!', twice: 'Everybody times two!', swap: 'Neighbors, switch!' }[k], size: .7, col: '#ffe14a' }); to.forEach((n, i) => { if (!n) return; if (n > 12) { M.lost = t; H.glide(men[i], 24.6, room46(12)[1] + 3.2, .8); return; } const [x, y] = room46(n); H.glide(men[i], x, y + .16 + men[i].h / 2, .6); }); }
        else if (M.mv && t - M.mv.t > .85) { const to = M.mv.to; M.mv = null; if (M.lost) { H.fx(20, 8.4, { snd: ['wrong13'], say: 'Left without paying', size: 1, col: '#ff9a8a', buzz: [60, 40, 60] }); H.doom(1.2); return; } to.forEach((n, i) => { if (!n) return; M.at[i] = n; const T = M.traps.find(q => q.n === n && !q.used); if (!T) return; T.used = t; M.at[i] = 0; M.rest = t + .7; const o = men[i], j = M.traps.indexOf(T); H.later(.15, () => { H.fx(o.x, o.y + .7, { snd: ['hex13', j], say: ['The bed ate him', 'Room service!', 'Do not disturb'][j], col: '#c8f57c', shake: .2, puff: 12, buzz: 40 }); H.out(o, 'crushed'); }); }); }
      };
      M.busy = () => !!M.mv || M.q.length > 0 || !!M.lost; M.star = () => M.moves <= 5; return M;
    } });

  /* ---------------- bx47  The Pull-Out Method ----------------
     A wall of robots, sofa beds and jars of nitroglycerin, seen from the front. She flies past it, and when you tap she pulls out whatever she is in front of; everything above it comes down by one. Jars cannot be pulled. Two jars side by side at the same height, and the whole thing goes up.
     Every column from the bottom up: R robot, B sofa bed, N nitro. Five pulls is the least, one of them a bed, and there are not many orders that work (dev notes: 15 of them, against 557 ways to blow up). */
  const WALL = { x: 12.1, y: .9, w: 1.9, h: 1.65, C: ['BNRB', 'BRNB', 'BRBN', 'RBNB'] }, cell47 = (c, r) => [WALL.x + (c + .5) * WALL.w, WALL.y + (r + .5) * WALL.h];
  L.push({ id: 'bx47', c: 8, by: ['star', 36], name: 'The Pull-Out Method', q: 'yank13 yank13 yank13 yank13 yank13 yank13',
    tip: 'Tap in front of whatever you want pulled out',
    rule: ['Pull out in time', 'Robots, sofa beds and jars of nitro, all stacked up. She flies past in front. Tap, and she pulls out whatever she’s in front of, and everything above it comes down one. Two jars side by side and it all blows up.'],
    hints: ['Throw softly. The slower she goes, the easier it is to tap in the right spot.', 'Before you pull anything, look where the jar above it ends up, and whether there’s one next door at that height.', 'Start with the sofa bed at the bottom of the first stack. Then the robots: first stack, second, fourth, third.'],
    star: ['do13', 'Win in five pulls'], pom: [5500, 9500], lines: [],
    build(b) { const { fix, man, edge } = b.k13; fix('wall47', WALL.x + 2 * WALL.w, WALL.y + 2 * WALL.h, 4 * WALL.w, 4 * WALL.h, { sensor: true }); let n = 0; WALL.C.forEach((C, c) => [...C].forEach((k, r) => { if (k !== 'R') return; const [x, y] = cell47(c, r); man('mini', x, y - .25, { id: 'p' + n++, nailed: 1, safe: 1, dress: 'pajama47' }); })); edge(22.4, 9.2); },
    mod13(s, H) {
      const M = { C: [], boom: 0, out: [], pulls: 0, WALL, cell: cell47 }; let n = 0; WALL.C.forEach((C, c) => { M.C.push([...C].map((k, r) => ({ k, r, y: r, v: 0, t: -9, o: k === 'R' ? H.man('p' + n++) : null }))); }); for (const o of s.bots) o.body.setType('kinematic');
      const at = b => { const p = H.pos(b), c = floor((p.x - WALL.x) / WALL.w), r = floor((p.y - WALL.y) / WALL.h); return c >= 0 && c < 4 && r >= 0 && M.C[c][r] ? [c, r] : null; }; M.at = at;
      M.power = (b, ev, p) => { if (M.boom || b.did47) return true; const q = at(b); if (!q) { H.fx(p.x, p.y, { snd: ['nope13'], puff: 3 }); return true; } const [c, r] = q, e = M.C[c][r]; if (e.k === 'N') { H.fx(p.x, p.y, { snd: ['clink13'], say: 'Don’t touch that!', size: .6, col: '#ffffff' }); return true; } b.did47 = 1; M.pulls++; e.t = s.t; e.c = c; M.out.push(e); M.C[c].splice(r, 1); M.C[c].forEach((d, i) => { if (d.r !== i) { d.r = i; d.t = s.t; if (d.o) H.glide(d.o, cell47(c, i)[0], cell47(c, i)[1] - .25 + d.o.h / 2, .34, { wait: .3 }); } }); H.fx(p.x, p.y, { snd: ['pop13'], say: e.o ? ['Pulled out!', 'In time!', 'Phew', 'Close one'][s.all13.indexOf(e.o)] : 'One sofa bed', col: '#c8f57c', buzz: 24, puff: 8, shake: .1 }); if (e.o) H.out(e.o, 'fall'); M.chk = s.t + .66; H.go(b, H.vel(b).x * .6, 5, 6); return true; };
      M.step = t => { for (const C of M.C) for (const d of C) { const k = H.clamp((t - d.t - .3) / .34, 0, 1); d.y = d.t > 0 && k < 1 ? d.r + 1 - k * k : d.r; } if (M.chk && t > M.chk && !M.boom) { M.chk = 0; H.fx(16, 1.4, { snd: ['thud13'], shake: .14, puff: 5 }); for (let c = 0; c < 3; c++) for (const d of M.C[c]) if (d.k === 'N' && M.C[c + 1][d.r] && M.C[c + 1][d.r].k === 'N') { M.boom = t; M.bang = [c, d.r]; const [x, y] = cell47(c + .5, d.r); H.fx(x, y, { snd: ['fuse13'], say: 'Oh, shit', size: 1, col: '#ff9a8a' }); H.later(.7, () => { H.fx(x, y, { snd: ['boom13'], shake: .7, puff: 60, spark: 40, buzz: 140, col: '#ffb43c' }); }); H.doom(2.3); return; } } };
      M.pass = (a, b) => a.type === 'bunny' && b.type === 'bot'; M.hold = () => !!M.chk || !!M.boom; M.busy = () => !!M.chk || !!M.boom; M.star = () => s.shots <= 5; return M;
    } });

  /* ---------------- bx48  Ballpoint ----------------
     She is a pen. She goes through everything on the page, and wherever she flies she leaves a line. As soon as she has landed the ink is dry and as solid as wood, and a steel ball comes out of the pipe on the left. Only the ball hurts the robots. A line lasts for two balls. The tap lifts the pen, and puts it down again.
     One stands on the shelf at the far end: a whole line down to it. One sits in a cup in the middle: lift the pen just before it, and the ball falls in. One stands on the left, under the pipe: a steep line, and the ball rolls back down the first half of it. */
  const PAPER = { cat: 2, mask: 0xfffa };          // everything but bunnies (they are 5)
  L.push({ id: 'bx48', c: 8, by: ['pom', 37], name: 'Ballpoint', q: 'ink13 ink13 ink13 ink13 ink13',
    tip: 'Draw a line and let the ball roll down it',
    rule: ['Draw me like one of your French bunnies', 'She goes through everything and leaves a line behind. Then a ball rolls out of the pipe, and only the ball gets the robots. Tap to lift the pen, tap again to put it down. Every line’s good for two balls.'],
    hints: ['Don’t aim at anybody. Draw where the ball ought to roll.', 'The one in the cup wants a line that stops just before it. Tap right there.', 'The one on the left wants a steep throw. The ball rolls back down the first half of it.'],
    star: ['do13', 'Win with two bunnies to spare'], pom: [9000, 13000], lines: [],
    build(b) {
      const { fix, floor: slab, wall, man, edge } = b.k13; fix('pipe48', 6.2, 8.5, 1.8, 1.2, { sensor: true }); slab('ruler48', 5.2, 8.6, 7.2, .3, PAPER); wall('ruler48', 5.3, 7.2, 8, .2, PAPER);
      wall('stick48', 6.7, 0, 4.1, .3, PAPER); man('mini', 6.7, 4.1, { id: 'c', nailed: 1, safe: 1, tag: 'who', look: 'doodle48' }); slab('cup48', 14.7, 17.3, 1.3, .3, PAPER); wall('cup48', 14.7, 1, 3, .24, PAPER); wall('cup48', 17.3, 1, 3, .24, PAPER); man('mini', 16, 1.3, { id: 'b', nailed: 1, safe: 1, tag: 'who', look: 'doodle48' });
      slab('ruler48', 20, 25, 2.9, .3, PAPER); wall('ruler48', 24.9, 2.9, 4, .2, PAPER); man('sweeper', 22.8, 2.9, { id: 'a', nailed: 1, safe: 1, tag: 'who', look: 'doodle48' }); edge(25.8, 9.8);
    },
    mod13(s, H) {
      const M = { ink: [], ball: null, wait: 0, n: 0 };
      M.thrown = b => { b.pen = 1; M.ink.push({ P: [[]], b, dry: 0, use: 0, items: [] }); }; M.power = b => { const q = M.ink[M.ink.length - 1]; if (!q || q.b !== b || q.dry) return true; b.pen = b.pen ? 0 : 1; if (b.pen) q.P.push([]); H.fx(H.pos(b).x, H.pos(b).y, { snd: ['pen13'], ring: 1, col: '#4a6af0' }); return true; };
      const dry = q => { q.dry = s.t; for (const P of q.P) { if (P.length < 3) continue; const [cx, cy] = P[0]; q.items.push(H.make('iron', 'none', cx, cy, .1, .1, { fixed: true, chain: P.map(([x, y]) => [x - cx, y - cy]), fric: .3, rest: 0, tag: 'ink', ...PAPER })); } H.fx(12, 6, { snd: ['pen13', 1] }); };
      M.step = t => {
        const q = M.ink[M.ink.length - 1]; if (q && !q.dry) { const b = q.b, p = b.dead ? null : H.pos(b), down = !p || p.y < .55 || p.x > 27; if (!down && !b.sling && b.pen && p.x > 4.2) { const P = q.P[q.P.length - 1], e = P[P.length - 1]; if (!e || hypot(e[0] - p.x, e[1] - p.y) > .24) P.push([p.x, p.y]); } if (down) { dry(q); M.wait = t + .5; } }
        if (M.wait && t > M.wait) { M.wait = 0; M.n++; for (const k of M.ink) { if (!k.gone && ++k.use > 2) { k.gone = t; k.items.forEach(H.drop); } } M.ball = H.make('iron', 'ball48', 6.2, 8.1, .76, .76, { r: .38, dens: 5, fric: .3, rest: .05, cat: 8, tag: 'ball' }); M.ball.t0 = t; M.ball.body.setGravityScale(1.5); H.go(M.ball, 3, 0, -6); H.fx(6.6, 8.2, { snd: ['roll13'], say: M.n === 1 ? 'Balls out' : '', size: .6, col: '#ffffff' }); }
        const B = M.ball; if (B) { const p = H.pos(B); B.idle = H.speed(B) < .15 ? (B.idle || 0) + H.STEP : 0; if (B.dead || B.idle > .6 || p.x > 28 || p.x < 1 || p.y < -2 || t - B.t0 > 12) { if (!B.dead) { H.fx(p.x, p.y, { puff: 6 }); H.drop(B); } M.ball = null; } }
      };
      M.touch = (a, b, v) => { if (a.spec.tag === 'who' && b === M.ball && !a.out && v > .8) { H.fx(a.x, a.y + .7, { snd: ['squash13'], say: ['Signed', 'Sealed', 'Delivered'][s.all13.filter(o => o.out).length], col: '#8ab0ff', shake: .2, puff: 10, buzz: 40 }); H.out(a, 'crushed'); } };
      M.pass = (a, b) => a.type === 'bunny' && (b === M.ball || b.type === 'bot'); M.hold = () => !!M.wait || !!M.ball || !!M.ink.length && !M.ink[M.ink.length - 1].dry; M.busy = () => M.hold(); M.star = () => s.shots <= 3; return M;
    } });

  Levels.bonus13.add(L);
});
