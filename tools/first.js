const { open } = require('./pw.js');
(async () => {
  const { browser, page, errs } = await open();
  await page.waitForTimeout(1500);
  const s = await page.evaluate(() => ({ saved: window.__saved, saves: window.__saves, root: JSON.stringify(Dust.root), screen: Dust.screen, levels: Levels.defs.length, worlds: Levels.WORLDS.length }));
  console.log(s); await page.screenshot({ path: (process.argv[2] || '/tmp') + '/title.png' });
  console.log('errors', errs); await browser.close();
})();
