/* node shortcuts.js [regex of rounds] [seconds for the second part, 200]      is there a way with fewer bunnies than the written ones need?
   First it takes the shortest written ways, leaves out one throw and changes one of the others in small steps, the angle and where to tap. That finds the bunny who does two jobs at once: one who rings on the way to somewhere else, one who falls off a chain onto a button, a load and a lamp in one go. From a few seconds to a few minutes for each round.
   Then it goes through every way there is, in coarse steps: all throws three degrees apart, from every situation that is really different, up to one bunny less than the shortest written way. That finds the ways nobody thought of, which have nothing to do with the written ones.
   What it finds is thrown 12 times with an unsteady hand. Up to a quarter of the time is luck or a trick shot, and welcome. Half the time or more, and somebody will find it, and then the puzzle is not one any more. Move the things apart, put a wall behind the bell or a roof over the button. Without a regex: every level that has its ways written beside it, which takes hours. */
const L = require('../app/js/levels.js'), B = require('./lab.js'), P = require('./player.js'), [, , pat, CAP = 200] = process.argv, re = pat && new RegExp('^(' + pat + ')$'), seq = (x, y, d) => Array.from({ length: Math.floor((y - x) / d + 1e-9) + 1 }, (_, i) => +(x + i * d).toFixed(2));
const won = (lv, th) => B.finish(B.play(lv, th, { still: 1 })).over === 'win', often = (lv, th) => { P.seed(5); let w = 0; for (let j = 0; j < 12; j++) if (won(lv, th.map(t => B.unsteady(t)))) w++; return Math.round(100 * w / 12); };
const word = q => [q.k, q.a, q.tap, q.pow, q.wait === null ? '' : q.wait].join(':').replace(/:-:1:$|:1:$/, '');

/* one throw less, and one of the others a little different. The bunnies that are left still have to come in the order of the queue */
function oneless(lv, ways, need) {
  const out = [], seen = new Set(); let n = 0, hits = 0;
  for (const w of ways) if (w.length - 1 === need) { const base = w.slice(1).map(t => B.parse(t)); for (let o = 0; o < need; o++) {
    const left = base.filter((q, i) => i !== o); if (left.some((q, i) => q.k !== lv.q[i])) continue;
    left.forEach((q, j) => {
      const t = String(q.tap), x = +t.slice(1), taps = t[0] === 'x' ? seq(x - .9, x + .9, .3).map(v => 'x' + v) : t !== '-' ? seq(+t - .3, +t + .3, .15).map(String) : q.k === 'fluff' ? ['-', '.35', '.8', '1.2'] : ['-'];
      for (const a of seq(-12, 82, t === '-' ? 1 : 1.5)) for (const tap of taps) for (const more of o < left.length ? [0, 3] : [0]) {
        const th = left.map((u, i) => ({ ...u, ...(i === j ? { a, tap } : {}), wait: more && i === o ? (+u.wait || 0) + more : u.wait })), id = th.map(word).join(' '); if (seen.has(id)) continue; seen.add(id); n++;
        if (won(lv, th) && (hits++ < 25 || hits % 5 === 0)) out.push(th.map(word));
      }
    });
  } }
  return [out, n];
}

/* every way there is, in coarse steps */
const flat = k => seq(-10, 83, 3).map(a => `${k}:${a}`), OPTIONS = {
  fluff: [...flat('fluff'), ...[2, 17, 32, 47, 62].map(a => `fluff:${a}:.35`)], clod: [...flat('clod'), ...seq(11, 22, 1.5).map(x => `clod:45:x${x}`)], snacky: [...flat('snacky'), ...[15, 28].flatMap(a => seq(10, 22, 1.5).map(x => `snacky:${a}:x${x}`))],
  scooter: [...[-4, 4, 12, 20, 30, 40, 50, 60, 70].map(a => `scooter:${a}`), ...[20, 32, 45, 60].flatMap(a => seq(9, 22.2, 1.1).map(x => `scooter:${a}:x${x}`))]
}, options = k => OPTIONS[k] = OPTIONS[k] || [...flat(k), ...[10, 30, 50, 70].flatMap(a => ['.4', '.8', '1.2'].map(t => `${k}:${a}:${t}`))];
/* what makes one situation different from another: who is out and where the others are, what has been counted, what is open or pressed, and roughly where everything loose lies */
const sig = s => { const st = { ...s.stat }, r = v => Math.round(v / 1.2); for (const q of ['taps', 'run', 'best', 'total', 'broke']) delete st[q]; return JSON.stringify([s.all.map(o => { if (o.out || o.dead) return 1; const p = o.body.getPosition(); return [Math.round((o.hp || 0) * 2), r(p.x), r(p.y)]; }), st, s.items.filter(o => !o.dead).map(o => { const p = o.body.getPosition(); return o.fixed ? [o.id, o.down ? 1 : 0, o.open66 ? 1 : 0, o.body.isActive() ? 1 : 0] : [o.id, r(p.x), r(p.y)]; })]); };
function others(lv, need) {
  const t0 = Date.now(), end = () => Date.now() - t0 > +CAP * 1000, seen = new Set([sig(B.play(lv, [], { still: 0 }))]), wins = []; let front = [[]], n = 0, all = true;
  for (let k = 1; k < need && front.length && wins.length < 40; k++) {
    const next = [];
    outer: for (const st of front) for (const o of options(lv.q[k - 1])) {
      if (end()) { all = false; break outer; } n++; const th = [...st, o], s = B.play(lv, th.map(t => B.parse(t)), { still: 0 }); let g = 0;
      while (!s.over && g++ < 360 && !(s.winT < 0 && B.calm(s))) { s.step(); s.events.length = 0; } while (!s.over && s.winT >= 0) { s.step(); s.events.length = 0; }
      if (s.over === 'win') { wins.push(th); continue; } if (s.over) continue; const q = sig(s); if (seen.has(q)) continue; seen.add(q); next.push([th, s.all.filter(b => b.out || b.dead).length]);
    }
    front = next.sort((a, b) => b[1] - a[1]).map(v => v[0]);
  }
  return [wins, n, all];
}

let bad = 0; for (const d of L.defs) for (const key of [d.id, d.id + 'r']) {
  if (re ? !re.test(key) : !d.lines) continue; const lv = B.level(key), ways = B.linesOf(key); if (!ways.length) continue;
  const need = Math.min(...ways.map(w => w.length - 1)), [a, n] = oneless(lv, ways, need), [b, m, all] = others(lv, need), good = [...a.slice(0, 40), ...b.slice(0, 40)].map(th => [often(lv, th), th.join(' ')]).sort((x, y) => y[0] - x[0]), look = good.length && good[0][0] >= 50; if (look) bad++;
  console.log(key.padEnd(7), lv.name.padEnd(30), `needs ${need}, ${n + m} tries${all ? '' : ' (out of time)'},`, good.length ? `${look ? 'LOOK: ' : ''}shorter ways: ${a.length + b.length}` : 'nothing shorter', good.slice(0, 3).map(([w, t]) => `\n           ${w}%  ${t}`).join(''));
}
console.log(`${bad} rounds with a shortcut that works half the time or more`); process.exitCode = bad ? 1 : 0;
