/* node sheet_gags.js <out folder> [regex of gags, or .] [WxH, 915x412] [seconds into each panel, 1.8] [columns, 4]     every panel of the cutaway gags as it looks in the game, six rows to a picture.
   Also counts the words that did not fit: captions that needed a fourth line, and anything drawn off the screen. */
const fs = require('fs'), { open } = require('./pw.js'); const out = process.argv[2] || '.', re = process.argv[3] || '.', [w, h] = (process.argv[4] || '915x412').split('x').map(Number), at = +process.argv[5] || 1.8, cols = +process.argv[6] || 4;
(async () => {
  const { browser, page: p, errs } = await open({ w, h, dpr: 1, gags: 1 }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const L = await p.evaluate(re => MacabreStories.filter(s => new RegExp(re).test(s.id)).flatMap(s => s.panels.map((q, i) => [s.id, i])), re); const per = cols * 6; let n = 0;
  for (let k = 0; k < L.length; k += per) {
    const d = await p.evaluate(([L, w, h, at, cols]) => { const c = document.createElement('canvas'); c.width = w * cols; c.height = h * Math.ceil(L.length / cols); const q = c.getContext('2d'), t = document.createElement('canvas'); t.width = w; t.height = h; const g = t.getContext('2d');
      L.forEach(([id, i], n) => { if (Macabre.current !== id) { Macabre.stop(); Macabre.play(id); } Macabre.panel = i; Macabre.time = at; g.setTransform(1, 0, 0, 1, 0, 0); Macabre.draw(g, w, h, 1, [18, 18]); q.drawImage(t, n % cols * w, Math.floor(n / cols) * h); q.fillStyle = '#0f0'; q.font = '14px monospace'; q.fillText(id.slice(4) + '.' + (i + 1), n % cols * w + w - 60, Math.floor(n / cols) * h + h - 22); }); Macabre.stop(); return c.toDataURL('image/jpeg', .8); }, [L.slice(k, k + per), w, h, at, cols]);
    fs.writeFileSync(`${out}/gags${String(n++).padStart(2, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
  }
  console.log(L.length, 'panels', n, 'pictures', 'errors', errs); await browser.close();
})().catch(e => { console.log('STOPPED', e.stack); process.exit(1); });
