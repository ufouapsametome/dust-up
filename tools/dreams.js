/* node dreams.js <out.jpg> <gags or all> [one|two] [width of each picture]      (9.1)
   How each gag begins and ends, in its own level, one row to a gag: the camera has reached the star; the level ripples; the first picture comes out of the haze; it is there; the last picture melts back; the level again.
   Gags as mac_03 or just 3, with commas. The level is played up to the gag's cue with one ordinary throw, then the gag is started by hand. Says who the star is, and where she was found. */
const { open } = require('./pw.js'), S = require('./saves.js'), helpers = require('./drive.js'), fs = require('fs'), { execFileSync } = require('child_process');
(async () => {
  const [,, out, which = 'all', round = 'one', width = 427] = process.argv, q = await open({ dpr: 1.5, gags: 1, save: S.met(), init: helpers, args: ['--allow-file-access-from-files'] }), p = q.page; await p.waitForTimeout(500);
  const all = await p.evaluate(() => Object.keys(Macabre.HOME)), ids = which === 'all' ? all : which.split(',').map(x => /^\d+$/.test(x) ? 'mac_' + x.padStart(2, '0') : x), tmp = fs.mkdtempSync('/tmp/dreams-'), names = [], labels = [];
  await p.evaluate(() => { window.requestAnimationFrame = () => 0; });
  const shot = async label => { const d = await p.evaluate(() => { Dust.frameBy(1 / 60); return document.querySelector('canvas').toDataURL('image/jpeg', .9); }), f = `${tmp}/${String(names.length).padStart(3, '0')}.jpg`; fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); names.push(f); labels.push(label); };
  const until = f => p.evaluate(f => { const go = new Function('return ' + f); let k = 0; while (!go() && k++ < 1500) Dust.frameBy(1 / 60, false); return k; }, f);
  for (const id of ids) {
    const r = await p.evaluate(([id, two]) => { const [code, cue] = Macabre.HOME[id]; Dust.save.gags = {}; window.GAGS_OFF = 1; Dust.play(Levels.index(code), { mode: two ? 'two' : 'one' }); T.run(2.4); Dust.fire(-1.7, -.8); T.run(cue === 'launch' ? .1 : 1.5); if (cue === 'load') { let k = 0; while (Dust.sim.bunnies.length && !Dust.sim.loaded && k++ < 900) T.run(1 / 60); T.run(.6); } window.GAGS_OFF = 0; const b = Dust.sim.bots.filter(o => !o.carried), o = b.find(x => x.out) || b[0]; Macabre.begin(Dust.level, {}, true); Dust.tryGag(id, o ? { e: 'out', id: o.id, x: o.x, y: o.y } : null); const w = Dust.lead.who; return [code, w.cameo ? 'drops in: ' + w.cameo : w.waiting ? 'in the line' : w.loaded ? 'on the launcher' : w.bunny ? 'thrown: ' + w.bunny.k : w.bot ? w.bot.k + (w.bot.out ? ', out' : '') : w.guest ? 'the guest' : 'nobody', Dust.sim.over || '']; }, [id, round === 'two']); console.log(id, r.join(' | '));
    await p.waitForTimeout(250); await until('!Macabre.leading || Dust.lead.melt !== undefined || Dust.lead.ph === Dust.lead.lens.length - 1 && Dust.lead.t > Dust.lead.lens[Dust.lead.ph] - .25'); await shot(`${id} ${r[0]} ${r[1]}`); await until('!Macabre.leading || Dust.lead.melt > .75'); await shot('ripples'); await until('!Macabre.leading && Macabre.soak < .68'); await shot('comes out'); await until('!Macabre.leading && !Macabre.soak'); await shot('is there');
    await p.evaluate(async id => { const s = Macabre.story(id), n = s.panels.length - 1; Macabre.panel = n; await new Promise(r => setTimeout(r, 350)); Macabre.time = Macabre.long(s.panels[n]) - .05; }, id); await until('Dust.wake && Dust.wake.t > .62'); await shot('melts back'); await until('!Dust.wake'); await shot('the level'); await p.evaluate(() => Dust.map(0));
  }
  if (q.errs.length) console.log('ERRORS', [...new Set(q.errs)].slice(0, 6)); await q.browser.close();
  execFileSync('python3', ['-I', '-c', `
import sys
from PIL import Image, ImageDraw
out=sys.argv[1];w=int(sys.argv[2]);n=(len(sys.argv)-3)//2;fs=sys.argv[3:3+n];ls=sys.argv[3+n:];cols=6
ims=[Image.open(f).convert('RGB') for f in fs];ims=[m.resize((w,round(m.height*w/m.width)),Image.LANCZOS) for m in ims];h=max(m.height for m in ims);rows=(len(ims)+cols-1)//cols
o=Image.new('RGB',(w*cols,h*rows),(20,10,30));d=ImageDraw.Draw(o)
for i,m in enumerate(ims):
    x=(i%cols)*w;y=(i//cols)*h;o.paste(m,(x,y));d.rectangle([x,y,x+9+7*len(ls[i]),y+15],fill=(0,0,0));d.text((x+4,y+2),ls[i],fill=(255,255,120))
o.save(out,quality=88);print(o.size)`, out, String(width), ...names, ...labels], { stdio: 'inherit' });
})().catch(e => { console.log('STOPPED', e.stack); process.exit(1); });
