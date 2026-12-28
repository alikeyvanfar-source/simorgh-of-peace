'use strict';
/* The painter's bench. Everything in this book is painted the way the old workshops did it: flat color, a thin line in
   the color's own deeper shade, shell gold with the pen drawn over it, and no cast shadows at all. */
/* Whether the pictures may move. What the reader has chosen with the button at the top counts more than the setting of the device. */
const Calm = (() => {
  const q = matchMedia('(prefers-reduced-motion: reduce)'), heard = []; let own = null; try { const c = localStorage.getItem('simorgh-calm'), s = JSON.parse(localStorage.getItem('seven-labors-of-peace')); if (/^[01]$/.test(c)) own = +c; /* the newest choice, made in the game or in the preview */ else if (s && (s.calm === 0 || s.calm === 1)) own = s.calm; /* kept by an older version */ } catch { /* nothing kept */ }
  const api = { get matches() { return own === null ? q.matches : !!own; }, get own() { return own; }, set(v) { own = v ? 1 : 0; try { localStorage.setItem('simorgh-calm', own); } catch { /* only for this visit */ } tell(); }, listen(f) { heard.push(f); } }, tell = () => { document.documentElement.classList.toggle('calm', api.matches); heard.forEach((f) => f(api.matches)); };
  if (q.addEventListener) q.addEventListener('change', () => { if (own === null) tell(); }); document.documentElement.classList.toggle('calm', api.matches); return api;
})();
const Pen = (() => {
  /* A picture that is kept stays in the computer's own memory. On the graphics card it would be gone as soon as the card starts anew
     (another screen, a new driver, too little memory), and the people in the book would lose their robes and crowns. */
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); c.getContext('2d', { willReadFrequently: true }); return c; };
  const P = (d) => typeof d === 'string' ? new Path2D(d) : d, TAU = 6.2832;
  const rng = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  /* ---------- pigments ---------- */
  const known = {}, base = (f) => typeof f === 'string' ? f : f && f.base || '#8a6a7a';
  const rgb = (c) => known[c] || (known[c] = c[0] === '#' ? [0, 1, 2].map((i) => c.length < 7 ? parseInt(c[i + 1] + c[i + 1], 16) : parseInt(c.slice(i * 2 + 1, i * 2 + 3), 16)) : (c.match(/[\d.]+/g) || [120, 90, 120]).slice(0, 3).map(Number));
  const css = (a, o) => o === undefined ? `rgb(${a.map(Math.round)})` : `rgba(${a.map(Math.round)},${o})`;
  const mix = (a, b, k, o) => { const A = rgb(base(a)), B = rgb(base(b)); return css(A.map((v, i) => v + (B[i] - v) * k), o); };
  const dark = (f, k, o) => mix(f, '#24102c', k, o), lite = (f, k, o) => mix(f, '#fff6e2', k, o), thin = (f, o) => css(rgb(base(f)), o);
  function hsl(c) { const [r, g, b] = rgb(base(c)).map((v) => v / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; if (!d) return [0, 0, l]; const s = d / (1 - Math.abs(2 * l - 1)), h = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, s, l]; }
  const rims = {};
  function rim(f) { // yellow is drawn in red, orange in crimson, green in blue-green, white in a warm gray
    const c = base(f); if (rims[c]) return rims[c]; const [h, s, l] = hsl(c), H = (a, b, d) => `hsl(${a} ${b}% ${d}%)`; let r;
    if (l > .84 || s < .16 && l > .62) r = '#86706c'; else if (s < .16 || l < .16) r = l < .3 ? '#120c16' : mix(c, '#241a2c', .68); else r = h < 18 || h >= 345 ? H(350, 58, 19) : h < 36 ? H(355, 58, 25) : h < 66 ? H(10, 62, 33) : h < 100 ? H(130, 36, 19) : h < 172 ? H(190, 52, 18) : h < 200 ? H(214, 56, 21) : h < 256 ? H(236, 60, 17) : h < 300 ? H(276, 44, 19) : H(332, 48, 23);
    return rims[c] = r;
  }
  const fold = (f) => hsl(f)[2] < .27 ? lite(f, .34) : rim(f); // a crease on black cloth is drawn lighter
  /* ---------- the pen ---------- */
  const scale = (g) => { const m = g.getTransform(); return Math.hypot(m.a, m.b); };
  function quill(g, q, a, b, c, f) { // one stroke that swells and thins; q: 6 numbers (one bend) or 8 (two bends)
    const L = [], n = 12, two = q.length > 6; for (let i = 0; i <= n; i++) {
      const t = i / n, u = 1 - t; let x, y, dx, dy; if (two) { const [x0, y0, x1, y1, x2, y2, x3, y3] = q; x = u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3; y = u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3; dx = 3 * u * u * (x1 - x0) + 6 * u * t * (x2 - x1) + 3 * t * t * (x3 - x2); dy = 3 * u * u * (y1 - y0) + 6 * u * t * (y2 - y1) + 3 * t * t * (y3 - y2); } else { const [x0, y0, x1, y1, x2, y2] = q; x = u * u * x0 + 2 * u * t * x1 + t * t * x2; y = u * u * y0 + 2 * u * t * y1 + t * t * y2; dx = 2 * u * (x1 - x0) + 2 * t * (x2 - x1); dy = 2 * u * (y1 - y0) + 2 * t * (y2 - y1); }
      const d = Math.hypot(dx, dy) || 1, e = t < .5 ? a : c, w = (e + (b - e) * Math.sin(t * Math.PI)) / 2; L.push([x - dy / d * w, y + dx / d * w, x + dy / d * w, y - dx / d * w]);
    }
    const p = new Path2D(); L.forEach((v, i) => i ? p.lineTo(v[0], v[1]) : p.moveTo(v[0], v[1])); for (let i = n; i >= 0; i--) p.lineTo(L[i][2], L[i][3]); p.closePath(); g.fillStyle = f; g.fill(p);
  }
  function ink(g, d, c, w = 1.2) { // a reed pen held at an angle: the line is a little heavier toward the lower right
    const p = P(d); g.save(); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = c; g.lineWidth = w * .82; g.stroke(p); g.translate(w * .2, w * .2); g.lineWidth = w * .6; g.stroke(p); g.restore();
  }
  function paint(g, d, f, w = 1.2, c) { const p = P(d); g.fillStyle = f; g.fill(p); if (w) ink(g, p, c || rim(f), w); return p; }
  const hair = (g, x0, y0, cx, cy, x1, y1) => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke(); };
  const dot = (g, x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  function wash(g, x, y, r, c, a, sy = 1) { g.save(); g.translate(x, y); g.scale(1, sy); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, thin(c, a)); q.addColorStop(.55, thin(c, a * .5)); q.addColorStop(1, thin(c, 0)); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); } // a drop of thinned color
  const NS = 'http://www.w3.org/2000/svg';
  function along(d, step, f, from = .5) { const e = document.createElementNS(NS, 'path'); e.setAttribute('d', d); const n = e.getTotalLength(); for (let s = step * from, i = 0; s < n; s += step, i++) { const a = e.getPointAtLength(Math.max(0, s - .6)), b = e.getPointAtLength(Math.min(n, s + .6)); f((a.x + b.x) / 2, (a.y + b.y) / 2, Math.atan2(b.y - a.y, b.x - a.x), i, s / n); } }
  /* ---------- pigment that has settled unevenly, and shell gold ---------- */
  const tiles = {};
  function tile(kind) {
    if (tiles[kind]) return tiles[kind]; const n = 256, c = sheet(n, n), g = c.getContext('2d'), I = g.createImageData(n, n), D = I.data, R = rng(kind.length * 7 + 3);
    const lat = (m) => { const L = Float32Array.from({ length: m * m }, R); return (x, y) => { x *= m / n; y *= m / n; const a = x | 0, b = y | 0, u = x - a, v = y - b, U = u * u * (3 - 2 * u), V = v * v * (3 - 2 * v), q = (i, j) => L[(j % m) * m + i % m]; return (q(a, b) * (1 - U) + q(a + 1, b) * U) * (1 - V) + (q(a, b + 1) * (1 - U) + q(a + 1, b + 1) * U) * V; }; };
    const A = lat(7), B = lat(18), C = lat(60), E = lat(128), gold = kind === 'gold';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (y * n + x) * 4; if (gold) { const v = (A(x, y) - .5) * 20 + (B(x, y) - .5) * 10 + (E(x, y) - .5) * 12 + (R() - .5) * 9, w = R() < .006 ? 22 : 0; D[i] = 207 + v + w; D[i + 1] = 166 + v * .92 + w; D[i + 2] = 72 + v * .62 + w * .7; D[i + 3] = 255; } else { const v = (A(x, y) - .5) * .7 + (B(x, y) - .5) * .6 + (C(x, (y * 2) % n) - .5) * .45 + (E(x, y) - .5) * .5 + (R() - .5) * .35, l = v > 0; D[i] = l ? 255 : 44; D[i + 1] = l ? 248 : 20; D[i + 2] = l ? 226 : 40; D[i + 3] = Math.min(255, Math.abs(v) * 96); } }
    g.putImageData(I, 0, 0); const p = sheet(1, 1).getContext('2d').createPattern(c, 'repeat'); if (gold) { p.setTransform(new DOMMatrix().scale(.5)); p.base = '#c9a042'; } return tiles[kind] = p;
  }
  function grain(g, x, y, w, h, a = .5, mode = 'source-atop') { const k = scale(g); g.save(); g.globalCompositeOperation = mode; g.globalAlpha = a; g.scale(1 / k, 1 / k); g.fillStyle = tile('paint'); g.fillRect(x * k, y * k, w * k, h * k); g.restore(); }
  const GOLD = '#c9a042', GLINE = '#5b3a10', gilt = () => tile('gold');
  const gild = (g, d, w = 1.1) => { const p = P(d); g.fillStyle = gilt(); g.fill(p); if (w) ink(g, p, GLINE, w); return p; };
  const glow = (g, x, y, r, c, mode = 'screen') => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(.5, c.replace(/[\d.]+\)$/, (m) => parseFloat(m) * .36 + ')')); q.addColorStop(1, c.replace(/[\d.]+\)$/, '0)')); g.save(); g.globalCompositeOperation = mode; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); };
  return { sheet, P, rng, base, rgb, mix, dark, lite, thin, hsl, rim, fold, scale, quill, ink, paint, hair, dot, wash, along, tile, grain, GOLD, GLINE, gilt, gild, glow, TAU };
})();
