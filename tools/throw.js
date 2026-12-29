/* node throw.js <out.jpg> <fort>:<bunny>:<angle>[:<tap>[:<strength>]] ...   films one throw per row in the real game, to see whether a trick really happens. The angle is in radians (0 is flat, 1.57 straight up), the tap in seconds after the throw (0 for none), the strength from 0 to 1. Put r after the fort for Round 2.
   node throw.js x.jpg c3:fluff:0 f8r:clod:.15 v13:clod:.02 */
const { open } = require('./pw.js'), S = require('./saves.js'), L = require('../app/js/levels.js'), fs = require('fs'), { execFileSync } = require('child_process'); const [, , out, ...rows] = process.argv, AT = [0, .6, 1.1, 1.8, 3];
(async () => {
  const { browser, page, errs } = await open({ save: S.some(486), w: 900, h: 405, dpr: 1, args: ['--allow-file-access-from-files'] }), dir = fs.mkdtempSync('/tmp/throw-'), all = []; await page.evaluate(() => { window.requestAnimationFrame = () => 0; });
  for (const row of rows) { const [key, bunny, a, tap = 0, pow = 1] = row.split(':'), two = L.index(key) < 0, id = two ? key.slice(0, -1) : key;
    const pics = await page.evaluate(([i, two, bunny, a, tap, pow, AT]) => { const P = [], run = s => { for (let k = 0; k < Math.round(s * 60); k++) Dust.tickBy(1 / 60); }, snap = () => { Dust.draw(); P.push(document.getElementById('view').toDataURL('image/jpeg', .85)); }; Dust.play(i, { mode: two ? 'two' : 'one' }); run(3); Dust.sim.loaded = bunny; snap(); Dust.sim.launch(-Math.cos(a) * 2.3 * pow, -Math.sin(a) * 2.3 * pow); let t = 0; for (const x of AT.slice(1)) { if (tap && t < tap && x >= tap) { run(tap - t); Dust.sim.tap(); t = tap; } run(x - t); t = x; snap(); } return P; }, [L.index(id), two, bunny, +a, +tap, +pow, AT]);
    all.push(pics.map((p, k) => { const f = `${dir}/${all.length}-${k}.jpg`; fs.writeFileSync(f, Buffer.from(p.split(',')[1], 'base64')); return f; })); }
  if (errs.length) console.log(errs.slice(0, 3).join('\n')); await browser.close();
  execFileSync('python3', ['-I', '-c', `
import sys,json
from PIL import Image
R=json.loads(sys.argv[1]);w,h=480,216;o=Image.new('RGB',(w*max(map(len,R)),h*len(R)))
for i,r in enumerate(R):
    for k,f in enumerate(r):o.paste(Image.open(f).convert('RGB').resize((w,h),Image.LANCZOS),(k*w,i*h))
o.save(sys.argv[2],quality=88);print(o.size)`, JSON.stringify(all), out], { stdio: 'inherit' });
})();
