/* node filmway.js <level>[:way],... <out.jpg> [from, 0] [every, .8] [pictures, 8] [in a row, 4]      a way to win that is written beside a level, played in the real page, as a strip of pictures.
     node filmway.js dlp20,ddm20r:0 /tmp/x.jpg .5 1.3 12
   An r behind the level is Round 2, and :1 is the second way. Seconds are counted from the first throw. */
const { open } = require('./pw.js'), S = require('./saves.js'), L = require('../app/js/levels.js'), B = require('./lab.js'), P = require('./player.js'), helpers = require('./drive.js'), { execFileSync } = require('child_process'), fs = require('fs'), [, , jobs, out, t0 = 0, step = .8, n = 8, cols = 4] = process.argv;
(async () => {
  const { browser, page: p, errs } = await open({ save: S.met(), init: helpers, dpr: 1, args: ['--allow-file-access-from-files'] }), F = [], dir = fs.mkdtempSync('/tmp/way-'); await p.waitForTimeout(300); await p.evaluate(() => { window.requestAnimationFrame = () => 0; });
  for (const job of jobs.split(',')) {
    const [key, li = 0] = job.split(':'), two = L.index(key) < 0, id = two ? key.slice(0, -1) : key, lv = B.level(key), [tag, ...th] = B.linesOf(key)[+li]; let log = null; P.seed(5); for (let i = 0; i < 12 && !log; i++) { const s = B.finish(B.play(lv, th.map(t => i ? B.unsteady(t, .4) : B.parse(t)), { still: 1 })); if (s.over === 'win') log = s.log.slice(); } if (!log) { console.log(key, 'was not won'); continue; } console.log(key, lv.name + ':', tag);
    await p.evaluate(([i, two]) => { Dust.play(i, { mode: two ? 'two' : 'one' }); for (let k = 0; k < 400 && Dust.screen !== 'play'; k++) { const b = [...document.querySelectorAll('#card [data-go], #tale button, #lesson button')].find(q => q.offsetParent); if (b) b.click(); Dust.tickBy(1 / 60); } }, [L.index(id), two]);
    for (let i = 0; i < +n; i++) { const u = await p.evaluate(([log, until]) => { const D = Dust, dt = Sim.STEP / D.pace / [.8, 1, 1.25][D.opt.pace] * 1.0000001; window.LOG = log || window.LOG; let g = 0; while (g++ < 1e5 && D.sim && D.sim.n < until) { while (LOG.length && LOG[0][1] <= D.sim.n) { const e = LOG.shift(); if (e[0] === 'L') D.fire(e[2], e[3]); else if (e[0] === 'T') D.sim.tap(); } D.tickBy(dt); if (D.sim.over && D.screen !== 'play') break; } D.draw(); return document.getElementById('view').toDataURL('image/jpeg', .9); }, [i ? null : log, Math.round((+t0 + i * +step) * 120)]), f = `${dir}/${F.length}.jpg`; fs.writeFileSync(f, Buffer.from(u.split(',')[1], 'base64')); F.push([f, `${key}  ${(+t0 + i * +step).toFixed(1)} s`]); } }
  if (errs.length) console.log('ERRORS', [...new Set(errs)].slice(0, 3)); await browser.close(); if (!F.length) return;
  execFileSync('python3', ['-I', '-c', `
import sys,json
from PIL import Image,ImageDraw,ImageFont
out,c=sys.argv[1],int(sys.argv[2]);fs=json.loads(sys.argv[3]);w=2000//c;ft=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',13);ims=[]
for f,t in fs:
    m=Image.open(f).convert('RGB');m=m.crop((round(m.width*.2),0,m.width,m.height));m=m.resize((w,round(m.height*w/m.width)),Image.LANCZOS);ImageDraw.Draw(m).text((5,3),t,fill='white',font=ft,stroke_width=2,stroke_fill='black');ims.append(m)
h=max(m.height for m in ims);o=Image.new('RGB',(w*c,h*((len(ims)+c-1)//c)))
for i,m in enumerate(ims):o.paste(m,((i%c)*w,(i//c)*h))
o.save(out,quality=86);print(o.size)`, out, String(cols), JSON.stringify(F)], { stdio: 'inherit' });
})();
