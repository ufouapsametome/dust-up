/* The tip at the bottom of a level and the note beside the launcher (new in 8.4): neither may lie over a robot, a switch, a bang crate or the other one, in any level, and "Wait for it" may not lie under the tap button.
   Also: no level's name needs a second line in its banner, and no tip is wider than the screen.
   Until 8.3 the tip covered the note in 91 of the 136 levels that had a tip then (160 since 8.7), and a robot in 67 of them, on a screen the size of a Pixel's.
   node t_tips.js [WxH ...]      one size takes about half a minute. Without any, 915x412 */
const { open } = require('./pw.js'), S = require('./saves.js'), L = require('../app/js/levels.js'), helpers = require('./drive.js'); let bad = 0, good = 0; const ok = (c, m) => { if (c) good++; else { bad++; console.log('  FAIL', m); } };
const sizes = process.argv.slice(2).length ? process.argv.slice(2) : ['915x412'];
(async () => {
  for (const z of sizes) {
    const [w, h] = z.split('x').map(Number), q = await open({ save: S.all(), dpr: 1, w, h, init: helpers }), p = q.page; await p.waitForTimeout(400);
    const R = await p.evaluate(async n => {
      window.requestAnimationFrame = () => 0; const out = { tips: 0, notes: 0, list: [], low: [9999, 0] }, over = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
      const box = o => { const c = Math.abs(Math.cos(o.a || 0)), s = Math.abs(Math.sin(o.a || 0)), [x, y] = Dust.toScreen(o.x, o.y), a = (c * (o.w || .8) + s * (o.h || .8)) / 2 * Dust.cam.s, b = (s * (o.w || .8) + c * (o.h || .8)) / 2 * Dust.cam.s, [sx, sy] = Dust.spotOf(x, y); return { left: sx - a, right: sx + a, top: sy - b, bottom: sy + b, area: 4 * a * b }; };
      for (const two of [0, 1]) for (let i = 0; i < n; i++) {
        Dust.play(i, { mode: two ? 'two' : 'one' }); const hint = document.getElementById('hint'), tipped = !hint.hidden, nm = document.getElementById('name'), nb = nm.querySelector('b'), rows = Math.round(nb.offsetHeight / parseFloat(getComputedStyle(nb).lineHeight)), k0 = Dust.level.id + (two ? 'r' : '');
        if (rows > 1) out.list.push(`${k0}: the name "${nb.textContent}" runs over ${rows} lines`); if (nm.offsetHeight > innerHeight * .4) out.list.push(`${k0}: the banner with the name takes ${Math.round(nm.offsetHeight / innerHeight * 100)}% of the height`); if (tipped && hint.offsetWidth > innerWidth * .9) out.list.push(`${k0}: the tip is ${Math.round(hint.offsetWidth / innerWidth * 100)}% of the width`);
        for (let k = 0; k < 200; k++) Dust.tickBy(1 / 60);
        const key = k0, tag = document.getElementById('tag'), noted = tag.classList.contains('on'), hr = hint.getBoundingClientRect(), tr = tag.getBoundingClientRect(), see = [...Dust.sim.bots.map(o => [o.k, box(o)]), ...Dust.sim.items.filter(o => o.sw || o.style === 'switch' || o.k === 'tnt' || o.k === 'dock' || ['coin5', 'rpm5', 'mirror5'].includes(o.k) || o.k === 'spot5' && Dust.level.n9 > 999).map(o => [o.style || o.k, box(o)])];
        if (tipped && !hint.hidden) { out.tips++; out.low = [Math.min(out.low[0], innerHeight - hr.bottom), Math.max(out.low[1], innerHeight - hr.bottom)]; if (hr.left < 0 || hr.right > innerWidth || hr.bottom > innerHeight + .5) out.list.push(`${key}: the tip runs off the screen`); if (noted && over(hr, tr) > 0) out.list.push(`${key}: the tip lies over the note`); for (const [k, b] of see) if (over(hr, b) / b.area > .15) out.list.push(`${key}: the tip covers ${Math.round(over(hr, b) / b.area * 100)}% of a ${k}`); }
        if (noted) { out.notes++; for (const [k, b] of see) if (over(tr, b) / b.area > .15) out.list.push(`${key}: the note covers ${Math.round(over(tr, b) / b.area * 100)}% of a ${k}`); }
        if (i % 60 === 0) await new Promise(r => setTimeout(r));
      }
      return out;
    }, L.defs.length);
    console.log(`${z}: ${R.tips} levels with a tip, the note showing in ${R.notes}; the tip sits ${Math.round(R.low[0])} to ${Math.round(R.low[1])} px above the bottom`); for (const l of R.list.slice(0, 30)) console.log('   ', l);
    ok(R.tips === 840 /* 96 of them in the 48 bonus levels (this counts both rounds, though those have only one),  32 of them in the sixth batch of clockwork, 40 with tidetv_levels.js, 200 up to 9.2, 40 with levels 6 to 10 of Total Rectall, 80 in Nice Package, 80 in The Shag Lodge and 80 with levels 11 to 20 of Total Rectall, and 80 more in The Shag Lodge since its second ten, and 80 more in the second half of Nice Package */, `${z}: 840 levels start with a tip, not ${R.tips} (if tips were added or dropped on purpose, change the number here)`); ok(R.notes === 2 * L.defs.length, `${z}: the note shows at the start of every level (${R.notes} of ${2 * L.defs.length})`); ok(!R.list.length, `${z}: ${R.list.length} places where the tip or the note covers something, or words do not fit`); ok(R.low[0] >= 1.5, `${z}: the tip never touches the bottom edge (${R.low[0].toFixed(1)} px)`);
    /* every bunny thrown away without a tap: "Wait for it" turns up while the tap button is still there */
    const T = await p.evaluate(async ids => { const res = [], over = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
      for (const i of ids) { Dust.play(i); let both = 0, worst = 0, off = 0; for (let k = 0; k < 60 * 90; k++) { if (!document.getElementById('shade').hidden) break; if (Dust.sim.canLaunch() && k % 30 === 0) Dust.fire(-1.9, -.9 + (k % 7) * .05); Dust.tickBy(1 / 60); const hn = document.getElementById('hint'), t = document.getElementById('thumb'); if (!hn.hidden && getComputedStyle(hn).visibility !== 'hidden' && t.classList.contains('on')) { both++; const r = hn.getBoundingClientRect(); worst = Math.max(worst, over(r, t.getBoundingClientRect())); if (r.right > innerWidth || r.left < 0) off++; } } res.push([Dust.level.id, both, Math.round(worst), off]); } return res; }, ['c2', 'q5', 'a12'].map(id => L.index(id)));
    for (const [id, both, worst, off] of T) ok(worst === 0 && off === 0, `${z} ${id}: "Wait for it" and the tap button were up together for ${both} frames, overlapping by ${worst} px², off the screen in ${off}`); ok(z !== '915x412' || T.some(t => t[1] > 0), `${z}: the two were seen together at least once, or this checks nothing ${JSON.stringify(T)}`);
    ok(!q.errs.length, `${z}: no errors ${q.errs.slice(0, 2).join(' ')}`); await q.browser.close();
  }
  console.log(`${good} passed ${bad} failed`);
})();
