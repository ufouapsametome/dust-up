/* node survey.js <out.json> <shard> <shards> [plays] [regex]   every level, both rounds: does the fort stand still, and how often does the automated player win? */
const fs = require('fs'), Sim = require('../app/js/sim.js'), L = require('../app/js/levels.js'), P = require('./player.js'); const [, , out, a, b, N = 40, only = '.'] = process.argv;
const R = {}; const re = new RegExp(only);
function idle(lv) {                      // nobody throws anything for ten seconds, everything awake
  const s = new Sim(lv); const p0 = s.items.map(o => [o, o.body.getPosition().x, o.body.getPosition().y, o.body.getAngle()]), q0 = s.bots.map(o => [o, o.body.getPosition().x, o.body.getPosition().y]), n = s.items.length; let ko = 0, first = null;
  for (const l of [s.items, s.bots]) for (const o of l) if (!o.fixed && !o.still && !o.pin) o.body.setAwake(true);
  for (let i = 0; i < 120 * 10; i++) { s.step(); for (const e of s.events) { if (e.e === 'out') { ko++; first = first || 'robot out at ' + s.t.toFixed(1); } if (e.e === 'break') first = first || e.o.k + ' broke at ' + s.t.toFixed(1); } s.events.length = 0; }
  let mv = 0, who = ''; for (const [o, x, y, r] of p0) { if (o.dead || o.fixed || o.still) continue; const p = o.body.getPosition(), d = Math.hypot(p.x - x, p.y - y); if (d > mv) { mv = d; who = o.k; } } for (const [o, x, y] of q0) { if (o.dead || o.home || o.roam) continue; const p = o.body.getPosition(), d = Math.hypot(p.x - x, p.y - y); if (d > mv) { mv = d; who = o.k; } }
  return { ko, lost: n - s.items.length, mv: +mv.toFixed(2), who, first };
}
/* anything overlapping badly at the start? */
let k = 0; const t0 = Date.now();
L.defs.forEach((d, i) => { for (const two of [0, 1]) { if (k++ % +b !== +a || !re.test(d.id)) continue; const key = d.id + (two ? 'r' : ''); let lv; try { lv = two ? L.round2(d.id) : L.get(i); } catch (e) { R[key] = { err: e.message }; continue; }
  let r; try { r = idle(lv); } catch (e) { r = { err: 'idle ' + e.message }; } P.seed(4001 + i * 17 + two); let w = 0, n = 0, best = null, sh = 99, bad = 0; const sc = []; while (n < +N || !w && n < +N * 8) { n++; let g; try { g = P.play(lv); } catch (e) { bad++; if (bad === 1) r.perr = e.message + ' ' + (e.stack || '').split('\n')[1]; if (bad > 5) break; continue; } if (!g.over) r.hung = (r.hung || 0) + 1; if (g.win) { w++; sc.push(g.score); if (g.shots < sh) { sh = g.shots; best = g.log; } } }
  sc.sort((x, y) => x - y); const G = two ? (L.DATA.GOALS2 || {})[d.id] : L.goal(d.id), C = two ? (L.DATA.CHAL2 || {})[d.id] : (L.DATA.CHAL || {})[d.id];
  R[key] = { ...r, n, w, p: Math.round(100 * w / n), q: lv.q.join(' '), tough: lv.tough, bots: lv.bots.length, min: sh, best, med: sc[sc.length >> 1] || 0, max: sc[sc.length - 1] || 0, goals: G, three: sc.filter(x => x >= G[1]).length, two: sc.filter(x => x >= G[0]).length, chal: C };
  if (Object.keys(R).length % 20 === 0) { fs.writeFileSync(out.replace('.json', `-${a}.json`), JSON.stringify(R)); console.log(Object.keys(R).length, key, ((Date.now() - t0) / 1000).toFixed(0) + 's'); } } });
fs.writeFileSync(out.replace('.json', `-${a}.json`), JSON.stringify(R)); console.log('done', a, ((Date.now() - t0) / 1000).toFixed(0) + 's');
