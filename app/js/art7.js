/* Dust-Up: pictures for the second batch of clockwork forts. Doors that slide and the plunger that works them, a pendulum, a tour boat, a ball of yarn and what was knitted from it, a basket, and the round a patrol walks. World units, y pointing down, the origin in the middle. */
(function () {
  'use strict';
  const Art = window.Art, { TAU, lin, rad, txt, mix, rng } = Art, K = Art.kit, { paint, props, make } = K, { oval, box, svg, fill, ink, inside, pill } = Art.cel, { solid, P2, line, bolt } = Art.big;
  const DK = '#20081c', sin = Math.sin, cos = Math.cos, PI = Math.PI, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); };
  const YARN = [['#ff9db0', '#e8486a', '#8a1c3c'], ['#a8e0ff', '#3f8fd0', '#1c4a8c']];

  /* ---------------- Tin Can Station: the airlock ---------------- */
  /* a shutter of steel slats, with a warning stripe along its bottom edge */
  props.slider = (g, w, h) => {
    const x = w / 2, y = h / 2, p = box(-x, -y, w, h, .03);
    solid(g, p, h, '#aab6ca', { up: .4, dn: .34, lw: .04, more: () => { for (let v = -y + .17; v < y - .2; v += .17) { line(g, 'rgba(36,44,70,.5)', .03, -x, v, x, v); line(g, 'rgba(255,255,255,.5)', .016, -x, v + .03, x, v + .03); } g.save(); g.beginPath(); g.rect(-x, y - .2, w, .2); g.clip(); fill(g, box(-x, y - .2, w, .2), '#ffd23c'); for (let u = -x - .3; u < x + .3; u += .16) fill(g, P2(u, y, u + .08, y, u + .28, y - .2, u + .2, y - .2), '#2a2230'); g.restore(); } });
  };
  /* a mushroom of a button on a striped collar. Red until it has been pressed an odd number of times */
  props.plunger = (g, w, h, r, o) => {
    const R = w / 2, dn = o && o.down, c = dn ? ['#b8ffb0', '#3fb45a', '#14603a'] : ['#ffb0a0', '#e0382c', '#7a1020'];
    fill(g, oval(0, 0, R), '#2a2230'); for (let i = 0; i < 8; i += 2) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R - .03, i * TAU / 8, (i + 1) * TAU / 8); g.closePath(); g.fillStyle = '#ffd23c'; g.fill(); } ink(g, oval(0, 0, R - .01), DK, .04);
    const q = R * (dn ? .6 : .7); fill(g, oval(0, 0, q), rad(g, -q * .35, -q * .4, 0, q * 1.5, c[0], c[1], c[2])); ink(g, oval(0, 0, q), DK, .04); pill(g, -q * .36, -q * .44, q * .26, q * .13, -.6);
  };

  /* ---------------- Under the Couch: the clock ---------------- */
  /* the pendulum of a long-case clock: a brass rod, a pin through the top of it, and a heavy disc with a sun on it */
  paint.pendulum = (g, w, h) => {
    const y = h / 2, R = w / 2, cy = y - R;
    solid(g, box(-.055, -y + .02, .11, h - w + .1, .04), h, '#e0b458', { up: .5, dn: .4, lw: .03 });
    fill(g, oval(0, cy, R), rad(g, -R * .35, cy - R * .4, 0, R * 1.5, '#fff0b0', '#e0a838', '#7a4a10')); ink(g, oval(0, cy, R - .015), '#3a2008', .05); ink(g, oval(0, cy, R * .8), 'rgba(90,50,10,.5)', .03);
    rep(12, i => { const a = i / 12 * TAU, r0 = R * .46, r1 = R * (i % 2 ? .62 : .72); line(g, 'rgba(120,64,10,.75)', .035, cos(a) * r0, cy + sin(a) * r0, cos(a) * r1, cy + sin(a) * r1); });
    fill(g, oval(0, cy, R * .4), rad(g, -R * .1, cy - R * .12, 0, R * .5, '#fff6c8', '#f0c050', '#b07818')); ink(g, oval(0, cy, R * .4), '#5a3008', .03);
    both(e => fill(g, oval(e * R * .14, cy - R * .06, .035, .05), '#5a3008')); g.strokeStyle = '#5a3008'; g.lineWidth = .03; g.lineCap = 'round'; g.beginPath(); g.arc(0, cy + R * .02, R * .2, .25, PI - .25); g.stroke();
    pill(g, -R * .42, cy - R * .52, R * .22, R * .1, -.6);
    fill(g, oval(0, -y + .02, .13), rad(g, -.04, -y - .02, 0, .2, '#fff2c0', '#c8922c', '#6a4010')); ink(g, oval(0, -y + .02, .13), '#3a2008', .035); line(g, '#5a3210', .03, -.07, -y - .02, .07, -y + .06);
  };

  /* ---------------- Sponge Reef: the tour boat ---------------- */
  const CAB = (o) => { const q = o.spec || o; return [q.cab || 3.3, q.tall || 1.3]; };
  /* what is behind the tourists: the inside of the cabin */
  const boatBack = (g, w, h, cw, ch) => { const y = -h / 2; g.fillStyle = lin(g, 0, y - ch, 0, y, '#bfeaf4', '#8fcfe0'); g.fillRect(-cw / 2 + .05, y - ch, cw - .1, ch + .02); for (const x of [-cw / 6, cw / 6]) line(g, 'rgba(40,90,110,.35)', .05, x, y - ch, x, y); };
  /* and what is in front of them: the hull, the wet decks at either end, the posts of the cabin, and the awning on top */
  const boatFront = (g, w, h, cw, ch, name) => {
    const x = w / 2, y = h / 2, hull = P2(-w * .38, y, w * .38, y, x, -y, -x, -y);
    solid(g, hull, h, '#fff6ea', { up: .1, dn: .28, lw: .05, more: () => { fill(g, P2(-x, y - .34, x, y - .34, x, y, -x, y), '#e0483c'); fill(g, box(-x, -y, w, .13), '#2f86c0'); g.fillStyle = 'rgba(150,226,240,.75)'; g.fillRect(-w * .2, y - .3, w * .4, .12); } });
    if (!name) rep(3, i => { const u = (i - 1) * .62; fill(g, oval(u, -.12, .15), '#9fe0f0'); ink(g, oval(u, -.12, .15), '#3a2a40', .04); });
    both(e => { const u = e * (cw / 2 + (w - cw) / 4); g.fillStyle = 'rgba(160,226,255,.6)'; g.fillRect(u - (w - cw) / 4 + .06, -y - .06, (w - cw) / 2 - .12, .07); pill(g, u - .2, -y - .03, .22, .02, 0); line(g, '#fff6ea', .05, e * (x - .08), -y, e * (x - .08), -y - .34); line(g, '#fff6ea', .04, e * (cw / 2 + .1), -y - .34, e * (x - .08), -y - .34); });
    g.fillStyle = 'rgba(210,244,255,.2)'; g.fillRect(-cw / 2 + .05, -y - ch, cw - .1, ch); line(g, 'rgba(255,255,255,.5)', .05, -cw / 2 + .5, -y - ch + .16, -cw / 2 + .16, -y - .2);
    both(e => solid(g, box(e * (cw / 2 - .06) - .06, -y - ch, .12, ch + .02, .02), ch, '#fff6ea', { up: .1, dn: .25, lw: .035 }));
    const roof = box(-cw / 2 - .08, -y - ch - .14, cw + .16, .16, .05); solid(g, roof, .16, '#fff6ea', { up: .1, dn: .2, lw: .04, more: () => { for (let u = -cw / 2 - .08; u < cw / 2; u += .44) fill(g, box(u, -y - ch - .14, .22, .16), '#e0483c'); } });
    rep(7, i => { const u = -cw / 2 - .02 + i * (cw + .04) / 6.5; fill(g, P2(u, -y - ch + .02, u + (cw + .04) / 6.5, -y - ch + .02, u + (cw + .04) / 13, -y - ch + .16), i % 2 ? '#fff6ea' : '#e0483c'); });
    txt(g, name || 'BARE-BOTTOM TOURS', 0, y - .52, .2, '#2a4a7a', { max: w * .5 });
  };

  /* ---------------- The Marble Belt: knitting ---------------- */
  /* a ball of yarn, wound three ways, with the end hanging out */
  paint.clew = (g, w, h, r, o) => {
    const R = w / 2, c = YARN[(o && (o.spec || o).hue) || 0];
    fill(g, oval(0, 0, R), rad(g, -R * .35, -R * .4, 0, R * 1.45, c[0], c[1], c[2]));
    inside(g, oval(0, 0, R), () => { g.lineCap = 'round'; for (const [a, n, al] of [[.5, 7, .5], [-.7, 6, .42], [1.9, 5, .3]]) rep(n, i => { const d = (i - (n - 1) / 2) * R * .3; g.save(); g.rotate(a); g.strokeStyle = i % 2 ? `rgba(255,255,255,${al * .7})` : `rgba(70,10,40,${al})`; g.lineWidth = .035; g.beginPath(); g.moveTo(-R, d); g.quadraticCurveTo(0, d + R * .3, R, d); g.stroke(); g.restore(); }); });
    ink(g, oval(0, 0, R - .012), mix(c[2], DK, .5), .05); pill(g, -R * .38, -R * .46, R * .24, R * .11, -.6);
  };
  /* a piece of knitting, a stitch or two wide: a row of little Vs */
  props.stitch = (g, w, h, r, o) => {
    const c = YARN[(o && (o.spec || o).hue) || 0], n = Math.max(2, Math.round(w / .3)), p = box(-w / 2, -h / 2 - .03, w, h + .06, .09);
    fill(g, p, lin(g, 0, -h / 2, 0, h / 2, c[0], c[1])); inside(g, p, () => rep(n, i => { const u = -w / 2 + (i + .5) * w / n; g.strokeStyle = mix(c[2], DK, .2); g.lineWidth = .04; g.lineCap = 'round'; g.beginPath(); g.moveTo(u - w / n * .36, -h / 2 - .02); g.lineTo(u, h / 2 - .01); g.lineTo(u + w / n * .36, -h / 2 - .02); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = .016; g.beginPath(); g.moveTo(u - w / n * .26, -h / 2); g.lineTo(u - .02, h / 2 - .08); g.stroke(); }));
    ink(g, p, mix(c[2], DK, .45), .035);
  };
  /* one side of a basket */
  props.wicker = (g, w, h) => {
    const p = box(-w / 2, -h / 2, w, h, .07), long = w >= h, L = long ? w : h, n = Math.max(2, Math.round(L / .2));
    fill(g, p, lin(g, 0, -h / 2, 0, h / 2, '#e8c07a', '#b8843c')); inside(g, p, () => rep(n, i => { const u = -L / 2 + (i + .5) * L / n, c = i % 2 ? 'rgba(110,60,16,.5)' : 'rgba(255,240,200,.45)'; if (long) line(g, c, .05, u - .05, -h / 2, u + .05, h / 2); else line(g, c, .05, -w / 2, u - .05, w / 2, u + .05); }));
    ink(g, p, '#5a3210', .04);
  };

  /* ---------------- behind everything: the round the patrol walks, and the yarn between a ball and its knitting ---------------- */
  Art.behind7 = (g, sim, flat, clock) => {
    if (sim.patrol && sim.patrol.length) {
      const P = sim.patrol[0].spec.beat.posts; flat(); g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,246,200,.34)'; g.lineWidth = .05; g.setLineDash([.06, .3]); g.lineDashOffset = -clock * .5; g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], -p[1]) : g.moveTo(p[0], -p[1])); g.closePath(); g.stroke(); g.setLineDash([]);
      P.forEach((p, i) => { const q = P[(i + 1) % P.length], a = Math.atan2(-(q[1] - p[1]), q[0] - p[0]), mx = p[0] + (q[0] - p[0]) * .5, my = -(p[1] + (q[1] - p[1]) * .5); g.fillStyle = 'rgba(255,246,200,.5)'; g.beginPath(); g.moveTo(mx + cos(a) * .2, my + sin(a) * .2); g.lineTo(mx + cos(a + 2.5) * .16, my + sin(a + 2.5) * .16); g.lineTo(mx + cos(a - 2.5) * .16, my + sin(a - 2.5) * .16); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,246,200,.6)'; g.lineWidth = .045; g.beginPath(); g.arc(p[0], -p[1], .2, 0, TAU); g.stroke(); });
      g.restore();
    }
    for (const o of sim.clews || []) {
      const q = o.pulls; if (!q || o.gx === undefined) continue; const c = YARN[o.spec.hue || 0], x0 = o.gx, y0 = -o.gy, x1 = q.x, y1 = -q.y, d = Math.hypot(x1 - x0, y1 - y0), sag = Math.max(0, (o.slack || d) - d) * .45 + .04;
      flat(); g.save(); g.lineCap = 'round'; for (const [col, lw] of [[mix(c[2], DK, .4), .075], [c[1], .045]]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1); g.stroke(); } g.restore();
    }
  };

  /* ---------------- pieces whose picture depends on more than their size ---------------- */
  Art.HOLLOW.steamer = 1;
  { const back3 = Art.back; Art.back = o => { if (o.k !== 'steamer') return back3(o); const [cw, ch] = CAB(o); return make('backsteamer' + o.w + 'x' + o.h + ':' + cw + 'x' + ch, o.w, o.h, g => boatBack(g, o.w, o.h, cw, ch), 1.7, 90); }; }
  { const item4 = Art.item; Art.item = o => {
    const q = o.spec || o;
    if (o.fixed) {
      if (o.style === 'slider') return make('slider' + o.w.toFixed(2) + 'x' + o.h.toFixed(2), o.w, o.h, g => props.slider(g, o.w, o.h), .06, 130);
      if (o.style === 'plunger') return make('plunger' + o.w + (o.down ? 'd' : ''), o.w, o.h, g => props.plunger(g, o.w, o.h, null, o), .08, 150);
      if (o.style === 'stitch') return make('stitch' + (q.hue || 0) + ':' + o.w.toFixed(2), o.w, o.h, g => props.stitch(g, o.w, o.h, null, o), .08, 150);
      if (o.style === 'wicker') return make('wicker' + o.w.toFixed(2) + 'x' + o.h.toFixed(2), o.w, o.h, g => props.wicker(g, o.w, o.h), .06, 130);
      return item4(o);
    }
    if (o.k === 'pendulum') return make('pendulum' + o.w + 'x' + o.h, o.w, o.h, g => paint.pendulum(g, o.w, o.h), .2, 96);
    if (o.k === 'steamer') { const [cw, ch] = CAB(o); const name = (o.spec || o).name; return make('frontsteamer' + o.w + 'x' + o.h + ':' + cw + 'x' + ch + (name || ''), o.w, o.h, g => boatFront(g, o.w, o.h, cw, ch, name), 1.7, 90); }
    if (o.k === 'clew') return make('clew' + (q.hue || 0) + 'w' + o.w, o.w, o.h, g => paint.clew(g, o.w, o.h, null, o), .08, 140);
    return item4(o);
  }; }
})();
