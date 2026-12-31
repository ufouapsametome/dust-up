/* Dust-Up, bonus levels bx33 to bx40. Rules only: the pictures are in bonus_art5.js. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const { abs, min, max, hypot, cos, sin, PI, sign, sqrt, atan2, floor, round } = Math, rad = PI / 180, L = [];
  const has = (o, on) => { if (o.body.isActive() !== on) o.body.setActive(on); o.away13 = !on; };

  /* ---------------- bx33  Strictly Vers ----------------
     An air duct on two floors. She slides through it at a steady pace, and every tap turns her gravity over: floor, ceiling, floor. Thumbtacks end the trip, robots do not: she runs right through them. At the far end she waits in the shaft until she falls up, and comes back on the floor above. */
  const V33 = 6, TACKS = [[13.2, 14.4, 'f', 0], [17.8, 19, 'c', 0], [22.6, 23.8, 'f', 0], [21.2, 22.4, 'c', 1], [15.8, 17, 'f', 1], [11.2, 12.4, 'c', 1]], DUCT = [[.5, 4.6], [5, 9]];
  L.push({ id: 'bx33', c: 6, by: ['pom'], name: 'Strictly Vers', q: 'vers13 vers13 vers13',
    tip: 'She goes both ways. Tap and up is down',
    rule: ['She’s versatile', 'She slides along by herself. Every tap turns her gravity over, from the floor to the ceiling and back. Run over the robots, stay off the thumbtacks. At the end of the duct it goes up and back.'],
    hints: ['It takes her about three steps to get from the floor to the ceiling, so tap early.', 'In the shaft on the right she waits for you. Take a breath, then tap.', 'Every row of tacks has the next robot on the other side of the duct. Tap right after you’ve run one over.'],
    star: ['do13', 'Win with your first bunny'], pom: [12500, 16500], lines: [],
    build(b) {
      const { floor: slab, wall, fix, man, edge } = b.k13; slab('duct33', 8.4, 26, .5, .4, { fric: 0 }); slab('duct33', 8.4, 23.4, 5, .4, { fric: 0 }); slab('duct33', 8.4, 26, 9.4, .4, { fric: 0 }); wall('duct33', 25.8, .5, 9, .4, { fric: 0 });
      for (const [x0, x1, s, f] of TACKS) { const y = s === 'f' ? DUCT[f][0] + .16 : DUCT[f][1] - .16; fix('tack33', (x0 + x1) / 2, y, x1 - x0, .32, { sensor: true, tag: 'tack', up: s === 'f' ? 1 : -1 }); }
      const f = (x, k, id) => man('mini', x, DUCT[k][0], { id, nailed: 1, safe: 1, tag: 'who' }), c = (x, k, id) => { man('mini', x, 0, { id, nailed: 1, safe: 1, tag: 'who', a: PI }); b.k13.men().y = DUCT[k][1] - .28; }; f(10.8, 0, 'a'); c(15.6, 0, 'b'); f(20.4, 0, 'c'); f(19.4, 1, 'd'); c(14.6, 1, 'e'); f(10, 1, 'f'); edge(25.4, 9.5);
    },
    mod13(s, H) {
      const M = { flips: 0 }; M.hold = () => s.bunnies.some(b => b.run33 && !b.dead);
      M.power = (b, ev, p) => { b.up33 = !b.up33; M.flips++; b.body.setGravityScale(b.up33 ? -2 : 2); b.run33 = b.run33 || 1; H.fx(p.x, p.y, { snd: ['flip13', b.up33], ring: 1, col: b.up33 ? '#8ad4ff' : '#ff8ac4', buzz: 8 }); return true; };
      M.touch = (a, b) => { if (b.type !== 'bunny' || b.dead) return; if (a.spec.tag === 'tack') { const p = H.pos(b); H.fx(p.x, p.y, { snd: ['splat13'], say: ['Tacky', 'Ow, ow, ow', 'Right in the seat'][s.shots % 3], size: .8, puff: 12, col: '#ff9a8a', buzz: 40 }); s.drop(b, true); } else if (a.spec.tag === 'who' && !a.out) { H.fx(a.x, a.y, { snd: ['squash13'], stars: 4, col: '#ffe14a', buzz: 14 }); H.out(a); } };
      M.step = () => { for (const b of s.bunnies) { if (b.sling || b.dead) continue; const p = H.pos(b), v = H.vel(b); if (!b.run33) { if (p.x > 8.2) { b.run33 = 1; b.body.setGravityScale(b.up33 ? -2 : 2); } else continue; } if (p.x < 8 && b.run33 === 1 && b.touchT < 0) continue; b.restT = 0; b.body.setLinearDamping(0); if (b.run33 === 1 && p.x > 25.1) b.run33 = 2; if (b.run33 === 2 && p.y > 5.5) b.run33 = 3; const vx = b.run33 === 1 ? V33 : b.run33 === 2 ? min(1, (25.3 - p.x) * 8) : -V33; H.go(b, vx, H.clamp(v.y, -14, 14), -vx * 1.6 * (b.up33 ? -1 : 1)); if (b.run33 === 3 && p.x < 7.6) { H.fx(p.x, p.y, { puff: 8 }); s.drop(b, true); } } };
      M.pass = (a, b) => a.type === 'bunny' && b.type === 'bot'; M.busy = () => M.hold(); M.star = () => s.shots <= 1; return M;
    } });

  /* ---------------- bx34  Fine Print ----------------
     A contract, and whatever it says is so. A clause that is hit is struck out and does not apply anymore. But the last one says that they come back: so that one first, or six seconds later everything is as it was.
     The floor clause is the one that is easiest to hit. */
  const CLAUSE = [['§1', 'The glass is unbreakable.'], ['§2', 'There is a floor.'], ['§3', 'My lawyer cannot be hurt.'], ['§4', 'Nothing in here falls down.'], ['§5', 'Struck clauses come back.']], CY = i => .95 + 1.62 * i;
  L.push({ id: 'bx34', c: 6, by: ['star'], name: 'Fine Print', q: Array(7).fill('fluff').join(' '),
    tip: 'Read before you throw',
    rule: ['The contract', 'Whatever it says over there is how things are. Hit a clause and it’s struck out: it’s not true anymore. Think about which ones you’d like to keep.'],
    hints: ['Clauses come back after a few seconds. It says so. So start with the one that says so.', 'Nothing falls down? Then that thing over there would, if it could.', 'You need the floor. Leave the floor alone.'],
    star: ['do13', 'Win with two bunnies to spare'], pom: [7500, 11500], lines: [],
    build(b) {
      const { fix, floor: slab, wall, item, man, edge } = b.k13; CLAUSE.forEach((q, i) => fix('clause34', 10.5, CY(i), 4, 1.54, { tag: 'clause', n: i })); fix('anvil34', 14.5, 7.2, 1.9, 1.1, { tag: 'anvil' }); man('max', 14.5, 0, { id: 'a', nailed: 1, safe: 1, dress: 'tie34' });
      wall('case34', 20.7, 0, 3, .3); slab('case34', 17.2, 20.85, 3.35, .35); item('glass', 'glass34', 17.4, 0, .22, 2.98, { tag: 'glass' }); man('sweeper', 19.2, 0, { id: 'b', dress: 'tie34' }); slab('case34', 21.4, 24.6, 5, .4); wall('case34', 23, 0, 4.6, .5); man('mini', 23, 5, { id: 'c', dress: 'lawyer34' }); edge(25, 9.4);
    },
    mod13(s, H) {
      const M = { off: [0, 0, 0, 0, 0], back: 6, fall: 0, CLAUSE }, C = H.tags('clause'), an = H.tag('anvil');
      const strike = i => {
        if (M.off[i] || M.fall) return; M.off[i] = s.t; H.fx(10.7, CY(i), { snd: ['strike13'], say: 'Struck!', size: .8, col: '#ff6a5a', buzz: 24 }); H.later(.02, () => has(C[i], false));
        if (i === 1) { M.fall = s.t; H.fx(14, 3, { snd: ['whistle13'], say: 'You’ll regret that', size: 1, col: '#ff9a8a' }); for (const o of [...s.items, ...s.bots]) if (!o.fixed && !o.out) { o.body.setType('dynamic'); for (let f = o.body.getFixtureList(); f; f = f.getNext()) f.setSensor(true); H.wake(o); } H.doom(1.9); }
        if (i === 3) H.later(.25, () => { if (an.fell) return; an.fell = 1; an.body.setType('dynamic'); H.go(an, 0, -1, .2); H.fx(14.5, 7.2, { snd: ['whistle13'] }); });
      };
      M.touch = (a, b, v) => { if (a.spec.tag === 'clause' && b.type === 'bunny' && !b.sling) strike(a.spec.n); if (a.spec.tag === 'anvil' && a.fell && !a.hit) { a.hit = s.t; H.fx(14.5, .8, { snd: ['crash13'], shake: .4, puff: 20, buzz: 70, col: '#ffffff' }); const o = H.man('a'); if (!o.out) { H.fx(14.5, 2.2, { say: 'Gravity applies', size: .8, col: '#c8f57c' }); H.out(o, 'crushed'); } } };
      M.step = t => { if (M.off[4]) return; M.off.forEach((q, i) => { if (q && i !== 4 && t - q > M.back && !s.bunnies.some(b => !b.dead && abs(H.pos(b).x - 10.5) < 2.5 && abs(H.pos(b).y - CY(i)) < 1.3)) { M.off[i] = 0; has(C[i], true); C[i].stamp = t; H.fx(10.7, CY(i), { snd: ['stamp13'], say: 'Reinstated', size: .7, col: '#ffffff' }); } }); };
      M.knock = (o, by) => { if (o.spec.tag === 'glass' && !M.off[0]) { if (!(s.t - (o.no || -9) < .5)) { o.no = s.t; H.fx(o.x, 1.6, { snd: ['tink13'], say: 'See §1', size: .6, col: '#ffffff' }); } return true; } if (o.spec.id === 'c' && !M.off[2]) { if (!(s.t - (o.no || -9) < .5)) { o.no = s.t; H.fx(o.x, o.y + 1, { snd: ['nope13'], say: 'Objection!', size: .7, col: '#ffffff' }); } return true; } return false; }; M.hurt = M.knock;
      M.busy = () => !!M.fall; M.star = () => s.shots <= 5; return M;
    } });

  /* ---------------- bx35  Schrödinger's Pussy ----------------
     Two pairs of boxes, a robot in one of each. As long as somebody is looking, he is always in the other one, and what comes out of this one is the cat. Poke the big eye, and for three seconds nobody looks: then he is in both. */
  const BOX35 = [[11.6, 0], [14.2, 0], [20.4, 2.6], [23, 2.6]];
  L.push({ id: 'bx35', c: 6, by: ['egg', 'box'], name: 'Schrödinger’s Pussy', q: 'fluff fluff fluff fluff',
    tip: 'As long as somebody’s looking, it’s the other box',
    rule: ['He’s in one of the two', 'There’s a robot in one of each pair of boxes, and it’s always the other one. It’s got something to do with being watched.'],
    hints: ['You could try the other box. Then try the other one again.', 'Who’s looking? The big thing on the wall.', 'Poke it in the eye. While it’s shut, he’s in both boxes, so either one will do.'],
    star: ['do13', 'Poke the eye only once'], pom: [2500, 6500], lines: [],
    build(b) { const { fix, floor: slab, man, edge } = b.k13; BOX35.forEach(([x, y], i) => fix('box35', x, y + .8, 1.9, 1.6, { tag: 'box', n: i })); slab('shelf35', 19, 24.4, 2.6, .4); fix('eye35', 16.8, 8, 2.6, 2.2, { r: 1.05, tag: 'eye' }); man('mini', BOX35[0][0], .3, { id: 'p0', nailed: 1, safe: 1, look: 'none' }); man('mini', BOX35[2][0], 2.9, { id: 'p1', nailed: 1, safe: 1, look: 'none' }); edge(25, 9.7); },
    mod13(s, H) {
      const M = { shut: -9, pokes: 0, cats: [], open: [0, 0, 0, 0], at: [0, 0] }, SHUT = 3; M.blind = () => s.t - M.shut < SHUT;
      M.touch = (a, b) => {
        if (b.type !== 'bunny' || b.sling) return; if (a.spec.tag === 'eye') { if (M.blind()) return; M.shut = s.t; M.pokes++; H.fx(a.x, a.y - 1.6, { snd: ['poke13'], say: ['Ow! My eye!', 'Not again!', 'Seriously?'][(M.pokes - 1) % 3], col: '#ffffff', shake: .14, buzz: 24 }); return; }
        if (a.spec.tag !== 'box' || b.did35) return; b.did35 = 1; const i = a.spec.n, k = floor(i / 2), o = H.man('p' + k); if (o.out) return;
        if (M.blind()) { M.open[k * 2] = M.open[k * 2 + 1] = s.t; const [x, y] = BOX35[i]; H.put(o, x, y + 1.9); H.fx(x, y + 2.4, { snd: ['pop13'], say: ['He’s in this one. And that one', 'Collapsed!'][k], size: .8, puff: 10, col: '#8af08a', buzz: 24 }); H.out(o); H.go(o, 2, 7, -6); return; }
        M.at[k] = 1 - i % 2; const [x, y] = BOX35[i]; M.cats.push({ x, y: y + 1.6, t: s.t, d: i % 2 ? 1 : -1 }); H.fx(x, y + 2.6, { snd: ['meow13'], say: ['Meow', 'Other box', 'Still the other box', 'Meow?'][(M.cats.length - 1) % 4], size: .8, col: '#ffffff' });
      };
      M.star = () => M.pokes <= 1; return M;
    } });

  /* ---------------- bx36  Pyramid Scheme ----------------
     Four at the bottom, two in the middle, one at the top under a dome. Whoever is knocked out is replaced after four seconds and a half, from below, for as long as the one at the top is still in business. The dome only opens while both of those in the middle are gone. With him the whole thing goes. */
  const RANK = [[17.2, 6.6], [13.6, 3.4], [20.8, 3.4], [11.6, 0], [15.2, 0], [19.2, 0], [22.8, 0]], HIRE = 4.5;
  L.push({ id: 'bx36', c: 6, by: ['pom', 28], name: 'Pyramid Scheme', q: 'fluff fluff fluff fluff',
    tip: 'Whoever goes gets replaced',
    rule: ['A unique opportunity', 'Knock one out and somebody from below moves up a few seconds later. The founder sits under his dome, and it’s only open while both of his partners are gone. Get him, and it all comes down.'],
    hints: ['Don’t bother with the bottom row. There’s always more where those came from.', 'Both of the middle ones have to be gone at the same time. You’ve got a few seconds.', 'Left, right, then the top, one right after the other. Don’t wait to see whether you hit.'],
    star: ['do13', 'Win with your first three'], pom: [14500, 18500], lines: [],
    build(b) { const { floor: slab, man, fix, edge } = b.k13; slab('step36', 15.6, 18.8, 6.6, .4); slab('step36', 12.2, 15, 3.4, .4); slab('step36', 19.4, 22.2, 3.4, .4); RANK.forEach(([x, y], i) => man(i ? i < 3 ? 'sweeper' : 'mini' : 'max', x, y, { id: 'k' + i, slot: i, nailed: i ? 0 : 1, dress: 'badge36' })); fix('dome36', RANK[0][0], 7.4, 3, 2, { tag: 'dome', chain: [[-1.45, -.8], [-1.4, .1], [-1, .75], [-.4, 1.05], [.4, 1.05], [1, .75], [1.4, .1], [1.45, -.8]] }); edge(24.4, 9.6); },
    mod13(s, H) {
      const M = { S: RANK.map((_, i) => ({ o: H.man('k' + i), t: 0 })), open: 0, hires: 0, fall: 0, HIRE }, dome = H.tag('dome');
      M.step = t => {
        if (M.fall) return; M.S.forEach((q, i) => { if (q.o && (q.o.out || q.o.dead) && !q.t) { q.t = t; q.o = null; if (i && i < 3) H.fx(RANK[i][0], RANK[i][1] + 1, { snd: ['ching13'], say: 'Position available', size: .6, col: '#ffffff' }); } if (i && q.t && t - q.t > HIRE) { q.t = 0; M.hires++; q.o = H.recruit(i < 3 ? 'sweeper' : 'mini', RANK[i][0], RANK[i][1], { id: 'k' + i + '_' + M.hires, slot: i, dress: 'badge36' }); H.fx(RANK[i][0], RANK[i][1] + 1, { snd: ['ding13'], say: ['Welcome aboard!', 'He’s a natural', 'Be your own boss!'][M.hires % 3], size: .6, puff: 6, col: '#8af08a' }); } });
        if (M.S[0].t) { M.fall = t; H.fx(RANK[0][0], 8, { snd: ['mate13'], say: 'It all comes down', size: 1, shake: .4, confetti: 36, buzz: [40, 30, 90] }); let k = 0; for (const o of s.bots.slice()) if (!o.out) H.later(.35 + .16 * k++, () => { H.fx(o.x, o.y + .4, { snd: ['squash13'], puff: 6 }); H.out(o); }); return; }
        const open = !M.S[1].o && !M.S[2].o; if (open !== !!M.open) { M.open = open ? t : 0; H.fx(RANK[0][0], 8.8, { snd: [open ? 'swipe13' : 'plunk13'], say: open ? 'Hey. Where is everybody?' : '', size: .7, col: '#ffe14a' }); H.later(.01, () => has(dome, !open)); }
      };
      M.knock = o => o.spec.slot === 0 && !M.open; M.busy = () => !!M.fall; M.star = () => s.shots <= 3; return M;
    } });

  /* ---------------- bx37  Copycat ----------------
     At the moment of her tap every robot gets the speed she has right then: the same way, just as fast. Nothing else moves or hurts them, except the saws. One has his saw on the right, one over his head, one on the left. The duck copies her as well, and has a saw on both sides: slow is fine, fast is not. */
  L.push({ id: 'bx37', c: 6, by: ['star', 27], name: 'Copycat', q: 'ditto13 ditto13 ditto13',
    tip: 'Tap, and they all do what she’s doing',
    rule: ['Monkey see', 'You can’t hurt them. But when you tap, every one of them gets exactly the speed she has right then, in the same direction. Mind the saws. And please, not the duck.'],
    hints: ['It’s not about where she is. It’s about which way she’s going when you tap.', 'Early in a steep throw she’s going straight up. After the wall she’s going back.', 'The duck can take a slow one. Going up or back, wait until she’s lost some speed, but not all of it.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [4000, 8000], lines: [],
    build(b) {
      const { fix, floor: slab, wall, item, man, edge } = b.k13;
      slab('cage37', 9.4, 14.6, 4.8, .3); wall('cage37', 9.5, 4.8, 6.9, .25); slab('cage37', 9.4, 14.6, 7.2, .3); fix('saw37', 13.8, 5.5, 1.4, 1.4, { r: .66, tag: 'saw', sensor: true }); man('mini', 10.4, 4.8, { id: 'r', safe: 1, tag: 'who' });
      wall('cage37', 16.4, 0, 6.6, .25); wall('cage37', 18.2, 0, 6.6, .25); fix('saw37', 17.3, 5.6, 1.4, 1.4, { r: .66, tag: 'saw', sensor: true }); man('mini', 17.3, 0, { id: 'u', safe: 1, tag: 'who' });
      slab('cage37', 19.4, 24.4, 3.2, .3); wall('cage37', 24.3, 3.2, 5.1, .25); slab('cage37', 19.4, 24.4, 5.4, .3); fix('saw37', 20.2, 3.9, 1.4, 1.4, { r: .66, tag: 'saw', sensor: true }); man('mini', 23.4, 3.2, { id: 'l', safe: 1, tag: 'who' });
      item('rubber', 'duck37', 22.5, 0, .7, .66, { tag: 'duck', dens: 1, fric: .9, rest: .1 }); fix('saw37', 18.9, .45, 1, 1, { r: .5, tag: 'saw', sensor: true }); fix('saw37', 25.3, .45, 1, 1, { r: .5, tag: 'saw', sensor: true }); wall('wall37', 26, 0, 9.4, .4, { rest: .3 }); edge(26, 9.4);
    },
    mod13(s, H) {
      const M = { cop: -9, v: [0, 0], quack: 0 }, D = H.tag('duck'), all = () => [...s.bots.filter(o => !o.out), D];
      M.power = (b, ev, p, v) => { M.cop = s.t; M.v = [v.x, v.y]; H.fx(p.x, p.y, { snd: ['copy13'], ring: 1, col: '#7ae0f0', buzz: 20 }); for (const o of all()) { H.go(o, v.x, v.y, 0); H.fx(H.pos(o).x, H.pos(o).y, { ring: 1, col: '#7ae0f0' }); } return false; };
      M.touch = (a, b) => { if (a.spec.tag !== 'saw' || M.quack) return; if (b.type === 'bot' && !b.out) { H.fx(b.x, b.y, { snd: ['saw13'], say: ['Copy that', 'Cut!', 'Same'][s.live() % 3], spark: 12, puff: 8, shake: .2, buzz: 40, col: '#ffe14a' }); H.out(b); } else if (b === D) { M.quack = s.t; H.fx(H.pos(D).x, 1.4, { snd: ['quack13'], say: 'NOT THE DUCK', size: 1, col: '#ff9a8a', shake: .3, buzz: [80, 40, 80] }); H.drop(D); H.doom(1.6); } };
      M.pass = (a, b) => a.type === 'bunny' && (b.type === 'bot' || b === D || !!b.spec && b.spec.look === 'cage37'); M.busy = () => !!M.quack || s.t - M.cop < 2.2; M.star = () => s.shots <= 2; return M;
    } });

  /* ---------------- bx38  This End Up (Yours) ----------------
     A crate with a bowling ball in it and three robots strapped down inside. The upper pad turns the crate a quarter to the right, the lower one a quarter to the left; then the ball falls to whichever side is down, until a wall stops it, and flattens whoever is on the way. Two of the squares have no bottom. */
  const CR = { x: 17.6, y: 5, s: 1.46, n: 5 }, MAZE = { h: [[1, 0, 0, 0, 0], [0, 0, 1, 1, 0], [0, 0, 1, 0, 0], [1, 0, 1, 0, 0], [1, 1, 0, 1, 0]], v: [[0, 0, 0, 0, 0], [0, 1, 0, 0, 1], [0, 0, 0, 0, 0], [1, 1, 0, 0, 1], [1, 0, 0, 0, 1]], start: [1, 3], bots: [[3, 0], [3, 2], [4, 3]], holes: [[0, 0], [0, 4]] }, SIDE = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  L.push({ id: 'bx38', c: 7, by: ['pom'], name: 'This End Up (Yours)', q: Array(8).fill('fluff').join(' '),
    tip: 'Top pad: a quarter right. Bottom pad: left',
    rule: ['Fragile', 'Hit a pad and the crate turns a quarter, and the ball rolls to whatever’s the bottom now. Get it to roll over all three robots. The two black squares are holes.'],
    hints: ['The ball goes until a wall stops it. Follow it with your finger before you throw.', 'It’s a maze. Work out the whole way first, then throw.', 'Right, left, left, right, right, left, right.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [4000, 8000], lines: [],
    build(b) { const { fix, man, edge } = b.k13; fix('pad38', 8.4, 6.7, .5, 2.5, { tag: 'R' }); fix('pad38', 8.4, 2, .5, 2.5, { tag: 'L' }); fix('crate38', CR.x, CR.y, 7.6, 7.6, { sensor: true }); MAZE.bots.forEach(([c, r], i) => { man('mini', CR.x + (c - 2) * CR.s, CR.y + (r - 2) * CR.s - .28, { id: 'b' + i, nailed: 1, safe: 1 }); }); edge(23.6, 9.9); },
    mod13(s, H) {
      const M = { c: MAZE.start[0], r: MAZE.start[1], d: 0, a: 0, moves: 0, q: [], path: null, turn: null, lost: 0, MAZE, CR }, men = MAZE.bots.map((_, i) => H.man('b' + i));
      const way = () => { const [dx, dy] = SIDE[M.d], P = [[M.c, M.r]]; let c = M.c, r = M.r; for (;;) { const x = c + dx, y = r + dy; if (x < 0 || y < 0 || x > 4 || y > 4) break; const w = dx === 1 ? MAZE.v[c][r] : dx === -1 ? MAZE.v[c - 1][r] : dy === 1 ? MAZE.h[c][r] : MAZE.h[c][r - 1]; if (w) break; c = x; r = y; P.push([c, r]); if (MAZE.holes.some(q => q[0] === c && q[1] === r)) { P.hole = 1; break; } } return P; };
      { const P = way(); [M.c, M.r] = P[P.length - 1]; } M.ball = [M.c, M.r];
      M.touch = (a, b) => { const k = a.spec.tag; if (b.type !== 'bunny' || b.sling || b.did38 || k !== 'R' && k !== 'L') return; b.did38 = 1; a.hit = s.t; M.q.push(k); H.fx(a.x, a.y, { snd: ['pad13', k === 'L' ? 1 : -1], ring: 1, col: k === 'R' ? '#7ad0ff' : '#ff9ad0', buzz: 14 }); };
      M.step = t => {
        if (M.turn) { const k = H.smooth((t - M.turn.t) / .55); M.a = M.turn.a0 + (M.turn.a1 - M.turn.a0) * k; if (k >= 1) { M.turn = null; M.path = way(); M.at = t; if (M.path.length > 1) H.fx(CR.x, CR.y, { snd: ['roll13'] }); } }
        else if (M.path) { const P = M.path, u = sqrt(max(0, t - M.at) * 2 * 14), k = min(P.length - 1, u * u / 14 / 1 * 1), n = min(P.length - 1, floor(k)), f = k - n, A = P[n], B = P[min(P.length - 1, n + 1)]; M.ball = [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]; for (let i = 0; i <= n + (f > .55 ? 1 : 0) && i < P.length; i++) { const j = MAZE.bots.findIndex(q => q[0] === P[i][0] && q[1] === P[i][1]); if (j >= 0 && !men[j].out) { H.fx(men[j].x, men[j].y + .6, { snd: ['squash13'], say: ['Strike!', 'Spare!', 'Turkey!'][s.all13.filter(o => o.out).length], col: '#ffe14a', shake: .24, puff: 10, buzz: 40 }); H.out(men[j]); } } if (k >= P.length - 1) { [M.c, M.r] = P[P.length - 1]; M.ball = [M.c, M.r]; if (P.length > 1) H.fx(CR.x, CR.y, { snd: ['thud13'], shake: .1 }); M.path = null; if (P.hole && s.live()) { M.lost = t; H.fx(CR.x, CR.y, { snd: ['whistle13'], say: 'Wrong hole', size: 1, col: '#ff9a8a', buzz: [60, 40, 60] }); H.doom(1.4); } } }
        else if (M.q.length && !M.lost) { const k = M.q.shift(); M.moves++; M.d = (M.d + (k === 'R' ? 1 : 3)) % 4; M.turn = { t, a0: M.a, a1: M.a + (k === 'R' ? -PI / 2 : PI / 2) }; H.fx(CR.x, CR.y, { snd: ['creak13'] }); }
        men.forEach((o, i) => { if (o.out) return; const [c, r] = MAZE.bots[i], x = (c - 2) * CR.s, y = (r - 2) * CR.s, n = sin(M.a), m = cos(M.a); o.body.setTransform(H.V(CR.x + x * m - y * n, CR.y + x * n + y * m), M.a); o.x = CR.x + x * m - y * n; o.y = CR.y + x * n + y * m; });
      };
      M.busy = () => !!M.turn || !!M.path || M.q.length > 0 || !!M.lost; M.star = () => s.shots <= 7; return M;
    } });

  /* ---------------- bx39  Slide Into My DMs ----------------
     Nine pieces of pipe. A paddle on the left pushes its row one to the right, a paddle on top pushes its column one down; whatever is pushed out comes back in on the other side. The eggplant waits at the top left and slides as soon as there is a way to the inbox at the bottom right.
     Six pushes from where it starts: middle row, right column, bottom row, left column, top row, left column. */
  const PG = { x: 11.6, y: 1.1, s: 2.1 }, OPENS = { H: 10, V: 5, UR: 3, RD: 6, DL: 12, LU: 9 }, START39 = ['H', 'H', 'RD', 'LU', 'DL', 'H', 'UR', 'UR', 'LU'];
  L.push({ id: 'bx39', c: 7, by: ['star'], name: 'Slide Into My DMs', q: Array(7).fill('fluff').join(' '),
    tip: 'Push the pipes until the eggplant can get through',
    rule: ['You have 3 unread robots', 'A paddle on the left pushes its row one over, a paddle on top pushes its column one down. Whatever falls out comes back in on the other side. Give the eggplant a way from the top left to the bottom right.'],
    hints: ['Look at where it has to come out: bottom right. Work backward from there.', 'The bottom row needs two straight pieces, and it has them already. Mind that you don’t push them out for good.', 'Middle row, right column, bottom row, left column, top row, left column.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [4000, 8000], lines: [],
    build(b) { const { fix, man, edge } = b.k13; fix('grid39', PG.x + 3.15, PG.y + 3.15, 6.4, 6.4, { sensor: true }); for (let i = 0; i < 3; i++) { fix('row39', 9.4, PG.y + PG.s * (i + .5), .45, 1.7, { tag: 'row', n: i }); fix('col39', PG.x + PG.s * (i + .5), 8.5, 1.8, .45, { tag: 'col', n: i }); } fix('inbox39', 20.9, 2.5, 4.4, 2.9, { sensor: true }); [19.9, 21, 22.1].forEach((x, i) => man('mini', x, 1.35, { id: 'm' + i, nailed: 1, safe: 1 })); edge(23.6, 9.6); },
    mod13(s, H) {
      const M = { B: START39.slice(), mv: null, q: [], moves: 0, run: null, PG, OPENS }, men = [0, 1, 2].map(i => H.man('m' + i));
      const way = () => { let c = 0, r = 2, from = 8; const P = []; for (let i = 0; i < 12; i++) { const t = OPENS[M.B[r * 3 + c]]; if (!(t & from)) return null; const out = t & ~from; P.push([c, r, from, out]); if (out === 2) { if (c === 2) return r === 0 ? P : null; c++; from = 8; } else if (out === 8) { if (!c) return null; c--; from = 2; } else if (out === 1) { if (r === 2) return null; r++; from = 4; } else { if (!r) return null; r--; from = 1; } } return null; };
      M.touch = (a, b) => { const k = a.spec.tag; if (b.type !== 'bunny' || b.sling || b.did39 || k !== 'row' && k !== 'col' || M.run) return; b.did39 = 1; a.hit = s.t; M.q.push([k, a.spec.n]); H.fx(a.x, a.y, { snd: ['plunk13'], ring: 1, col: '#c8a8ff', buzz: 14 }); };
      M.step = t => {
        if (M.mv) { if (t - M.mv.t > .35) { const { k, n } = M.mv, b = M.B, q = b.slice(); if (k === 'row') for (let c = 0; c < 3; c++) q[n * 3 + (c + 1) % 3] = b[n * 3 + c]; else for (let r = 0; r < 3; r++) q[((r + 2) % 3) * 3 + n] = b[r * 3 + n]; M.B = q; M.mv = null; M.moves++; const P = way(); if (P) { M.run = { P, t }; H.fx(PG.x, 7, { snd: ['slide13'], say: 'He’s in!', col: '#8af08a' }); } } }
        else if (M.q.length && !M.run) { const [k, n] = M.q.shift(); M.mv = { k, n, t }; H.fx(PG.x + 3, PG.y + 3, { snd: ['creak13'] }); }
        if (M.run && !M.run.done && t - M.run.t > M.run.P.length * .24 + .3) { M.run.done = t; H.fx(20.9, 4.6, { snd: ['mate13'], say: 'Delivered. Read', size: 1, goo: 14, shake: .24, confetti: 24, col: '#c8a8ff', buzz: 60 }); men.forEach((o, i) => H.later(.05 + i * .16, () => { H.fx(o.x, o.y + .4, { snd: ['squash13'] }); H.out(o); })); }
      };
      M.busy = () => !!M.mv || M.q.length > 0 || !!M.run; M.star = () => s.shots <= 6; return M;
    } });

  /* ---------------- bx40  As Not Seen in the Ad ----------------
     She starts out as one. Every gate she flies through does its sum, and whoever she runs into loses as many as she has become. Three columns of gates, two in each. */
  const GATE = [[7.4, .2, 3.7, '+', 10], [7.4, 3.9, 9, '×', 2], [10.8, .2, 3.9, '×', 2], [10.8, 4.1, 9, '+', 20], [14.2, .2, 3.6, '+', 5], [14.2, 3.8, 9, '×', 3]];
  L.push({ id: 'bx40', c: 7, by: ['egg', 'ad'], name: 'As Not Seen in the Ad', q: 'plus13 plus13 plus13 plus13 plus13',
    tip: 'Only 1% can get past this level',
    rule: ['You’ve seen the ad', 'Fly through a gate and there are more of you. Whoever you hit loses as many as you’ve got. This is what the actual game looks like, for once.'],
    hints: ['More first, then times. Order matters.', 'Low through the first gate, high through the other two. Somebody would have to hump in between.', 'The two on the shelves are good for one throw each, up high all the way. The big one takes two of your best: flat through the plus ten, and hump right behind it.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [7500, 11500], lines: [],
    build(b) { const { fix, floor: slab, man, edge } = b.k13; GATE.forEach(([x, y0, y1], i) => fix('gate40', x, (y0 + y1) / 2, 1.1, y1 - y0, { sensor: true, n: i })); slab('ad40', 20.4, 24.4, 3, .4); slab('ad40', 20.4, 24.4, 6, .4); man('max', 18.2, 0, { id: 'a', nailed: 1, safe: 1, tag: 'who', num: 180 }); man('sweeper', 22, 3, { id: 'c', nailed: 1, safe: 1, tag: 'who', num: 66 }); man('mini', 22, 6, { id: 'b', nailed: 1, safe: 1, tag: 'who', num: 60 }); edge(24.4, 9.6); },
    mod13(s, H) {
      const M = { N: {}, GATE }; for (const o of s.bots) M.N[o.id] = o.spec.num;
      M.step = () => { for (const b of s.bunnies) { if (b.sling || b.dead) continue; const p = H.pos(b), q = b.gx13; b.gx13 = p.x; if (b.n40 === undefined) { b.n40 = 1; b.g40 = {}; } if (q === undefined) continue; GATE.forEach(([x, y0, y1, op, k], i) => { if (b.g40[i] || q > x || p.x < x || p.y < y0 || p.y > y1) return; b.g40[i] = 1; const n = b.n40; b.n40 = op === '+' ? n + k : op === '×' ? n * k : op === '−' ? max(0, n - k) : floor(n / k); b.pop40 = s.t; H.fx(x, p.y + .8, { snd: ['ching13', b.n40], say: `${b.n40}!`, size: .9, col: b.n40 >= n ? '#8af08a' : '#ff9a8a', buzz: 14 }); }); } };
      M.touch = (a, b) => { if (a.spec.tag !== 'who' || b.type !== 'bunny' || b.sling || b.did40 || a.out) return; b.did40 = 1; const n = b.n40 || 1; M.N[a.id] = max(0, M.N[a.id] - n); H.fx(a.x, a.y + .9, { snd: ['punch13'], say: `−${n}`, size: 1, col: '#ff9a8a', puff: 8, buzz: 24, shake: .1 }); if (!M.N[a.id]) H.out(a); };
      M.star = () => s.shots <= 4; return M;
    } });

  Levels.bonus13.add(L);
});
