/* node film.js <level> <dx> <dy> <tapAt> <out> [frames] [step]   a throw as a strip of pictures */
const { open } = require('./pw.js'), S = require('./saves.js'), L = require('../app/js/levels.js'), helpers = require('./drive.js'), { execFileSync } = require('child_process'), fs = require('fs'); const [, , id, dx, dy, tap, out, n = 16, step = .25, two = ''] = process.argv;
(async () => { const { browser, page: p, errs } = await open({ save: S.met(), init: helpers, dpr: 1 }); await p.evaluate(() => { window.requestAnimationFrame = () => 0; }); await p.waitForTimeout(200); await p.evaluate(([i, two]) => { Dust.play(i, two ? { mode: 'two' } : {}); for (let k = 0; k < 150; k++) Dust.tickBy(1 / 60); }, [L.index(id), two]); const F = []; fs.mkdirSync('/tmp/film', { recursive: true });
  await p.evaluate(([x, y]) => { Dust.fire(x, y); }, [+dx, +dy]); let t = 0, tapped = +tap <= 0; for (let i = 0; i < +n; i++) { t += +step; tapped = await p.evaluate(([s, tap, done]) => { for (let k = 0; k < s * 60; k++) { Dust.tickBy(1 / 60); const b = Dust.sim.last; if (!done && b && Dust.sim.t - b.born >= tap) { Dust.sim.tap(); done = true; } } Dust.draw(); return done; }, [+step, +tap, tapped]); const f = `/tmp/film/${String(i).padStart(3, '0')}.png`; await p.screenshot({ path: f }); F.push(f); }
  execFileSync('python3', ['-I', '-c', `
import sys
from PIL import Image
fs=sys.argv[2:];w,h=549,247;c=4;o=Image.new('RGB',(w*c,h*((len(fs)+c-1)//c)))
for i,f in enumerate(fs): o.paste(Image.open(f).convert('RGB').resize((w,h)),((i%c)*w,(i//c)*h))
o.save(sys.argv[1],quality=85)`, out, ...F]); console.log('errors', errs); await browser.close(); })();
