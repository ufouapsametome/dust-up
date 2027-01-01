/* node meet.js            who is introduced where, and does everybody get a proper introduction? (10.11)
   node meet.js cards      the same, with every card in full
   It asks the game itself, in the real page, and plays the whole thing through without winning anything. Takes about a minute. What it says:
   1. which lesson comes before which level, campaign by campaign, Round 1 and then Round 2
   2. who stays away for 60 levels or more and then comes back with no card (lessons11.js is where to put one). Not every one of them needs it: somebody whose name or looks say it all does not
   3. how every scene comes out: who is out, who is left. Left is fine where it is the point (Sergeant Discharge shoots others, and does not fall over himself)
   4. whether somebody who still counts is out of the picture or behind the card, on three sizes of screen, and whether a card runs to three lines */
const { open } = require('./pw.js'), S = require('./saves.js'), FAR = 60, full = process.argv[2] === 'cards';
(async () => {
  const { browser, page: p, errs } = await open({ dpr: 1, epics: 1 });          // with the epics on, as a player has it (10.12)
  await p.waitForTimeout(400);
  await p.evaluate(() => { window.requestAnimationFrame = () => 0; for (let i = 0; i < 1200; i++) Dust.save.story[i] = 1; });
  const D = await p.evaluate(() => {
    const on = q => !q.d.bonus13, side = q => q.d.world === 4 || q.d.world === 9, L = Levels.defs.map((d, i) => ({ d, i })).filter(on), all = [...L.filter(q => !side(q)), ...L.filter(side)], n = {}, place = d => `${Levels.WORLDS[d.world].name} ${n[d.id]}`, c = {}; for (const { d } of all) n[d.id] = c[d.world] = (c[d.world] || 0) + 1;
    const came = [], uses = {}; for (const mode of ['one', 'two']) all.forEach(({ d, i }, at) => { if (mode === 'two' && side({ d })) return;
      Dust.play(i, { mode }); for (let g = 0; g < 9 && Dust.screen === 'demo'; g++) { const k = Dust.lesson.k, card = [...document.querySelectorAll('#lesson b, #lesson span')].map(e => e.textContent); came.push({ k, mode, i, at, id: d.id, where: place(d), card }); Dust.lesson.then(); }
      if (mode === 'one' && !side({ d }) && !Epics.at(d.id)) for (const k of new Set(Levels.get(i).q)) (uses[k] = uses[k] || []).push([at, d.id, place(d)]);
    });
    return { came, uses };
  });
  for (const m of ['one', 'two']) { const C = D.came.filter(q => q.mode === m); console.log(`\nRound ${m === 'one' ? 1 : 2}: ${C.length} lessons`); for (const q of C) console.log(`  ${q.where.padEnd(24)} ${q.id.padEnd(6)} ${q.k.padEnd(10)} ${q.card[0]}${full ? '\n      ' + q.card[1] : ''}`); }
  console.log(`\nBunnies who stay away for ${FAR} levels or more, in the order of the campaigns`); const inside = { lift7: 'achoo', coaster7: 'tacky', console: 'zip' }, who = k => inside[k] || k.replace(/(\D)\d$/, '$1');
  for (const k in D.uses) { const u = D.uses[k]; for (let j = 1; j < u.length; j++) if (u[j][0] - u[j - 1][0] >= FAR) { const c = D.came.find(q => q.mode === 'one' && q.id === u[j][1] && who(q.k) === k); console.log(`  ${k.padEnd(9)} ${u[j - 1][2]} to ${u[j][2]}: ${u[j][0] - u[j - 1][0]} levels, ${c ? 'and has a card there' : 'NO CARD'}`); } }
  const keys = await p.evaluate(() => Object.keys(Levels.DEMOS)), never = keys.filter(k => !D.came.some(q => q.k === k)); if (never.length) console.log('\nNobody ever sees', never.join(', ')); await browser.close();
  let first = true; for (const [w, h] of [[915, 412], [1280, 800], [740, 360]]) {
    const { browser, page: p } = await open({ dpr: 1, w, h, save: S.met() }), left = [], bad = [], long = []; await p.waitForTimeout(300); await p.evaluate(() => { window.requestAnimationFrame = () => 0; for (let i = 0; i < 1200; i++) Dust.save.story[i] = 1; Dust.save.best = {}; });
    for (const q of D.came) {
      const r = await p.evaluate(({ k, i, mode }) => {
        for (const o in Levels.DEMOS) Dust.save.seen[o] = 1; delete Dust.save.seen[k]; Dust.play(i, { mode }); if (!Dust.lesson || Dust.lesson.k !== k) return null;
        const c = document.getElementById('lesson').getBoundingClientRect(), e = document.querySelector('#lesson span'), lines = Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight)), sim = Dust.sim; let hid = 0;
        for (let n = 0; Dust.sim === sim && n < 1800; n++) { Dust.tickBy(1 / 60); for (const b of sim.bots) { if (b.out || b.dead || b.carried) continue; const [x, y] = Dust.toScreen(b.x, b.y); if (x < 0 || x > innerWidth || y < 0 || y > c.top + 2 && x > c.left && x < c.right) hid++; } }
        return { lines, hid: hid / 60, out: sim.bots.filter(b => b.out).length, left: sim.bots.filter(b => !b.out).map(b => b.k) };
      }, q); if (!r) { bad.push(q.k + ' does not come up'); continue; } if (r.left.length) left.push(`${q.k} (${r.left.join(', ')})`); if (r.hid > .3) bad.push(`${q.k} ${r.hid.toFixed(1)}s`); if (r.lines > 2) long.push(q.k);
    }
    if (first) { first = false; console.log('\nStill standing at the end of their scene:', left.join(', ') || 'nobody'); } console.log(`${w}x${h}: out of sight ${bad.join(', ') || 'nobody'}. Three lines or more: ${long.join(', ') || 'none'}`); await browser.close();
  }
  if (errs.length) console.log(errs.slice(0, 3).join('\n')); process.exitCode = errs.length ? 1 : 0;
})();
