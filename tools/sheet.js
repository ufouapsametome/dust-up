/* A level can also be written id:plan:seed, for a Round 2 fort that has not been chosen yet.
   node sheet.js <regex or ids with commas> <out.jpg> [cols] [one|two|both] [seconds]   what the forts look like, many to a page, straight from the game's own canvas */
const { open } = require('./pw.js'), S = require('./saves.js'), L = require('../app/js/levels.js'), fs = require('fs'), { execFileSync } = require('child_process');
const [, , pat, out, cols = 4, which = 'one', secs = .4] = process.argv, W = +process.env.W || 760, H = +process.env.H || 342;
const extra = process.env.EXTRA ? fs.readFileSync(process.env.EXTRA, 'utf8') : ''; if (extra) new Function('Levels', extra)(L);
(async () => {
  const ids = pat.includes(',') ? pat.split(',') : L.defs.map(d => d.id).filter(id => new RegExp('^(' + pat + ')$').test(id)), jobs = []; for (const id of ids) for (const m of which === 'both' ? ['one', 'two'] : [which]) jobs.push([id, m]);
  const { browser, page, errs } = await open({ save: S.some(486), w: W, h: H, dpr: 1, args: ['--allow-file-access-from-files'] }); await page.evaluate(x => { window.requestAnimationFrame = () => 0; if (x) new Function('Levels', x)(Levels); }, extra); await page.waitForTimeout(150); const dir = fs.mkdtempSync('/tmp/sheet-'), files = [];
  for (let [id, m] of jobs) {
    let rec = null, full = id; if (id.includes(':')) { const [q, g, s] = id.split(':'); id = q; m = 'two'; rec = { g, s: +s }; }
    let r; try { r = await page.evaluate(([i, m, secs, rec]) => { if (rec) Levels.DATA.TWO[Levels.defs[i].id] = rec; Dust.play(i, { mode: m }); const q = document.querySelector('#card [data-go]'); if (Dust.screen !== 'play' && q) q.click(); for (let k = 0; k < 150 + secs * 60; k++) Dust.tickBy(1 / 60); Dust.draw(); const c = document.getElementById('view'); return c.toDataURL('image/jpeg', .86); }, [L.index(id), m, +secs, rec]); } catch (e) { console.log(id, m, 'THREW', e.message.slice(0, 200)); continue; }
    const f = `${dir}/${files.length}.jpg`; fs.writeFileSync(f, Buffer.from(r.split(',')[1], 'base64')); files.push([f, full + (m === 'two' && !rec ? ' II' : '') + '  ' + (L.defs.find(d => d.id === id) || {}).name]);
  }
  if (errs.length) console.log('ERRORS', errs.slice(0, 4).join('\n').slice(0, 900)); await browser.close(); if (!files.length) return;
  execFileSync('python3', ['-I', '-c', `
import sys,json
from PIL import Image,ImageDraw,ImageFont
out,cols=sys.argv[1],int(sys.argv[2]);fs=json.loads(sys.argv[3]);w=min(760,2000//cols)
ft=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',max(11,w//40));ims=[]
for f,t in fs:
    m=Image.open(f).convert('RGB');m=m.resize((w,round(m.height*w/m.width)),Image.LANCZOS);d=ImageDraw.Draw(m);d.text((6,4),t,fill='white',font=ft,stroke_width=2,stroke_fill='black');ims.append(m)
h=max(m.height for m in ims);rows=(len(ims)+cols-1)//cols;o=Image.new('RGB',(w*cols,h*rows))
for i,m in enumerate(ims):o.paste(m,((i%cols)*w,(i//cols)*h))
o.save(out,quality=86);print(o.size)`, out, String(cols), JSON.stringify(files)], { stdio: 'inherit' });
})();
