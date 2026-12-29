/* For forts where WHEN matters (a patrol that moves on, a pendulum, a boat adrift). lab.js sweep throws at once; these two wait first.
   node wait.js sweep c13r fluff 5 20 1 2.2 - fluff:12 clod:12:-:1:2.6     every angle from 5 to 20, one degree apart, each thrown 2.2 seconds after the throws written at the end (- is the tap, as in lab.js). Who is down after each, grouped
   node wait.js when c13r fluff:15 0 7 .25 fluff:12 clod:12:-:1:2.6        the same throw after every wait from 0 to 7 seconds, a quarter of a second apart: where the gaps in time are
   The answer is a row of 0s and 1s, one for each robot in the order lab.js look lists them, with WON behind it if that ended the game. */
const lab = require('./lab.js'), [mode, code, ...a] = process.argv.slice(2);
if (mode === 'sweep') {
  const [k, from, to, step, wait, tap, ...first] = a, lv = lab.level(code), out = {};
  for (let d = +from; d <= +to + 1e-9; d += +step) { const s = lab.play(lv, [...first, `${k}:${d.toFixed(2)}:${tap || '-'}:1:${wait}`], { still: 1 }), m = lab.mask(s) + (s.over === 'win' ? ' WON' : ''); (out[m] = out[m] || []).push(+d.toFixed(2)); }
  for (const m of Object.keys(out).sort()) console.log(m.padEnd(12), String(out[m].length).padStart(3), ' ', out[m].join(' '));
} else if (mode === 'when') {
  const [th, w0, w1, dw, ...first] = a, lv = lab.level(code), row = [], t = th.split(':'); while (t.length < 4) t.push(t.length === 2 ? '-' : '1');
  for (let w = +w0; w <= +w1 + 1e-9; w += +dw) { const s = lab.play(lv, [...first, `${t.join(':')}:${w.toFixed(2)}`], { still: 1, max: 9 }); row.push(w.toFixed(2) + ' ' + lab.mask(s) + (s.over === 'win' ? ' WON' : '')); }
  console.log(row.join('\n'));
} else console.log('node wait.js sweep <code> <bunny> <from> <to> <step> <wait> [tap] [throws first]   or   node wait.js when <code> <throw> <from> <to> <step> [throws first]');
