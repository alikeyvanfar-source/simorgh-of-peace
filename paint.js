'use strict';
/* The painting behind the title and the map: a page of an old Shahnameh with a river in the middle.
   It exists twice: as a pen drawing on scorched paper and in full color. Every arch that is built brings the color back to one strip of it.
   The two pictures, the pavilion and the walkers are in art/. The bridge, the frame of light and the verses in the water are painted here.
   World units: the bridge runs from x 600 to 2000 in seven bays of 200. */
const Paint = (() => {
  const { P, rng, along, ink, paint, quill, dot, gilt, thin, GLINE, TAU } = Pen;
  const W = 2600, Y0 = -160, PH = 1560, X0 = 600, BAY = 200, T = 958, DECK = 978, WATER = 1262, BAYH = 346, BAYP = 374; // a bay: 346 to the foot of its piers, 374 with the ripples

  const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  const sheet = (w, h) => Pen.sheet(Math.round(w), Math.round(h));

  /* ---------- the builder's script: seven words as grids of glazed brick ---------- */
  const WORDS = {
    dad: `
...................
...................
.......#...........
.......#...........
#####..#..#####....
....#..#......#....
....#..#......#....
....#..#......#....
#####..#..#####....
...................
...................`,
    kherad: `
...................
............#......
...................
..........###......
#####.......##.....
....#........##....
....#.........##...
....#..........#...
#####....########..
.........#.........
......####.........`,
    sokhan: `
.......................
...........#...........
.......................
.........###...........
...........##...#.#.#..
..#.........##..#.#.#..
.............##.#.#.#..
#...#.........#.#.#.#..
#...###################
#...#..................
#####..................`,
    barabar: `
.....................
.....................
.........#...........
.........#...........
.........#...........
......#..#........#..
......#..#........#..
......#..#........#..
...####..#.....####..
...#...........#.....
####.#......####.#...`,
    rah: `
................
................
.......#........
.......#........
#####..#........
#...#..#........
#...#..#.....#..
#...#..#.....#..
#####..#.....#..
.............#..
..........####..`,
    peyman: `
...............................
...............................
.......#.......................
.......#.......................
.......#.......................
..#....#..####..............#..
.......#..#..#.......#......#..
#...#..#..#..#.......#......#..
#...#..######################..
#...#..........................
#####...............#.#...#.#.#`,
    ashti: `
.................#####
..........#...........
..........#........#..
....................#.
.....#.#.#.#.......#..
...................#..
......#..#.#.#.....#..
......#..#.#.#.....#..
...###########.....#..
...#..................
...##################.`
  };
  // the word above each bay, from the left bank to the right one
  const ORDER = ['kherad', 'barabar', 'peyman', 'ashti', 'rah', 'sokhan', 'dad'];
  const gridOf = (w) => WORDS[w].trim().split('\n');

  /* ---------- one bay of the bridge ---------- */
  const CLAY = ['#dba583', '#d59b78', '#e2b08e', '#d09473', '#dca885'], JOINT = '#a9684c', LAPIS = '#22357f', TEAL = '#2f8f8a', GOLD = '#d7ab4c', WHITE = '#f6efe0', ROWS = 29, RH = (BAYH - 104) / ROWS, BW = 200 / 12, RING = 13;
  const intrados = []; // left half of the pointed arch, from the springing to the crown
  for (let i = 0; i <= 60; i++) {
    const t = i / 60, u = 1 - t, A = [[28, 206], [28, 164], [60, 140], [100, 126]], b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t], d = [u * u, 2 * u * t, t * t];
    const x = b.reduce((s, k, j) => s + k * A[j][0], 0), y = b.reduce((s, k, j) => s + k * A[j][1], 0), dx = d.reduce((s, k, j) => s + k * (A[j + 1][0] - A[j][0]), 0), dy = d.reduce((s, k, j) => s + k * (A[j + 1][1] - A[j][1]), 0), n = Math.hypot(dx, dy); intrados.push({ x, y, nx: dy / n, ny: -dx / n });
  }
  const arc = (o, foot = BAYP + 6) => { const L = intrados.map((p) => [p.x + p.nx * o, p.y + p.ny * o]); L[60][0] = 100; return `M${28 - o} ${foot} L` + [...L, ...L.slice(0, 60).reverse().map(([x, y]) => [200 - x, y])].map(([x, y]) => x.toFixed(2) + ' ' + y.toFixed(2)).join(' L') + ` L${172 + o} ${foot}`; }, HOLE = arc(RING, 206) + ' L172 206 L172 380 L28 380 L28 206Z', INNER = arc(0, 312), OUTER = arc(RING, 206);
  const STONES = []; // the ring, laid from both sides at once, then the keystone
  for (let i = 0; i < 13; i++) for (const m of [0, 1]) { const f = (k, o) => { const p = intrados[Math.round(k / 13 * 60)], x = p.x + p.nx * o; return `${(m ? 200 - x : x).toFixed(2)} ${(p.y + p.ny * o).toFixed(2)}`; }; STONES.push({ i, d: `M${f(i, 0)} L${f(i + .5, 0)} L${f(i + 1, 0)} L${f(i + 1, RING)} L${f(i + .5, RING)} L${f(i, RING)}Z` }); }
  const KEY = 'M91 108 L109 108 L105.5 132 L94.5 132Z';

  /* in the piers: men in the manner of the glazed bricks of Susa. Each holds out his hand to the next arch; only when both arches stand do the two hands meet */
  function envoy(g, x, y, h, f, side) {
    const s = h / 100, robe = side ? '#e6b04a' : '#f3ead6', C = Craft, L = '#3a2413'; g.save(); g.translate(x, y); g.scale(s * f, s); g.lineJoin = 'round';
    paint(g, 'M-30 -4 C-31-26 -29-44 -28-60 C-24-68 -14-68 -10-62 C-9-50 -11-44 -12-34 C-10-22 -9-12 -8-4Z', robe, 1.6, L); for (let r = 0; r < 4; r++) for (let i = 0; i < 2; i++) C.petals(g, -24 + i * 9 + (r % 2) * 2, -12 - r * 12, 3.6, 6, side ? '#8e1f33' : LAPIS, GOLD); C.box(g, -29, -40, 18, 3.6, TEAL, L, .8);
    paint(g, 'M-19-63 C-12-60 -8-57 0-55 L0-49 C-9-50 -17-52 -22-55Z', robe, 1.5, L); paint(g, 'M-26-66 C-27-76 -22-81 -16-81 C-10-81 -8-76 -9-72 L-7-70 L-9-68 C-9-62 -13-60 -17-61 C-22-61 -25-62 -26-66Z', '#c98a5e', 1.4, L); paint(g, 'M-26-66 C-24-60 -18-54 -12-57 C-9-60 -9-64 -10-66 C-15-64 -19-67 -21-71Z', '#2a1c22', 1);
    C.box(g, -28, -90, 19, 11, '#e6b04a', L, 1.2); for (let i = 0; i < 4; i++) quill(g, [-25.5 + i * 4.6, -89, -25.5 + i * 4.6, -85, -25.5 + i * 4.6, -80], .8, 1, .8, '#8e1f33'); dot(g, -14, -72, 1.1, '#2a1c22'); C.box(g, -30, -4, 9, 3.4, '#2a1c22'); C.box(g, -18, -4, 9, 3.4, '#2a1c22'); g.restore();
  }
  function wall(g) { // everything but the ring; the opening stays empty
    const R = rng(77), C = Craft; g.fillStyle = JOINT; g.fillRect(0, 24, 200, BAYH - 38);
    for (let r = 0; r < ROWS; r++) for (let i = -1; i < 12; i++) { g.fillStyle = CLAY[(R() * 5) | 0]; g.fillRect(i * BW + (r % 2) * BW / 2 + .5, BAYH - (r + 1) * RH + .5, BW - 1, RH - 1); }
    for (const x of [0, 200]) { C.star(g, x, 146, 18, 8); g.fillStyle = LAPIS; g.fill(); g.strokeStyle = GLINE; g.lineWidth = 2.6; g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 1.4; g.stroke(); C.petals(g, x, 146, 10.5, 8, WHITE, '#c2472f'); }
    for (const m of [0, 1]) { const x = m ? 172 : 0; C.box(g, x, 214, 28, 76, '#2f7f86', GLINE, 1.4); envoy(g, m ? 200 : 0, 288, 73, m ? 1 : -1, m ? 0 : 1); g.strokeStyle = GOLD; g.lineWidth = 1.8; g.strokeRect(m ? 173.5 : -10, 215.5, 36.5, 73); }
    for (const x of [0, 200]) { paint(g, `M${x - 37} 346 L${x - 29} 316 Q${x} 288 ${x + 29} 316 L${x + 37} 346Z`, '#d8c7ac', 1.3); for (let i = -1; i <= 1; i++) quill(g, [x + i * 13, 308, x + i * 17, 328, x + i * 20, 344], .5, 1, .4, 'rgba(106,90,74,.7)'); }
    g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fill(P(HOLE)); g.restore(); // the opening, cut out before the foot stones that reach into it
    for (const x of [0, 200]) { paint(g, `M${x - 37} 346 L${x - 29} 316 Q${x} 288 ${x + 29} 316 L${x + 37} 346Z`, '#d8c7ac', 1.3); for (let i = -1; i <= 1; i++) quill(g, [x + i * 13, 308, x + i * 17, 328, x + i * 20, 344], .5, 1, .4, 'rgba(106,90,74,.7)'); for (const k of [0, 1, 2]) quill(g, [x - 45 - k * 7, 346 + k * 6, x, 357 + k * 7, x + 45 + k * 7, 346 + k * 6], .3, 1.8, .3, `rgba(223,232,238,${.8 - k * .2})`); }
    C.band(g, 0, 98.4, 200, 6, 'bead', { a: '#8e1f33' }); C.merlons(g, 0, 200, 24, 22, '#d9a44a', { in: '#2a7f8a' }); C.band(g, 0, 24, 200, 20, 'rosette', {});
  }
  function ring(g) {
    for (const s of STONES) { const p = P(s.d); g.fillStyle = ['#efe2c6', TEAL][s.i % 2]; g.fill(p); ink(g, p, GLINE, .9); } g.save(); g.lineJoin = 'round'; for (const d of [INNER, OUTER]) { const p = P(d); g.strokeStyle = GLINE; g.lineWidth = 3.4; g.stroke(p); g.strokeStyle = gilt(); g.lineWidth = 2; g.stroke(p); } g.restore();
    paint(g, KEY, WHITE, 1.4); paint(g, 'M100 113 L104 119.5 L100 126 L96 119.5Z', '#c2472f', .8);
  }
  function word(g, pos) { // the band with the word, in glazed brick
    const R = rng(177 + pos), w = gridOf(ORDER[pos]), off = Math.round((45 - w[0].length) / 2), S = 4.4, blue = [LAPIS, '#263b8a', '#1f3176']; g.fillStyle = '#141f55'; g.fillRect(0, 44, 200, 55);
    for (let j = 0; j < 12; j++) for (let i = 0; i < 45; i++) { const on = j > 0 && w[j - 1] && w[j - 1][i - off] === '#', d = Math.abs(i - (i < 22 ? 5 : 39)) + Math.abs(j - 6), orn = off > 9 && (d === 4 || d === 0); g.fillStyle = on ? WHITE : orn ? (d ? '#3f9a92' : GOLD) : blue[(R() * 3) | 0]; g.fillRect(1.2 + i * S, 45.4 + j * S, S - .5, S - .5); }
  }
  // the pieces it is laid from: x, y, w, h, order, and an outline for the stones of the ring
  const PIECES = (() => {
    const R = rng(78), out = [], put = (x, y, w, h, o, d) => out.push({ x, y, w, h, o, p: d ? new Path2D(d) : null }); put(0, 286, 62, BAYP - 286, 0); put(138, 286, 62, BAYP - 286, .02);
    for (let r = 0; r < ROWS; r++) { const y = BAYH - (r + 1) * RH, up = r / ROWS; if (y > 288) continue; for (let i = -1; i < 12; i++) { const a = Math.max(0, i * BW + (r % 2) * BW / 2), b = Math.min(200, (i + 1) * BW + (r % 2) * BW / 2); if (b - a > 1 && !(y > 206 && a >= 28 && b <= 172)) put(a, y, b - a, RH, (y > 200 ? up * .62 : .5 + up * .3) + R() * .02); } }
    for (const s of STONES) { const n = s.d.match(/[\d.]+/g).map(Number), X = n.filter((_, i) => !(i % 2)), Y = n.filter((_, i) => i % 2), x = Math.min(...X) - 2, y = Math.min(...Y) - 2; put(x, y, Math.max(...X) + 2 - x, Math.max(...Y) + 2 - y, .34 + s.i / 13 * .3, s.d); } put(90, 107, 20, 26, .68, KEY);
    for (let i = 0; i < 25; i++) put(i * 8, 98.4, 8, 6, .775 + R() * .01); for (let j = 0; j < 12; j++) for (let i = 0; i < 45; i++) put(i ? 1 + i * 4.4 : 0, 44 + (j ? 1.2 + j * 4.4 : 0), i && i < 44 ? 4.4 : 5.6, j && j < 11 ? 4.4 : 5.6, .8 + (1 - i / 45) * .12);
    for (let i = 0; i < 9; i++) { put(i * 200 / 9, 24, 200 / 9, 20, .925 + (1 - i / 9) * .03); put(i * 200 / 9, 0, 200 / 9, 24, .955 + (1 - i / 9) * .035); } return out.sort((a, b) => a.o - b.o);
  })();
  const BAYS = ORDER.map(() => ({ full: null, k: 1 })); let plain = null, bare = null; // finished bays; the last one without its ring, for the builders
  function bays() {
    const k = bayRes(), at = (c) => { const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); return g; }, was = Craft.res; Craft.res = k; bare = sheet(200 * k, BAYP * k); wall(at(bare)); const whole = sheet(200 * k, BAYP * k), h = whole.getContext('2d'); h.drawImage(bare, 0, 0); ring(at(whole)); Craft.res = was;
    plain = sheet(200 * k, BAYP * k); plain.getContext('2d').drawImage(whole, 0, 0); { const q = at(plain), R = rng(79); q.fillStyle = JOINT; q.fillRect(0, 44, 200, 54.6); for (let r = 0; r < 6; r++) for (let i = -1; i < 12; i++) { const n = (i * 2 + r % 2 + 24) % 8; q.fillStyle = (n < 4 ? n : 8 - n) === r ? TEAL : CLAY[(R() * 5) | 0]; q.fillRect(i * BW + (r % 2) * BW / 2 + .5, 44.5 + r * 9.07, BW - 1, 8.07); } } // the old bridge has a zigzag of blue bricks where the new one has its words
    BAYS.forEach((b, i) => { b.k = k; b.full = sheet(200 * k, BAYP * k); b.full.getContext('2d').drawImage(whole, 0, 0); word(at(b.full), i); });
  }
  function lay(g, src, k, q, drop, flat) { // flat: straight into the finished bay, pixel by pixel; else as it falls
    const x = Math.round(q.x * k), y = Math.round(q.y * k), w = Math.round((q.x + q.w) * k) - x, h = Math.round((q.y + q.h) * k) - y; if (w < 1 || h < 1) return; g.save(); if (flat) g.setTransform(k, 0, 0, k, 0, 0); else g.translate(0, drop); if (q.p) g.clip(q.p); if (flat) { g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(src, x, y, w, h, x, y, w, h); } else g.drawImage(src, x, y, w, h, q.x, q.y, q.w, q.h); g.restore();
  }

  /* ---------- the river: couplets of the poem, moving like water ---------- */
  const RIVER = [ // the two halves of each couplet; the one about Khargah follows Khaleghi-Motlagh's edition, the others Ganjoor's copy
    ['که ما بازگردیم و آن پل به جای', 'بماند به دانایی رهنمای'], ['دو کشور بدین آشتی شاد گشت', 'دل شاه چون تیغ پولاد گشت'], ['چه باید همی خیره خون ریختن', 'چنین دل به کین اندر آویختن'], ['ترا آشتی بهتر آید ز جنگ', 'فراخی مکن بر دل خویش تنگ'], ['ز خرگاه تا ماورالنهر بر', 'که جیحون میانجی‌ست اندر گذر'],
    ['بیا تا همه دست نیکی بریم', 'جهان جهان را به بد نسپریم'], ['به پیش جهاندار پیمان کنیم', 'دل از جنگ جستن پشیمان کنیم'], ['ازین پس به خیره مریزید خون', 'که بخت جفاپیشگان شد نگون'], ['همه مهر جویید و افسون کنید', 'ز تن آلت جنگ بیرون کنید'], ['کنون روز دادست بیداد شد', 'سران را سر از کشتن آزاد شد']];
  const LINES = []; // y in world units, size, which couplet
  for (let i = 0, y = WATER + 66, s = 21; i < 16; i++) { LINES.push({ y, s, v: i % RIVER.length, sp: 5 + i * 1.6, ph: i * 1.7 }); y += s * 2.05; s *= 1.13; }

  /* ---------- the pictures ---------- */
  const pics = {}, load = (key, name) => new Promise((done) => { const im = new Image(); im.decoding = 'async'; im.onload = () => { pics[key] = { im, t: now, a: still ? 1 : 0 }; wake(); done(); }; im.onerror = () => done(); im.src = 'art/' + name + '.webp'; });
  let size0 = ''; function fetchAll() { const s = baseZoom() * dpr > .9 || vw > 900 ? '' : '-s'; if (size0 === s && pics.ink) return; size0 = s; load('ink', 'world-ink' + s).then(() => load('color', 'world' + s)).then(() => Promise.all([load('crowd', 'crowd'), load('crest', 'crest'), load('simorgh', 'simorgh' + s)])); }
  const NEAR = [250, 880, 2100, 480]; let near = 0; function fetchNear() { if (near) return; near = 1; load('inkNear', 'world-ink-near'); load('colorNear', 'world-near'); } // a sharper strip of both pictures for the close-ups of the arches

  /* ---------- drawing the frame ---------- */
  let cv, cx2d, vw = 0, vh = 0, dpr = 1, ready = false, still = false, awake = true, raf = 0, last = 0, now = 0, paper = null, frame = null;
  const cam = { x: 1300, y: 1060, z: .6 }, goal = { x: 1300, y: 1060, z: .6 };
  const built = Array(7).fill(0); // how far each strip has its color back, 0 to 1
  let hero = null, job = null, walkers = [], sway = null, glow = Array(7).fill(0), crack = Array(7).fill(0);
  const EDGE = 70, ey = (k) => -1100 + k * 42, edge = Array.from({ length: 8 }, (_, i) => { const R = rng(400 + i); return Array.from({ length: EDGE }, (_, k) => Math.sin(k * .5 + i * 2.1) * 12 + Math.sin(k * 1.7 + i) * 6 + (R() - .5) * 10); });
  const bound = (i) => i <= 0 ? -400 : i >= 7 ? W + 400 : X0 + i * BAY;
  const bayRes = () => Math.min(4, Math.max(1.6, baseZoom() * 2.4 * dpr)), baseZoom = () => Math.max(vw / 2000, vh / 1900);

  function strip(l, q) { // a couplet in brown ink and in silver, q dots to the pixel
    const px = l.s * baseZoom() * 1.25, f = `${px * q}px "Noto Nastaliq Urdu", "Noto Naskh Arabic", serif`, m = sheet(1, 1).getContext('2d'); m.font = f;
    const text = RIVER[l.v].join('    '), w = m.measureText(text).width, gap = px * q * 2.4, h = px * q * 3, out = { w: (w + gap) / q, h: h / q };
    for (const [name, col] of [['brown', '#6a4630'], ['silver', '#d5dee6']]) { const c = sheet(w + gap, h), g = c.getContext('2d'); g.font = f; g.direction = 'rtl'; g.textAlign = 'right'; g.fillStyle = col; g.fillText(text, w + gap / 2, h * .6); const x = gap / 4, y = h * .52, r = px * q * .17; g.fillStyle = name === 'silver' ? '#d7ab4c' : '#a8702a'; g.beginPath(); for (let k = 0; k < 16; k++) { const a = k * TAU / 16, s = k % 2 ? r * .5 : r * 1.3; g.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); } g.fill(); out[name] = c; }
    return out;
  }
  function inkLines() { // couplets as strips (a little less sharp on small screens, to save memory)
    const q = dpr * (vw < 900 ? .75 : 1); for (const l of LINES) { l.ink = strip(l, q); l.w = l.ink.w; l.h = l.ink.h; l.fine = null; }
  }
  const sx = (x) => (x - cam.x) * cam.z + focus.x, sy = (y) => (y - cam.y) * cam.z + focus.y, wx = (p) => (p - focus.x) / cam.z + cam.x;
  const focus = { x: 0, y: 0 }, focusGoal = { x: 0, y: 0 };

  /* what is in color: finished neighbors are joined, so no seam shows between them */
  function strips() {
    const out = [];
    for (let i = 0; i < 7; i++) {
      if (built[i] <= 0) continue;
      if (built[i] < 1) { const a = Math.max(-60, bound(i)), b = Math.min(W + 60, bound(i + 1)), c = X0 + (i + .5) * BAY, e = ease(built[i]); out.push([c + (a - c) * e, c + (b - c) * e, i, i + 1]); continue; }
      const l = out[out.length - 1]; if (l && l[3] === i && built[i - 1] >= 1) { l[1] = bound(i + 1); l[3] = i + 1; } else out.push([bound(i), bound(i + 1), i, i + 1]);
    }
    return out;
  }
  let lit = [0, 0], litTo = [0, 0]; // the two banks can have their colors back before the bridge has
  const side = (x, i) => edge[i].map((v, k) => [sx(x + v), sy(ey(k))]);
  const bankX = (k) => { const far = k ? W + 60 : -60; return far + ((k ? X0 + 7 * BAY - 36 : X0 + 36) - far) * ease(lit[k]); };
  function region(a, b) { const p = new Path2D(); for (const [x, y] of a) p.lineTo(x, y); p.lineTo(a[a.length - 1][0], vh + 10); p.lineTo(b[b.length - 1][0], vh + 10); for (let k = b.length - 1; k >= 0; k--) p.lineTo(...b[k]); p.closePath(); return p; } // all parts run the same way round, or they would cancel each other where they meet
  const bankPath = (k) => { const L = side(bankX(k), k ? 7 : 0), far = L.map(([, y]) => [k ? vw + 12 : -12, y]); return k ? region(L, far) : region(far, L); }, stripPath = ([a, b, ea, eb]) => region(side(a, ea), side(b, eb));
  function seam(g, x, i) { // where color meets paper: one gold line
    const p = new Path2D(); let l = null; for (const q of side(x, i)) { if (l) p.quadraticCurveTo(l[0], l[1], (l[0] + q[0]) / 2, (l[1] + q[1]) / 2); else p.moveTo(...q); l = q; } g.strokeStyle = 'rgba(70,40,20,.55)'; g.lineWidth = 3.4; g.stroke(p); g.strokeStyle = '#cda246'; g.lineWidth = 2; g.stroke(p);
  }
  const windowD = (x, w, top, foot) => { const l = x - w / 2, r = x + w / 2, s = top + w * .66; return `M${l} ${foot} L${l} ${s} C${l} ${s - w * .36} ${l + w * .24} ${top + w * .17} ${x} ${top} C${r - w * .24} ${top + w * .17} ${r} ${s - w * .36} ${r} ${s} L${r} ${foot}`; }; // the pointed window of light on the title page
  function border() { // its frame: gold and lapis with rosettes, and the fine blue lines of the illuminators
    const key = [hero.w, hero.top, vh, dpr].map((v) => v.toFixed(1)).join(); if (frame && frame.key === key) return frame; const b = Math.min(24, Math.max(15, hero.w * .078)), m = b * 2.6, H = vh - hero.top + m, c = sheet((hero.w + m * 2) * dpr, H * dpr), g = c.getContext('2d'); g.scale(dpr, dpr); const d = windowD(m + hero.w / 2, hero.w, m, H + 30), p = P(d); g.lineJoin = 'miter';
    along(d, b * .92, (x, y, a, i) => { const n = a - Math.PI / 2, l = b * (i % 2 ? 1.62 : 1.14); g.strokeStyle = g.fillStyle = i % 2 ? '#2b3a8f' : '#b03a24'; g.lineWidth = .9; const at = (r, s = 0) => [x + Math.cos(n) * r - Math.sin(n) * s, y + Math.sin(n) * r + Math.cos(n) * s]; g.beginPath(); g.moveTo(...at(b * .5)); g.lineTo(...at(l)); g.stroke(); g.beginPath(); g.arc(...at(l), i % 2 ? 1.9 : 1.4, 0, 7); g.fill(); if (i % 2) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(...at(b * .8)); g.quadraticCurveTo(...at(b * .92, s * 3.6), ...at(b * 1.16, s * 3)); g.stroke(); } }, .5);
    for (const [col, w] of [[GLINE, b + 3.4], [0, b + 2], [GLINE, b - 1.6], [LAPIS, b - 2.8]]) { g.strokeStyle = col || gilt(); g.lineWidth = w; g.stroke(p); } along(d, b * .92, (x, y, a, i) => { if (i % 2) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = GOLD; g.beginPath(); g.moveTo(-b * .2, 0); g.lineTo(0, -b * .13); g.lineTo(b * .2, 0); g.lineTo(0, b * .13); g.fill(); g.restore(); } else Craft.petals(g, x, y, b * .34, 10, WHITE, '#c2472f'); }, .5);
    frame = { key, c, m, H }; return frame;
  }

  function page(g, z, kind) { // one of the two pictures; what lies above and below it goes on as paper, sky or water
    const pic = pics[kind], top = sy(Y0), low = sy(Y0 + PH), a = pic ? pic.a : 0;
    if (kind === 'ink' && (a < 1 || top > 0 || low < vh)) { paper = paper || Craft.paper(); g.save(); g.translate(sx(0), sy(0)); g.scale(z, z); g.fillStyle = paper; const from = -sy(0) / z, to = (vh - sy(0)) / z, X = -sx(0) / z; if (a < 1) g.fillRect(X, from, vw / z, to - from); else { if (top > 0) g.fillRect(X, from, vw / z, Y0 - from + 1); if (low < vh) g.fillRect(X, Y0 + PH - 1, vw / z, to - Y0 - PH + 1); } g.restore(); }
    if (kind === 'color') { if (a < 1) { g.fillStyle = '#dcb866'; g.fillRect(0, 0, vw, vh); } if (low < vh) { g.fillStyle = '#2f3a4b'; g.fillRect(0, low - 1, vw, vh - low + 1); } if (pic && top > 0) { const h = 110, sh = h / PH * pic.im.height; for (let n = 0, y = top; y > 0 && n < 16; n++, y -= h * z) { g.save(); g.translate(0, n % 2 ? y - h * z : y); g.scale(1, n % 2 ? 1 : -1); g.drawImage(pic.im, 0, 0, pic.im.width, sh, sx(0), 0, W * z, h * z + .6); g.restore(); } } }
    if (pic) { g.save(); g.globalAlpha *= a; g.drawImage(pic.im, sx(0), top, W * z, PH * z); g.restore(); closer(g, z, kind, a); }
  }
  function closer(g, z, kind, a = 1) { const c = pics[kind + 'Near'], v = c && Math.min(1, (z * dpr - 1.12) / .16) * c.a * a; if (v > .01) { g.save(); g.globalAlpha *= v; g.drawImage(c.im, sx(NEAR[0]), sy(NEAR[1]), NEAR[2] * z, NEAR[3] * z); g.restore(); } }
  const CROWD = { n: 12, steps: 6, w: 58, h: 114, x: 28, foot: 109 }; // the sheet with those who cross the bridge
  function walker(g, z, p) { // p: x, who, f (1: to the right), s: the way walked so far
    const c = pics.crowd; if (!c) return; const w = c.im.width / CROWD.n, h = c.im.height / CROWD.steps, step = ((Math.floor(p.s / 25 * CROWD.steps) % CROWD.steps) + CROWD.steps) % CROWD.steps; g.save(); g.translate(sx(p.x), sy(DECK)); g.scale(z * p.f, z); g.drawImage(c.im, p.who * w, step * h, w, h, -CROWD.x, -CROWD.foot, CROWD.w, CROWD.h); g.restore();
  }
  const FRUIT = [0, 2, 4, 6, 8, 9], BRICK = [1, 3, 5, 7, 10, 11], person = (R, x) => { const right = R() < .5, L = right ? FRUIT : BRICK; return { x, who: L[(R() * L.length) | 0], f: right ? 1 : -1, v: .015 + R() * .009, s: R() * 25 }; }; // fruit goes to the Kiln Bank, bricks to the Orchard Bank
  const PASSERS = (() => { const R = rng(906); return Array.from({ length: 34 }, (_, i) => person(R, 560 + i * 44 + R() * 16)); })();
  const tread = (list, dt) => { for (const w of list) { w.x += w.f * w.v * dt; w.s += w.v * dt; if (w.x > 2060) w.x = 540; if (w.x < 540) w.x = 2060; } };

  /* ---------- the story of the river: the land in color, its old bridge, how it burned, and the ferry that crosses now ---------- */
  let was = null; // b: the old bridge, w: the people on it, f: the flames, q: how far the picture has burned away, sail: the ferry, bx: where it is
  const PAST = { land: { b: 0, w: 0, f: 0, q: 0 }, old: { b: 1, w: 1, f: 0, q: 0 }, war: { b: 1, w: 0, f: 1, q: 0 }, fire: { b: 1, w: 0, f: 0, q: 1 }, burnt: { b: 1, w: 0, f: 0, q: 1 } };
  const FLAMES = (() => { const R = rng(733), out = []; for (let i = 0; i < 17; i++) out.push([640 + i * 82 + (R() - .5) * 34, .62 + R() * .5 + (1 - Math.abs(i - 8) / 8) * .42, 986 + (i % 3) * 13]); return out.sort((a, b) => a[2] - b[2]); })(), TOOTH = (() => { const R = rng(811); return Array.from({ length: 120 }, () => (R() - .5) * .12); })();
  const SPOTS = { orchardbank: [300, 1258, 1080], kilnbank: [2300, 1258, 1080], island: [1300, 1302, 1200], watergate: [1068, 1290, 1200], claypit: [1486, 1290, 1190], oldbridge: [1300, 1284, 1000] }; // x, the upper edge of its name, the height the storyteller points at
  function scorch(z) { // what is left of the picture while it burns away from the bridge outward
    const q = was.q, a = ease(Math.min(1, q / .4)), far = Math.hypot(vw, vh) * 1.15 * Math.pow(Math.max(0, (q - .2) / .8), 1.7), X = sx(1300), Y = sy(1110);
    const pts = TOOTH.map((o, i) => { const t = -i / TOOTH.length * TAU, w = 1 + .1 * Math.sin(t * 3 + 1) + .07 * Math.sin(t * 5 + 2.4) + .045 * Math.sin(t * 9 + 4) + o; return [X + Math.cos(t) * (760 * z * a + far) * w, Y + Math.sin(t) * (170 * z * a + far) * w]; }), n = pts.length;
    const rim = new Path2D(); rim.moveTo((pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2); pts.forEach((p, i) => { const e = pts[(i + 1) % n]; rim.quadraticCurveTo(p[0], p[1], (p[0] + e[0]) / 2, (p[1] + e[1]) / 2); }); rim.closePath(); const keep = new Path2D(); keep.rect(-20, -20, vw + 40, vh + 40); keep.addPath(rim); return { keep, rim };
  }
  function ferry(g, z) { // its owner and two people who can pay
    const t = still ? 0 : now / 1000; g.save(); g.globalAlpha *= was.boat; g.translate(sx(was.bx), sy(1304)); g.scale(z, z); Stage.boat(g, 0, 0, .36, t, 0); const y = -10 + Math.sin(t * 1.3) * 3.4; for (const [who, x, o] of [['ferry', -44, { near: [92, 30, 1, 'open'] }], ['kilnman', 8, {}], ['orchwoman', 46, { flip: true }]]) Folk.draw(g, Cast[who], Object.assign({ x, y, s: .27, a: 1, shadow: 0 }, o), t); Stage.boat(g, 0, 0, .36, t, 1); g.restore();
  }
  function past(g, z) {
    const s = was, all = s.q <= 0, any = s.q < 1, out = !all && any ? scorch(z) : null; if (!all) page(g, z, 'ink');
    if (any) { g.save(); if (out) g.clip(out.keep); page(g, z, 'color'); if (s.b > .01) { g.globalAlpha = s.b; for (let i = 0; i < 7; i++) g.drawImage(plain, sx(X0 + i * BAY), sy(T), BAY * z + .6, BAYP * z); } if (s.w > .01) { g.globalAlpha = s.w; for (const p of PASSERS) if (sx(p.x) > -60 && sx(p.x) < vw + 60) walker(g, z, p); } g.restore(); }
    river(g, z, out && out.keep, all, any, [0, vw]);
    if (out) { g.save(); g.lineJoin = 'round'; for (const [c, w] of [['rgba(46,20,10,.28)', 34], ['rgba(46,20,10,.5)', 18], ['#2b140c', 8], ['#e0661c', 4], ['#ffd977', 1.6]]) { g.strokeStyle = c; g.lineWidth = w; g.stroke(out.rim); } g.restore(); }
    if (s.f > .01) { g.save(); g.globalAlpha = Math.min(1, s.f * 1.4); if (any) { g.save(); if (out) g.clip(out.keep); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#e2a68c'; g.fillRect(0, 0, vw, vh); g.restore(); } for (const [x, k, y] of FLAMES) { g.save(); g.translate(sx(x), sy(y)); g.scale(z, z); Craft.fire(g, 0, 0, k * (.35 + .65 * s.f), still ? 0 : now / 1000 + x); g.restore(); } g.restore(); }
    if (s.boat > .01) ferry(g, z);
  }

  function draw() {
    const g = cx2d, z = cam.z; g.setTransform(dpr, 0, 0, dpr, 0, 0); if (was) { past(g, z); return; }
    const list = strips(), all = built.every((b) => b >= 1), clip = new Path2D(); let any = all; const win = hero && !all ? P(windowD(hero.x, hero.w, hero.top, vh + 30) + 'Z') : null;
    if (!all) { for (const s of list) { clip.addPath(stripPath(s)); any = true; } if (win) { clip.addPath(win); any = true; } else for (const k of [0, 1]) if (lit[k] > .01) { clip.addPath(bankPath(k)); any = true; } }
    const span = win ? [hero.x - hero.w / 2, hero.x + hero.w / 2] : lit[0] > .01 || lit[1] > .01 ? [lit[0] > .01 ? 0 : sx(X0 + 7 * BAY - 20), lit[1] > .01 ? vw : sx(X0 + 20)].map((v, i) => list.length ? (i ? Math.max(v, sx(list[list.length - 1][1] + 30)) : Math.min(v, sx(list[0][0] - 30))) : v) : list.length ? [sx(list[0][0] - 30), sx(list[list.length - 1][1] + 30)] : [0, 0];
    const shift = sway ? Math.sin((now - sway.t) / 55) * 5 * Math.max(0, 1 - (now - sway.t) / 700) : 0;
    if (!all) page(g, z, 'ink');
    if (any) { g.save(); if (!all) g.clip(clip); page(g, z, 'color'); if (all && signed > 0) crest(g, z); if (all) for (const p of walkers) walker(g, z, p); else if (win) for (const p of PASSERS) if (Math.abs(sx(p.x) - hero.x) < hero.w) walker(g, z, p); g.restore(); }
    if (!all && !win) { for (const [a, b, ea, eb] of list) { if (a > 0 && !(ea === 0 && lit[0] > .5)) seam(g, a, ea); if (b < W && !(eb === 7 && lit[1] > .5)) seam(g, b, eb); } for (const k of [0, 1]) if (lit[k] > .01 && !(built[k ? 6 : 0] > .5)) seam(g, bankX(k), k ? 7 : 0); }
    if (win) { g.save(); g.clip(win); for (let i = 0; i < 7; i++) if (sx(X0 + (i + 1) * BAY) > span[0] && sx(X0 + i * BAY) < span[1]) g.drawImage(BAYS[i].full, sx(X0 + i * BAY), sy(T), BAY * z + .6, BAYP * z); g.restore(); }
    for (let i = 0; i < 7; i++) {
      const x = X0 + i * BAY, b = BAYS[i]; if (sx(x + BAY) < -20 || sx(x) > vw + 20) continue;
      const dy = sway ? (sway.i === i ? shift : shift * .3) : 0;
      if (built[i] > 0) { g.drawImage(b.full, sx(x), sy(T) + dy, BAY * z + .6, BAYP * z); g.fillStyle = GLINE; for (const [e, n] of [[x, i - 1], [x + BAY, i + 1]]) if (n >= 0 && n < 7 && !(built[n] > 0)) g.fillRect(sx(e) - .8 * z, sy(T + 22) + dy, 1.6 * z, 294 * z); }
      if (glow[i] > .01) { g.save(); g.globalAlpha = glow[i] * .5; g.fillStyle = '#fff6cf'; g.fillRect(sx(x), sy(T) + dy, BAY * z, (WATER - T) * z); g.restore(); }
      if (crack[i] && built[i] > 0) { g.strokeStyle = '#2b1420'; g.lineJoin = 'round'; g.lineWidth = Math.max(1.4, 2.2 * z); g.beginPath(); for (const [p, q] of [[112, 128], [118, 112], [110, 104], [124, 92], [117, 74], [128, 60], [122, 40], [131, 18]]) g.lineTo(sx(x + p), sy(T + q) + dy); g.stroke(); }
      if (next === i && !job && !built[i]) sign0(g, z, x);
    }
    if (job) work(g, z);
    river(g, z, clip, all, any, span);
    if (win) { const f = border(); g.drawImage(f.c, hero.x - hero.w / 2 - f.m, hero.top - f.m, hero.w + f.m * 2, f.H); simorgh(g); }
  }
  const BIRD = Craft.BIRD;
  function simorgh(g) { // on the title page it flies out of the painted world in the window, over the frame, toward the title
    const c = pics.simorgh; if (!c) return; if (hero.flew !== hero.side) { hero.flew = hero.side; hero.since = now; } const s = hero.side, e = still ? 1 : ease(Math.min(1, (now - hero.since) / 2600)), ph = vw < 900, k = hero.w / 320 * (ph ? .56 : .64) * (.1 + .9 * e), i = still ? 5 : Math.floor(now / BIRD.ms * BIRD.n) % BIRD.n, w = c.im.width / BIRD.cols, h = c.im.height / (BIRD.n / BIRD.cols);
    g.save(); g.globalAlpha = Math.min(c.a, e * 6); g.translate(hero.x + s * hero.w * (.12 - (ph ? .27 : .64) * e), hero.top + hero.w * (.66 - (ph ? .07 : .18) * e) + (still ? 0 : Math.sin(now / 1100) * 5 * e)); g.scale(s * k, k); g.drawImage(c.im, (i % BIRD.cols) * w, Math.floor(i / BIRD.cols) * h, w, h, -BIRD.x, -BIRD.y, BIRD.w, BIRD.h); g.restore();
  }
  function sign0(g, z, x) { // where the next arch goes: the builders' poles and a lamp
    const a = .5 + Math.sin(now / 420) * .5, X = sx(x + 100), Y = sy(T + 122), r = 150 * z, q = g.createRadialGradient(X, Y, 0, X, Y, r); q.addColorStop(0, `rgba(240,158,30,${.62 + a * .22})`); q.addColorStop(.45, `rgba(240,170,50,${.26 + a * .1})`); q.addColorStop(1, 'rgba(240,170,50,0)'); g.fillStyle = q; g.fillRect(X - r, Y - r, r * 2, r * 2);
    g.save(); g.translate(sx(x), sy(T)); g.scale(z, z); for (const k of [44, 156]) { quill(g, [k, 330, k, 190, k, 34], 6.4, 6, 5, GLINE); quill(g, [k, 330, k, 190, k, 34], 4.6, 4.2, 3.4, '#b9804e'); dot(g, k, 32, 5, GLINE); dot(g, k, 32, 4, GOLD); } quill(g, [30, 54, 100, 52, 170, 54], 6, 6, 6, GLINE); quill(g, [30, 54, 100, 52, 170, 54], 4.2, 4.2, 4.2, '#c99261'); for (const k of [44, 156]) for (const j of [-3, 0, 3]) quill(g, [k - 5, 50 + j, k, 53 + j, k + 5, 57 + j], 1, 1.2, 1, '#6a4426');
    g.translate(100, 55); g.scale(1.06, 1.06); Craft.lamp(g, 0, 0, 38, now / 1000, 1); g.restore();
  }
  function crest(g, z) { const c = pics.crest; if (!c) return; const e = ease(signed); g.save(); g.translate(sx(X0 + 3.5 * BAY), sy(T + 34) + (1 - e) * 70 * z); g.scale(z, z); g.globalAlpha = Math.min(1, signed * 3); g.drawImage(c.im, -156, -440, 312, 446); g.restore(); } // the builder's tile: a pavilion over the middle arch, as on the old bridges of Isfahan

  function work(g, z) { // the arch being laid
    const { i, c } = job, x = X0 + i * BAY, p = job.p, b = BAYS[i];
    if (p < 1.12) { // timber under the ring
      const f = p > 1 ? (p - 1) / .12 : 0; g.save(); g.globalAlpha = Math.min(1, p * 9) * (1 - f); g.translate(sx(x), sy(T) + f * 60 * z); g.scale(z, z); g.lineCap = 'round'; g.lineJoin = 'round'; for (const [col, a, w] of [[GLINE, 6.6, 5], ['#c08a58', 4.6, 3]]) { g.strokeStyle = col; g.lineWidth = a; g.beginPath(); for (const q of intrados) g.lineTo(q.x + 4, q.y + 6); for (let n = 60; n >= 0; n--) g.lineTo(196 - intrados[n].x, intrados[n].y + 6); g.stroke(); g.lineWidth = w; g.beginPath(); for (const n of [40, 70, 100, 130, 160]) { g.moveTo(n, 212); g.lineTo(100 + (n - 100) * .62, 147); } g.moveTo(33, 212); g.lineTo(167, 212); g.moveTo(46, 212); g.lineTo(46, 330); g.moveTo(154, 212); g.lineTo(154, 330); g.stroke(); } g.restore();
    }
    const cg = c.getContext('2d'), src = (q) => q.p ? b.full : q.y < 99 && q.y >= 43 ? b.full : bare; while (job.n < PIECES.length && PIECES[job.n].o < p - .05) { const q = PIECES[job.n++]; lay(cg, src(q), b.k, q, 0, 1); }
    g.drawImage(c, sx(x), sy(T), BAY * z, BAYP * z);
    g.save(); g.translate(sx(x), sy(T)); g.scale(z, z); for (let n = job.n; n < PIECES.length && PIECES[n].o < p; n++) { const q = PIECES[n], e = ease((p - q.o) / .05); g.globalAlpha = e; lay(g, src(q), b.k, q, -(1 - e) * 46); } g.restore();
  }

  function river(g, z, clip, all, any, span) { // the verses: brown ink on paper, silver on the water
    const p = new Path2D(), top = sy(WATER); g.save(); // the shore of both banks
    p.moveTo(-10, sy(1342)); p.lineTo(sx(0), sy(1342)); p.bezierCurveTo(sx(200), sy(1340), sx(470), sy(1322), sx(566), sy(1300)); p.quadraticCurveTo(sx(596), sy(1290), sx(600), top); p.lineTo(sx(2000), top); p.quadraticCurveTo(sx(2004), sy(1290), sx(2034), sy(1300)); p.bezierCurveTo(sx(2130), sy(1322), sx(2400), sy(1340), sx(W), sy(1342)); p.lineTo(vw + 10, sy(1342)); p.lineTo(vw + 10, vh + 10); p.lineTo(-10, vh + 10); p.closePath(); g.clip(p);
    if (!all) lines(g, z, 'brown', 0, vw); if (any) { if (!all) { g.clip(clip); page2(g, z); } lines(g, z, 'silver', all ? 0 : Math.max(0, span[0]), all ? vw : Math.min(vw, span[1])); } g.restore();
  }
  const page2 = (g, z) => { const c = pics.color; if (!c) return; const y = sy(WATER), f = (WATER - Y0) / PH; g.save(); g.globalAlpha *= c.a; g.drawImage(c.im, 0, f * c.im.height, c.im.width, (1 - f) * c.im.height, sx(0), y, W * z, (1 - f) * PH * z); g.fillStyle = '#2f3a4b'; g.fillRect(0, sy(Y0 + PH) - 1, vw, vh); g.beginPath(); g.rect(0, y, vw, vh); g.clip(); closer(g, z, 'color'); g.restore(); feet(g, z); }; // the water again, over the brown verses
  function feet(g, z) { const y = WATER - T; for (let i = 0; i < 7; i++) if (was ? was.b > .5 : built[i] > 0 || hero) { const b = BAYS[i]; g.drawImage(was ? plain : b.full, 0, y * b.k, 200 * b.k, (BAYP - y) * b.k, sx(X0 + i * BAY), sy(WATER), BAY * z + .6, (BAYP - y) * z); } }
  function lines(g, z, name, from, to) { // each line in short sheared pieces, so the letters bend like water
    const t = still ? 0 : now / 1000, base = baseZoom(), scale = z / base, step = slow ? 52 : 26;
    for (const l of LINES) {
      const y = sy(l.y), h = l.h * scale; if (y - h > vh || !l.ink) continue;
      const near = goal.z / base; if (near > 1.45 && scale > 1.2 && !l.fine && l.s < 32) l.fine = strip(l, dpr * Math.min(3, near)); const ink = scale > 1.2 && l.fine || l.ink;
      const off = (t * l.sp + l.ph * 160) % l.w, amp = (2.2 + l.s * .09) * scale, f = (px) => { const w = wx(px); return Math.sin(w * .013 + t * .9 + l.ph) * amp + Math.sin(w * .031 - t * .6) * amp * .35; };
      for (let x = from, d = f(from); x < to;) {
        const s = (((wx(x) * base + off) % l.w) + l.w) % l.w, w = Math.max(.75, Math.min(step, (l.w - s) * scale)), e = f(x + w), k = ink[name].width / l.w;
        g.setTransform(dpr, (e - d) / w * dpr, 0, dpr, x * dpr, (y - h * .55 + d) * dpr); g.drawImage(ink[name], s * k, 0, Math.max(1, w / scale * k), ink[name].height, 0, 0, w + .4, h); x += w; d = e;
      }
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  let drawn = 0, lag = 16, slow = false, signed = 0, signing = false, next = -1;
  function tick(ms) {
    raf = 0; const dt = Math.min(60, ms - (last || ms)); let busy = !!job || !!sway || (signing && signed < 1) || (hero && hero.free > ms);
    for (const n of ['x', 'y', 'z']) if (Math.abs(goal[n] - cam[n]) > (n === 'z' ? .0008 : .4)) busy = true;
    if (built.some((b) => b > 0 && b < 1) || lit[0] !== litTo[0] || lit[1] !== litTo[1]) busy = true;
    for (const k in pics) if (pics[k].a < 1) { busy = true; pics[k].a = Math.min(1, pics[k].a + dt / 700); }
    if (!busy && !still && ms - drawn < (slow ? 60 : 30)) { raf = requestAnimationFrame(tick); return; } // moving water needs fewer frames
    if (busy && last) { lag += (ms - last - lag) * .06; if (lag > 48) slow = true; }
    last = ms; now = ms; drawn = ms; const k = still ? 1 : 1 - Math.pow(.0022, dt / 1000);
    for (const n of ['x', 'y', 'z']) cam[n] += (goal[n] - cam[n]) * k;
    for (const n of ['x', 'y']) focus[n] += (focusGoal[n] - focus[n]) * k;
    if (hero) { const lo = hero.lo + hero.w / 2 + 14, hi = hero.hi - hero.w / 2 - 14, mid = (lo + hi) / 2, auto = still ? mid : mid + Math.sin(ms / 2600) * Math.max(0, hi - lo) * .42; hero.x += (Math.min(hi, Math.max(lo, hero.free > ms ? hero.to : auto)) - hero.x) * (still ? 1 : hero.free > ms ? .16 : .06); }
    if (signing && signed < 1) signed = still ? 1 : Math.min(1, signed + dt / 1400);
    if (job) {
      job.p += still ? 2 : dt / job.ms; if (job.tap && job.p < 1 && ms - job.t > 95) { job.t = ms; job.tap(job.p); }
      if (job.p >= 1.12) { const { i, end } = job; job = null; clean1(i, end); }
    }
    for (let i = 0; i < 7; i++) { if (built[i] > 0 && built[i] < 1) built[i] = still ? 1 : Math.min(1, built[i] + dt / 1500); glow[i] *= Math.pow(.05, dt / 1000); }
    for (const k of [0, 1]) if (lit[k] !== litTo[k]) { busy = true; const d = dt / 1500; lit[k] = still ? litTo[k] : lit[k] < litTo[k] ? Math.min(litTo[k], lit[k] + d) : Math.max(litTo[k], lit[k] - d); }
    if (sway && ms - sway.t > 700) sway = null;
    if (was) { const s = was, G = s.to, near = (k, v, d) => { if (s[k] === v) return; busy = true; s[k] = still ? v : s[k] < v ? Math.min(v, s[k] + dt / d) : Math.max(v, s[k] - dt / d); }; near('b', G.b, 1300); near('w', G.w, 900); near('boat', s.sail, 900); near('f', G.q && s.q < .3 && !still ? 1 : G.f, 800); if (G.q && (s.q > 0 || s.f > .9 || still)) near('q', 1, 4600); if (s.boat > 0 && !still) { s.bx += s.dir * dt * .052; if (s.bx > 1890) s.dir = -1; if (s.bx < 710) s.dir = 1; } }
    if (!still) { tread(walkers, dt); if (hero || was && was.w > 0) tread(PASSERS, dt); }
    draw();
    if (awake && (!still || busy)) raf = requestAnimationFrame(tick);
  }
  const wake = () => { if (awake && ready && !raf) { last = 0; raf = requestAnimationFrame(tick); } };
  function clean1(i, end) { built[i] = .02; if (still) built[i] = 1; glow[i] = 1; setTimeout(() => end && end(), still ? 0 : 1300); wake(); }

  function size() {
    const r = cv.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height); if (!w || !h) return false; const d = Math.min(2, window.devicePixelRatio || 1);
    if (w === vw && h === vh && d === dpr) return true; const first = !vw, wide = Math.abs(w - vw) > 2 || Math.abs(h - vh) > 130 || d !== dpr;
    vw = w; vh = h; dpr = d; cv.width = w * d; cv.height = h * d; if (wide || first) { bays(); inkLines(); fetchAll(); } return true;
  }

  return {
    ORDER, RIVER, gridOf, WORDS,
    async init(canvas, { reduced }) {
      cv = canvas; cx2d = cv.getContext('2d'); still = reduced;
      try { await Promise.race([document.fonts.load('40px "Noto Nastaliq Urdu"', 'آشتی'), new Promise((r) => setTimeout(r, 2500))]); } catch { /* the next font is used */ }
      size(); ready = true; focus.x = focusGoal.x = vw / 2; focus.y = focusGoal.y = vh / 2;
      document.fonts.load('40px "Noto Nastaliq Urdu"', 'آشتی').then(() => { inkLines(); wake(); }).catch(() => {});
    },
    resize() { if (ready && size()) wake(); }, repaint() { if (ready) wake(); },
    // free: the part of the screen that no panel covers, in px; view: only this part is seen at all, through the window of the story book
    look(what, free = {}) {
      size(); const l = free.l || 0, t = free.t || 0, r = free.r || 0, b = free.b || 0; focusGoal.x = l + (vw - l - r) / 2; focusGoal.y = t + (vh - t - b) / 2; const base = baseZoom(), fw = vw - l - r, fh = vh - t - b;
      const low = (free.view ? fw : vw) / W; if (what === 'hero') Object.assign(goal, { x: 1300, y: 1092, z: base });
      else if (what === 'land') { const k = Math.max(fw / (fw < 620 ? 1900 : 2560), low); Object.assign(goal, { x: 1300, y: Math.min(1060, 1440 - fh / k / 2), z: k }); }
      else if (what === 'both') Object.assign(goal, { x: 1300, y: 1090, z: Math.max(Math.min(fw / (fw < 620 ? 1700 : 2160), fh / 620), low) });
      else if (what === 'island') Object.assign(goal, { x: 1290, y: 1200, z: Math.max(Math.min(fw / 800, fh / 430), low) });
      else if (what === 'crest') Object.assign(goal, { x: 1300, y: T - 96, z: Math.min(fw / 520, fh / 640, base * 2.4) });
      else if (what === 'all' || what === 'deck') { const k = Math.max(Math.min(fw / (fw < 620 ? 1860 : 1560), fh / (signing ? 860 : 620)), low); Object.assign(goal, { x: 1300, y: signing ? Math.min(1000, 536 + fh / k / 2) : what === 'deck' ? Math.min(1110, T - 150 + fh / k / 2) : 1110, z: k }); } // a signed bridge needs room for its tower; 'deck' never cuts off the people who cross
      else if (what === 'orchard' || what === 'kiln') Object.assign(goal, { x: what === 'orchard' ? 330 : W - 330, y: 1090, z: Math.max(Math.min(fw / 820, fh / 560), low) });
      else Object.assign(goal, { x: X0 + (what + .5) * BAY, y: T + 160, z: Math.min(fw / 330, fh / 400, base * 3) }); if (typeof what === 'number' || ['orchard', 'kiln', 'island'].includes(what)) fetchNear();
      { const p = free.view ? l : 0, q = free.view ? r : 0; goal.x = Math.max((focusGoal.x - p) / goal.z, Math.min(W - (vw - q - focusGoal.x) / goal.z, goal.x)); } if (what === 'hero') { hero = hero || { x: l + (vw - l - r) / 2, to: 0, free: 0 }; hero.side = free.side || 1; hero.lo = l; hero.hi = vw - r; hero.top = Math.max(14, t); hero.w = Math.max(Math.min(150, vw - l - r - 30), Math.min(320, (vw - l - r) * .46)); } else hero = null;
      if (still || !last) { Object.assign(cam, goal); Object.assign(focus, focusGoal); } wake();
    },
    // the time before the war, for the story of the river: 'land', 'old', 'war', 'fire', 'burnt', or nothing for the river as it is in the game
    before(name, boat) {
      if (!name) { if (was) { was = null; wake(); } return; } const to = PAST[name]; if (!was) was = Object.assign({ boat: 0, bx: 760, dir: 1 }, to, name === 'fire' ? { q: 0 } : {}); if (name === 'fire' && was.q >= 1) was.q = 0; if (name === 'burnt' && was.q <= 0) was.q = 1; if (!to.q) was.q = 0; was.to = to; was.sail = boat ? 1 : 0; wake();
    },
    spot(n) { const q = n === 'ferry' ? [was ? was.bx : 1300, 1334, 1280] : SPOTS[n]; return q && { name: [sx(q[0]), sy(q[1])], at: [sx(q[0]), sy(q[2])] }; },
    get hero() { return hero && hero.x ? { x: hero.x, y: sy(1112), w: hero.w } : null; },
    point(x) { if (hero) { hero.to = x; hero.free = now + 2600; wake(); } },
    next(i) { next = i; wake(); }, sign(slowly) { signing = true; if (!slowly) signed = 1; wake(); }, unsign() { signing = false; signed = 0; },
    set(list, cracks = []) { for (let i = 0; i < 7; i++) { built[i] = list[i] ? 1 : 0; crack[i] = cracks[i] ? 1 : 0; } wake(); },
    light(a, b, now) { litTo = [a ? 1 : 0, b ? 1 : 0]; if (now) lit = litTo.slice(); wake(); },
    build(i, tap, end) { const k = BAYS[i].k; job = { i, c: sheet(200 * k, BAYP * k), p: 0, n: 0, ms: 5200, t: 0, tap, end }; wake(); },
    hurry() { if (job) job.p = Math.max(job.p, .97); },
    walk(n) { const R = rng(12); walkers = Array.from({ length: n }, () => person(R, 560 + R() * 1480)); wake(); },
    sway(i) { sway = { i, t: now }; wake(); }, glow(i) { glow[i] = 1; wake(); }, crack(i, on) { crack[i] = on ? 1 : 0; wake(); },
    at(px, py) { const x = wx(px), y = (py - focus.y) / cam.z + cam.y; const bay = x > X0 && x < X0 + 7 * BAY && y > T - 30 && y < WATER + 40 ? Math.floor((x - X0) / BAY) : -1; let verse = -1; if (y > WATER + 40) { let best = 1e9; for (const l of LINES) { const d = Math.abs(l.y - y); if (d < best) { best = d; verse = l.v; } } } return { bay, verse }; },
    bayRect(i) { return { x: (X0 + i * BAY - goal.x) * goal.z + focusGoal.x, y: (T - goal.y) * goal.z + focusGoal.y, w: BAY * goal.z, h: (WATER - T) * goal.z }; }, // where it will be when the view has settled
    sleep(v) { awake = !v; if (awake) wake(); }
  };
})();
