/* in-page helpers: play a level again from a list of throws and taps, through the game's own clock */
module.exports = () => { window.T = {
  drive(log, max = 120 * 60) { const L = log.slice(), D = Dust; let g = 0; const dt = Sim.STEP / D.pace / [.8, 1, 1.25][D.opt.pace] * 1.0000001; while (g++ < max) { const s = D.sim; if (!s || document.getElementById('shade').hidden === false && D.screen === 'play') break; while (L.length && L[0][1] <= s.n) { const e = L.shift(); if (e[0] === 'L') D.fire(e[2], e[3]); else if (e[0] === 'T') s.tap(); } D.tickBy(dt); } return { over: D.sim && D.sim.over, score: D.sim && D.sim.score, card: document.getElementById('card').className, open: !document.getElementById('shade').hidden, screen: D.screen }; },
  run(secs) { for (let i = 0; i < secs * 60; i++) Dust.tickBy(1 / 60); },
  st: () => ({ screen: Dust.screen, open: !document.getElementById('shade').hidden, card: document.getElementById('card').className, head: (document.querySelector('#card h2') || {}).textContent || '', mode: Dust.mode, lv: Dust.level && Dust.level.id, over: Dust.sim && Dust.sim.over, n: Dust.sim && Dust.sim.n, btn: [...document.querySelectorAll('#card button')].map(b => b.dataset.go).join(',') }),
  go: k => { const b = document.querySelector(`#card [data-go=${k}]`); if (!b) return 'no ' + k; b.click(); return T.st(); }
}; };
