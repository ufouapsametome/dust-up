/* Dust-Up: how characters are inked. Flat color, one hard shadow on the side away from the light, a crisp highlight, and a thick dark line round it, drawn last.
   celShape, celBrow, celSpecPill and celVisor come from the style rework package; the rest is built on them. Light comes from the top left. */
(function () {
  'use strict';
  const Art = window.Art, TAU = Math.PI * 2;

  /* ---------------- outlines: each of these gives a Path2D ---------------- */
  /* a smooth line through a list of points; a point with a third value is a sharp corner */
  function curve(P, open, k = 1 / 6) {
    const p = new Path2D(), n = P.length, at = i => open ? P[Math.max(0, Math.min(n - 1, i))] : P[(i + n) % n]; p.moveTo(P[0][0], P[0][1]);
    for (let i = 0; i < (open ? n - 1 : n); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), u = b[2] ? [(c[0] - b[0]) / 3, (c[1] - b[1]) / 3] : [(c[0] - a[0]) * k, (c[1] - a[1]) * k], v = c[2] ? [(c[0] - b[0]) / 3, (c[1] - b[1]) / 3] : [(d[0] - b[0]) * k, (d[1] - b[1]) * k]; p.bezierCurveTo(b[0] + u[0], b[1] + u[1], c[0] - v[0], c[1] - v[1], c[0], c[1]); }
    if (!open) p.closePath(); return p;
  }
  const poly = P => { const p = new Path2D(); P.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); return p; };
  const oval = (x, y, a, b = a, t = 0) => { const p = new Path2D(); p.ellipse(x, y, a, b, t, 0, TAU); return p; };
  /* a box with round corners: r is one radius, or four, going round from the top left */
  const box = (x, y, w, h, r = 0) => { const p = new Path2D(), [a, b, c, d] = Array.isArray(r) ? r : [r, r, r, r]; p.moveTo(x + a, y); p.lineTo(x + w - b, y); p.quadraticCurveTo(x + w, y, x + w, y + b); p.lineTo(x + w, y + h - c); p.quadraticCurveTo(x + w, y + h, x + w - c, y + h); p.lineTo(x + d, y + h); p.quadraticCurveTo(x, y + h, x, y + h - d); p.lineTo(x, y + a); p.quadraticCurveTo(x, y, x + a, y); p.closePath(); return p; };
  const svg = s => new Path2D(s);
  /* a lumpy edge along straight lines, like lint or frost: q is how big a lump is, amp how far it sticks out */
  function lumpy(P, q, amp, R, open) {
    const p = new Path2D(), n = P.length; p.moveTo(P[0][0], P[0][1]);
    for (let i = 0; i < (open ? n - 1 : n); i++) { const a = P[i], b = P[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / q)), nx = (b[1] - a[1]) / L, ny = -(b[0] - a[0]) / L; let t0 = 0; for (let j = 1; j <= m; j++) { const t = j === m ? 1 : (j + (R() - .5) * .5) / m, h = amp * (.55 + R() * .9), u = (t0 + t) / 2; p.quadraticCurveTo(a[0] + (b[0] - a[0]) * u + nx * h, a[1] + (b[1] - a[1]) * u + ny * h, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); t0 = t; } }
    if (!open) p.closePath(); return p;
  }
  const moved = (p, x, y) => { const q = new Path2D(); q.addPath(p, new DOMMatrix([1, 0, 0, 1, x, y])); return q; };

  /* ---------------- ink and color ---------------- */
  const fill = (g, p, c) => { g.fillStyle = c; g.fill(p); };
  const ink = (g, p, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(p); };
  const inside = (g, p, f) => { g.save(); g.clip(p); f(g); g.restore(); };
  /* o: base, shade, ink, lw, sx and sy (how far the shadow reaches in), lit (another outline for the lit part), rim (a light edge toward the light) and how wide, more (whatever goes inside) */
  function cel(g, p, o) {
    fill(g, p, o.base);
    inside(g, p, () => {
      if (o.shade) { g.fillStyle = o.shade; g.fillRect(-9, -9, 18, 18); if (o.lit) fill(g, o.lit, o.base); else { g.save(); g.translate(-(o.sx === undefined ? .16 : o.sx), -(o.sy === undefined ? .2 : o.sy)); fill(g, p, o.base); g.restore(); } }
      if (o.rim) { const q = new Path2D(), w = o.rw || .05; q.rect(-9, -9, 18, 18); q.addPath(p, new DOMMatrix([1, 0, 0, 1, w * .75, w])); g.save(); g.clip(q, 'evenodd'); fill(g, p, o.rim); g.restore(); }
      if (o.more) o.more(g);
    });
    if (o.ink) ink(g, p, o.ink, o.lw || .08);
  }
  const pill = (g, x, y, a, b, t = 0, c = 'rgba(255,255,255,.72)') => fill(g, oval(x, y, a, b, t), c);
  /* a thick line with an ink edge: hoses, cords, handles */
  function tube(g, p, w, c, line, lw, o = {}) { ink(g, p, line, w + lw * 2); g.lineCap = o.cap || 'round'; g.strokeStyle = c; g.lineWidth = w; g.stroke(p); if (o.dark) { g.save(); g.translate(w * .16, w * .2); g.strokeStyle = o.dark; g.lineWidth = w * .5; g.globalAlpha = .85; g.stroke(p); g.restore(); g.strokeStyle = c; g.save(); g.translate(-w * .1, -w * .12); g.lineWidth = w * .62; g.stroke(p); g.restore(); } if (o.hi) { g.save(); g.translate(-w * .2, -w * .22); g.strokeStyle = o.hi; g.lineWidth = w * .16; g.stroke(p); g.restore(); } if (o.ribs) { g.lineCap = 'butt'; g.strokeStyle = line; g.lineWidth = w; g.setLineDash([o.rib || lw * .7, o.ribs]); g.stroke(p); g.setLineDash([]); } }

  /* ---------------- the helpers from the package ---------------- */
  function celShape(g, tracePath, o) {
    const lw = o.lw !== undefined ? o.lw : 0.08, sx = o.sx !== undefined ? o.sx : 0.22, sy = o.sy !== undefined ? o.sy : 0.28;
    tracePath(); g.fillStyle = o.base; g.fill(); g.save(); tracePath(); g.clip();
    if (o.shade) { g.fillStyle = o.shade; g.fillRect(-4, -4, 8, 8); g.save(); g.translate(-sx, -sy); tracePath(); g.fillStyle = o.base; g.fill(); g.restore(); }
    if (o.extra) o.extra(); if (o.spec) o.spec(); g.restore();
    g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = lw; g.strokeStyle = o.ink; tracePath(); g.stroke(); g.restore();
  }
  function celBrow(g, x, y, len, thick, angle, side, color) { g.save(); g.translate(x, y); g.rotate(angle * side); g.fillStyle = color; g.beginPath(); g.moveTo(-len * .5, -thick * .35); g.lineTo(len * .5, -thick * .55); g.lineTo(len * .5, thick * .45); g.lineTo(-len * .5, thick * .55); g.closePath(); g.fill(); g.restore(); }
  const celSpecPill = pill;
  /* a dark glossy window with one streak of light across it */
  function celVisor(g, p, w, h, x, y, line = '#12131c', lw = .05, glass = '#171924') {
    fill(g, p, glass); inside(g, p, () => { g.fillStyle = 'rgba(255,255,255,.16)'; for (const [a, b] of [[.1, .16], [.31, .05]]) { g.beginPath(); g.moveTo(x + w * a, y - h * .1); g.lineTo(x + w * (a + b), y - h * .1); g.lineTo(x + w * (a + b) - h * .5, y + h * 1.1); g.lineTo(x + w * a - h * .5, y + h * 1.1); g.fill(); } }); ink(g, p, line, lw);
  }

  /* an ink line round something that is already painted, whatever it is painted with: its shape is stamped in ink all the way round, and the picture goes back on top */
  function traced(g, draw, c, w) {
    const C = g.canvas, m = g.getTransform(), a = Art.canvas(C.width, C.height), q = a.getContext('2d'), b = Art.canvas(C.width, C.height), t = b.getContext('2d'), R = w * Math.hypot(m.a, m.b), n = 24; q.setTransform(m); draw(q);
    t.drawImage(a, 0, 0); t.globalCompositeOperation = 'source-in'; t.fillStyle = c; t.fillRect(0, 0, b.width, b.height); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < n; i++) g.drawImage(b, Math.cos(i / n * TAU) * R, Math.sin(i / n * TAU) * R); g.drawImage(a, 0, 0); g.restore();
  }

  Art.cel = { traced, curve, poly, oval, box, svg, lumpy, moved, fill, ink, inside, cel, pill, tube, celShape, celBrow, celSpecPill, celVisor };
})();
