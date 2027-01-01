/* Dust-Up: how the cutaway gags look. Six styles, drawn on a stage 540 high and as wide as the screen; the pictures themselves keep to the 960 in the middle.
 *   comic, btas (film noir), native (the game's own look), vhs, gothic (woodcut), ova (anime)
 * What stands still behind a picture is painted once and kept (paint), because a phone can't draw two thousand halftone dots on every frame. Rain and speed lines are moving() and are drawn fresh.
 * All text goes through fit(), which makes it smaller until it fits: the phone's own serif and typewriter faces are wider than the ones on a computer.
 * 9.6: the caption is no longer a box along the bottom in one of the six styles. Each gag has a lettering of its own: drawCaption below, and macabre_type.js. */
(function () {
  'use strict';

  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t);
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

  const STYLE_META = {
    comic:  { name: 'EC Horror Comic',    bg: '#f4e6c8', ink: '#140c10', accent: '#d91628', textBg: '#ffe85c', textFg: '#140c10', font: '800 23px Nunito, system-ui, sans-serif' },
    btas:   { name: 'BTAS Dark Noir',     bg: '#11060b', ink: '#060306', accent: '#c91224', textBg: 'rgba(10,4,8,0.88)', textFg: '#f5e6d8', font: 'italic 22px Georgia, "Noto Serif", serif' },
    native: { name: 'Dust-Up Diorama',    bg: '#fbe8cf', ink: '#2a1230', accent: '#ff2647', textBg: 'rgba(42,18,48,0.92)', textFg: '#fff7e8', font: '800 23px Nunito, system-ui, sans-serif' },
    vhs:    { name: 'Grindhouse VHS',     bg: '#0c0814', ink: '#080510', accent: '#ff1e56', textBg: 'rgba(0,0,0,0.84)', textFg: '#f5ff4a', font: 'bold 20px "Courier New", monospace' },
    gothic: { name: 'Victorian Woodcut',  bg: '#e5d4b3', ink: '#1a110a', accent: '#a80c1c', textBg: '#1a110a', textFg: '#f2e4c4', font: 'italic 22px Georgia, "Noto Serif", serif' },
    ova:    { name: '80s Anime OVA',      bg: '#12081c', ink: '#0b0514', accent: '#ff1744', textBg: 'rgba(12,4,20,0.90)', textFg: '#ffffff', font: 'italic 800 23px Nunito, system-ui, sans-serif' }
  };

  function still(g, style, bgKind, W, H) {
    g.save();
    if (style === 'btas') {
      const gr = g.createLinearGradient(0, 0, 0, H);
      if (bgKind === 'cathedral' || bgKind === 'court') {
        gr.addColorStop(0, '#5a0814'); gr.addColorStop(0.55, '#a81224'); gr.addColorStop(1, '#12040a');
      } else {
        gr.addColorStop(0, '#7c0c1c'); gr.addColorStop(0.5, '#c41e30'); gr.addColorStop(1, '#0d0408');
      }
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,220,190,0.18)';
      g.beginPath(); g.arc(W * 0.76, H * 0.25, 118, 0, TAU); g.fill();
      g.fillStyle = '#ffe8d2';
      g.beginPath(); g.arc(W * 0.76, H * 0.25, 68, 0, TAU); g.fill();
      g.fillStyle = '#090308';
      const towers = [[0,210,110],[95,140,85],[170,250,90],[250,175,120],[360,235,85],[440,120,105],[540,220,110],[645,165,95],[735,240,110],[835,145,130]];
      for (const [x0, y, w0] of towers) {
        const x = x0 * W / 960, w = w0 * W / 960;
        g.fillRect(x, y, w, H - y);
        g.fillRect(x + w * 0.2, y - 28, w * 0.6, 28);
        g.fillRect(x + w * 0.44, y - 58, w * 0.12, 32);
        g.fillStyle = 'rgba(255,190,85,0.65)';
        for (let wy = y + 18; wy < H - 80; wy += 24) {
          for (let wx = x + 12; wx < x + w - 16; wx += 18) {
            if (hash(wx * 3 + wy) > 0.58) g.fillRect(wx, wy, 7, 11);
          }
        }
        g.fillStyle = '#090308';
      }
      if (bgKind === 'office' || bgKind === 'motel' || bgKind === 'confess') {
        g.fillStyle = 'rgba(6,2,6,0.65)';
        for (let y = 0; y < H; y += 26) g.fillRect(0, y, W, 13);
      }
    } else if (style === 'comic') {
      const pal = bgKind === 'grave' ? ['#2e3a4a', '#55697e']
        : bgKind === 'morgue' ? ['#c4ded6', '#8fb5aa']
        : bgKind === 'trench' ? ['#5a3122', '#261410']
        : bgKind === 'buffet' ? ['#ffe0a8', '#e5a96b']
        : ['#f6dfa4', '#e8995a'];
      const gr = g.createLinearGradient(0, 0, 0, H);
      gr.addColorStop(0, pal[0]); gr.addColorStop(1, pal[1]);
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(20,12,16,0.085)';
      for (let y = 10; y < H; y += 16) {
        for (let x = (y % 32 ? 8 : 0); x < W; x += 16) {
          g.beginPath(); g.arc(x, y, 2.3, 0, TAU); g.fill();
        }
      }
      g.fillStyle = bgKind === 'morgue' ? '#708c87' : bgKind === 'trench' ? '#331c15' : '#6c4d3b';
      g.fillRect(0, H * 0.68, W, H * 0.32);
      g.strokeStyle = '#140c10'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(0, H * 0.68); g.lineTo(W, H * 0.68); g.stroke();
    } else if (style === 'native') {
      const pal = bgKind === 'stream' ? ['#ff8fd4', '#7038a8']
        : bgKind === 'attic' ? ['#52395f', '#2d1c3a']
        : bgKind === 'office' ? ['#e6f0f5', '#bdd1dc']
        : ['#98e0ff', '#fff0c8'];
      const gr = g.createLinearGradient(0, 0, 0, H);
      gr.addColorStop(0, pal[0]); gr.addColorStop(1, pal[1]);
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = bgKind === 'office' ? '#8f9aa8' : '#b87642';
      g.fillRect(0, H * 0.68, W, H * 0.32);
      g.strokeStyle = '#2a1230'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(0, H * 0.68); g.lineTo(W, H * 0.68); g.stroke();
      g.strokeStyle = 'rgba(42,18,48,0.22)'; g.lineWidth = 2;
      for (let x = 0; x < W; x += 120) {
        g.beginPath(); g.moveTo(x, H * 0.68); g.lineTo(x - 45, H); g.stroke();
      }
    } else if (style === 'vhs') {
      const gr = g.createLinearGradient(0, 0, 0, H);
      if (bgKind === 'nightvision') {
        gr.addColorStop(0, '#072210'); gr.addColorStop(1, '#031208');
      } else if (bgKind === 'beach') {
        gr.addColorStop(0, '#ff2e93'); gr.addColorStop(0.5, '#4c1a7a'); gr.addColorStop(1, '#120826');
      } else if (bgKind === 'studio') {
        gr.addColorStop(0, '#102870'); gr.addColorStop(1, '#080e28');
      } else {
        gr.addColorStop(0, '#1c1428'); gr.addColorStop(1, '#08050d');
      }
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = bgKind === 'nightvision' ? '#0d3618' : bgKind === 'beach' ? '#6b472a' : '#261c30';
      g.fillRect(0, H * 0.68, W, H * 0.32);
      if (bgKind === 'beach') {
        g.fillStyle = '#5e3d1e';
        g.fillRect(0, H * 0.54, W, H * 0.16);
      }
    } else if (style === 'gothic') {
      const gr = g.createRadialGradient(W * 0.5, H * 0.42, 60, W * 0.5, H * 0.5, W * 0.72);
      gr.addColorStop(0, '#efe2c4'); gr.addColorStop(0.75, '#cbb68e'); gr.addColorStop(1, '#8c744f');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.strokeStyle = 'rgba(26,17,10,0.16)'; g.lineWidth = 1.2;
      for (let y = 14; y < H * 0.68; y += 7) {
        g.beginPath(); g.moveTo(24, y); g.lineTo(W - 24, y + Math.sin(y * 0.1) * 2); g.stroke();
      }
      g.fillStyle = '#b49c74';
      g.fillRect(0, H * 0.68, W, H * 0.32);
      g.strokeStyle = '#1a110a'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(0, H * 0.68); g.lineTo(W, H * 0.68); g.stroke();
    } else if (style === 'ova') {
      const pal = bgKind === 'dusk' ? ['#ff4e1a', '#8c0a24', '#1a0612']
        : bgKind === 'cockpit' ? ['#3a0510', '#1c040c', '#080206']
        : bgKind === 'laundry' ? ['#160c36', '#3d105e', '#0c0618']
        : ['#260a38', '#780c36', '#0e0414'];
      const gr = g.createLinearGradient(0, 0, 0, H);
      gr.addColorStop(0, pal[0]); gr.addColorStop(0.55, pal[1]); gr.addColorStop(1, pal[2]);
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      if (bgKind === 'dusk') {
        g.fillStyle = '#ff9838';
        g.beginPath(); g.arc(W * 0.5, H * 0.52, 130, 0, TAU); g.fill();
      }
      g.fillStyle = 'rgba(10,4,16,0.75)';
      g.fillRect(0, H * 0.70, W, H * 0.30);
    }
    g.restore();
  }

  function moving(g, style, t, W, H) {
    if (style === 'btas') {
      g.strokeStyle = 'rgba(255,215,215,0.22)'; g.lineWidth = 1.4;
      for (let i = 0; i < 65; i++) {
        const rx = ((hash(i * 7) * W * 1.3 - t * 240) % (W + 140) + W + 140) % (W + 140) - 70;
        const ry = ((hash(i * 13) * H + t * 520) % (H + 90)) - 45;
        g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx - 14, ry + 34); g.stroke();
      }
    } else if (style === 'ova') {
      g.save(); g.beginPath(); g.rect(0, 0, W, H * 0.70); g.clip();
      g.save();
      g.translate(W * 0.5, H * 0.45);
      g.strokeStyle = 'rgba(255,255,255,0.14)';
      for (let i = 0; i < 42; i++) {
        const a = (i / 42) * TAU + t * 0.35;
        const r0 = 160 + hash(i * 11) * 140;
        g.lineWidth = 1 + hash(i * 3) * 3;
        g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
        g.lineTo(Math.cos(a) * W * .66, Math.sin(a) * W * .66); g.stroke();
      }
      g.restore();
      g.restore();
    }
  }
  /* the backdrop of the picture on show, kept at the size it is shown */
  let kept = null, keptAs = '';
  function drawBackdrop(g, style, bgKind, t, W, H, scale = 1) {
    const as = [style, bgKind, Math.round(W), scale.toFixed(3)].join(' ');
    if (as !== keptAs) { kept = kept || document.createElement('canvas'); kept.width = Math.ceil(W * scale); kept.height = Math.ceil(H * scale); const q = kept.getContext('2d'); q.scale(scale, scale); still(q, style, bgKind, W, H); keptAs = as; }
    g.drawImage(kept, 0, 0, kept.width / scale, kept.height / scale); moving(g, style, t, W, H);
  }
  const forget = () => { if (kept) kept.width = kept.height = 0; keptAs = ''; placed = null; };

  const box = (g, x, y, w, h, r) => g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h);

  /* smaller until it fits */
  function fit(g, text, maxW) { const m = /^(.*?)([\d.]+)px(.*)$/.exec(g.font), w = g.measureText(text).width; if (m && w > maxW) g.font = m[1] + (m[2] * maxW / w).toFixed(2) + 'px' + m[3]; }
  function wrap(g, text, maxW) { const lines = []; let cur = ''; for (const w of text.split(' ')) { const test = cur ? cur + ' ' + w : w; if (cur && g.measureText(test).width > maxW) { lines.push(cur); cur = w; } else cur = test; } if (cur) lines.push(cur); return lines; }

  function drawBunny(g, x, y, r, opts = {}) {
    const { color = '#d6c6b8', style = 'native', mood = 'idle', angle = 0, scaleX = 1, hat = null, dead = false, split = 0, crying = false, suit = false, bikini = false, bloody = false } = opts;
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    g.scale(scaleX, 1);

    const ink = style === 'gothic' ? '#1a110a' : style === 'btas' ? '#050206' : '#2a1230';
    const fill = style === 'gothic' ? '#d8c4a0' : style === 'btas' ? '#2c222a' : color;

    const drawHalf = (side) => {
      g.save();
      if (split > 0) {
        g.translate(side * split * r * 0.85, side * split * 3);
        g.rotate(side * split * 0.38);
      }
      g.beginPath();
      if (split > 0) {
        g.rect(side < 0 ? -r * 1.8 : 0, -r * 2.2, r * 1.8, r * 3.8);
        g.clip();
      }
      for (const ex of [-0.42, 0.42]) {
        g.beginPath();
        g.ellipse(ex * r, -r * 1.15, r * 0.25, r * 0.62, ex * 0.28, 0, TAU);
        g.fillStyle = fill; g.fill();
        g.lineWidth = Math.max(2.5, r * 0.08); g.strokeStyle = ink; g.stroke();
        g.beginPath();
        g.ellipse(ex * r, -r * 1.12, r * 0.11, r * 0.38, ex * 0.28, 0, TAU);
        g.fillStyle = style === 'gothic' ? '#a80c1c' : '#ff9db8'; g.fill();
      }
      g.beginPath();
      const bumps = 12;
      for (let i = 0; i <= bumps; i++) {
        const a = (i / bumps) * TAU;
        const rr = r * (0.94 + Math.sin(i * 3.1) * 0.09);
        const px = Math.cos(a) * rr, py = Math.sin(a) * rr * 0.92;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.closePath();
      g.fillStyle = fill; g.fill();
      g.lineWidth = Math.max(3, r * 0.09); g.strokeStyle = ink; g.stroke();

      if (style === 'btas') {
        g.strokeStyle = 'rgba(255,210,190,0.75)'; g.lineWidth = 2.5;
        g.beginPath(); g.arc(0, 0, r * 0.88, -Math.PI * 0.85, -Math.PI * 0.15); g.stroke();
      }
      if (suit) {
        g.fillStyle = '#151218';
        g.beginPath(); g.ellipse(0, r * 0.55, r * 0.82, r * 0.44, 0, 0, Math.PI); g.fill();
        g.fillStyle = '#ffffff';
        g.fillRect(-r * 0.16, r * 0.36, r * 0.32, r * 0.18);
      }
      if (bikini) {
        g.fillStyle = '#ff2a8a';
        g.beginPath(); g.arc(-r * 0.28, r * 0.36, r * 0.22, 0, TAU); g.arc(r * 0.28, r * 0.36, r * 0.22, 0, TAU); g.fill();
      }
      const ey = -r * 0.12;
      if (dead || mood === 'dead') {
        g.strokeStyle = ink; g.lineWidth = Math.max(2.5, r * 0.08);
        for (const ex of [-0.32, 0.32]) {
          g.beginPath();
          g.moveTo(ex * r - r * 0.12, ey - r * 0.12); g.lineTo(ex * r + r * 0.12, ey + r * 0.12);
          g.moveTo(ex * r + r * 0.12, ey - r * 0.12); g.lineTo(ex * r - r * 0.12, ey + r * 0.12);
          g.stroke();
        }
        g.fillStyle = '#ff4d6d'; g.beginPath(); g.ellipse(r * 0.12, r * 0.36, r * 0.16, r * 0.24, 0.2, 0, TAU); g.fill(); g.stroke();
      } else {
        for (const ex of [-0.32, 0.32]) {
          g.fillStyle = style === 'btas' ? '#fff3c4' : '#ffffff';
          g.beginPath(); g.ellipse(ex * r, ey, r * 0.17, r * (mood === 'eek' ? 0.24 : 0.19), 0, 0, TAU); g.fill();
          g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
          g.fillStyle = style === 'ova' && mood === 'mad' ? '#ff1744' : '#140c10';
          g.beginPath(); g.arc(ex * r + (mood === 'smug' ? 2 : 0), ey, r * (mood === 'eek' ? 0.06 : 0.09), 0, TAU); g.fill();
          if (mood === 'mad') {
            g.strokeStyle = ink; g.lineWidth = 3.5;
            g.beginPath(); g.moveTo(ex * r - r * 0.2, ey - r * 0.24 - ex * 10); g.lineTo(ex * r + r * 0.2, ey - r * 0.18 + ex * 10); g.stroke();
          }
        }
        g.strokeStyle = ink; g.lineWidth = 2.5;
        if (mood === 'eek' || mood === 'scream') {
          g.fillStyle = '#8f0a1e';
          g.beginPath(); g.ellipse(0, r * 0.30, r * 0.22, r * 0.26, 0, 0, TAU); g.fill(); g.stroke();
        } else if (mood === 'sad' || crying) {
          g.beginPath(); g.arc(0, r * 0.42, r * 0.20, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
        } else if (mood === 'smug' || mood === 'happy') {
          g.beginPath(); g.arc(0, r * 0.20, r * 0.22, 0.15, Math.PI - 0.15); g.stroke();
        } else {
          g.beginPath(); g.moveTo(-r * 0.16, r * 0.28); g.lineTo(r * 0.16, r * 0.28); g.stroke();
        }
      }
      if (crying) {
        g.fillStyle = '#70d6ff';
        for (const ex of [-0.34, 0.34]) {
          g.beginPath(); g.ellipse(ex * r, ey + r * 0.32, r * 0.07, r * 0.16, 0, 0, TAU); g.fill();
        }
      }
      if (bloody) {
        g.fillStyle = '#c8102e';
        g.beginPath(); g.arc(r * 0.3, -r * 0.2, r * 0.24, 0, TAU); g.arc(-r * 0.25, r * 0.35, r * 0.18, 0, TAU); g.fill();
      }
      if (split > 0) {
        g.fillStyle = '#c8102e';
        g.fillRect(side < 0 ? -8 : 0, -r * 0.9, 8, r * 1.8);
      }
      g.restore();
    };

    if (split > 0) { drawHalf(-1); drawHalf(1); } else { drawHalf(0); }

    if (hat === 'fedora') {
      g.fillStyle = '#18141c'; g.strokeStyle = '#d4c4b0'; g.lineWidth = 2;
      g.beginPath(); g.ellipse(0, -r * 0.92, r * 0.95, r * 0.22, -0.08, 0, TAU); g.fill(); g.stroke();
      g.fillRect(-r * 0.52, -r * 1.48, r * 1.04, r * 0.58);
      g.fillStyle = '#c8102e'; g.fillRect(-r * 0.52, -r * 1.04, r * 1.04, r * 0.12);
    } else if (hat === 'veil') {
      g.fillStyle = 'rgba(12,8,16,0.72)';
      g.beginPath(); g.arc(0, -r * 0.85, r * 0.72, Math.PI, TAU); g.lineTo(r * 0.95, r * 0.4); g.lineTo(-r * 0.95, r * 0.4); g.closePath(); g.fill();
    } else if (hat === 'plague') {
      g.fillStyle = '#1a110a';
      g.beginPath(); g.ellipse(0, -r * 0.95, r * 1.05, r * 0.2, 0, 0, TAU); g.fill();
      g.fillRect(-r * 0.55, -r * 1.55, r * 1.1, r * 0.62);
      g.fillStyle = '#efe2c4'; g.strokeStyle = '#1a110a'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(0, -r * 0.25); g.lineTo(r * 1.35, r * 0.18); g.lineTo(0, r * 0.35); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#a80c1c'; g.beginPath(); g.arc(r * 0.2, -r * 0.1, r * 0.16, 0, TAU); g.fill();
    } else if (hat === 'cop') {
      g.fillStyle = '#162c5c'; g.strokeStyle = '#080e20'; g.lineWidth = 2.5;
      g.beginPath(); g.ellipse(0, -r * 0.95, r * 0.85, r * 0.28, 0, 0, TAU); g.fill(); g.stroke();
      g.fillStyle = '#ffd54a'; g.beginPath(); g.arc(0, -r * 1.04, r * 0.14, 0, TAU); g.fill();
    } else if (hat === 'hood') {
      g.fillStyle = '#141016';
      g.beginPath(); g.moveTo(-r * 0.9, r * 0.4); g.lineTo(0, -r * 1.8); g.lineTo(r * 0.9, r * 0.4); g.closePath(); g.fill();
      g.fillStyle = '#ff2647'; g.beginPath(); g.arc(-r * 0.25, -r * 0.15, 5, 0, TAU); g.arc(r * 0.25, -r * 0.15, 5, 0, TAU); g.fill();
    } else if (hat === 'wig') {
      g.fillStyle = '#f5f0e4'; g.strokeStyle = ink; g.lineWidth = 2.5;
      for (const [wx, wy] of [[-0.65,-0.5],[-0.72,0.0],[0.65,-0.5],[0.72,0.0],[-0.3,-0.95],[0.3,-0.95],[0,-1.05]]) {
        g.beginPath(); g.arc(wx * r, wy * r, r * 0.32, 0, TAU); g.fill(); g.stroke();
      }
    } else if (hat === 'headband') {
      g.fillStyle = '#c8102e'; g.fillRect(-r * 0.88, -r * 0.58, r * 1.76, r * 0.20);
      g.beginPath(); g.moveTo(r * 0.85, -r * 0.52); g.lineTo(r * 1.45, -r * 0.82); g.lineTo(r * 1.35, -r * 0.35); g.closePath(); g.fill();
    }
    g.restore();
  }

  function drawBot(g, x, y, w, h, opts = {}) {
    const { color = '#5e768f', led = '#5cf2ff', style = 'native', face = 'idle', angle = 0, damaged = false, armless = false, wig = false, propHat = false, bloodPool = 0 } = opts;
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    const ink = style === 'gothic' ? '#1a110a' : style === 'btas' ? '#040206' : '#2a1230';
    const bodyCol = style === 'gothic' ? '#9c8666' : style === 'btas' ? '#251e2c' : color;

    if (bloodPool > 0) {
      g.fillStyle = '#a80c1c';
      g.beginPath(); g.ellipse(0, h * 0.48, w * (0.65 + bloodPool * 0.55), h * (0.16 + bloodPool * 0.12), 0, 0, TAU); g.fill();
    }
    if (!armless) {
      g.strokeStyle = ink; g.lineWidth = Math.max(4, w * 0.08); g.lineCap = 'round';
      for (const s of [-1, 1]) {
        g.beginPath(); g.moveTo(s * w * 0.48, 0); g.lineTo(s * w * 0.72, h * 0.16); g.stroke();
        g.fillStyle = '#fff8ea'; g.beginPath(); g.arc(s * w * 0.74, h * 0.18, w * 0.11, 0, TAU); g.fill(); g.lineWidth = 2.5; g.stroke();
      }
    } else {
      for (const s of [-1, 1]) {
        g.fillStyle = '#c8102e'; g.beginPath(); g.arc(s * w * 0.50, 0, w * 0.10, 0, TAU); g.fill();
        g.fillStyle = '#ffffff'; g.beginPath(); g.arc(s * w * 0.50, 0, w * 0.04, 0, TAU); g.fill();
      }
    }
    const rx = -w / 2, ry = -h / 2, rad = Math.min(w, h) * 0.24;
    g.beginPath();
    g.moveTo(rx + rad, ry); g.lineTo(rx + w - rad, ry); g.quadraticCurveTo(rx + w, ry, rx + w, ry + rad);
    g.lineTo(rx + w, ry + h - rad); g.quadraticCurveTo(rx + w, ry + h, rx + w - rad, ry + h);
    g.lineTo(rx + rad, ry + h); g.quadraticCurveTo(rx, ry + h, rx, ry + h - rad);
    g.lineTo(rx, ry + rad); g.quadraticCurveTo(rx, ry, rx + rad, ry); g.closePath();
    g.fillStyle = bodyCol; g.fill();
    g.lineWidth = 4; g.strokeStyle = ink; g.stroke();

    g.fillStyle = 'rgba(255,255,255,0.22)';
    g.fillRect(rx + 8, ry + 6, w - 16, h * 0.16);

    const vw = w * 0.72, vh = h * 0.42;
    g.fillStyle = '#120e1a';
    g.fillRect(-vw / 2, -vh / 2 - h * 0.05, vw, vh);
    g.strokeStyle = ink; g.lineWidth = 2.5;
    g.strokeRect(-vw / 2, -vh / 2 - h * 0.05, vw, vh);

    const ec = face === 'dead' || face === 'ouch' || face === 'scream' ? '#ff2a40' : led;
    g.strokeStyle = ec; g.fillStyle = ec; g.lineWidth = 3.5;
    const ey = -h * 0.05;
    if (face === 'dead') {
      for (const sx of [-1, 1]) {
        const cx = sx * vw * 0.24;
        g.beginPath(); g.moveTo(cx - 8, ey - 8); g.lineTo(cx + 8, ey + 8); g.moveTo(cx + 8, ey - 8); g.lineTo(cx - 8, ey + 8); g.stroke();
      }
    } else if (face === 'eek' || face === 'ouch' || face === 'scream') {
      for (const sx of [-1, 1]) { g.beginPath(); g.arc(sx * vw * 0.24, ey, vh * 0.28, 0, TAU); g.stroke(); }
      g.beginPath(); g.moveTo(-10, ey + vh * 0.26); g.lineTo(10, ey + vh * 0.26); g.stroke();
    } else if (face === 'mad') {
      for (const sx of [-1, 1]) {
        const cx = sx * vw * 0.24;
        g.beginPath(); g.moveTo(cx - 10, ey - 8 * sx); g.lineTo(cx + 10, ey + 6 * sx); g.stroke();
        g.beginPath(); g.arc(cx, ey + 3, 5, 0, TAU); g.fill();
      }
    } else if (face === 'sad') {
      for (const sx of [-1, 1]) {
        const cx = sx * vw * 0.24;
        g.beginPath(); g.arc(cx, ey, 6, 0, TAU); g.fill();
        g.fillStyle = '#70d6ff'; g.fillRect(cx - 2, ey + 8, 4, 10); g.fillStyle = ec;
      }
    } else {
      for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * vw * 0.24, ey, 7, 10, 0, 0, TAU); g.fill(); }
    }
    if (damaged) {
      g.strokeStyle = '#140c10'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(-w * 0.15, -h * 0.45); g.lineTo(w * 0.05, -h * 0.1); g.lineTo(-w * 0.08, h * 0.12); g.stroke();
      g.fillStyle = '#c8102e'; g.beginPath(); g.arc(0, h * 0.18, w * 0.14, 0, TAU); g.fill();
    }
    if (wig) {
      g.fillStyle = '#f4efe2'; g.strokeStyle = ink; g.lineWidth = 2;
      for (const [wx, wy] of [[-0.45,-0.55],[0,-0.65],[0.45,-0.55],[-0.52,-0.15],[0.52,-0.15]]) {
        g.beginPath(); g.arc(wx * w, wy * h, w * 0.2, 0, TAU); g.fill(); g.stroke();
      }
    }
    if (propHat) {
      g.fillStyle = '#ffbe2e'; g.beginPath(); g.arc(0, -h * 0.5, w * 0.34, Math.PI, TAU); g.fill(); g.stroke();
      g.fillStyle = '#ff2647'; g.fillRect(-w * 0.38, -h * 0.72, w * 0.76, 6);
    }
    g.restore();
  }

  function drawBloodSpray(g, x, y, t, count = 26, spread = 140, seed = 1) {
    g.save();
    const cols = ['#c8102e', '#8f0a1e', '#ff2a48'];
    for (let i = 0; i < count; i++) {
      const a = -Math.PI + hash(seed * 31 + i * 7) * Math.PI * 1.4 - 0.2;
      const spd = (0.35 + hash(seed * 17 + i * 13) * 0.85) * spread;
      const prog = clamp(t * 1.4, 0, 1.35);
      const px = x + Math.cos(a) * spd * prog;
      const py = y + Math.sin(a) * spd * prog + 120 * prog * prog;
      const rad = 4 + hash(i * 19 + seed) * 11;
      g.fillStyle = cols[i % 3];
      g.beginPath(); g.ellipse(px, py, rad * 1.2, rad * 0.85, a, 0, TAU); g.fill();
    }
    g.restore();
  }

  function drawBloodPool(g, x, y, rx, ry) {
    g.save();
    g.fillStyle = '#99081a';
    g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill();
    g.fillStyle = '#d8152f';
    g.beginPath(); g.ellipse(x - rx * 0.14, y - ry * 0.15, rx * 0.55, ry * 0.42, 0, 0, TAU); g.fill();
    g.restore();
  }

  function drawSeveredArm(g, x, y, ang = 0, sc = 1) {
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(sc, sc);
    g.lineCap = 'round'; g.strokeStyle = '#2a1230'; g.lineWidth = 14;
    g.beginPath(); g.moveTo(-36, 0); g.lineTo(0, -10); g.lineTo(30, 4); g.stroke();
    g.strokeStyle = '#b4bcc9'; g.lineWidth = 8; g.stroke();
    g.fillStyle = '#fff8ea'; g.strokeStyle = '#2a1230'; g.lineWidth = 3;
    g.beginPath(); g.arc(36, 6, 13, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = '#c8102e'; g.beginPath(); g.arc(-38, 0, 9, 0, TAU); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(-40, 0, 4, 0, TAU); g.fill();
    g.restore();
  }

  function drawCleaver(g, x, y, sc = 1, ang = 0, bloody = false) {
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(sc, sc);
    g.fillStyle = '#5c3318'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
    g.fillRect(-18, -145, 36, 66); g.strokeRect(-18, -145, 36, 66);
    g.fillStyle = '#d4dce6';
    g.beginPath(); g.moveTo(-58, -80); g.lineTo(62, -80); g.lineTo(66, 68); g.lineTo(-62, 62); g.closePath();
    g.fill(); g.stroke();
    g.fillStyle = '#ffffff'; g.fillRect(-48, -68, 16, 118);
    g.fillStyle = '#140c10'; g.beginPath(); g.arc(36, -50, 9, 0, TAU); g.fill();
    if (bloody) {
      g.fillStyle = '#c8102e';
      g.beginPath(); g.moveTo(-62, 22); g.quadraticCurveTo(0, 46, 66, 26); g.lineTo(66, 68); g.lineTo(-62, 62); g.closePath(); g.fill();
    }
    g.restore();
  }

  function drawCasket(g, x, y, sc = 1, open = true) {
    g.save(); g.translate(x, y); g.scale(sc, sc);
    g.fillStyle = '#4e2715'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(-120, -28); g.lineTo(-92, -62); g.lineTo(92, -62); g.lineTo(120, -28); g.lineTo(106, 48); g.lineTo(-106, 48); g.closePath();
    g.fill(); g.stroke();
    if (open) {
      g.fillStyle = '#a81838';
      g.beginPath(); g.moveTo(-104, -26); g.lineTo(-82, -52); g.lineTo(82, -52); g.lineTo(104, -26); g.lineTo(92, 6); g.lineTo(-92, 6); g.closePath(); g.fill();
      g.fillStyle = '#683620';
      g.fillRect(-95, -112, 190, 52); g.strokeRect(-95, -112, 190, 52);
    }
    g.fillStyle = '#ffd24a';
    g.fillRect(-72, 14, 42, 10); g.fillRect(30, 14, 42, 10);
    g.restore();
  }

  function drawBuffetTable(g, x, y) {
    g.save(); g.translate(x, y);
    g.fillStyle = '#f6f2e8'; g.strokeStyle = '#140c10'; g.lineWidth = 4;
    g.fillRect(-240, 0, 480, 110); g.strokeRect(-240, 0, 480, 110);
    g.fillStyle = '#c8c8d0'; g.fillRect(-210, -24, 96, 24); g.strokeRect(-210, -24, 96, 24);
    g.fillStyle = '#f2b84b'; g.beginPath(); g.ellipse(-162, -24, 44, 12, 0, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-55, -6, 54, 14, 0, 0, TAU); g.fill(); g.stroke();
    for (const ex of [-82, -62, -42, -26]) {
      g.fillStyle = '#fff9d6'; g.beginPath(); g.ellipse(ex, -10, 10, 7, 0, 0, TAU); g.fill(); g.stroke();
      g.fillStyle = '#ffbe24'; g.beginPath(); g.arc(ex, -11, 5, 0, TAU); g.fill();
    }
    g.fillStyle = '#56d86a';
    g.beginPath(); g.moveTo(30, 0); g.quadraticCurveTo(64, -56, 98, 0); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#ff4d7a'; g.beginPath(); g.arc(172, -16, 36, 0, Math.PI); g.fill(); g.stroke();
    g.strokeStyle = '#b4e4ff'; g.lineWidth = 4; g.beginPath(); g.arc(172, -16, 38, 0, Math.PI); g.stroke();
    g.restore();
  }

  function drawSfxBurst(g, x, y, text, color = '#ffe838', fg = '#c8102e', sc = 1) {
    g.save(); g.translate(x, y); g.scale(sc, sc);
    g.beginPath();
    const spikes = 16;
    for (let i = 0; i < spikes * 2; i++) {
      const a = (i / (spikes * 2)) * TAU;
      const rad = i % 2 === 0 ? 115 : 64;
      const px = Math.cos(a) * rad * 1.3, py = Math.sin(a) * rad * 0.72;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath();
    g.fillStyle = color; g.fill();
    g.lineWidth = 5; g.strokeStyle = '#140c10'; g.stroke();
    g.font = '36px "Bagel Fat One", system-ui, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    fit(g, text, 200); g.lineJoin = 'round'; g.lineWidth = Math.min(7, +/([\d.]+)px/.exec(g.font)[1] * .17); g.strokeStyle = '#140c10'; g.strokeText(text, 0, 0);
    g.fillStyle = fg; g.fillText(text, 0, 0);
    g.restore();
  }

  /* where a balloon ends up: [x, y, width, height] and its lines. The caption asks, so that it can keep out of the way (9.6) */
  function balloonBox(g, x, y, text, tailY) {
    g.save(); g.font = '800 21px Nunito, system-ui, sans-serif';
    const lines = wrap(g, text, 300), bw = Math.max(130, ...lines.map(l => g.measureText(l).width + 36)), bh = lines.length * 25 + 24; g.restore();
    return [clamp(x - bw / 2, 18, 942 - bw), clamp(Math.min(y - bh / 2, tailY - bh - 18), 60, 390 - bh), bw, bh, lines];
  }
  function drawBalloon(g, x, y, text, tailX, tailY, style = 'comic') {
    const [bx, by, bw, bh, lines] = balloonBox(g, x, y, text, tailY);
    g.save();
    g.font = '800 21px Nunito, system-ui, sans-serif';

    g.fillStyle = style === 'btas' ? '#f7eee2' : '#ffffff';
    g.strokeStyle = '#140c10'; g.lineWidth = 3;
    g.beginPath();
    g.moveTo(bx + bw * 0.42, by + bh - 4);
    g.lineTo(tailX, tailY);
    g.lineTo(bx + bw * 0.58, by + bh - 4);
    g.closePath(); g.fill(); g.stroke();

    g.beginPath();
    box(g, bx, by, bw, bh, 16);
    g.fill(); g.stroke();

    g.fillStyle = '#140c10'; g.textAlign = 'center'; g.textBaseline = 'middle';
    lines.forEach((l, i) => g.fillText(l, bx + bw / 2, by + 25 + i * 25));
    g.restore();
  }

  /* ---------- 9.6: the caption ----------
     Every gag has a lettering of its own: a typeface, colors, an outline or a box behind the words, and a place on the picture. macabre_type.js says which, and explains every setting.
     o.avoid: boxes on the stage that are taken (the balloons and the burst of this panel). o.pt: seconds into the panel, for the moment it takes to arrive. */
  let placed = null;          // where the caption of the panel on the screen went: it stays there while the camera drifts and the balloons with it
  const overlap = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
  let evened = {};
  function drawCaption(g, story, panel, idx, W, H, pad, o = {}) {
    const raw = panel.caption; if (!raw) return; const T = window.MacabreType || {}, mine = T[story.id] || {}, L = { font: '800 30px Nunito', fill: '#fff7e8', edge: '#140c10', ...T.BASE, ...mine, ...((mine.panels || {})[idx] || {}) };
    const text = L.caps ? raw.toUpperCase() : raw, x0 = Math.max(pad[0], 22) + 6, x1 = W - Math.max(pad[1], 22) - 6, B = L.box, face = L.font + ', Nunito, system-ui, sans-serif', px0 = +/([\d.]+)px/.exec(L.font)[1], sq = L.squeeze || 1;
    const padX = B ? (B.px === undefined ? px0 * .62 : B.px) : 0, padY = B ? (B.py === undefined ? px0 * .36 : B.py) : 0, most = Math.max(200, (B && B.band ? x1 - x0 : (x1 - x0) * (L.wide || .72)) - padX * 2);
    g.save(); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    let px = px0, lines; do { g.font = face.replace(/[\d.]+px/, px + 'px'); lines = text.split('\n').flatMap(par => wrap(g, par, most / sq)); } while (lines.length > (L.lines || 3) && (px -= 1) > px0 * .6);
    if (lines.length > 1 && !text.includes('\n')) { let lo = most / sq / 3, hi = most / sq; const even = story.id + ':' + idx + ':' + Math.round(most) + ':' + px + ':' + g.measureText(text).width; if (evened.key === even) lines = evened.lines; else { for (let k = 0; k < 8; k++) { const m = (lo + hi) / 2, l = wrap(g, text, m); if (l.length === lines.length && l.every(q => g.measureText(q).width <= most / sq)) { hi = m; lines = l; } else lo = m; } evened = { key: even, lines }; } }          // 10.9: lines of about the same length. The captions tell more now, and up to 10.8 the last word often stood alone on a line of its own
    const mm = g.measureText('Hxgy'), up = mm.actualBoundingBoxAscent || px * .72, down = mm.actualBoundingBoxDescent || px * .2, lh = px * (L.lead || 1.2), tw = Math.max(...lines.map(l => g.measureText(l).width)) * sq, bw = tw + padX * 2, bh = lines.length * lh + padY * 2;
    const ew = L.edge && !B ? (L.ew === undefined ? Math.max(4, px * .2) : L.ew) : 0, m = B ? (B.w || 0) / 2 + 2 : ew / 2 + 2;
    const spot = at => { const v = at[0], h = at[1] || 'c'; return [(h === 'l' ? x0 + m : h === 'r' ? x1 - m - bw : (x0 + x1 - bw) / 2) + (L.dx || 0), (v === 't' ? (h === 'l' ? 68 : 82) + m : B && B.band ? H - 5 - bh : H - 22 - bh - m) + (L.dy || 0), bw, bh]; };          // a band lies along the very bottom, on the line that shows how far the panel has got
    const key = story.id + ':' + idx + ':' + Math.round(W) + ':' + lines.length;
    if (!placed || placed.key !== key) placed = { key, at: [L.at || 'b', ...(L.or || []), 'b'].find(at => { const r = spot(at), big = [r[0] - 8, r[1] - 8, r[2] + 16, r[3] + 16]; return at === 'b' || !(o.avoid || []).some(q => overlap(big, q)); }) };
    const at = placed.at, [bx, by] = spot(at), h = at[1] || 'c', align = L.align || (h === 'l' ? 'left' : h === 'r' && !B ? 'right' : 'center'), come = o.pt === undefined ? 1 : ease(clamp(o.pt / .3, 0, 1));
    g.globalAlpha *= come; g.translate(bx + bw / 2, by + bh / 2 + (1 - come) * 10); if (L.tilt) g.rotate(L.tilt * Math.PI / 180); g.translate(-bw / 2, -bh / 2);
    if (B) {
      const X = B.band ? -bx - 60 : 0, wd = B.band ? W + 120 : bw;
      if (B.drop) { g.fillStyle = B.drop; g.beginPath(); box(g, X + 5, 6, wd, bh, B.r || 0); g.fill(); }
      g.fillStyle = B.fill; g.beginPath(); box(g, X, 0, wd, bh, B.r || 0); g.fill(); if (B.edge) { g.strokeStyle = B.edge; g.lineWidth = B.w || 3; g.stroke(); }
      if (B.in) { g.strokeStyle = B.in; g.lineWidth = 1.5; g.beginPath(); box(g, X + 6, 6, wd - 12, bh - 12, Math.max(0, (B.r || 0) - 4)); g.stroke(); }
      if (B.bar) { g.fillStyle = B.bar; g.beginPath(); box(g, X, 0, 9, bh, [B.r || 0, 0, 0, B.r || 0]); g.fill(); }
      if (B.top) { g.fillStyle = B.top; g.fillRect(X + 10, 8, wd - 20, 2.5); }
    }
    lines.forEach((l, i) => {
      const w = g.measureText(l).width * sq, x = padX + (align === 'left' ? 0 : align === 'right' ? tw - w : (tw - w) / 2), y = padY + lh * i + (lh + up - down) / 2; g.save(); g.translate(x, y); g.scale(sq, 1);
      for (const [dx, c] of L.ghost || []) { g.fillStyle = c; g.fillText(l, dx, 0); }
      if (L.drop) { g.fillStyle = g.strokeStyle = L.drop[2]; if (ew) { g.lineWidth = ew; g.strokeText(l, L.drop[0], L.drop[1]); } g.fillText(l, L.drop[0], L.drop[1]); }
      if (ew) { g.strokeStyle = L.edge; g.lineWidth = ew; g.strokeText(l, 0, 0); }
      g.fillStyle = L.you && l[0] === '>' ? L.you : L.fill; g.fillText(l, 0, 0); g.restore();
    });
    g.restore();
  }

  /* The frame, the label in the corner and the caption. pad: what the edges of the screen keep free on the left and right (the camera hole). The button that leads back to the game is a real button on the page. */
  function drawOverlayChrome(g, style, story, panel, panelIdx, totalPanels, t, W, H, pad = [22, 22], o = {}) {
    const meta = STYLE_META[style] || STYLE_META.comic, count = `${panelIdx + 1}/${totalPanels}`, L = pad[0], room = W - pad[1] - L - 250;
    g.save(); g.textAlign = 'left'; g.textBaseline = 'middle';
    const label = (text, font, color, bg, edge) => {
      g.font = font; fit(g, text, Math.min(room, 560)); const w = g.measureText(text).width;
      if (bg) { g.fillStyle = bg; g.beginPath(); box(g, L, 18, w + 32, 36, edge ? 3 : 12); g.fill(); if (edge) { g.strokeStyle = edge; g.lineWidth = 3; g.stroke(); } }
      g.fillStyle = color; g.fillText(text, L + (bg ? 16 : 4), 37);
    };
    if (style === 'vhs') {
      g.fillStyle = 'rgba(0,0,0,0.22)'; for (let y = 0; y < H; y += 4) g.fillRect(0, y, W, 2);
      g.fillStyle = 'rgba(255,255,255,0.09)'; g.fillRect(0, ((t * 140) % (H + 60)) - 30, W, 14);
      if (Math.floor(t * 2.5) % 2 === 0) { g.fillStyle = '#ff2647'; g.beginPath(); g.arc(L + 10, 36, 9, 0, TAU); g.fill(); }
      g.font = 'bold 20px "Courier New", monospace'; g.fillStyle = '#ffffff'; { const rec = 'REC  1989-10-31  03:14:' + String(Math.floor(t) % 60).padStart(2, '0'); g.save(); g.strokeStyle = '#101416'; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeText(rec, L + 30, 37); g.fillText(rec, L + 30, 37); g.restore(); }
    } else if (style === 'gothic') {
      g.strokeStyle = '#1a110a'; g.lineWidth = 10; g.strokeRect(5, 5, W - 10, H - 10); g.lineWidth = 2.5; g.strokeRect(17, 17, W - 34, H - 34);
      for (const [cx, cy] of [[23, 23], [W - 23, 23], [23, H - 23], [W - 23, H - 23]]) { g.fillStyle = '#a80c1c'; g.beginPath(); g.arc(cx, cy, 8, 0, TAU); g.fill(); }
      g.save(); g.translate(16, 4); label(`${story.title}, ${count}`, 'italic bold 18px Georgia, "Noto Serif", serif', '#1a110a', '#f2e4c4', '#1a110a'); g.restore();
    } else if (style === 'comic') {
      g.strokeStyle = '#140c10'; g.lineWidth = 12; g.strokeRect(6, 6, W - 12, H - 12);
      label(`${story.title.toUpperCase()}  •  ${count}`, '800 17px Nunito, system-ui, sans-serif', '#140c10', '#ffe85c', '#140c10');
    } else if (style === 'btas') {
      const vg = g.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, W * 0.65); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.68)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
      label(`“${story.title}”  ${count}`, 'bold 18px Georgia, "Noto Serif", serif', '#ffd9c4', 'rgba(8,4,12,.74)');
    } else if (style === 'ova') {
      g.fillStyle = '#07030a'; g.fillRect(0, 0, W, 56);
      label(`${story.title.toUpperCase()}  //  ACT ${count}`, 'italic 800 18px Nunito, system-ui, sans-serif', '#ff5a78');
    } else label(`${story.title}  ${count}`, '800 17px Nunito, system-ui, sans-serif', '#ffe28a', 'rgba(42,18,48,0.85)');

    drawCaption(g, story, panel, panelIdx, W, H, pad, o);
    g.restore();
  }

  window.MacabreArt = {
    STYLE_META, clamp, lerp, ease, hash, TAU,
    drawBackdrop, drawMoving: moving, forget, fit, wrap, drawBunny, drawBot,
    drawBloodSpray, drawBloodPool, drawSeveredArm,
    drawCleaver, drawCasket, drawBuffetTable,
    drawSfxBurst, drawBalloon, balloonBox, drawCaption, drawOverlayChrome
  };
})();
