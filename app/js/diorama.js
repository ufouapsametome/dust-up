/* Dust-Up: the cut-paper look. Real cloth, felt, denim, foil and cardboard under the drawings,
   safety pins and tape on top, and soft shadows between the layers. */
(function () {
  'use strict';
  const Art = window.Art;
  if (!Art || !Art.kit) return;
  const K = Art.kit;
  const { rooms, hair, pick } = K;
  const { TAU, lin, rad, rr, txt, mix, alpha, rng, canvas, star } = Art;

  /* ---------------- Seamless texture loader + instant procedural fallback ---------------- */
  const TEX = {};
  const FILES = {
    flannel: 'img/flannel.jpg',
    felt: 'img/felt.png',
    denim: 'img/denim.jpg',
    foil: 'img/foil.jpg',
    cardboard: 'img/cardboard.jpg'
  };

  function makeFallbackFlannel() {
    const c = canvas(128, 128), g = c.getContext('2d');
    g.fillStyle = '#9c262a'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = 'rgba(28,38,68,0.78)';
    g.fillRect(0, 0, 34, 128); g.fillRect(76, 0, 12, 128);
    g.fillStyle = 'rgba(28,38,68,0.72)';
    g.fillRect(0, 0, 128, 34); g.fillRect(0, 76, 128, 12);
    g.fillStyle = 'rgba(232,214,180,0.6)';
    g.fillRect(15, 0, 3, 128); g.fillRect(0, 15, 128, 3);
    g.fillRect(81, 0, 2, 128); g.fillRect(0, 81, 128, 2);
    g.fillRect(108, 0, 2, 128); g.fillRect(0, 108, 128, 2);
    return c;
  }

  function makeFallbackFelt() {
    const c = canvas(128, 128), g = c.getContext('2d'), r = rng(77);
    for (let i = 0; i < 420; i++) {
      const x = r() * 128, y = r() * 128, a = r() * TAU, l = 3 + r() * 8;
      g.strokeStyle = r() < 0.5 ? 'rgba(255,250,240,0.18)' : 'rgba(30,18,44,0.14)';
      g.lineWidth = 1;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
    }
    return c;
  }

  function makeFallbackDenim() {
    const c = canvas(128, 128), g = c.getContext('2d');
    g.fillStyle = '#2b4266'; g.fillRect(0, 0, 128, 128);
    g.strokeStyle = 'rgba(130,160,200,0.22)'; g.lineWidth = 1;
    for (let i = -128; i < 256; i += 4) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.stroke();
    }
    return c;
  }

  function makeFallbackFoil() {
    const c = canvas(128, 128), g = c.getContext('2d'), r = rng(99);
    g.fillStyle = '#cfd6de'; g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 36; i++) {
      const x = r() * 128, y = r() * 128, q = 14 + r() * 28;
      g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.45)' : 'rgba(90,104,122,0.32)';
      g.beginPath();
      g.moveTo(x, y); g.lineTo(x + q, y + (r() - .5) * q); g.lineTo(x + (r() - .5) * q, y + q);
      g.closePath(); g.fill();
    }
    return c;
  }

  TEX.flannel = makeFallbackFlannel();
  TEX.felt = makeFallbackFelt();
  TEX.denim = makeFallbackDenim();
  TEX.foil = makeFallbackFoil();

  const readyPromises = [];
  Object.keys(FILES).forEach(key => {
    const im = new Image();
    const p = new Promise(resolve => {
      im.onload = () => { TEX[key] = im; resolve(true); };
      im.onerror = () => resolve(false);
    });
    im.src = FILES[key];
    readyPromises.push(p);
  });

  function pattern(g, key, scale) {
    const src = TEX[key];
    if (!src) return null;
    const p = g.createPattern(src, 'repeat');
    if (p && p.setTransform && typeof DOMMatrix !== 'undefined' && scale) {
      const m = new DOMMatrix();
      m.scaleSelf(scale, scale);
      p.setTransform(m);
    }
    return p;
  }

  /* ---------------- Diorama craft helpers ---------------- */
  function shadowLayer(g, dx, dy, blur, col, fn) {
    g.save();
    g.shadowColor = col || 'rgba(20, 8, 30, 0.48)';
    g.shadowOffsetX = dx;
    g.shadowOffsetY = dy;
    g.shadowBlur = blur;
    fn();
    g.restore();
  }

  function stitchLine(g, pts, color, lw, dash) {
    g.save();
    g.strokeStyle = color || 'rgba(255, 246, 224, 0.72)';
    g.lineWidth = lw || 0.085;
    g.lineCap = 'round';
    g.setLineDash(dash || [0.22, 0.2]);
    g.beginPath();
    pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
    g.stroke();
    g.setLineDash([]);
    g.restore();
  }

  function tapeStrip(g, x, y, w, h, rot) {
    g.save();
    g.translate(x, y);
    g.rotate(rot || 0);
    // Subtle adhesive shadow
    g.fillStyle = 'rgba(24, 14, 34, 0.22)';
    g.fillRect(-w / 2 + 0.05, -h / 2 + 0.06, w, h);
    // Serrated translucent frosted scotch tape
    const tooth = h * 0.14;
    g.beginPath();
    g.moveTo(-w / 2, -h / 2);
    g.lineTo(w / 2, -h / 2);
    for (let i = 0; i <= 5; i++) {
      const yy = -h / 2 + (h * i) / 5;
      g.lineTo(w / 2 + (i % 2 ? tooth : -tooth * 0.2), yy);
    }
    g.lineTo(-w / 2, h / 2);
    for (let i = 5; i >= 0; i--) {
      const yy = -h / 2 + (h * i) / 5;
      g.lineTo(-w / 2 + (i % 2 ? -tooth : tooth * 0.2), yy);
    }
    g.closePath();
    g.fillStyle = 'rgba(245, 242, 230, 0.44)';
    g.fill();
    // Crisp tape edge gloss
    g.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    g.lineWidth = 0.03;
    g.stroke();
    // Diagonal sheen streak
    g.fillStyle = 'rgba(255, 255, 255, 0.26)';
    g.beginPath();
    g.moveTo(-w * 0.28, -h / 2);
    g.lineTo(-w * 0.06, -h / 2);
    g.lineTo(w * 0.14, h / 2);
    g.lineTo(-w * 0.08, h / 2);
    g.closePath();
    g.fill();
    g.restore();
  }

  function safetyPin(g, x, y, s, rot) {
    g.save();
    g.translate(x, y);
    g.rotate(rot || 0);
    g.scale(s || 1, s || 1);
    shadowLayer(g, 0.05, 0.08, 6, 'rgba(15,8,25,0.45)', () => {
      g.strokeStyle = '#3b1a3d';
      g.lineWidth = 0.17;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-0.55, -0.06);
      g.lineTo(0.45, -0.06);
      g.arc(0.45, 0.08, 0.14, -Math.PI / 2, Math.PI / 2);
      g.lineTo(-0.52, 0.22);
      g.arc(-0.52, 0.08, 0.14, Math.PI / 2, -Math.PI / 2);
      g.stroke();

      g.strokeStyle = '#dce4ee';
      g.lineWidth = 0.085;
      g.stroke();
      // Clasp head
      g.fillStyle = '#a8b6c8';
      g.strokeStyle = '#3b1a3d';
      g.lineWidth = 0.045;
      rr(g, -0.7, -0.14, 0.34, 0.36, 0.09);
      g.fill(); g.stroke();
    });
    g.restore();
  }

  function foilStar(g, x, y, r, rot) {
    g.save();
    g.translate(x, y);
    g.rotate(rot || 0);
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const q = i % 2 ? r * 0.44 : r;
      pts.push([Math.cos(a) * q, Math.sin(a) * q]);
    }
    const drawPath = () => {
      g.beginPath();
      pts.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py));
      g.closePath();
    };
    shadowLayer(g, 0.07, 0.11, 7, 'rgba(18, 6, 30, 0.52)', () => {
      drawPath();
      g.fillStyle = pattern(g, 'foil', 0.012) || '#dce4ee';
      g.fill();
    });
    // Crisp dark rim & inner highlight facets
    g.save();
    drawPath(); g.clip();
    g.fillStyle = 'rgba(255,255,255,0.42)';
    g.beginPath(); g.moveTo(0, 0); g.lineTo(pts[0][0], pts[0][1]); g.lineTo(pts[2][0], pts[2][1]); g.closePath(); g.fill();
    g.fillStyle = 'rgba(70,84,110,0.28)';
    g.beginPath(); g.moveTo(0, 0); g.lineTo(pts[4][0], pts[4][1]); g.lineTo(pts[6][0], pts[6][1]); g.closePath(); g.fill();
    g.restore();
    drawPath();
    g.strokeStyle = 'rgba(43, 18, 48, 0.55)';
    g.lineWidth = Math.max(0.03, r * 0.07);
    g.stroke();
    g.restore();
  }

  function dryerDoorMoon(g, x, y, R) {
    g.save();
    // Warm backlight halo on the flannel sky
    g.fillStyle = rad(g, x, y, R * 0.6, R * 3.1, 'rgba(255,232,175,0.52)', 'rgba(255,190,130,0.18)', 'rgba(255,190,130,0)');
    g.fillRect(x - R * 3.2, y - R * 3.2, R * 6.4, R * 6.4);
    // Outer metallic bezel casting shadow onto sky
    shadowLayer(g, 0.14, 0.22, 14, 'rgba(15, 6, 26, 0.6)', () => {
      g.beginPath(); g.arc(x, y, R * 1.24, 0, TAU);
      g.fillStyle = lin(g, x - R, y - R, x + R, y + R, '#ffffff', '#cfd7e6', '#7b88a6', '#d8e0ee');
      g.fill();
      g.strokeStyle = '#3b1a3d'; g.lineWidth = 0.08; g.stroke();
    });
    // Hinge & handle latch
    g.fillStyle = '#a6b2c6'; g.strokeStyle = '#3b1a3d'; g.lineWidth = 0.05;
    rr(g, x - R * 1.32, y - R * 0.28, R * 0.22, R * 0.56, 0.06); g.fill(); g.stroke();
    rr(g, x + R * 0.96, y - R * 0.34, R * 0.2, R * 0.68, 0.08); g.fill(); g.stroke();
    // Inner glowing porthole
    g.beginPath(); g.arc(x, y, R, 0, TAU);
    g.fillStyle = rad(g, x - R * 0.22, y - R * 0.22, 0, R * 1.15, '#fffdf0', '#ffe3a8', '#e6a868');
    g.fill();
    g.save(); g.clip();
    // Soft lint-moon craters inside glass
    const cr = rng(404);
    for (let i = 0; i < 8; i++) {
      const cx = x + (cr() - 0.5) * R * 1.3, cy = y + (cr() - 0.5) * R * 1.3, q = R * (0.12 + cr() * 0.2);
      g.fillStyle = 'rgba(166, 118, 86, 0.22)';
      g.beginPath(); g.arc(cx, cy, q, 0, TAU); g.fill();
    }
    // Crisp glass diagonal reflection
    g.fillStyle = 'rgba(255, 255, 255, 0.42)';
    g.beginPath();
    g.moveTo(x - R, y + R * 0.15); g.lineTo(x - R * 0.15, y - R);
    g.lineTo(x + R * 0.22, y - R); g.lineTo(x - R, y + R * 0.55);
    g.closePath(); g.fill();
    g.restore();
    // Inner bezel ring
    g.beginPath(); g.arc(x, y, R, 0, TAU);
    g.strokeStyle = 'rgba(59, 26, 61, 0.65)'; g.lineWidth = 0.06; g.stroke();
    g.restore();
  }

  function feltHill(g, pts, cTop, cBot, opts) {
    opts = opts || {};
    const path = () => {
      g.beginPath();
      g.moveTo(pts[0][0], 3.5);
      pts.forEach(([x, y]) => g.lineTo(x, y));
      g.lineTo(pts[pts.length - 1][0], 3.5);
      g.closePath();
    };
    shadowLayer(g, 0, -0.14, 14, 'rgba(18, 8, 30, 0.48)', () => {
      path();
      g.fillStyle = lin(g, 0, opts.topY || -8, 0, 2, cTop, cBot);
      g.fill();
    });
    g.save();
    path(); g.clip();
    // Apply real felt micro-fiber overlay
    const fp = pattern(g, 'felt', 0.018);
    if (fp) {
      g.globalAlpha = opts.feltAlpha || 0.55;
      g.fillStyle = fp;
      g.fillRect(-10, -17, 44, 21);
      g.globalAlpha = 1;
    }
    // Optional white snowy felt peak cap
    if (opts.snowCap) {
      const [sx, sy, sw, sh] = opts.snowCap;
      g.fillStyle = '#f4eef8';
      g.beginPath();
      g.moveTo(sx - sw, sy + sh);
      g.quadraticCurveTo(sx - sw * 0.5, sy + sh * 0.6, sx - sw * 0.2, sy + sh * 1.15);
      g.quadraticCurveTo(sx + sw * 0.1, sy + sh * 0.75, sx + sw * 0.4, sy + sh * 1.2);
      g.quadraticCurveTo(sx + sw * 0.7, sy + sh * 0.7, sx + sw, sy + sh);
      g.lineTo(sx + sw * 1.3, sy - 2);
      g.lineTo(sx - sw * 1.3, sy - 2);
      g.closePath(); g.fill();
      if (fp) { g.globalAlpha = 0.4; g.fillStyle = fp; g.fill(); g.globalAlpha = 1; }
    }
    // Subtle dark bottom shading for tabletop depth
    g.fillStyle = lin(g, 0, -4, 0, 3, 'rgba(30,12,48,0)', 'rgba(20,8,36,0.34)');
    g.fillRect(-10, -4, 44, 8);
    g.restore();
    // Crisp dark edge + inner running stitch seam
    g.beginPath();
    pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
    g.strokeStyle = opts.rim || 'rgba(43, 18, 48, 0.55)';
    g.lineWidth = 0.085;
    g.stroke();
    stitchLine(g, pts.map(([x, y]) => [x, y + 0.34]), opts.stitch || 'rgba(255, 248, 232, 0.68)', 0.075, [0.24, 0.22]);
  }

  function feltSockTower(g, x, baseY, w, h, stripeCols, tapeRot, pinSide) {
    g.save();
    g.translate(x, baseY);
    const drawSock = () => {
      g.beginPath();
      g.moveTo(-w * 0.5, 0);
      g.lineTo(-w * 0.5, -h + w * 0.6);
      g.quadraticCurveTo(-w * 0.5, -h - w * 0.2, w * 0.15, -h - w * 0.2);
      g.lineTo(w * 0.95, -h - w * 0.2);
      g.quadraticCurveTo(w * 1.55, -h - w * 0.1, w * 1.55, -h + w * 0.45);
      g.quadraticCurveTo(w * 1.55, -h + w * 1.0, w * 0.95, -h + w * 1.0);
      g.quadraticCurveTo(w * 0.5, -h + w * 1.0, w * 0.5, -h + w * 1.6);
      g.lineTo(w * 0.5, 0);
      g.closePath();
    };
    shadowLayer(g, 0.16, 0.2, 14, 'rgba(18, 6, 30, 0.54)', () => {
      drawSock();
      g.fillStyle = stripeCols[0];
      g.fill();
    });
    g.save();
    drawSock(); g.clip();
    // Cozy knitted horizontal stripes
    for (let yy = -h - w; yy < 0.2; yy += 0.58) {
      const idx = Math.abs(Math.floor(yy / 0.58)) % stripeCols.length;
      g.fillStyle = stripeCols[idx];
      g.fillRect(-w, yy, w * 3.2, 0.58);
    }
    // Real wool felt texture overlay
    const fp = pattern(g, 'felt', 0.016);
    if (fp) { g.globalAlpha = 0.6; g.fillStyle = fp; g.fillRect(-w, -h - w, w * 3.2, h + w + 0.5); g.globalAlpha = 1; }
    // Curved cylindrical shade for volume
    g.fillStyle = lin(g, -w * 0.5, 0, w * 0.9, 0, 'rgba(255,255,255,0.28)', 'rgba(255,255,255,0)', 'rgba(36,12,56,0.44)');
    g.fillRect(-w, -h - w, w * 3.2, h + w + 0.5);
    g.restore();
    // Crisp dark cel rim
    drawSock();
    g.strokeStyle = 'rgba(43, 18, 48, 0.62)';
    g.lineWidth = 0.09;
    g.stroke();
    // Fasten with scotch tape & optional safety pin
    tapeStrip(g, 0.05, -h * 0.48, w * 1.45, 0.52, tapeRot || -0.14);
    if (pinSide) {
      safetyPin(g, pinSide * w * 0.46, -h * 0.72, 0.85, pinSide > 0 ? 0.35 : -0.3);
    }
    g.restore();
  }

  function buttonProp(g, x, y, r, color) {
    g.save();
    g.translate(x, y);
    shadowLayer(g, 0.05, 0.08, 5, 'rgba(18, 8, 30, 0.4)', () => {
      g.beginPath(); g.arc(0, 0, r, 0, TAU);
      g.fillStyle = color; g.fill();
      g.strokeStyle = '#3b1a3d'; g.lineWidth = 0.05; g.stroke();
    });
    g.beginPath(); g.arc(0, 0, r * 0.72, 0, TAU);
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 0.04; g.stroke();
    g.fillStyle = '#3b1a3d';
    for (const [hx, hy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      g.beginPath(); g.arc(hx * r * 0.28, hy * r * 0.28, r * 0.13, 0, TAU); g.fill();
    }
    g.restore();
  }

  function makeWave(yBase, amp, freq, phase) {
    const pts = [];
    for (let x = -10; x <= 35; x += 0.4) {
      pts.push([x, yBase + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 2.1 + phase * 1.6) * amp * 0.32]);
    }
    return pts;
  }

  /* ---------------- Upgrade Planet Sock (rooms[7]) — Full Diorama Pop! ---------------- */
  rooms[7] = (g) => {
    const r = rng(707);
    // 1. Real woven plaid flannel shirt sky
    const fl = pattern(g, 'flannel', 0.022);
    g.fillStyle = fl || '#9c262a';
    g.fillRect(-10, -17, 44, 21);
    // Soft twilight wash so bright foreground characters & blocks pop effortlessly
    g.fillStyle = lin(g, 0, -17, 0, 1, 'rgba(22, 16, 48, 0.38)', 'rgba(30, 18, 52, 0.18)', 'rgba(18, 12, 34, 0.36)');
    g.fillRect(-10, -17, 44, 19);

    // 2. Crinkled aluminum tin-foil stars casting diorama shadows onto the flannel
    const stars = [
      [-6.8, -13.4, 0.62, 0.18], [-1.8, -10.8, 0.46, -0.22], [1.4, -14.2, 0.56, 0.3],
      [9.4, -12.6, 0.48, -0.15], [14.2, -14.5, 0.58, 0.25], [22.8, -13.1, 0.68, -0.12],
      [28.6, -14.0, 0.52, 0.2], [31.2, -10.6, 0.44, -0.28], [6.2, -9.8, 0.38, 0.1]
    ];
    stars.forEach(([sx, sy, sr, rot]) => foilStar(g, sx, sy, sr, rot));

    // 3. Glowing backlit dryer-door moon
    dryerDoorMoon(g, 4.8, -11.4, 2.05);

    // 4. Knitted sock towers taped & pinned to the flannel sky
    feltSockTower(g, -4.4, -0.2, 1.55, 8.2, ['#d8cab0', '#6d82a8', '#d8cab0', '#b95c4f'], -0.22, -1);
    feltSockTower(g, 29.2, -0.2, 1.65, 9.0, ['#e4d6bc', '#c96f55', '#6e8c78', '#e4d6bc'], 0.18, 1);

    // 5. Layered cut wool felt mountain peaks with snowy caps & stitched seams
    feltHill(g, [
      [-10, -2.5], [-4.5, -5.2], [0.4, -9.8], [5.8, -4.0], [11.5, -7.8], [17.0, -3.5],
      [22.5, -9.2], [27.2, -4.4], [34, -2.5]
    ], '#7c789c', '#58527a', { topY: -10, snowCap: [22.5, -9.2, 2.1, 2.4] });

    feltHill(g, makeWave(-4.1, 1.35, 0.34, 1.1), '#6ba4a6', '#467478', { topY: -6 });
    feltHill(g, makeWave(-2.9, 0.95, 0.46, 2.9), '#d89b44', '#a87028', { topY: -4.2 });
    feltHill(g, makeWave(-2.0, 0.75, 0.38, 4.4), '#8f72aa', '#62487e', { topY: -3.2 });

    // 6. Iconic retro SOCK HOP diner sign on a stitched felt plaque
    g.save();
    g.translate(15.8, -9.8);
    g.fillStyle = '#3b1a3d';
    g.fillRect(-0.16, 1.2, 0.32, 7.2);
    shadowLayer(g, 0.12, 0.18, 12, 'rgba(18, 6, 28, 0.58)', () => {
      rr(g, -4.1, -1.65, 8.2, 3.1, 0.85);
      g.fillStyle = '#2d1a46'; g.fill();
      g.lineWidth = 0.18; g.strokeStyle = '#5ee8dc'; g.stroke();
    });
    rr(g, -3.8, -1.35, 7.6, 2.5, 0.65);
    g.lineWidth = 0.06; g.setLineDash([0.2, 0.18]); g.strokeStyle = '#ffe59c'; g.stroke(); g.setLineDash([]);
    g.shadowColor = '#ff6aa8'; g.shadowBlur = 12;
    txt(g, 'SOCK HUMP', 0, -0.25, 1.26, '#ffd2e6', { max: 6.8 });
    g.shadowColor = '#ffd24a'; g.shadowBlur = 8;
    txt(g, 'ALL HOLES OPEN', 0, 0.76, 0.44, '#ffe9a8', { max: 5.2 });
    g.restore();

    // 7. Foreground mossy felt ground lip where forts & slingshot stand
    feltHill(g, makeWave(-0.95, 0.24, 0.62, 0.4), '#98b458', '#688234', { topY: -1.4, feltAlpha: 0.7, stitch: 'rgba(255,248,220,0.58)' });
    // Tiny grounded diorama details: scotch tape holding hills, buttons & safety pins
    tapeStrip(g, -7.2, -1.6, 1.8, 0.52, -0.35);
    tapeStrip(g, 19.6, -1.4, 1.7, 0.48, 0.28);
    tapeStrip(g, 31.4, -0.6, 1.8, 0.52, -0.18);
    buttonProp(g, 2.1, 0.42, 0.28, '#e84f3d');
    buttonProp(g, 23.6, 0.62, 0.25, '#4b92c4');
    safetyPin(g, 11.4, 0.55, 0.72, 0.12);
    // Warm ground contact band under playfield
    g.fillStyle = lin(g, 0, -0.1, 0, 3, 'rgba(32,16,44,0)', 'rgba(24,10,36,0.52)');
    g.fillRect(-10, -0.1, 44, 3.2);
  };

  /* ---------------- Upgrade The Lint Moon (rooms[4]) ---------------- */
  const origMoon = rooms[4];
  rooms[4] = (g, px) => {
    if (origMoon) origMoon(g, px);
    // Layer real denim weave subtly over sky, add foil stars & taped dryer moon
    const dp = pattern(g, 'denim', 0.025);
    if (dp) {
      g.save();
      g.globalAlpha = 0.26;
      g.fillStyle = dp;
      g.fillRect(-10, -17, 44, 16);
      g.restore();
    }
    const fp = pattern(g, 'felt', 0.018);
    if (fp) {
      g.save();
      g.fillStyle = fp;
      for (let i = 0; i < 32; i++) { g.globalAlpha = 0.48 * (i + 1) / 32; g.fillRect(-10, -4.6 + i * 0.1, 44, i < 31 ? 0.1 : 8); }      // fades in, so there is no line across the sky
      g.restore();
    }
    foilStar(g, -4.2, -13.2, 0.48, 0.2);
    foilStar(g, 4.6, -14.1, 0.42, -0.25);
    foilStar(g, 17.5, -13.6, 0.52, 0.14);
    tapeStrip(g, 22.8, -9.2, 1.5, 0.46, -0.4);
    safetyPin(g, 2.2, 0.5, 0.72, -0.15);
    buttonProp(g, 19.2, 0.55, 0.24, '#ffb443');
  };

  /* ---------------- Upgrade Tin Can Station (rooms[5]) ---------------- */
  const origStation = rooms[5];
  rooms[5] = (g, px) => {
    if (origStation) origStation(g, px);
    const cp = pattern(g, 'cardboard', 0.025);
    if (cp) {
      g.save();
      g.globalAlpha = 0.14;
      g.fillStyle = cp;
      g.fillRect(-10, -17, 44, 20);
      g.restore();
    }
    tapeStrip(g, 14.8, -9.4, 1.6, 0.46, -0.35);
    tapeStrip(g, 22.2, -5.2, 1.6, 0.46, 0.3);
    safetyPin(g, -6.5, -2.5, 0.75, 0.22);
  };

  /* ---------------- Upgrade The Marble Belt (rooms[6]) ---------------- */
  const origBelt = rooms[6];
  rooms[6] = (g, px) => {
    if (origBelt) origBelt(g, px);
    const dp = pattern(g, 'denim', 0.028);
    if (dp) {
      g.save();
      g.globalAlpha = 0.28;
      g.fillStyle = dp;
      g.fillRect(-10, -17, 44, 20);
      g.restore();
    }
    foilStar(g, -3.5, -8.5, 0.5, 0.22);
    foilStar(g, 11.4, -13.0, 0.46, -0.18);
    foilStar(g, 21.8, -6.4, 0.42, 0.35);
    tapeStrip(g, 14.6, -13.2, 1.4, 0.44, 0.1);
  };

  /* ---------------- Global shadowbox depth & fiber polish across ALL 24 rooms ---------------- */
  const origRoom = Art.room;
  Art.room = function (i) {
    const c = origRoom.call(Art, i);
    const g = c.getContext('2d');
    const W = c.width, H = c.height;
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);                 // whole picture, in its own pixels: the painters leave the pen in room units
    // Subtle wool-felt texture pass for unified physical cohesion across every world
    const fp = pattern(g, 'felt', 1.15);
    if (fp) {
      g.globalAlpha = (i >= 4 && i <= 7) ? 0.10 : 0.14;
      g.fillStyle = fp;
      g.fillRect(0, 0, W, H);
    }
    // Crisp diorama shadowbox vignette so bright cel-shaded characters pop forward
    const vg = g.createRadialGradient(W * 0.5, H * 0.46, H * 0.38, W * 0.5, H * 0.5, W * 0.62);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(0.76, 'rgba(26,10,36,0.06)');
    vg.addColorStop(1, 'rgba(24,8,34,0.28)');
    g.globalAlpha = 1;
    g.fillStyle = vg;
    g.fillRect(0, 0, W, H);
    g.restore();
    return c;
  };

  // Expose helper for diagnostics / future rooms
  Art.diorama = { ready: Promise.all(readyPromises), tapeStrip, foilStar, safetyPin, feltHill, pattern };
})();
