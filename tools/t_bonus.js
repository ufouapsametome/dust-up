/* node t_bonus.js [rules] [page]      the bonus levels, from one end to the other. Without a word: everything.
     rules   every level can be won (by its written line, or by its pilot in pilots13.js), and a game played again from its log ends the same way
     page    every level opens and draws, cards, triggers, Easter eggs, map, totals, progress code */
(async () => {
  'use strict';
  const want = process.argv.slice(2), on = k => !want.length || want.includes(k); let ok = 0, bad = 0; const say = (t, v, x = '') => { v ? ok++ : bad++; if (!v || !/^\./.test(t)) console.log(v ? 'ok  ' : 'FAIL', t.replace(/^\./, ''), x); };
  const Lab = require('./lab.js'), Sim = require('../app/js/sim.js'), Levels = require('../app/js/levels.js'), PL = require('./pilots13.js'), ALL = Levels.bonus13.ALL, W = Levels.WORLDS;

  /* a game that wins, the way it is known to be done */
  const winner = id => { const lv = Lab.level(id), line = (lv.lines || [])[0]; let s = null, how = '', tries = 0; if (PL.PILOTS[id]) { while (tries < 60 && !(s && s.over === 'win')) s = PL.fly(id, 500 + tries++, .5, .035); how = `pilot, game ${tries}`; } else if (line) { s = Lab.play(lv, line.slice(1), { still: 1 }); Lab.finish(s); how = 'written line'; } return { lv, s, how }; };

  if (on('rules')) {
    say('48 levels', ALL.length === 48, ALL.length); say('eight Easter eggs, and every campaign has one for its balls and one for its stars', ALL.filter(d => d.by[0] === 'egg').length === 8 && [0, 1, 2, 3, 4, 5, 6, 7, 8].every(c => ['pom', 'star'].every(k => ALL.some(d => d.c === c && d.by[0] === k && d.by[1] === undefined))));
    say('names, tips and texts are there, and the tips fit', ALL.every(d => d.name && d.rule && d.rule.length === 2 && d.hints.length === 3 && d.star && d.pom[0] < d.pom[1] && d.tip.length <= 54), ALL.filter(d => d.tip.length > 54).map(d => d.id).join(' '));
    const again = (lv, log) => { const s = new Sim(lv); for (const e of log) { while (s.n < e[1] && !s.over) s.step(); if (e[0] === 'L') s.launch(e[2], e[3]); else if (e[0] === 'T') s.tap(); } let n = 0; while (!s.over && n++ < 120 * 90) s.step(); return s; };
    for (const d of ALL) {
      const { lv, s, how } = winner(d.id);
      const r = s && s.over === 'win' ? again(lv, s.log) : null, same = r && r.over === s.over && r.score === s.score && r.shots === s.shots; say(`${d.id} ${d.name}`, !!same, s ? `${s.over} (${how}) ${s.score} points with ${s.shots} of ${lv.q.length}${s.over === 'win' && !same ? ' BUT PLAYED AGAIN IT IS ' + (r && [r.over, r.score, r.shots].join(' ')) : ''}` : 'nobody knows how');
    }
  }

  /* somebody who throws anywhere and taps whenever: a level that is supposed to be hard must not fall for that. (That is how a level turned up that was won by losing it.) And however badly it goes, it has to come to an end, and soon: nobody wants to sit there after the last throw */
  if (on('rules')) {
    const P = require('./player.js'), SOFT = { bx3: 1, bx8: 1, bx19: 1 }, off = [], open = [], slow = [], N = 14; P.seed(77); const dice = () => { const g = P.gauss(); return .5 * (1 + Math.sign(g) * Math.sqrt(1 - Math.exp(-2 * g * g / Math.PI))); };
    for (const d of ALL) {
      let w = 0, un = 0, wait = 0;
      for (let i = 0; i < N; i++) {
        const s = new Sim(Lab.level(d.id)); let n = 0, tap = null, next = .3, last = 0;
        while (!s.over && n++ < 120 * 240) {
          if (s.canLaunch() && s.winT < 0 && s.t > next) { const a = (-12 + dice() * 92) * Math.PI / 180, p = Sim.SLING.pull * (dice() < .7 ? 1 : .5 + dice() * .5); s.launch(-Math.cos(a) * p, -Math.sin(a) * p); last = s.t; tap = dice() < .6 ? s.t + .2 + dice() * 1.6 : null; next = s.t + .6 + dice() * 1.5; }
          if (tap && s.t > tap) { const b = s.last; if (b && !b.dead) s.tap(); tap = dice() < .3 ? s.t + .2 + dice() : null; } s.step(); s.events.length = 0;
        }
        if (s.over === 'win') w++; if (!s.over) un++; wait = Math.max(wait, s.t - last);
      }
      if (w > N * .4 && !SOFT[d.id]) off.push(`${d.id} ${w} of ${N}`); if (un) open.push(`${d.id} ${un} of ${N}`); else if (wait > 24) slow.push(`${d.id} ${wait.toFixed(0)} s`);
    }
    say('nobody wins a hard one by throwing at random', !off.length, off.join(', ')); say('every game comes to an end by itself', !open.length, open.join(', ')); say('and nobody waits long for it', !slow.length, slow.join(', '));
  }

  if (on('page')) {
    const { open } = require('./pw.js'), S = require('./saves.js'); const { browser, page, errs } = await open({ dpr: 1, init: require('./drive.js') }); await page.waitForTimeout(600); await page.evaluate(() => { for (const k in Levels.DEMOS) Dust.save.seen[k] = 1; window.__toast = []; });
    const fail = () => { const L = errs.filter(e => !/ERR_FILE_NOT_FOUND|autoplay/i.test(e)); errs.length = 0; return L; };
    for (const d of ALL) {
      const r = await page.evaluate(async id => { const wait = ms => new Promise(f => setTimeout(f, ms)), i = Levels.index(id); Dust.play(i, { mode: 'one' }); await wait(60); const vis = () => { const e = document.querySelector('.rules13'); return !!e && e.getClientRects().length > 0; }, card = vis(); if (card) document.querySelector('[data-go=resume]').click(); await wait(30); for (let k = 0; k < 90; k++) Dust.frameBy(1 / 60, k % 10 === 0); document.getElementById('bPause').click(); await wait(10); const again = (document.querySelector('#card .again13') || {}).textContent; document.querySelector('[data-go=resume]').click(); await wait(10); const s = Dust.sim; if (s.canLaunch()) { s.launch(-2, -1.4); for (let k = 0; k < 200; k++) { Dust.frameBy(1 / 60, k % 8 === 0); if (k === 40) s.tap(); } } Dust.play(i, { mode: 'one' }); await wait(30); const twice = vis(); return { card, twice, again, t: s.t, room: Dust.level.room !== undefined, world: Dust.level.world }; }, d.id);
      const E = fail(); say('.' + d.id + ' opens, explains itself once (and again in the pause), and draws', r.card && !r.twice && r.again === d.rule[1] && r.t > 1 && !E.length && r.world === d.world, JSON.stringify(r) + ' ' + E.slice(0, 2).join(' | ').slice(0, 300));
    }
    console.log('    all 48 opened');

    /* ---- a game that wins, thrown in the real page: the same points as in the scripts, and it can be watched again ---- */
    await page.evaluate(() => { window.__raf = window.requestAnimationFrame; window.requestAnimationFrame = () => 0; });
    for (const d of ALL) {
      const { s } = winner(d.id); if (!s || s.over !== 'win') { say(`${d.id} is won in the page`, false, 'nobody won it in the scripts'); continue; }
      const r = await page.evaluate(([i, log]) => { Dust.play(i, { mode: 'one' }); const c = document.querySelector('[data-go=resume]'); if (c && c.getClientRects().length) c.click(); const a = T.drive(log, 120 * 300); for (let k = 0; k < 240; k++) Dust.tickBy(1 / 60); const st = T.st(); let again = null; if (st.btn.includes('watch')) { T.go('watch'); T.run(Math.max(75, Dust.sim.t * 2.2)); again = T.st(); } return { over: a.over, score: a.score, card: st.card, btn: st.btn, again: again && again.card }; }, [Levels.index(d.id), s.log]);
      say(`.${d.id} is won in the page as well, and can be watched again`, (d.id === 'bx1' /* a pinball: Node and the page part ways in the twelfth decimal, and a minute later that is another game. Only the page has to agree with itself */ ? !!r.over && r.again === r.card : r.over === 'win' && r.score === s.score && r.card === 'win' && r.again === 'win') && !r.btn.includes('next'), `${s.score} in the scripts, ${JSON.stringify(r)}`);
    }
    console.log('    all 48 won in the page'); fail(); await page.evaluate(() => { window.requestAnimationFrame = window.__raf; });

    /* ---- what opens them ---- */
    const got = async f => page.evaluate(f => { const S = Dust.save; S.best = {}; S.chal = {}; S.bon13 = {}; const F = new Function('Dust', 'Levels', 'S', f); F(Dust, Levels, S); Dust.map(); return Object.keys(S.bon13).filter(k => /^bx/.test(k)); }, f);
    say('nothing is open at first', !(await got('')).length);
    for (let c = 0; c < 9; c++) for (const k of ['pom', 'star']) {
      const L = await got(`for (const id of Dust.IDS[${c}]) ${k === 'pom' ? 'S.best[id] = { s: 9000, t: 3 }' : 'S.chal[id] = 1'};`), wish = ALL.filter(d => d.c === c && d.by[0] === k).map(d => d.id); say(`.campaign ${c + 1}, all ${k === 'pom' ? 'hairy balls' : 'stars'}`, L.sort().join() === wish.sort().join(), L.join(' ') + ' / ' + wish.join(' '));
      const M = await got(`for (const id of Dust.IDS[${c}].slice(1)) ${k === 'pom' ? 'S.best[id] = { s: 9000, t: 3 }' : 'S.chal[id] = 1'};`); say(`.campaign ${c + 1}, one short`, !M.some(id => ALL.find(d => d.id === id).by[1] === undefined), M.join(' '));
    }
    for (const d of ALL.filter(d => d.by[1] !== undefined && d.by[0] !== 'egg')) { const L = await got(`for (const q of Levels.defs) if (q.world === ${d.by[1]} && !q.bonus13) ${d.by[0] === 'pom' ? 'S.best[q.id] = { s: 9000, t: 3 }' : 'S.chal[q.id] = 1'};`); say(`.${d.id}: ${W[d.by[1]].name}, all ${d.by[0]}`, L.join() === d.id, L.join(' ')); }
    console.log('    all triggers tried'); fail();

    /* ---- they do not count ---- */
    const T = await page.evaluate(() => { const S = Dust.save; S.best = {}; S.chal = {}; const a = JSON.stringify(Dust.IDS.map(L => Dust.tally(L))); for (const d of Levels.bonus13.ALL) { S.best[d.id] = { s: 20000, t: 3 }; S.chal[d.id] = 1; } const b = JSON.stringify(Dust.IDS.map(L => Dust.tally(L))); return a === b; }); say('bonus levels leave the totals of a campaign alone', T);

    /* ---- the map ---- */
    const M = await page.evaluate(async () => { const S = Dust.save, wait = ms => new Promise(f => setTimeout(f, ms)), out = []; S.best = {}; S.chal = {}; S.bon13 = {}; for (const d of Levels.bonus13.ALL) S.bon13[d.id] = 2; delete S.bon13.bx10; delete S.bon13.bx13; for (const w of [...new Set(Levels.bonus13.ALL.map(q => q.world))]) { const d = Levels.bonus13.ALL.find(q => q.world === w); Dust.play(Levels.index(d.id), { mode: 'one' }); await wait(20); const c = document.querySelector('[data-go=resume]'); if (c) c.click(); Dust.map(w); await wait(60); const L = document.querySelector('#levels'), B = [...L.querySelectorAll('button')], t = L.textContent; out.push({ w, n: B.length, t, wants: L.querySelectorAll('.want13').length }); } return out; });
    for (const q of M) { const n = ALL.filter(d => d.world === q.w).length; say(`.${W[q.w].name} is on the map with its levels`, q.n === n + (q.w === 4 ? 4 : q.w === 9 ? 2 : 0), `${q.n} buttons, ${q.wants} locked: ${q.t.slice(0, 160)}`); } say('a locked one says what it wants', M.filter(q => q.wants).length === 2, M.map(q => q.wants).join(' ')); fail();

    /* ---- the Easter eggs, each the way a person would ---- */
    const eggs = await page.evaluate(async () => {
      const E = Bonus13.EGGS, S = Dust.save, wait = ms => new Promise(f => setTimeout(f, ms)), out = [];
      for (const id in E) {
        const e = E[id], bx = Levels.bonus13.ALL.find(d => d.by[1] === e.opens).id; S.bon13 = {}; Dust.play(Levels.index(id), { mode: 'one' }); await wait(20); const c = document.querySelector('[data-go=resume]'); if (c) c.click(); for (let k = 0; k < 40; k++) Dust.frameBy(1 / 60); const s = Dust.sim, before = !!S.bon13[bx]; let how = '';
        const fly = (a, p, secs) => { const A = a * Math.PI / 180, d = Sim.SLING.pull * p; s.launch(-Math.cos(A) * d, -Math.sin(A) * d); for (let k = 0; k < secs * 60 && !S.bon13[bx]; k++) Dust.frameBy(1 / 60); };
        if (e.how === 'finger') { for (let k = 0; k < e.n; k++) { const st = { n: k, done: 0 }, [x, y] = e.spot ? e.spot(st) : [e.x, e.y], C = { sim: s, level: Dust.level, mode: Dust.mode, screen: Dust.screen, save: S, keep: () => {}, toast: () => {}, clock: Dust.clock, pic: () => '' }; Bonus13.poke(x, y, C); Dust.frameBy(1 / 60); if (k === e.n - 2) how = S.bon13[bx] ? 'too early' : ''; } }
        else if (e.how === 'idle') { for (let k = 0; k < (e.n - 2) * 10; k++) Dust.frameBy(1 / 10 > .05 ? .05 : .1, k % 40 === 0); how = S.bon13[bx] ? 'too early' : ''; for (let k = 0; k < (e.n + 6) * 20 && !S.bon13[bx]; k++) Dust.frameBy(.05, k % 5 === 0); }
        else if (e.how === 'back') fly(170, 1, 4);
        else if (e.how === 'up') fly(90, 1, 20);
        else { const T = []; for (let a = 8; a <= 84 && !S.bon13[bx]; a += 1.5) for (const p of [1, .85]) { const q = Sim.path(Dust.level, 2.7, 2.62, Math.cos(a * Math.PI / 180) * Sim.speedFor(s.loaded || Dust.level.q[0], Sim.SLING.pull * p, Dust.level), Math.sin(a * Math.PI / 180) * Sim.speedFor(s.loaded || Dust.level.q[0], Sim.SLING.pull * p, Dust.level), 4, 1 / 60, s.loaded || Dust.level.q[0]); let m = 9; for (let i = 0; i < q.length; i += 2) m = Math.min(m, Math.hypot(q[i] - e.x, q[i + 1] - e.y)); T.push([m, a, p]); } T.sort((x, y) => x[0] - y[0]); how = `best ${T[0].map(v => v.toFixed(2)).join('/')}`; for (const [, a, p] of T.slice(0, 1)) fly(a, p, 5); }
        out.push({ id, bx, before, after: S.bon13[bx], how });
      } return out;
    });
    for (const e of eggs) say(`Easter egg in ${e.id} opens ${e.bx}`, !e.before && e.after === 2 && e.how !== 'too early', JSON.stringify(e)); const E1 = fail(); say('no errors on the way', !E1.length, E1.slice(0, 3).join(' | ').slice(0, 500));

    /* ---- the code for another phone ---- */
    const s = S.some(300, { diff: 2, spent: 40 }); const C = await page.evaluate(s => { Dust.setSave(JSON.parse(JSON.stringify(s))); const p = Dust.save; p.bon13 = {}; Levels.bonus13.ALL.forEach((d, i) => { if (i % 3 === 2) return; p.bon13[d.id] = 1 + i % 3; if (i % 2) { p.bon13['r' + d.id] = 1; p.best[d.id] = { s: 1230 * i, t: i % 4 }; } if (i % 5 === 1) p.chal[d.id] = 1; }); const code = Dust.toCode(p), q = Dust.fromCode(code), plain = p => JSON.stringify([Object.entries(p.bon13).sort(), Object.entries(p.best).map(([k, b]) => [k, Math.round(b.s / 10), b.t]).sort(), Object.keys(p.chal).sort()]); const old = code.replace(/^BONE-[^.]*\./, ''), r = Dust.fromCode(old); let broken = 0; for (let k = 6; k < code.indexOf('.'); k += 3) { const x = code.slice(0, k) + (code[k] === 'A' ? 'B' : 'A') + code.slice(k + 1); let v; try { v = Dust.fromCode(x); } catch (e) { v = null; } if (v && plain(v) !== plain(p)) broken++; } return { same: !!q && plain(q) === plain(p), old: !!r && Object.keys(r.best).filter(k => !/^bx/.test(k)).length === Object.keys(p.best).filter(k => !/^bx/.test(k)).length, broken, len: code.length }; }, s);
    say('the progress code takes the bonus levels along', C.same, `${C.len} letters`); say('a code from before still works', C.old); say('a code with a typing mistake in it is turned down', C.broken === 0, C.broken); const E2 = fail(); say('no errors at the end', !E2.length, E2.slice(0, 3).join(' | ').slice(0, 500)); await browser.close();
  }
  console.log(bad ? `\n${bad} FAILED, ${ok} ok` : `\nall ${ok} ok`); process.exit(bad ? 1 : 0);
})();
