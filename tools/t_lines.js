/* node t_lines.js [codes]   the first written way to win of every clockwork fort, both rounds, played in the real page: does it win there too, with the same score as in the scripts (give or take what the scenery adds: the toy train in the attic may drop its cargo), does it earn its star, and can it be watched again afterward?
   Without codes it takes the newest batch (Levels.built).
   8.5: the scenery can do more than add to the score. In The Attic 15, Round 2, the train drops its load into the marble run nearly every time, and about one time in twelve that leaves two robots standing (3 of 36 runs of 8.5, and 3 of 40 of 8.4, so it is not new).
   So a way that did not win in the page, in a game where the scenery joined in (the page's game has an egg in it, which the scripts' game never has), is tried again, up to three times, and the line says so. */
const { open } = require('./pw.js'), S = require('./saves.js'), L = require('../app/js/levels.js'), Sim = require('../app/js/sim.js'), B = require('./lab.js'), P = require('./player.js'), helpers = require('./drive.js'); let bad = 0, good = 0; const say = (c, m) => { if (c) good++; else { bad++; console.log('  FAIL', m); } };
const newest = L.built[Math.max(...Object.keys(L.built).filter(k => L.built[k].length))], ids = process.argv.slice(2).length ? process.argv.slice(2) : newest;
(async () => {
  const q = await open({ save: S.some(L.defs.length, { story: Object.fromEntries(Array.from({ length: 1000 }, (_, i) => [i, 1])) }), dpr: 1, init: helpers }), p = q.page; await p.waitForTimeout(400); await p.touchscreen.tap(20, 390); await p.evaluate(() => { window.requestAnimationFrame = () => 0; });
  for (const key of ids.flatMap(id => [id, id + 'r'])) {
    const two = L.index(key) < 0, id = two ? key.slice(0, -1) : key, lv = B.level(key); let log = null, sim = null, name = '';
    for (const [tag, ...th] of B.linesOf(key)) { P.seed(5); for (let i = 0; i < 12 && !log; i++) { const s = B.finish(B.play(lv, th.map(t => i ? B.unsteady(t, .4) : B.parse(t)), { still: 1 })); if (s.over === 'win') { log = s.log.slice(); sim = s; name = tag; } } if (log) break; }
    say(log, key + ' has no written way that wins'); if (!log) continue;
    let r; for (let go = 1; go <= 3; go++) { r = await p.evaluate(([i, two, log]) => {
      Dust.play(i, { mode: two ? 'two' : 'one' }); for (let k = 0; k < 400 && Dust.screen !== 'play'; k++) { const b = [...document.querySelectorAll('#card [data-go], #tale button, #lesson button')].find(q => q.offsetParent); if (b) b.click(); Dust.tickBy(1 / 60); }
      const a = T.drive(log), eggs = Object.keys(Dust.sim.eggs || {}).join(' '); for (let k = 0; k < 240; k++) Dust.tickBy(1 / 60); const st = T.st(), text = document.getElementById('card').innerText; let again = null; if (st.btn.includes('watch')) { T.go('watch'); T.run(45); again = T.st(); } return { a, text, again, eggs };
    }, [L.index(id), two, log]); if (r.a.over === 'win' || !r.eggs || go === 3) break; console.log(`  ${key}: the scenery got in the way (${r.eggs}) and it ended ${r.a.over} ${r.a.score}; trying again`); }
    say(r.a.over === 'win' && Math.abs(r.a.score - sim.score) < 2000, `${key} ${name}: ${sim.score} in the scripts, ${r.a.over} ${r.a.score} in the page${r.eggs ? ', where the scenery joined in (' + r.eggs + ')' : ''}`); say(r.text.includes('Star earned') || !Sim.GOALS[lv.goal[0]].ok(sim, lv.goal[1]), key + ' star: ' + r.text.replace(/\s+/g, ' ').slice(0, 140)); say(r.again && r.again.card === 'win' || /What is that noise|Look up|The end|That was the last/.test(r.text)/* RECTALL: the last ball or star of a place, and there is a show to see instead */, key + ' could not be watched again ' + JSON.stringify(r.again));
  }
  say(!q.errs.length, 'errors ' + q.errs.slice(0, 2).join(' ')); await q.browser.close(); console.log(good, 'passed', bad, 'failed'); process.exitCode = bad ? 1 : 0;
})();
