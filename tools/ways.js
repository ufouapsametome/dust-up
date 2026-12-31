/* node ways.js <code> [how many games] [how clumsy, 1.6]      (8.7)
   Every game the automated player wins by luck on one fort, as the throws it took, the shortest first. He aims well and understands nothing, so what turns up here is either a leak or a way in that nobody planned.
   A throw is written bunny:angle, then x and the strength if it was not a full pull, then +seconds since the throw before, then t and when he tapped. Try one again with an unsteady hand: node lab.js lines, once it stands beside the fort. */
const P = require('./player.js'), { level } = require('./lab.js'), { SLING } = require('../app/js/sim.js'); const [, , key, n = 300, shake = 1.6] = process.argv; if (!key) { console.log('which fort? For example: node ways.js a13'); process.exit(1); }
const lv = level(key), won = []; P.seed(4242);
for (let i = 0; i < +n; i++) {
  const g = P.play(lv, { shake: +shake, patient: i % 2 ? 5 : 0 }); if (!g.win) continue; const L = []; let last = 0;
  for (const e of g.log) {
    if (e[0] !== 'L') { L[L.length - 1] += 't' + ((e[1] - last) / 120).toFixed(2); continue; }
    const a = Math.atan2(-e[3], -e[2]) * 180 / Math.PI, p = Math.hypot(e[2], e[3]) / SLING.pull; L.push((lv.q[L.length] || '?') + ':' + a.toFixed(1) + (p < .97 ? 'x' + p.toFixed(2) : '') + (last ? '+' + ((e[1] - last) / 120).toFixed(1) : '')); last = e[1];
  }
  won.push(L);
}
won.sort((a, b) => a.length - b.length); console.log(`${key} ${lv.name}: won ${won.length} of ${n} by luck`); for (const L of won.slice(0, +process.env.N || 20)) console.log('   ' + L.join('  '));
