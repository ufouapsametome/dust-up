/* node stuck.js [which] [-n 20] [-app <another app folder>] [-soon 30]      does every lost game come to its end? (10.1)
   Somebody throws anywhere and taps whenever, in both rounds of every level, and then nobody touches anything any more. The game has to say that it is over, by itself and before anybody gets bored.
   which: a pattern for the codes, "^tr" or "^(dss9|tr57)r?$". -n: how many games in each. -app: play them in another version. -soon: seconds after the last throw that count as slow.
   It says which levels never ended (and what they were waiting for, if -why is there), and which took long. 1452 rounds, 6 games each: about 40 minutes on two processors. */
const path = require('path'), { Worker, isMainThread, parentPort, workerData } = require('worker_threads'), os = require('os'), A = process.argv.slice(2), flag = (k, d) => { const i = A.indexOf(k); return i < 0 ? d : A[i + 1]; };
if (isMainThread) {
  const app = path.resolve(flag('-app', path.join(__dirname, '..', 'app'))), n = +flag('-n', 20), soon = +flag('-soon', 30), re = new RegExp(A[0] && A[0][0] !== '-' ? A[0] : '.'), L = require(path.join(app, 'js', 'levels.js')), keys = L.defs.flatMap(d => d.bonus13 ? [d.id] : [d.id, d.id + 'r']).filter(k => re.test(k)), T0 = Date.now(), R = []; let at = 0, up = Math.min(os.cpus().length, keys.length) || 0;
  if (!keys.length) { console.log('no level by that name'); process.exit(1); }
  const end = () => { const never = R.filter(r => r.never), slow = R.filter(r => !r.never && r.longest > soon).sort((a, b) => b.longest - a.longest); for (const r of never.sort((a, b) => b.never - a.never)) console.log(`NEVER ${r.key.padEnd(7)} ${r.never} of ${n}  first with seed ${r.seed}`); for (const r of slow) console.log(`slow  ${r.key.padEnd(7)} up to ${r.longest.toFixed(0)} s after the last throw`); const w = R.map(r => r.longest).sort((a, b) => a - b); console.log(`${R.length} rounds, ${n} games each, ${R.reduce((t, r) => t + r.wins, 0)} won by luck; ${never.length} with a game that never ended; ${slow.length} that took more than ${soon} seconds  (${Math.round((Date.now() - T0) / 1000)} s)`); process.exit(never.length ? 1 : 0); };
  for (let i = up; i > 0; i--) { const w = new Worker(__filename, { workerData: { app, n } }); w.on('error', e => { console.log('FAIL', e.stack); process.exit(1); }); w.on('message', m => { if (m.key) R.push(m); if (at < keys.length) w.postMessage(keys[at++]); else { w.terminate(); if (!--up) end(); } }); }
} else {
  const { app, n } = workerData, Sim = require(path.join(app, 'js', 'sim.js')), L = require(path.join(app, 'js', 'levels.js'));
  const dice = s0 => () => { s0 = (s0 + 0x6D2B79F5) | 0; let t = Math.imul(s0 ^ s0 >>> 15, 1 | s0); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const LIMIT = 150;          // seconds after the last throw. Nothing in the game takes that long (the pinball table of the bonus levels is over when the ball is)
  parentPort.on('message', key => {
    const two = L.index(key) < 0; let never = 0, seed = null, longest = 0, wins = 0;
    for (let i = 0; i < n; i++) {
      const r = dice(i * 7919 + 77), s = new Sim(two ? L.round2(key.slice(0, -1)) : L.get(L.index(key))); let tap = null, next = .3, last = 0;
      while (!s.over && s.t - last < LIMIT) {
        if (s.canLaunch() && s.winT < 0 && s.t > next) { const a = (-12 + r() * 92) * Math.PI / 180, p = Sim.SLING.pull * (r() < .7 ? 1 : .5 + r() * .5); s.launch(-Math.cos(a) * p, -Math.sin(a) * p); last = s.t; tap = r() < .6 ? s.t + .2 + r() * 1.6 : null; next = s.t + .6 + r() * 1.5; }
        if (tap && s.t > tap) { const b = s.last; if (b && !b.dead) s.tap(); tap = r() < .3 ? s.t + .2 + r() : null; } s.step(); s.events.length = 0;
      }
      if (!s.over) { never++; if (seed === null) seed = i; } else longest = Math.max(longest, s.t - last); if (s.over === 'win') wins++;
    }
    parentPort.postMessage({ key, never, seed, longest, wins });
  });
  parentPort.postMessage({});
}
