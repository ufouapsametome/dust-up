/* node shots.js <out.jpg> <cols> <jobs.json> [width of each picture]      (8.5)
   Opens the game on a simulated phone for each job and photographs it, several times if asked, into one sheet.
   job: { name, save: 'met' | 'all' | 'new' | 'some60', gags: 1, w, h, dpr, init: "js run before the page", run: "js", at: [ms, ms, ...] (photographs that long after run), steps: [{ run, wait }] } */
const path = require('path'), fs = require('fs'), { execFileSync } = require('child_process'), [,, out, cols = 2, jobsFile, width = 915] = process.argv, { open } = require('./pw.js'), S = require('./saves.js'), helpers = require('./drive.js');
(async () => {
  const jobs = require(path.resolve(jobsFile)), tmp = fs.mkdtempSync('/tmp/shots-'), names = [], labels = [];
  for (const [i, j] of jobs.entries()) {
    const save = !j.save || j.save === 'met' ? S.met() : j.save === 'all' ? S.all() : j.save === 'new' ? undefined : /^some/.test(j.save) ? S.some(+j.save.slice(4)) : j.save;
    const { browser, page, errs } = await open({ save, w: j.w, h: j.h, dpr: j.dpr || 2, gags: j.gags, init: j.init ? new Function(j.init) : helpers });
    if (j.init) await page.evaluate(helpers); await page.waitForTimeout(j.wait0 || 500);
    const shot = async tag => { const f = `${tmp}/${String(names.length).padStart(3, '0')}.png`; await page.screenshot({ path: f }); names.push(f); labels.push(`${j.name || i} ${tag}`); };
    let r; try { if (j.run) r = await page.evaluate(j.run); } catch (e) { r = 'THREW ' + e.message; }
    if (r !== undefined && r !== null) console.log(i, j.name || '', typeof r === 'string' ? r : JSON.stringify(r));
    let t0 = Date.now(); for (const ms of j.at || (j.steps ? [] : [j.wait || 700])) { const left = ms - (Date.now() - t0); if (left > 0) await page.waitForTimeout(left); await shot(ms + 'ms'); }
    for (const [k, s] of (j.steps || []).entries()) { let q; try { q = await page.evaluate(s.run); } catch (e) { q = 'THREW ' + e.message; } if (q !== undefined && q !== null) console.log(i, j.name || '', 'step', k, typeof q === 'string' ? q : JSON.stringify(q)); t0 = Date.now(); for (const ms of s.at || [s.wait === undefined ? 400 : s.wait]) { const left = ms - (Date.now() - t0); if (left > 0) await page.waitForTimeout(left); if (!s.quiet) await shot(`${k}:${ms}ms`); } }
    if (errs.length) console.log(i, j.name, 'ERRORS', [...new Set(errs)].slice(0, 6)); await browser.close();
  }
  execFileSync('python3', ['-I', '-c', `
import sys
from PIL import Image, ImageDraw
out=sys.argv[1];cols=int(sys.argv[2]);w=int(sys.argv[3]);n=(len(sys.argv)-4)//2;fs=sys.argv[4:4+n];ls=sys.argv[4+n:]
ims=[Image.open(f).convert('RGB') for f in fs];ims=[m.resize((w,round(m.height*w/m.width)),Image.LANCZOS) for m in ims];h=max(m.height for m in ims);rows=(len(ims)+cols-1)//cols
o=Image.new('RGB',(w*cols,h*rows),(20,10,30));d=ImageDraw.Draw(o)
for i,m in enumerate(ims):
    x=(i%cols)*w;y=(i//cols)*h;o.paste(m,(x,y));d.rectangle([x,y,x+9+7*len(ls[i]),y+15],fill=(0,0,0));d.text((x+4,y+2),ls[i],fill=(255,255,120))
o.save(out,quality=88);print(o.size)`, out, String(cols), String(width), ...names, ...labels], { stdio: 'inherit' });
})().catch(e => { console.log('STOPPED', e.stack); process.exit(1); });
