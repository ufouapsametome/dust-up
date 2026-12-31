/* Dust-Up, bonus levels bx9 to bx16. Rules only: the pictures are in bonus_art2.js. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./sim.js'), require('./levels.js'));
  else make(root.Sim, root.Levels);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Sim, Levels) {
  'use strict';
  const { abs, min, max, hypot, cos, sin, PI, sign, sqrt, atan2, floor, round } = Math, rad = PI / 180, L = [];

  /* ---------------- bx9  Trouser Snake ----------------
     He lives in a pair of trousers, twelve squares by seven, and goes one square every .42 of a second from the first throw on. The upper pad turns him to his left, the lower one to his right, at his next step. Every robot he eats makes him two squares longer. Trouser legs, buttons and his own tail are the end of him.
     He starts at the bottom of the left leg, going right. The robots lie on one line that goes round the outside and then in. */
  const SN = { x: 9, y: .5, s: 1.2, c: 12, r: 7 }, snx = c => SN.x + SN.s * (c + .5), sny = r => SN.y + SN.s * (r + .5), BUTTONS = [[7, 0], [3, 5], [1, 6]];
  L.push({ id: 'bx9', c: 1, by: ['pom', 6], name: 'Trouser Snake', q: Array(8).fill('fluff').join(' '),
    tip: 'Top pad: he turns left. Bottom pad: right',
    rule: ['There’s a snake in his pants', 'He never stops. Hit the top pad and he turns to his left, the bottom one to his right. Feed him every robot. Don’t let him hit the seams, or himself.'],
    hints: ['His left, not yours. Going right, his left is up.', 'He turns at his next step, so throw about one square early: your bunny needs a moment to get there.', 'Straight up from the start, then keep going around clockwise: right above the first snack, down the far side, back along the second row, up again. Turn left for the last one.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [7000, 11000], lines: [],
    build(b) { const { fix, man, edge } = b.k13; fix('pants', SN.x + 7.2, SN.y + 4.2, 14.4, 8.4, { sensor: true }); fix('padL', 7.7, 6.5, .5, 1.7, { tag: 'L' }); fix('padR', 7.7, 1.7, .5, 1.7, { tag: 'R' }); [[1, 3], [11, 3], [9, 1], [0, 1], [10, 5]].forEach(([c, r], i) => man('mini', snx(c), sny(r) - .28, { id: 'f' + i, nailed: 1, safe: 1, sq: [c, r] })); edge(24.4, 9.6); },
    mod13(s, H) {
      const M = { body: [[1, 0], [0, 0], [-1, 0], [-2, 0]], d: [1, 0], grow: 0, dead: 0, at: -.4, turn: 0, ate: 0, STEP: .45 }; const food = () => s.bots.filter(o => !o.out);
      M.touch = (a, b) => { if (b.type !== 'bunny' || b.turned || !/^[LR]$/.test(a.spec.tag)) return; b.turned = 1; M.turn = a.spec.tag === 'L' ? 1 : -1; a.hit = s.t; H.fx(a.x, a.y, { snd: ['pad13', M.turn], ring: 1, col: M.turn > 0 ? '#7ad0ff' : '#ff9ad0', buzz: 14 }); };
      M.step = (t, T) => { if (!T || M.dead || M.done) return; M.at += H.STEP; if (M.at < M.STEP) return; M.at -= M.STEP; if (M.turn) { M.d = M.turn > 0 ? [-M.d[1], M.d[0]] : [M.d[1], -M.d[0]]; M.turn = 0; } const h = [M.body[0][0] + M.d[0], M.body[0][1] + M.d[1]]; const tail = M.grow ? M.body : M.body.slice(0, -1);
        if (h[0] < 0 || h[1] < 0 || h[0] >= SN.c || h[1] >= SN.r || tail.some(q => q[0] === h[0] && q[1] === h[1]) || BUTTONS.some(q => q[0] === h[0] && q[1] === h[1])) { M.dead = t; H.fx(snx(M.body[0][0]), sny(M.body[0][1]), { snd: ['snakedie13'], say: tail.some(q => q[0] === h[0] && q[1] === h[1]) ? 'He bit himself' : 'Right in the seam', col: '#ff9a8a', shake: .3, buzz: [60, 40, 60] }); H.doom(1); return; }
        M.body.unshift(h); if (M.grow) M.grow--; else M.body.pop(); M.last = t; const f = food().find(o => o.spec.sq[0] === h[0] && o.spec.sq[1] === h[1]); if (f) { M.ate++; M.grow += 2; H.fx(f.x, f.y, { snd: ['gulp13', M.ate], say: ['Gulp', 'Down in one', 'Nom', 'Get in there', 'Full'][M.ate - 1], col: '#c8f57c', buzz: 24, puff: 6 }); H.out(f); if (!food().length) M.done = t; } else if (M.ate % 1 === 0) H.fx(0, 0, { snd: ['slither13'] }); };
      M.pass = (a, b) => a.type === 'bunny' && b.type === 'bot'; M.busy = () => s.shots > 0 && !M.dead && !M.done; M.star = () => s.shots <= 7; M.prog = () => (M.dead ? -30 : 0); M.food = food; return M;
    } });

  /* ---------------- bx10  404: Level Not Found ----------------
     Somebody deleted the floor, and the edges. What leaves the picture on one side comes back in on the other with the same speed, bunnies and robots both. A robot who has fallen through three times gets a stack overflow.
     The big one in the box only has an opening at his back: throw the wrong way, off the left edge, and she comes in from the right. The one behind the firewall stands on glass: over the top edge, and she comes up through the bottom. */
  const E4 = { x0: -3.3, x1: 25.7, y0: -1.3, y1: 11.3 };
  L.push({ id: 'bx10', c: 1, by: ['star', 7], name: '404: Level Not Found', q: 'fluff fluff fluff fluff', pad: true,
    tip: 'Whatever leaves the screen comes back',
    rule: ['Something went wrong', 'The floor is missing, and so are the walls. Go out on one side and you come back in on the other. This is probably fine.'],
    hints: ['You can throw in any direction. Any direction at all.', 'Off the left edge means in from the right. The big one’s back is wide open.', 'Straight up over the top and she comes up through the bottom, right under the one on the glass.'],
    star: ['do13', 'Hit somebody after coming back in'], pom: [6000, 9500], lines: [],
    path13: (lv, x, y, vx, vy, secs, every = .05, kind = 'fluff') => { const P = [], g = 13, W = E4.x1 - E4.x0, U = E4.y1 - E4.y0; for (let t = every; t < secs * 1.5; t += every) { let u = x + vx * t, v = y + vy * t - g * t * t / 2; if (u < 4 && u > -6 && v < .45) break; u = ((u - E4.x0) % W + W) % W + E4.x0; v = ((v - E4.y0) % U + U) % U + E4.y0; P.push(u, v); } return P; },
    build(b) {
      const { fix, floor: slab, wall, item, man, edge } = b.k13;
      slab('missing', 12.4, 16.4, 2.2, .5); wall('missing', 12.55, 2.2, 5.2, .4); slab('missing', 12.35, 16.4, 5.7, .5); man('max', 14.4, 2.2, { id: 'big', hpk: .5, look: 'tpose' });
      wall('fire4', 18.6, 4.4, 9.6, .5); fix('pin4', 19.5, 6.35, .3, .3); fix('pin4', 22.3, 6.35, .3, .3); item('glass', 'pane4', 20.9, 6.5, 3.4, .22, { strong: 1.6 }); man('sweeper', 20.9, 6.72, { id: 'up' }); slab('missing', 18.4, 24, 10.1, .5);
      slab('missing', 8.6, 10.6, 6.6, .4); man('mini', 9.6, 6.6, { id: 'a' }); slab('missing', 18.7, 20.3, 2.7, .4); item('card', 'box4', 19.05, 2.7, .7, 1.5); man('mini', 19.85, 2.7, { id: 'b' }); edge(25.6, 10.4);
    },
    mod13(s, H) {
      const M = { looped: 0, warps: [] }; let star = 0;
      const round1 = o => { const p = H.pos(o); let x = p.x, y = p.y; if (x > E4.x1) x -= E4.x1 - E4.x0; else if (x < E4.x0) x += E4.x1 - E4.x0; if (y < E4.y0) y += E4.y1 - E4.y0; else if (y > E4.y1) y -= E4.y1 - E4.y0; if (x === p.x && y === p.y) return; o.body.setTransform(H.V(x, y), o.body.getAngle()); s.warped = o; o.loops = (o.loops || 0) + 1; M.looped++; H.fx(clamp(p.x, E4.x0 + .5, E4.x1 - .5), clamp(p.y, .3, E4.y1 - .9), { snd: ['wrap13'], col: '#ff4af0' }); if (o.type === 'bunny') { o.back4 = 1; if (o.touchT < 0 && o.loops > 5) s.drop(o, true); o.born = max(o.born, s.t - 5); } if (o.type === 'bot' && !o.out && o.loops >= 3) { H.fx(x, 9.6, { say: 'Stack overflow', col: '#ff4af0' }); H.out(o, 'dizzy'); } if (o.type === 'item' && o.loops > 4) H.drop(o); if (o.type === 'bot') { const v = H.vel(o); if (v.y < -16) H.go(o, v.x, -16); } };
      const clamp = H.clamp;
      M.step = t => { for (const l of [s.bunnies, s.bots, s.items]) for (const o of l.slice()) if (!o.fixed && !o.sling && !o.dead) round1(o); for (const b of s.bunnies.slice()) { if (b.sling || b.dead) continue; if (t - (b.at13 || t) > 7.5) { const p = H.pos(b); H.fx(p.x, clamp(p.y, 1, 9), { snd: ['pop13'], say: 'Timed out', size: .7, col: '#ff4af0', puff: 6 }); s.drop(b, true); } } }; M.knock = (o, by) => { if (o.type === 'bot' && by && by.back4) star = 1; return false; }; M.star = () => !!star; M.busy = () => s.bots.some(o => !o.out && H.vel(o).y < -3); M.idle = () => !s.bunnies.length && !M.busy(); return M;
    } });

  /* ---------------- bx11  As Above, So Blow ----------------
     The floor is a mirror of still water, and what is thrown above it is thrown below it: a second bunny, upside down, for whom up is down. She hops when the first one hops. But what stands down there is not what stands up here. Three throws, and each has to do for both. */
  L.push({ id: 'bx11', c: 2, by: ['pom'], name: 'As Above, So Blow', q: 'fluff fluff fluff fluff', pad: true, deep13: 6.7,
    tip: 'Her reflection does everything she does',
    rule: ['Look into the water', 'Somebody down there is thrown whenever you throw, the wrong way up. She does what you do. But what’s in her way isn’t what’s in yours.'],
    hints: ['Don’t aim at one robot. Look for a throw that’s good above and below at the same time.', 'If a wall’s in the way up here, that’s fine, as long as it isn’t in the way down there.', 'Dead flat takes the first one above and the first one below. A lazy arc takes the two on the shelves. A tall lob takes the one on the wall and the one hanging behind it.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [11500, 15500], lines: [],
    build(b) {
      const { fix, floor: slab, wall, man, edge } = b.k13; slab('water11', 6, 27, .05, .1, { fric: .7 });
      slab('stone11', 9.5, 10.9, 1.5, .4); man('mini', 10.2, 1.5, { id: 'u1' }); wall('col11', 11.6, .05, 3.4, .5); slab('stone11', 13.8, 16, 3.2, .5); man('sweeper', 14.9, 3.2, { id: 'u2' }); wall('col11', 17.4, .05, 5, .6); man('mini', 17.4, 5, { id: 'u3' });
      const under = (k, x, y, o) => { man(k, x, 0, { a: PI, ...o }); const q = Sim.BOT[k], d = b.k13.men(); d.y = -(y + q.h / 2); }; under('sweeper', 12.6, .05, { id: 'd1' }); wall('col11', 15.2, -4.3, -.05, .5); under('mini', 17.9, .05, { id: 'd2' }); slab('stone11', 19.4, 21.6, -2.6, .5); under('sweeper', 20.5, 3.1, { id: 'd3' }); edge(25.6, 8.4);
    },
    mod13(s, H) {
      const M = { twins: new Map(), best: 0 }, drop0 = s.drop.bind(s); s.drop = (b, far) => { if (far && b.twin && b.touchT < 0 && H.pos(b).y < 0 && H.pos(b).y > -16) return; drop0(b, far); };          // she may go down as far as the other one goes up. Once she has fallen out at the top she is gone, or the game would wait for her forever
      for (const o of [...s.items, ...s.bots]) if (!o.fixed && o.y < 0) o.body.setGravityScale(-1);
      M.step = () => { for (const b of s.bunnies.slice()) { if (b.twin && !b.dead && H.pos(b).x < 5 && abs(H.vel(b).x) > 1) b.touchT = -1; if (b.twin || b.sling || b.met11) { const t = M.twins.get(b); if (t && b.used && !b.did11 && !t.dead) { b.did11 = 1; const v = H.vel(t), low = t.touchT >= 0, a = low ? (v.x < -.3 ? -1 : 1) * max(abs(v.x), 3.6) : v.x * .46, h = low ? 7.6 : max(-v.y, 0) * .2 + 7.6; H.go(t, a, -h, 9); const p = H.pos(t); H.fx(p.x, p.y + .4, { ring: 1 }); } continue; } b.met11 = 1; const p = H.pos(b), v = H.vel(b), t = s.spawnBunny(b.k, p.x, -p.y, v.x, -v.y); t.twin = b; t.met11 = 1; t.new13 = 1; t.used = true; t.brink = 99; t.shot11 = s.shots; b.shot11 = s.shots; t.body.setGravityScale(-1); M.twins.set(b, t); s.bunnies.sort((x, y) => (x.twin ? 1 : 0) - (y.twin ? 1 : 0)); } };
      M.pass = (a, b) => a.twin && b.type === 'ground'; M.star = () => s.shots <= 3; return M;
    } });

  /* ---------------- bx12  Get Stoned ----------------
     Madame is having her hair done, and looks straight ahead. Whoever crosses her line of sight turns to stone and drops: a bunny weighs six times what she did. That is what smashes the roof over the one on the left, and what comes down on the end of the plank and sends the one in the middle up into her line of sight himself.
     The hand mirror on its arm turns when it is hit. Turned toward her, it is the last thing she sees. Do that first and there is nothing left to turn anybody to stone. */
  const GZ = { y: 6.1, x1: 21 };
  L.push({ id: 'bx12', c: 2, by: ['star'], name: 'Get Stoned', q: 'fluff fluff fluff fluff fluff',
    tip: 'Don’t look at her. Or do. You’ll be heavy',
    rule: ['Madame is having her hair done', 'Whoever crosses her line of sight turns to stone and drops like one. That goes for bunnies. It goes for everybody.'],
    hints: ['A stone bunny weighs a ton. Think of what you could drop her on.', 'The plank’s a seesaw. Something heavy on the free end and he goes up, right past her eyes.', 'The mirror’s for Madame herself, so keep that for last. Just barely over the line drops farthest away, steeper drops nearer.'],
    star: ['do13', 'Win with two bunnies to spare'], pom: [21000, 25000], lines: [],
    build(b) {
      const { fix, floor: slab, wall, item, man, edge, zone } = b.k13;
      wall('col12', 9.9, 0, 1.9, .4); wall('col12', 12.7, 0, 1.9, .4); item('wood', 'roof12', 11.3, 1.9, 3.3, .42, { tag: 'roof' }); man('max', 11.3, 0, { id: 'a', dress: 'curlers' });
      fix('pivot12', 16.1, .55, .9, 1.1, { polys: [[[-.45, -.55], [.45, -.55], [.06, .55], [-.06, .55]]] }); item('iron', 'plank12', 16.75, 1.12, 4.6, .24, { tag: 'plank', dens: .4 }); man('mini', 18.55, 1.36, { id: 'b', dress: 'curlers', safe: 1 }); wall('col12', 17.75, 2.7, 5.3, .3); wall('col12', 19.75, 0, 5.3, .3);
      slab('chair12', 20.9, 24.2, 4.2, .5); wall('chair12', 23.8, 0, 3.7, .8); man('upright', 22.6, 4.2, { id: 'med', nailed: 1, safe: 1, look: 'medusa' }); fix('mirror12', 5.7, GZ.y - .06, .4, 1.5, { tag: 'mirror', a: 80 * rad, sensor: true }); edge(25.4, 9.4);
    },
    mod13(s, H) {
      const M = { y: GZ.y, x: 3.4, statues: 0, stoned: 0, face: 0 }, P = H.tag('plank'), med = H.man('med'), mir = H.tag('mirror'); { const A = -.27, c = cos(A), n = sin(A); H.hinge(P, 16.1, 1.24, -.28, .5); H.put(P, 16.1 + .65 * c, 1.24 + .65 * n, A); const m = H.man('b'), u = 2.5, v = .12 + .29; H.put(m, 16.1 + u * c - v * n, 1.24 + u * n + v * c, A); }
      const stone = (o, p, v) => { M.statues++; const q = H.make('iron', 'statue12', p.x, p.y, .9, .95, { polys: [[[-.4, -.42], [.4, -.42], [.44, .1], [.2, .46], [-.2, .46], [-.44, .1]]], dens: 6.2, fric: .8, rest: .02, tag: 'statue' }); H.go(q, v.x * .22, min(v.y, 1), 1.4); H.fx(p.x, p.y, { snd: ['stone13'], say: ['Stoned!', 'Rock hard!', 'So heavy'][M.statues % 3], puff: 10, col: '#c8c0b8', shake: .16, buzz: 40 }); s.drop(o, true); };
      M.touch = (a, b, v) => { if (a.spec.tag === 'mirror' && b.type === 'bunny' && !M.face) { M.face = s.t; H.glide(mir, mir.x, mir.y, .3, { a: 0 }); H.fx(mir.x, mir.y, { snd: ['mirror13'], ring: 1, col: '#dff6ff' }); } };
      M.step = (t, T) => {
        if (med.out) return; const h = H.hit(GZ.x1, GZ.y, 3.4, GZ.y, o => o.spec && (o.spec.tag === 'mirror' || o.spec.look === 'medusa') || o.type === 'bot'); M.x = h ? h.x : 3.4; if (M.face && t - M.face > .34 && M.x < mir.x + .4) { M.x = mir.x; if (!M.end) { M.end = t; H.fx(GZ.x1, GZ.y + 1.6, { snd: ['gasp13'], say: 'Is that what I look like?', col: '#c8f57c' }); H.later(.8, () => { M.grey = s.t; H.fx(22.6, 6.4, { snd: ['stone13'], say: 'Stone cold bitch', size: 1, puff: 24, col: '#c8c0b8', shake: .3, buzz: [50, 30, 90] }); M.stoned++; H.out(med); }); } }
        for (const b of s.bunnies.slice()) { if (b.sling || b.dead) continue; const p = H.pos(b), q = b.py13; b.py13 = p.y; if (q === undefined || p.x < M.x - .1 || p.x > GZ.x1) continue; if ((q - GZ.y) * (p.y - GZ.y) <= 0 || abs(p.y - GZ.y) < .22) stone(b, p, H.vel(b)); }
        for (const o of s.bots) { if (o === med || o.out) continue; const p = H.pos(o); if (p.y > GZ.y - .35 && p.x > M.x && p.x < GZ.x1) { M.stoned++; o.grey13 = 1; H.fx(p.x, p.y, { snd: ['stone13'], say: 'Oh, he’s stoned', puff: 10, col: '#c8c0b8', shake: .16 }); H.go(o, 0, -1); H.out(o); } }
      };
      M.knock = (o, by) => (o.spec.tag === 'roof' || o.spec.id === 'a') && !(by && by.spec && by.spec.tag === 'statue') && !(o.spec.id === 'a' && by && by.spec && by.spec.tag === 'roof'); M.busy = () => !!M.face && !M.end || !!M.end && !med.out; M.star = () => s.shots <= 3; return M;
    } });

  /* ---------------- bx13  Whoever Smelt It ----------------
     Somebody in the elevator did it. Three times. After every right answer the others have more to say, and the rule at the top changes. Hit the wrong one and it is over.
     Round one, only one of them is telling the truth: if it was C, A and B and E are wrong, C lies about himself, and D is right. Any other culprit makes two of them honest. Round two, only one of them is lying: A did it (A lies, everybody else is right). Round three, whoever did it is the only one telling the truth: E. After that the last two confess. */
  const TALK = [
    { law: 'ONLY ONE OF THEM IS TELLING THE TRUTH', who: 2, say: ['It was Bo.', 'It was Ed.', 'It wasn’t me.', 'Bo is lying.', 'It was Al or Di.'] },
    { law: 'NOW ONLY ONE OF THEM IS LYING', who: 0, say: ['Bo did it.', 'I did not.', null, 'It wasn’t me, and it wasn’t Ed.', 'Al is lying.'] },
    { law: 'ONLY THE ONE WHO DID IT IS TELLING THE TRUTH', who: 4, say: [null, 'It was Di.', null, 'It wasn’t Ed.', 'It was Di or me.'] }];
  L.push({ id: 'bx13', c: 2, by: ['egg', 'toot'], name: 'Whoever Smelt It', q: 'fluff fluff fluff fluff fluff',
    tip: 'Hit the one who did it. Only that one',
    rule: ['Somebody in here did that', 'Three farts, three culprits. Read what they say and what the sign says about it, then hit the right one. Hit an innocent robot and you’re done. Bounces don’t count.'],
    hints: ['Take them one at a time: suppose it was him, and count how many are telling the truth.', 'If somebody says “it wasn’t me” and he’s lying, well.', 'Cy, then Al, then Ed.'],
    star: ['do13', 'Win without a miss'], pom: [14000, 18000], lines: [],
    build(b) { const { fix, wall, man, edge } = b.k13; for (let i = 0; i < 6; i++) wall('booth', 9.3 + i * 2.5, 0, .75, .3); ['Al', 'Bo', 'Cy', 'Di', 'Ed'].forEach((n, i) => man(['sweeper', 'mini', 'sweeper', 'mini', 'sweeper'][i], 10.55 + i * 2.5, 0, { id: 's' + i, nailed: 1, safe: 1, n: i, dress: 'tag13' })); edge(23.4, 9.2); },
    mod13(s, H) {
      const M = { round: 0, TALK, t0: 0, wrong: 0, gas: 10.55 + 5 }; const man = i => H.man('s' + i);
      M.touch = () => {}; s.world.on('begin-contact', c => { const a = c.getFixtureA().getBody().getUserData(), b = c.getFixtureB().getBody().getUserData(); for (const [q, o] of [[a, b], [b, a]]) if (q.type === 'bunny' && o.type === 'bot' && !q.asked) { q.asked = 1; if (q.touchT < 0 || s.t - q.touchT < .012) M.pick = o; else H.fx(o.x, o.y + 1.2, { say: 'That was an accident', size: .6, col: '#ffffff' }); } });          // only a straight hit is an accusation, a bounce is not
      M.step = () => { const o = M.pick; if (!o) return; M.pick = null; if (o.out || M.wrong || M.round > 2) return; const R = TALK[M.round]; if (o.spec.n !== R.who) { M.wrong = s.t; H.fx(o.x, o.y + 1.4, { snd: ['wrong13'], say: 'It wasn’t HIM', size: 1, col: '#ff9a8a', buzz: [60, 40, 60], face: ['all', 'mad', 4] }); H.doom(1.6); return; } M.round++; M.t0 = s.t; H.fx(o.x, o.y + 1.4, { snd: ['fart13', 1], say: ['Fine. It was me', 'You got me', 'And I’d do it again'][M.round - 1], col: '#c8f57c', puff: 14, buzz: 40 }); H.out(o); if (M.round === 3) { H.later(1.1, () => { H.fx(14.3, 3.4, { snd: ['fart13', .4], say: 'Okay, we helped', col: '#c8f57c' }); for (const i of [1, 3]) H.out(man(i)); }); } };
      M.star = () => s.shots <= 3; M.busy = () => M.round === 3; return M;
    } });

  /* ---------------- bx14  Laser Hair Removal ----------------
     A beam takes the hair off whatever crosses it: once and she is a good deal smaller, twice and she is about the size of a walnut. A hairless bunny fits where a hairy one does not. A hairy one is the only one heavy enough for the big button.
     The first beam is always on, above the height of the desk. The second goes on and off, 1.3 seconds each. */
  const HAIR = [.45, .31, .2], BEAMS = [{ x: 8.6, y0: 3.6, y1: 10.4 }, { x: 13.7, y0: 0, y1: 10.4, T: 1.3 }];
  L.push({ id: 'bx14', c: 2, by: ['pom', 12], name: 'Laser Hair Removal', q: 'fluff fluff fluff fluff fluff',
    tip: 'Every beam takes some off',
    rule: ['A bit off the sides', 'Fly through a beam and it shaves her: one size smaller each time. Smaller gets into places. Hairier hits harder.'],
    hints: ['The first beam’s always on, but it starts above the desk. The second one blinks. Count along.', 'One hole wants her shaved once, the other wants her shaved twice. The big button wants her as nature made her.', 'For the button: low, under the first beam, and through the second while it’s off.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [6500, 10500], lines: [],
    build(b) {
      const { fix, floor: slab, wall, man, edge } = b.k13; slab('desk14', 7.2, 9.6, 2.3, .4, { sensor: true });
      /* one hole for a bunny who has been shaved once, one for a bunny who has been shaved twice */
      const cell = (x0, x1, y, h, gap, up, id, k) => { slab('tile14', x0, x1, y, .4); slab('tile14', x0, x1, y + h + .4, .4); wall('tile14', x1 - .15, y, y + h, .3); wall('grate14', x0 + .15, y, y + up, .3, { hue: gap > .6 ? 1 : 0 }); wall('grate14', x0 + .15, y + up + gap, y + h, .3, { hue: gap > .6 ? 1 : 0 }); slab('lip14', x0 - 1.3, x0 + .1, y + up, .16); man(k, (x0 + x1) / 2 + .3, y, { id, dress: 'cap14' }); };
      cell(16.2, 19.4, 5.3, 2, .86, .3, 'a', 'mini'); cell(17.6, 20.8, 1.7, 1.8, .6, .3, 'b', 'mini'); wall('grate14', 22.3, 0, 1, .3, { hue: 0 }); fix('button14', 21.9, 2.95, .35, 1.7, { tag: 'big' }); slab('tile14', 21.9, 25.2, 4.6, .4); man('max', 23.9, 0, { id: 'c', safe: 1 }); fix('dryer14', 23.9, 3.4, 2, 1.4, { tag: 'dryer' }); wall('tile14', 25.1, 0, 4.2, .3); edge(25.8, 9.6);
    },
    mod13(s, H) {
      const M = { BEAMS, on: () => [1, 1], hair: b => b.hair13 || 0, shorn: 0, last: 0 }, T0 = () => s.t; M.on = () => BEAMS.map(B => !B.T || floor(T0() / B.T) % 2 === 0);
      const shave = b => { b.hair13 = (b.hair13 || 0) + 1; const r = HAIR[b.hair13], v = H.vel(b), p = H.pos(b); b.body.destroyFixture(b.body.getFixtureList()); b.r = r; H.disc(b, r, { density: b.hair13 > 1 ? 4.4 : 2.4, friction: .25, restitution: .12 }); H.go(b, v.x, v.y); M.shorn++; H.fx(p.x, p.y, { snd: ['shave13', b.hair13], say: b.hair13 > 1 ? 'Brazilian!' : 'Bald!', col: '#ffd0c0', puff: 12, buzz: 20 }); M.fluff = M.fluff || []; };
      M.step = () => { const on = M.on(); for (const b of s.bunnies) { if (b.sling || b.dead) continue; const p = H.pos(b), q = b.lx13; b.lx13 = p.x; if (q === undefined) continue; BEAMS.forEach((B, i) => { if (on[i] && (q - B.x) * (p.x - B.x) <= 0 && q !== p.x && p.y > B.y0 && p.y < B.y1 && (b.hair13 || 0) < 2 && s.t - (b.shT || -9) > .06) { b.shT = s.t; shave(b); } }); b.last13 = 1; } };
      M.touch = (a, b, v) => { if (a.spec.tag === 'big' && b.type === 'bunny' && !M.press) { if (b.hair13) { if (!(s.t - (a.no || -9) < .6)) { a.no = s.t; H.fx(a.x, a.y + 1, { snd: ['nope13'], say: 'Too light', col: '#ffd0c0' }); } return; } M.press = s.t; H.fx(a.x, a.y + .9, { snd: ['plunk13'], say: 'Full bush!', col: '#ffe14a', buzz: 40, shake: .2 }); const d = H.tag('dryer'), m = H.man('c'); H.glide(d, d.x, 1.4, .34, { wait: .2, ease: 0, then: () => { H.fx(d.x, 1.2, { snd: ['crash13'], shake: .3, puff: 10, col: '#ffffff' }); H.out(m, 'crushed'); } }); } };
      M.busy = () => !!M.press && s.t - M.press < 1; M.star = () => s.shots <= 4; return M;
    } });

  /* ---------------- bx15  Go Fugu Yourself ----------------
     A sushi belt, moving left from the first throw. Four robots behind it eat whatever comes past. The fugu (the puffer with the crosses for eyes) is fatal within two seconds, unless a cup of green tea comes past in time, and there is a cup right behind the first four of them. So the teas have to go, and only the teas: whoever is gone lets the next fugu past to his neighbor. The last two fugus come without tea, for whoever has missed.
     One bunny, one dish: after the first thing she touches she drops behind the counter. */
  const BELT = { y: 1.9, v: 1.75, gap: 1.5 }, SEATS = [20.6, 17.7, 14.8, 11.9], MENU = 'F T F T F T F T . F . F'.split(' ');
  L.push({ id: 'bx15', c: 2, by: ['star', 10], name: 'Go Fugu Yourself', q: 'fluff fluff fluff fluff fluff',
    tip: 'Fugu kills them. Green tea saves them',
    rule: ['The chef is not licensed', 'They eat whatever comes by. One bite of fugu and they’re gone in two seconds, unless there’s green tea right behind it. Get rid of the tea.'],
    hints: ['Leave the fish alone. Knock the green cups off the belt before they get to whoever’s eaten the fish.', 'The belt starts with your first throw and moves left, so throw a little to the left of the cup.', 'Four cups, one bunny each. The first one has to go right away, the others you can catch farther down the belt.'],
    star: ['do13', 'Don’t touch a single fugu'], pom: [7500, 11500], lines: [],
    build(b) { const { fix, floor: slab, man, item, edge } = b.k13; slab('belt15', 8.4, 26.4, BELT.y, .5, { tag: 'belt' }); fix('counter15', 17.4, .7, 18, 1.4, { sensor: true }); SEATS.forEach((x, i) => man(i % 2 ? 'mini' : 'sweeper', x, BELT.y + .95, { id: 'e' + i, nailed: 1, safe: 1, dress: 'bib' })); MENU.forEach((k, i) => { if (k === '.') return; item('china', k === 'F' ? 'fugu' : 'tea', min(24.6, 23.4 + i * BELT.gap), BELT.y, k === 'F' ? .95 : .5, k === 'F' ? .42 : .56, { tag: k, strong: 6, nth: i }); }); edge(25.8, 9); },
    mod13(s, H) {
      const M = { ill: {}, SEATS, lost: 0, spilled: 0, BELT }, D = s.items.filter(o => o.spec.tag === 'F' || o.spec.tag === 'T'), E = SEATS.map((_, i) => H.man('e' + i)); for (const o of D) { o.body.setType('kinematic'); H.put(o, 23.4 + o.spec.nth * BELT.gap, BELT.y + o.h / 2); }          // the queue goes on outside the picture
      s.world.on('begin-contact', c => { const a = c.getFixtureA().getBody().getUserData(), b = c.getFixtureB().getBody().getUserData(); for (const [q, o] of [[a, b], [b, a]]) if (q.type === 'bunny' && !q.sling && !q.done15 && o.spec && !o.off && /^(F|T|belt)$/.test(o.spec.tag)) { q.done15 = 1; if (o.spec.tag !== 'belt') { o.off = 1; o.from = q; } } });
      M.pass = (a, b) => a.type === 'bunny' && (b.type === 'bot' || a.done15 && b.type !== 'ground') || !!a.off && b.type !== 'ground';
      M.step = (t, T) => {
        for (const o of D) { if (o.dead) continue; if (o.off === 1) { o.off = 2; if (o.spec.tag === 'F') M.lost++; else M.spilled++; o.body.setType('dynamic'); H.go(o, 3.4, 5.6, -7); H.fx(H.pos(o).x, H.pos(o).y + .5, { snd: ['clink13'], say: o.spec.tag === 'T' ? 'Spilled!' : 'Not the fish!', size: .7, col: o.spec.tag === 'T' ? '#c8f57c' : '#ff9a8a', buzz: 14 }); continue; } if (o.off) { if (H.pos(o).y < .35 || t - (o.t15 || (o.t15 = t)) > 1.6) { H.fx(H.pos(o).x, .3, { snd: ['smash13'], goo: 6, col: o.spec.tag === 'T' ? '#a8d86a' : '#ffd0a0' }); H.drop(o); } continue; } o.body.setLinearVelocity(H.V(T ? -BELT.v : 0, 0)); }
        E.forEach((e, i) => { if (e.out) return; for (const o of D) { if (o.dead || o.off) continue; const x = H.pos(o).x; if (abs(x - SEATS[i]) > .05) continue; if (o.spec.tag === 'F' && !M.ill[i]) { M.ill[i] = t; H.fx(SEATS[i], BELT.y + 2, { snd: ['munch13'], say: 'Mmm', size: .6, col: '#ffffff', face: [e.id, 'up', 1] }); H.drop(o); } else if (o.spec.tag === 'T' && M.ill[i]) { M.ill[i] = 0; H.fx(SEATS[i], BELT.y + 2, { snd: ['slurp13'], say: 'Aah. Better', size: .6, col: '#c8f57c', face: [e.id, 'smug', 1.6] }); H.drop(o); } } if (M.ill[i] && t - M.ill[i] > 2) { H.fx(SEATS[i], BELT.y + 2.2, { snd: ['croak13'], say: ['Check, please', 'Worth it', 'Compliments to the chef', 'Is it hot in here'][i], col: '#c8f57c' }); H.out(e); } });
        if (T && !M.over && !D.some(o => !o.dead && !o.off && H.pos(o).x > 9) && !E.some((e, i) => !e.out && M.ill[i])) { M.over = 1; if (s.live()) { H.fx(16, 5, { say: 'Kitchen’s closed', col: '#ff9a8a', snd: ['wrong13'] }); H.doom(.8); } }
      };
      M.busy = () => s.shots > 0 && !M.over; M.star = () => !M.lost; return M;
    } });

  /* ---------------- bx16  Prove You're Not a Robot ----------------
     She is the mouse pointer: nothing stops her, and every tap is a click on whatever she is over. Four of the nine pictures have a robot in them. A picture that has been clicked is replaced after a moment, and one of the new ones has a robot in it as well. When there is none left, click VERIFY. Click a picture without a robot and the whole thing starts over, one bunny poorer. */
  const G16 = { x: 11.1, y: 1.62, s: 2.28 }, gx16 = c => G16.x + G16.s * (c + .5), gy16 = r => G16.y + G16.s * (r + .5), PICS = ['hydrant', 'bus16', 'A', 'light16', 'cat16', 'B', 'C', 'toaster16', 'D'], NEXT = ['', '', 'bike16', '', '', 'E', 'boat16', '', 'bridge16'];
  L.push({ id: 'bx16', c: 2, by: ['pom', 13], name: 'Prove You’re Not a Robot', q: 'cursor13 cursor13 cursor13 cursor13 cursor13 cursor13', g: 8.4,
    tip: 'Tap to click. Click every picture with a robot',
    rule: ['Select all squares with robots', 'She’s the pointer and nothing’s in her way. Tap to click whatever she’s over, as often as you like. When there are no robots left, click VERIFY.'],
    hints: ['One throw is good for more than one click. Find a curve that goes over several robots.', 'New pictures turn up where you’ve clicked. Look again before you verify.', 'A toaster is not a robot. We checked.'],
    star: ['do13', 'Win with one bunny to spare'], pom: [7000, 11000], lines: [],
    build(b) { const { fix, man, edge } = b.k13; fix('panel16', 14.52, 4.9, 7.7, 9.6, { sensor: true }); const R = { A: [2, 0], B: [2, 1], C: [0, 2], D: [2, 2] }; for (const k in R) man('mini', gx16(R[k][0]), gy16(R[k][1]) - .28, { id: k, nailed: 1, safe: 1, look: 'none' }); man('mini', gx16(2), gy16(1) - .28, { id: 'E', nailed: 1, safe: 1, look: 'none' }); edge(20.6, 10.2); },
    mod13(s, H) {
      const M = { T: PICS.map((p, i) => ({ p, c: i % 3, r: floor(i / 3), sel: 0, t: 0 })), msg: '', at: 0, clicks: [], done: 0 }; const isBot = q => /^[A-E]$/.test(q.p);
      M.power = (b, ev, p) => { M.clicks.push([p.x, p.y, s.t]); if (M.done) return true; const c = floor((p.x - G16.x) / G16.s), r = floor((p.y - G16.y) / G16.s); if (p.y < 1.45 && p.x > 15.6 && p.x < 18.4) { const left = M.T.some(q => isBot(q) && !q.sel) || M.T.some(q => q.sel); if (left) { M.msg = 'Please also check the new images'; M.at = s.t; H.fx(p.x, p.y, { snd: ['nope13'] }); return true; } M.done = s.t; H.fx(p.x, p.y, { snd: ['ok13'], buzz: 30 }); H.later(.5, () => { H.fx(14.5, 5.4, { snd: ['mate13'], say: 'Verified. They’re not', size: 1, col: '#8af08a', shake: .2, confetti: 30 }); s.all13.forEach((o, i) => H.later(i * .12, () => H.out(o))); }); return false; }
        if (c < 0 || r < 0 || c > 2 || r > 2) { H.fx(p.x, p.y, { snd: ['click13'] }); return true; } const q = M.T[r * 3 + c]; if (q.sel) { H.fx(p.x, p.y, { snd: ['click13'] }); return true; } if (isBot(q)) { q.sel = s.t; H.fx(p.x, p.y, { snd: ['ok13'], ring: 1, col: '#4a9aff', buzz: 14 }); H.later(1.1, () => { q.p = q.p === 'E' ? 'moon16' : NEXT[r * 3 + c] || 'bus16'; q.sel = 0; q.t = s.t; H.fx(gx16(c), gy16(r), { snd: ['fade13'] }); }); } else { M.msg = 'Please try again'; M.at = s.t; M.bad = s.t; H.fx(p.x, p.y, { snd: ['wrong13'], say: q.p === 'toaster16' ? 'That’s a toaster' : 'That’s not a robot', col: '#ff9a8a', buzz: [50, 40, 50], shake: .2 }); H.later(.5, () => { s.later13 = s.later13.filter(z => z[0] > s.t + 90); M.T.forEach((z, i) => { z.p = PICS[i]; z.sel = 0; z.t = s.t; }); if (s.queue.length) { s.queue.pop(); H.fx(4, 4.4, { say: 'That’s one bunny off', size: .6, col: '#ff9a8a' }); } }); } return true; };
      M.pass = (a, b) => a.type === 'bunny' && b.type !== 'ground'; M.busy = () => !!M.done; M.star = () => s.shots <= 5; return M;
    } });

  Levels.bonus13.add(L);
});
