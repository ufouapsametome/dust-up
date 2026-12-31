/* node t_cartoon.js [--sweep]   Saturday Smut: one beat to a fall (9.0).
   Whatever loses its footing hangs in the air once, notices, and falls. It must not start hanging again because it brushed against something on its way down, or because it bounced:
   the next beat comes only after it has stood still on something for .4 of a second (a ball may roll, and a bunny only has to run on it for .2).
   Set APP to an earlier app folder to see how it used to be: up to sixteen beats to a fall. --sweep tries 34 angles on each round of all 20 levels. */
const path = require('path'), app = path.resolve(process.env.APP || path.join(__dirname, '../app'));
const Sim = require(app + '/js/sim.js'), L = require(app + '/js/levels.js');
let good = 0, bad = 0;
function check(ok, title) { if (ok) good++; else bad++; console.log(ok ? 'ok  ' : 'FAIL', title); }
const room = (name, build, q = 'fluff fluff') => L.build({ id: 'demoBeat', world: 14, cartoon: true, settle: 0, name, q, build }, 0);
/* every beat (hang) and every "!" (notice) of whatever is being watched, until it is over */
function watch(s, seconds, mine = () => true) {
  const notes = [], hangs = [];
  while (s.t < seconds && !s.over) { s.step(); for (const e of s.events) if (mine(e)) { if (e.e === 'notice') notes.push({ ...e, t: s.t }); if (e.e === 'hang') hangs.push({ ...e, t: s.t }); } s.events.length = 0; }
  return { notes, hangs };
}
const settle = s => { s.shots = 1; for (let i = 0; i < 30; i++) s.step(); s.events.length = 0; };

/* a bunny who lands and bounces a little */
function drop(k, build, x, y, vx = 0) { const s = new Sim(room('Bounce', build)); settle(s); const b = s.spawnBunny(k, x, y + Sim.BUNNY[k].r + .05, vx, .1); b.touchT = 0; return { b, ...watch(s, 5, e => e.id === b.id) }; }
for (const k of ['fluff', 'rerun', 'echo']) for (const h of [0, 3]) { const { b, notes, hangs } = drop(k, b => { if (h) b.prop('mesa', 9, 0, 3, h); b.bot('mini', 14, 0); }, 9, h); check(b.dead && !notes.length && !hangs.length, k + ' bounces on ' + (h ? 'a mesa' : 'the floor') + ' without stopping to stare'); }

/* one who runs off the edge, and one who runs off two */
{ const { notes, hangs } = drop('fluff', b => { b.prop('mesa', 9, 0, 3, 3); b.bot('mini', 20, 0); }, 9, 3, 2.4); check(notes.length === 1 && notes[0].x > 10.5 && notes[0].y > 2 && notes[0].t - hangs[0].t >= .55, 'Fluff runs on air for .6 of a second off the end of a mesa, and falls once'); }
{ const { notes, hangs } = drop('fluff', b => { b.prop('mesa', 9, 0, 3, 3); b.prop('mesa', 14.2, 0, 5, 3); b.bot('mini', 24, 0); }, 9, 3, 5); check(hangs.length === 2 && hangs[1].x > 16.5 && notes.length && notes[notes.length - 1].x > 17.5, 'Fluff runs across a gap, along the next mesa, and off the end of that one as well'); }

/* a crate sent tumbling down a flight of steps: once off the top it knows there is nothing underneath, however often it knocks against a step on the way */
for (const k of ['crate', 'anvil', 'spool']) {
  const s = new Sim(room('Stairs', b => { for (let i = 0; i < 6; i++) b.prop('mesa', 9 + i * .8, 0, .8, 5.4 - i * .9); b.put(k, 9, 5.4); b.bot('mini', 22, 0); })), o = s.items.find(q => q.k === k); s.shots = 1; o.body.setAwake(true); o.body.setLinearVelocity({ x: 4.5, y: 0 }); const { hangs } = watch(s, 9, e => e.id === o.id);
  check(hangs.length >= 1 && hangs.length <= 2 && o.body.getPosition().y < 2.5, `${k} tumbling down six steps stops in midair ${hangs.length} time${hangs.length === 1 ? '' : 's'}`);
}

/* Real throws. Nothing may hang again before it has had its feet on something for a moment */
if (process.argv.includes('--sweep')) {
  let cases = 0, soon = 0, falls = 0, again = 0;
  for (const d of L.defs.filter(d => d.cartoon)) for (const two of [false, true]) {
    const lv = two ? L.round2(d.id) : L.get(L.index(d.id));
    for (let a = -15; a <= 84; a += 3) {
      const r = a * Math.PI / 180, s = new Sim(lv), last = new Map(); s.launch(-Math.cos(r) * Sim.SLING.pull, -Math.sin(r) * Sim.SLING.pull); const { notes, hangs } = watch(s, 27); cases++;
      for (const e of [...notes.map(e => [e, 1]), ...hangs.map(e => [e, 0])].sort((p, q) => p[0].t - q[0].t)) { if (e[1]) { last.set(e[0].id, e[0].t); continue; } falls++; if (!last.has(e[0].id)) continue; const gap = e[0].t - last.get(e[0].id); if (gap < 3) again++; if (gap < .19) { if (++soon <= 5) console.log(d.id + (two ? 'r' : ''), a, 'degrees, number', e[0].id, 'hangs again after', gap.toFixed(2)); } }
    }
  }
  check(cases >= 1360 && !soon, `${cases} throws, ${falls} beats, ${soon} taken again on the way down, ${again} by something that had come to rest in between`);
  check(again < falls * .25, 'and few of them are second beats: ' + (100 * again / falls).toFixed(0) + '%');
}
console.log(good, 'passed', bad, 'failed');
process.exitCode = bad ? 1 : 0;
