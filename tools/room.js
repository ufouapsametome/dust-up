/* node room.js 0,5,12 [folder]   the painted backdrops of these rooms, one picture each */
const { open } = require('./pw.js');
(async () => { const { browser, page, errs } = await open({ w: 1320, h: 660, dpr: 1 }); const ids = process.argv[2].split(',').map(Number);
  for (const i of ids) { const r = await page.evaluate(i => { const c = Art.room(i); c.id = 'roomview'; c.style.cssText = 'position:fixed;left:0;top:0;width:1320px;z-index:99'; const old = document.getElementById('roomview'); if (old) old.remove(); document.body.appendChild(c); return [c.width, c.height, JSON.stringify(Art.VIEW)]; }, i); console.log(i, r); await page.waitForTimeout(250); await page.screenshot({ path: `${process.argv[3] || '/tmp'}/room-${i}.png` }); }
  console.log(errs); await browser.close(); })();
