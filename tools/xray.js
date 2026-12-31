/* node xray.js <out.jpg> <pictures in a row> "<code>@<seconds, with commas>|<throw>|<throw>" ...      (8.7)
   The real game with the outlines of what the rules see laid over the picture: green is a thing, red a robot, blue a bunny, yellow a switch. The picture and the rules can disagree without a single test noticing, as the dish in The Hairy Moon 9 did until somebody looked.
   For example: node xray.js /tmp/a.jpg 2 "m9r@.3,2.2|fluff:14.5" "l18@.3". A throw is written as in lab.js. W and H in front of the command set the size of the screen (900 x 405). */
const { open } = require('./pw.js'), S = require('./saves.js'), L = require('../app/js/levels.js'), { SLING } = require('../app/js/sim.js'), helpers = require('./drive.js'), { parse } = require('./lab.js'), { execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const [, , out, cols = 2, ...jobs] = process.argv; if (!out || !jobs.length) { console.log('node xray.js <out.jpg> <in a row> "m9r@.3,2.2|fluff:14.5" ...'); process.exit(1); }
/* runs in the page: draws every shape of every body where the rules have it */
function outlines() {
  const s = Dust.sim, c = document.querySelector('canvas'), g = c.getContext('2d'), cam = Dust.cam, base = Dust.base, W = c.clientWidth || innerWidth, k = c.width / W, at = p => [W / 2 + (p.x - cam.x) * cam.s, base.g - (p.y - cam.y) * cam.s]; g.save(); g.setTransform(k, 0, 0, k, 0, 0); g.lineWidth = 1.2;
  for (let b = s.world.getBodyList(); b; b = b.getNext()) {
    const u = b.getUserData();
    for (let f = b.getFixtureList(); f; f = f.getNext()) {
      const q = f.getShape(); g.strokeStyle = f.isSensor() ? '#ff0' : u && u.type === 'bot' ? '#f00' : u && u.type === 'bunny' ? '#0ff' : '#0f0'; g.beginPath();
      if (q.getType() === 'circle') { const [x, y] = at(b.getWorldPoint(q.getCenter())); g.arc(x, y, q.getRadius() * cam.s, 0, 7); } else { (q.m_vertices || [q.m_vertex1, q.m_vertex2]).forEach((v, i) => { const [x, y] = at(b.getWorldPoint(v)); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); if (q.getType() === 'polygon') g.closePath(); }
      g.stroke();
    }
  }
  g.restore();
}
(async () => {
  const dir = fs.mkdtempSync('/tmp/xray-'), files = [], names = [], { browser, page, errs } = await open({ save: S.met(), init: helpers, w: +process.env.W || 900, h: +process.env.H || 405, dpr: 1 });
  await page.evaluate(() => { window.requestAnimationFrame = () => 0; const q = document.createElement('style'); q.textContent = '#name,#hint,#thumb{display:none!important}'; document.head.append(q); }); await page.waitForTimeout(200);
  for (const job of jobs) {
    const [head, ...throws] = job.split('|'), [key, times = '.3'] = head.split('@'), two = !L.defs.some(d => d.id === key), id = two ? key.replace(/r$/, '') : key; if (L.index(id) < 0) { console.log('no fort called ' + key); continue; }
    const Q = throws.map(t => { const p = parse(t), a = p.a * Math.PI / 180, d = SLING.pull * p.pow; return { x: -Math.cos(a) * d, y: -Math.sin(a) * d, tap: p.tap === '-' ? 0 : +p.tap, wait: p.wait || .9 }; }); let t = 0, n = 0;
    await page.evaluate(([i, two]) => { Dust.play(i, two ? { mode: 'two' } : {}); for (let k = 0; k < 40; k++) Dust.tickBy(1 / 60); }, [L.index(id), two]);
    for (const till of times.split(',').map(Number)) {
      for (; t < till - 1e-9; t += 1 / 60) {
        if (n < Q.length && await page.evaluate(([q, first]) => { const s = Dust.sim, b = s.last; if (!s.canLaunch() || !first && !(!b || b.dead || b.touchT >= 0 && s.t - b.touchT > q.wait)) return 0; s.launch(q.x, q.y); s.xtap = q.tap; return 1; }, [Q[n], n === 0])) n++;
        await page.evaluate(() => { const s = Dust.sim, b = s.last; if (b && s.xtap > 0 && s.t - b.born >= s.xtap) { s.tap(); s.xtap = 0; } Dust.tickBy(1 / 60); });
      }
      await page.evaluate(() => Dust.draw()); await page.evaluate(outlines); const f = path.join(dir, String(files.length).padStart(3, '0') + '.png'); await page.screenshot({ path: f }); files.push(f); names.push(`${key} ${till} s`);
    }
  }
  await browser.close(); if (errs.length) console.log('the page complained:', errs.slice(0, 3)); if (!files.length) return;
  execFileSync('python3', ['-I', '-c', `
import sys
from PIL import Image, ImageDraw
n = int(sys.argv[2]); k = (len(sys.argv) - 3) // 2; pics = [Image.open(f).convert('RGB') for f in sys.argv[3:3 + k]]; w, h = pics[0].size; o = Image.new('RGB', (w * n, h * ((k + n - 1) // n)))
for i, p in enumerate(pics):
    d = ImageDraw.Draw(p); d.rectangle((0, 0, 110, 16), fill=(0, 0, 0)); d.text((4, 2), sys.argv[3 + k + i], fill=(255, 255, 255)); o.paste(p, (i % n * w, i // n * h))
o.save(sys.argv[1], quality=86); print(sys.argv[1], o.size)`, out, String(cols), ...files, ...names], { stdio: 'inherit' });
})();
