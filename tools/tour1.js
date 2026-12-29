/* node tour1.js [folder]   a brand-new player: what they see, tapped through with real touches */
const { open } = require('./pw.js');
(async () => {
  const { browser, page, errs } = await open(); const S = n => page.screenshot({ path: `${process.argv[2] || '/tmp'}/t1-${n}.png` }); const W = ms => page.waitForTimeout(ms);
  const st = () => page.evaluate(() => ({ screen: Dust.screen, card: document.getElementById('shade').hidden ? '' : document.getElementById('card').className + '|' + document.getElementById('card').innerText.replace(/\s+/g, ' ').slice(0, 160), mode: Dust.mode, lv: Dust.level && Dust.level.id }));
  await W(800); await S('01title'); await page.tap('#bPlay'); await W(1200); console.log('after play', await st()); await S('02story');
  await page.tap('#tale button'); await W(900); console.log('after skip', await st()); await S('03level');
  await W(2500); await S('04level');
  // pull and let go
  const sp = await page.evaluate(() => { const [x, y] = Dust.toScreen(2.7, 2.62); return Dust.spotOf(x, y); }); console.log('sling at', sp);
  const cdp = await page.context().newCDPSession(page); const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], i) => ({ x, y, id: i })) });
  await touch('touchStart', [sp]); for (let i = 1; i <= 8; i++) { await touch('touchMove', [[sp[0] - i * 10, sp[1] + i * 3.2]]); await W(16); } await W(200); await S('05aim'); await touch('touchEnd', []); await W(700); await S('06fly'); await W(2500); await S('07after'); console.log(await st());
  await W(4000); console.log(await st()); await S('08');
  await page.tap('#bPause').catch(e => console.log('no pause', e.message.slice(0, 80))); await W(500); console.log(await st()); await S('09pause');
  console.log('errors', errs); await browser.close();
})();
