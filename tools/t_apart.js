/* A pin-up girl and a cutaway gag keep apart (9.6), in the real page with both switched on.   node t_apart.js      about a minute
   If her time comes up while a cutaway is waiting to play in the level, is on, or has just ended, the cutaway goes first and she is put off until that level has been won or skipped, or the player has left it.
   And a cutaway does not start right behind a girl who has just left. The numbers: GAP in main.js. */
const { open } = require('./pw.js'), S = require('./saves.js'), L = require('../app/js/levels.js'), P = require('./player.js'), helpers = require('./drive.js'); let good = 0, bad = 0;
const is = (what, ok, more) => { ok ? good++ : bad++; console.log(`${ok ? 'ok   ' : 'LOOK '} ${what}${ok || more === undefined ? '' : '   ' + JSON.stringify(more)}`); };
const logOf = (id, win = true) => { const lv = L.get(L.index(id)); P.seed(4); for (let i = 0; i < 500; i++) { const g = P.play(lv); if (!!g.win === win) return g.log; } return null; };
const inPage = () => { window.A = {
  /* plays a list of throws. A gag that cuts in is tapped through, unless told to stop there, or to stop as soon as one is due */
  drive(log, o = {}) { const q = log.slice(), D = Dust, dt = Sim.STEP / D.pace / [.8, 1, 1.25][D.opt.pace] * 1.0000001; let g = 0, cuts = 0; while (g++ < 30000) { if (o.due && Macabre.due) return { due: 1 }; if (Macabre.active) { if (o.stop) return { cut: Macabre.current }; cuts++; let k = 0; while (Macabre.active && k++ < 6000) { D.tickBy(.02); if (k % 50 === 0) Macabre.tap(); } k = 0; while (D.wake && k++ < 400) D.tickBy(.02); continue; }
    if (!document.getElementById('shade').hidden) break; while (q.length && q[0][1] <= D.sim.n) { const e = q.shift(); if (e[0] === 'L') D.fire(e[2], e[3]); else if (e[0] === 'T') D.sim.tap(); } D.tickBy(dt); } return { cuts, over: D.sim.over, card: document.getElementById('card').className }; },
  st: () => ({ girl: Girls.active, due: Girls.due, left: Girls.left, held: Dust.apart.held, waiting: Macabre.waiting, gag: Macabre.active, screen: Dust.screen })
}; };
(async () => {
  const { page: p, browser, errs } = await open({ gags: 1, girls: 1, init: helpers, save: S.met() }); await p.evaluate(inPage); await p.mouse.click(5, 5); await p.evaluate(() => { Sound.start(); }); await p.waitForTimeout(400);
  const v13 = L.index('v13'), win = logOf('v13'), miss = Array.from({ length: 9 }, (_, i) => ['L', 20 + i * 400, .9, -.4]), st = () => p.evaluate(() => A.st()), rest = ms => p.waitForTimeout(ms);
  const ready = async () => { await p.evaluate(() => { Girls.left = 12; }); await p.waitForFunction(() => !!Girls.due, null, { timeout: 5000 }); await rest(1800); await p.evaluate(() => { Girls.left = 0; }); await rest(700); };          // she is got ready ahead of time, and then her time is up
  const on = () => p.evaluate(() => Girls.now.pose).then(k => p.waitForFunction(k => { if (Girls.now.pose === k) Girls.hurry(); return Girls.now.pose > k || k > 2; }, k, { timeout: 5000 }));          // press until she moves on, as t_girls.js does
  const sendOff = async () => { await p.waitForFunction(() => Girls.active, null, { timeout: 9000 }); for (let i = 0; i < 3; i++) { await rest(900); await on(); } await p.waitForFunction(() => document.querySelector('#girl .g-done').classList.contains('up'), null, { timeout: 6000 }); await rest(450); await p.tap('#girl .btn'); await p.waitForFunction(() => !Girls.active, null, { timeout: 4000 }); };
  is('the buffer is twenty seconds', await p.evaluate(() => Dust.apart.GAP) === 20);

  /* her time comes up in a level whose cutaway has not played yet */
  await p.evaluate(i => { Dust.save.gags = {}; Dust.play(i); }, v13); await rest(600); let s = await st(); is('a cutaway is waiting in this level', s.waiting === 'mac_17', s);
  await ready(); s = await st(); is('her time is up, and she does not come: the cutaway goes first', !s.girl && s.left <= 0 && s.held === 'v13', s);
  let r = await p.evaluate(l => A.drive(l), win); s = await st(); is('the cutaway plays, and the level is won', r.cuts === 1 && r.over === 'win' && r.card === 'win', r); is('she is no longer held back by the level, but still keeps her distance from the cutaway', !s.girl && s.held === '', s);
  await rest(1200); is('a second later she still has not come', !(await st()).girl); await p.evaluate(() => { Dust.apart.gagT = -1e9; });          // twenty seconds go by
  await sendOff(); is('then she comes, over the winning card, and leaves when told', !(await st()).girl);

  /* losing is not finishing: she waits through a loss and another try, until the player leaves */
  await p.evaluate(i => { Dust.save.gags = {}; Dust.map(0); Dust.play(i); }, v13); await rest(500); await ready(); s = await st(); is('again she is put off by a waiting cutaway', !s.girl && s.held === 'v13', s);
  r = await p.evaluate(l => A.drive(l), miss); is('the level is lost, the cutaway having played at the end', r.cuts === 1 && r.card === 'lose', r); await p.evaluate(() => { Dust.apart.gagT = -1e9; }); await rest(1500);
  s = await st(); is('she does not come over the losing card', !s.girl && s.held === 'v13', s);
  await p.evaluate(() => document.querySelector('#card [data-go="again"]').click()); await rest(1200); s = await st(); is('nor on the next try at the same level, though no cutaway is waiting now', !s.girl && s.held === 'v13' && s.waiting === null, s);
  await p.evaluate(() => Dust.map(0)); await rest(300); is('leaving the level lets her go', (await st()).held === ''); await sendOff(); is('and she comes, on the map', (await st()).screen === 'map');

  /* skipping a level counts as leaving it */
  await p.evaluate(i => { Dust.save.gags = {}; Dust.play(i); }, v13); await rest(400); await ready(); is('held once more', (await st()).held === 'v13');
  s = await p.evaluate(() => { const b = document.createElement('button'); b.dataset.go = 'skip'; document.getElementById('card').appendChild(b); b.click(); b.remove(); return [Dust.apart.held, Dust.level.id, !!Dust.save.skip.v13]; }); is('the level is skipped: she is free to come in the next one', s[0] === '' && s[1] !== 'v13' && s[2], s);
  await p.evaluate(() => { Dust.apart.gagT = -1e9; }); await sendOff();

  /* the other way round: a cutaway that would start right behind her waits */
  await p.evaluate(i => { Dust.save.gags = {}; Dust.map(0); Dust.play(i); Dust.apart.girlT = performance.now(); }, v13); await rest(300);
  r = await p.evaluate(l => { const a = A.drive(l, { due: 1 }); let k = 0; while (k++ < 150 && !Dust.sim.over) Dust.tickBy(Sim.STEP); const held = [Macabre.due, Macabre.active, Dust.sim.over]; Dust.apart.girlT = -1e9; k = 0; while (k++ < 400 && !Macabre.active) Dust.tickBy(Sim.STEP); return [a, held, Macabre.active, Macabre.current]; }, win);
  is('a cutaway whose cue comes right after she has left waits', r[0].due === 1 && r[1][0] && !r[1][1] && !r[1][2], r); is('and starts when she has been gone a while', r[2] && r[3] === 'mac_17', r);
  await p.evaluate(() => Macabre.stop()); is('no errors', !errs.length, errs.slice(0, 3)); await browser.close();
  console.log(`${good} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
})().catch(e => { console.log(e.stack); console.log('1 failed'); process.exit(1); });
