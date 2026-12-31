/* node refsheet.js <out folder>      (8.5)
   Makes the pictures that go to Gemini with a prompt, so that what it paints matches the game:
     characters.png   every bunny and the robots, big, each with a plain label (the names of 8.0: the rude ones make an image model skittish)
     look-a.png, look-b.png   the game as it looks in play, without the buttons: an ordinary moment, and a robot erupting (in daylight, whatever the hour)
   The characters are painted by the game's own code at two and a half times its usual sharpness (see the patch below). */
const path = require('path'), fs = require('fs'), [,, out] = process.argv, { open } = require('./pw.js'), S = require('./saves.js'), helpers = require('./drive.js');
/* while window.__F is more than 1, every canvas made is that many times finer than it was asked to be, and draws as if it were not */
const finer = () => {
  window.__F = 1; const make = document.createElement.bind(document), W = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'width'), Hh = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'height'), ctx = HTMLCanvasElement.prototype.getContext;
  document.createElement = function (tag, ...more) {
    const c = make(tag, ...more), F = window.__F; if (F === 1 || String(tag).toLowerCase() !== 'canvas') return c;
    Object.defineProperty(c, 'width', { get: () => W.get.call(c), set: v => W.set.call(c, Math.ceil(v * F)) }); Object.defineProperty(c, 'height', { get: () => Hh.get.call(c), set: v => Hh.set.call(c, Math.ceil(v * F)) });
    c.getContext = function (kind, ...a) { const first = !c.__g, g = ctx.call(c, kind, ...a); if (first && g && kind === '2d') { c.__g = 1; g.scale(F, F); } return g; };
    return c;
  };
};
(async () => {
  fs.mkdirSync(out, { recursive: true });
  /* ---- the characters ---- */
  { const { browser, page, errs } = await open({ w: 1200, h: 800, dpr: 1, save: S.met(), init: finer });
    await page.waitForTimeout(600);
    const url = await page.evaluate(() => {
      const sheet = document.createElement('canvas'); sheet.width = 2400; sheet.height = 2440; const q = sheet.getContext('2d');
      for (let i = 0; i < 4; i++) Art.tidy(); window.__F = 2.5;
      const { BUNNY, BOT } = Sim, ink = '#2b1a33';
      q.fillStyle = '#ece4d6'; q.fillRect(0, 0, 2400, 2440);
      const band = (y, h, c) => { q.fillStyle = c; q.fillRect(0, y, 2400, h); }, head = (t, y) => { q.fillStyle = ink; q.font = '700 44px system-ui, sans-serif'; q.textAlign = 'left'; q.fillText(t, 60, y); }, tag = (t, x, y) => { q.fillStyle = ink; q.font = '700 30px system-ui, sans-serif'; q.textAlign = 'center'; q.fillText(t, x, y); };
      band(0, 84, '#d9cdbb'); head('DUST-UP  ·  character reference', 60);
      q.fillStyle = ink; q.font = '600 31px system-ui, sans-serif'; q.textAlign = 'left'; ['Style: thick dark-plum outlines, flat cut-paper and felt shapes, soft shading, a little paper grain.', 'The heroes are dust bunnies: grumpy little creatures made of dust, lint and household junk, with rabbit ears. No arms, no legs.', 'The villains are robot vacuums with glowing pixel-screen eyes. The three bosses stand four times as tall as a bunny.'].forEach((t, i) => q.fillText(t, 60, 136 + i * 44));
      const bunny = (k, cx, cy, s, mood = 'calm') => { const r = BUNNY[k].r, at = (sp, x, y, a) => { q.save(); q.translate(cx + x * s, cy + y * s); q.rotate(a); q.drawImage(sp.c, -sp.w / 2 * s, -sp.h / 2 * s, sp.w * s, sp.h * s); q.restore(); }, ears = f => { for (const [ex, ey, er, e, front] of Art.EARS[k]) if (!!front === f) at(Art.ear(k, e), ex, ey, er); }; ears(false); at(Art.body(k, r), 0, 0, 0); at(Art.face(k, r, mood), 0, 0, 0); ears(true); };
      const BUN = [['fluff', 'FLUFF'], ['clod', 'CLOD'], ['achoo', 'ACHOO'], ['zip', 'ZIP'], ['shimmer', 'SHIMMER'], ['tacky', 'TACKY'], ['pocket', 'POCKET'], ['squelch', 'SQUELCH'], ['rerun', 'RERUN'], ['turnip', 'TURNIP'], ['polly', 'POLLY']].filter(b => BUNNY[b[0]] && Art.EARS[b[0]]);
      head('THE DUST BUNNIES', 320); const s = 235, per = 6;
      BUN.forEach(([k, name], i) => { const row = i / per | 0, n = Math.min(per, BUN.length - row * per), x = 2400 / n * (i % per + .5), y = 600 + row * 470; bunny(k, x, y, s); tag(name, x, y + 190); });
      head('THE ROBOT VACUUMS', 1390);
      const NAMES = { mini: 'MINI BOT', sweeper: 'SWEEPER', max: 'BIG SWEEPER', fan: 'FAN BOT', hover: 'HOVER BOT', scrap: 'SCRAP BOT', sudsy: 'SUDSY', wedge: 'WEDGE', scoop: 'SCOOP', saucer: 'SAUCER', promo: 'PROMO BOT', upright: 'BOSS: UPRIGHT', wetvac: 'BOSS: WET VAC', bigvac: 'BOSS: BIG VAC' };
      const robot = (k, cx, base, s) => { const b = BOT[k], sp = Art.robot(k, 'idle', b.w, b.h); q.drawImage(sp.c, cx - sp.w / 2 * s, base - b.h * s / 2 - sp.h / 2 * s, sp.w * s, sp.h * s); };
      const line = (list, base, s, gap, x0) => { const total = list.reduce((a, k) => a + BOT[k].w * s, 0) + gap * (list.length - 1); let x = x0 === undefined ? (2400 - total) / 2 : x0; for (const k of list) { const w = BOT[k].w * s; robot(k, x + w / 2, base, s); tag(NAMES[k] || k.toUpperCase(), x + w / 2, base + 50); x += w + gap; } };
      line(['mini', 'sweeper', 'max', 'fan', 'hover', 'scrap'].filter(k => BOT[k]), 1700, 205, 70);
      line(['sudsy', 'wedge', 'scoop'].filter(k => BOT[k]), 2030, 205, 110, 150); line(['promo'].filter(k => BOT[k]), 2350, 84, 90, 1130);
      line(['upright', 'wetvac', 'bigvac'].filter(k => BOT[k]), 2350, 84, 90, 1420);
      window.__F = 1; return sheet.toDataURL('image/png');
    });
    fs.writeFileSync(path.join(out, 'characters.png'), Buffer.from(url.split(',')[1], 'base64')); if (errs.length) console.log('characters ERRORS', [...new Set(errs)].slice(0, 5)); await browser.close(); }
  /* ---- the look of the game ---- */
  { const { browser, page, errs } = await open({ dpr: 3, save: S.met(), init: new Function(`(${helpers.toString()})(); Date.prototype.getHours = () => 14;`) });      // two in the afternoon: after eleven at night the bunnies wear nightcaps
    await page.waitForTimeout(500); const bare = () => { for (const id of ['hud', 'name', 'thumb', 'toast', 'hint', 'tag']) { const e = document.getElementById(id); if (e) e.style.visibility = 'hidden'; } };
    await page.evaluate(() => { Dust.play(Levels.index('c2'), { mode: 'one' }); T.run(3.2); }); await page.evaluate(bare); await page.waitForTimeout(700); await page.evaluate(bare); await page.screenshot({ path: path.join(out, 'look-a.png') });
    await page.evaluate(() => { const D = Dust, o = D.sim.bots[0]; o.out = true; o.outT = D.sim.t; o.fade = 99; D.gore.erupt(o, false); D.gore.oddOut(o); }); await page.evaluate(bare); await page.waitForTimeout(650); await page.screenshot({ path: path.join(out, 'look-b.png') });
    if (errs.length) console.log('look ERRORS', [...new Set(errs)].slice(0, 5)); await browser.close(); }
  console.log('done');
})().catch(e => { console.log('STOPPED', e.stack); process.exit(1); });
