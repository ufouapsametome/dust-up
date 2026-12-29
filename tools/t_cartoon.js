/* node t_cartoon.js [--sweep]   a small rebound must not start the "!" all over again.
   Set APP to an earlier app folder to reproduce the old loop. --sweep tries 34 angles on each round of all 20 cartoons. */
const path = require('path'), app = path.resolve(process.env.APP || path.join(__dirname, '../app'));
const Sim = require(app + '/js/sim.js'), L = require(app + '/js/levels.js');
let good = 0, bad = 0;
function check(ok, title) { if (ok) good++; else bad++; console.log(ok ? 'ok  ' : 'FAIL', title); }
function watch(s, b, seconds) {
  const notes = [], hangs = [];
  while (s.t < seconds && !s.over && !b.dead) {
    s.step();
    for (const e of s.events) if (e.id === b.id) {
      if (e.e === 'notice') notes.push({ ...e, t: s.t });
      if (e.e === 'hang') hangs.push({ ...e, t: s.t });
    }
    s.events.length = 0;
  }
  return { notes, hangs };
}

/* Start just above a support, after the first collision. Try the floor and a mesa.
   Natural expiry takes 26 seconds, so waiting for it is not a fix. */
function bounce(k, h, vx = 0) {
  const lv = L.build({ id: 'demoBounce' + h, world: 14, cartoon: true, settle: 0, name: 'Bounce', q: 'fluff fluff',
    build(b) { if (h) b.prop('mesa', 9, 0, 3, h); b.bot('mini', 14, 0); } }, 0);
  const s = new Sim(lv);
  s.shots = 1;
  for (let i = 0; i < 30; i++) s.step();
  const b = s.spawnBunny(k, 9, h + Sim.BUNNY[k].r + .05, vx, .1);
  b.touchT = 0;
  return { b, ...watch(s, b, 4) };
}
for (const k of ['fluff', 'rerun', 'echo']) for (const h of [0, 3]) {
  const { b, notes, hangs } = bounce(k, h);
  check(b.dead && notes.length === 1 && hangs.length === 1, k + ' on ' + (h ? 'the mesa' : 'the floor') + ' settles after one !');
}
{
  const { notes, hangs } = bounce('fluff', 3, 2);
  check(notes.length > 1 && notes[1].x > 10.5 && notes[1].y > 2 && notes[1].t - hangs[1].t >= .59,
    'Fluff can still run on air for another 0.6 seconds off the end of the mesa');
}

/* Real throws. Count only this bunny, not a robot or the bowling ball beside her. */
if (process.argv.includes('--sweep')) {
  let cases = 0, loops = 0, most = 0;
  for (const d of L.defs.filter(d => d.cartoon)) for (const two of [false, true]) {
    const lv = two ? L.round2(d.id) : L.get(L.index(d.id));
    for (let a = -15; a <= 84; a += 3) {
      const r = a * Math.PI / 180, s = new Sim(lv), b = s.launch(-Math.cos(r) * Sim.SLING.pull, -Math.sin(r) * Sim.SLING.pull);
      const { notes } = watch(s, b, 27);
      cases++; most = Math.max(most, notes.length);
      if (notes.some((e, i) => i && Math.hypot(e.x - notes[i - 1].x, e.y - notes[i - 1].y) < .5)) {
        if (++loops <= 5) console.log(d.id + (two ? 'r' : ''), b.k, a, 'degrees,', notes.length, 'exclamations');
      }
    }
  }
  check(cases >= 1360 && !loops, cases + ' throws, ' + loops + ' repeat in place, most ! in one throw ' + most);
}
console.log(good, 'passed', bad, 'failed');
process.exitCode = bad ? 1 : 0;
