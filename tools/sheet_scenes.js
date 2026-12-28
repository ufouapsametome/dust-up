const { open } = require('./pw.js'), S = require('./saves.js'), helpers = require('./drive.js'), { execFileSync } = require('child_process'), fs = require('fs');
(async () => { const { browser, page: p, errs } = await open({ save: S.all(), dpr: 1, init: helpers }); await p.waitForTimeout(400); const ids = process.argv[2].split(',').flatMap(s => { const [a, b] = s.split('-').map(Number); return b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a]; }), at = +(process.argv[4] || .55), fsn = []; fs.mkdirSync('/tmp/sc', { recursive: true });
  for (const n of ids) { const ok = await p.evaluate(([n, at]) => { if (!Scenes[n] || !Scenes[n].len) return 0; Dust.story(n, () => Dust.title()); const L = Scenes[n].len * at; for (let t = 0; t < L; t += 1 / 24) Dust.tickBy(1 / 24); Dust.draw(); return 1; }, [n, at]); if (!ok) continue; const f = `/tmp/sc/${n}.png`; await p.screenshot({ path: f }); fsn.push(f); }
  execFileSync('python3', ['-I', '-c', `
import sys
from PIL import Image,ImageDraw
fs=sys.argv[2:];w,h=549,247;c=4;o=Image.new('RGB',(w*c,h*((len(fs)+c-1)//c)));
for i,f in enumerate(fs):
    m=Image.open(f).convert('RGB').resize((w,h));ImageDraw.Draw(m).text((6,6),f.split('/')[-1][:-4],fill=(255,255,255));o.paste(m,((i%c)*w,(i//c)*h))
o.save(sys.argv[1],quality=86);print(o.size)`, process.argv[3], ...fsn], { stdio: 'inherit' }); console.log(errs.slice(0, 3)); await browser.close(); })();
