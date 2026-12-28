/* node act.js jobs.json out.jpg   run small scripts in the page and photograph the result; every job starts from its own save */
const { open } = require('./pw.js'), fs = require('fs'); const { execFileSync } = require('child_process');
(async () => {
  const jobs = require(require('path').resolve(process.argv[2])), out = process.argv[3], cols = +process.argv[4] || 2, tmp = fs.mkdtempSync('/tmp/act-'), names = []; let all = [];
  for (const [i, j] of jobs.entries()) {
    const { browser, page, errs } = await open({ save: j.save, w: j.w, h: j.h, dpr: j.dpr || 2, init: j.init });
    await page.waitForTimeout(j.wait0 || 500); let r; try { r = await page.evaluate(j.run); } catch (e) { r = 'THREW ' + e.message; } await page.waitForTimeout(j.wait || 700); if (j.then) { try { r = await page.evaluate(j.then); } catch (e) { r = 'THREW ' + e.message; } await page.waitForTimeout(j.wait2 || 500); }
    const f = `${tmp}/${String(i).padStart(2, '0')}.png`; await page.screenshot({ path: f }); names.push(f); if (r !== undefined && r !== null) console.log(i, j.name || '', typeof r === 'string' ? r : JSON.stringify(r)); if (errs.length) { console.log(i, j.name, 'ERRORS', errs.slice(0, 5)); } await browser.close();
  }
  execFileSync('python3', ['-I', '-c', `
import sys
from PIL import Image
fs=sys.argv[3:];cols=int(sys.argv[2]);w=915
ims=[Image.open(f).convert('RGB') for f in fs];ims=[m.resize((w,round(m.height*w/m.width)),Image.LANCZOS) for m in ims];h=max(m.height for m in ims);rows=(len(ims)+cols-1)//cols
o=Image.new('RGB',(w*cols,h*rows));[o.paste(m,((i%cols)*w,(i//cols)*h)) for i,m in enumerate(ims)];o.save(sys.argv[1],quality=88);print(o.size)`, out, String(cols), ...names], { stdio: 'inherit' });
})();
