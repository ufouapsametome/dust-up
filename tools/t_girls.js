/* The pin-up breaks (app/js/girls.js), in the real page, as a player would meet them.   node t_girls.js            about five minutes
 * Whether she sounds good and looks good is not for a script: see her for yourself with Settings, version number seven times, Bring one on now. */
const { open } = require('./pw.js'), S = require('./saves.js'); let good = 0, bad = 0;
const is = (what, ok, more) => { ok ? good++ : bad++; console.log(`${ok ? 'ok   ' : 'LOOK '} ${what}${ok || more === undefined ? '' : '   ' + JSON.stringify(more)}`); };
(async () => {
  const st = page => page.evaluate(() => ({ on: Girls.active, now: Girls.now, left: Girls.left, due: Girls.due })), rest = (p, ms) => p.waitForTimeout(ms);
  const see = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && c.visibility === 'visible' && c.display !== 'none'; }, sel);
  const on = page => page.evaluate(() => Girls.now.pose).then(k => page.waitForFunction(k => { if (Girls.now.pose === k) Girls.hurry(); return Girls.now.pose > k || k > 2; }, k, { timeout: 5000 })),      // press until she moves on: she takes no notice in the first .8 seconds, and a slow moment of the machine makes those longer
    through = async page => { for (let i = 0; i < 3; i++) { await rest(page, 900); await on(page); } await page.waitForFunction(() => document.querySelector('#girl .g-done').classList.contains('up'), null, { timeout: 5000 }); await rest(page, 420); };
  const errors = [];

  /* ---- when and who, without waiting for it ---- */
  let { page, browser, errs } = await open({ girls: 1, save: S.met() }); errors.push(errs); await rest(page, 700);
  const g = await page.evaluate(() => { const a = []; for (let i = 0; i < 60000; i++) a.push(Girls.gap() / 60); return { least: Math.min(...a), most: Math.max(...a), mean: a.reduce((x, y) => x + y) / a.length }; });
  is('every wait is between 10 and 40 minutes', g.least >= 10 && g.most <= 40, g); is('and 20 on average', Math.abs(g.mean - 20) < .3, g.mean);
  let s = await st(page); is('the first one is no earlier than 10 minutes in', s.left > 9.9 * 60 && s.left <= 2400, s);
  const order = await page.evaluate(() => { const a = []; for (let i = 0; i < 700; i++) { const id = Girls.next(); Girls.been(id); a.push(id); } return a; }); let rounds = 0, twice = 0, firsts = new Set();
  for (let i = 0; i < 700; i += 7) { if (new Set(order.slice(i, i + 7)).size === 7) rounds++; firsts.add(order.slice(i, i + 7).join()); } for (let i = 1; i < 700; i++) if (order[i] === order[i - 1]) twice++;
  is('100 rounds: all seven come before anybody comes again', rounds === 100, rounds); is('never the same one twice running', twice === 0, twice); is('and the order is a different one nearly every time', firsts.size > 90, firsts.size);
  await page.evaluate(() => { Girls.next(); Girls.been(Girls.next()); }); const mid = await page.evaluate(() => JSON.parse(window.__saved)); const root = mid.set || mid; is('who is still to come is saved with the settings', String(root.girlbag).split(' ').length === 6, root.girlbag);
  await browser.close();

  /* ---- in the middle of a level: the game holds still, waits for the button, goes on ---- */
  ({ page, browser, errs } = await open({ girls: 1, save: mid })); errors.push(errs); await rest(page, 600);
  is('after a new start the clock has started over', (await st(page)).left > 9.9 * 60); is('but the round goes on where it was', await page.evaluate(b => Girls.next() === b.split(' ')[0], root.girlbag));
  await page.mouse.click(5, 5); await page.evaluate(() => { Sound.start(); Dust.play(Levels.index('c5'), { mode: 'one' }); }); await rest(page, 1800);
  await page.evaluate(() => { Girls.left = 12; }); await page.waitForTimeout(1500); is('she is got ready ahead of time', !!(await st(page)).due && !(await st(page)).on, await st(page));
  const cdp = await page.context().newCDPSession(page), finger = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  await finger('touchStart', 620, 120); await page.evaluate(() => { Girls.left = 0; }); await rest(page, 900);
  is('she does not barge in while a finger is on the screen', !(await st(page)).on, await st(page));
  await finger('touchEnd'); await page.waitForFunction(() => Girls.active, null, { timeout: 4000 }).then(() => is('and comes as soon as it is lifted', true), () => is('and comes as soon as it is lifted', false));
  const still = async () => (await page.screenshot({ style: '#girl{opacity:0!important}', clip: { x: 60, y: 70, width: 780, height: 260 } })).toString('base64');
  const p1 = await still(); await rest(page, 900); const p2 = await still(); is('the level behind her holds perfectly still', p1 === p2 && p1.length > 2000);
  is('no button before the sign', !(await see(page, '#girl .btn'))); is('the game’s own sound is silenced', await page.evaluate(() => Girls.now.singing));
  is('the Back gesture does not get rid of her', await page.evaluate(() => window.dustBack() !== false && Girls.active)); await page.keyboard.press('Escape'); is('nor does Escape', (await st(page)).on && await page.evaluate(() => document.getElementById('shade').hidden));
  await page.evaluate(() => { window.dustHide(); }); await rest(page, 200); await page.evaluate(() => { window.dustShow(); }); await rest(page, 300); is('leaving the app for a moment and coming back: she is still there, with no pause card behind her', (await st(page)).on && await page.evaluate(() => document.getElementById('shade').hidden));
  await through(page); is('the sign and the button are there', await see(page, '#girl .g-sign') && await see(page, '#girl .btn')); is('and nothing is left of the speech bubble', !(await see(page, '#girl .g-says')));
  await page.mouse.click(250, 100); await page.mouse.click(880, 30); await rest(page, 700); is('tapping anywhere else does not send her away', (await st(page)).on); await page.evaluate(() => { window.__t = performance.now(); }); await rest(page, 2500); is('she waits as long as it takes', (await st(page)).on);
  await page.tap('#girl .btn'); await rest(page, 1000); s = await st(page); is('the button does', !s.on && !(await see(page, '#girl')), s); is('the next one is 10 to 40 minutes away', s.left > 9.8 * 60 && s.left <= 2400, s.left);
  await rest(page, 1100); const p3 = await still(); await rest(page, 700); const p4 = await still(); is('and the level is alive again', p3 !== p4); is('no pause card, no menu: straight back to the level', await page.evaluate(() => document.getElementById('shade').hidden && document.getElementById('stage').dataset.screen === 'play'));

  /* ---- what the game wanted to say meanwhile is said when she has gone, and the winning card may finish counting (8.8) ---- */
  const said = () => page.evaluate(() => { const t = document.getElementById('toast'); return t.classList.contains('go') && /Secret/.test(t.textContent); });
  await page.evaluate(() => { document.getElementById('toast').classList.remove('go'); Dust.secret('hi', .8); return Girls.bring('cheri'); }); await rest(page, 1600); is('a secret found just before she came is not announced behind her back', (await st(page)).on && !(await said()));
  await through(page); await page.tap('#girl .btn'); await rest(page, 1000); is('but as soon as she has gone', !(await st(page)).on && await said());
  await page.evaluate(() => { document.getElementById('toast').classList.remove('go'); Girls.left = 15; }); await rest(page, 2200); await page.evaluate(() => { Girls.left = .05; Dust.results(true); }); await rest(page, 250); const count = () => page.evaluate(() => [document.querySelectorAll('.tufts.big .lit').length, document.querySelectorAll('.tufts.big .lit.pop').length]), c1 = await count();
  is('she lets the winning card count its hairy balls first', c1[0] > c1[1] && !(await st(page)).on, [c1, await st(page)]); await page.waitForFunction(() => Girls.active, null, { timeout: 6000 }).catch(() => { }); const c2 = await count(); is('and comes right after', c2[0] === c2[1] && c2[0] > 0 && (await st(page)).on, c2);
  await through(page); await page.tap('#girl .btn'); await rest(page, 900); is('the winning card is still there behind her', await see(page, '.tufts.big')); await page.evaluate(() => Dust.play(Levels.index('c5'), { mode: 'one' })); await rest(page, 900);

  /* ---- what she says is timed by her voice, and the song stays under it ---- */
  await page.evaluate(() => Girls.bring('peaches')); await through(page); await page.keyboard.press('Enter'); await rest(page, 900); is('with a keyboard, Enter is the button', !(await st(page)).on);
  await page.evaluate(() => Girls.bring('goldie')); await rest(page, 900); const a = await page.evaluate(() => Girls.now); is('she talks and her song plays', a.talking && a.singing, a);
  const vol = () => page.evaluate(() => Girls.song); const talk = await vol(); await page.waitForFunction(() => Girls.now.pose === 1, null, { timeout: 25000 }); is('the next pose comes by itself when she has finished her line', true); for (let i = 0; i < 2; i++) { await rest(page, 950); await page.evaluate(() => Girls.hurry()); } await page.waitForFunction(() => !Girls.now.talking, null, { timeout: 25000 }); await rest(page, 1300); const idle = await vol();
  is('the song is far below her while she talks, and still quiet afterwards', talk > .2 && talk < .25 && idle > .5 && idle < .6, { talk, idle }); await page.tap('#girl .btn'); await rest(page, 1000);

  /* ---- the two settings ---- */
  await page.evaluate(() => Dust.title()); await rest(page, 500);
  await page.evaluate(() => { const b = document.createElement('button'); b.dataset.go = 'settings'; document.getElementById('stage').appendChild(b); b.click(); b.remove(); }); await rest(page, 500);
  is('two switches in Settings', await see(page, '[data-opt="girls"]') && await see(page, '[data-opt="girlsnd"]')); is('and Settings still fits without scrolling', await page.evaluate(() => { const S = document.getElementById('stage').getBoundingClientRect(), r = document.querySelector('.g-opt').getBoundingClientRect(); return r.bottom < S.bottom - 6; })); is('no way into the developer options yet', !(await see(page, '[data-go="dev"]')));
  await page.evaluate(() => document.querySelector('[data-opt="girlsnd"][data-v="0"]').click()); await rest(page, 200); await page.evaluate(() => Girls.bring('lucy')); await rest(page, 900); s = await st(page); is('silenced: she comes, without a sound', s.on && !s.now.talking && !s.now.singing, s);
  await page.waitForFunction(() => Girls.now.pose === 3, null, { timeout: 25000 }).then(() => is('and her lines still follow each other, timed by their length', true), () => is('and her lines still follow each other, timed by their length', false)); await rest(page, 1200); await page.tap('#girl .btn'); await rest(page, 900);
  await page.evaluate(() => document.querySelector('[data-opt="girlsnd"][data-v="1"]').click()); await page.evaluate(() => document.querySelector('[data-opt="girls"][data-v="0"]').click()); await page.evaluate(() => { Girls.left = 0; }); await rest(page, 1500); is('switched off: nobody comes', !(await st(page)).on);
  is('both are remembered', await page.evaluate(() => { const o = JSON.parse(window.__saved), r = o.set || o; return r.girls === 0 && r.girlsnd === 1; })); await page.evaluate(() => document.querySelector('[data-opt="girls"][data-v="1"]').click()); is('switched back on: a fresh wait', (await st(page)).left > 9.8 * 60);

  /* ---- developer options ---- */
  for (let i = 0; i < 6; i++) await page.tap('[data-seven]'); is('six taps on the version number do nothing', !(await see(page, '.g-dev'))); await page.tap('[data-seven]'); await rest(page, 300); is('the seventh opens the developer options', await see(page, '.g-dev') && await see(page, '[data-opt="girlfast"]') && await page.evaluate(() => document.querySelectorAll('.g-pick .btn').length === 7));
  await page.tap('[data-opt="girlfast"][data-v="1"]'); await rest(page, 300); s = await st(page); is('one every minute: the clock is set to a minute', s.left > 55 && s.left <= 60, s.left); is('and the developer options stay open', await see(page, '.g-dev'));
  await page.evaluate(() => { Girls.left = 1.5; }); await page.waitForFunction(() => Girls.active, null, { timeout: 9000 }).then(() => is('she comes over a menu, too', true), () => is('she comes over a menu, too', false)); await through(page); await page.tap('#girl .btn'); await rest(page, 900); s = await st(page); is('and the next one is a minute away', s.left > 55 && s.left <= 60, s.left); is('the menu is still open behind her', await see(page, '.g-dev'));
  await page.tap('[data-go="bring"][data-k="maria"]'); await page.waitForFunction(() => Girls.active, null, { timeout: 9000 }); is('“Bring one on now” brings the one that was asked for', (await st(page)).now.id === 'maria'); await through(page); await page.tap('#girl .btn'); await rest(page, 800);
  await page.tap('[data-go="undev"]'); await rest(page, 300); is('hidden again, and back to the long waits', !(await see(page, '[data-go="dev"]')) && (await st(page)).left > 9.8 * 60); await browser.close();

  /* ---- every girl on every shape of screen ---- */
  for (const [w, h] of [[915, 412], [1024, 461], [740, 360], [667, 375], [812, 375], [1280, 720], [1024, 768], [1180, 820], [640, 360]]) {
    ({ page, browser, errs } = await open({ girls: 1, w, h, dpr: 1, init: () => { } })); errors.push(errs); await rest(page, 400); const off = [];
    for (const id of 'goldie betty peaches ginger maria lucy cheri'.split(' ')) {
      await page.evaluate(id => Girls.bring(id), id); for (let i = 0; i < 4; i++) {
        await rest(page, 850); const r = await page.evaluate(() => { const S = document.getElementById('stage').getBoundingClientRect(), box = q => { const e = document.querySelector(q), r = e.getBoundingClientRect(); return r.width ? [r.left - S.left, r.top - S.top, r.right - S.left, r.bottom - S.top].map(Math.round) : null; }; return { S: [Math.round(S.width), Math.round(S.height)], pic: box('#girl img.now'), say: box('#girl .g-says'), btn: box('#girl .btn'), sign: Girls.now.pose === 3 ? box('#girl .g-sign') : null, loaded: document.querySelector('#girl img.now').naturalWidth > 0 }; });
        const inn = b => !b || b[0] >= -2 && b[1] >= -2 && b[2] <= r.S[0] + 2 && b[3] <= r.S[1] + 2; if (!r.loaded || !inn(r.say) || !inn(r.btn) || !inn(r.sign) || r.say && r.pic[2] > r.say[0] + r.S[0] * .02 || r.sign && r.btn && r.sign[2] > r.btn[0] || i < 3 && !r.say || i === 3 && !r.sign) off.push([id, i, r]); if (i < 3) await on(page);
      } await page.waitForFunction(() => document.querySelector('#girl .g-done').classList.contains('up')); await rest(page, 400); const b = await page.evaluate(() => { const S = document.getElementById('stage').getBoundingClientRect(), r = document.querySelector('#girl .btn').getBoundingClientRect(); return r.right <= S.right + 1 && r.bottom <= S.bottom + 1 && r.height >= 34; }); if (!b) off.push([id, 'button']); await page.evaluate(() => Girls.leave()); await rest(page, 600);
    } is(`${w}x${h}: all seven, all four poses, nothing cut off or on top of anything else`, !off.length, off.slice(0, 2)); await browser.close();
  }
  const e = errors.flat(); is('no errors anywhere', !e.length, e.slice(0, 3)); console.log(`\n${good} good, ${bad} failed`); process.exit(bad ? 1 : 0);
})();
