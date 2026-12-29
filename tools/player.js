/* An automated player: picks something to throw at, works out an arc that gets there, adds a little shake, and taps when it looks useful.
   P.play(level, {shake, eye}) -> {win, shots, score, log, stat, sim} */
const Sim = require('../app/js/sim.js'); require('../app/js/tricks.js');
const { STEP, SLING, BUNNY, BOT, KIND } = Sim;
let s0 = 1; const rnd = () => { s0 = (s0 + 0x6D2B79F5) | 0; let t = Math.imul(s0 ^ s0 >>> 15, 1 | s0); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.283185 * rnd());
const pick = a => a[Math.floor(rnd() * a.length)];
const SW = new Set(['switch', 'faucet', 'pause', 'buzzer', 'cloud', 'poles', 'cannon', 'ignite', 'bell', 'tome']);
/* where a throw at this angle and strength passes: [closest distance to the target, when] */
function arc(lv, kind, a, d, tx, ty, R) {
  const v = Sim.speedFor(kind, d, lv), dx = -Math.cos(a) * d, dy = -Math.sin(a) * d;
  const pts = Sim.path(lv, SLING.x, SLING.y, Math.cos(a) * v, Math.sin(a) * v, lv.planets || lv.g ? 4.5 : 3.4, 0.05, kind);
  let best = 99, bi = 0; for (let i = 0; i < pts.length; i += 2) { const q = Math.hypot(pts[i] - tx, pts[i + 1] - ty); if (q < best) { best = q; bi = i; } }
  return [best, bi / 2 * 0.05, dx, dy, pts];
}
function targets(sim) {
  const T = []; for (const b of sim.bots) if (!b.out) { const p = b.body.getPosition(); T.push([p.x, p.y, 5, b, 'bot']); }
  const up = T.slice();
  for (const o of sim.items) {
    if (o.dead) continue; const p = o.body.getPosition(); const near = up.some(t => Math.hypot(t[0] - p.x, t[1] - p.y) < 3.2);
    if (o.spec.key) T.push([p.x, p.y, 5, o, 'key']); else if (o.spec.aim) { const q = o.spec.at2 ? o.body.getWorldPoint({ x: o.spec.at2[0], y: o.spec.at2[1] }) : p; T.push([q.x, q.y, o.spec.aim * 2, o.spec.at2 ? null : o, 'aim']); } else if (o.k === 'balloon') T.push([p.x, p.y, 3, o, 'balloon']); else if (o.k === 'rim' && o.driven) T.push([p.x, p.y, 6, o, 'hub']); else if (o.k === 'tnt' || o.k === 'dam') T.push([p.x, p.y, 3.5, o, 'bang']); else if (sim.vent && sim.vent.plug === o && !sim.vent.on) T.push([p.x, p.y, 5, o, 'plug']); else if (o.weak) T.push([p.x, p.y, 3, o, 'weak']); else if (o.k === 'dock' || o.k === 'satellite') T.push([p.x, p.y, 2.5, o, 'dock']); else if (o.k === 'plug') T.push([p.x, p.y, 5, o, 'plug']); else if (o.k === 'window') T.push([p.x, p.y, 3, o, 'window']);
    else if (o.sw && SW.has(o.style) && !o.down) T.push([p.x, p.y, 3, o, 'switch']); else if (o.k === 'pip' && !o.sprung) T.push([p.x, p.y, 2, o, 'seed']); else if (!o.fixed && !o.still && near) T.push([p.x, p.y, 0.5, o, 'item']); else if (o.k === 'superball' || o.k === 'bowling' || o.k === 'boulder' || o.k === 'kernel') T.push([p.x, p.y, 1, o, 'ball']);
  }
  for (const r of sim.ropes || []) if (!r.cut) T.push([(r.a[0] + (r.x || r.a[0])) / 2, (r.a[1] + (r.y || r.a[1] - 1)) / 2, r.key ? 5 : 1, r, 'rope']);
  return T;
}
function choose(sim, lv, o) {
  const T = targets(sim), kind = sim.loaded; let sum = 0; for (const t of T) sum += t[2]; let q = rnd() * sum, t = T[0]; for (const x of T) { q -= x[2]; if (q <= 0) { t = x; break; } }
  if (!t) t = [15, 2, 1, null, 'x'];
  const over = kind === 'clod' && rnd() < .45 ? 2.2 : kind === 'turnip' && rnd() < .3 ? 1.6 : 0;               // aim above, then slam down
  const ty = t[1] + over, full = rnd() < .8, d = full ? SLING.pull : SLING.pull * (.55 + .45 * rnd()), C = [];
  let was = null; for (let a = -.42; a < 1.42; a += .03) { const r = arc(lv, kind, a, d, t[0], ty); C.push([r[0], a, r[1]]); }
  const good = C.filter((c, i) => (!i || C[i - 1][0] >= c[0]) && (i === C.length - 1 || C[i + 1][0] >= c[0]) && c[0] < 1.6); let c = good.length ? pick(good) : C.reduce((p, q) => p[0] < q[0] ? p : q);
  let best = c; for (let a = c[1] - .03; a <= c[1] + .03; a += .006) { const r = arc(lv, kind, a, d, t[0], ty); if (r[0] < best[0]) best = [r[0], a, r[1]]; }
  const a = best[1] + gauss() * (o.shake || 1.1) * Math.PI / 180 * .5, dd = Math.min(SLING.pull, d * (1 + gauss() * .012)); return { dx: -Math.cos(a) * dd, dy: -Math.sin(a) * dd, t, when: best[2], a };
}
/* is now a good moment to tap? */
function tapPlan(kind, ch) {
  const e = ch.when, r = rnd(); switch (kind) {
    case 'fluff': return r < .35 ? { at: e * (.3 + rnd() * .6) } : r < .6 ? { land: .1 + rnd() * .5 } : null;
    case 'clod': return r < .75 ? { above: 1 } : r < .9 ? { land: .2 } : null;
    case 'achoo': return { near: 1.5 + rnd() * .8 };
    case 'zip': return { near: 1.6 + rnd() * 1.2 };
    case 'shimmer': return r < .85 ? { at: Math.max(.08, e * (.2 + rnd() * .65)) } : null;
    case 'tacky': return { stuck: .1 + rnd() * .5 };
    case 'pocket': return { near: 1.2 + rnd() * 1.4 };
    case 'squelch': return r < .8 ? { near: 2 + rnd() * 2.5 } : null;
    case 'rerun': return r < .5 ? { at: .1 + rnd() * Math.max(.2, e * .8) } : r < .92 ? { land: rnd() * 1.6 } : null;                // the second run leaves the moment you tap
    case 'turnip': return r < .85 ? { above: 1 } : null;
    case 'polly': return { near: 1.5 + rnd() * 2 };
    default: return null;
  }
}
function want(sim, pl, b, ch) {
  if (!pl || !sim.active()) return false; const p = b.body.getPosition(), age = sim.t - b.born, t = ch.t; let tx = t[0], ty = t[1]; if (t[3] && t[3].body && !t[3].dead) { const q = t[3].body.getPosition(); tx = q.x; ty = q.y; }
  if (pl.at !== undefined) return age >= pl.at; if (pl.stuck !== undefined) return b.stuck && sim.t - b.stuck.t > pl.stuck; if (pl.land !== undefined) return b.touchT >= 0 && sim.t - b.touchT > pl.land;
  if (pl.near !== undefined) { const d = Math.hypot(p.x - tx, p.y - ty); if (d < pl.near) return true; return b.touchT >= 0 && sim.t - b.touchT > .15; }
  if (pl.above) { const v = b.body.getLinearVelocity(); return p.y > ty + .5 && Math.abs(p.x + v.x * .05 - tx) < .45 || b.touchT >= 0 && sim.t - b.touchT > .1; }
  return false;
}
function play(lv, o = {}) {
  const sim = new Sim(lv); let ch = null, pl = null, b = null, guard = 0;
  while (!sim.over && guard++ < 120 * 90) {
    if (sim.canLaunch() && sim.winT < 0 && (!b || b.dead || b.touchT >= 0 && sim.t - b.touchT > (o.wait === undefined ? .9 : o.wait) || sim.t - b.born > 4)) { ch = choose(sim, lv, o); b = sim.launch(ch.dx, ch.dy); pl = tapPlan(b.k, ch); }
    else if (b && !b.dead && want(sim, pl, b, ch)) { sim.tap(); pl = null; }
    sim.step(); sim.events.length = 0; if (o.each) o.each(sim);
  }
  return { win: sim.over === 'win', over: sim.over, shots: sim.shots, score: sim.score, log: sim.log, stat: sim.stat, sim, t: sim.t };
}
/* carry on from wherever this game is, for so many throws, until it is time for the next one */
function cont(sim, lv, o = {}) {
  let ch = null, pl = null, b = sim.last, guard = 0, left = o.shots || 1, thrown = false;
  while (!sim.over && guard++ < 120 * 40) {
    const free = sim.canLaunch() && sim.winT < 0 && (!b || b.dead || b.touchT >= 0 && sim.t - b.touchT > .9 || sim.t - b.born > 4);
    if (free) { if (!left) return sim; left--; ch = choose(sim, lv, o); b = sim.launch(ch.dx, ch.dy); if (!b) return sim; pl = tapPlan(b.k, ch); }
    else if (b && !b.dead && ch && want(sim, pl, b, ch)) { sim.tap(); pl = null; }
    sim.step(); sim.events.length = 0;
  }
  return sim;
}
/* the same throws again */
function replay(lv, log) { const sim = new Sim(lv), L = log.slice(); let g = 0; while (!sim.over && g++ < 120 * 120) { while (L.length && L[0][1] <= sim.n) { const e = L.shift(); if (e[0] === 'L') sim.launch(e[2], e[3]); else if (e[0] === 'T') sim.tap(); } sim.step(); sim.events.length = 0; } return sim; }
module.exports = { play, cont, replay, seed: n => { s0 = n | 0; }, rnd, gauss, targets, arc };
