/* An automated player: picks something to throw at, works out an arc that gets there, adds a little shake, and taps when it looks useful.
   P.play(level, {shake, eye}) -> {win, shots, score, log, stat, sim} */
const Sim = require('../app/js/sim.js'); require('../app/js/tricks.js');
const { STEP, SLING, BUNNY, BOT, KIND } = Sim;
let s0 = 1; const rnd = () => { s0 = (s0 + 0x6D2B79F5) | 0; let t = Math.imul(s0 ^ s0 >>> 15, 1 | s0); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.283185 * rnd());
const pick = a => a[Math.floor(rnd() * a.length)];
const SW = new Set(['switch', 'faucet', 'pause', 'buzzer', 'cloud', 'poles', 'cannon', 'ignite', 'bell', 'tome', 'lights7', 'brake7', 'hammer7']);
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
  if (sim.post) for (const o of sim.post.mains) o.main.xs.forEach((x, i) => { if (!o.main.men[i] && !o.main.plug[i]) T.push([x, o.main.y + .6, 3, null, 'hole']); });
  return T;
}
const ideas5 = (lv, kind) => /^sh\d/.test(lv.id) && (typeof process === 'undefined' || process.env.IDEAS !== '0') ? (lv.lines || []).filter(l => !/does not work/.test(l[0])).flatMap(l => l.slice(1)).filter(t => t.startsWith(kind + ':')) : [];
function choose(sim, lv, o) {
  const I5 = ideas5(lv, sim.loaded); if (I5.length && rnd() < .5) { const [, a0, tap = '-', pow = '1', wait] = pick(I5).split(':'), a = +a0 * Math.PI / 180 + gauss() * (o.shake || 1.1) * Math.PI / 180 * .5, d = SLING.pull * pow, v = tap === '-' ? null : tap[0] === 'x' ? { x5: +tap.slice(1) } : tap[0] === 'l' ? { land: +tap.slice(1) } : tap[0] === 's' ? { stuck: +tap.slice(1) } : { at: +tap }; return { dx: -Math.cos(a) * d, dy: -Math.sin(a) * d, t: [15, 2, 1, null, 'x'], when: 1, a, pl5: v, wait5: +wait || 0 }; }
  const T = targets(sim), kind = sim.loaded; let sum = 0; for (const t of T) sum += t[2]; let q = rnd() * sum, t = T[0]; for (const x of T) { q -= x[2]; if (q <= 0) { t = x; break; } }
  if (!t) t = [15, 2, 1, null, 'x'];
  const over = kind === 'clod' && rnd() < .45 ? 2.2 : kind === 'quickie' && rnd() < .5 ? .8 + rnd() * 3.2 : kind === 'turnip' && rnd() < .3 ? 1.6 : kind === 'scooter' && rnd() < .8 ? 2 + rnd() * 3 : 0;               // aim above, then slam down
  const ty = t[1] + over, full = rnd() < .8, d = full ? SLING.pull : SLING.pull * (.55 + .45 * rnd()), C = [];
  let was = null; for (let a = -.42; a < 1.42; a += .03) { const r = arc(lv, kind, a, d, t[0], ty); C.push([r[0], a, r[1]]); }
  const good = C.filter((c, i) => (!i || C[i - 1][0] >= c[0]) && (i === C.length - 1 || C[i + 1][0] >= c[0]) && c[0] < 1.6); let c = good.length ? pick(good) : C.reduce((p, q) => p[0] < q[0] ? p : q);
  let best = c; for (let a = c[1] - .03; a <= c[1] + .03; a += .006) { const r = arc(lv, kind, a, d, t[0], ty); if (r[0] < best[0]) best = [r[0], a, r[1]]; }
  const a = best[1] + gauss() * (o.shake || 1.1) * Math.PI / 180 * .5, dd = Math.min(SLING.pull, d * (1 + gauss() * .012)); return { dx: -Math.cos(a) * dd, dy: -Math.sin(a) * dd, t, when: best[2], a };
}
/* is now a good moment to tap? */
function tapPlan(kind, ch) {
  if (ch.pl5 !== undefined) return ch.pl5;                                                       // an idea says when to tap as well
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
    case 'snacky': return r < .9 ? { munch: 1.4 + rnd() * 1.6, keep: rnd() < .55 } : null;
    case 'scooter': return r < .85 ? { above: 1 } : { land: .2 };
    case 'quickie': return r < .4 ? { above: 1 } : r < .7 ? { at: Math.max(.08, e * (.35 + rnd() * .75)) } : r < .88 ? { land: rnd() * .5 } : null;       // RECTALL
    case 'rebound': return r < .55 ? { at: Math.max(.08, e * (.4 + rnd() * .8)) } : r < .75 ? { land: rnd() * .4 } : null;
    default: return null;
  }
}
function want(sim, pl, b, ch) {
  if (b.lift9 && !b.used) return !!sim.active() && sim.t - b.lift9 > .3 + b.id % 6 * .3;                                       // RECTALL 2: floating in the elevator
  if (b.rubT > 0 && !b.used) return !!sim.active() && sim.t - b.rubT > .1 + b.id % 5 * .04;                                   // RECTALL: Fupa gave her tap back
  if (!pl || !sim.active()) return false; const p = b.body.getPosition(), age = sim.t - b.born, t = ch.t; let tx = t[0], ty = t[1]; if (t[3] && t[3].body && !t[3].dead) { const q = t[3].body.getPosition(); tx = q.x; ty = q.y; }
  if (pl.x5 !== undefined) return p.x >= pl.x5; if (pl.at !== undefined) return age >= pl.at; if (pl.stuck !== undefined) return b.stuck && sim.t - b.stuck.t > pl.stuck; if (pl.land !== undefined) return b.touchT >= 0 && sim.t - b.touchT > pl.land;
  if (pl.munch) { const over = o => !o.out && !o.dead && Math.abs(o.x - p.x) < .42 && o.y < p.y - 1.2; if (b.trick === 'float7') return sim.bots.some(over) && sim.t - b.floatT > .5 || sim.t - b.floatT > 5; if (b.belly7 === 'ball' && pl.keep) return false; return Math.hypot(p.x - tx, p.y - ty) < pl.munch + (b.belly7 === 'beans' ? 4 : 0) && t[3] !== null && !(t[3] && t[3].k === 'parcel') || b.touchT >= 0 && sim.t - b.touchT > .15 && !!b.belly7; }          // Muncher: drop out of the sky over somebody, let one rip on the way in, hold on to a ball now and then
  if (pl.near !== undefined) { const d = Math.hypot(p.x - tx, p.y - ty); if (d < pl.near) return true; return b.touchT >= 0 && sim.t - b.touchT > .15; }
  if (pl.above) { const v = b.body.getLinearVelocity(); return p.y > ty + .5 && Math.abs(p.x + v.x * .05 - tx) < .45 || b.touchT >= 0 && sim.t - b.touchT > .1; }
  return false;
}
function play(lv, o = {}) {
  const sim = new Sim(lv); let nx5 = null; let ch = null, pl = null, b = null, guard = 0, idle = .9;
  while (!sim.over && guard++ < 120 * 90) {
    if (sim.canLaunch() && sim.winT < 0 && (!b || b.dead || b.touchT >= 0 && sim.t - b.touchT > (o.wait === undefined ? idle : o.wait) || sim.t - b.born > 4 + (o.patient ? idle : 0))) { if (!nx5) { if (o.patient) idle = .5 + rnd() * o.patient; nx5 = choose(sim, sim.level, o); nx5.from5 = sim.t; } if (nx5.wait5 && sim.t - nx5.from5 < nx5.wait5) { sim.step(); sim.events.length = 0; if (o.each) o.each(sim); continue; } ch = nx5; nx5 = null; b = sim.launch(ch.dx, ch.dy); pl = tapPlan(b.k, ch); }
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
    if (free) { if (!left) return sim; left--; ch = choose(sim, sim.level, o); b = sim.launch(ch.dx, ch.dy); if (!b) return sim; pl = tapPlan(b.k, ch); }
    else if (b && !b.dead && ch && want(sim, pl, b, ch)) { sim.tap(); pl = null; }
    sim.step(); sim.events.length = 0;
  }
  return sim;
}
/* the same throws again */
function replay(lv, log) { const sim = new Sim(lv), L = log.slice(); let g = 0; while (!sim.over && g++ < 120 * 120) { while (L.length && L[0][1] <= sim.n) { const e = L.shift(); if (e[0] === 'L') sim.launch(e[2], e[3]); else if (e[0] === 'T') sim.tap(); } sim.step(); sim.events.length = 0; } return sim; }
module.exports = { play, cont, replay, seed: n => { s0 = n | 0; }, rnd, gauss, targets, arc };
