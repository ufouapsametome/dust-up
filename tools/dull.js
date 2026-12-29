/* node dull.js list [how many] [skip,these,codes]                    the dullest pairs first (Round 1 and Round 2 together), leaving out the showpieces, the bosses, the first level of every place (it introduces something and has to stay gentle) and whatever has been rebuilt as clockwork already.
                                                                     It reads survey/dull-0.json, which holds what a survey of the whole game found before the first batch. The rebuilding list uses this baseline. The 7.9 cartoon fix also changed some timings
   node dull.js run <out.json> <shard> <shards> [plays] [regex]      the survey itself: plays every fort and notes how easy it is and how much happens in it (about half an hour for the whole game on two processors).
                                                                     To see how a new fort compares: node dull.js run /tmp/new.json 0 1 40 "^(c11|k11)r?$" and then look into /tmp/new-0.json (s: 0 is a delight, 1 is a wall to throw things at)
   What makes a fort dull: it is won too often, a win takes one plain throw after another, robots go down only because somebody hit them, and there is nothing in it but posts, planks and robots. */
const fs = require('fs'), Sim = require('../app/js/sim.js'), L = require('../app/js/levels.js'), P = require('./player.js'); const [, , what, ...rest] = process.argv, [out, a, b, N = 40, only = '.'] = rest;
/* things that do something when they are touched, over and above falling over */
const GEARS = Object.fromEntries('cap tub flap spoon points cord aerial lemon ham stew pea pool globe battery cork domino pendulum steamer clew trunk needle load toymouse pit pane shake cherry'.split(' ').map(k => [k, 1]));          // what the clockwork runs on (gears.js). Add new parts here
const LIVE = o => o.k === 'kernel' || o.k === 'tnt' || o.k === 'superball' || o.k === 'bowling' || o.k === 'boulder' || o.k === 'pip' || o.k === 'window' || o.k === 'balloon' || o.k === 'magnet' || o.k === 'coil' || o.k === 'snowball' || o.k === 'keg' || o.k === 'arm' || o.k === 'rim' || o.k === 'cwheel' || o.k === 'wheel' || o.k === 'lintball' || o.gantry || o.weak || o.pin || o.orbit || Sim.SWITCH[o.style] || o.style === 'belt' || o.style === 'trap' || o.style === 'nail' || o.style === 'sponge' || o.style === 'puddle' || o.style === 'ramp' || GEARS[o.k];
function look(lv, seed, n) {
  P.seed(seed); const r = { n: 0, w: 0, one: 0, shots: 0, kos: 0, other: 0, chain: 0, big: 0, broke: 0 };
  for (; r.n < n; r.n++) {
    const g = P.play(lv, { shake: r.n % 4 ? 1.1 : 2 }), K = g.sim.kos || []; if (!g.win) continue; r.w++; r.shots += g.shots; if (g.shots === 1) r.one++; r.kos += K.length; r.broke += g.stat.total;
    r.other += K.filter(k => !['direct', 'slam', 'roll', 'swing', 'yank', 'zap', 'pull', 'sneeze', 'soaked'].includes(k.how)).length;                              // somebody or something else did it
    const by = {}; for (const k of K) (by[k.shot] = by[k.shot] || []).push(k.n / 120); let c = 0; for (const s in by) { const t = by[s]; if (t.length > 1) c = Math.max(c, Math.max(...t) - Math.min(...t)); } r.chain += c; r.big += g.stat.best;
  }
  const live = lv.items.filter(LIVE).length, kinds = new Set(lv.items.map(o => o.k + (o.style || ''))).size;
  return { p: +(r.w / r.n).toFixed(2), one: +(r.one / Math.max(1, r.w)).toFixed(2), shots: +(r.shots / Math.max(1, r.w)).toFixed(1), other: +(r.other / Math.max(1, r.kos)).toFixed(2), chain: +(r.chain / Math.max(1, r.w)).toFixed(2), big: +(r.big / Math.max(1, r.w)).toFixed(1), broke: +(r.broke / Math.max(1, r.w)).toFixed(1), live: live + (lv.ropes || []).length + (lv.pulleys || []).length, kinds, things: lv.items.length, bots: lv.bots.length, q: lv.q.length };
}
/* 0 is a delight, 1 is a wall to throw things at */
const clamp = v => Math.max(0, Math.min(1, v));
const score = r => .30 * clamp((r.p - .25) / .6) + .16 * clamp(1 - r.other / .6) + .14 * clamp(1 - r.chain / 2.2) + .16 * clamp(1 - r.live / 6) + .10 * clamp(1 - r.kinds / 8) + .08 * clamp(1 - (r.things - 4) / 18) + .06 * clamp((2.6 - r.shots) / 1.6);
if (what === 'run') {
  const file = out.replace('.json', `-${a}.json`), R = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : {}, re = new RegExp(only); let k = 0; const t0 = Date.now();
  L.defs.forEach((d, i) => { if (d.show) return; for (const two of [0, 1]) { const key = d.id + (two ? 'r' : ''); if (!re.test(key) || k++ % +b !== +a || R[key]) continue; R[key] = look(two ? L.round2(d.id) : L.get(i), 3100 + i * 7 + two, +N); if (Object.keys(R).length % 40 === 0) { fs.writeFileSync(file, JSON.stringify(R)); console.log(Object.keys(R).length, key, ((Date.now() - t0) / 1000).toFixed(0) + 's'); } } });
  fs.writeFileSync(file, JSON.stringify(R)); console.log('done', Object.keys(R).length, ((Date.now() - t0) / 1000).toFixed(0) + 's');
} else if (what === 'list') {
  const n = +rest[0] || 40, dir = __dirname + '/survey', R = Object.assign({}, ...fs.readdirSync(dir).filter(f => /^dull-\d+\.json$/.test(f)).map(f => JSON.parse(fs.readFileSync(dir + '/' + f)))), done = new Set([...Object.values(L.built).flat(), ...(rest[1] || '').split(',')]);
  const first = d => L.defs.find(x => x.world === d.world) === d, T = L.defs.filter(d => !d.show && !d.boss && !first(d) && !done.has(d.id) && R[d.id]).map(d => { const p = R[d.id], q = R[d.id + 'r'] || p; return { d, p, q, s: .6 * score(p) + .4 * score(q) }; }).sort((x, y) => y.s - x.s).slice(0, n);
  console.log('code  dull   place, number and name'.padEnd(56), 'hides  Round 1: won, by one bunny, robots downed by something else, live things, things | Round 2: the same'); for (const { d, p, q, s } of T) { const f = r => `${String(Math.round(r.p * 100)).padStart(3)}% ${String(Math.round(r.one * 100)).padStart(3)}% ${String(Math.round(r.other * 100)).padStart(3)}% ${String(r.live).padStart(2)} ${String(r.things).padStart(2)}`; console.log(d.id.padEnd(5), s.toFixed(2), ' ', `${L.WORLDS[d.world].name} ${L.defs.filter(x => x.world === d.world).indexOf(d) + 1}, ${d.name}`.padEnd(43), (L.get(L.index(d.id)).sock ? 'sock ' : '     '), f(p), '|', f(q)); }
}
module.exports = { look, score, LIVE };
