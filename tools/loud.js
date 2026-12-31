/* How loud the stings for winning and losing come out of the game, against the music of a level. It plays them through the game's own sound code, without speakers,
   and measures them the way broadcasters do (LUFS, in windows of 0.4 seconds). A sting should come out about as loud as the music, or a little under: that is what LOUD in sound.js sets.
   The stings are played with the music switched off, or the title's theme would play along and be measured with them.
   node loud.js [a place's tune, default couch] */
const { open } = require('./pw.js'), S = require('./saves.js'); const tuneName = process.argv[2] || 'couch';
const patch = () => { const Real = window.OfflineAudioContext; window.AudioContext = function () { const c = new Real(2, 48000 * (window.__secs || 8), 48000); Object.defineProperty(c, 'state', { get: () => 'running' }); c.resume = () => Promise.resolve(); c.suspend = () => Promise.resolve(); window.__oac = c; return c; };
  /* K weighting (a shelf that lifts the top, then a high-pass at 38 Hz), then the mean square of every 0.4 s, stepping 0.05 s */
  window.__lufs = b => { const sr = b.sampleRate, n = b.length, W = Math.round(.4 * sr), H = Math.round(.05 * sr), sq = new Float64Array(n);
    const shelf = (() => { const A = Math.pow(10, 4 / 40), w = 2 * Math.PI * 1500 / sr, c = Math.cos(w), al = Math.sin(w) / (2 * .7), r = 2 * Math.sqrt(A) * al, a0 = (A + 1) - (A - 1) * c + r; return [A * ((A + 1) + (A - 1) * c + r) / a0, -2 * A * ((A - 1) + (A + 1) * c) / a0, A * ((A + 1) + (A - 1) * c - r) / a0, 2 * ((A - 1) - (A + 1) * c) / a0, ((A + 1) - (A - 1) * c - r) / a0]; })();
    const high = (() => { const w = 2 * Math.PI * 38 / sr, c = Math.cos(w), al = Math.sin(w) / (2 * Math.SQRT1_2), a0 = 1 + al; return [(1 + c) / 2 / a0, -(1 + c) / a0, (1 + c) / 2 / a0, -2 * c / a0, (1 - al) / a0]; })();
    for (let ch = 0; ch < b.numberOfChannels; ch++) { const d = b.getChannelData(ch); let x1 = 0, x2 = 0, y1 = 0, y2 = 0, u1 = 0, u2 = 0, v1 = 0, v2 = 0; for (let i = 0; i < n; i++) { const x = d[i], y = shelf[0] * x + shelf[1] * x1 + shelf[2] * x2 - shelf[3] * y1 - shelf[4] * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; const v = high[0] * y + high[1] * u1 + high[2] * u2 - high[3] * v1 - high[4] * v2; u2 = u1; u1 = y; v2 = v1; v1 = v; sq[i] += v * v; } }
    const out = []; let sum = 0; for (let i = 0; i < n; i++) { sum += sq[i]; if (i >= W) sum -= sq[i - W]; if (i >= W - 1 && (i - W + 1) % H === 0) out.push(-.691 + 10 * Math.log10(sum / W + 1e-12)); } return out; }; };
const page = async secs => { const q = await open({ save: S.all(), dpr: 1, init: patch }); await q.page.evaluate(s => { window.requestAnimationFrame = () => 0; window.__secs = s; }, secs); return q; };
const render = p => p.evaluate(async () => { const b = await window.__oac.startRendering(); return window.__lufs(b); });
(async () => {
  let q = await page(14); await q.page.evaluate(n => { Sound.start(); Sound.song(n); }, tuneName); await q.page.waitForFunction(n => Sound.playing === n, tuneName, { timeout: 30000 }); let m = (await render(q.page)).slice(30).sort((a, b) => a - b); await q.browser.close();
  const music = m[m.length >> 1]; console.log(`music (${tuneName}, as it plays during a level)`.padEnd(52), music.toFixed(1), 'LUFS in a typical moment');
  let bad = 0; const row = (name, v, want) => { const d = v - music, okay = d <= .3 && d >= want; if (!okay) bad++; console.log(name.padEnd(52), v.toFixed(1), 'LUFS at its loudest,', (d >= 0 ? '+' : '') + d.toFixed(1), 'dB against the music', okay ? ' ok' : ` NOT between ${-want} under and level`); };
  for (const [call, name] of [...['win', 'win_far', 'win_tide', 'win_tv', 'win_yard', 'win_fridge', 'win_mars'].map((n, c) => [['win', c], n]), [['lose'], 'lose']]) {
    q = await page(5); await q.page.evaluate(() => { Sound.set('music', 0); Sound.start(); }); await q.page.waitForTimeout(2500); await q.page.evaluate(a => Sound.go(...a), call); await q.page.waitForFunction(n => Sound.rang === n, name, { timeout: 8000 }).catch(() => { bad++; console.log('  the recording', name, 'did not play'); }); row(name, Math.max(...await render(q.page)), -3); await q.browser.close(); }
  for (const k of ['won', 'lost']) { q = await page(4); await q.page.evaluate(k => { Sound.set('music', 0); Sound.start(); Sound.kit.S[k](); }, k); row(`${k} (what the game makes up if a recording is late)`, Math.max(...await render(q.page)), -9); await q.browser.close(); }
  console.log(bad ? bad + ' out of range' : 'all in range'); process.exit(bad ? 1 : 0);
})();
