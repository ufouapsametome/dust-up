/* node lessonfilm.js <lesson,lesson,...> <out.jpg> [pictures of each, 5]      the little scenes that explain something, the way the player sees them, card and all: node lessonfilm.js pigeon66,vane66 /tmp/x.jpg */
const { open } = require('./pw.js'), S = require('./saves.js'), L = (() => { try { return require('../app/js/lessons11.js'); } catch (e) { return require('../app/js/levels.js'); } })(), { execFileSync } = require('child_process'), fs = require('fs'), [, , which, out, n = 5] = process.argv;
(async () => {
  const { browser, page: p, errs } = await open({ save: S.met(), dpr: 1 }), F = [], dir = fs.mkdtempSync('/tmp/lesson-'); await p.waitForTimeout(300); await p.evaluate(() => { window.requestAnimationFrame = () => 0; });
  for (const k of which.split(',')) { const d = L.DEMOS[k]; if (!d) { console.log('no lesson called', k); continue; } const len = (d.shot2 ? d.gap || 3 : 0) + (d.shot3 ? d.gap || 3 : 0) + (d.len || 5); await p.evaluate(([k, w]) => { const q = [Parcel, window.Lodge5].find(q => q && w >= q.first && w < q.first + 4); Dust.teach(k, q ? q.room + w - q.first : Math.max(0, w), () => {}); }, [k, d.world]); let t = 0; for (let i = 0; i < +n; i++) { const to = 1.6 + len * (i + .35) / +n; await p.evaluate(s => { for (let q = 0; q < s * 60; q++) Dust.tickBy(1 / 60); Dust.draw(); }, to - t); t = to; const f = `${dir}/${F.length}.png`; await p.screenshot({ path: f }); F.push([f, k + '  ' + (t - 1.6).toFixed(1) + ' s']); } }
  if (errs.length) console.log('ERRORS', [...new Set(errs)].slice(0, 3)); await browser.close(); if (!F.length) return;
  execFileSync('python3', ['-I', '-c', `
import sys,json
from PIL import Image,ImageDraw,ImageFont
out,c=sys.argv[1],int(sys.argv[2]);fs=json.loads(sys.argv[3]);w=2000//c;ft=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',12);ims=[]
for f,t in fs:
    m=Image.open(f).convert('RGB');m=m.resize((w,round(m.height*w/m.width)),Image.LANCZOS);ImageDraw.Draw(m).text((5,3),t,fill='white',font=ft,stroke_width=2,stroke_fill='black');ims.append(m)
h=max(m.height for m in ims);o=Image.new('RGB',(w*c,h*((len(ims)+c-1)//c)))
for i,m in enumerate(ims):o.paste(m,((i%c)*w,(i//c)*h))
o.save(out,quality=86);print(o.size)`, out, String(n), JSON.stringify(F)], { stdio: 'inherit' });
})();
