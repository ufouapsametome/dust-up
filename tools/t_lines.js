/* node t_lines.js [codes]   the first written way to win of every clockwork fort, both rounds, played in the real page: does it win there too, with the same score as in the scripts (give or take what the scenery adds: the toy train in the attic may drop its cargo), does it earn its star, and can it be watched again afterward?
   Without codes it takes the newest batch (Levels.built). */
const { open } = require('./pw.js'), S = require('./saves.js'), L = require('../app/js/levels.js'), Sim = require('../app/js/sim.js'), B = require('./lab.js'), P = require('./player.js'), helpers = require('./drive.js'); let bad = 0, good = 0; const say = (c, m) => { if (c) good++; else { bad++; console.log('  FAIL', m); } };
const newest = L.built[Math.max(...Object.keys(L.built))], ids = process.argv.slice(2).length ? process.argv.slice(2) : newest;
(async () => {
  const q = await open({ save: S.some(L.defs.length), dpr: 1, init: helpers }), p = q.page; await p.waitForTimeout(400); await p.touchscreen.tap(20, 390); await p.evaluate(() => { window.requestAnimationFrame = () => 0; });
  for (const key of ids.flatMap(id => [id, id + 'r'])) {
    const two = L.index(key) < 0, id = two ? key.slice(0, -1) : key, lv = B.level(key); let log = null, sim = null, name = '';
    for (const [tag, ...th] of B.linesOf(key)) { P.seed(5); for (let i = 0; i < 12 && !log; i++) { const s = B.finish(B.play(lv, th.map(t => i ? B.unsteady(t, .4) : B.parse(t)), { still: 1 })); if (s.over === 'win') { log = s.log.slice(); sim = s; name = tag; } } if (log) break; }
    say(log, key + ' has no written way that wins'); if (!log) continue;
    const r = await p.evaluate(([i, two, log]) => {
      Dust.play(i, { mode: two ? 'two' : 'one' }); for (let k = 0; k < 60 && Dust.screen !== 'play'; k++) { const b = document.querySelector('#card [data-go], #tale button, #lesson button'); if (b) b.click(); Dust.tickBy(1 / 60); }
      const a = T.drive(log); for (let k = 0; k < 240; k++) Dust.tickBy(1 / 60); const st = T.st(), text = document.getElementById('card').innerText; let again = null; if (st.btn.includes('watch')) { T.go('watch'); T.run(45); again = T.st(); } return { a, text, again };
    }, [L.index(id), two, log]);
    say(r.a.over === 'win' && Math.abs(r.a.score - sim.score) < 2000, `${key} ${name}: ${sim.score} in the scripts, ${r.a.over} ${r.a.score} in the page`); say(r.text.includes('Star earned') || !Sim.GOALS[lv.goal[0]].ok(sim, lv.goal[1]), key + ' star: ' + r.text.replace(/\s+/g, ' ').slice(0, 140)); say(r.again && r.again.card === 'win', key + ' could not be watched again ' + JSON.stringify(r.again));
  }
  say(!q.errs.length, 'errors ' + q.errs.slice(0, 2).join(' ')); await q.browser.close(); console.log(good, 'passed', bad, 'failed'); process.exitCode = bad ? 1 : 0;
})();
