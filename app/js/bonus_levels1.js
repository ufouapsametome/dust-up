/* Dust-Up, bonus levels bx1 to bx8. What each one is about stands above it; the ways through are in `lines`, and what they rest on in the comment. Rules only: the pictures are in bonus_art1.js. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const { abs, min, max, hypot, cos, sin, PI, sign, sqrt, atan2, floor, round } = Math, rad = PI / 180, L = [];

  /* ---------------- bx1  Full Tilt: a pinball table ----------------
     She is the ball. A tap works both flippers, for as long as she is on the table; when she goes down the drain the next one is up. Everything pays: bumpers throw her back harder, the spinner turns, and each robot goes at the first good hit.
     The big one at the top only counts once the three lamps over him are out, one for each of the others. */
  L.push({ id: 'bx1', c: 0, by: ['pom'], name: 'Full Tilt', q: 'tilt13 tilt13 tilt13 tilt13', g: 8.5,
    tip: 'Tap for the flippers. Keep her out of the hole',
    rule: ['It’s a pinball table now', 'She’s the ball. Tap, and both flippers go. Keep tapping: she’s yours until she goes down the hole in the middle.'],
    hints: ['A tap is a flip, and you get as many as you like. Wait until she’s nearly on the flipper.', 'Early in the flip she goes across, late in the flip she goes straight up. Let her roll toward the tip for the far corner.', 'The Champ at the top only feels it once the other four are down. Shoot straight up the middle, between the bumpers.'],
    star: ['do13', 'Win without losing a single ball'], pom: [14000, 20000], lines: [],
    build(b) {
      const { fix, floor, wall, man, edge, zone } = b.k13;
      /* the cabinet: a chute in on the left, an arch over the top, two slopes down to the flippers */
      wall('rail', 7.9, 0, 5.6, .3); wall('rail', 7.9, 8.1, 9.2, .3); wall('rail', 22.1, 0, 8.4, .3);
      const N = 16, arch = []; for (let i = 0; i <= N; i++) { const a = PI * (i / N); arch.push([15 - 15 + 7.1 * -cos(a), 1.75 * sin(a)]); } b.k13.fix('arch', 15, 8.5, 14.2, 1.75 * 2, { chain: arch, fric: .1, rest: .3 });
      fix('slope', 10.1, 3.05, 4.6, .3, { a: -27 * rad, fric: .05, rest: .1 }); fix('slope', 19.9, 3.05, 4.6, .3, { a: 27 * rad, fric: .05, rest: .1 });
      fix('flip', 12.2, 1.95, 2.1, .3, { tag: 'fl', polys: [[[-.15, -.15], [.2, -.17], [2.2, -.09], [2.28, 0], [2.2, .09], [.2, .17], [-.15, .15]]], fric: .3, rest: .1 }); fix('flip', 17.8, 1.95, 2.1, .3, { tag: 'fr', polys: [[[.15, -.15], [.15, .15], [-.2, .17], [-2.2, .09], [-2.28, 0], [-2.2, -.09], [-.2, -.17]]], fric: .3, rest: .1, flipped: 1 });
      for (const [x, y, r] of [[12.6, 6.3, .55], [17.4, 6.3, .55], [15, 4.7, .5]]) fix('bumper', x, y, r * 2, r * 2, { r, tag: 'bump', rest: .6 });
      fix('sling', 10.2, 4.95, .9, 1.4, { tag: 'bump', polys: [[[-.45, -.7], [.45, -.5], [-.45, .7]]] }); fix('sling', 19.8, 4.95, .9, 1.4, { tag: 'bump', polys: [[[.45, -.7], [.45, .7], [-.45, -.5]]], flipped: 1 });
      /* who is on it */
      floor('perch', 8.05, 9.1, 6.5, .16); man('mini', 8.6, 6.5, { id: 'a', nailed: 1 }); floor('perch', 20.9, 21.95, 6.5, .16); man('mini', 21.4, 6.5, { id: 'b', nailed: 1 });
      floor('perch', 10.95, 11.85, 7.9, .14); man('mini', 11.4, 7.9, { id: 'c', nailed: 1 }); floor('perch', 18.15, 19.05, 7.9, .14); man('mini', 18.6, 7.9, { id: 'd', nailed: 1 });
      floor('perch', 14.1, 15.9, 7.5, .18); man('max', 15, 7.5, { id: 'boss', dress: 'champ', nailed: 1 }); edge(23, 10.4);
    },
    mod13(s, H) {
      const F = [[H.tag('fl'), 1], [H.tag('fr'), -1]], LOW = -27 * rad, UP = 27 * rad; let at = LOW, goal = LOW, until = 0, lost = 0, again = 0; for (const [o, k] of F) { o.body.setType('kinematic'); H.put(o, o.x, o.y, k * LOW); }
      const ball = () => s.bunnies.find(b => b.k === 'tilt13' && !b.dead);
      return {
        lamps: () => 4 - s.all13.filter(o => o.spec.id !== 'boss' && (o.out || o.dead)).length, get up() { return goal === UP; }, balls: () => lost,
        power() { goal = UP; until = s.t + .17; H.fx(15, 1.6, { snd: ['flip13'], buzz: 12 }); return true; },
        thrown(b) { b.body.setLinearDamping(0); b.t13 = s.t; b.save13 = again; again = 0; },
        step(t) {
          if (goal === UP && t > until) goal = LOW; const w = goal === UP ? 9 : -6.5, d = goal - at, v = abs(d) < abs(w) * H.STEP ? d / H.STEP : w; for (const [o, k] of F) { o.body.setLinearVelocity(H.V(0, 0)); o.body.setAngularVelocity(k * v); } at += v * H.STEP;
          const b = ball(); if (!b) return; const p = H.pos(b), q = H.vel(b); if (!b.in13 && p.x > 8.6) b.in13 = 1; b.landed = false; if (b.touchT >= 0) b.touchT = -1; b.born = t - .5; b.restT = 0; b.body.setLinearDamping(0); b.body.setAwake(true);
          if (b.in13 && p.x < 8.5 && p.y > 5.4 && q.x < 0) H.go(b, abs(q.x) * .6, q.y);          // the gate in the chute only opens inward
          const sp = hypot(q.x, q.y); if (sp > 19) H.go(b, q.x * 19 / sp, q.y * 19 / sp);
          if (sp < .35 && p.y > 2.4) { b.still13 = (b.still13 || 0) + H.STEP; if (b.still13 > .7) { b.still13 = 0; H.go(b, p.x > 15 ? -3.4 : 3.4, 4.5); H.fx(p.x, p.y, { snd: ['bump13', 1], say: 'Nudge', size: .5, col: '#ffe14a' }); } } else b.still13 = 0;          // she never gets wedged for good
          const beside = p.y < .95 && (p.x < 8.2 || p.x > 21.8) && t - b.t13 > .8, gone = beside || p.y < .95 && abs(p.x - 15) < 4;          // down the hole, or lying on the carpet next to the machine
          if (gone && !b.save13 && t - b.t13 < 5) { s.drop(b, true); s.queue.unshift('tilt13'); H.fx(beside ? p.x : 15, 2.4, { snd: ['saved13'], say: 'Ball saved!', col: '#a8f0ff', buzz: 20 }); again = 1; return; }          // gone within five seconds: that one was on the house, once
          if (gone) { lost++; H.fx(p.x, p.y + .5, { snd: ['drain13'], say: beside ? 'You missed the whole machine' : s.queue.length || s.loaded ? 'Down the hole!' : 'Game over, man', col: '#ff9ad0', shake: .2, buzz: 40 }); s.drop(b, true); }
        },
        touch(a, b, v) { if (b.type !== 'bunny' || a.spec.tag !== 'bump') return; const p = H.pos(b), c = H.pos(a), d = hypot(p.x - c.x, p.y - c.y) || 1, q = H.vel(b); if (s.t - (a.kick || -9) < .1) return; a.kick = s.t; s.score += 100; const k = a.spec.r ? 8.6 : 7.2, dx = a.spec.r ? (p.x - c.x) / d : (a.spec.flipped ? -1 : 1) * .82, dy = a.spec.r ? (p.y - c.y) / d : .57; H.go(b, q.x * .35 + dx * k, q.y * .35 + dy * k); H.fx(p.x, p.y, { snd: ['bump13', a.id % 3], ring: 1, col: '#ffe14a', say: '100', size: .42, buzz: 10 }); },
        knock(o, by, J) { if (o.type !== 'bot') return false; if (!by || by.type !== 'bunny') return true; if (o.spec.id === 'boss' && s.live() > 1) { if (J > 1 && s.t - (o.no || -9) > .4) { o.no = s.t; s.events.push({ e: 'clang', id: o.id, x: o.x, y: o.y }); } return true; } if (J > .9) o.go13 = 1; if (o.go13) { s.breaking.push(o, 99, by); } return true; },
        ko: () => false, busy: () => !!ball(), hold: () => !!ball(), star: () => lost === 0
      };
    } });

  /* ---------------- bx2  Mate in Three: chess, on a board hung on the wall ----------------
     A tap sets her down on the square she is over, as the piece she is dressed as, and there she stays. The King is a robot and moves like a king; his two pawns only take, downward and to the side. Nobody else ever moves.
     After every piece: a pawn takes it if it can. Else the King takes it, if it stands beside him and nobody covers it. Else, if he is in check, he runs, and always to the first free square in the same order: right, up right, down right, up, down, left, up left, down left. No free square: mate.
     The King is on e2, his pawns on c2 and e6. Three pieces: rook, knight, rook (and a rook to spare). The only ways in three begin with giving the first rook away: Rf1, he takes it, Ne3+, he runs into the corner, Rf1 or Rg2 mate. */
  const CO = 7, RO = 6, SQ = 1.5, sqx = c => 9 + SQ * (c + .5), sqy = r => .3 + SQ * (r + .5), RUN = [[1, 0], [1, 1], [1, -1], [0, 1], [0, -1], [-1, 0], [-1, 1], [-1, -1]], HOPS = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  L.push({ id: 'bx2', c: 0, by: ['star'], name: 'Mate in Three', q: 'rook13 knight13 rook13 rook13', g: 8.4,
    tip: 'Tap over a square and she sits down on it',
    rule: ['A nice quiet game of chess', 'Tap to put her down on the square she’s over. She’s the piece on her head. The King runs from check: right if he can. Corner him and it’s over.'],
    hints: ['He takes anything that stands next to him with nobody covering it. That can be a very good thing.', 'He’s too comfortable where he is. Offer him the first rook and get him down to the bottom row.', 'Rook to f1 (he takes it). Knight to e3. He runs into the corner. Rook back to f1, and that’s mate.'],
    star: ['do13', 'Mate him with one piece to spare'], pom: [5500, 9000],
    lines: [['give him a rook, then a knight, then mate', 'rook13:11.75:x17.25', 'knight13:23.5:x15.75', 'rook13:11.75:x17.25']],
    build(b) { const { fix, man, edge } = b.k13; fix('board', sqx(3), sqy(2.5), CO * SQ, RO * SQ, { sensor: true }); man('mini', sqx(2), sqy(1) - .28, { id: 'p0', nailed: 1, safe: 1, look: 'pawn', sq: [2, 1] }); man('mini', sqx(4), sqy(5) - .28, { id: 'p1', nailed: 1, safe: 1, look: 'pawn', sq: [4, 5] }); man('sweeper', sqx(4), sqy(1) - .24, { id: 'k', nailed: 1, safe: 1, look: 'king', sq: [4, 1] }); edge(20.6, 9.9); },
    mod13(s, H) {
      const K = H.man('k'), pos = o => ({ c: o.spec.sq[0], r: o.spec.sq[1] }), S = { K: pos(K), P: ['p0', 'p1'].map(i => ({ ...pos(H.man(i)), o: H.man(i) })), W: [], mate: 0, moves: [], wait: 0 }, on = (c, r) => c >= 0 && r >= 0 && c < CO && r < RO;
      /* does a white piece reach this square? clear: looking straight through the King, because he cannot hide behind himself */
      const hits = (W, c, r, clear) => W.some(w => { if (w.c === c && w.r === r) return false; const dc = c - w.c, dr = r - w.r; if (w.k === 'knight13') return HOPS.some(([x, y]) => x === dc && y === dr); if (dc && dr) return false; const x = sign(dc), y = sign(dr); for (let a = w.c + x, b = w.r + y; a !== c || b !== r; a += x, b += y) if (W.some(q => q.c === a && q.r === b) || S.P.some(q => q.c === a && q.r === b) || !clear && S.K.c === a && S.K.r === b) return false; return true; });
      const walk = (o, c, r, secs, then) => { const p = o.body.getPosition(); H.glide(o, sqx(c), sqy(r) - (o === K ? 0 : 0), secs, { wait: .32, then }); };
      const bin = w => { const q = w.o; H.later(.62, () => { if (!q.dead) { H.fx(sqx(w.c), sqy(w.r), { snd: ['chop13'], say: 'Yoink', puff: 8, col: '#f4e8d1', shake: .14, buzz: 30 }); H.drop(q); } }); };
      const reply = w => {
        const pw = S.P.find(p => p.r - 1 === w.r && abs(p.c - w.c) === 1); if (pw) { S.W.pop(); bin(w); pw.c = w.c; pw.r = w.r; walk(pw.o, w.c, w.r, .3); return; }
        if (max(abs(S.K.c - w.c), abs(S.K.r - w.r)) === 1 && !hits(S.W, w.c, w.r, 1)) { S.W.pop(); bin(w); S.K = { c: w.c, r: w.r }; walk(K, w.c, w.r, .3); return; }
        if (!hits(S.W, S.K.c, S.K.r)) return;
        H.later(.25, () => H.fx(sqx(S.K.c), sqy(S.K.r) + .8, { snd: ['check13'], say: 'Check', col: '#ffe14a', face: [K.id, 'eek', 1.4] }));
        for (const [x, y] of RUN) { const c = S.K.c + x, r = S.K.r + y; if (!on(c, r) || S.P.some(q => q.c === c && q.r === r)) continue; const took = S.W.find(q => q.c === c && q.r === r), rest = S.W.filter(q => q !== took); if (hits(rest, c, r, 1)) continue; if (took) { S.W = rest; bin(took); } S.K = { c, r }; H.later(.5, () => {}); walk(K, c, r, .4); return; }
        S.mate = s.t; H.later(.7, () => { H.fx(sqx(S.K.c), sqy(S.K.r) + 1, { snd: ['mate13'], say: 'CHECKMATE, BITCH', size: 1.1, col: '#ffe14a', shake: .3, buzz: [40, 30, 80] }); H.out(K); }); H.later(1.3, () => S.P.forEach(p => H.out(p.o)));
      };
      return {
        S, over: () => { const b = s.bunnies.find(q => !q.dead && !q.sling && q.power === 'place13'); if (!b) return null; const p = H.pos(b), c = floor((p.x - 9) / SQ), r = floor((p.y - .3) / SQ); return on(c, r) ? { c, r, k: b.k, free: !(S.K.c === c && S.K.r === r || S.P.some(q => q.c === c && q.r === r) || S.W.some(q => q.c === c && q.r === r)) } : null; },
        pass: (a, b) => a.type === 'bunny' && b.type !== 'ground',
        power(b, ev, p) { const c = floor((p.x - 9) / SQ), r = floor((p.y - .3) / SQ); if (S.mate || !on(c, r) || S.K.c === c && S.K.r === r || S.P.some(q => q.c === c && q.r === r) || S.W.some(q => q.c === c && q.r === r)) { H.fx(p.x, p.y, { snd: ['nope13'] }); return true; } const w = { k: b.k, c, r }; w.o = H.make('iron', 'piece', sqx(c), sqy(r), .9, 1.2, { fixed: true, sensor: true, who: b.k }); S.W.push(w); S.moves.push([b.k, c, r]); H.fx(sqx(c), sqy(r) - .5, { snd: ['clack13'], puff: 5, buzz: 16 }); s.drop(b, true); reply(w); return false; },
        hold: () => s.later13.length > 0 || s.glides13.length > 0, star: () => S.mate && S.moves.length <= 3
      };
    } });

  /* ---------------- bx3  Bubble Wrap: one of the very easy ones ----------------
     Seventy bubbles. Whatever she flies over pops, and it spreads. One bubble in the middle of it all never goes by itself: it wants to be popped by hand. When the last one is gone the sheet lets go of the three robots packed in it. */
  L.push({ id: 'bx3', c: 0, by: ['egg', 'wrap'], name: 'Bubble Wrap', q: 'clod clod fluff fluff fluff',
    tip: 'You know what to do',
    rule: ['Handle with care', 'No rules. No tricks. Just bubble wrap. Take all the time you need.'],
    hints: ['Pop it.', 'Pop the rest of it.', 'There’s always one left. Pop that one too.'],
    star: ['shots', 2], pom: [18000, 22000],
    lines: [['through the middle, and then the last one', 'clod:24', 'clod:27']],
    build(b) { const { fix, man, floor, edge } = b.k13; fix('sheet', 15, 4.4, 9.4, 7.2, { sensor: true }); floor('crate', 10.4, 19.6, .55, .55); man('sweeper', 12.4, 2.2, { id: 'a', nailed: 1, safe: 1, dress: 'wrapped' }); man('mini', 15, 5.6, { id: 'b', nailed: 1, safe: 1, dress: 'wrapped' }); man('sweeper', 17.7, 3.4, { id: 'c', nailed: 1, safe: 1, dress: 'wrapped' }); edge(21, 9.2); },
    mod13(s, H) {
      const B = [], X0 = 10.75, Y0 = 1.25; for (let r = 0; r < 8; r++) for (let c = 0; c < (r % 2 ? 9 : 10); c++) B.push({ x: X0 + c * .945 + (r % 2 ? .47 : 0), y: Y0 + r * .9, c, r, t: 0, last: r === 4 && c === 5 }); let n = 0, wait = [], done = 0;
      const pop = (q, by) => { if (q.t) return; q.t = s.t; n++; s.score += 50; H.fx(q.x, q.y, { snd: ['pop13', n], buzz: 6, spark: 3, col: '#dff6ff' }); if (q.last) H.fx(q.x, q.y + .8, { say: 'Aaaaah', col: '#dff6ff' }); for (const o of B) if (!o.t && !o.last && hypot(o.x - q.x, o.y - q.y) < 1.15 && (o.c * 7 + o.r * 5 + q.c * 3 + q.r) % 9 !== 0) wait.push([s.t + .05 + (o.c * 3 + o.r) % 4 * .018, o]); };
      return {
        B, left: () => B.length - n, pass: (a, b) => a.type === 'bunny' && b.type === 'bot',
        step(t) { for (const b of s.bunnies) if (!b.sling && !b.dead) { const p = H.pos(b); for (const q of B) if (!q.t && hypot(q.x - p.x, q.y - p.y) < b.r + .5) pop(q, b); } if (wait.length) { const now = wait.filter(w => w[0] <= t); if (now.length) { wait = wait.filter(w => w[0] > t); for (const w of now) pop(w[1]); } }
          if (!done && n >= B.length) { done = t; H.fx(15, 8, { snd: ['unwrap13'], say: 'So good', size: 1.1, col: '#ffffff', shake: .2, buzz: [30, 20, 60] }); s.all13.forEach((o, i) => H.later(.35 + i * .3, () => H.out(o, 'fall'))); } },
        busy: () => wait.length > 0
      };
    } });

  /* ---------------- bx4  Eating Out: a dinner in the dark ----------------
     An ordinary fort, for once, only nobody can see it. Whoever touches something leaves a splash of glowing sauce on it, and that is all the light there is, besides a blink now and then and one glint of a rope.
     The couple sit under a chandelier: cut its rope. The waiter is up on the balcony behind his stack of plates. The cook stands in the hatch at the far end, under a shelf of pans that rests on one weak bottle. */
  L.push({ id: 'bx4', c: 0, by: ['pom', 0], name: 'Eating Out', q: 'fluff fluff clod fluff fluff',
    tip: 'Whatever you touch, you’ll see',
    rule: ['Dinner in the dark', 'The lights are off and they’re staying off. Whatever she touches gets sauce on it, and the sauce glows. Feel your way around.'],
    hints: ['Four of them are in there: two at a table, one upstairs, one in the kitchen. Watch for the blinking.', 'Something heavy hangs over the table by a rope, a bit above the middle. Go for the glint.', 'The rope’s at the height of the balcony, right over the table. The cook’s shelf rests on a bottle: roll in low under the table’s far side.'],
    star: ['shots', 3], pom: [13500, 17500], lines: [['the rope, then the kitchen, then upstairs', 'fluff:38:.5', 'fluff:17:l.1', 'clod:53:l.1', 'fluff:68']],
    build(b) {
      const { fix, floor, wall, item, man, edge } = b.k13;
      wall('screen13', 10.35, 0, 2.7, .24); floor('table', 11.1, 14.9, 1.5, .26); wall('leg', 11.6, 0, 1.24, .22); wall('leg', 14.4, 0, 1.24, .22); man('sweeper', 11.9, 1.5, { id: 'he', dress: 'bowtie' }); man('mini', 14.2, 1.5, { id: 'she', dress: 'veil' }); b.put('candle', 13.1, 1.5, { h: .6, w: .2 });
      item('tin', 'chandelier', 13, 5.1, 3.3, .9, { heavy: 5, polys: [[[-1.65, -.1], [-1.2, -.45], [1.2, -.45], [1.65, -.1], [.3, .45], [-.3, .45]]] }); b.k13.rope(13, 8.9);
      floor('balcony', 16.1, 19.4, 4.4, .3); wall('leg', 19.2, 0, 4.1, .3); man('max', 18.5, 4.4, { id: 'waiter', hpk: .42, dress: 'apron' }); let y = 4.4; for (let k = 0; k < 4; k++) y = item('china', 'plates', 16.9, y, .9, .32);
      wall('hatch', 21.1, 1.7, 4.2, .3); floor('counter', 21, 24.4, .5, .5); item('glass', 'bottle', 21.7, .5, .32, 1.1, { weak: true }); wall('leg', 24.2, .5, 1.6, .24); let z = item('wood', 'shelf', 22.95, 1.6, 2.8, .2); z = item('tin', 'pan', 22.6, z, 1.1, .5, { heavy: 3.4 }); item('tin', 'pan', 23.5, 1.8, .9, .7, { heavy: 3.4 }); man('mini', 23, .5, { id: 'cook', dress: 'toque' }); edge(25.4, 9.6);
    },
    mod13(s, H) {
      const SPLAT = [], mark = (x, y, o) => { if (SPLAT.length > 90) SPLAT.shift(); SPLAT.push({ x, y, o, t: s.t, u: o && o.body && !o.fixed ? o.body.getLocalPoint(H.V(x, y)) : null, z: .8 + (SPLAT.length * 7 % 5) * .12 }); };
      s.world.on('begin-contact', c => { const a = c.getFixtureA().getBody().getUserData(), b = c.getFixtureB().getBody().getUserData(), q = a.type === 'bunny' ? a : b.type === 'bunny' ? b : null, o = q === a ? b : a; if (!q || q.sling) return; const m = c.getWorldManifold(null); if (!m) return; const p = m.points[0]; (M.new = M.new || []).push([p.x, p.y, o]); });
      const M = { SPLAT, step() { if (M.new) { for (const [x, y, o] of M.new) mark(x, y, o); M.new = null; } } }; return M;
    } });

  /* ---------------- bx5  Don't Pick at It: five pimples and a chin ----------------
     A pimple goes from sore (1) to red (2) to ripe (3). Hit one that is not ripe and it gets one worse. Hit a ripe one and it goes off, straight out of the skin, taking whoever sits on it along; and its neighbors catch it: one worse each.
     Catch it when it is ripe already and it goes in instead of out: a lump, for good, with somebody sitting safely on it. So the order matters. From left to right they start at 3, 3, 1, 2, 3.
     The catch is the first two: both ripe, side by side, and each would ruin the other. It takes most of a second to spread, so one bunny has to get both of them in one go, with a hop in between. Then from the nose back: 5, 4, 3. */
  const FACE = [[7.2, 0], [7.6, 1.1], [8.6, 1.9], [10.2, 2.35], [12, 2.2], [13.4, 1.8], [14.6, 1.7], [15.6, 2.2], [16.3, 3.2], [17.3, 4], [18.7, 4.3], [20.2, 4.1], [21.4, 3.3], [22.1, 2.1], [22.9, 1.1], [24, .6], [25.4, .5], [25.6, 0]], ZITS = [[9.6, 2.24, 97, 3], [12.3, 2.1, 82, 3], [14.95, 1.86, 114, 1], [18.2, 4.24, 96, 2], [20.95, 3.63, 52, 3]];
  L.push({ id: 'bx5', c: 0, by: ['star', 3], name: 'Don’t Pick at It', q: 'fluff fluff fluff fluff fluff',
    tip: 'Only the ones with a white tip are ready',
    rule: ['Oh God, his chin', 'Hit a sore one and it gets riper. Hit a ripe one and it blows, and the ones next to it get worse. Overdo a ripe one and it goes in for good.'],
    hints: ['White tip: pop it. Anything else: every poke makes it one riper.', 'When one blows, its neighbors get worse by one. A neighbor that’s ripe already goes in, and that robot’s staying.', 'The first two are both ripe, so get them with one bunny: land on the first and hop to the second, quick. Then work back from the right.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [8000, 12000], lines: [['roll over the first two, then back from the right', 'fluff:18', 'fluff:64', 'fluff:28:l0', 'fluff:16']],
    build(b) { const { fix, man, edge } = b.k13; b.land('skin13', FACE); ZITS.forEach(([x, y, a, n], i) => { fix('zit', x + cos(a * rad) * .1, y + sin(a * rad) * .1, .9, .9, { r: .4, tag: 'zit', n: i, a: (a - 90) * rad }); man(i === 3 ? 'sweeper' : 'mini', x + cos(a * rad) * .72, y + sin(a * rad) * .72 - (i === 3 ? .24 : .28), { id: 'm' + i, a: (a - 90) * rad, nailed: 1, safe: 1 }); }); edge(26, 9.4); },
    mod13(s, H) {
      const Z = ZITS.map(([x, y, a, n], i) => ({ x, y, a: a * rad, n, i, t: -9, o: s.all13.find(q => q.spec.id === 'm' + i) })), M = { Z, pus: [], prog: () => Z.reduce((v, z) => v + (z.n === 9 ? -260 : z.n * 4), 0) }; let hits = 0;
      const worse = (z, slow) => { if (z.n > 3 || z.n === 0) return; z.n++; z.t = s.t; if (z.n > 3) { z.n = 9; H.fx(z.x, z.y + 1.4, { snd: ['ingrown13'], say: 'It went IN', col: '#c8d86a', buzz: 40, face: [z.o.id, 'smug', 3] }); } else H.fx(z.x, z.y + 1.2, { snd: ['throb13', z.n], ring: 1, col: '#ff8a8a' }); };
      const blow = z => { z.n = 0; z.t = s.t; hits++; const c = cos(z.a), n = sin(z.a); H.fx(z.x + c * .5, z.y + n * .5, { snd: ['splurt13'], say: hits % 2 ? 'SPLOOSH' : 'Oh, that’s good', size: .95, col: '#f2f0a0', shake: .25, buzz: [40, 20, 60] }); for (let k = 0; k < 14; k++) M.pus.push({ x: z.x, y: z.y, vx: c * (7 + k * .55) + sin(k * 2.4) * 1.6, vy: n * (7 + k * .55) + cos(k * 1.7) * 1.2, r: .1 + k % 4 * .05, t: s.t }); const o = z.o; if (!o.out) { o.body.setType('dynamic'); H.go(o, c * 11, n * 11 + 2, 6); H.later(.5, () => H.out(o, 'fall')); } H.later(.8, () => { for (const q of [Z[z.i - 1], Z[z.i + 1]]) if (q) worse(q); }); };
      M.touch = (a, b, v) => { if (a.spec.tag !== 'zit' || b.type !== 'bunny' || v < 1.2) return; const z = Z[a.spec.n]; b.poked = b.poked || {}; if (b.poked[z.i]) return; b.poked[z.i] = 1; if (z.n === 3 && !z.go) blow(z); else if (z.n === 9) H.fx(z.x, z.y + 1, { snd: ['throb13', 1], say: 'Ow', col: '#ff8a8a' }); else if (z.n) worse(z); };
      M.step = () => { for (const q of M.pus) { q.vy -= 13 * H.STEP; q.x += q.vx * H.STEP; q.y += q.vy * H.STEP; } M.pus = M.pus.filter(q => q.y > -.2 && s.t - q.t < 3); };
      M.pass = (a, b) => a.type === 'bot' && !a.out && b.type === 'bunny'; M.star = () => s.shots <= 4; M.busy = () => M.pus.length > 0; return M;
    } });

  /* ---------------- bx6  Corner Pocket: pool, seen from above ----------------
     No falling: the table is flat and you look down on it. A bunny is the cue ball and rolls until the cloth stops her. Every robot is a ball; what goes over the edge of a pocket is gone. The 8 has to be the last. Sink it early and you lose; sink yourself and the next bunny is forfeit. */
  const POCK = [[8.75, .62], [16, .34], [23.25, .62], [8.75, 9.08], [16, 9.36], [23.25, 9.08]], TAB = [8.2, 23.8, .1, 9.6];
  L.push({ id: 'bx6', c: 1, by: ['pom'], name: 'Corner Pocket', q: 'plain13 plain13 plain13 plain13 plain13 plain13 plain13', g: 1e-5,
    tip: 'You’re looking down on it. The 8 goes last',
    rule: ['Rack ’em up', 'That’s a table, from above, and nothing falls. She’s the cue ball. Put every robot in a pocket, and the 8 last. Don’t go down with them.'],
    hints: ['Aim at the side of the ball that’s away from the pocket. Thick hits go straight, thin hits go sideways.', 'The cushions are honest: what comes in at one angle goes out at the same one.', 'Clear the two by the corners first, they’re in the way of nobody. Leave the 8 where it is until the end.'],
    star: ['do13', 'Win without going down a pocket yourself'], pom: [16000, 20000], lines: [['one at a time, the 8 last', 'plain13:5.5', 'plain13:-3.5', 'plain13:12.5', 'plain13:-10', 'plain13:11.5']],
    build(b) {
      const { fix, man, edge } = b.k13, C = { rest: .82, fric: .12 }; const rail = (x0, y0, x1, y1) => fix('rail6', (x0 + x1) / 2, (y0 + y1) / 2, max(.5, x1 - x0), max(.5, y1 - y0), C);
      rail(9.45, -.35, 15.35, .15); rail(16.65, -.35, 22.55, .15); rail(9.45, 9.55, 15.35, 10.05); rail(16.65, 9.55, 22.55, 10.05); rail(23.75, 1.3, 24.25, 8.4); rail(7.75, 4.35, 8.25, 8.4); rail(7.75, .95, 8.25, 1.15);
      [[15.2, 1.35, 1], [18.4, 4.7, 2], [22.2, 1.6, 3], [22.05, 8, 5], [15, 8.2, 8]].forEach(([x, y, n]) => man('ball13', x, y - .43, { id: 'b' + n, n, safe: 1, look: 'pool' })); edge(24.6, 10.3);
    },
    mod13(s, H) {
      let scr = 0, sunk = []; for (const o of s.bots) { o.body.setLinearDamping(.62); o.body.setAngularDamping(1.2); } const into = p => POCK.find(([x, y]) => hypot(p.x - x, p.y - y) < .74);
      return {
        sunk, thrown(b) { b.body.setLinearDamping(.42); },
        step() {
          for (const b of s.bunnies) { if (b.sling || b.dead) continue; const p = H.pos(b), v = H.speed(b); b.body.setLinearDamping(v < 1 ? 1.6 : .42); if (b.touchT < 0 && p.x > 8.4) { b.touchT = s.t; } const k = into(p); if (k) { scr++; H.fx(k[0], k[1], { snd: ['pocket13'], say: 'Scratch!', col: '#ff9a8a', buzz: 40 }); s.drop(b, true); if (s.queue.length) { s.queue.pop(); H.fx(4, 4.4, { say: 'That’s one bunny off', size: .6, col: '#ff9a8a' }); } } }
          for (const o of s.bots) { if (o.out) continue; const p = H.pos(o), k = into(p); if (k) { sunk.push(o.spec.n); H.put(o, k[0], k[1]); H.go(o, 0, 0, 0); if (o.spec.n === 8 && s.live() > 1) { H.fx(k[0], k[1] + 1, { snd: ['wrong13'], say: 'That was the 8, dipshit', size: 1, col: '#ff9a8a', buzz: [60, 40, 60] }); H.out(o); H.doom(.6); } else { H.fx(k[0], k[1] + .9, { snd: ['pocket13'], say: o.spec.n === 8 ? 'Eight ball, corner pocket' : ['Down she goes', 'Right in the hole', 'Smooth'][sunk.length % 3], col: '#ffe14a', buzz: 24 }); H.out(o); } } }
        },
        busy: () => s.bots.some(o => H.speed(o) > .05) || s.bunnies.some(b => H.speed(b) > .05), star: () => scr === 0
      };
    } });

  /* ---------------- bx7  Going Down Forever: stairs that only go down ----------------
     Four flights in a ring, and every one of them leads down. So a ball that starts rolling never stops, and never stops getting faster. The lever opens the gate at the corner for half a second; whatever comes past then goes straight on, out over the edge, with all the speed it has.
     The speed grows by the same amount every second, so every lap is shorter than the last. Slow balls land on the near roof, faster ones farther off. A ball that has gone round too long burns up, and the next one starts from scratch. */
  const RING = { x: 9.9, y: 5.6, w: 3.6, h: 2.6, L: 5, a: 1.6 };
  L.push({ id: 'bx7', c: 1, by: ['star'], name: 'Going Down Forever', q: 'fluff fluff fluff fluff fluff',
    tip: 'Every lap is faster. The lever opens the corner',
    rule: ['These stairs only go down', 'The ball goes round and round and faster and faster. Hit the lever and the gate at the corner opens for a moment: the ball flies out with whatever speed it’s got.'],
    hints: ['The dial shows how fast she’s going. The three roofs want three different speeds.', 'The colors on the dial match the colors on the roofs. Hit the lever just before the ball comes around to the corner.', 'Your bunny needs half a second to reach the lever. Throw when the needle’s just about to go into the color.'],
    star: ['do13', 'Never let a ball burn up'], pom: [9000, 12500], lines: [['start the clock, then blue, yellow, red', 'fluff:0:-:1:0', 'fluff:0:-:1:2.4', 'fluff:8:-:1:4.6', 'fluff:8:-:1:7']],
    build(b) { const { fix, floor, wall, man, edge, zone } = b.k13; fix('ring', RING.x, RING.y, RING.w + 1.6, RING.h + 2.4, { sensor: true }); fix('lever', 8.1, 3.05, .5, 1.1, { tag: 'lever' }); fix('post7', 8.1, 1.25, .36, 2.5, { sensor: true });
      floor('roof', 14.8, 17, 2.3, .35, { hue: 0 }); man('sweeper', 15.9, 2.3, { id: 'a', hpk: 2 }); floor('roof', 18.3, 20.5, 3.6, .35, { hue: 1 }); man('sweeper', 19.4, 3.6, { id: 'b', hpk: 2 }); floor('roof', 22.2, 24.6, 2.6, .35, { hue: 2 }); man('max', 23.4, 2.6, { id: 'c', hpk: .8 }); wall('wall7', 17.7, 0, 4.9, .3); edge(25.6, 10); },
    mod13(s, H) {
      const M = { u: 0, w: 0, open: 0, lap: 0, burnt: 0, out: [], top: 16, zones: [[3.4, 5], [8.5, 10.8], [12.7, 14.8]] }; let gate = -9;
      M.touch = (a, b) => { if (a.spec.tag !== 'lever' || b.type !== 'bunny' || b.pulled) return; b.pulled = 1; gate = s.t; M.pull = s.t; H.fx(8.1, 4.1, { snd: ['lever13'], buzz: 20, ring: 1, col: '#ffe14a' }); };
      M.step = (t, T) => { M.open = t - gate < .6 ? 1 : 0; if (!T) return; const u0 = M.u; M.w += RING.a * H.STEP; M.u += M.w * H.STEP; if (floor(M.u / RING.L) > floor(u0 / RING.L)) { M.lap++; if (M.open) { const v = M.w, q = H.make('iron', 'ball7', RING.x + RING.w / 2 + .7, RING.y + RING.h / 2 + .35, 1, 1, { r: .5, dens: 3.2, rest: .1, tag: 'shot' }); H.go(q, v, 1.2, -v * 2); M.out.push([v, t]); H.fx(RING.x + RING.w / 2 + 1, RING.y + 2, { snd: ['whoosh13'], say: v.toFixed(0) + ' mph', col: ['#7ad0ff', '#ffe14a', '#ff8a5a'][v < 6.5 ? 0 : v < 11.6 ? 1 : 2], shake: .16, buzz: 30 }); M.u = 0; M.w = 0; M.lap = 0; gate = -9; } else H.fx(RING.x + 2, RING.y + 1.6, { snd: ['tick13', M.lap] }); }
        if (M.w > M.top) { M.burnt++; H.fx(RING.x, RING.y, { snd: ['burn13'], say: 'Burned up', puff: 14, col: '#ff9a3c', shake: .2 }); M.u = 0; M.w = 0; M.lap = 0; } };
      M.star = () => !M.burnt; M.busy = () => s.t - gate < 1.6; return M;
    } });

  /* ---------------- bx8  The Impossible Level: the easiest one in the game ----------------
     Forty cannons, a moat, a dragon, a boss with ten thousand hit points, and one bunny. Whatever she touches (and if she touches nothing at all, that too), a small note comes loose that turns out to have been holding it all up. */
  L.push({ id: 'bx8', c: 1, by: ['egg', 'brick'], name: 'The Impossible Level', q: 'fluff',
    tip: 'Nobody has ever beaten this level',
    rule: ['TURN BACK NOW', 'You get one bunny. He has ten thousand hit points. No player has ever finished this level. Several have cried.'],
    hints: ['How did you manage that?', 'Seriously, how?', 'Throw the bunny.'],
    star: ['shots', 1], pom: [20000, 25000],
    lines: [['anything', 'fluff:20'], ['anything else', 'fluff:60'], ['the wrong way', 'fluff:150']],
    build(b) {
      const { fix, item, man, edge, floor } = b.k13; const st = (x, y, n, w = 1, h = 1, look = 'black') => { for (let i = 0; i < n; i++) y = item('rock', look, x, y, w, h, { seed: 7 + i + (x * 10 | 0) }); return y; };
      let y = 0; for (const x of [9.6, 11.2]) st(x, 0, 4); y = item('rock', 'black', 10.4, 4, 2.9, .5); for (const x of [9.35, 10.4, 11.45]) item('rock', 'spike', x, y, .6, .8); man('mini', 10.4, 0, { id: 'g1' });
      for (const x of [13.3, 19.9]) { st(x, 0, 6, 1.2, 1); item('rock', 'spike', x, 6, 1.2, 1.2); } let z = item('rock', 'black', 16.6, 0, 5.2, .8); man('max', 14.9, z, { id: 'g2' }); man('max', 18.3, z, { id: 'g3' }); item('wood', 'throne', 16.6, z, 1.5, 1.6); man('upright', 16.6, z + 1.6, { id: 'boss', dress: 'overlord' });
      for (const x of [22.1, 23.9]) st(x, 0, 5); y = item('rock', 'black', 23, 5, 3.1, .5); for (const x of [21.9, 23, 24.1]) item('rock', 'spike', x, y, .6, .8); man('sweeper', 23, 0, { id: 'g4' }); fix('note13', 13.3, 3.5, .5, .5, { sensor: true, tag: 'note' }); edge(25.8, 10.6);
    },
    mod13(s, H) {
      let go = 0, touched = 0; const M = { get go() { return go; } };
      s.world.on('begin-contact', c => { const a = c.getFixtureA().getBody().getUserData(), b = c.getFixtureB().getBody().getUserData(); for (const [q, o] of [[a, b], [b, a]]) if (q.type === 'bunny' && !q.sling) touched = 1; });
      M.step = (t, T) => { if (go || !T || !(touched || T > 1.6)) return; go = t; const note = H.tag('note'); H.fx(13.3, 3.6, { snd: ['peel13'], say: '...', size: .7, col: '#ffffff' }); H.later(.9, () => { H.drop(note); H.fx(13.3, 3.4, { snd: ['crack13'], say: 'Oh no', col: '#ffe14a', shake: .3, buzz: 60 }); }); H.later(1.3, () => { let i = 0; for (const o of s.items.slice()) if (!o.fixed && !o.dead) { i++; H.go(o, ((i * 7) % 5 - 2) * .9 + .6, 1.4 + i % 3 * .7, ((i % 2) * 2 - 1) * 1.6); } H.fx(16, 4, { snd: ['crash13'], shake: .7, buzz: [80, 30, 120], puff: 24, col: '#8a7a9a' }); }); H.later(2.3, () => { const o = H.man('boss'); H.fx(o.x, o.y + 2.6, { snd: ['crit13'], say: 'CRITICAL HIT 9,999,999', size: 1.2, col: '#ff5a5a', shake: .5 }); H.out(o, 'power'); }); ['g1', 'g4', 'g2', 'g3'].forEach((k, j) => H.later(1.9 + j * .28, () => H.out(H.man(k), 'crushed'))); };
      M.knock = (o, by) => o.type === 'bot' || !go; M.hurt = () => !go; M.busy = () => s.shots > 0 && !go; return M;
    } });

  Levels.bonus13.add(L);
});
