/* A phone-sized window with the game in it, served the way the Android app serves it (from files), with a stand-in for the app's bridge. */
const { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('/opt/npm-tools/node_modules/playwright'); } })();
const path = require('path');
const APP = process.env.APP || path.join(__dirname, '..', 'app');
async function open(o = {}) {
  const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--disable-gpu-vsync', ...(o.args || [])] });
  const ctx = await browser.newContext({ viewport: { width: o.w || 915, height: o.h || 412 }, deviceScaleFactor: o.dpr || 2, hasTouch: true, isMobile: true });
  const page = await ctx.newPage(), errs = [];
  page.on('pageerror', e => errs.push('PAGEERROR ' + e.message + '\n' + (e.stack || '').split('\n').slice(0, 4).join('\n')));
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type().toUpperCase() + ' ' + m.text()); });
  if (o.app !== false) await page.addInitScript(s => {
    window.__saved = s || ''; window.__spare = ''; window.__awake = null; window.__saves = 0; window.__buzz = 0; window.__clip = ''; window.__playing = null;
    window.DustApp = { load: () => window.__saved, save: v => { window.__saved = v; window.__saves++; }, buzz: () => { window.__buzz++; }, copy: v => { window.__clip = v; return true; }, paste: () => window.__clip, playing: v => { window.__playing = v; }, awake: v => { window.__awake = v; }, loadSpare: () => window.__spare, saveSpare: v => { window.__spare = v; } };
  }, o.save ? (typeof o.save === 'string' ? o.save : JSON.stringify(o.save)) : '');
  if (!o.gags) await page.addInitScript(() => { window.GAGS_OFF = 1; });          // a gag cuts in for a minute at a time and rolls dice; only t_gags.js wants them
  if (!o.girls) await page.addInitScript(() => { window.GIRLS_OFF = 1; });          // no pin-up breaks either; t_girls.js is the one that tests them
  if (!o.pops) await page.addInitScript(() => { window.BONUS_OFF = 1; });          // nor does a bonus level tell the player that it has opened: that fills the screen until somebody taps it away. t_pop.js tests it (10.2)
  if (!o.puke) await page.addInitScript(() => { window.PUKE_OFF = 1; });          // nor is anybody sick by chance; t_puke.js tests that (9.0)
  if (!o.epics) await page.addInitScript(() => { window.EPICS_OFF = 1; });          // the epics are not forts: the scripts that play forts get the old ones. t_epics.js tests them
  if (o.init) await page.addInitScript(o.init);
  await page.goto('file://' + APP + '/index.html');
  await page.waitForFunction(() => window.Dust, null, { timeout: 30000 });
  return { browser, ctx, page, errs };
}
module.exports = { open, APP };
