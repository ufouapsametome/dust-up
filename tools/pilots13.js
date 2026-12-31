/* Dust-Up, bonus levels: the pilots. One for every level: somebody who knows how it is done, but whose hand shakes and who is never quite on time.
     node pilots13.js                     every level, 20 games each
     node pilots13.js bx14 40 .8 .06     one level, 40 games, a hand that is off by .8 degrees and .06 seconds (both: standard deviation)
     TOUGH=1.3 node pilots13.js           the same on Hard (.78: Soft)
   A pilot is a generator that is asked once per step. U is what it holds in its hands:
     U.go(angle, pow)         throws (after waiting until somebody is up). Shaky
     U.tap()                  taps now
     U.til(f, secs)           waits for f() to be true, then as long as a person needs; gives up after secs
     U.rest(secs)             waits
     U.quiet()                waits until the last one has done what she was going to do
     U.table({who: throws})   for levels that hold still: for whoever is still standing, his next throw: 'angle:tap:pow' separated by |
   It gives back what a game came to; the numbers are only as good as the pilot, a person sees more and learns from the last throw. */
(function () {
  'use strict';
  const path = require('path'), Lab = require('./lab.js'), P = require('./player.js'), Sim = require('../app/js/sim.js'), rad = Math.PI / 180, STEP = Sim.STEP, PULL = Sim.SLING.pull;
  const PILOTS = {};
  const ARCS = {};
  const arcs = (lv, k) => ARCS[lv.id + k] = ARCS[lv.id + k] || (() => { const L = []; for (let a = -30; a <= 84; a += .5) { const v = Sim.speedFor(k, PULL, lv), A = a * rad; L.push([a, Sim.path(lv, Sim.SLING.x, Sim.SLING.y, Math.cos(A) * v, Math.sin(A) * v, 4.5, 1 / 60, k)]); } return L; })();
  const kit = (s, na, nt) => {
    const U = {
      s, na, nt, jit: k => P.gauss() * (k === undefined ? 1 : k),
      rest: function* (secs) { const t = s.t + secs; while (s.t < t && !s.over) yield; },
      til: function* (f, secs = 30, late = 1) { const t = s.t + secs; while (!f() && s.t < t && !s.over) yield; if (late) { const w = s.t + Math.max(0, P.gauss() * nt * late); while (s.t < w && !s.over) yield; } return s.t < t; },
      quiet: function* (secs = .9) { const b = s.last; if (!b) return; while (!s.over && !b.dead && !(b.touchT >= 0 && s.t - b.touchT > secs) && s.t - b.born < 4.5) yield; if (b.dead) yield* U.rest(secs); },
      up: function* () { while (!s.over && !(s.canLaunch() && s.winT < 0)) { if (s.winT >= 0) return false; yield; } return !s.over; },
      go: function* (a, pow = 1, exact) { if (!(yield* U.up())) { yield; return null; } const A = (a + (exact ? 0 : P.gauss() * na)) * rad, d = PULL * pow; s.launch(-Math.cos(A) * d, -Math.sin(A) * d); yield; return s.last; },
      tap: () => { const b = s.last; if (b && !b.dead) s.tap(); },
      pos: b => b.body.getPosition(), out: id => { const o = s.all13.find(q => q.spec.id === id); return !o || o.out || o.dead; }, left: () => s.queue.length + (s.loaded ? 1 : 0),
      /* the flattest angle that passes f(t), t seconds from now: [angle, seconds, how far off] */
      lead: (f, o = {}) => { const k = s.loaded || s.level.q[0], near = o.near || .3; let best = null; for (const [a, Q] of arcs(s.level, k)) { if (o.from !== undefined && a < o.from || o.to !== undefined && a > o.to) continue; let d0 = 9, t0 = 0; for (let i = 0; i < Q.length; i += 2) { const t = (i / 2 + 1) / 60 + .11, [x, y] = f(t), d = Math.hypot(Q[i] - x, Q[i + 1] - y); if (d < d0) { d0 = d; t0 = t; } } if (d0 < near) { if (!best || d0 < best[2] - .02) best = [a, t0, d0]; else if (best && !o.any && a - best[0] > 6) break; } } return best; },
      /* one throw as it is written in the tests: angle:tap:pow */
      say: function* (t) { const [a, tap = '-', pow = '1'] = t.split(':'), b = yield* U.go(+a, +pow); if (!b || tap === '-' || tap === '') return b; const n = P.gauss() * nt; if (tap[0] === 'x') { const x = +tap.slice(1); yield* U.til(() => b.dead || U.pos(b).x >= x, 6, 1); } else if (tap[0] === 'l') { const w = +tap.slice(1) || 0; yield* U.til(() => b.dead || b.touchT >= 0 && s.t - b.touchT >= w, 6, 1); } else yield* U.til(() => b.dead || s.t - b.born >= +tap + n, 6, 0); if (!b.dead && s.last === b) s.tap(); return b; },
      table: function* (T, o = {}) { const n = {}; while (!s.over) { const who = Object.keys(T).find(k => !U.out(k)); if (!who) { yield; continue; } const L = T[who].split('|'), k = n[who] = (n[who] || 0) + 1; if (!(yield* U.up())) { yield; continue; } if (o.wait) yield* o.wait(who); yield* U.say(L[(k - 1) % L.length]); yield* U.quiet(o.quiet || 1.2); } }
    };
    return U;
  };
  /* one game */
  const fly = (id, seed, na, nt, o = {}) => { P.seed(seed); const lv0 = Lab.level(id), k = o.tough || +process.env.TOUGH || 1, lv = k === 1 ? lv0 : { ...lv0, tough: (lv0.tough || 1) * k }, s = new Sim(lv), U = kit(s, na, nt), F = PILOTS[id], g = F(s, s.m13 || {}, U); let n = 0, done = false; for (let i = 0; i < 24; i++) { s.step(); s.events.length = 0; } while (!s.over && n++ < 120 * 240) { if (!done) done = g.next().done; s.step(); if (o.say) for (const e of s.events) if (e.say) o.say(s, e); s.events.length = 0; } return s; };
  const rate = (id, n = 20, na = .8, nt = .05, seed = 100) => { let win = 0, star = 0, t = 0, sh = 0, sc = 0; const score = []; for (let i = 0; i < n; i++) { const s = fly(id, seed + i, na, nt); if (s.over === 'win') { win++; t += s.t; sh += s.shots; if (s.stars && s.stars() || s.m13 && s.m13.star && s.m13.star()) star++; score.push(s.score); } } score.sort((a, b) => a - b); return { win: win / n, star: star / n, t: win ? t / win : 0, shots: win ? sh / win : 0, low: score[0] || 0, mid: score[score.length >> 1] || 0, high: score[score.length - 1] || 0 }; };
  module.exports = { PILOTS, kit, fly, rate, rad };
  for (const f of ['pilots13_a.js', 'pilots13_b.js', 'pilots13_c.js', 'pilots13_d.js', 'pilots13_e.js', 'pilots13_f.js']) { try { require.resolve('./' + f); } catch (e) { continue; } require('./' + f)(PILOTS, { rad, P, Sim, STEP, PULL }); }
  if (require.main === module) { const [, , id, n, na, nt] = process.argv, L = id ? id.split(',') : Object.keys(PILOTS); for (const k of L) { if (!PILOTS[k]) { console.log(k, 'no pilot'); continue; } const r = rate(k, +n || 20, na === undefined ? .8 : +na, nt === undefined ? .05 : +nt); console.log(k.padEnd(5), 'won', String(Math.round(r.win * 100)).padStart(3) + '%', ' star', String(Math.round(r.star * 100)).padStart(3) + '%', ' throws', r.shots.toFixed(1), ' secs', (r.t / .66).toFixed(0), ' points', r.low, r.mid, r.high); } }
})();
