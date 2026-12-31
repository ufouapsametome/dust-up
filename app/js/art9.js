/* Dust-Up: pictures for the last batch of clockwork forts. A compass and its needle, a stone slab and the chains it hangs from, a cat (as much of her as anybody ever sees), a glass house and what flies around in it, a milk bar, and weeds. World units, y pointing down, the origin in the middle. */
(function () {
  'use strict';
  const Art = window.Art, { TAU, lin, rad, txt, mix, alpha } = Art, K = Art.kit, { paint, props, make } = K, { oval, box, svg, fill, ink, inside, pill } = Art.cel, { solid, P2, line, bolt } = Art.big;
  const DK = '#20081c', { sin, cos, PI, min, max, abs, hypot } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); }, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const nothing = () => make('nil9', .1, .1, () => {}, 0, 20), smooth = q => q * q * (3 - 2 * q);

  /* ---------------- The Shopping List: a compass from a gift shop ---------------- */
  props.dial = (g, w, h, r, o) => {
    const R = w / 2, q = o.spec || o, disc = oval(0, 0, R + .16); if (q.hole) { g.beginPath(); q.hole.forEach((p, i) => i ? g.lineTo(p[0], -p[1]) : g.moveTo(p[0], -p[1])); g.closePath(); g.clip(); } fill(g, disc, rad(g, -R * .3, -R * .4, 0, R * 1.6, '#fffaf0', '#f4e4c0', '#d2b078'));
    ink(g, oval(0, 0, R * .985), 'rgba(110,60,30,.35)', .04); rep(72, i => { const a = i / 72 * TAU, l = i % 18 ? i % 6 ? .1 : .2 : .3; line(g, i % 6 ? 'rgba(110,60,30,.4)' : '#8a4a28', i % 6 ? .02 : .035, cos(a) * (R - .08), sin(a) * (R - .08), cos(a) * (R - .08 - l), sin(a) * (R - .08 - l)); });
    for (const [n, l, c, d] of [[8, .52, 'rgba(120,150,190,.3)', PI / 8], [4, .74, 'rgba(230,120,90,.34)', 0], [4, .6, 'rgba(120,150,190,.45)', PI / 4]]) rep(n, i => { const a = d + i / n * TAU, u = R * l, v = R * .13; fill(g, P2(cos(a) * u, sin(a) * u, cos(a + .4) * v, sin(a + .4) * v, 0, 0, cos(a - .4) * v, sin(a - .4) * v), c); });
    [['N', 0, -1], ['E', 1, 0], ['S', 0, 1], ['W', -1, 0]].forEach(([t, x, y]) => txt(g, t, x * R * .79, y * R * .79 + .17, .5, t === 'N' ? '#d8303c' : '#4a3a5c'));
    ink(g, oval(0, 0, R + .02), 'rgba(70,30,20,.35)', .16);
    const T = q.t || 'SOUVENIR OF THE NORTH POLE', m = T.length, step = .092; [...T].forEach((c, i) => { const a = -PI / 2 + (i - (m - 1) / 2) * step; g.save(); g.translate(cos(a) * R * .585, sin(a) * R * .585); g.rotate(a + PI / 2); txt(g, c, 0, .08, .23, '#8a4a28'); g.restore(); });
  };
  /* red for the end that points, blue for the end that points the other way */
  paint.needle = (g, w, h, r, o) => {
    const x = w / 2, y = h / 2, t = (o.spec || o).tail, p = t ? 0 : -x + .24, end = (u, c) => { const s = Math.sign(u - p), q = P2(p, -y * 1.12, u - s * .3, -y * .72, u, 0, u - s * .3, y * .72, p, y * 1.12); fill(g, q, lin(g, 0, -y, 0, y, mix(c, '#ffffff', .4), c, mix(c, DK, .4))); ink(g, q, '#2a1028', .055); line(g, 'rgba(255,255,255,.6)', .04, p + s * .3, -y * .5, u - s * .6, -y * .3); };
    if (t) end(-x, '#3f74c8'); else { const q = box(-x, -y * .9, .3, y * 1.8, .1); fill(g, q, lin(g, 0, -y, 0, y, '#dfe6f2', '#8a94aa')); ink(g, q, '#2a1028', .05); } end(x, '#e8382f');
    fill(g, oval(p, 0, .19), rad(g, p - .06, -.07, 0, .24, '#fff2c0', '#e0a838', '#8a5a14')); ink(g, oval(p, 0, .19), '#3a2008', .045); fill(g, oval(p, 0, .05), '#5a3008');
  };

  /* ---------------- The Lint Moon: the removal men's slab ---------------- */
  paint.load = (g, w, h) => {
    const x = w / 2, y = h / 2, p = P2(-x, -y, x, -y, x - .02, y - .06, x - .16, y, -x + .12, y, -x + .02, y - .08);
    solid(g, p, h, '#8d86a8', { up: .42, dn: .42, lw: .05, more: () => { rep(Math.round(w * 2.2), i => { const u = -x + .3 + i * .45 + sin(i * 7.3) * .1; line(g, 'rgba(40,20,60,.28)', .025, u, -y + .05 + abs(sin(i * 3.1)) * .1, u + .16, -y + .1 + abs(sin(i * 5.7)) * .14); }); } });
    both(e => { const u = e * (x - .25), q = box(u - .11, -y - .025, .22, h + .05, .03); fill(g, q, lin(g, 0, -y, 0, y, '#ffe08a', '#d8902c')); ink(g, q, '#3a2008', .035); g.strokeStyle = '#3a2008'; g.lineWidth = .1; g.beginPath(); g.arc(u, -y - .08, .09, 0, TAU); g.stroke(); g.strokeStyle = '#ffd56a'; g.lineWidth = .045; g.stroke(); });
  };
  const chain = (g, x0, y0, x1, y1, al = 1) => { g.save(); g.globalAlpha = al; g.lineCap = 'round'; for (const [c, lw, d] of [['#1e2234', .16, 0], ['#a8b4ca', .105, 0], ['#3a4258', .105, 1]]) { g.strokeStyle = c; g.lineWidth = lw; if (d) g.setLineDash([.02, .2]); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); } g.setLineDash([]); g.restore(); };

  /* ---------------- Under the Couch: where the cat lives ---------------- */
  props.den = (g, w, h) => {
    const x = w / 2, y = h / 2, p = box(-x + .05, -y + .05, w - .1, h - .05, .1); fill(g, p, rad(g, 0, h * .1, .2, h * .75, '#4a2a5a', '#2a1238', '#160820'));
    inside(g, p, () => { fill(g, svg(`M${-x},${y}V${y - .55}Q${-x * .5},${y - 1.05} 0,${y - .62}Q${x * .5},${y - 1.05} ${x},${y - .55}V${y}Z`), '#6a2f5c'); line(g, 'rgba(255,190,220,.22)', .05, -x + .3, y - .5, -.2, y - .52); rep(4, i => line(g, 'rgba(255,220,240,.13)', .035, x - .62 + i * .1, -y + .9 + i * .05, x - .74 + i * .1, -y + 1.75 + i * .04)); line(g, 'rgba(255,240,220,.35)', .03, -x + .75, -y, -x + .75, -y + .85); fill(g, oval(-x + .75, -y + 1.02, .19), '#b8496a'); line(g, 'rgba(255,255,255,.4)', .03, -x + .62, -y + .98, -x + .88, -y + 1.06); });
  };
  /* the flap, seen from the side: a leather curtain in a brass frame */
  props.catflap = (g, w, h) => {
    const x = w / 2, y = h / 2, p = box(-x + .03, -y + .06, w - .06, h - .1, .07); fill(g, p, lin(g, -x, 0, x, 0, '#ffb77a', '#c85f2c')); ink(g, p, '#3a1408', .045); rep(3, i => line(g, 'rgba(90,30,10,.35)', .03, -x + .07, -y + .35 + i * h * .28, x - .07, -y + .35 + i * h * .28)); const q = box(-x - .05, -y - .03, w + .1, .14, .04); fill(g, q, '#ffd56a'); ink(g, q, '#3a2008', .035);
  };
  props.catlock = (g, w, h, r, o) => {
    const on = o && o.down, W = 1.8, H = .78, p = box(-W / 2, -H / 2 - .06, W, H, .12); line(g, '#3a1c14', .14, 0, H / 2 - .1, 0, h / 2); line(g, '#c89050', .08, 0, H / 2 - .1, 0, h / 2);
    fill(g, p, lin(g, 0, -H / 2, 0, H / 2, on ? '#b8f59a' : '#ff9a84', on ? '#3f9c4e' : '#d0322e')); ink(g, p, DK, .055); ink(g, box(-W / 2 + .06, -H / 2, W - .12, H - .12, .08), 'rgba(255,255,255,.4)', .025);
    txt(g, 'PUSSY FLAP', .17, -.2, .19, 'rgba(255,255,255,.92)', { max: W - .66 }); txt(g, on ? 'OPEN' : 'LOCKED', .17, .13, .33, '#fffdf4', { max: W - .66 });
    const u = -W / 2 + .28; g.save(); g.translate(0, .02); g.strokeStyle = '#fff6dc'; g.lineWidth = .055; g.beginPath(); g.arc(on ? u - .1 : u, -.12, .095, PI, on ? TAU - .7 : TAU); g.stroke(); fill(g, box(u - .13, -.12, .26, .22, .04), '#fff6dc'); fill(g, oval(u, -.02, .035), on ? '#3f9c4e' : '#d0322e'); g.restore();
  };
  /* a tin mouse on wheels, wound up and never let go of */
  paint.toymouse = (g, w, h) => {
    const x = w / 2, y = h / 2, body = svg(`M${-x + .02},${y - .13}Q${-x - .03},${-y + .28} ${-x * .3},${-y + .26}Q${x * .5},${-y + .22} ${x + .06},${y - .2}Q${x},${y - .08} ${x * .7},${y - .08}H${-x * .8}Q${-x},${y - .08} ${-x + .02},${y - .13}Z`);
    g.strokeStyle = '#6a3a5a'; g.lineWidth = .05; g.lineCap = 'round'; g.beginPath(); g.moveTo(-x, y - .18); g.quadraticCurveTo(-x - .3, y - .1, -x - .28, y - .38); g.quadraticCurveTo(-x - .26, y - .56, -x - .46, y - .5); g.stroke();
    line(g, '#3a2008', .1, -.06, -y + .3, -.06, -y + .1); line(g, '#ffd56a', .055, -.06, -y + .3, -.06, -y + .1); both(e => { const q = oval(-.06 + e * .12, -y + .05, .12, .085); fill(g, q, '#ffd56a'); ink(g, q, '#3a2008', .035); fill(g, oval(-.06 + e * .12, -y + .05, .045, .03), '#3a2008'); });
    solid(g, body, h, '#9ab8e0', { up: .5, dn: .35, lw: .05 }); line(g, 'rgba(40,40,90,.35)', .025, -x * .36, -y + .3, -x * .3, y - .1); fill(g, oval(x * .22, -y + .3, .12, .14), '#ff9db0'); ink(g, oval(x * .22, -y + .3, .12, .14), '#2a1a4a', .04); fill(g, oval(x * .62, y - .36, .045), '#20102a'); fill(g, oval(x + .04, y - .2, .05), '#ff5f7a'); line(g, 'rgba(32,16,42,.7)', .018, x * .7, y - .2, x * .98, y - .3); line(g, 'rgba(32,16,42,.7)', .018, x * .7, y - .17, x, y - .12);
    both(e => { fill(g, oval(e * x * .5, y - .08, .09), '#e8485a'); ink(g, oval(e * x * .5, y - .08, .09), '#3a1020', .035); fill(g, oval(e * x * .5, y - .08, .025), '#fff2dc'); });
  };

  /* ---------------- The Kitchen Floor: a glass house, and those who should not have thrown anything in it ---------------- */
  paint.pane = (g, w, h) => {
    const x = w / 2, y = h / 2, p = box(-x, -y, w, h, .03); fill(g, p, lin(g, 0, -y, 0, y, 'rgba(236,252,255,.92)', 'rgba(150,214,236,.72)')); inside(g, p, () => rep(Math.ceil(w / .7), i => { const u = -x + .2 + i * .7; line(g, 'rgba(255,255,255,.95)', .05, u, y, u + .16, -y); line(g, 'rgba(255,255,255,.7)', .025, u + .12, y, u + .28, -y); })); ink(g, p, 'rgba(40,90,130,.85)', .035);
  };
  props.joint4 = (g, w) => { const x = w / 2, p = box(-x, -x, w, w, .07); fill(g, p, lin(g, 0, -x, 0, x, '#ffe9a0', '#e0a03c', '#8a5418')); ink(g, p, '#3a2008', .045); bolt(g, 0, 0, .06, '#fff2c0'); };
  props.pole4 = (g, w, h, r, o) => {
    const y = h / 2, q = o.spec || o, p = box(-.1, -y + .12, .2, h - .12, .05); solid(g, p, h, '#d8a06a', { up: .3, dn: .3, lw: .04 }); rep(Math.floor(h / .9), i => line(g, 'rgba(110,56,24,.35)', .025, -.05 + (i % 2) * .08, -y + .5 + i * .9, -.03 + (i % 2) * .08, -y + .9 + i * .9));
    if (q.pipe) { const [a, b] = q.pipe, u = box(-.17, y - b, .34, b - a, .06); fill(g, u, lin(g, -.17, 0, .17, 0, '#ffe9a0', '#e8a83c', '#9a5c1c')); ink(g, u, '#3a2008', .04); for (const v of [a + .12, (a + b) / 2, b - .1]) { const k = box(-.22, y - v - .06, .44, .12, .03); fill(g, k, '#ffd56a'); ink(g, k, '#3a2008', .03); } }
    if (q.bare) return; fill(g, oval(0, -y + .1, .13), rad(g, -.04, -y + .06, 0, .2, '#fff2c0', '#e0a838', '#8a5a14')); ink(g, oval(0, -y + .1, .13), '#3a2008', .04);
  };
  props.awning4 = (g, w, h) => { const x = w / 2, y = h / 2, n = Math.max(3, Math.round(w / .52)), s = w / n; rep(n, i => { const u = -x + i * s, p = svg(`M${u},${-y + .06}H${u + s}V${y - .2}Q${u + s},${y - .02} ${u + s / 2},${y - .02}Q${u},${y - .02} ${u},${y - .2}Z`); fill(g, p, lin(g, 0, -y, 0, y, i % 2 ? '#fffaf0' : '#ff7a72', i % 2 ? '#ecd8d0' : '#d23a4c')); ink(g, p, 'rgba(70,16,40,.75)', .035); }); const t = box(-x - .02, -y - .02, w + .04, .15, .05); fill(g, t, lin(g, 0, -y, 0, -y + .14, '#ffe9a0', '#d8902c')); ink(g, t, '#4a2010', .035); };
  /* a fork for somebody who comes up to a bunny's knee */
  props.sling4 = (g, w, h) => { const y = h / 2, f = y - h + .1; for (const [c, lw] of [['#3a1c14', .22], ['#b06a34', .14], ['rgba(255,220,170,.5)', .04]]) { line(g, c, lw, 0, y, 0, y - h * .5); line(g, c, lw, 0, y - h * .5, -.24, f + .3, -.26, f); line(g, c, lw, 0, y - h * .5, .24, f + .3, .26, f); } };
  paint.pit = (g, w) => {
    const R = w / 2, p = svg(`M${-R},0C${-R},${-R * .92} ${R * .5},${-R * 1.05} ${R},0C${R * .5},${R * 1.05} ${-R},${R * .92} ${-R},0Z`); fill(g, p, rad(g, -R * .3, -R * .4, 0, R * 1.7, '#f0b070', '#b0622c', '#5a2810'));
    inside(g, p, () => { for (const [a, b, c, d] of [[-.7, -.2, .5, -.5], [-.8, .12, .8, .05], [-.6, .46, .5, .52], [-.3, -.6, .1, -.72], [-.1, .28, .4, .3]]) { g.strokeStyle = 'rgba(70,28,10,.75)'; g.lineWidth = .045; g.lineCap = 'round'; g.beginPath(); g.moveTo(a * R, b * R); g.quadraticCurveTo((a + c) / 2 * R, (b + d) / 2 * R - .06, c * R, d * R); g.stroke(); } }); ink(g, p, '#2e1206', .05); pill(g, -R * .36, -R * .46, R * .3, R * .12, -.4);
  };
  const slat = () => make('slat9', .3, .16, g => { const p = box(-.13, -.07, .26, .13, .03); fill(g, p, lin(g, 0, -.07, 0, .07, '#f6e2a0', '#c89a4c')); ink(g, p, '#5a3a14', .025); }, .03, 150), roll = () => make('roll9', .56, .56, g => { fill(g, oval(0, 0, .25), lin(g, 0, -.25, 0, .25, '#f6e2a0', '#b8843c')); ink(g, oval(0, 0, .25), '#4a2c10', .045); g.strokeStyle = 'rgba(90,50,16,.7)'; g.lineWidth = .03; g.beginPath(); for (let a = 0; a < 14; a += .3) { const r = .22 - a * .013; g.lineTo(cos(a) * r, sin(a) * r); } g.stroke(); }, .03, 150);

  /* ---------------- Planet Sock: a milk bar ---------------- */
  const pump = dn => make('pump9' + dn, 1.2, 1.1, g => {
    const y = .55, H = [.62, .4, .2][dn], t = y - .14 - H; fill(g, box(-.55, y - .16, 1.1, .16, .05), '#7a3a8a'); ink(g, box(-.55, y - .16, 1.1, .16, .05), DK, .045); const n = 4; rep(n, i => { const a = y - .16 - H * i / n, b = a - H / n, p = P2(-.42, a, -.48, (a + b) / 2, -.42, b, .42, b, .48, (a + b) / 2, .42, a); fill(g, p, lin(g, -.5, 0, .5, 0, '#ffd0e0', '#ff7fa8', '#c04070')); ink(g, p, '#5a1838', .03); });
    const c = box(-.56, t - .16, 1.12, .2, .08); fill(g, c, lin(g, 0, t - .16, 0, t + .04, '#fff6dc', '#ffc24a')); ink(g, c, '#5a2a10', .05); fill(g, svg(`M-.1,${t - .1}L.1,${t - .1}L0,${t - .01}Z`), '#c85f2c');
  }, .1, 130);
  const shakeBack = (g, w, h) => { const x = w / 2, y = h / 2, p = P2(-x, -y, x, -y, w * .4, y, -w * .4, y); fill(g, p, lin(g, 0, -y, 0, y, 'rgba(214,240,255,.24)', 'rgba(255,190,214,.42)')); inside(g, p, () => { fill(g, box(-x, y - .5, w, .5), 'rgba(255,150,188,.75)'); rep(6, i => fill(g, oval(-x + .2 + i * .19, y - .5 + sin(i * 2) * .03, .1, .06), '#ffd6e4')); }); };
  const shakeFront = (g, w, h) => {
    const x = w / 2, y = h / 2, T = .13; line(g, '#e8384f', .09, x - .3, y - .3, x - .12, -y - .16, x + .16, -y - .36); g.save(); g.setLineDash([.08, .11]); line(g, '#ffffff', .085, x - .3, y - .3, x - .12, -y - .16, x + .16, -y - .36); g.restore();
    const f = box(-w * .42, y - .28, w * .84, .28, .09); fill(g, f, lin(g, 0, y - .28, 0, y, 'rgba(240,252,255,.95)', 'rgba(140,196,224,.95)')); ink(g, f, '#3a6a8a', .045);
    both(e => { const p = P2(e * w * .4, y - .1, e * x, -y, e * (x - T), -y, e * (w * .4 - T), y - .1); fill(g, p, 'rgba(226,246,255,.7)'); ink(g, p, 'rgba(60,110,150,.85)', .03); }); line(g, 'rgba(255,255,255,.85)', .07, -x + .27, -y + .3, -x + .33, y - .75); line(g, 'rgba(255,255,255,.6)', .04, -x + .4, -y + .3, -x + .43, -y + .9); line(g, 'rgba(90,150,190,.8)', .06, -x + .03, -y, -x + T, -y); line(g, 'rgba(90,150,190,.8)', .06, x - T, -y, x - .03, -y);
  };
  Art.HOLLOW.shake = 1; { const back4 = Art.back; Art.back = o => o.k === 'shake' ? make('backshake' + o.w + 'x' + o.h, o.w, o.h, g => shakeBack(g, o.w, o.h), .1) : back4(o); }
  paint.cherry = (g, w) => { const R = w / 2; g.strokeStyle = '#3f7a2c'; g.lineWidth = .075; g.lineCap = 'round'; g.beginPath(); g.moveTo(.03, -R * .7); g.quadraticCurveTo(.1, -R * 1.5, .34, -R * 1.7); g.stroke(); fill(g, oval(0, .02, R), rad(g, -R * .35, -R * .4, 0, R * 1.6, '#ff9aa4', '#e01c38', '#7a0420')); ink(g, oval(0, .02, R - .02), '#3a0214', .055); fill(g, oval(.02, -R * .72, .13, .05), 'rgba(90,0,20,.6)'); pill(g, -R * .36, -R * .36, R * .32, R * .17, -.6); };
  const bubble = () => make('bubble9', 1.6, 1.6, g => { const R = .7; fill(g, oval(0, 0, R), rad(g, 0, 0, R * .4, R, 'rgba(255,255,255,.02)', 'rgba(255,200,240,.16)', 'rgba(170,230,255,.5)')); for (const [c, a, b, r, lw] of [['rgba(255,255,255,.95)', 3.5, 4.5, .84, .09], ['rgba(255,255,255,.7)', .5, 1.1, .86, .05], ['rgba(255,180,230,.7)', 1.3, 2.9, .95, .045], ['rgba(150,230,255,.8)', 4.8, 6.4, .95, .045]]) { g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, R * r, a, b); g.stroke(); } ink(g, oval(0, 0, R), 'rgba(255,255,255,.75)', .035); }, .06, 130);

  /* ---------------- The Patio: one dandelion ---------------- */
  const dandelion = () => make('dandelion9', 1.1, 1.1, g => { rep(2, k => rep(15, i => { const a = i / 15 * TAU + k * .2, r = k ? .27 : .42, u = cos(a) * r, v = sin(a) * r; line(g, k ? '#ffe45a' : '#a86a08', k ? .11 : .17, 0, 0, u, v); if (!k) line(g, '#ffc81e', .11, 0, 0, u, v); })); fill(g, oval(0, 0, .15), '#ffa51e'); fill(g, oval(-.04, -.05, .05), '#fff0a0'); }, .06, 110);
  const leaves = () => make('weedleaf9', 1.8, .8, g => both(e => { const p = P2(0, .36, e * .3, .02, e * .36, .16, e * .56, -.04, e * .58, .14, e * .86, .06, e * .62, .3, e * .3, .4); fill(g, p, lin(g, 0, 0, 0, .4, '#a8e05a', '#3f8a2c')); ink(g, p, '#1c4a1c', .04); }), .05, 110);

  /* ---------------- what is drawn afresh every time, because it moves: first what is behind the fort ---------------- */
  const behind7 = Art.behind7;
  Art.behind7 = (g, sim, flat, clock, stamp) => {
    behind7(g, sim, flat, clock, stamp); if (!stamp) return;
    if (sim.held4) { flat(); for (const q of sim.held4) { const R = q.R; if (q.free) { const t = sim.t - R.cut; if (t < 1.3 && !R.o.dead) chain(g, R.x, -R.y, R.x + sin(t * 6) * .3, -R.y + min(1.1, t * 3), clamp(1.3 - t, 0, 1)); continue; } const p = q.by, e = R.o.body.getWorldPoint(R.lp); chain(g, p.x, -(p.y - .26), e.x, -e.y); } }
    if (sim.shakes && sim.shakes.length) {
      const P = sim.items.find(o => o.style === 'pump4'), Q = sim.shakes; flat(); const y = -(Q[0].o.spec.y - Q[0].o.h / 2 - .16), xs = Q.map(q => q.x), a = min(P.x, ...xs), b = max(P.x, ...xs), side = P.x < xs[0] ? -1 : 1, u = side < 0 ? xs[0] - 1.6 : xs[xs.length - 1] + 1.9;
      g.save(); g.lineCap = g.lineJoin = 'round'; for (const [c, w, d] of [['#5a1838', .24, 0], ['#ffd0e0', .16, 0], ['#ff5f8a', .16, 1]]) { g.strokeStyle = c; g.lineWidth = w; if (d) g.setLineDash([.13, .26]); g.lineDashOffset = P.pressT && sim.t - P.pressT < 1.2 ? -side * clock * -2.4 : 0; g.beginPath(); g.moveTo(P.x, -.1); g.lineTo(u, -.1); g.quadraticCurveTo(u + side * -.25, -.1, u + side * -.25, y + .3); g.quadraticCurveTo(u + side * -.25, y, u + side * -.6, y); g.lineTo(side < 0 ? xs[xs.length - 1] : xs[0], y); g.stroke(); for (const x of xs) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - .25); g.stroke(); } } g.restore();
      const k = P.pressT ? sim.t - P.pressT : 9; stamp(pump(k < .22 ? 2 : k < .5 ? 1 : 0), P.x, P.y - .02);
    }
    if (sim.glazing && sim.glazing.length) { const J = sim.glazing.filter(o => o.style === 'joint4'), x0 = min(...J.map(o => o.x)), x1 = max(...J.map(o => o.x)), y1 = max(...J.map(o => o.y)); flat(); g.save(); g.beginPath(); g.rect(x0, -y1, x1 - x0, y1); g.clip(); g.fillStyle = 'rgba(200,240,255,.2)'; g.fillRect(x0, -y1, x1 - x0, y1); g.fillStyle = 'rgba(255,255,255,.2)'; for (const [u, v] of [[.12, .9], [.3, .3], [.66, 1.2]]) { const x = x0 + (x1 - x0) * u; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 1.6, -y1); g.lineTo(x + 1.6 + v, -y1); g.lineTo(x + v, 0); g.fill(); } g.restore(); }
    for (const o of sim.rollos || []) if (!(o.down4 > .2)) { const x = o.x + .06, t = o.y + o.h / 2 - .1, H = o.h * .86; flat(); g.save(); g.lineJoin = 'round'; for (const k of [0, 1]) { const s = i => sin(clock * 3.4 - i * 1.1 + k) * .1 * i + .24 * i * (1 - .15 * i), y = -t + k * .06; g.beginPath(); g.moveTo(x, y); for (let i = 0; i <= 4; i++) g.lineTo(x + .5 * i / 2 + s(i) * .5, y + H * .1 * i + sin(clock * 3.4 - i) * .05); for (let i = 4; i >= 0; i--) g.lineTo(x + .42 * i / 2 + s(i) * .42, y + H * (.42 + .1 * i) + sin(clock * 3.4 - i + 1) * .06); g.closePath(); g.fillStyle = k ? 'rgba(255,250,240,.92)' : 'rgba(255,190,180,.9)'; g.fill(); g.strokeStyle = 'rgba(120,50,60,.6)'; g.lineWidth = .035; g.stroke(); } g.restore(); }
    for (const o of sim.pits || []) if (!o.go && o.string && !o.dead) { const f = sim.items.find(q => q.style === 'sling4' && q.spec.pull && abs(q.spec.pull[0] - o.x) < .1), R = o.string, e = o.body.getWorldPoint(R.lp); flat(); if (f) for (const [c, w] of [['#5a1020', .13], ['#e8485a', .075]]) both(s => line(g, c, w, f.x + s * .26, -(f.y + f.h / 2 - .12), o.x - .1, -o.y)); for (const [c, w] of [['#5a3420', .13], ['#d9a766', .085]]) line(g, c, w, e.x, -e.y, o.x, -o.y); }
  };
  /* and what is in front of it */
  Art.front9 = (g, sim, flat, clock, stamp) => {
    if (sim.cat) { const C = sim.cat, d = C.o, t = sim.t - C.at, up = t < 2.7, L = C.lane !== null && C.lane >= 0 ? C.lanes[C.lane] : null, y0 = d.y + .35, k = up && L ? smooth(clamp((t - .5) / .3, 0, 1) * clamp((2.6 - t) / .4, 0, 1)) : 0, y = y0 + (L ? (L[0] + L[1] * .5 - y0) * k : 0), blink = clock % 5.3 < .13, sore = C.bonk && sim.t - C.bonk < 1.5, open = !up ? .15 : sore ? .15 : t < .12 ? .5 : blink ? .15 : C.has && !C.go ? .3 : 1; stamp(Art.catEyes(open, up ? -1 : 0), d.x + (sore ? sin(clock * 50) * .05 : 0) - k * .35, y, 0, .92); }
    /* the paw comes out of the dark, so it is cut off at the wall */
    if (sim.cat && sim.cat.go && sim.cat.tip !== undefined) { const C = sim.cat, [y, h, r, l = 0] = C.lanes[C.lane], z = h * .72 / 1.36, tip = C.tip, x = C.x + .15; flat(); g.save(); g.beginPath(); g.rect(tip - 1, -y - h - 1.2, x - tip + 1, h + 1.6); g.clip(); const a = Math.atan(l), n = 7.2 * z / 2; for (let i = 1; i >= 0; i--) { const u = tip + n - .1 + i * n * 1.15; if (i && u - n > x) continue; stamp(Art.paw(1), u, y + h * .44 - (C.x - u) * l, a, z); } g.restore(); if (C.has) { const o = { k: 'toymouse', w: .74, h: .74, seed: 1, spec: {} }; if (tip + .3 < x) stamp(Art.item(o), tip + .25, y + h * .4 - (C.x - tip) * l, sin(clock * 30) * .12); } }
    for (const o of sim.rollos || []) { const n = .15, H = o.h * (o.down4 || 0), top = o.y + o.h / 2; for (let v = 0; v < H; v += n) stamp(slat(), o.x, top - v - .07); if (H > .1) { flat(); line(g, '#5a3a14', .09, o.x - .16, -(top - H), o.x + .16, -(top - H)); } stamp(roll(), o.x, top + .1, -(o.down4 || 0) * 9, 1 - .28 * (o.down4 || 0)); }
    for (const o of sim.pits || []) { if (o.dead) { continue; } const T = o.trail9 = o.trail9 || []; if (o.go && !o.spent) { const p = T[0]; if (!p || hypot(p[0] - o.x, p[1] - o.y) > .12) { T.unshift([o.x, o.y]); T.length = min(T.length, 26); } } else if (T.length) T.pop(); if (T.length < 2) continue; flat(); g.lineCap = 'round'; for (let i = 1; i < T.length; i++) { const q = 1 - i / T.length; g.globalAlpha = q * .7; g.strokeStyle = i < 5 ? '#fff6d0' : '#ffb45a'; g.lineWidth = .05 + q * .16; g.beginPath(); g.moveTo(T[i - 1][0], -T[i - 1][1]); g.lineTo(T[i][0], -T[i][1]); g.stroke(); } g.globalAlpha = 1; stamp(Art.item(o), o.x, o.y, o.a); }
    for (const q of sim.shakes || []) { const c = q.c, B = c.bub; if (!B || c.dead) continue; const r = (B.r || .3) / .7, w = sin(clock * 5 + q.x) * .025; stamp(bubble(), c.x, c.y, 0, r * (1.02 + w), r * (1.02 - w)); }
    if (sim.mowers && sim.mowers.length) for (const o of sim.items) if (o.weed4 && o.base) { const top = o.y + o.h / 2, y0 = o.base[1], q = clamp((top - y0) / 1.3, 0, 1); if (q < .15) continue; stamp(leaves(), o.base[0], y0 + .28, 0, q * .8); stamp(dandelion(), o.base[0] + sin(clock * 2.6) * .04 * q, top + .06, sin(clock * 2.6) * .12, q * .82); }
  };

  /* ---------------- pieces whose picture depends on more than their size ---------------- */
  { const item5 = Art.item; Art.item = o => {
    const q = o.spec || o;
    if (o.fixed) switch (o.style) {
      case 'dial': return make('dial' + o.w + (q.t || '') + (q.hole ? q.hole.length : 0), o.w, o.h, g => { g.save(); props.dial(g, o.w, o.h, null, o); g.restore(); }, .5, 80);
      case 'den': return make('den' + o.w + 'x' + o.h, o.w, o.h, g => props.den(g, o.w, o.h), .05, 70);
      case 'catflap': return o.body && !o.body.isActive() ? nothing() : make('catflap' + o.h.toFixed(2), o.w, o.h, g => props.catflap(g, o.w, o.h), .12, 130);
      case 'catlock': return make('catlock' + (o.down ? 1 : 0), o.w, o.h, g => props.catlock(g, o.w, o.h, null, o), .46, 130);
      case 'joint4': return make('joint4' + o.w, o.w, o.h, g => props.joint4(g, o.w), .05, 150);
      case 'pole4': return make('pole4' + o.h.toFixed(2) + (q.pipe || '') + (q.bare ? 'b' : ''), o.w, o.h, g => props.pole4(g, o.w, o.h, null, o), .12, 90);
      case 'awning4': return make('awning4' + o.w.toFixed(2), o.w, o.h, g => props.awning4(g, o.w, o.h), .06, 90);
      case 'sling4': return make('sling4' + o.h.toFixed(2), o.w, o.h, g => props.sling4(g, o.w, o.h), .12, 130);
      case 'rollo': case 'pump4': return nothing();
      default: return item5(o);
    }
    if (o.k === 'needle') return make('needle' + (q.tail ? 't' : '') + o.w.toFixed(2) + 'x' + o.h.toFixed(2), o.w, o.h, g => paint.needle(g, o.w, o.h, null, o), .14, 130);
    if (o.k === 'load') return make('load' + o.w.toFixed(2), o.w, o.h, g => paint.load(g, o.w, o.h), .22, 100);
    if (o.k === 'toymouse') return make('toymouse', o.w, o.h, g => paint.toymouse(g, o.w, o.h), .5, 160);
    if (o.k === 'pane') return make('pane' + o.w.toFixed(2), o.w, o.h, g => paint.pane(g, o.w, o.h), .05, 120);
    if (o.k === 'pit') return make('pit' + o.w, o.w, o.h, g => paint.pit(g, o.w), .05, 170);
    if (o.k === 'shake') return make('frontshake' + o.w + 'x' + o.h, o.w, o.h, g => shakeFront(g, o.w, o.h), .5, 100);
    if (o.k === 'cherry') return make('cherry' + o.w, o.w, o.h, g => paint.cherry(g, o.w), .4, 130);
    return item5(o);
  }; }
})();
