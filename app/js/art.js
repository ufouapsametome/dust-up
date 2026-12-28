/* Dust-Up: all the pictures. Everything is painted in code, once, onto small canvases that the game then stamps around.
   Units are world units; the painters work with y pointing down and the origin at the middle of the thing. */
(function () {
  'use strict';
  const TAU = Math.PI * 2;
  const FAT = '"Bagel Fat One", "Arial Rounded MT Bold", system-ui, sans-serif';
  const PX = 120, PXB = 180;

  const rng = seed => { let a = (seed * 2654435761) | 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const alpha = (c, a) => { const p = hex(c); return `rgba(${p[0]},${p[1]},${p[2]},${a})`; };
  const pick = (r, a) => a[Math.floor(r() * a.length)];

  function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
  function lin(g, x0, y0, x1, y1, ...st) { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((c, i) => Array.isArray(c) ? q.addColorStop(c[0], c[1]) : q.addColorStop(i / (st.length - 1), c)); return q; }
  function rad(g, x, y, r0, r1, ...st) { const q = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach((c, i) => Array.isArray(c) ? q.addColorStop(c[0], c[1]) : q.addColorStop(i / (st.length - 1), c)); return q; }
  function txt(g, s, x, y, size, color, o = {}) {
    g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot);
    const k = size / 100; g.scale(k, k);                       // big type scaled down: small canvas font sizes get rounded
    g.font = `${o.weight || 400} 100px ${o.font || FAT}`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle';
    if (o.track) g.letterSpacing = o.track + 'px';
    if (o.max) { const w = g.measureText(s).width * k; if (w > o.max) g.scale(o.max / w, o.max / w); }
    if (o.stroke) { g.lineJoin = 'round'; g.lineWidth = o.sw / k; g.strokeStyle = o.stroke; g.strokeText(s, 0, 6); }
    g.fillStyle = color; g.fillText(s, 0, 6); g.restore();
  }
  /* light along the top-left edge, shade along the bottom-right edge */
  function bevel(g, path, lw, light, dark) {
    g.save(); path(); g.clip(); g.lineWidth = lw * 2;
    g.save(); g.translate(lw * 0.55, lw * 0.55); path(); g.strokeStyle = light; g.stroke(); g.restore();
    g.save(); g.translate(-lw * 0.55, -lw * 0.55); path(); g.strokeStyle = dark; g.stroke(); g.restore();
    g.restore();
  }

  /* ---------------- household things ---------------- */
  const INK = ['#d8452f', '#2b7fae', '#cf8a12', '#7a4c9e', '#d1578a'];
  const paint = {
    block(g, w, h, r) {
      const R = Math.min(w, h), p = () => rr(g, -w / 2, -h / 2, w, h, 0.09 * R), c = pick(r, INK);
      p(); g.fillStyle = lin(g, -w / 2, -h / 2, w / 2, h / 2, '#f8dfb4', '#e9c088', '#cf9a5c'); g.fill();
      g.save(); p(); g.clip(); g.strokeStyle = 'rgba(140,84,36,.16)'; g.lineWidth = 0.018;
      for (let i = 0; i < 7; i++) { const y = -h / 2 + h * (i + r()) / 7; g.beginPath(); g.moveTo(-w / 2, y); g.bezierCurveTo(-w / 6, y + 0.07 * (r() - .5), w / 6, y + 0.12 * (r() - .5), w / 2, y + 0.04); g.stroke(); }
      g.restore();
      const m = 0.13 * R; rr(g, -w / 2 + m, -h / 2 + m, w - 2 * m, h - 2 * m, 0.07 * R); g.fillStyle = alpha(c, .13); g.fill(); g.lineWidth = 0.055 * R; g.strokeStyle = c; g.stroke();
      const L = pick(r, 'ABDEFGHJKLMNPQRSTUY'.split(''));
      txt(g, L, 0.015 * R, 0.03 * R, 0.66 * R, 'rgba(255,248,230,.7)'); txt(g, L, 0, 0.01 * R, 0.66 * R, c);
      bevel(g, p, 0.03, 'rgba(255,250,235,.75)', 'rgba(110,60,22,.42)');
    },
    pencil(g, w, h, r) {
      const c = pick(r, ['#e24f38', '#1f8f8a', '#efb021', '#3f66b2', '#c4508c']), flip = r() < .5;
      g.save(); if (flip) g.scale(-1, 1);
      const L = -w / 2, T = -h / 2, tip = 0.42, er = 0.2, fe = 0.2;
      g.fillStyle = '#f29aa6'; rr(g, L, T + 0.01, er + 0.05, h - 0.02, 0.07); g.fill();
      g.fillStyle = 'rgba(150,40,70,.25)'; g.fillRect(L + 0.02, h * 0.18, er, h * 0.24);
      g.fillStyle = lin(g, 0, T, 0, -T, '#f4f1ea', '#c8c2b4', '#8a8474'); g.fillRect(L + er, T, fe, h);
      g.fillStyle = 'rgba(70,60,50,.35)'; for (const x of [.04, .09, .14]) g.fillRect(L + er + x, T, 0.018, h);
      const b0 = L + er + fe, b1 = w / 2 - tip;
      g.fillStyle = c; g.fillRect(b0, T, b1 - b0, h);
      g.fillStyle = mix(c, '#ffffff', .38); g.fillRect(b0, T, b1 - b0, h * 0.3);
      g.fillStyle = mix(c, '#2a1024', .32); g.fillRect(b0, h * 0.2, b1 - b0, h * 0.3);
      g.beginPath(); g.moveTo(b1 - .02, T); for (let i = 0; i < 3; i++) g.quadraticCurveTo(b1 - 0.07, T + h * (i + .5) / 3, b1, T + h * (i + 1) / 3);
      g.lineTo(w / 2 - 0.1, 0.035); g.lineTo(w / 2 - 0.1, -0.035); g.closePath(); g.fillStyle = lin(g, 0, T, 0, -T, '#f9e3bd', '#dcae74'); g.fill();
      g.beginPath(); g.moveTo(w / 2 - 0.12, -0.045); g.lineTo(w / 2, 0); g.lineTo(w / 2 - 0.12, 0.045); g.fillStyle = '#3a3340'; g.fill();
      if (w > 2) txt(g, 'NO. 2', b0 + 0.45, 0, 0.13, 'rgba(255,244,214,.9)');
      g.restore();
    },
    ruler(g, w, h, r) {
      const p = () => rr(g, -w / 2, -h / 2, w, h, 0.03);
      p(); g.fillStyle = lin(g, 0, -h / 2, 0, h / 2, '#fbe2a4', '#eec06c', '#c98f3f'); g.fill();
      g.fillStyle = '#6b3d1e'; for (let x = 0.12, i = 0; x < w - 0.05; x += 0.13, i++) g.fillRect(-w / 2 + x, -h / 2, 0.014, i % 4 ? h * 0.26 : h * 0.5);
      g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(-w / 2 + .03, -h / 2, w - .06, 0.02); g.fillStyle = 'rgba(90,45,15,.4)'; g.fillRect(-w / 2 + .03, h / 2 - 0.03, w - .06, 0.03);
    },
    stick(g, w, h, r) {
      const p = () => rr(g, -w / 2, -h / 2, w, h, h / 2);
      p(); g.fillStyle = lin(g, 0, -h / 2, 0, h / 2, '#fff0cf', '#efd2a0', '#cda268'); g.fill();
      g.save(); p(); g.clip(); const c = pick(r, ['#ef5f77', '#f08a3c', '#9a62c4']), s = r() < .5 ? -1 : 1;
      g.fillStyle = lin(g, s * w / 2, 0, s * (w / 2 - w * .34), 0, alpha(c, .75), alpha(c, 0)); g.fillRect(-w / 2, -h / 2, w, h);
      g.fillStyle = 'rgba(150,100,50,.3)'; for (let i = 0; i < 4; i++) g.fillRect(-w / 2 + r() * w * .7, -h / 2 + r() * h, w * .25, 0.01); g.restore();
    },
    spool(g, w, h, r) {
      const c = pick(r, ['#e4553c', '#2f8fa3', '#e9a520', '#a24d95', '#f07f9b']), f = 0.17 * Math.min(1, h), n = w * 0.48;
      g.fillStyle = lin(g, -n, 0, n, 0, mix(c, '#ffffff', .2), c, mix(c, '#2a0f2a', .42)); g.fillRect(-n, -h / 2 + f * .7, n * 2, h - f * 1.4);
      g.save(); g.beginPath(); g.rect(-n, -h / 2 + f, n * 2, h - 2 * f); g.clip(); g.lineWidth = 0.022;
      for (let y = -h; y < h; y += 0.062) { g.beginPath(); g.moveTo(-n, y); g.lineTo(n, y + 0.13); g.strokeStyle = 'rgba(30,8,30,.24)'; g.stroke(); g.beginPath(); g.moveTo(-n, y + .026); g.lineTo(n, y + 0.156); g.strokeStyle = 'rgba(255,255,255,.2)'; g.stroke(); }
      g.restore();
      for (const s of [-1, 1]) { const y = s < 0 ? -h / 2 : h / 2 - f; const p = () => rr(g, -w / 2, y, w, f, 0.05); p(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, '#f3d09a', '#dcab6c', '#a8743c'); g.fill(); bevel(g, p, 0.018, 'rgba(255,245,220,.8)', 'rgba(80,40,10,.45)'); }
    },
    crayon(g, w, h, r) {
      const c = pick(r, ['#ef5a3c', '#3c8fd6', '#f2b41c', '#b45ac2', '#ff7fa4', '#28a39a']), d = mix(c, '#20102a', .45), t = Math.min(.28,h*.102);
      g.beginPath(); g.moveTo(-w / 2 + .008, -h / 2 + t); g.lineTo(-w*.34, -h / 2); g.lineTo(w*.34, -h / 2); g.lineTo(w / 2 - .008, -h / 2 + t); g.closePath(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, mix(c, '#ffffff', .35), c, d); g.fill();
      rr(g, -w / 2, -h / 2 + t - .02, w, h - t + .02, 0.03); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, mix(c, '#ffffff', .42), c, mix(c, '#20102a', .3)); g.fill();
      g.fillStyle = alpha(d, .85); g.fillRect(-w / 2, -h / 2 + t + 0.1, w, 0.045); g.fillRect(-w / 2, h / 2 - 0.2, w, 0.045);
      g.beginPath(); g.ellipse(0, 0.12, w * .32, h * 0.2, 0, 0, TAU); g.fill();
      txt(g, 'WAXY', 0, 0.12, 0.2, mix(c, '#ffffff', .75), { rot: -Math.PI / 2, max: h * .32 });
    },
    matchbox(g, w, h, r) {
      const p = () => rr(g, -w / 2, -h / 2, w, h, 0.04), c = pick(r, ['#c93b2b', '#23657f', '#d98a1e']);
      p(); g.fillStyle = lin(g, 0, -h / 2, 0, h / 2, mix(c, '#ffffff', .14), c); g.fill();
      g.fillStyle = '#4a2c26'; g.fillRect(-w / 2, h / 2 - h * .24, w, h * .24); g.fillStyle = 'rgba(255,220,190,.22)'; for (let i = 0; i < 40; i++) g.fillRect(-w / 2 + r() * w, h / 2 - h * .23 + r() * h * .2, 0.016, 0.016);
      rr(g, -w * .36, -h * .4, w * .72, h * .56, 0.05); g.fillStyle = '#fbeccb'; g.fill();
      txt(g, 'TINY STICKS', 0, -h * .125, h * .3, c, { max: w * .62 });
      bevel(g, p, 0.02, 'rgba(255,235,210,.6)', 'rgba(40,10,10,.4)');
    },
    carton(g, w, h, r) {
      const p = () => rr(g, -w / 2, -h / 2, w, h, 0.04);
      p(); g.fillStyle = lin(g, -w / 2, -h / 2, w / 2, h / 2, '#e2b67f', '#cd9a62', '#ab7743'); g.fill();
      g.fillStyle = 'rgba(255,238,200,.62)'; g.fillRect(-0.14, -h / 2, 0.28, h * 0.34); g.fillStyle = 'rgba(120,76,38,.3)'; g.fillRect(-w / 2, -h / 2 + 0.035, w, 0.018);
      g.strokeStyle = '#7a4a24'; g.fillStyle = '#7a4a24'; g.lineWidth = 0.05; g.lineCap = 'round';
      for (const x of [w * .26, w * .37]) { g.beginPath(); g.moveTo(x, h * .33); g.lineTo(x, h * .12); g.stroke(); g.beginPath(); g.moveTo(x - .075, h * .17); g.lineTo(x, h * .06); g.lineTo(x + .075, h * .17); g.closePath(); g.fill(); }
      txt(g, 'SOCKS', -w * .18, h * .2, 0.27, '#7a4a24', { max: w * .5 });
      bevel(g, p, 0.024, 'rgba(255,240,210,.7)', 'rgba(80,40,14,.42)');
    },
    cereal(g, w, h, r) {
      const c = pick(r, ['#f07a24', '#2f86c5', '#e2477c', '#7b57b8']), n = pick(r, ['PUFFLETS', 'OAT DUST', 'CRUMBIES', 'TOASTIES']);
      const p = () => rr(g, -w / 2, -h / 2, w, h, 0.03);
      p(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, mix(c, '#ffffff', .22), c, mix(c, '#2a1030', .22)); g.fill();
      g.save(); p(); g.clip(); g.fillStyle = '#fff3d6'; g.beginPath(); g.ellipse(0, h * .5, w * .85, h * .3, 0, 0, TAU); g.fill();
      g.fillStyle = mix(c, '#2a1030', .15); g.beginPath(); g.ellipse(0, h * .33, w * .34, h * .035, 0, 0, TAU); g.fill();
      g.beginPath(); g.moveTo(-w * .36, h * .33); g.quadraticCurveTo(-w * .3, h * .45, 0, h * .45); g.quadraticCurveTo(w * .3, h * .45, w * .36, h * .33); g.fill();
      g.fillStyle = '#f2c063'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc((i - 4) * w * .07, h * .315 - r() * .06, 0.05, 0, TAU); g.fill(); g.fillStyle = i % 2 ? '#f2c063' : '#e39a3a'; }
      g.restore();
      txt(g, n, 0, -h * .16, 0.52, '#fff8e4', { rot: -Math.PI / 2, max: h * .5, stroke: mix(c, '#2a1030', .5), sw: 0.06 });
      bevel(g, p, 0.024, 'rgba(255,245,225,.6)', 'rgba(50,10,40,.4)');
    },
    book(g, w, h, r) {
      const c = pick(r, ['#8c2f3c', '#1f5f6e', '#c27a1c', '#5a3d7c', '#a8452a', '#2d4f86']);
      const t = pick(r, ['HOW TO NAP', 'LINT: A HISTORY', 'THE LOST REMOTE', 'SOCKS, VOL. 1', 'CRUMBS', 'MOSTLY FLUFF', 'WHERE IT ROLLED']);
      const p = () => rr(g, -w / 2, -h / 2, w, h, 0.06);
      p(); g.fillStyle = lin(g, 0, -h / 2, 0, h / 2, mix(c, '#ffffff', .24), c, mix(c, '#1a0818', .38)); g.fill();
      g.fillStyle = '#f0cf86'; for (const s of [-1, 1]) for (const d of [.16, .25]) g.fillRect(s * (w / 2 - d) - 0.018, -h / 2, 0.036, h);
      txt(g, t, 0, 0, h * .46, '#f8deA0'.toLowerCase(), { max: w - 0.85 });
      bevel(g, p, 0.026, 'rgba(255,240,220,.45)', 'rgba(20,0,20,.42)');
    },
    domino(g, w, h, r) {
      const p = () => rr(g, -w / 2, -h / 2, w, h, Math.min(w, h) * .16);
      p(); g.fillStyle = '#2c2733'; g.fill(); g.save(); p(); g.clip(); g.fillStyle = lin(g, -w / 2, 0, w * .12, 0, '#fffaf0', '#eee1c8'); g.fillRect(-w / 2, -h / 2, w * .62, h); g.restore();
      g.fillStyle = '#d9a63c'; g.beginPath(); g.arc(0, 0, 0.055, 0, TAU); g.fill();
      bevel(g, p, 0.02, 'rgba(255,255,255,.75)', 'rgba(0,0,0,.45)');
    },
    die(g, w, h, r) {
      const red = r() < .5, p = () => rr(g, -w / 2, -h / 2, w, h, 0.17 * w);
      p(); g.fillStyle = red ? lin(g, -w / 2, -h / 2, w / 2, h / 2, '#ff8069', '#e2432f', '#a92420') : lin(g, -w / 2, -h / 2, w / 2, h / 2, '#ffffff', '#f3ead9', '#cbbba3'); g.fill();
      const n = 1 + Math.floor(r() * 6), q = w * .25, P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]] }[n];
      g.fillStyle = red ? '#fff3e6' : '#33262e'; for (const [x, y] of P) { g.beginPath(); g.arc(x * q, y * q, w * .085, 0, TAU); g.fill(); }
      bevel(g, p, 0.03, 'rgba(255,255,255,.7)', red ? 'rgba(90,0,0,.4)' : 'rgba(110,80,50,.4)');
    },
    button(g, w, h, r) {
      const R = w / 2, c = pick(r, ['#e0563f', '#2f8f9f', '#e6a823', '#8d5bb0']);
      g.beginPath(); g.arc(0, 0, R, 0, TAU); g.fillStyle = lin(g, -R, -R, R, R, mix(c, '#ffffff', .4), c, mix(c, '#20081c', .4)); g.fill();
      g.beginPath(); g.arc(0, 0, R * .74, 0, TAU); g.fillStyle = lin(g, -R, -R, R, R, mix(c, '#20081c', .22), mix(c, '#ffffff', .12)); g.fill();
      g.strokeStyle = '#fdf0d8'; g.lineWidth = 0.045; g.lineCap = 'round'; g.beginPath(); g.moveTo(-R * .24, -R * .24); g.lineTo(R * .24, R * .24); g.moveTo(R * .24, -R * .24); g.lineTo(-R * .24, R * .24); g.stroke();
      g.fillStyle = 'rgba(30,8,26,.75)'; for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.beginPath(); g.arc(x * R * .27, y * R * .27, R * .1, 0, TAU); g.fill(); }
    },
    slide(g, w, h) { glass(g, () => rr(g, -w / 2, -h / 2, w, h, 0.05), w, h, .5); },
    ice(g, w, h, r) {
      const p = () => rr(g, -w / 2, -h / 2, w, h, 0.13);
      p(); g.fillStyle = lin(g, -w / 2, -h / 2, w / 2, h / 2, 'rgba(236,252,255,.92)', 'rgba(158,218,238,.74)', 'rgba(98,176,214,.82)'); g.fill();
      g.save(); p(); g.clip(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(-w / 2, -h * .1); g.lineTo(w * .05, -h / 2); g.lineTo(w * .28, -h / 2); g.lineTo(-w / 2, h * .22); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 0.016; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc((r() - .5) * w * .8, (r() - .3) * h * .8, 0.015 + r() * .035, 0, TAU); g.stroke(); }
      g.restore(); bevel(g, p, 0.04, 'rgba(255,255,255,.95)', 'rgba(40,120,170,.5)');
    },
    tumbler(g, w, h) {
      const t = 0.14, T = 0.2, L = -w / 2, U = -h / 2;
      const out = () => { g.beginPath(); g.moveTo(L, h / 2); g.lineTo(L + .02, U + .12); g.quadraticCurveTo(L + .03, U, L + .16, U); g.lineTo(-L - .16, U); g.quadraticCurveTo(-L - .03, U, -L - .02, U + .12); g.lineTo(-L, h / 2); g.lineTo(-L - t, h / 2); g.lineTo(-L - t - .02, U + T + .1); g.quadraticCurveTo(-L - t - .04, U + T, -L - t - .16, U + T); g.lineTo(L + t + .16, U + T); g.quadraticCurveTo(L + t + .04, U + T, L + t + .02, U + T + .1); g.lineTo(L + t, h / 2); g.closePath(); };
      rr(g, L + t, U + T, w - 2 * t, h - T, 0.1); g.fillStyle = 'rgba(205,238,248,.17)'; g.fill();
      out(); g.fillStyle = lin(g, L, 0, -L, 0, 'rgba(235,252,255,.92)', 'rgba(140,208,232,.62)', 'rgba(225,248,255,.85)'); g.fill(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 0.022; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.55)'; rr(g, L + t + .13, U + T + .16, 0.09, h * .58, 0.045); g.fill(); rr(g, L + t + .29, U + T + .16, 0.04, h * .3, 0.02); g.fill();
    },
    shaker(g, w, h) {
      const c = 0.36;
      rr(g, -w / 2, -h / 2 + c, w, h - c, 0.1); g.fillStyle = 'rgba(214,240,248,.6)'; g.fill(); g.save(); g.clip(); g.fillStyle = '#fdfdfb'; g.beginPath(); g.moveTo(-w / 2, 0.08); g.quadraticCurveTo(0, -0.06, w / 2, 0.14); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.fill(); g.fillStyle = 'rgba(120,150,170,.22)'; g.fillRect(w * .2, -h, w, h * 2); g.restore();
      rr(g, -w / 2, -h / 2 + c, w, h - c, 0.1); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 0.03; g.stroke();
      const p = () => rr(g, -w / 2, -h / 2, w, c + .06, [0.2, 0.2, 0.04, 0.04]); p(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, '#f6f7f8', '#aeb6bd', '#6d7780'); g.fill(); bevel(g, p, 0.02, 'rgba(255,255,255,.8)', 'rgba(30,40,50,.4)');
      g.fillStyle = '#46505a'; for (const x of [-.18, 0, .18]) { g.beginPath(); g.arc(x, -h / 2 + .13, 0.034, 0, TAU); g.fill(); }
      txt(g, 'S', 0, h * .24, 0.42, 'rgba(70,96,116,.75)');
    },
    marble(g, w, h, r) {
      const R = w / 2, c = pick(r, ['#ff5a4a', '#ffb52a', '#46b6e8', '#c36be0']);
      g.beginPath(); g.arc(0, 0, R, 0, TAU); g.fillStyle = rad(g, -R * .3, -R * .35, 0, R * 1.5, 'rgba(246,253,255,.98)', 'rgba(150,206,226,.9)', 'rgba(52,104,140,.96)'); g.fill(); g.save(); g.clip();
      g.lineWidth = R * .42; g.strokeStyle = c; g.beginPath(); g.moveTo(-R, R * .5); g.bezierCurveTo(-R * .2, -R * .9, R * .2, R * .9, R, -R * .5); g.stroke(); g.lineWidth = R * .14; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke(); g.restore();
      g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.ellipse(-R * .36, -R * .44, R * .24, R * .15, -.7, 0, TAU); g.fill();
    },
    bearing(g, w) {
      const R = w / 2; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.fillStyle = rad(g, -R * .35, -R * .4, 0, R * 1.6, '#ffffff', '#c9d2dc', '#5d6877', '#2e3542'); g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.ellipse(0, R * .75, R * .9, R * .4, 0, 0, TAU); g.fill(); g.restore();
      g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.ellipse(-R * .36, -R * .44, R * .22, R * .14, -.7, 0, TAU); g.fill();
    },
    sugar(g, w, h, r) {
      const p = () => rr(g, -w / 2, -h / 2, w, h, 0.05); p(); g.fillStyle = lin(g, -w / 2, -h / 2, w / 2, h / 2, '#ffffff', '#f6f1f2', '#d5cfdd'); g.fill();
      for (let i = 0; i < 90; i++) { g.fillStyle = r() < .5 ? 'rgba(176,164,192,.42)' : '#ffffff'; const s = 0.014 + r() * .02; g.fillRect(-w / 2 + .03 + r() * (w - .08), -h / 2 + .03 + r() * (h - .08), s, s); }
      bevel(g, p, 0.03, '#ffffff', 'rgba(140,122,164,.5)');
    },
    tin(g, w, h, r) {
      const c = pick(r, ['#2f9c97', '#c8482f', '#40619e']), p = () => rr(g, -w / 2, -h / 2, w, h, 0.12);
      p(); g.fillStyle = lin(g, 0, -h / 2, 0, h / 2, '#eef3f5', '#8f9ba4', '#5b6670'); g.fill();
      rr(g, -w / 2 + .07, -h / 2 + .07, w - .14, h - .14, 0.07); g.fillStyle = lin(g, 0, -h / 2, 0, h / 2, mix(c, '#ffffff', .35), c, mix(c, '#10141c', .3)); g.fill();
      txt(g, 'VERY SMALL MINTS', 0, 0.01, h * .42, '#fff6df', { max: w * .74 });
      g.fillStyle = 'rgba(255,255,255,.35)'; rr(g, -w / 2 + .12, -h / 2 + .1, w - .24, 0.045, 0.02); g.fill(); bevel(g, p, 0.024, 'rgba(255,255,255,.9)', 'rgba(20,30,40,.5)');
    },
    battery(g, w, h) {
      const n = Math.min(.09,h*.042), cap = () => { rr(g, -w * .32, -h / 2, w * .64, n + .04, 0.03); }; cap(); g.fillStyle = lin(g, -w * .2, 0, w * .2, 0, '#f3f4f5', '#8e979e'); g.fill();
      const p = () => rr(g, -w / 2, -h / 2 + n, w, h - n, 0.07); p(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, [0, '#4a4456'], [.28, '#2b2634'], [1, '#15121b']); g.fill();
      g.save(); p(); g.clip(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, [0, '#ffd3a0'], [.3, '#e88a3a'], [1, '#9a4c1c']); g.fillRect(-w / 2, -h / 2 + n, w, h * .3); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(-w * .34, -h / 2, w * .12, h); g.restore();
      g.fillStyle = '#fff2dc'; g.fillRect(-0.09, -h / 2 + n + .2, 0.18, 0.05); g.fillRect(-0.025, -h / 2 + n + .135, 0.05, 0.18);
      txt(g, 'OOMPH', 0, h * .17, 0.24, '#ffc08a', { rot: -Math.PI / 2, max: h * .44 });
      bevel(g, p, 0.02, 'rgba(255,255,255,.4)', 'rgba(0,0,0,.6)');
    },
    coin(g, w, h, r) {
      const R = w / 2, cu = r() < .6, a = cu ? ['#ffd0a2', '#d98548', '#8a4520'] : ['#ffffff', '#c3cbd2', '#76828d'];
      g.beginPath(); g.arc(0, 0, R, 0, TAU); g.fillStyle = lin(g, -R, -R, R, R, ...a); g.fill();
      g.strokeStyle = alpha(a[2], .7); g.lineWidth = 0.012; for (let i = 0; i < 40; i++) { const t = i / 40 * TAU; g.beginPath(); g.moveTo(Math.cos(t) * R * .93, Math.sin(t) * R * .93); g.lineTo(Math.cos(t) * R, Math.sin(t) * R); g.stroke(); }
      g.beginPath(); g.arc(0, 0, R * .8, 0, TAU); g.lineWidth = 0.025; g.strokeStyle = alpha(a[2], .75); g.stroke();
      txt(g, '1', 0.012, 0.022, R * 1.1, a[0]); txt(g, '1', 0, 0.01, R * 1.1, mix(a[1], a[2], .55));
    },
    eraser(g, w, h) {
      const p = () => rr(g, -w / 2, -h / 2, w, h, 0.1); p(); g.fillStyle = '#ee7f8f'; g.fill(); g.save(); p(); g.clip(); g.fillStyle = '#4b6fb0'; g.beginPath(); g.moveTo(w * .14, -h); g.lineTo(w, -h); g.lineTo(w, h); g.lineTo(w * -.02, h); g.fill();
      g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(-w / 2, -h / 2, w, h * .22); g.fillStyle = 'rgba(60,10,50,.22)'; g.fillRect(-w / 2, h * .24, w, h * .3); g.restore();
      if (w > 1) txt(g, 'OOPS', -w * .2, 0.01, h * .5, '#fff1ee', { max: w * .42 }); bevel(g, p, 0.025, 'rgba(255,255,255,.55)', 'rgba(70,10,50,.35)');
    },
    kernel(g, w, h, r) {
      const R = w / 2; g.beginPath(); g.moveTo(0, -R * 1.05); g.bezierCurveTo(R * .91, -R * .97, R * 1.28, R * .1, R * .72, R * .75); g.quadraticCurveTo(0, R * 1.2, -R * .72, R * .75); g.bezierCurveTo(-R * 1.28, R * .1, -R * .91, -R * .97, 0, -R * 1.05);
      g.fillStyle = lin(g, -R, -R, R, R, '#ffe28a', '#f2a81f', '#b96409'); g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(255,246,214,.9)'; g.beginPath(); g.ellipse(0, R * 1.0, R * .5, R * .36, 0, 0, TAU); g.fill(); g.restore();
      g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(-R * .3, -R * .35, R * .14, R * .28, .4, 0, TAU); g.fill();
    },
    mug(g, w, h, r) {
      const c = pick(r, ['#e8604a', '#3678b4', '#eda628', '#4f9a70', '#8a5cb2']), L = -w / 2, B = w * .961, T = -h / 2; g.save(); if (r() < .5) g.scale(-1, 1);
      const p = () => rr(g, L, T, B, h, [.05, .05, .11, .11]); p(); g.fillStyle = lin(g, L, 0, L + B, 0, '#fff6e6', '#ecdcc4', '#b39c84'); g.fill(); g.save(); p(); g.clip();
      g.fillStyle = 'rgba(120,80,60,.4)'; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(L + r() * B, r() * h / 2, .008 + r() * .014, 0, TAU); g.fill(); }
      g.fillStyle = lin(g, L, 0, L + B, 0, mix(c, '#ffffff', .34), c, mix(c, '#20081c', .36)); g.beginPath(); g.moveTo(L, T); g.lineTo(L + B, T); g.lineTo(L + B, T + h * .5); const q = B / 5; for (let i = 0, x = L + B; i < 5; i++, x -= q) { const d = T + h * (.52 + r() * .2); g.bezierCurveTo(x - q * .1, d + .1, x - q * .8, d + .1, x - q, T + h * .5); } g.closePath(); g.fill();
      g.fillStyle = 'rgba(255,255,255,.6)'; rr(g, L + .11, T + .18, .07, h * .44, .035); g.fill(); g.restore();
      // The near edge of the handle overlaps the cup.
      g.strokeStyle = mix(c, '#2a1024', .32); g.lineWidth = .078; g.beginPath(); g.ellipse(w*.35,.008,w*.12,h*.385,0,-1.92,1.92); g.stroke();
      g.strokeStyle = mix(c, '#ffffff', .55); g.lineWidth = .028; g.stroke();
      rr(g, L - .005, T, w + .005, .11, .055); g.fillStyle = lin(g, L, 0, L + B, 0, '#fffaf0', mix(c, '#ffffff', .55), mix(c, '#20081c', .1)); g.fill(); bevel(g, p, .02, 'rgba(255,255,255,.6)', 'rgba(50,14,30,.42)'); g.restore();
    },
    tile(g, w, h, r) {
      const p = () => rr(g, -w / 2, -h / 2, w, h, .045), c = pick(r, ['#3568ba', '#22908a', '#d9543f']); p(); g.fillStyle = lin(g, 0, -h / 2, 0, h / 2, '#dd8a64', '#ba5d3f', '#86392a'); g.fill(); g.save(); p(); g.clip();
      g.fillStyle = 'rgba(70,20,20,.36)'; for (let x = -w / 2 + .12; x < w / 2; x += .3) g.fillRect(x, h * .22, .13, h);
      g.fillStyle = lin(g, 0, -h / 2, 0, h * .06, '#ffffff', '#e6eef6', '#b4c6da'); g.fillRect(-w / 2, -h / 2, w, h * .56); g.fillStyle = c;
      const n = Math.max(3, Math.round(w / .42)); for (let i = 0; i < n; i++) { const x = -w / 2 + w * (i + .5) / n, y = -h * .21; g.beginPath(); g.moveTo(x - .1, y); g.lineTo(x, y - .055); g.lineTo(x + .1, y); g.lineTo(x, y + .055); g.fill(); if (i) { g.beginPath(); g.arc(x - w / n / 2, y, .024, 0, TAU); g.fill(); } }
      g.restore(); bevel(g, p, .022, 'rgba(255,255,255,.9)', 'rgba(50,10,20,.5)');
    },
    soap(g, w, h, r) {
      const c = pick(r, ['#f58cab', '#7fd6b6', '#b397ec', '#ffcd6a', '#7cbdf0']), R = Math.min(w, h) * .185, p = () => rr(g, -w / 2, -h / 2, w, h, R), d = mix(c, '#4a1a5c', .42);
      p(); g.fillStyle = lin(g, -w / 2, -h / 2, w / 2, h / 2, mix(c, '#ffffff', .6), c, mix(c, '#4a1a5c', .3)); g.fill();
      rr(g, -w / 2 + .11, -h / 2 + .1, w - .2, h - .18, R * .7); g.lineWidth = .026; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke(); rr(g, -w / 2 + .1, -h / 2 + .09, w - .2, h - .18, R * .7); g.strokeStyle = alpha(d, .6); g.stroke();
      const o = { max: Math.max(w, h) * .6, rot: h > w ? -Math.PI / 2 : 0 }, z = Math.min(w, h) * .5; txt(g, 'SUDS', .013, .02, z, 'rgba(255,255,255,.8)', o); txt(g, 'SUDS', 0, 0, z, alpha(d, .75), o);
      g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.ellipse(-w * .3, -h / 2 + .09, w * .12, .028, 0, 0, TAU); g.fill(); bevel(g, p, .03, 'rgba(255,255,255,.85)', alpha(d, .5));
    },
    jug(g, w, h, r) {
      const c = pick(r, ['#ee5f2a', '#2a80ca', '#2f9f66', '#c5427f']), T = -h / 2, k = .32;
      rr(g, -w * .36, T, w * .46, k + .06, [.07, .07, 0, 0]); g.fillStyle = lin(g, -w * .36, 0, w * .1, 0, '#ffffff', '#e8e2ea', '#a79db4'); g.fill(); g.fillStyle = 'rgba(80,60,100,.25)'; for (let i = 1; i < 6; i++) g.fillRect(-w * .36 + i * .075, T + .05, .018, k - .06);
      const p = () => { g.beginPath(); g.moveTo(-w * .4, T + k); g.lineTo(w * .14, T + k); g.quadraticCurveTo(w * .5, T + k, w * .5, T + k + .48); g.lineTo(w * .5, h / 2 - .14); g.quadraticCurveTo(w * .5, h / 2, w * .5 - .14, h / 2); g.lineTo(-w * .5 + .14, h / 2); g.quadraticCurveTo(-w * .5, h / 2, -w * .5, h / 2 - .14); g.lineTo(-w * .5, T + k + .26); g.quadraticCurveTo(-w * .5, T + k, -w * .4, T + k); g.closePath(); };
      p(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, mix(c, '#ffffff', .4), c, mix(c, '#1c0824', .4)); g.fill(); g.save(); g.translate(w * .25, T + k + .36); g.rotate(-.5); rr(g, -.08, -.2, .16, .4, .08); g.fillStyle = 'rgba(40,10,50,.62)'; g.fill(); g.restore();
      rr(g, -w * .4, h * .04, w * .8, h * .34, .1); g.fillStyle = '#fff8e8'; g.fill(); txt(g, pick(r, ['FRESH-ISH', 'NICE TRY', 'SORT OF CLEAN']), 0, h * .24, .26, c, { max: w * .7 }); for (const [x, y, q] of [[-.2, .1, .06], [0, .085, .085], [.2, .1, .05]]) { g.beginPath(); g.arc(x, h * y + .02, q, 0, TAU); g.fillStyle = mix(c, '#ffffff', .62); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - q * .3, h * y + .02 - q * .3, q * .26, 0, TAU); g.fill(); }
      g.fillStyle = 'rgba(255,255,255,.5)'; rr(g, -w * .42, T + k + .16, .07, .5, .035); g.fill(); bevel(g, p, .026, 'rgba(255,255,255,.6)', 'rgba(30,6,40,.45)');
    },
    peg(g, w, h) {
      const up = h > w, L = up ? h : w, T = up ? w : h; if (up) g.rotate(-Math.PI / 2);
      for (const s of [-1, 1]) { const p = () => { g.beginPath(); g.moveTo(-L / 2, s * T * .5); g.lineTo(L / 2, s * T * .5); g.lineTo(L / 2, s * T * .16); g.lineTo(L * .2, s * T * .05); g.lineTo(-L * .3, s * T * .05); g.lineTo(-L / 2, s * T * .24); g.closePath(); }; p(); g.fillStyle = lin(g, 0, -T / 2, 0, T / 2, '#ffe6b8', '#e4b47a', '#a9723e'); g.fill(); bevel(g, p, .02, 'rgba(255,248,226,.8)', 'rgba(96,50,16,.5)'); }
      g.lineCap = 'round'; for (let i = 0; i < 4; i++) { const x = -L * .1 + i * .062; g.strokeStyle = '#59636f'; g.lineWidth = .06; g.beginPath(); g.moveTo(x, -T * .5); g.lineTo(x + .03, T * .5); g.stroke(); g.strokeStyle = '#dfe6ec'; g.lineWidth = .026; g.beginPath(); g.moveTo(x - .01, -T * .46); g.lineTo(x + .018, T * .42); g.stroke(); }
    },
    sockball(g, w, h, r) {
      const R = w / 2, [a, b] = pick(r, [['#e4503f', '#fff0d6'], ['#3673ba', '#ffdf8e'], ['#4a9f77', '#fff0d6'], ['#8656b4', '#ffbdd2'], ['#ee9a22', '#5a3266']]);
      g.beginPath(); g.arc(0, 0, R, 0, TAU); g.fillStyle = a; g.fill(); g.save(); g.clip(); g.strokeStyle = b; g.lineWidth = R * .22; for (const q of [-.62, -.08, .46]) { g.beginPath(); g.moveTo(-R * 1.1, q * R + R * .34); g.quadraticCurveTo(0, q * R - R * .4, R * 1.1, q * R + R * .3); g.stroke(); }
      g.save(); g.translate(R * .34, R * .3); g.rotate(-.55); g.fillStyle = mix(a, '#20081c', .3); g.beginPath(); g.ellipse(0, .02, R * .68, R * .42, 0, 0, TAU); g.fill(); g.fillStyle = b; g.beginPath(); g.ellipse(0, 0, R * .64, R * .37, 0, 0, TAU); g.fill(); g.strokeStyle = alpha(mix(b, '#5a2040', .4), .5); g.lineWidth = .012; for (let i = -7; i <= 7; i++) { g.beginPath(); g.moveTo(i * R * .09, -R * .4); g.lineTo(i * R * .08, R * .4); g.stroke(); } g.fillStyle = mix(a, '#20081c', .55); g.beginPath(); g.ellipse(R * .04, R * .02, R * .36, R * .12, 0, 0, TAU); g.fill(); g.restore();
      g.fillStyle = rad(g, -R * .35, -R * .42, 0, R * 1.5, 'rgba(255,255,255,.42)', 'rgba(255,255,255,0)', 'rgba(40,6,40,.5)'); g.fillRect(-R, -R, w, w); g.restore();
    },
    candle(g, w, h, r) {
      const c = pick(r, ['#ff6f92', '#4eabec', '#ffb92e', '#7cc862']), f = .09, T = -h / 2, p = () => rr(g, -w / 2, T + f, w, h - f, .05); p(); g.fillStyle = '#fff8ee'; g.fill(); g.save(); p(); g.clip(); g.strokeStyle = c; g.lineWidth = .11; for (let y = T; y < h; y += .24) { g.beginPath(); g.moveTo(-w, y + .2); g.lineTo(w, y - .2); g.stroke(); } g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, 'rgba(255,255,255,.5)', 'rgba(255,255,255,0)', 'rgba(70,10,60,.4)'); g.fillRect(-w, -h, w * 2, h * 2); g.restore();
      g.fillStyle = '#4a2a34'; g.fillRect(-.014, T + f - .07, .028, .09); for (const [k, q] of [['#ff7a2a', 1], ['#ffc93c', .7], ['#fffbe0', .36]]) { g.fillStyle = k; g.beginPath(); g.moveTo(0, T + f - .05 - .24 * q); g.bezierCurveTo(.13 * q, T + f - .05 - .1 * q, .1 * q, T + f - .04, 0, T + f - .035); g.bezierCurveTo(-.1 * q, T + f - .04, -.13 * q, T + f - .05 - .1 * q, 0, T + f - .05 - .24 * q); g.fill(); }
    },
    cake(g, w, h, r) {
      const [a, b, c] = pick(r, [['#fbdc98', '#dc9c48', '#e0486a'], ['#96593a', '#5a2c1e', '#ffe9d2'], ['#fab6c8', '#d56a8a', '#fffaf0'], ['#fbdc98', '#dc9c48', '#8a4a9a']]), p = () => rr(g, -w / 2, -h / 2, w, h, .06); p(); g.fillStyle = lin(g, -w / 2, -h / 2, w / 2, h / 2, mix(a, '#ffffff', .25), a, b); g.fill(); g.save(); p(); g.clip();
      for (let i = 0; i < 46; i++) { g.fillStyle = r() < .6 ? alpha(mix(b, '#401010', .35), .3) : 'rgba(255,250,230,.35)'; g.beginPath(); g.ellipse((r() - .5) * w, (r() - .5) * h, .014 + r() * .03, .012 + r() * .02, 0, 0, TAU); g.fill(); }
      const wave = (y, t, k) => { g.fillStyle = k; g.beginPath(); g.moveTo(-w / 2, y); for (let x = -w / 2; x <= w / 2 + .01; x += .1) g.lineTo(x, y + Math.sin(x * 11 + y * 9) * .018); for (let x = w / 2; x >= -w / 2 - .01; x -= .1) g.lineTo(x, y + t + Math.sin(x * 9) * .02); g.fill(); }; wave(-.05, .1, '#fffaf0'); wave(.05, .09, c); g.restore(); bevel(g, p, .024, 'rgba(255,250,230,.7)', 'rgba(80,20,20,.42)');
    },
    icing(g, w, h, r) {
      const c = pick(r, ['#ff9dba', '#fff2e2', '#a6dcf2']), n = Math.max(4, Math.round(w / .36)), q = w / n, B = h / 2, p = () => { g.beginPath(); g.moveTo(-w / 2, B - .04); g.lineTo(-w / 2, -B + .1); g.quadraticCurveTo(-w / 2, -B, -w / 2 + .1, -B); g.lineTo(w / 2 - .1, -B); g.quadraticCurveTo(w / 2, -B, w / 2, -B + .1); g.lineTo(w / 2, B - .04); for (let i = 0, x = w / 2; i < n; i++, x -= q) { const d = ds[i]; g.bezierCurveTo(x, B + d, x - q, B + d, x - q, B - .04); } g.closePath(); }, ds = Array.from({ length: n }, () => .03 + r() * .24);
      p(); g.fillStyle = lin(g, 0, -B, 0, B + .16, mix(c, '#ffffff', .55), c, mix(c, '#7a2a58', .22)); g.fill(); g.lineCap = 'round'; g.lineWidth = .045; for (let i = 0; i < w * 5; i++) { const x = (r() - .5) * (w - .2), y = -B + .07 + r() * (h - .12), a = r() * 3; g.strokeStyle = pick(r, ['#ff4f6d', '#ffc02e', '#35a3e0', '#5cb85c', '#9a5cd0']); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * .06, y + Math.sin(a) * .06); g.stroke(); } bevel(g, p, .03, 'rgba(255,255,255,.95)', 'rgba(130,40,90,.35)');
    },
    dock(g, w, h) {
      const T = -h / 2, B = h / 2, b = () => rr(g, -w / 2, B - .2, w, .2, .07); const p = () => rr(g, -w * .478, T, w * .956, h - .1, [.108, .108, .04, .04]); p(); g.fillStyle = lin(g, -w / 2, T, w / 2, B, '#ffffff', '#dbe2ec', '#8492aa'); g.fill(); bevel(g, p, .024, '#ffffff', 'rgba(30,30,70,.45)');
      b(); g.fillStyle = lin(g, 0, B - .2, 0, B, '#5b6379', '#2c3146'); g.fill(); bevel(g, b, .018, 'rgba(255,255,255,.35)', 'rgba(0,0,0,.5)'); g.fillStyle = '#f4c95a'; for (const x of [-.24, .12]) { rr(g, x, B - .15, .14, .06, .02); g.fill(); }
      g.beginPath(); g.arc(0, -.09, .22, 0, TAU); g.fillStyle = '#1c2134'; g.fill(); g.fillStyle = '#b9ff4f'; g.shadowColor = '#b9ff4f'; g.shadowBlur = 10; g.beginPath(); g.moveTo(.04, -.26); g.lineTo(-.1, -.06); g.lineTo(-.005, -.06); g.lineTo(-.04, .08); g.lineTo(.1, -.13); g.lineTo(.005, -.13); g.closePath(); g.fill(); g.shadowBlur = 0;
    },
    popcorn(g, w, h, r) {
      for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, q = w * .24, R = w * (.2 + r() * .08); g.beginPath(); g.arc(Math.cos(a) * q, Math.sin(a) * q, R, 0, TAU); g.fillStyle = rad(g, Math.cos(a) * q - R * .3, Math.sin(a) * q - R * .3, 0, R * 1.2, '#ffffff', '#fff3d2', '#efca86'); g.fill(); }
      g.beginPath(); g.arc(0, 0, w * .2, 0, TAU); g.fillStyle = '#fffaf0'; g.fill(); g.fillStyle = '#d98f2a'; g.beginPath(); g.ellipse(w * .04, h * .06, w * .08, w * .05, .5, 0, TAU); g.fill();
    }
  };
  function glass(g, p, w, h, a) {
    p(); g.fillStyle = lin(g, 0, -h / 2, 0, h / 2, `rgba(240,253,255,${a + .42})`, `rgba(150,214,236,${a + .1})`, `rgba(86,164,202,${a + .3})`); g.fill();
    g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(-w / 2 + .1, -h / 2 + .03, w * .4, 0.03); g.fillRect(w * .02, -h / 2 + .03, w * .1, 0.03); bevel(g, p, 0.02, 'rgba(255,255,255,.95)', 'rgba(30,100,140,.5)');
  }

  /* ---------------- scenery that never moves ---------------- */
  const props = {
    mags(g, w, h, r) {
      let y = h / 2; const cs = ['#e2573f', '#f3e8d2', '#2d7f97', '#f0b63c', '#fbf4e6', '#8a4f94', '#dd7a94', '#3f5c93'];
      while (y > -h / 2 + .01) {
        const t = Math.min(0.15 + r() * .13, y + h / 2), o = (r() - .5) * .1, c = pick(r, cs), first = y - t <= -h / 2 + .02;
        g.fillStyle = '#efe4cd'; g.fillRect(-w / 2 + .03 + (first ? 0 : o), y - t, w - .06, t); g.fillStyle = 'rgba(120,90,60,.35)'; for (let i = 1; i < 4; i++) g.fillRect(-w / 2 + .03 + (first ? 0 : o), y - t + t * i / 4, w - .06, 0.01);
        g.fillStyle = c; g.fillRect(-w / 2 + (first ? 0 : o), y - t, w, 0.045); g.fillRect(-w / 2 + (first ? 0 : o), y - .03, w, 0.03); rr(g, -w / 2 + (first ? 0 : o), y - t, 0.16, t, 0.03); g.fill();
        g.fillStyle = 'rgba(40,10,30,.28)'; g.fillRect(-w / 2 + o, y - .022, w, 0.022); y -= t;
      }
      g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, 'rgba(255,230,190,.22)', 'rgba(0,0,0,0)', 'rgba(40,10,40,.34)'); g.fillRect(-w / 2, -h / 2, w, h);
    },
    cookie(g, w, h) {
      const p = () => rr(g, -w / 2, -h / 2, w, h, 0.1), l = Math.min(.34, h * .3); p(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, [0, '#3a79b8'], [.25, '#2b5f9c'], [1, '#17355f']); g.fill();
      g.save(); p(); g.clip(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, [0, '#5b98d2'], [.3, '#3b78b6'], [1, '#1c4274']); g.fillRect(-w / 2, -h / 2, w, l); g.fillStyle = 'rgba(8,20,44,.5)'; g.fillRect(-w / 2, -h / 2 + l, w, 0.04);
      g.strokeStyle = '#f3d28a'; g.lineWidth = 0.03; g.strokeRect(-w / 2 - 1, -h / 2 + l + .13, w + 2, h - l - .25); g.restore();
      txt(g, 'BUTTER COOKIES', 0, -h / 2 + l + (h - l) / 2 + .01, (h - l) * .44, '#f7dfa4', { max: w * .7 }); bevel(g, p, 0.03, 'rgba(210,235,255,.6)', 'rgba(5,12,30,.6)');
    },
    towel(g, w, h, r) {
      const p = () => rr(g, -w / 2, -h / 2, w, h, [0.12, 0.12, 0.05, 0.05]); p(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, [0, '#ffffff'], [.35, '#f7f3ee'], [1, '#c4bccb']); g.fill(); g.save(); p(); g.clip();
      g.strokeStyle = 'rgba(130,120,150,.17)'; g.lineWidth = 0.018; for (let i = -12; i < 24; i++) { g.beginPath(); g.moveTo(-w / 2, -h / 2 + i * .32); g.lineTo(w / 2, -h / 2 + i * .32 + w); g.moveTo(w / 2, -h / 2 + i * .32); g.lineTo(-w / 2, -h / 2 + i * .32 + w); g.stroke(); }
      for (let y = -h / 2 + .55; y < h / 2; y += 1.05) { g.fillStyle = '#3f86bd'; for (let x = -w / 2 + .28; x < w / 2; x += .56) { for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + Math.cos(k * TAU / 5) * .07, y + Math.sin(k * TAU / 5) * .07, 0.045, 0.045, 0, 0, TAU); g.fill(); } } }
      g.strokeStyle = 'rgba(120,110,140,.5)'; g.setLineDash([.06, .05]); g.lineWidth = 0.02; g.beginPath(); g.moveTo(-w / 2, h * .16); g.lineTo(w / 2, h * .16); g.stroke(); g.restore(); bevel(g, p, 0.03, '#ffffff', 'rgba(80,66,110,.35)');
    },
    suitcase(g, w, h, r) {
      const c = pick(r, ['#a4552e', '#5d6f4c', '#8a3f3a', '#3f6275']), p = () => rr(g, -w / 2, -h / 2, w, h, 0.12); p(); g.fillStyle = lin(g, -w / 2, -h / 2, w / 2, h / 2, mix(c, '#ffffff', .2), c, mix(c, '#120816', .42)); g.fill();
      g.save(); p(); g.clip(); for (let i = 0; i < 120; i++) { g.fillStyle = r() < .5 ? 'rgba(255,230,190,.06)' : 'rgba(20,0,10,.07)'; g.beginPath(); g.arc((r() - .5) * w, (r() - .5) * h, 0.03 + r() * .06, 0, TAU); g.fill(); }
      for (const s of [-1, 1]) { const x = s * w * .3; g.fillStyle = '#e3bc84'; g.fillRect(x - .11, -h / 2, 0.22, h); g.fillStyle = 'rgba(70,30,10,.45)'; g.fillRect(x + .07, -h / 2, 0.04, h); g.strokeStyle = '#f6cf74'; g.lineWidth = 0.04; g.strokeRect(x - .14, -h / 2 + Math.min(.36, h * .3), 0.28, 0.2); }
      g.restore(); g.fillStyle = '#d9a24e'; for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.save(); g.translate(x * w / 2, y * h / 2); g.scale(-x, -y); g.beginPath(); g.moveTo(0.02, 0.1); g.quadraticCurveTo(0.02, 0.02, 0.1, 0.02); g.lineTo(0.3, 0.02); g.lineTo(0.02, 0.3); g.fill(); g.restore(); }
      if (h > 1.2) { const y = h > 2 ? h * .12 : h * .1; g.save(); g.translate(0, y); g.rotate(-.12); rr(g, -.42, -.26, .84, .52, .05); g.fillStyle = '#f7e9c8'; g.fill(); g.lineWidth = 0.03; g.strokeStyle = '#c8452f'; g.stroke(); txt(g, pick(r, ['NAPLES', 'LINTZ', 'SOFA BAY', 'DUSTIN']), 0, 0, 0.26, '#2c6f8c', { max: .7 }); g.restore(); }
      bevel(g, p, 0.035, 'rgba(255,225,185,.5)', 'rgba(20,4,16,.55)');
    },
    board(g, w, h, r) {
      const p = () => rr(g, -w / 2, -h / 2, w, h, 0.04); p(); const up = h > w; g.fillStyle = up ? lin(g, -w / 2, 0, w / 2, 0, '#c99864', '#8a5a34') : lin(g, 0, -h / 2, 0, h / 2, '#dcae78', '#a87444', '#734625'); g.fill();
      g.save(); p(); g.clip(); g.strokeStyle = 'rgba(70,34,12,.35)'; g.lineWidth = 0.014; for (let i = 0; i < 6; i++) { g.beginPath(); if (up) { const x = (r() - .5) * w; g.moveTo(x, -h / 2); g.lineTo(x + .03, h / 2); } else { const y = (r() - .5) * h; g.moveTo(-w / 2, y); g.lineTo(w / 2, y + .03); } g.stroke(); } g.restore();
      g.fillStyle = '#4b3a3a'; const m = .16; for (const s of [-1, 1]) { g.beginPath(); g.arc(up ? 0 : s * (w / 2 - m), up ? s * (h / 2 - m) : 0, 0.035, 0, TAU); g.fill(); } bevel(g, p, 0.02, 'rgba(255,230,190,.6)', 'rgba(40,14,4,.5)');
    },
    sponge(g, w, h, r) {
      const p = () => rr(g, -w / 2, -h / 2, w, h, 0.12); p(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, '#ffe27a', '#f7c843', '#d79a22'); g.fill(); g.save(); p(); g.clip(); g.fillStyle = lin(g, w * .2, 0, w / 2, 0, '#3f9d86', '#22695c'); g.fillRect(w * .22, -h / 2, w, h);
      for (let i = 0; i < w * h * 9; i++) { g.fillStyle = 'rgba(166,104,12,.38)'; g.beginPath(); g.ellipse(-w / 2 + r() * w * .7, (r() - .5) * h, 0.02 + r() * .05, 0.02 + r() * .04, 0, 0, TAU); g.fill(); } for (let i = 0; i < w * h * 12; i++) { g.fillStyle = 'rgba(220,255,240,.2)'; g.fillRect(w * .23 + r() * w * .3, (r() - .5) * h, 0.03, 0.012); }
      g.restore(); bevel(g, p, 0.035, 'rgba(255,250,210,.8)', 'rgba(60,40,10,.4)');
    }
  };

  props.basket = (g, w, h, r) => {
    const c = pick(r, ['#f0b02c', '#ea6f80', '#45abc2', '#9a7ddc']), p = () => rr(g, -w / 2, -h / 2, w, h, [.08, .08, .16, .16]); p(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, mix(c, '#ffffff', .24), c, mix(c, '#20082c', .4)); g.fill(); g.save(); p(); g.clip();
    const cols = Math.round(w / .36), rows = Math.max(1, Math.round((h - .4) / .52)), rh = (h - .42) / rows; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = -w / 2 + w * (i + .5) / cols, y = -h / 2 + .32 + rh * j; rr(g, x - .075, y + .06, .15, rh - .14, .07); g.fillStyle = lin(g, 0, y, 0, y + rh, 'rgba(46,12,60,.78)', 'rgba(46,12,60,.5)'); g.fill(); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(x + .08, y + .1, .018, rh - .22); }
    g.restore(); const q = () => rr(g, -w / 2 - .03, -h / 2, w + .06, .25, .11); q(); g.fillStyle = lin(g, 0, -h / 2, 0, -h / 2 + .25, mix(c, '#ffffff', .5), c, mix(c, '#20082c', .28)); g.fill(); bevel(g, q, .024, 'rgba(255,255,255,.75)', 'rgba(40,6,50,.42)'); bevel(g, p, .026, 'rgba(255,255,255,.4)', 'rgba(40,6,50,.5)');
  };

  /* a toy boat, sitting on the laundry room floor */
  props.hull = (g, w, h) => {
    const L = -w / 2, T = -h / 2, p = () => { g.beginPath(); g.moveTo(L - .16, T); g.lineTo(-L + .3, T); g.quadraticCurveTo(-L + .1, h / 2 - .22, -L - .6, h / 2); g.lineTo(L + .7, h / 2); g.quadraticCurveTo(L + .1, h / 2 - .3, L - .16, T); g.closePath(); }; p(); g.fillStyle = lin(g, 0, T, 0, h / 2, '#3f86cf', '#2a62ab', '#1a3c78'); g.fill(); g.save(); p(); g.clip();
    g.fillStyle = '#fff4de'; g.fillRect(-w, T + .2, w * 2, .15); g.fillStyle = lin(g, 0, h * .18, 0, h / 2, '#ee6248', '#a8302f'); g.fillRect(-w, h * .2, w * 2, h); g.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 5; i++) g.fillRect(-w, T + .42 + i * .19, w * 2, .02);
    for (let x = L + 1.5; x < -L - .8; x += 1.12) { if (Math.abs(x) < .8) continue; g.fillStyle = '#ffd36a'; g.beginPath(); g.arc(x, -.06, .19, 0, TAU); g.fill(); g.fillStyle = '#173566'; g.beginPath(); g.arc(x, -.06, .125, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(x - .04, -.1, .035, 0, TAU); g.fill(); }
    txt(g, 'S.S. LINT', 0, -.05, .36, '#fff4de', { max: 1.6 }); g.restore(); bevel(g, p, .035, 'rgba(255,255,255,.65)', 'rgba(10,10,50,.5)'); rr(g, L - .24, T, w + .6, .13, .06); g.fillStyle = lin(g, 0, T, 0, T + .13, '#f6cf92', '#b9824a'); g.fill();
  };

  /* ---------------- robots and bunnies are painted in robots.js and bunnies.js; this is what their colors and faces are kept in ---------------- */
  const SHELL = {}, FACE = {}, robot = (g, k, face, w, h) => Art.kit.bots[k](g, face, w, h);

  /* ---------------- dust bunnies ---------------- */
  const FUR = {};
  function hair(g, x, y, a, l, c, w) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .6, y + Math.sin(a) * l * .6, x + Math.cos(a + .35) * l, y + Math.sin(a + .35) * l); g.stroke(); }
  /* a pompom: the one fluffy thing left */
  function furBall(g, k, r, seed) {
    const f = FUR[k], R = rng(seed), lit = (x, y) => { const d = (-x * .6 - y * .8) / r; return d > 0 ? mix(f.mid, f.hi, Math.min(1, d * 1.15)) : mix(f.mid, f.lo, Math.min(1, -d * 1.05)); }; g.lineCap = 'round';
    for (let i = 0; i < f.n * .5; i++) { const t = R() * TAU, q = r * (.84 + R() * .12), x = Math.cos(t) * q, y = Math.sin(t) * q; hair(g, x, y, t + (R() - .5) * 1.1, f.len * (.45 + R() * .75), mix(lit(x, y), f.lo, R() * .3), .012 + R() * .012); }
    g.beginPath(); g.arc(0, 0, r * .95, 0, TAU); g.fillStyle = rad(g, -r * .34, -r * .42, 0, r * 1.5, f.hi, f.mid, f.lo); g.fill();
    for (let i = 0; i < f.n; i++) { const t = R() * TAU, q = r * .9 * Math.sqrt(R()), x = Math.cos(t) * q, y = Math.sin(t) * q; hair(g, x, y, t + .5 + (R() - .5) * 1.5, f.len * (.4 + R() * .6), alpha(mix(lit(x, y), R() < .5 ? f.hi : f.lo, R() * .4), .75), .01 + R() * .012); }
  }
  function star(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8, q = i % 2 ? r * .34 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); }
  /* ---------------- sprite store ---------------- */
  const store = new Map(); let tint = null, mono = false;
  function make(key, w, h, draw, pad = .16, px = PX) {
    let s = store.get(key); if (s) return s;
    const c = canvas((w + 2 * pad) * px, (h + 2 * pad) * px), g = c.getContext('2d'); g.scale(px, px); g.translate(w / 2 + pad, h / 2 + pad); draw(g);
    if (tint && !key.startsWith('ui')) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = tint; g.fillRect(0, 0, c.width, c.height); }
    if (mono && !/^(ui|bun|face|ear)/.test(key)) { const k = canvas(c.width, c.height), q = k.getContext('2d'); q.drawImage(c, 0, 0); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'destination-in'; g.drawImage(k, 0, 0); g.globalCompositeOperation = 'source-over'; }      // the late movie is in black and white, except for the bunnies, who are not from there
    s = { c, w: w + 2 * pad, h: h + 2 * pad }; store.set(key, s); return s;
  }
  function cracks(g, w, h, seed, n, light) {
    const r = rng(seed + 900); g.save(); g.globalCompositeOperation = 'source-atop'; g.lineCap = 'round';
    for (let i = 0; i < n; i++) { let x = (r() - .5) * w * .9, y = (r() - .5) * h * .8, a = r() * TAU; const m = Math.min(1, Math.max(w, h) * .5); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { a += (r() - .5) * 1.5; x += Math.cos(a) * m * .2; y += Math.sin(a) * m * .2; g.lineTo(x, y); } g.strokeStyle = light ? 'rgba(255,255,255,.9)' : 'rgba(48,18,20,.72)'; g.lineWidth = .026; g.stroke(); g.strokeStyle = light ? 'rgba(40,110,150,.5)' : 'rgba(255,235,205,.32)'; g.lineWidth = .011; g.translate(.016, .016); g.stroke(); g.translate(-.016, -.016); }
    g.restore();
  }
  /* cardboard does not crack: it buckles and creases */
  function crumple(g, sp, w, h, seed, d) {
    const r = rng(seed + 40), n = 64, a = d === 2 ? .026 : .014, q = r() * 9, P = PX, W = sp.c.width, H = sp.c.height;
    for (let i = 0; i < n; i++) { const t = i / n, k = 1 - a * (.6 + .7 * Math.abs(Math.sin(t * 6.3 + q))), dx = Math.sin(t * 8 + q) * a * Math.min(.52,w*.38), sy = Math.floor(t * H), sh = Math.ceil(H / n) + 1; g.drawImage(sp.c, 0, sy, W, Math.min(sh, H - sy), -sp.w / 2 * k + dx, (sy / P) - sp.h / 2, sp.w * k, Math.min(sh, H - sy) / P); }
    g.save(); g.globalCompositeOperation = 'source-atop'; for (let i = 0; i < d * 4; i++) { const x = (r() - .5) * w, y = (r() - .5) * h, t = r() * TAU, l = Math.min(w, h) * (.3 + r() * .5), x2 = x + Math.cos(t) * l, y2 = y + Math.sin(t) * l, m = Math.min(w, h) * .16; g.fillStyle = i % 2 ? 'rgba(74,34,10,.26)' : 'rgba(255,238,204,.3)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.lineTo((x + x2) / 2 - Math.sin(t) * m, (y + y2) / 2 + Math.cos(t) * m); g.fill(); g.strokeStyle = 'rgba(74,34,10,.5)'; g.lineWidth = .018; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); } g.restore();
  }
  /* metal only dents and scratches */
  function dents(g, w, h, seed, d) {
    const r = rng(seed + 70); g.save(); g.globalCompositeOperation = 'source-atop'; g.lineCap = 'round';
    for (let i = 0; i < d * 3; i++) { const x = (r() - .5) * w * .8, y = (r() - .5) * h * .8, q = Math.min(w, h) * (.1 + r() * .13); g.fillStyle = 'rgba(8,8,20,.3)'; g.beginPath(); g.ellipse(x, y, q * 1.3, q, r() * 3, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.34)'; g.beginPath(); g.ellipse(x + q * .25, y + q * .4, q * .8, q * .35, 0, 0, TAU); g.fill(); const a = r() * 3; g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = .014; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * .24, y + Math.sin(a) * .24); g.stroke(); } g.restore();
  }
  /* ceramic loses its corners first */
  function chipped(g, w, h, seed, d) { const r = rng(seed + 20); g.save(); g.globalCompositeOperation = 'source-atop'; for (let i = 0; i < d * 2; i++) { const x = (r() < .5 ? -1 : 1) * w / 2 * (.5 + r() * .5), y = (r() < .5 ? -1 : 1) * h / 2; g.fillStyle = '#f3dcc8'; g.beginPath(); g.moveTo(x - .1, y); g.lineTo(x + .1, y); g.lineTo(x + (r() - .5) * .1, y - Math.sign(y) * (.06 + r() * .06)); g.fill(); } g.restore(); }
  const EARS = {};                                                              // x, y, resting lean, side, in front or not
  FUR.pom = { hi: '#fff3cd', mid: '#ffb443', lo: '#d3592c', n: 420, len: .13 };
  FUR.none = { hi: '#d8cbe0', mid: '#bfaecb', lo: '#9d8aac', n: 420, len: .13 };
  // Some parts are thin die-cuts mounted on rigid backing. Keep the
  // outer cut edge visible, especially where another piece can balance.
  const mounts = {
    anchor: '#60778b', anvil: '#606574', nut: '#90663c', plug: '#44415b',
    birdhouse: '#c89255', trophy: '#924f4a', car: '#597a8e',
    pin: '#c4d5e7', duck: '#85c4e0', shell: '#bfd5a0', core: '#d3bc8a',
    bottle: '#c4d8f5', jug: '#f2bcce', lolly: '#bfedff'
  };
  function backing(g, w, h, c) {
    const s = Math.min(.048, w * .085, h * .085), r = s * 1.55;
    g.save();
    const outer = () => rr(g, -w / 2, -h / 2, w, h, r);
    outer(); g.fillStyle = lin(g, -w/2, -h/2, w/2, h/2, mix(c, '#ffffff', .28), c, mix(c, '#31263d', .48));
    g.globalAlpha = .79; g.fill(); g.globalAlpha = 1;
    bevel(g, outer, s, 'rgba(255,255,245,.75)', 'rgba(30,20,40,.65)');
    rr(g, -w / 2 + s, -h / 2 + s, w - 2*s, h - 2*s, r * .72);
    g.strokeStyle = 'rgba(40,22,55,.55)'; g.lineWidth = s * .38; g.stroke();
    g.restore();
  }
  const Art = window.Art = {
    EARS,
    pom(lit) { const c = canvas(120, 120), g = c.getContext('2d'); g.scale(104, 104); g.translate(.577, .577); if (!lit) g.globalAlpha = .5; furBall(g, lit ? 'pom' : 'none', .42, 9); return c; },
    TAU, FAT, rng, mix, alpha, canvas, lin, rad, rr, txt, star, FUR, SHELL,
    world(i) { store.clear(); tint = [null, null, 'rgba(38,34,92,.2)', null, 'rgba(40,30,96,.1)', null, 'rgba(50,20,96,.08)', null, null, 'rgba(44,24,84,.16)', null, 'rgba(8,24,84,.2)', null, null, null, null, null, null, 'rgba(120,44,20,.08)', 'rgba(36,16,70,.2)', null, null, null, 'rgba(44,16,40,.18)'][i]; mono = i === 14; },
    item(o) {
      // A remix can turn a ramp around. The fixture is built from spec,
      // and the same orientation needs to reach both the paint and cache key.
      if (o.style === 'ramp' && o.spec && o.spec.flip) o = { ...o, flip: true };
      const f = o.hp / o.max, d = o.fixed ? 0 : f < .4 ? 2 : f < .75 ? 1 : 0;
      const key = o.fixed ? `p${o.style}${o.w}x${o.h}s${o.seed}${o.flip ? 'f' : ''}${o.down ? 'd' : ''}` : `${o.k}${o.w}x${o.h}s${o.seed % 11}d${d}`;
      if (d && o.mat === 'card' && !store.has(key)) { const sp = Art.item({ ...o, hp: 1, max: 1 }); return make(key, o.w, o.h, g => crumple(g, sp, o.w, o.h, o.seed, d), .06); }
      return store.get(key) || make(key, o.w, o.h, g => {
        const r = rng(o.fixed ? o.seed : o.seed % 11 + 1);
        if (o.fixed) {
          if (['faucet','pause','poles','cloud','buzzer'].includes(o.style))
            backing(g, o.w, o.h, o.down ? '#587998' : '#789cb8');
          return props[o.style](g, o.w, o.h, r, o);
        }
        if (mounts[o.k]) backing(g, o.w, o.h, mounts[o.k]);
        if (o.k === 'matchv') { g.rotate(-Math.PI / 2); paint.matchbox(g, o.h, o.w, r); if (d) cracks(g, o.h, o.w, o.seed, d * 3); return; }
        if (o.k === 'sponge') return props.sponge(g, o.w, o.h, r);
        paint[o.k](g, o.w, o.h, r);
        if (d && ['metal', 'can', 'scrap', 'bowl', 'rubber', 'foam'].includes(o.mat)) { dents(g, o.w, o.h, o.seed, d); return; }
        if (d && o.mat === 'ceramic') chipped(g, o.w, o.h, o.seed, d);
        if (d) cracks(g, o.w, o.h, o.seed, d * (o.w * o.h > 1.2 ? 4 : 3), o.mat === 'glass' || o.mat === 'sugar');
      }, o.k === 'icing' ? .26 : o.k === 'hull' ? .20 : o.k === 'candle' ? .24 : .06);
    },
    bubble() { return make('bubble', 1, 1, g => { const { oval, cel, pill } = Art.cel; cel(g, oval(0, 0, .45), { base: '#ff86bf', shade: '#e44c93', sx: .1, sy: .13, ink: '#5a0e34', lw: .07 }); pill(g, -.17, -.2, .11, .065, -.6, 'rgba(255,255,255,.95)'); pill(g, -.31, -.01, .03, .05, .1, 'rgba(255,255,255,.95)'); }, .05, 90); },
    suds() { return make('suds', 1, 1, g => { g.beginPath(); g.arc(0, 0, .47, 0, TAU); g.fillStyle = rad(g, 0, 0, .2, .47, 'rgba(255,255,255,.05)', 'rgba(214,236,255,.4)'); g.fill(); g.lineWidth = .035; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke(); g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.ellipse(-.18, -.2, .1, .055, -.7, 0, TAU); g.fill(); }, .03, 90); },
    /* bits that ride along on a block: [picture, how far right, how far up] */
    deco(k, t) {
      if (k === 'sail') return [make('sail', 2.1, 1.7, g => { const p = () => { g.beginPath(); g.moveTo(-.86, -.78); g.lineTo(.86, -.78); g.quadraticCurveTo(1.12, 0, .92, .74); g.quadraticCurveTo(0, .52, -.92, .74); g.quadraticCurveTo(-.7, 0, -.86, -.78); g.closePath(); }; p(); g.fillStyle = '#fff6e4'; g.fill(); g.save(); p(); g.clip(); g.fillStyle = '#e8604a'; for (const x of [-.8, -.12, .56]) g.fillRect(x, -1, .32, 2); g.fillStyle = lin(g, -1, 0, 1, 0, 'rgba(255,255,255,.35)', 'rgba(255,255,255,0)', 'rgba(70,20,60,.28)'); g.fillRect(-1.2, -1, 2.4, 2); g.restore(); g.lineWidth = .03; g.strokeStyle = 'rgba(90,30,50,.5)'; g.stroke(); }, .06), 0, .02];
      const i = Math.floor(t * 7) % 6; return [make('flag' + i, 1.3, 1.5, g => { g.strokeStyle = '#8a5a34'; g.lineWidth = .07; g.lineCap = 'round'; g.beginPath(); g.moveTo(-.5, .74); g.lineTo(-.5, -.7); g.stroke(); const q = i / 6 * TAU, wv = x => Math.sin(x * 5 - q) * .06 * x * 1.6; g.beginPath(); g.moveTo(-.46, -.66); for (let x = 0; x <= 1; x += .1) g.lineTo(-.46 + x, -.66 + x * .24 + wv(x)); for (let x = 1; x >= 0; x -= .1) g.lineTo(-.46 + x, -.14 - x * .26 + wv(x)); g.closePath(); g.fillStyle = lin(g, -.46, 0, .54, 0, '#ff7d5c', '#d63a4a'); g.fill(); }, .06), .5, 1.02];
    },
    /* a lost sock */
    sock() { return make('uisock', 1, 1.1, g => {
      const p = () => { g.beginPath(); g.moveTo(-.2, -.5); g.lineTo(.2, -.5); g.lineTo(.19, .06); g.bezierCurveTo(.2, .14, .28, .16, .38, .22); g.bezierCurveTo(.54, .32, .46, .52, .28, .52); g.bezierCurveTo(.06, .54, -.16, .44, -.22, .24); g.bezierCurveTo(-.25, .1, -.2, -.2, -.2, -.5); g.closePath(); };
      p(); g.fillStyle = '#f4543f'; g.fill(); g.save(); p(); g.clip(); g.fillStyle = '#fff4dc'; for (const y of [-.24, -.04, .16]) { g.save(); g.translate(0, y); g.rotate(-.08 - y * .5); g.fillRect(-.6, 0, 1.2, .09); g.restore(); } g.fillStyle = '#ffc23d'; g.fillRect(-.4, -.52, .8, .17); g.beginPath(); g.ellipse(.46, .42, .2, .26, -.3, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-.2, .34, .15, .17, .4, 0, TAU); g.fill(); g.strokeStyle = 'rgba(140,60,0,.3)'; g.lineWidth = .014; for (let x = -.2; x < .24; x += .055) { g.beginPath(); g.moveTo(x, -.52); g.lineTo(x, -.36); g.stroke(); } g.fillStyle = lin(g, -.2, 0, .24, 0, 'rgba(255,255,255,.35)', 'rgba(255,255,255,0)', 'rgba(80,0,40,.3)'); g.fillRect(-.6, -.6, 1.2, 1.2); g.restore();
      p(); g.lineWidth = .035; g.strokeStyle = '#6e1f3a'; g.lineJoin = 'round'; g.stroke(); }, .06, PXB); },
    popcorn(i) { return make('popcorn' + i, .8, .8, g => paint.popcorn(g, .8, .8, rng(i + 3)), .05); },
    puff(c) { return make('puff' + c, 1, 1, g => { g.fillStyle = rad(g, 0, 0, 0, .5, alpha(c, .85), alpha(c, .42), alpha(c, 0)); g.fillRect(-.5, -.5, 1, 1); }, 0, 64); },
    shadow() { return make('shadow', 2, .5, g => { g.scale(1, .25); g.fillStyle = rad(g, 0, 0, 0, 1, [0, 'rgba(30,8,34,.62)'], [.55, 'rgba(30,8,34,.34)'], [1, 'rgba(30,8,34,0)']); g.fillRect(-1, -1, 2, 2); }, 0, 64); },
    /* a dinner fork standing in a spool of thread: what the hair tie hooks onto */
    launcher() {
      return make('launcher', 2.2, 4, g => {
        const F = 2; g.save(); g.translate(0, F);
        const met = lin(g, -.55, 0, .55, 0, [0, '#ffffff'], [.3, '#cfd6de'], [.62, '#8d98a6'], [1, '#5c6675']);
        g.fillStyle = met; g.beginPath(); g.moveTo(-.1, -1); g.lineTo(-.075, -1.72); g.bezierCurveTo(-.1, -2.02, -.52, -1.98, -.52, -2.5); g.lineTo(-.5, -3.36); g.quadraticCurveTo(-.45, -3.52, -.4, -3.36); g.lineTo(-.37, -2.62); g.quadraticCurveTo(-.3, -2.48, -.23, -2.62); g.lineTo(-.21, -3.36); g.quadraticCurveTo(-.155, -3.52, -.1, -3.36); g.lineTo(-.08, -2.62); g.quadraticCurveTo(0, -2.48, .08, -2.62); g.lineTo(.1, -3.36); g.quadraticCurveTo(.155, -3.52, .21, -3.36); g.lineTo(.23, -2.62); g.quadraticCurveTo(.3, -2.48, .37, -2.62); g.lineTo(.4, -3.36); g.quadraticCurveTo(.45, -3.52, .5, -3.36); g.lineTo(.52, -2.5); g.bezierCurveTo(.52, -1.98, .1, -2.02, .075, -1.72); g.lineTo(.1, -1); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(44,38,66,.45)'; g.lineWidth = .025; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = .03; g.beginPath(); g.moveTo(-.035, -1.1); g.lineTo(-.03, -1.75); g.moveTo(-.46, -2.55); g.lineTo(-.455, -3.3); g.stroke();
        g.translate(0, -.56); paint.spool(g, 1.35, 1.12, () => .05); g.restore();
      }, .1, 150);
    }
  };

  /* ---------------- the four rooms ---------------- */
  /* Each room is one picture, 44 units wide, drawn so that y=0 is the line things stand on. */
  const VIEW = Art.VIEW = { x0: -10, x1: 34, y0: -3, y1: 17 };
  function grain(c, amt, seed) {
    const g = c.getContext('2d'), n = canvas(256, 256), q = n.getContext('2d'), d = q.createImageData(256, 256), r = rng(seed);
    for (let i = 0; i < d.data.length; i += 4) { const v = r() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = amt * 255; } q.putImageData(d, 0, 0);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'overlay'; g.fillStyle = g.createPattern(n, 'repeat'); g.fillRect(0, 0, c.width, c.height); g.restore();
  }
  function floorBoards(g, hz, near, far, line, r) {
    g.fillStyle = lin(g, 0, -hz, 0, 3, far, near); g.fillRect(VIEW.x0, -hz, 44, hz + 3);
    const cx = 13; g.strokeStyle = line;
    for (let i = -34; i <= 34; i++) { const a = cx + i * .95, b = cx + i * 3.1; g.lineWidth = .035; g.beginPath(); g.moveTo(a, -hz); g.lineTo(b, 3); g.stroke(); if (r() < .75) { const t = r(), y = -hz + (hz + 3) * t * t, x = a + (b - a) * (y + hz) / (hz + 3), x2 = cx + (i + 1) * .95 + ((i + 1) * 2.15) * (y + hz) / (hz + 3); g.lineWidth = .02 + .03 * t; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y); g.stroke(); }
      if (r() < .4) { g.fillStyle = r() < .5 ? 'rgba(255,220,160,.06)' : 'rgba(40,10,20,.08)'; g.beginPath(); g.moveTo(a, -hz); g.lineTo(b, 3); g.lineTo(b + 3.1, 3); g.lineTo(a + .95, -hz); g.fill(); } }
  }
  const leg = (g, x, y0, y1, w, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x - w * .5, -y1); g.lineTo(x + w * .5, -y1); g.quadraticCurveTo(x + w * .62, -(y0 + (y1 - y0) * .6), x + w * .26, -y0); g.lineTo(x - w * .26, -y0); g.quadraticCurveTo(x - w * .62, -(y0 + (y1 - y0) * .6), x - w * .5, -y1); g.fill(); };

  const rooms = [
    /* Under the Couch: looking out at a sunny living room */
    (g, px) => {
      const r = rng(11), hz = 1.7;
      const soft = canvas(44 * 14, 20 * 14), s = soft.getContext('2d'); s.scale(14, 14); s.translate(10, 17);
      s.fillStyle = lin(s, 0, -13, 0, -hz, '#e9875f', '#f7b27a', '#ffd9a0'); s.fillRect(-10, -17, 44, 20);
      s.fillStyle = 'rgba(255,244,214,.18)'; for (let x = -10; x < 34; x += 2.2) s.fillRect(x, -17, 1.1, 17);
      s.fillStyle = '#fff1cd'; s.fillRect(14.6, -12.5, 7.4, 8.6); s.fillStyle = '#ffe0a6'; s.fillRect(15, -12.2, 3.1, 8); s.fillRect(18.5, -12.2, 3.1, 8); s.fillStyle = '#e9875f'; s.fillRect(14.2, -4.1, 8.2, .5);
      s.fillStyle = '#d96f55'; s.beginPath(); s.moveTo(12.2, -17.2); s.quadraticCurveTo(14.7, -8, 13.2, -2.2); s.lineTo(15, -2.2); s.quadraticCurveTo(15.8, -8, 15.1, -17.2); s.fill(); s.beginPath(); s.moveTo(24.2, -17.2); s.quadraticCurveTo(21.8, -8, 23.2, -2.2); s.lineTo(21.4, -2.2); s.quadraticCurveTo(20.8, -8, 21.5, -17.2); s.fill();
      s.fillStyle = '#fbe9cf'; s.fillRect(-10, -hz - .75, 44, .78); s.fillStyle = 'rgba(160,80,60,.25)'; s.fillRect(-10, -hz - .1, 44, .12);
      s.fillStyle = '#a9506a'; s.beginPath(); s.roundRect(2.2, -7.4, 6.6, 4.9, 1); s.fill(); s.fillStyle = '#c0627a'; s.beginPath(); s.roundRect(1.5, -5.3, 1.7, 3.1, .7); s.fill(); s.beginPath(); s.roundRect(7.9, -5.3, 1.7, 3.1, .7); s.fill(); s.fillStyle = '#7a3a34'; s.fillRect(2.4, -2.5, .35, 1.1); s.fillRect(8.3, -2.5, .35, 1.1);
      s.fillStyle = '#8b4a3c'; s.fillRect(25.4, -4.9, 6.4, .5); s.fillRect(25.9, -4.6, .4, 3.2); s.fillRect(30.8, -4.6, .4, 3.2); s.fillStyle = '#e06a48'; s.beginPath(); s.roundRect(27.3, -6.4, 1.6, 1.5, .3); s.fill(); s.fillStyle = '#6f8a55'; for (let i = 0; i < 9; i++) { s.save(); s.translate(28.1, -6.3); s.rotate(-1.2 + i * .3); s.beginPath(); s.ellipse(0, -1.4, .28, 1.4, 0, 0, TAU); s.fill(); s.restore(); }
      floorBoards(g, hz, '#6b3526', '#e39a5c', 'rgba(92,36,24,.42)', r);
      g.imageSmoothingQuality = 'high'; g.save(); g.beginPath(); g.rect(-10, -17, 44, 17 - hz); g.clip(); g.drawImage(soft, -10, -17, 44, 20); g.restore();
      g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,236,180,.85)'; g.beginPath(); g.moveTo(14.6, -hz); g.lineTo(22, -hz); g.lineTo(18.5, 3); g.lineTo(4, 3); g.fill(); g.restore();
      g.fillStyle = 'rgba(190,60,70,.8)'; g.beginPath(); g.ellipse(24.5, -hz + .48, 8.5, .42, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(248,214,160,.65)'; g.beginPath(); g.ellipse(24.5, -hz + .47, 7, .3, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(190,60,70,.75)'; g.beginPath(); g.ellipse(24.5, -hz + .46, 5.6, .2, 0, 0, TAU); g.fill();
      for (const x of [-1.6, 26.6]) { leg(g, x, .55, 17.4, 1.35, lin(g, x - .8, 0, x + .8, 0, '#8d4a35', '#5f2c2c', '#371726')); g.fillStyle = 'rgba(40,10,30,.32)'; g.beginPath(); g.ellipse(x + .5, -.5, 1.4, .18, 0, 0, TAU); g.fill(); }
      g.save(); g.globalCompositeOperation = 'screen'; for (const [a, b, c, d, o] of [[15, 18.4, 3, 8.5, .2], [18.6, 21.8, 10, 15.5, .17], [16.6, 17.4, 7, 8.6, .14]]) { g.fillStyle = lin(g, 0, -12, 0, 1, `rgba(255,226,160,${o})`, 'rgba(255,214,140,0)'); g.beginPath(); g.moveTo(a, -13); g.lineTo(b, -13); g.lineTo(d, 1); g.lineTo(c, 1); g.fill(); } g.restore();
      g.fillStyle = lin(g, 0, 0, 0, 3, 'rgba(54,18,40,0)', 'rgba(54,18,40,.72)'); g.fillRect(-10, 0, 44, 3);
    },
    /* The Kitchen Floor */
    (g, px) => {
      const r = rng(23), hz = 1.35; g.fillStyle = '#1d5a63'; g.fillRect(-10, -17, 44, 17);
      const cx = 13, near = 3; for (let j = 0; j < 9; j++) { const y0 = -hz + (hz + near) * Math.pow(j / 9, 1.7), y1 = -hz + (hz + near) * Math.pow((j + 1) / 9, 1.7), k = y => .62 + (y + hz) / (hz + near) * 1.45; for (let i = -40; i < 40; i++) { const w = 1.9; g.fillStyle = (i + j) & 1 ? '#fdf2dc' : '#e8603f'; g.beginPath(); g.moveTo(cx + i * w * k(y0), y0); g.lineTo(cx + (i + 1) * w * k(y0), y0); g.lineTo(cx + (i + 1) * w * k(y1), y1); g.lineTo(cx + i * w * k(y1), y1); g.fill(); } }
      g.fillStyle = lin(g, 0, -hz, 0, 3, 'rgba(40,20,50,.3)', 'rgba(255,250,235,.12)', 'rgba(60,20,50,.4)'); g.fillRect(-10, -hz, 44, hz + 3);
      const sh = lin(g, 0, -hz - 1.1, 0, -hz, '#0e2f38', '#17424b'); g.fillStyle = sh; g.fillRect(-10, -hz - 1.1, 44, 1.12);
      const door = (x, w, knob) => { const T = -13.5, B = -hz - 1.1, h = B - T; g.fillStyle = lin(g, x, 0, x + w, 0, '#79c8bd', '#5fb3aa', '#4a9b95'); g.fillRect(x, T, w, h); g.fillStyle = 'rgba(12,60,66,.55)'; g.fillRect(x, T, .07, h); g.fillRect(x, B - .06, w, .06); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + .07, T, .06, h);
        const m = .62; g.fillStyle = '#4f9f98'; g.fillRect(x + m, T, w - 2 * m, h - m); g.fillStyle = 'rgba(8,60,66,.34)'; g.fillRect(x + m, T, .13, h - m); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x + m, B - m - .1, w - 2 * m, .1); g.fillRect(x + w - m - .1, T, .1, h - m); g.fillStyle = lin(g, x + m + .13, T, x + w - m, B, '#74c2b8', '#58aba3'); g.fillRect(x + m + .13, T, w - 2 * m - .23, h - m - .1);
        const kx = knob < 0 ? x + .34 : x + w - .34; g.fillStyle = 'rgba(10,40,46,.4)'; g.beginPath(); g.arc(kx + .07, -8.1 + .09, .26, 0, TAU); g.fill(); g.fillStyle = rad(g, kx - .08, -8.2, 0, .34, '#fff3c4', '#e8b14a', '#9a6218'); g.beginPath(); g.arc(kx, -8.1, .25, 0, TAU); g.fill(); };
      for (const [x, w, k] of [[-9.6, 4.6, 1], [-5, 4.6, -1], [-.4, 4.4, 1], [14.6, 4.4, 1], [19, 4.4, -1]]) door(x, w, k);
      const O = 4, W = 10.6, B = -hz - .35; g.fillStyle = lin(g, O, 0, O + W, 0, '#fffaf0', '#f3e8d8', '#cfc0b4'); g.fillRect(O, -14, W, 14 + B); g.fillStyle = 'rgba(80,50,60,.35)'; g.fillRect(O, B - 1.72, W, .1); g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(O, B - 1.62, W, .06);
      g.beginPath(); g.roundRect(O + 1.1, B - 7.2, W - 2.2, 3.9, .4); g.fillStyle = '#c8b8ab'; g.fill(); g.beginPath(); g.roundRect(O + 1.3, B - 7, W - 2.6, 3.5, .3); g.fillStyle = lin(g, O, B - 7, O + W, B - 3, '#5a3040', '#33182a', '#22101f'); g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(255,150,70,.32)'; g.beginPath(); g.ellipse(O + W / 2, B - 3.5, 3.6, 1.5, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(O + 2, B - 3); g.lineTo(O + 4.6, B - 8); g.lineTo(O + 6, B - 8); g.lineTo(O + 3.4, B - 3); g.fill(); g.strokeStyle = 'rgba(255,190,140,.35)'; g.lineWidth = .06; for (const y of [5.7, 4.7]) { g.beginPath(); g.moveTo(O + 1, B - y); g.lineTo(O + W, B - y); g.stroke(); } g.restore();
      g.strokeStyle = '#8b98a3'; g.lineWidth = .28; g.lineCap = 'round'; g.beginPath(); g.moveTo(O + 1.4, B - 8.1); g.lineTo(O + W - 1.4, B - 8.1); g.stroke(); g.strokeStyle = '#f2f6f8'; g.lineWidth = .1; g.beginPath(); g.moveTo(O + 1.4, B - 8.17); g.lineTo(O + W - 1.4, B - 8.17); g.stroke();
      g.save(); g.translate(O + 7.2, B - 8.3); g.fillStyle = 'rgba(40,10,30,.2)'; g.fillRect(.14, .1, 1.9, 4.9); g.fillStyle = '#fff6e6'; g.beginPath(); g.moveTo(0, 0); g.lineTo(1.9, 0); g.quadraticCurveTo(1.95, 2.5, 1.86, 4.8); g.lineTo(.04, 4.8); g.quadraticCurveTo(-.05, 2.5, 0, 0); g.fill(); g.save(); g.clip(); g.fillStyle = '#e8603f'; for (const y of [3.4, 3.8, 4.2]) g.fillRect(-1, y, 4, .2); for (const x of [.3, 1.4]) g.fillRect(x, -1, .16, 7); g.fillStyle = 'rgba(120,60,80,.14)'; g.fillRect(.9, 0, .3, 6); g.restore(); g.restore();
      const F = 24.4; g.fillStyle = lin(g, F, 0, F + 11, 0, '#ffd772', '#f4b740', '#c98722'); g.beginPath(); g.roundRect(F, -16, 11, 16 - hz - .3, .5); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(F + .3, -16, .16, 14); g.fillStyle = '#5d4a48'; g.fillRect(F + .5, -hz - .75, 10, .5);
      g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lin(g, -6, -14, 16, 2, 'rgba(255,250,214,.4)', 'rgba(255,240,190,.1)', 'rgba(255,240,190,0)'); g.beginPath(); g.moveTo(-10, -17); g.lineTo(6, -17); g.lineTo(19, 3); g.lineTo(-2, 3); g.lineTo(-10, -8); g.fill(); g.restore();
      g.fillStyle = lin(g, 0, .3, 0, 3, 'rgba(48,18,54,0)', 'rgba(48,18,54,.55)'); g.fillRect(-10, 0, 44, 3);
    },
    /* The Attic, at night */
    (g, px) => {
      const r = rng(37), hz = 1.5; g.fillStyle = lin(g, 0, -15, 0, -hz, '#1d1a48', '#312a68', '#4a3a7c'); g.fillRect(-10, -17, 44, 17);
      for (let x = -10, i = 0; x < 34; x += 1.75, i++) { g.fillStyle = i & 1 ? 'rgba(12,8,44,.2)' : 'rgba(120,110,200,.07)'; g.fillRect(x, -17, 1.75, 17); g.fillStyle = 'rgba(8,4,32,.55)'; g.fillRect(x, -17, .06, 17); for (let k = 0; k < 2; k++) { g.fillStyle = 'rgba(10,6,36,.4)'; g.beginPath(); g.ellipse(x + .4 + r(), -2 - r() * 11, .1, .17, 0, 0, TAU); g.fill(); } }
      const wx = 18.6, wy = -8.1, R = 2.75; g.save(); g.beginPath(); g.arc(wx, wy, R + .42, 0, TAU); g.fillStyle = lin(g, wx - 3, wy - 3, wx + 3, wy + 3, '#8b6b9c', '#4a3468'); g.fill(); g.beginPath(); g.arc(wx, wy, R, 0, TAU); g.fillStyle = lin(g, 0, wy - R, 0, wy + R, '#2a4c9a', '#6fa0dc', '#c7ddf0'); g.fill(); g.clip();
      g.fillStyle = '#fff'; for (let i = 0; i < 26; i++) { g.globalAlpha = .4 + r() * .6; g.beginPath(); g.arc(wx + (r() - .5) * 5, wy + (r() - .8) * 4, .02 + r() * .035, 0, TAU); g.fill(); } g.globalAlpha = 1; g.fillStyle = rad(g, wx - .5, wy - .3, 0, 2.6, 'rgba(255,250,220,.9)', 'rgba(255,245,210,.15)', 'rgba(255,245,210,0)'); g.fillRect(wx - 4, wy - 4, 8, 8); g.fillStyle = '#fffbe6'; g.beginPath(); g.arc(wx - .5, wy - .3, 1.12, 0, TAU); g.fill(); g.fillStyle = 'rgba(214,205,170,.55)'; for (const [x, y, q] of [[-.8, -.6, .22], [-.2, .1, .28], [-.9, .1, .14], [-.1, -.8, .12]]) { g.beginPath(); g.arc(wx + x, wy + y, q, 0, TAU); g.fill(); }
      g.fillStyle = '#28305e'; g.beginPath(); g.moveTo(wx - 4, wy + R); g.lineTo(wx - 4, wy + 1.9); g.lineTo(wx - 1.8, wy + 1.4); g.lineTo(wx - .6, wy + 2.1); g.lineTo(wx + .8, wy + 1.5); g.lineTo(wx + 1.1, wy + 1.1); g.lineTo(wx + 1.4, wy + 1.5); g.lineTo(wx + 4, wy + 2.2); g.lineTo(wx + 4, wy + R); g.fill(); g.restore();
      g.strokeStyle = '#6a4c84'; g.lineWidth = .24; g.beginPath(); g.moveTo(wx - R, wy); g.lineTo(wx + R, wy); g.moveTo(wx, wy - R); g.lineTo(wx, wy + R); g.stroke();
      const beam = (x0, y0, x1, y1, w) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); g.save(); g.translate(x0, y0); g.rotate(a); g.fillStyle = lin(g, 0, -w / 2, 0, w / 2, '#6d5288', '#46325f', '#251a40'); g.fillRect(0, -w / 2, L, w); g.strokeStyle = 'rgba(16,8,38,.4)'; g.lineWidth = .04; for (let i = 0; i < 5; i++) { const y = (r() - .5) * w; g.beginPath(); g.moveTo(0, y); g.lineTo(L, y + .1); g.stroke(); } g.restore(); };
      beam(-10, -7.2, 7.6, -17, 1); beam(34, -7.2, 21, -17, 1); beam(-10, -12.8, 34, -12.8, .85); beam(1.2, -12.6, 4, -hz, .5);
      const box = (x, w, h, c, t) => { const y = -hz + .1; g.fillStyle = lin(g, x, 0, x + w, 0, mix(c, '#fff2d0', .12), c, mix(c, '#100a30', .4)); g.fillRect(x, y - h, w, h); g.fillStyle = 'rgba(14,8,44,.35)'; g.fillRect(x, y - h + .3, w, .06); g.fillStyle = 'rgba(255,230,190,.3)'; g.fillRect(x + w * .42, y - h, w * .16, h * .36); if (t) txt(g, t, x + w / 2, y - h * .38, .62, 'rgba(24,14,50,.55)', { max: w * .7 }); };
      box(5.4, 4.6, 3.1, '#8a6480', 'XMAS'); box(6.1, 3.2, 5.3, '#7a5878', 'KEEP?'); box(5.4, 4.6, 3.1, '#8a6480', 'XMAS'); box(24.4, 4.4, 4.1, '#7d5a7c', 'MISC'); box(28.4, 5, 2.6, '#8d6782', 'CABLES');
      g.fillStyle = '#2a1f52'; g.save(); g.translate(12.7, -hz + .08); g.beginPath(); g.moveTo(-.9, 0); g.lineTo(.9, 0); g.lineTo(.12, -1); g.lineTo(.12, -2.1); g.quadraticCurveTo(1.15, -2.4, .95, -3.4); g.quadraticCurveTo(.6, -4.2, .95, -5.1); g.quadraticCurveTo(1, -5.9, .3, -6); g.lineTo(.22, -6.5); g.lineTo(-.22, -6.5); g.lineTo(-.3, -6); g.quadraticCurveTo(-1, -5.9, -.95, -5.1); g.quadraticCurveTo(-.6, -4.2, -.95, -3.4); g.quadraticCurveTo(-1.15, -2.4, -.12, -2.1); g.lineTo(-.12, -1); g.fill(); g.restore();
      floorBoards(g, hz, '#2c2050', '#6a5394', 'rgba(14,8,40,.6)', r);
      const bx = 1.6, by = -8.7; g.strokeStyle = '#17112f'; g.lineWidth = .08; g.beginPath(); g.moveTo(bx, -17); g.lineTo(bx, by - .7); g.stroke(); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = rad(g, bx, by, 0, 9.5, [0, 'rgba(255,196,96,.85)'], [.12, 'rgba(255,170,80,.42)'], [.5, 'rgba(240,120,80,.14)'], [1, 'rgba(240,120,80,0)']); g.fillRect(bx - 10, by - 10, 20, 21); g.restore(); g.fillStyle = '#2d2348'; g.fillRect(bx - .2, by - .75, .4, .45); g.fillStyle = rad(g, bx, by, 0, .5, '#ffffff', '#fff0b8', '#ffc65c'); g.beginPath(); g.arc(bx, by, .42, 0, TAU); g.fill();
      g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lin(g, wx, wy, 8, 3, 'rgba(170,205,255,.34)', 'rgba(150,185,255,.05)'); g.beginPath(); g.moveTo(wx - 1.7, wy - 2.1); g.lineTo(wx + 1.8, wy + 2.1); g.lineTo(15.5, 3); g.lineTo(5.5, 3); g.fill(); g.fillStyle = 'rgba(170,200,255,.2)'; g.beginPath(); g.ellipse(10.4, .55, 5.2, .7, 0, 0, TAU); g.fill(); g.restore();
      g.strokeStyle = 'rgba(210,210,255,.3)'; g.lineWidth = .03; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(22.4 + i * .4, -12.4); g.quadraticCurveTo(23.4 + i * .2, -11.6 + i * .2, 26.2, -12.4 + i * .55); g.stroke(); }
      g.fillStyle = lin(g, 0, 0, 0, 3, 'rgba(14,8,40,0)', 'rgba(14,8,40,.7)'); g.fillRect(-10, 0, 44, 3);
    },
    /* The Laundry Room, first thing in the morning */
    (g, px) => {
      const r = rng(53), hz = 1.4; g.fillStyle = lin(g, 0, -15, 0, -hz, '#4a63b8', '#6f8bd8', '#a3b6ec'); g.fillRect(-10, -17, 44, 17);
      g.fillStyle = 'rgba(255,255,255,.1)'; for (let x = -10; x < 34; x += 1.3) g.fillRect(x, -17, .5, 17); for (let i = 0; i < 90; i++) { const x = -9.4 + (i % 34) * 1.3, y = -3 - Math.floor(i / 34) * 4.2 - (i % 2) * 2.1; g.fillStyle = 'rgba(255,214,226,.3)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + Math.cos(k * TAU / 4) * .11, y + Math.sin(k * TAU / 4) * .11, .085, .085, 0, 0, TAU); g.fill(); } }
      g.fillStyle = '#d9e2fb'; g.fillRect(-10, -hz - .8, 44, .82); g.fillStyle = 'rgba(40,50,130,.3)'; g.fillRect(-10, -hz - .85, 44, .06); g.fillRect(-10, -hz - .08, 44, .08);
      /* window on the left, with the morning in it */
      g.save(); const wx = -5.6, wy = -10.6, ww = 5.4, wh = 6.2; g.fillStyle = '#e6ecff'; rr(g, wx - .3, wy - .3, ww + .6, wh + .6, .12); g.fill(); g.fillStyle = lin(g, 0, wy, 0, wy + wh, '#ffd9b0', '#ffeccb', '#fff7e2'); g.fillRect(wx, wy, ww, wh); g.fillStyle = '#ffcf9a'; g.beginPath(); g.arc(wx + 3.9, wy + 3.9, .95, 0, TAU); g.fill(); g.save(); g.beginPath(); g.rect(wx, wy, ww, wh); g.clip(); g.fillStyle = '#9ec7a4'; for (const [x, a, b] of [[1.1, 2.4, 1.3], [4.6, 2, .9]]) { g.beginPath(); g.ellipse(wx + x, wy + wh, a, b, 0, 0, TAU); g.fill(); } g.restore(); g.fillStyle = '#e6ecff'; g.fillRect(wx + ww / 2 - .1, wy, .2, wh); g.fillRect(wx, wy + wh * .45, ww, .18); g.fillStyle = '#c3cef4'; g.fillRect(wx - .5, wy + wh + .25, ww + 1, .26); g.restore();
      /* washer and dryer */
      const mach = (x, w, name, c1, c2) => { const T = -13.2, B = -hz + .12, h = B - T; g.fillStyle = 'rgba(30,30,96,.3)'; g.beginPath(); g.ellipse(x + w / 2 + .3, B, w * .56, .24, 0, 0, TAU); g.fill(); g.fillStyle = '#4a5590'; g.fillRect(x + .5, B - .3, .7, .3); g.fillRect(x + w - 1.2, B - .3, .7, .3);
        rr(g, x, T, w, h - .2, .45); g.fillStyle = lin(g, x, 0, x + w, 0, c1, c2, mix(c2, '#2a2f70', .32)); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; rr(g, x + .16, T + .3, .14, h - .9, .07); g.fill(); g.fillStyle = 'rgba(40,46,120,.28)'; g.fillRect(x, T + 2.7, w, .07); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(x, T + 2.77, w, .05); g.fillStyle = 'rgba(40,46,120,.22)'; g.fillRect(x + .4, B - 1.25, w - .8, .06);
        for (const [dx, q] of [[1.2, .42], [2.5, .42]]) { g.fillStyle = '#5f6cb4'; g.beginPath(); g.arc(x + dx, T + 1.4, q, 0, TAU); g.fill(); g.fillStyle = '#eef2ff'; g.beginPath(); g.arc(x + dx - .04, T + 1.34, q * .76, 0, TAU); g.fill(); g.fillStyle = '#5f6cb4'; g.fillRect(x + dx - .06, T + 1.0, .07, .3); } rr(g, x + w - 3.3, T + .9, 2.5, .95, .16); g.fillStyle = '#2b2f5e'; g.fill(); txt(g, name, x + w - 2.05, T + 1.38, .5, '#9ff0ff', { max: 2.1 });
        const cx = x + w / 2, cy = -5.9, R = 2.45; g.fillStyle = 'rgba(40,46,120,.3)'; g.beginPath(); g.arc(cx + .1, cy + .16, R + .42, 0, TAU); g.fill(); g.beginPath(); g.arc(cx, cy, R + .4, 0, TAU); g.fillStyle = lin(g, cx - R, cy - R, cx + R, cy + R, '#ffffff', '#c3cdf0', '#7682bd'); g.fill(); g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fillStyle = rad(g, cx, cy, .4, R, '#3c3a78', '#262456', '#1b1a42'); g.fill(); g.fillStyle = '#7682bd'; rr(g, cx + R + .02, cy - .5, .36, 1, .14); g.fill(); g.fillStyle = '#eef2ff'; rr(g, cx + R + .02, cy - .5, .3, .9, .12); g.fill(); return [cx, cy, R]; };
      const a = mach(2.6, 7.9, 'WASH', '#dfe6fb', '#c2cdee'), b = mach(11.6, 7.9, 'DRY 40', '#dfe6fb', '#c2cdee'); Art.SPIN = { x: b[0], y: -b[1], r: b[2] };
      g.save(); g.beginPath(); g.arc(a[0], a[1], a[2], 0, TAU); g.clip(); g.fillStyle = lin(g, 0, a[1], 0, a[1] + a[2], '#7fc4ee', '#3f7fc8'); g.beginPath(); g.moveTo(a[0] - 3, a[1] + .5); for (let x = -3; x <= 3; x += .2) g.lineTo(a[0] + x, a[1] + .5 + Math.sin(x * 2.4) * .12); g.lineTo(a[0] + 3, a[1] + 3); g.lineTo(a[0] - 3, a[1] + 3); g.fill(); for (const [x, y, c, q] of [[-1.1, 1.3, '#ee7f9a', .8], [.4, 1.5, '#ffd06a', .75], [1.4, 1, '#f4f0ff', .7], [-.2, .8, '#8a6fd8', .5]]) { g.fillStyle = alpha(c, .72); g.beginPath(); g.ellipse(a[0] + x, a[1] + y, q, q * .55, x, 0, TAU); g.fill(); } for (let i = 0; i < 26; i++) { g.strokeStyle = 'rgba(255,255,255,.75)'; g.fillStyle = 'rgba(255,255,255,.5)'; g.lineWidth = .03; g.beginPath(); g.arc(a[0] + (r() - .5) * 4.6, a[1] + .4 + (r() - .5) * .5, .08 + r() * .2, 0, TAU); g.fill(); g.stroke(); } g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.ellipse(a[0] - .9, a[1] - 1.1, .5, 1.1, .7, 0, TAU); g.fill(); g.restore();
      /* shelf on the right */
      g.fillStyle = 'rgba(30,36,110,.25)'; g.fillRect(21.2, -7.25, 11.5, .3); g.fillStyle = lin(g, 0, -7.6, 0, -7.2, '#e3c9a4', '#b58c62'); g.fillRect(21, -7.6, 11.6, .38); const pk = (x, w, h, c, t) => { g.fillStyle = lin(g, x, 0, x + w, 0, mix(c, '#ffffff', .2), c, mix(c, '#2a2560', .35)); rr(g, x, -7.6 - h, w, h, .12); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(x + w / 2, -7.6 - h * .58, w * .3, 0, TAU); g.fill(); if (t) txt(g, t, x + w / 2, -7.6 - h * .56, w * .2, mix(c, '#2a2560', .3), { max: w * .5 }); };
      pk(21.6, 2.3, 3.2, '#e58a5c', 'POOF'); pk(24.1, 1.5, 2.3, '#73b99a'); pk(29.7, 2.2, 2.9, '#c4688f', 'SUDS'); for (const [i, c] of ['#efc2cf', '#f5e6c2', '#bcd3f5', '#d5c4ee'].entries()) { g.fillStyle = c; rr(g, 26.2 + (i % 2) * .1, -8.1 - i * .5, 3, .48, .2); g.fill(); g.fillStyle = 'rgba(60,50,120,.22)'; g.fillRect(26.3, -7.68 - i * .5, 2.9, .07); }
      /* a hamper of clothes at the back */
      g.fillStyle = '#e8b64a'; rr(g, 23.4, -hz - 3.1, 6.4, 3.2, .3); g.fill(); g.fillStyle = 'rgba(94,52,60,.42)'; for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) { rr(g, 23.75 + i * .5, -hz - 2.4 + j * .78, .24, .5, .1); g.fill(); } g.fillStyle = '#f6cf74'; rr(g, 23.2, -hz - 3.3, 6.8, .46, .2); g.fill(); for (const [x, y, q, c] of [[24.6, 3.6, .9, '#e07f95'], [26.2, 3.9, 1, '#f3ead8'], [27.9, 3.7, .95, '#6fa7d8'], [29, 3.45, .7, '#8f79cc']]) { g.save(); g.beginPath(); g.rect(20, -20, 14, 20 - hz - 3.28); g.clip(); g.fillStyle = c; g.beginPath(); g.ellipse(x, -hz - y + .3, q, q * .72, .2, 0, TAU); g.fill(); g.fillStyle = 'rgba(50,40,110,.16)'; g.beginPath(); g.ellipse(x + .3, -hz - y + .45, q * .6, q * .3, .5, 0, TAU); g.fill(); g.restore(); }
      /* clothesline across the top */
      g.strokeStyle = '#f0ebdc'; g.lineWidth = .06; g.beginPath(); g.moveTo(-10, -12.1); g.quadraticCurveTo(12, -9.7, 34, -12.3); g.stroke();
      const hang = (x, y, f) => { g.save(); g.translate(x, y); g.fillStyle = 'rgba(40,40,120,.18)'; g.translate(.14, .16); f(true); g.translate(-.14, -.16); f(false); g.fillStyle = '#d9a566'; for (const q of [-.42, .42]) g.fillRect(q - .07, -.28, .14, .5); g.restore(); };
      const line = x => -12.1 + (2 * .5 * (x + 10) / 44 * (1 - (x + 10) / 44)) * 4.6 * 1.02;
      const tee = c => sh => { if (!sh) g.fillStyle = c; g.beginPath(); g.moveTo(-.95, 0); g.lineTo(.95, 0); g.lineTo(1.6, .8); g.lineTo(1.1, 1.2); g.lineTo(.85, .9); g.lineTo(.85, 2.7); g.lineTo(-.85, 2.7); g.lineTo(-.85, .9); g.lineTo(-1.1, 1.2); g.lineTo(-1.6, .8); g.fill(); }, sk = (c, d) => sh => { if (!sh) g.fillStyle = c; g.beginPath(); g.moveTo(-.3, 0); g.lineTo(.3, 0); g.lineTo(.3, 1.1); g.quadraticCurveTo(.95, 1.3, .8, 1.7); g.quadraticCurveTo(.2, 1.95, -.3, 1.45); g.fill(); if (!sh) { g.fillStyle = d; g.fillRect(-.3, .25, .6, .16); g.fillRect(-.3, .6, .6, .16); } };
      for (const [x, f] of [[1.2, tee('#d8748e')], [4.4, sk('#f3e2c0', '#e07a5a')], [10.9, sk('#7dc0a8', '#fff3d8')], [20.6, tee('#f0c766')], [24, sk('#8f79cc', '#ffd7e2')], [31, tee('#5e93cf')]]) hang(x, line(x), f);
      /* floor: small tiles, one bright one now and then */
      const cx = 13, near = 3; for (let j = 0; j < 8; j++) { const y0 = -hz + (hz + near) * Math.pow(j / 8, 1.65), y1 = -hz + (hz + near) * Math.pow((j + 1) / 8, 1.65), k = y => .62 + (y + hz) / (hz + near) * 1.45; for (let i = -34; i < 34; i++) { const w = 1.5, z = r(); g.fillStyle = z < .035 ? '#ffc861' : z < .07 ? '#f08fa6' : (i + j) & 1 ? '#e9eefe' : '#b9c7f1'; g.beginPath(); g.moveTo(cx + i * w * k(y0), y0); g.lineTo(cx + (i + 1) * w * k(y0), y0); g.lineTo(cx + (i + 1) * w * k(y1), y1); g.lineTo(cx + i * w * k(y1), y1); g.fill(); } }
      g.fillStyle = lin(g, 0, -hz, 0, 3, 'rgba(48,46,130,.4)', 'rgba(255,255,255,.06)', 'rgba(48,30,110,.42)'); g.fillRect(-10, -hz, 44, hz + 3);
      for (const [x, y, q] of [[-1.2, .9, .5], [-.4, 1.15, .36], [-1.9, 1.2, .3], [25.6, 1.0, .42], [26.3, 1.2, .3], [8.2, 1.3, .26]]) { g.fillStyle = 'rgba(255,255,255,.35)'; g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = .035; g.beginPath(); g.ellipse(x, y, q, q * .7, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x - q * .4, y - q * .3, q * .18, q * .1, -.5, 0, TAU); g.fill(); }
      g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = lin(g, -4, -10, 14, 2, 'rgba(255,232,190,.3)', 'rgba(255,226,180,.14)', 'rgba(255,226,180,0)'); g.beginPath(); g.moveTo(-5.6, -10.6); g.lineTo(-.2, -10.6); g.lineTo(16, 3); g.lineTo(3, 3); g.lineTo(-5.6, -4.4); g.fill(); g.restore();
      g.fillStyle = lin(g, 0, .2, 0, 3, 'rgba(44,24,96,0)', 'rgba(44,24,96,.62)'); g.fillRect(-10, 0, 44, 3);
    }
  ];
  Art.room = function (i) {
    const px = 46, c = canvas(44 * px, 20 * px), g = c.getContext('2d'); g.scale(px, px); g.translate(-VIEW.x0, VIEW.y1);
    rooms[i](g, px); grain(c, .16, 5 + i); return c;
  };
  /* The strip of couch that hangs across the top of the first room. Origin is the top edge of the screen. */
  Art.valance = function () {
    return make('uivalance', 44, 2.4, g => {
      const r = rng(3); g.translate(-22, -1.2); const edge = x => 1.05 + Math.sin(x * .5) * .16 + Math.sin(x * 1.3 + 1) * .05;
      g.beginPath(); g.moveTo(0, -.2); g.lineTo(44, -.2); for (let x = 44; x >= 0; x -= .25) g.lineTo(x, edge(x)); g.closePath(); g.fillStyle = lin(g, 0, 0, 0, 1.3, '#2b1230', '#4a2246', '#6c3454'); g.fill();
      g.lineCap = 'round'; for (let x = 0; x < 44; x += .11) { g.strokeStyle = pick(r, ['#8c4860', '#a85a68', '#6e3250', '#c27a72']); g.lineWidth = .05; const y = edge(x); g.beginPath(); g.moveTo(x, y - .05); g.quadraticCurveTo(x + (r() - .5) * .12, y + .2, x + (r() - .5) * .16, y + .36 + r() * .12); g.stroke(); }
      g.strokeStyle = '#d99a7c'; g.lineWidth = .05; g.setLineDash([.16, .12]); g.beginPath(); for (let x = 0; x <= 44; x += .25) g.lineTo(x, edge(x) - .16); g.stroke();
    }, 0, 60);
  };

  /* The cat of the house. Seen as a pair of eyes for most of the game. */
  Art.catEyes = function (open) {
    return make('uicateyes' + open, 1.7, .7, g => { for (const s of [-1, 1]) { g.save(); g.translate(s * .45, 0); g.scale(s, 1); g.beginPath(); g.moveTo(-.3, .08); g.quadraticCurveTo(-.02, -.34 * open, .32, -.12); g.quadraticCurveTo(.12, .3 * open, -.3, .08); g.fillStyle = rad(g, 0, 0, 0, .36, '#f6ff9a', '#c8e04a', '#6f9a28'); g.shadowColor = '#d8f060'; g.shadowBlur = 12; g.fill(); g.shadowBlur = 0; if (open > .4) { g.fillStyle = '#1c0f22'; g.beginPath(); g.ellipse(.02, -.02, .05, .17 * open, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(-.05, -.09, .03, 0, TAU); g.fill(); } g.restore(); } }, .1, 110);
  };
  Art.cat = function (asleep) {
    return make('uicat' + !!asleep, 5.4, 3.6, g => {
      const r = rng(21), F = { hi: '#ffd9a6', mid: '#e8955a', lo: '#8f4526' }, tuft = (cx, cy, rx, ry, n, sd) => { const q = rng(sd); g.lineCap = 'round'; for (let i = 0; i < n; i++) { const t = q() * TAU, z = Math.sqrt(q()), x = cx + Math.cos(t) * rx * z, y = cy + Math.sin(t) * ry * z, d = (-(x - cx) / rx * .5 - (y - cy) / ry * .8), c = d > 0 ? mix(F.mid, F.hi, Math.min(1, d)) : mix(F.mid, F.lo, Math.min(1, -d)); hair(g, x, y, t * .2 + (x > cx ? .3 : 2.6) + (q() - .5) * .8, .1 + q() * .14, alpha(mix(c, F.lo, q() * .3), .85), .018 + q() * .016); } };
      const blob = (cx, cy, rx, ry, n, sd) => { g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.fillStyle = rad(g, cx - rx * .35, cy - ry * .5, 0, Math.max(rx, ry) * 1.3, F.hi, F.mid, F.lo); g.fill(); tuft(cx, cy, rx * .98, ry * .98, n, sd); };
      g.lineCap = 'round'; g.strokeStyle = F.lo; g.lineWidth = .62; g.beginPath(); g.moveTo(1.9, 1.3); g.quadraticCurveTo(2.7, 1.5, 2.35, .7); g.stroke(); g.strokeStyle = F.mid; g.lineWidth = .5; g.beginPath(); g.moveTo(1.9, 1.3); g.quadraticCurveTo(2.7, 1.5, 2.35, .7); g.stroke();
      blob(.55, .62, 1.95, 1.12, 900, 5); g.strokeStyle = 'rgba(132,58,28,.5)'; g.lineWidth = .15; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(.1 + i * .36, -.42 + Math.abs(i - 2) * .07); g.quadraticCurveTo(.26 + i * .38, .05, .1 + i * .4, .5); g.stroke(); } blob(-.5, 1.42, .85, .3, 160, 6);
      for (const s of [-1, 1]) { g.fillStyle = lin(g, 0, -1.6, 0, -.6, F.mid, F.lo); g.beginPath(); g.moveTo(-1.42 + s * .3, -.72); g.lineTo(-1.42 + s * .82, -1.5); g.lineTo(-1.42 + s * .95, -.35); g.fill(); g.fillStyle = '#ffb3b0'; g.beginPath(); g.moveTo(-1.42 + s * .48, -.76); g.lineTo(-1.42 + s * .76, -1.22); g.lineTo(-1.42 + s * .82, -.5); g.fill(); }
      blob(-1.42, .02, 1.12, .95, 620, 7); g.strokeStyle = 'rgba(132,58,28,.6)'; g.lineWidth = .1; for (const x of [-.24, 0, .24]) { g.beginPath(); g.moveTo(-1.42 + x, -.86); g.lineTo(-1.42 + x * .8, -.5); g.stroke(); }
      g.fillStyle = 'rgba(255,248,236,.86)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(-1.42 + s * .2, .42, .3, .23, 0, 0, TAU); g.fill(); } g.fillStyle = '#e2607a'; g.beginPath(); g.moveTo(-1.52, .2); g.lineTo(-1.32, .2); g.lineTo(-1.42, .32); g.fill(); g.strokeStyle = '#5a2418'; g.lineWidth = .04; g.beginPath(); g.moveTo(-1.42, .32); g.lineTo(-1.42, .42); g.quadraticCurveTo(-1.56, .54, -1.7, .44); g.moveTo(-1.42, .42); g.quadraticCurveTo(-1.28, .54, -1.14, .44); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = .02; for (const s of [-1, 1]) for (const k of [-.08, .04, .16]) { g.beginPath(); g.moveTo(-1.42 + s * .4, .4 + k * .5); g.lineTo(-1.42 + s * 1.15, .34 + k * 1.6); g.stroke(); }
      if (asleep) { g.strokeStyle = '#5a2418'; g.lineWidth = .06; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(-1.42 + s * .42 - .2, 0); g.quadraticCurveTo(-1.42 + s * .42, .16, -1.42 + s * .42 + .2, 0); g.stroke(); } } else for (const s of [-1, 1]) { g.save(); g.translate(-1.42 + s * .42, -.02); g.scale(s, 1); g.beginPath(); g.moveTo(-.24, .06); g.quadraticCurveTo(-.02, -.26, .26, -.08); g.quadraticCurveTo(.1, .22, -.24, .06); g.fillStyle = '#d6ea58'; g.fill(); g.fillStyle = '#1c0f22'; g.beginPath(); g.ellipse(.02, -.02, .045, .13, 0, 0, TAU); g.fill(); g.restore(); }
    }, .3, 90);
  };
  /* The box it all starts with. lid 0 is shut, 1 is open. */
  Art.crate = function (lid) {
    return make('uicrate' + lid, 6.4, 6, g => {
      const w = 5.6, h = 4.2, B = 3, T = B - h; if (lid) { g.fillStyle = '#5c3418'; g.fillRect(-w / 2 + .1, T - .1, w - .2, .6); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * w / 2, T); g.lineTo(s * (w / 2 + .36), T - 1.5); g.lineTo(s * (w / 2 - 1.2), T - 1.66); g.lineTo(s * (w / 2 - 1.6), T); g.closePath(); g.fillStyle = s < 0 ? '#e9c08a' : '#b98450'; g.fill(); } }
      const p = () => rr(g, -w / 2, T, w, h, .08); p(); g.fillStyle = lin(g, -w / 2, T, w / 2, B, '#e6bb84', '#d0a068', '#a77543'); g.fill(); if (!lid) { g.fillStyle = 'rgba(255,240,205,.7)'; g.fillRect(-.36, T, .72, 1.1); g.fillStyle = 'rgba(110,66,30,.35)'; g.fillRect(-w / 2, T + .05, w, .04); }
      txt(g, 'ROBO-VAC', 0, T + 1.62, 1.02, '#b8402c', { max: 4.7 }); txt(g, 'SO QUIET! SO MANY!', 0, T + 2.4, .44, '#6a3c1c', { max: 4.4 }); g.save(); g.translate(0, T + 3.2); const s = SHELL.sweeper; g.scale(1.1, 1.1); robot(g, 'sweeper', 'idle', 1.26, .56); g.restore(); bevel(g, p, .05, 'rgba(255,244,214,.7)', 'rgba(80,40,14,.42)');
    }, .1, 80);
  };
  Art.jar = function () {
    return make('uijar', 1.1, 1.5, g => {
      const w = 1.1, h = 1.5, p = () => rr(g, -w / 2, -h / 2 + .24, w, h - .24, .2); p(); g.fillStyle = 'rgba(226,246,255,.5)'; g.fill(); g.save(); g.clip(); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, '#fff0a8', '#ffc52e', '#c97a00'); g.beginPath(); g.moveTo(-w, -.22); g.quadraticCurveTo(-.2, -.4, .1, -.24); g.quadraticCurveTo(.3, -.14, w, -.3); g.lineTo(w, h); g.lineTo(-w, h); g.fill(); const r = rng(8); for (let i = 0; i < 70; i++) star(g, (r() - .5) * w, -.2 + r() * .95, .02 + r() * .05, pick(r, ['#fff6c4', '#ffffff', '#ffe58a', '#ff9ec8'])); g.restore();
      p(); g.lineWidth = .04; g.strokeStyle = 'rgba(255,255,255,.95)'; g.stroke(); rr(g, -w / 2 + .04, -h / 2, w - .08, .28, .07); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, '#ffd3e2', '#ee6f98', '#a8376a'); g.fill(); rr(g, -.42, .1, .84, .36, .06); g.fillStyle = '#fff8e8'; g.fill(); txt(g, 'GLITTER', 0, .28, .26, '#b63368', { max: .7 }); g.fillStyle = 'rgba(255,255,255,.75)'; rr(g, -w / 2 + .1, -.36, .07, .7, .035); g.fill();
    }, .08, 120);
  };
  /* A toy train that has places to be. */
  Art.train = function (part) {
    return make('train' + part, 1.7, 1.3, g => {
      const c = ['#d8452f', '#2f86b8', '#eaa92a'][part], wh = x => { g.fillStyle = '#3a2430'; g.beginPath(); g.arc(x, .46, .19, 0, TAU); g.fill(); g.fillStyle = '#f2cf8a'; g.beginPath(); g.arc(x, .46, .11, 0, TAU); g.fill(); g.fillStyle = '#3a2430'; g.beginPath(); g.arc(x, .46, .03, 0, TAU); g.fill(); };
      if (!part) { rr(g, -.75, -.02, 1.2, .42, .08); g.fillStyle = lin(g, 0, -.02, 0, .4, mix(c, '#ffffff', .3), c, mix(c, '#20081c', .3)); g.fill(); rr(g, .1, -.58, .62, 1, .08); g.fill(); g.fillStyle = '#fff2d0'; rr(g, .22, -.44, .38, .34, .05); g.fill(); g.fillStyle = '#2f86b8'; rr(g, .02, -.66, .78, .13, .05); g.fill(); g.fillStyle = '#eaa92a'; g.fillRect(-.58, -.4, .2, .4); rr(g, -.64, -.5, .32, .14, .04); g.fill(); g.beginPath(); g.arc(-.76, .16, .09, 0, TAU); g.fillStyle = '#ffe28a'; g.fill(); }
      else { rr(g, -.7, -.12, 1.4, .5, .07); g.fillStyle = lin(g, 0, -.12, 0, .38, mix(c, '#ffffff', .3), c, mix(c, '#20081c', .3)); g.fill(); if (part === 1) { for (const [x, k] of [[-.4, '#ffd24a'], [0, '#ef5f77'], [.4, '#8fd07a']]) { g.fillStyle = k; rr(g, x - .17, -.42, .34, .32, .04); g.fill(); } } else { g.fillStyle = '#7a4a2a'; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(0, -.18 - i * .11, .58 - i * .1, .07, 0, 0, TAU); g.fill(); } } }
      wh(-.45); wh(.42);
    }, .08, 100);
  };

  /* The name, in fur: type the letters, find their edges, comb hair outward. */
  Art.logo = function (text, size) {
    const pad = size * .42, m = canvas(10, 10).getContext('2d'); m.font = `400 ${size}px ${FAT}`; const w = m.measureText(text).width, W = Math.ceil(w + pad * 2), H = Math.ceil(size * 1.05 + pad * 1.6);
    const a = canvas(W, H), q = a.getContext('2d', { willReadFrequently: true }); q.font = m.font; q.textBaseline = 'middle'; q.lineJoin = 'round'; q.fillStyle = '#fff'; q.fillText(text, pad, H / 2 + size * .06);
    const D = q.getImageData(0, 0, W, H).data, on = (x, y) => x > 0 && y > 0 && x < W && y < H && D[((y | 0) * W + (x | 0)) * 4 + 3] > 120;
    const c = canvas(W, H), g = c.getContext('2d'), r = rng(77), f = FUR.fluff; g.lineCap = 'round';
    g.save(); g.translate(0, size * .055); g.shadowColor = 'rgba(48,14,44,.6)'; g.shadowBlur = size * .08; g.shadowOffsetY = size * .035; g.drawImage(tinted(a, '#5a4668'), 0, 0); g.restore();
    const pts = []; for (let i = 0; i < 90000 && pts.length < 9000; i++) { const x = r() * W, y = r() * H; if (on(x, y)) pts.push([x, y]); }
    const comb = (x, y, l, c0, lw) => { let gx = 0, gy = 0; for (let k = 0; k < 8; k++) { const t = k * TAU / 8; if (!on(x + Math.cos(t) * size * .06, y + Math.sin(t) * size * .06)) { gx += Math.cos(t); gy += Math.sin(t); } } const edge = gx || gy, ang = edge ? Math.atan2(gy, gx) + (r() - .5) * .9 : -1.1 + (r() - .5) * 2; hair(g, x, y, ang, l * (edge ? 1 : .8), c0, lw); };
    for (const [x, y] of pts) comb(x, y, size * (.05 + r() * .055), mix(f.lo, f.mid, r() * .7), size * .011);
    for (const [x, y] of pts) if (r() < .85) { const up = !on(x, y - size * .07) ? 1 : !on(x, y - size * .14) ? .75 : !on(x, y + size * .08) ? 0 : .45; comb(x - size * .008, y - size * .012, size * (.03 + r() * .045), alpha(mix(f.mid, '#fffafd', Math.min(1, up + (r() - .3) * .45)), .92), size * .009); }
    return c;
  };
  Art.kit = { paint, props, rooms, FUR, EARS, SHELL, FACE, PX, PXB, make, robot, glass, bevel, hair, furBall, cracks, grain, floorBoards, leg, pick, hex, bots: {}, puts: {} };
  function tinted(src, color) { const c = canvas(src.width, src.height), g = c.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height); return c; }
})();
