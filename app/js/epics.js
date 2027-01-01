/* Dust-Up: the epics. An epic is a level that is not a slingshot level at all. It is another game, with a setting, a look, a tune and rules of its own, told in three chapters: win the first and the picture scrolls on to the second,
   win that and it scrolls on to the third, and then the story ends and Dust-Up goes on as if nothing had happened. This file is what all of them share: opening and closing, the cards, the scrolling, touch, the buttons, the hints,
   what is won and how it is kept. Each epic is a file of its own, epic_….js, that hands itself in with Epics.add.

   WHERE THEY ARE. HOME says which level is which epic. The old fort stays in the level files, untouched and never seen: the scripts that prove the forts go on working, and nothing is renumbered. To take an epic out again, delete its line in HOME.
   WHAT IS WON. One hairy ball for each chapter that is done the way its card asks for (at least one for getting through), one star for the dare of the epic. Both are kept chapter by chapter in save.epic[key], so somebody who comes back for one
   missing ball only has to win that chapter properly; save.best, save.chal and save.fails get the same as from any other level, so the map, the prizes and the progress codes know nothing of epics.
     save.epic[key] = { at: the chapter to go on from, b: balls, one bit a chapter, x: what counts toward the star, one bit a chapter, s: [best points of each chapter], f: [losses in each chapter], won: 1 }

   AN EPIC is { id, name, song, look (the class of its colors), fonts, step: [x, y] how far the next chapter is, pan: seconds of scrolling, one/two: what the cards of each round say, make(api, two) }.
     one / two: { chapters: [{ name, goal, how, ball, hints: [3] } x 3], star: { say, need: bits }, end: the heading of the winning card }
     make returns a world: { scene(k), back(g, v, cam, t), front(g, v, cam, t), opening: seconds, ending(k, t): draws or moves the finale and says true when it is over }
     A scene is { step(h), draw(g, v, t), down(x, y, id), move(x, y, id), up(x, y, id), state: 'play' | 'win' | 'lose', why, after: seconds to watch once it is won, sad: the same once it is lost, ball(), star(), points(), stat() }
   MEASURES. Everything is drawn in units: 960 by 540 is always on the screen, in the middle, and v says how much more there is around it on this phone (v.x and v.y are zero or below, v.w and v.h the whole size). step() runs 60 times a second, always with the same h.
   The rules of an epic have no chance in them (api.rng gives dice that always fall the same way), and no scene draws in step(), so tools/epic_ways.js can play them without a screen.
   window.EPICS_OFF: the test scripts set it, and the old forts are back. */
