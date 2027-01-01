/* node epic_ways.js [epic] [round] [chapter] [-n 20] [-v]      plays the written ways through the epics, without a screen (the rules of an epic draw nothing).
   First exactly as written, then -n times with an unsteady hand: every point a little off, every moment a little late. Prints how often each chapter is won, how long it takes, and whether the hairy ball and the star come with it.
   The ways stand in each epic (ways), and each epic brings the player who knows how to read them (drive). Without a drive, a way is a list of strokes: [when, [x, y], [x, y], …]. */
'use strict';
const path = require('path'), A = process.argv.slice(2), opt = (k, d) => { const i = A.indexOf(k); return i < 0 ? d : A.splice(i, 2)[1]; }, N = +opt('-n', 20), V = A.includes('-v') && A.splice(A.indexOf('-v'), 1), J = process.env.APP || path.join(__dirname, '..', 'app');
globalThis.window = globalThis; require(J + '/js/epics.js'); const E = globalThis.Epics; for (const k of new Set(Object.values(E.HOME))) require(`${J}/js/epic_${k}.js`);
const api = new Proxy(E.api, { get: (o, k) => ['tone', 'puff', 'voice', 'chime', 'buzz', 'shake', 'say'].includes(k) ? () => {} : k === 'calm' ? false : o[k] });
const strokes = E.strokes;
function play(e, two, k, way, shaky, seed) {
  const r = E.api.rng(seed), off = () => shaky ? (r() + r() - 1) * (e.shaky || 7) : 0, late = () => shaky ? r() * .25 : 0, w = e.make(api, two), s = w.scene(k); if (s.begin) s.begin(); const go = (e.drive || strokes)(s, way, off, late, r); let t = 0; const most = e.most || 90;
  while (s.state === 'play' && t < most) { go(t); s.step(E.H); t += E.H; } return { state: s.state, t, ball: s.state === 'win' && s.ball(), star: s.state === 'win' && !!(s.star && s.star()), n: s.stat ? s.stat().n : '', why: s.why, s };
}
module.exports = { E, api, play };
if (require.main === module) {
  let bad = 0; for (const id in E.ALL) { const e = E.ALL[id]; if (A[0] && !new RegExp(A[0]).test(id)) continue; for (const two of [0, 1]) { if (A[1] && +A[1] !== two + 1) continue; for (let k = 0; k < 3; k++) { if (A[2] && +A[2] !== k + 1) continue;
    const L = e.ways[two ? 'two' : 'one'][k]; for (const [j, way] of (e.many ? L : [L]).entries()) { const p = play(e, two, k, way, false, 1); let w = 0, b = 0, st = 0, T = [], Y = {}; for (let i = 0; i < N; i++) { const q = play(e, two, k, way, true, 100 + i); if (q.state === 'win') { w++; T.push(q.t); if (q.ball) b++; if (q.star) st++; } else Y[q.why || q.state] = (Y[q.why || q.state] || 0) + 1; } T.sort((a, b) => a - b);
      const ok = p.state === 'win' && (!N || w / N >= .75); if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'LOOK'} ${id.padEnd(6)} round ${two + 1} chapter ${k + 1}${e.many ? ' way ' + (j + 1) : ''}: written ${p.state} in ${p.t.toFixed(1)}s, ${p.n}${p.ball ? ' ball' : ''}${p.star ? ' star' : ''}${N ? ` | shaky ${w}/${N} won, ${b} ball, ${st} star, ${T.length ? T[T.length >> 1].toFixed(1) + 's' : ''}` : ''}${p.state === 'lose' ? ' | ' + p.why : ''}`); for (const y in Y) console.log(`         lost ${Y[y]} times: ${y}`); if (V) console.log(Object.fromEntries(Object.entries(p.s).filter(([, v]) => typeof v === 'number' || typeof v === 'string'))); } } } }
  for (const id in E.ALL) { const e = E.ALL[id]; if (!e.stars || A[0] && !new RegExp(A[0]).test(id) || A[2]) continue; for (const two of [0, 1]) { const q = e.stars[two ? 'two' : 'one']; if (!q || A[1] && +A[1] !== two + 1) continue; const p = play(e, two, q[0], q[1], false, 1); if (!p.star) bad++; console.log(`${p.star ? 'ok  ' : 'LOOK'} ${id.padEnd(6)} round ${two + 1}, the star: ${p.state} in ${p.t.toFixed(1)}s, ${p.n}${p.star ? ' star' : ' NO STAR'}${V ? ' ' + JSON.stringify(Object.fromEntries(Object.entries(p.s).filter(([, v]) => typeof v === 'number'))) : ''}`); } }
  console.log(bad ? `${bad} to look into` : 'all ways work'); process.exit(bad ? 1 : 0);
}