(function (root) {
  'use strict';
  const HOME = { l14: 'labor', p14: 'clock', d4: 'rake', q11: 'tit', o6: 'wind', f8: 'desk' };
  const ALL = {}, H = 1 / 60, TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }, easy = t => { t = clamp(t, 0, 1); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  const rng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const doc = typeof document !== 'undefined' ? document : null, ROMAN = ['I', 'II', 'III'];
  let host = null, box = null, cv = null, g = null, run = null, W = 800, HH = 400, DPR = 1, view = { x: 0, y: 0, w: 960, h: 540, s: 1, px: 1 }, acc = 0, els = {}, told = '', sayT = 0, sharp = 1, full = 1, meter = 0, meterN = 0;

  /* ---------------- what an epic can use ---------------- */
  const hush = () => {}, K = () => root.Sound && root.Sound.kit || { tone: hush, puff: hush, voice: hush, hz: m => 440 * Math.pow(2, (m - 69) / 12) };
  const heard = (what, a) => { try { return K()[what](...a); } catch (e) { console.error('an epic lost a sound:', e.message); } };          // a sound that goes wrong must never stop the game
  const api = {
    TAU, clamp, lerp, smooth, easy, rng, H,
    canvas(w, h) { const c = doc.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; },
    tone: (...a) => heard('tone', a), puff: (...a) => heard('puff', a), voice: (...a) => heard('voice', a), hz: m => 440 * Math.pow(2, (m - 69) / 12), get ac() { return K().ac || null; },
    chime(list, gap = .07, v = .11, type = 'triangle', len = .3) { list.forEach((m, i) => { const f = api.hz(m); api.tone(f, f, len, v, type, i * gap); api.tone(f * 2, f * 2, len * .6, v * .28, 'sine', i * gap); }); },
    buzz: ms => { if (host) host.buzz(ms); }, get calm() { return !!(host && host.calm); }, get view() { return view; },
    shake(n) { if (run && host && !host.calm) run.shake = Math.max(run.shake, n * [0, .5, 1][host.opt().shake === undefined ? 2 : host.opt().shake]); },
    say(t, sec = 3.2) { if (els.say) { els.say.textContent = t; els.say.classList.toggle('on', !!t); sayT = sec; } },
    pic: n => host ? host.pic(n) : '', get song() { return root.Sound && root.Sound.playing ? root.Sound : null; },
    /* a drawing made once and kept for as long as the epic is open: f(g, w, h) paints it in units, at the sharpness of this screen */
    sprite(key, w, h, f, more = 1) { if (!run) return null; const k = key + '|' + view.px.toFixed(2), S = run.art; if (S[k]) return S[k]; const z = view.px * more, c = api.canvas(w * z, h * z), q = c.getContext('2d'); q.scale(z, z); f(q, w, h); return S[k] = { c, w, h }; },
    stamp(q, s, x, y, a = 0, sx = 1, sy = sx) { if (!s) return; if (!a && sx === 1 && sy === 1) { q.drawImage(s.c, x - s.w / 2, y - s.h / 2, s.w, s.h); return; } q.save(); q.translate(x, y); if (a) q.rotate(a); q.scale(sx, sy); q.drawImage(s.c, -s.w / 2, -s.h / 2, s.w, s.h); q.restore(); },
    /* specks that fly and fade: only to look at, so they may roll real dice */
    specks() { const L = []; return { L, add(o) { if (L.length < 260) L.push({ t: 0, life: 1, vx: 0, vy: 0, gy: 0, drag: 0, r: 3, ...o }); }, step(h) { for (let i = L.length - 1; i >= 0; i--) { const p = L[i]; p.t += h; if (p.t > p.life) { L.splice(i, 1); continue; } p.vy += p.gy * h; const d = Math.exp(-p.drag * h); p.vx *= d; p.vy *= d; p.x += p.vx * h; p.y += p.vy * h; if (p.va) p.a = (p.a || 0) + p.va * h; } }, draw(q, f) { for (const p of L) f(q, p, p.t / p.life); } }; },
    /* a smooth line through points, closed or open, added to the path that is being drawn; and an arm or a leg: a straight piece that is thicker at one end */
    spline(q, P, shut = true, k = .5, start = true) { const n = P.length, at = i => shut ? P[(i + n) % n] : P[clamp(i, 0, n - 1)]; if (start) q.moveTo(P[0][0], P[0][1]); for (let i = 0; i < (shut ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), t = k / 3 * 2; q.bezierCurveTo(b[0] + (c[0] - a[0]) * t / 2, b[1] + (c[1] - a[1]) * t / 2, c[0] - (d[0] - b[0]) * t / 2, c[1] - (d[1] - b[1]) * t / 2, c[0], c[1]); } if (shut) q.closePath(); },
    limb(q, x1, y1, r1, x2, y2, r2) { const a = Math.atan2(y2 - y1, x2 - x1), p = Math.PI / 2; q.moveTo(x1 + Math.cos(a + p) * r1, y1 + Math.sin(a + p) * r1); q.arc(x1, y1, r1, a + p, a + 3 * p); q.lineTo(x2 + Math.cos(a - p) * r2, y2 + Math.sin(a - p) * r2); q.arc(x2, y2, r2, a - p, a + p); q.closePath(); },
    /* lines of text on the canvas, broken to fit. Gives back how tall it came out */
    wrap(q, text, x, y, wide, lead, draw = true) { let n = 0; for (const par of String(text).split('\n')) { let line = ''; for (const w of par.split(' ')) { const t = line ? line + ' ' + w : w; if (line && q.measureText(t).width > wide) { if (draw) q.fillText(line, x, y + n * lead); n++; line = w; } else line = t; } if (draw) q.fillText(line, x, y + n * lead); n++; } return n * lead; }
  };

  /* ---------------- the furniture ---------------- */
  function furnish() {
    box = doc.createElement('section'); box.id = 'epic'; box.hidden = true;
    box.innerHTML = `<canvas aria-label="A different game altogether"></canvas><div class="e-row"><button class="ico" data-ep="pause" aria-label="Pause">${host.svg('pause')}</button><button class="ico" data-ep="redo" aria-label="Start this chapter again">${host.svg('redo')}</button><button class="ico e-help" data-ep="hint" aria-label="A hint" hidden>?</button></div><div class="e-stat"><div class="e-dots"><i></i><i></i><i></i></div><div class="e-ball"><img alt=""><span></span><b></b></div></div><p class="e-say" role="status"></p><div class="e-card" hidden></div>`;
    host.stage.insertBefore(box, doc.getElementById('shade')); cv = box.querySelector('canvas'); g = cv.getContext('2d', { alpha: false });
    els = { stat: box.querySelector('.e-stat'), dots: [...box.querySelectorAll('.e-dots i')], ball: box.querySelector('.e-ball'), img: box.querySelector('.e-ball img'), want: box.querySelector('.e-ball span'), now: box.querySelector('.e-ball b'), say: box.querySelector('.e-say'), card: box.querySelector('.e-card'), help: box.querySelector('.e-help') };
    const at = e => { const [x, y] = host.spot(e); return [x / view.s + view.x, y / view.s + view.y]; }, held = new Set();
    const live = () => run && run.phase === 'play' && !host.cardUp() && run.scene;
    cv.addEventListener('pointerdown', e => { e.preventDefault(); if (root.Sound) root.Sound.start(); if (!run) return; if (run.phase !== 'play') { poke(); return; } const s = live(); if (!s) return; held.add(e.pointerId); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* the finger has gone already */ } const [x, y] = at(e); if (s.down) s.down(x, y, e.pointerId); });
    cv.addEventListener('pointermove', e => { const s = live(); if (!s || !held.has(e.pointerId) || !s.move) return; const L = e.getCoalescedEvents ? e.getCoalescedEvents() : []; for (const q of L.length ? L : [e]) { const [x, y] = at(q); s.move(x, y, e.pointerId); } });
    const off = e => { if (!held.delete(e.pointerId)) return; const s = live(); if (s && s.up) { const [x, y] = at(e); s.up(x, y, e.pointerId, e.type === 'pointercancel'); } }; cv.addEventListener('pointerup', off); cv.addEventListener('pointercancel', off);
    box.addEventListener('click', e => { const b = e.target.closest('[data-ep]'); if (b && PRESS[b.dataset.ep]) PRESS[b.dataset.ep](b); else if (run && run.phase === 'card' && e.target.closest('.e-card')) poke(); });
  }
  const PRESS = { pause: () => pause(), redo: () => { if (run && (run.phase === 'play' || run.phase === 'lost')) again(); }, hint: () => hint(), begin: () => poke(), again: () => again(), levels: () => host.leave(), skip: () => host.skip() };

  function size(w, h, dpr, font) {
    W = w; HH = h; full = dpr; DPR = dpr * sharp; if (!cv || !run) return; cv.width = Math.round(W * DPR); cv.height = Math.round(HH * DPR);
    const s = Math.min(W / 960, HH / 540), vw = W / s, vh = HH / s; view = { x: -(vw - 960) / 2, y: -(vh - 540) / 2, w: vw, h: vh, s, px: s * DPR, font }; if (run.world && run.world.size) run.world.size(view); for (const k in run.art) if (!k.endsWith('|' + view.px.toFixed(2))) delete run.art[k];
  }

  /* ---------------- opening, and the order things happen in ---------------- */
  const words = () => run.E[run.two ? 'two' : 'one'], chapter = () => words().chapters[run.at], memory = () => { const S = host.save(), M = S.epic || (S.epic = {}); return M[run.key] || (M[run.key] = { at: 0, b: 0, x: 0, s: [0, 0, 0], f: [0, 0, 0] }); };
  function open(o) {
    const E = ALL[HOME[o.id]]; if (!box) furnish(); run = { E, ...o, at: 0, phase: 'open', t: 0, clock: 0, shake: 0, art: {}, scenes: {}, scene: null, cam: [0, 0], hinted: 0, idle: 0 }; acc = 0;
    const m = memory(); if (o.chapter !== undefined) run.at = o.chapter; else if (!o.again && m.at > 0 && m.at < 3) { run.at = m.at; run.back = true; } run.only = o.chapter !== undefined; if (!run.only) { m.at = run.at; } host.keep();
    box.className = 'ep-' + (E.look || E.id) + (o.two ? ' two' : ''); box.hidden = false; els.card.hidden = true; api.say(''); els.help.hidden = true; host.resize();
    if (doc.fonts) for (const f of E.fonts || []) doc.fonts.load(f).catch(() => {});
    run.world = E.make(api, o.two); if (run.world.size) run.world.size(view); scene(run.at); run.cam = [run.at * E.step[0], run.at * E.step[1]]; stat(true); box.classList.add('bare');
    if (root.Sound) { root.Sound.song(E.song); root.Sound.room(null); root.Sound.duck(false); }
    if (run.at > 0 || host.calm || o.again || run.only) card(); else if (run.world.opens) run.world.opens();
  }
  function scene(k) { if (!run.scenes[k]) run.scenes[k] = run.world.scene(k); run.at = k; return run.scene = run.scenes[k]; }
  function go(p) { run.phase = p; run.t = 0; }
  function card() {
    go('card'); const c = chapter(), m = memory(), k = run.at, ball = m.b >> k & 1; stat(true); box.classList.add('bare');
    els.card.className = 'e-card title'; els.card.innerHTML = `<small>${run.E.part ? run.E.part(k, run.two) : `Chapter ${ROMAN[k]} of III`}</small><h3>${c.name}</h3><p>${c.goal}</p><p class="e-how">${c.how}</p><p class="e-want ${ball ? 'got' : ''}"><img src="${host.pic(ball ? 'pom' : 'pom0')}" alt="">${c.ball}</p>${words().star.need >> k & 1 ? `<p class="e-want star ${m.x >> k & 1 ? 'got' : ''}">${host.svg('star')}${words().star.say}</p>` : ''}<button class="e-btn" data-ep="begin">${run.back ? 'Carry on' : run.E.begin || 'Begin'}</button>`; els.card.hidden = false;
  }
  function begin() { els.card.hidden = true; run.back = false; run.idle = 0; run.hinted = 0; els.help.hidden = false; els.help.classList.remove('now'); go('play'); box.classList.remove('bare'); acc = 0; if (run.scene.begin) run.scene.begin(); }
  function poke() {                                                     // a tap outside the play itself moves things along
    if (!run || host.cardUp()) return; if (run.phase === 'open' && run.t > .5) card(); else if (run.phase === 'card' && run.t > .35) begin(); else if (run.phase === 'end' && run.t > 1.2) { run.hurry = (run.hurry || 0) + 1; if (run.hurry > 1 || run.t > 4) finish(); }
  }
  function again() { const h = Math.max(0, run.hinted - 1); els.card.hidden = true; delete run.scenes[run.at]; scene(run.at); run.shake = 0; api.say(''); begin(); run.hinted = h; stat(true); if (root.Sound) root.Sound.duck(false); }          // h: the hint somebody has had already is the one the question mark shows first
  function won() {
    const m = memory(), k = run.at, s = run.scene, ball = !!s.ball(), star = !!(s.star && s.star()); if (ball) m.b |= 1 << k; if (star) m.x |= 1 << k; const p = Math.round(s.points() / 10) * 10; m.s[k] = Math.max(m.s[k] || 0, p); m.f[k] = 0; (run.got = run.got || [])[k] = { ball, p };
    if (!run.only) m.at = k < 2 ? k + 1 : 0; host.keep(); go('won'); api.buzz([20, 50, 30]); stat(); els.help.hidden = true; if (ball) { els.ball.classList.add('got'); } box.classList.add('cheer');
  }
  function lost() { const m = memory(), k = run.at; m.f[k] = (m.f[k] || 0) + 1; host.lost(run.key); go('lost'); run.carded = false; els.help.hidden = true; }
  function sorry() {
    const c = chapter(), m = memory(), n = m.f[run.at], s = run.scene; run.carded = true; els.card.className = 'e-card lost';
    els.card.innerHTML = `<small>${c.name}</small><h3>${s.head || 'Well, that went badly'}</h3><p>${s.why || ''}</p><p class="e-how" hidden></p><div class="e-acts"><button class="e-btn soft" data-ep="levels">Levels</button><button class="e-btn soft" data-ep="hint">Hint</button><button class="e-btn" data-ep="again">${run.E.retry || 'Try again'}</button></div>${n >= 5 && host.canSkip() ? '<button class="e-link" data-ep="skip">Skip this one, quitter</button>' : ''}`; els.card.hidden = false;
  }
  /* A hint comes when somebody asks for it, and never by itself (10.16): with the question mark during a chapter, and with Hint on the card after a lost one. Each tap gives a plainer one, and the last gives the answer */
  function hint() {
    if (!run) return; const L = chapter().hints, t = L[Math.min(run.hinted, L.length - 1)];
    if (run.phase === 'lost' && run.carded) { const p = els.card.querySelector('.e-how'), b = els.card.querySelector('[data-ep=hint]'); run.hinted++; p.textContent = t; p.hidden = false; if (run.hinted >= L.length) b.remove(); else b.textContent = run.hinted === L.length - 1 ? 'Tell me' : 'Plainer'; return; }
    if (run.phase !== 'play') return; api.say(t, 9); run.hinted++; run.idle = 0; els.help.classList.remove('now');
  }
  function finish() {
    const m = memory(), E = run.E, bits = n => (n & 1) + (n >> 1 & 1) + (n >> 2 & 1), W0 = words(), need = W0.star.need, pts = m.s.reduce((a, b) => a + (b || 0), 0); m.at = 0; const first = !m.won; m.won = 1; host.keep(); go('done');
    host.won({ key: run.key, two: run.two, t: clamp(bits(m.b), 1, 3), s: pts, star: (m.x & need) === need, head: W0.end, dare: W0.star.say, name: E.name, first, left: [0, 1, 2].filter(k => !(m.b >> k & 1)).map(k => ROMAN[k]) });
  }
  /* what stands in the corner: which chapter it is, what the hairy ball of this chapter asks for, and how far along that is */
  function stat(all) {
    const s = run.scene, c = chapter(), m = memory(), q = s.stat ? s.stat() : null; if (all) { els.dots.forEach((d, i) => { d.className = i < run.at || m.b >> i & 1 && i < run.at ? 'done' : i === run.at ? 'now' : ''; }); els.ball.classList.remove('got', 'gone'); box.classList.remove('cheer'); els.want.textContent = c.ball; els.img.src = host.pic('pom'); told = ''; }
    const t = q ? String(q.n) + '|' + !!q.gone : ''; if (t !== told) { told = t; els.now.textContent = q ? q.n : ''; els.ball.classList.toggle('gone', !!(q && q.gone)); }
  }

  /* ---------------- each frame ---------------- */
  function advance(dt) {
    const R = run; R.t += dt; R.clock += dt; R.shake = Math.max(0, R.shake - dt * 2.4); if (sayT > 0 && (sayT -= dt) <= 0) api.say(''); const s = R.scene, W0 = R.world; if (W0.tick) W0.tick(dt, R.phase);
    const steps = f => { acc = Math.min(acc + dt, .1); while (acc >= H) { acc -= H; f(); if (run !== R || R.scene !== s) return; } };
    if (R.phase === 'open') { if (R.t > (W0.opening || 2.4)) card(); }
    else if (R.phase === 'card') { if (s.rest) steps(() => s.rest(H)); }
    else if (R.phase === 'play') {
      R.idle += dt; steps(() => { if (s.state === 'play') s.step(H); }); stat();
      if (host.opt().tips && R.idle > (chapter().wait || 30)) els.help.classList.add('now');          // the question mark nods when nothing has happened for a while. It is there from the start (10.16)
      if (s.state === 'win') won(); else if (s.state === 'lose') lost();
    }
    else if (R.phase === 'won') { steps(() => s.step(H)); if (R.t > (s.after || 1.6)) { if (R.only) finish(); else if (R.at < 2) { const k = R.at; scene(k + 1); if (W0.pans) W0.pans(k); R.from = k; go('pan'); box.classList.add('bare'); api.say(''); if (host.calm) R.t = 99; } else { go('end'); box.classList.add('bare'); api.say(''); if (W0.ends) W0.ends(); } } }
    else if (R.phase === 'lost') { steps(() => s.step(H)); if (!R.carded && R.t > (s.sad === undefined ? 1.2 : s.sad)) sorry(); }
    else if (R.phase === 'pan') {
      const d = R.E.pan || 2.6, u = clamp(R.t / d, 0, 1), e = (R.E.glide || easy)(u), old = R.scenes[R.from]; if (old && old.step) steps(() => { if (old.rest) old.rest(H); }); R.cam = [(R.from + e) * R.E.step[0], (R.from + e) * R.E.step[1]]; R.panned = u;
      if (u >= 1) { delete R.scenes[R.from]; R.cam = [R.at * R.E.step[0], R.at * R.E.step[1]]; card(); }
    }
    else if (R.phase === 'end') { if (!W0.ending || W0.ending(dt, R.t)) finish(); }
  }
  function paint() {
    const R = run; if (!R || !g || !cv.width) return; const v = view, k = v.px, j = R.shake > 0 ? R.shake * 9 : 0, jx = j ? Math.sin(R.clock * 71) * j : 0, jy = j ? Math.cos(R.clock * 83) * j : 0;
    g.setTransform(k, 0, 0, k, (-v.x + jx) * k, (-v.y + jy) * k); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    if (R.world.back) R.world.back(g, v, R.cam, R.clock);
    for (const n of [0, 1, 2]) { const s = R.scenes[n]; if (!s) continue; const dx = n * R.E.step[0] - R.cam[0], dy = n * R.E.step[1] - R.cam[1]; if (Math.abs(dx) > v.w + 200 || Math.abs(dy) > v.h + 200) continue; g.save(); g.translate(dx, dy); s.draw(g, v, R.clock); g.restore(); }
    if (R.world.front) R.world.front(g, v, R.cam, R.clock, R.phase, R.t); g.setTransform(1, 0, 0, 1, 0, 0);
  }
  /* main.js asks this every frame, and does nothing else while it says yes */
  function tick(dt) { if (!run) return false; if (root.EPICS_HOLD) return true; if (host.cardUp()) return true; move(Math.min(dt, .05)); pace(dt); return true; }
  /* a phone that can't keep up gets a coarser picture, as in main.js: on the beat matters more than sharp edges */
  function pace(dt) { if (!run || run.phase !== 'play') { meter = meterN = 0; return; } meter += dt; if (++meterN < 120) return; if (meter / 120 > .0215 && sharp > .55) { sharp -= .15; size(W, HH, full); } meter = meterN = 0; }
  function move(dt, show = true) { const R = run; try { advance(dt); } catch (e) { console.error('an epic lost a tick:', e.message, (e.stack || '').split('\n')[1]); } if (!show || run !== R) return; try { paint(); } catch (e) { cv.width = cv.width; console.error('an epic lost a picture:', e.message, (e.stack || '').split('\n')[1]); } }
  function pause() {
    if (!run || host.cardUp() || run.phase === 'done') return false; const m = memory(), c = chapter(), W0 = words(), can = k => m.won || (m.s[k] || 0) > 0 || k <= run.at; if (root.Sound) root.Sound.duck(true);
    host.ask(`<h2>Paused</h2><p>${run.E.name}</p><p class="dare ${m.b >> run.at & 1 ? 'got' : ''}"><img src="${host.pic(m.b >> run.at & 1 ? 'pom' : 'pom0')}" alt="">${c.name}: ${c.ball.replace(/^./, q => q.toLowerCase())}</p><p class="dare ${(m.x & W0.star.need) === W0.star.need ? 'got' : ''}">${host.svg('star')}${W0.star.say}</p><div class="e-pick">${[0, 1, 2].map(k => `<button class="btn soft ${k === run.at ? 'on' : ''}" data-go="epicTo" data-n="${k}" ${can(k) ? '' : 'disabled'}>${ROMAN[k]}<img src="${host.pic(m.b >> k & 1 ? 'pom' : 'pom0')}" alt=""></button>`).join('')}</div><div class="acts"><button class="btn soft" data-go="map">${host.svg('grid')}Levels</button><button class="btn soft" data-go="settings">${host.svg('gear')}Settings</button><button class="btn main" data-go="resume">${host.svg('next')}Resume</button></div>`, 'pause'); return true;
  }
  /* straight to one chapter: from the pause card, for somebody who has been there. Going back to one plays on from there; if the epic has been won before, that one chapter is all */
  function to(k) { if (!run) return; const m = memory(), o = { i: run.i, id: run.id, key: run.key, two: run.two, chapter: k }, whole = !m.won; host.close(); close(); open(o); if (whole) { run.only = false; memory().at = k; host.keep(); } box.hidden = false; }
  function close() { if (!run) return; const w = run.world; run = null; if (w && w.close) w.close(); if (box) { box.hidden = true; cv.width = cv.height = 1; } }
  function back() { if (!run) return false; if (run.phase === 'done') host.leave(); else if (host.cardUp()) host.close(); else if (run.phase === 'lost' && run.carded) host.leave(); else pause(); return true; }

  /* for the scripts: a written way turned into touches. way: [[when, [x, y], [x, y], ...], ...]; off and late make the hand unsteady */
  const strokes = (s, way, off = () => 0, late = () => 0) => { const Q = []; for (const [t0, ...P] of way) { let t = t0 + late(); const p = P.map(([x, y]) => [x + off(), y + off()]); Q.push([t, 'down', p[0]]); for (let i = 1; i < p.length; i++) { const n = Math.max(2, Math.ceil(Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) / 9)); for (let j = 1; j <= n; j++) { t += .018; Q.push([t, 'move', [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * j / n, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * j / n]]); } } Q.push([t + .02, 'up', p[p.length - 1]]); } Q.sort((a, b) => a[0] - b[0]); return t => { while (Q.length && Q[0][0] <= t) { const [, what, [x, y]] = Q.shift(); if (s[what]) s[what](x, y, 1); } }; };
  root.Epics = {
    HOME, ALL, api, H, add(E) { ALL[E.id] = E; }, at: id => root.EPICS_OFF ? null : ALL[HOME[id]] || null, get ids() { return root.EPICS_OFF ? [] : Object.keys(HOME); }, GAME: 19,
    init(h) { host = h; }, open, tick, size, close, back, pause, to, hide() { pause(); }, get active() { return !!run; }, get busy() { return !!run && run.phase !== 'done' && run.phase !== 'card'; }, name: id => ALL[HOME[id]] && ALL[HOME[id]].name,
    /* for the test scripts: what is on, and time by hand (set window.EPICS_HOLD first) */
    get run() { return run; }, move, paint, poke, begin, strokes, view: () => view
  };
})(typeof window !== 'undefined' ? window : globalThis);
