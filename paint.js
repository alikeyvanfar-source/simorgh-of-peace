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
......................
..........#........#..
...................#..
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
  const arc = (o, foot = BAYP + 6) => { const L = intrados.map((p) => [p.x + p.nx * o, p.y + p.ny * o]); L[60][0] = 100; return `M${28 - o} ${foot} L` + [...L, ...L.slice(0, 60).reverse().map(([x, y]) => [200 - x, y])].map(([x, y]) => x.toFixed(2) + ' ' + y.toFixed(2)).join(' L') + ` L${172 + o} ${foot}`; }, HOLE = arc(RING, 206) + ' L172 206 L172 380 L28 380 L28 206Z', INNER = arc(0, 208), OUTER = arc(RING, 206);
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
  function wall(g) { // everything but the ring and what joins two bays; the opening and the piers under it stay empty
    const R = rng(77), C = Craft; g.save(); g.beginPath(); g.rect(0, 0, 200, 206); g.clip(); g.fillStyle = JOINT; g.fillRect(0, 24, 200, 184);
    for (let r = 0; r < ROWS; r++) for (let i = -1; i < 12; i++) { g.fillStyle = CLAY[(R() * 5) | 0]; g.fillRect(i * BW + (r % 2) * BW / 2 + .5, BAYH - (r + 1) * RH + .5, BW - 1, RH - 1); }
    g.restore(); g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fill(P(HOLE)); g.restore();
    C.band(g, 0, 98.4, 200, 6, 'bead', { a: '#8e1f33' }); C.merlons(g, 0, 200, 24, 22, '#d9a44a', { in: '#2a7f8a' }); C.band(g, 0, 24, 200, 20, 'rosette', {});
  }
  /* what joins two bays, or a bay and a tower: the whole pier with its stone foot, and between two arches the star and the two men. a and b: what stands on its left and on its right: 0 nothing, 1 an arch, 2 a tower. raw: only the pier, as long as the arch on it is being laid.
     Zero is the middle of the pier. An open side ends in teeth, every second course half a brick out, so that the next arch can be tied in */
  const joints = {};
  function joint(a, b, raw) {
    const key = `${a}${b}${raw ? 1 : 0}`; if (joints[key]) return joints[key]; const k = BAYS[0].k, w = a > 1 || b > 1 ? 140 : 62, c = sheet(w * 2 * k, BAYP * k), g = c.getContext('2d'), C = Craft, R = rng(91), was = C.res, t = a > 1 ? -1 : b > 1 ? 1 : 0, col = () => CLAY[(R() * 5) | 0]; C.res = k; g.scale(k, k); g.translate(w, BAYH); g.lineJoin = 'round';
    for (let n = 0; n < 17; n++) { const e = n % 2 ? BW / 2 : BW; C.courses(g, t < 0 ? -e : -28, t > 0 ? e : 28, n, n + 1, () => { const f = col(); return !t && n < 9 && (n < 7 || R() < (n < 8 ? .55 : .2)) ? Pen.mix(f, '#2a1712', .5 + R() * .16) : f; }, JOINT); } // the lowest courses are those of the old bridge, dark from the fire
    if (!raw && (a || b)) for (let n = 17; n < ROWS; n++) if (n % 2) C.courses(g, -BW / 2, BW / 2, n, n + 1, col, JOINT); else if (t) C.courses(g, t < 0 ? -BW : 0, t < 0 ? 0 : BW, n, n + 1, col, JOINT);
    if (!raw && !t && a !== b) { const q = a ? 1 : -1; let d = `M0 ${-17 * RH}`; for (let n = 17; n < ROWS; n++) { const x = n % 2 ? q * BW / 2 : 0; d += ` L${x} ${-n * RH} L${x} ${-(n + 1) * RH}`; } ink(g, d + ` L0 ${-ROWS * RH} L0 -324`, GLINE, 1.3); }
    if (!raw && a && b) { C.star(g, 0, 146 - BAYH, 18, 8); g.fillStyle = LAPIS; g.fill(); g.strokeStyle = GLINE; g.lineWidth = 2.6; g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 1.4; g.stroke(); C.petals(g, 0, 146 - BAYH, 10.5, 8, WHITE, '#c2472f'); C.box(g, -28, 214 - BAYH, 56, 76, '#2f7f86', GLINE, 1.4); envoy(g, 0, 288 - BAYH, 73, 1, 0); envoy(g, 0, 288 - BAYH, 73, -1, 1); g.strokeStyle = GOLD; g.lineWidth = 1.8; g.strokeRect(-26.5, 215.5 - BAYH, 53, 73); }
    for (const q of [-1, 1]) if (q !== t) for (const [e, f] of [[3.4, GLINE], [2, gilt()]]) { g.strokeStyle = f; g.lineWidth = e; g.beginPath(); g.moveTo(q * 28, 206 - BAYH); g.lineTo(q * 28, -30); g.stroke(); }
    C.box(g, t < 0 ? 0 : -31.5, 205 - BAYH, t ? 31.5 : 63, 6, '#e6d7b8', GLINE, 1.1); g.translate(t * 26, 0); if (t) { const d = P('M-70 2 L-55 -30 Q0 -58 55 -30 L70 2Z'); g.globalCompositeOperation = 'destination-out'; g.fill(d); g.lineWidth = 1.6; g.stroke(d); } else C.foot(g, 56); C.res = was; return joints[key] = { c, w };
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
    const R = rng(78), out = [], put = (x, y, w, h, o, d) => out.push({ x, y, w, h, o, p: d ? new Path2D(d) : null });
    for (let r = 0; r < ROWS; r++) { const y = BAYH - (r + 1) * RH, up = r / ROWS; if (y > 205) continue; for (let i = -1; i < 12; i++) { const a = Math.max(0, i * BW + (r % 2) * BW / 2), b = Math.min(200, (i + 1) * BW + (r % 2) * BW / 2); if (b - a > 1 && !(y > 206 && a >= 28 && b <= 172)) put(a, y, b - a, RH, (y > 200 ? up * .62 : .5 + up * .3) + R() * .02); } }
    for (const s of STONES) { const n = s.d.match(/[\d.]+/g).map(Number), X = n.filter((_, i) => !(i % 2)), Y = n.filter((_, i) => i % 2), x = Math.min(...X) - 2, y = Math.min(...Y) - 2; put(x, y, Math.max(...X) + 2 - x, Math.max(...Y) + 2 - y, .34 + s.i / 13 * .3, s.d); } put(90, 107, 20, 26, .68, KEY);
    for (let i = 0; i < 25; i++) put(i * 8, 98.4, 8, 6, .775 + R() * .01); for (let j = 0; j < 12; j++) for (let i = 0; i < 45; i++) put(i ? 1 + i * 4.4 : 0, 44 + (j ? 1.2 + j * 4.4 : 0), i && i < 44 ? 4.4 : 5.6, j && j < 11 ? 4.4 : 5.6, .8 + (1 - i / 45) * .12);
    for (let i = 0; i < 9; i++) { put(i * 200 / 9, 24, 200 / 9, 20, .925 + (1 - i / 9) * .03); put(i * 200 / 9, 0, 200 / 9, 24, .955 + (1 - i / 9) * .035); } return out.sort((a, b) => a.o - b.o);
  })();
  const BAYS = ORDER.map(() => ({ full: null, k: 1 })); let bare = null; // finished bays; the last one without its ring, for the builders
  function bays() {
    const k = bayRes(), at = (c) => { const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); return g; }, was = Craft.res; Craft.res = k; bare = sheet(200 * k, BAYP * k); wall(at(bare)); const whole = sheet(200 * k, BAYP * k), h = whole.getContext('2d'); h.drawImage(bare, 0, 0); ring(at(whole)); Craft.res = was;
    for (const n in joints) delete joints[n]; old = null; stumps = null; BAYS.forEach((b, i) => { b.k = k; b.full = sheet(200 * k, BAYP * k); b.full.getContext('2d').drawImage(whole, 0, 0); word(at(b.full), i); });
  }
  /* ---------- the old bridge: six plain piers of brick, and on them a roadway of wood. That is why it could burn. Painted once, when the story needs it ---------- */
  const WOOD = ['#b98450', '#c79560', '#ae7a48', '#cfa06c', '#bd8a56'], WLINE = '#4a2c16', SPAN = [590, 928, 1420, 404]; let old = null, stumps = null; // SPAN: x, y, w, h of its sheets
  const spar = (g, x0, y0, x1, y1, w, f = WOOD[0]) => { g.lineCap = 'butt'; for (const [c, e] of [[WLINE, w + 2.2], [f, w]]) { g.strokeStyle = c; g.lineWidth = e; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); } };
  function oldBridge() { // back: what lies behind the people; rail: the railing before them
    if (old) return old; const k = Math.min(2, Math.max(1, baseZoom() * dpr * 1.6)), C = Craft, R = rng(58), was = C.res, make = (f) => { const c = sheet(SPAN[2] * k, SPAN[3] * k), g = c.getContext('2d'); g.scale(k, k); g.translate(-SPAN[0], -SPAN[1]); g.lineJoin = 'round'; f(g); return c; }, E = X0 + 7 * BAY; C.res = k;
    const rail = (g, y, l) => { for (let x = X0 + 14; x < E; x += 48.6) C.box(g, x - 2, y - 2, 4, l + 2, WOOD[2], WLINE, 1); C.box(g, X0, y - 3, E - X0, 4.6, WOOD[1], WLINE, 1); C.box(g, X0, y + 9, E - X0, 3, WOOD[0], WLINE, .9); };
    old = { back: make((g) => {
      for (let i = 1; i < 7; i++) { g.save(); g.translate(X0 + i * BAY, T + BAYH); C.pier(g, R, -284); C.foot(g, 56); g.restore(); }
      for (let i = 0; i < 7; i++) { const a = X0 + i * BAY + (i ? 28 : 0), b = X0 + (i + 1) * BAY - (i < 6 ? 28 : 0), d = (b - a) * .33; spar(g, a - 2, 1154, a + d, 1008, 8, WOOD[2]); spar(g, b + 2, 1154, b - d, 1008, 8, WOOD[2]); C.box(g, a + d - 8, 1006, b - a - d * 2 + 16, 8.6, WOOD[4], WLINE, 1.1); } // struts and a straining beam under every span
      rail(g, 947, 22); for (let x = X0; x < E; x += 10) C.box(g, x, 967, 10, 15, WOOD[(R() * 5) | 0], thin(WLINE, .75), .8); for (let x = X0; x < E; x += 10) C.box(g, x, 982, 10, 5.4, Pen.mix(WOOD[(R() * 5) | 0], WLINE, .22), WLINE, .9);
      for (const [y, o] of [[987, 0], [996.6, 70]]) { C.box(g, X0, y, E - X0, 9.6, WOOD[o ? 2 : 0], WLINE, 1.2); for (let x = X0 + 100 + o; x < E; x += BAY) ink(g, `M${x - 6} ${y} L${x + 6} ${y + 9.6}`, WLINE, 1.2); for (let i = 0; i < 34; i++) { const x = X0 + 10 + i * 41 + R() * 14; quill(g, [x, y + 3 + R() * 4, x + 11, y + 3 + R() * 4, x + 24, y + 3 + R() * 4], .2, .9, .2, '#6a4426'); } }
      for (let i = 1; i < 7; i++) { const x = X0 + i * BAY; paint(g, `M${x - 50} 1006 L${x + 50} 1006 L${x + 38} 1015 L${x - 38} 1015Z`, WOOD[4], 1.2, WLINE); for (const q of [-20, 20]) dot(g, x + q, 1010, 1.7, WLINE); } // a short beam on every pier
    }), rail: make((g) => rail(g, 957, 31)) }; C.res = was; return old;
  }
  const onto = (g, z, c) => g.drawImage(c, sx(SPAN[0]), sy(SPAN[1]), SPAN[2] * z, SPAN[3] * z);
  /* what is left of it: one black pier after the other, until a new one stands in its place. 0-5 just burned, 6-11 later, when grass grows on them */
  const STUMP = [62, 312]; // half its width, and how high it is
  function stump(g, z, n, grown = 1) {
    if (!stumps) { const k = Math.min(3, Math.max(1.2, bayRes())), was = Craft.res; Craft.res = k; stumps = Array.from({ length: 12 }, (_, i) => { const c = sheet(STUMP[0] * 2 * k, STUMP[1] * k), h = c.getContext('2d'); h.scale(k, k); h.translate(STUMP[0], STUMP[1] - 26); Craft.stump(h, i % 6, { fresh: i < 6 }); return c; }); Craft.res = was; }
    const X = sx(X0 + (n + 1) * BAY - STUMP[0]), w = STUMP[0] * 2 * z; if (X > vw || X + w < 0) return; for (const [i, a] of [[n, grown < 1 ? 1 : 0], [n + 6, grown]]) if (a > .01) { g.save(); g.globalAlpha *= a; g.drawImage(stumps[i], X, sy(T + BAYH + 26 - STUMP[1]), w, STUMP[1] * z); g.restore(); }
  }
  function timber(g, i) { // the wooden arch on which a new one is laid; it rests in holes in the two piers next to it, so nothing stands in the river. In the coordinates of bay i
    const l = i ? 11 : -9, r = i < 6 ? 189 : 209, e = i ? 28 : 0, f = i < 6 ? 172 : 200; for (const x of [i ? 9 : -12, i < 6 ? 177 : 197]) for (const [y, h] of [[205, 15], [254, 13]]) Craft.box(g, x, y, 14, h, '#1c0f0c', GLINE, 1); g.lineJoin = 'round'; g.lineCap = 'butt';
    for (const [col, a] of [[GLINE, 2.2], ['#b9804e', 0]]) { g.strokeStyle = col; g.lineWidth = 5 + a; g.beginPath(); g.moveTo(e - 8, 262); g.lineTo(e + 32, 215); g.moveTo(f + 8, 262); g.lineTo(f - 32, 215); g.stroke(); g.lineWidth = 3.6 + a; g.beginPath(); for (const n of [46, 73, 127, 154]) { g.moveTo(n, 212); g.lineTo(100 + (n - 100) * .62, n === 46 || n === 154 ? 160 : 146); } g.moveTo(100, 212); g.lineTo(100, 134); g.stroke(); g.lineWidth = 7 + a; g.beginPath(); g.moveTo(l, 212); g.lineTo(r, 212); g.stroke(); }
    for (const [col, a] of [[GLINE, 7], ['#c99261', 4.8]]) { g.strokeStyle = col; g.lineWidth = a; g.beginPath(); for (const q of intrados) g.lineTo(q.x + 5, q.y + 7); for (let n = 60; n >= 0; n--) g.lineTo(195 - intrados[n].x, intrados[n].y + 7); g.stroke(); }
    g.lineWidth = 1.1; g.strokeStyle = GLINE; g.fillStyle = '#d9ae7c'; for (let n = 3; n < 60; n += 5) for (const m of [0, 1]) { const p = intrados[n], q = (x, y) => m ? [200 - x, y] : [x, y], u = [p.ny, -p.nx]; g.beginPath(); for (const [o, v] of [[-.4, -2.6], [-.4, 2.6], [-3.6, 2.6], [-3.6, -2.6]]) g.lineTo(...q(p.x + p.nx * o + u[0] * v, p.y + p.ny * o + u[1] * v)); g.closePath(); g.fill(); g.stroke(); } // the boards that carry the stones
    for (const [x, y] of [[100, 212], [46, 212], [154, 212], [100, 142]]) { dot(g, x, y, 1.9, GLINE); }
  }
  let wood = null; function timbered(g, i) { // the timber as a picture, drawn once for the bay whose turn it is
    const k = bayRes(); if (!wood || wood.i !== i || wood.k !== k) { const c = wood && wood.k === k ? wood.c : sheet(240 * k, 216 * k), h = c.getContext('2d'), was = Craft.res; Craft.res = k; h.setTransform(1, 0, 0, 1, 0, 0); h.clearRect(0, 0, c.width, c.height); h.setTransform(k, 0, 0, k, 20 * k, -60 * k); timber(h, i); Craft.res = was; wood = { i, k, c }; }
    g.drawImage(wood.c, -20, 60, 240, 216);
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
  const focus = { x: 0, y: 0 }, focusGoal = { x: 0, y: 0 }; let floor = 1e9; // where the tiles of the page below begin

  /* what is in color: finished neighbors are joined, so no seam shows between them */
  function strips() { // [from, to, the wavy edge on its left, on its right, 1: color goes on to the left, 1: to the right]. Where color goes on there is no gold line
    const out = [], lap = 60, on = (n, v) => n >= 0 && n < 7 && (v ? built[n] >= 1 : built[n] > 0) ? 1 : 0;
    for (let i = 0; i < 7; i++) {
      if (built[i] <= 0) continue;
      if (built[i] < 1) { // the color comes over from the arches that stand beside it; if there is none, it spreads from the middle of the new one
        const a = Math.max(-60, bound(i)), b = Math.min(W + 60, bound(i + 1)), c = X0 + (i + .5) * BAY, e = ease(built[i]), l = on(i - 1, 1), r = on(i + 1, 1);
        if (l && r) out.push([a - lap, a + (c + lap / 2 - a) * e, i, i + 1, 1, 0], [b + (c - lap / 2 - b) * e, b + lap, i, i + 1, 0, 1]); else if (l) out.push([a - lap, a + (b - a) * e, i, i + 1, 1, 0]); else if (r) out.push([b + (a - b) * e, b + lap, i, i + 1, 0, 1]); else out.push([c + (a - c) * e, c + (b - c) * e, i, i + 1, 0, 0]); continue;
      }
      const l = out[out.length - 1]; if (l && l[3] === i && on(i - 1, 1)) { l[1] = bound(i + 1); l[3] = i + 1; l[5] = on(i + 1); } else out.push([bound(i), bound(i + 1), i, i + 1, on(i - 1), on(i + 1)]);
    }
    return out;
  }
  let lit = [0, 0], litTo = [0, 0]; // the two banks can have their colors back before the bridge has
  const hold = (y) => { const t = (a, b) => { const v = Math.min(1, Math.max(0, (y - a) / (b - a))); return v * v * (3 - 2 * v); }; return t(T - 70, T - 14) * (1 - t(1308, 1370)); }; // 1 where the bridge stands
  const side = (x, i, d = 0) => d ? round(line0(x, i, d), x, d) : line0(x, i, 0), UNDER = [[1299, 8], [1303, 41], [1309, 47], [1322, 48], [1336, 46], [1351, 36]];
  function round(L, x, d) { // round the foot of the last pier that stands: the seam runs behind the stone and comes out below it, so that its whole width stands in colored water. UNDER: y, and how far from the middle of the pier
    const m = Math.round((x - X0) / BAY), n = Math.max(0, 1 - Math.abs(x - X0 - m * BAY) / 24), k = L.findIndex(([, y]) => y > sy(1296)); if (m < 1 || m > 6 || n <= 0 || k < 1) return L; const a = L[k - 1], b = L[k], M = UNDER.map(([y, o]) => { const Y = sy(y), t = Math.min(1, Math.max(0, (Y - a[1]) / (b[1] - a[1]))), q = a[0] + (b[0] - a[0]) * t; return [q + (sx(X0 + m * BAY + d * o) - q) * n, Y]; }); return [...L.slice(0, k), ...M, ...L.slice(k + 1)];
  }
  const line0 = (x, i, d) => edge[i].map((v, k) => { const h = d ? hold(ey(k)) : 0; return [sx(x + v * (1 - h) - d * (13 + v * .25) * h), sy(ey(k))]; }); // d: on which side of it the paper lies; along the bridge the seam hides behind the last pier that stands
  const bankX = (k) => { const far = k ? W + 60 : -60; return far + ((k ? X0 + 7 * BAY - 132 : X0 + 132) - far) * ease(lit[k]); };
  function region(a, b) { const p = new Path2D(); for (const [x, y] of a) p.lineTo(x, y); p.lineTo(a[a.length - 1][0], vh + 10); p.lineTo(b[b.length - 1][0], vh + 10); for (let k = b.length - 1; k >= 0; k--) p.lineTo(...b[k]); p.closePath(); return p; } // all parts run the same way round, or they would cancel each other where they meet
  const bankPath = (k) => { const L = side(bankX(k), k ? 7 : 0), far = L.map(([, y]) => [k ? vw + 12 : -12, y]); return k ? region(L, far) : region(far, L); }, stripPath = ([a, b, ea, eb]) => region(side(a, ea, -1), side(b, eb, 1));
  function seam(g, x, i, d, o) { // where color meets paper: one gold line. o: the color that comes from the other side; where it has arrived there is no line any more
    if (o) { const q = stripPath(o); q.rect(-10, -10, vw + 20, vh + 20); g.save(); g.clip(q, 'evenodd'); seam(g, x, i, d); g.restore(); return; }
    const p = new Path2D(); let l = null; for (const q of side(x, i, d)) { if (l) p.quadraticCurveTo(l[0], l[1], (l[0] + q[0]) / 2, (l[1] + q[1]) / 2); else p.moveTo(...q); l = q; } g.strokeStyle = 'rgba(70,40,20,.55)'; g.lineWidth = 3.4; g.stroke(p); g.strokeStyle = '#cda246'; g.lineWidth = 2; g.stroke(p);
  }
  const windowD = (x, w, top, foot) => { const l = x - w / 2, r = x + w / 2, s = top + w * .66; return `M${l} ${foot} L${l} ${s} C${l} ${s - w * .36} ${l + w * .24} ${top + w * .17} ${x} ${top} C${r - w * .24} ${top + w * .17} ${r} ${s - w * .36} ${r} ${s} L${r} ${foot}`; }; // the pointed window of light on the title page
  function border() { // its frame: gold and lapis with rosettes, and the fine blue lines of the illuminators
    const key = [hero.w, hero.top, vh, dpr].map((v) => v.toFixed(1)).join(); if (frame && frame.key === key) return frame; const b = Math.min(24, Math.max(15, hero.w * .078)), m = b * 2.6, H = vh - hero.top + m, c = sheet((hero.w + m * 2) * dpr, H * dpr), g = c.getContext('2d'); g.scale(dpr, dpr); const d = windowD(m + hero.w / 2, hero.w, m, H + 30), p = P(d); g.lineJoin = 'miter';
    along(d, b * .92, (x, y, a, i) => { const n = a - Math.PI / 2, l = b * (i % 2 ? 1.62 : 1.14); g.strokeStyle = g.fillStyle = i % 2 ? '#2b3a8f' : '#b03a24'; g.lineWidth = .9; const at = (r, s = 0) => [x + Math.cos(n) * r - Math.sin(n) * s, y + Math.sin(n) * r + Math.cos(n) * s]; g.beginPath(); g.moveTo(...at(b * .5)); g.lineTo(...at(l)); g.stroke(); g.beginPath(); g.arc(...at(l), i % 2 ? 1.9 : 1.4, 0, 7); g.fill(); if (i % 2) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(...at(b * .8)); g.quadraticCurveTo(...at(b * .92, s * 3.6), ...at(b * 1.16, s * 3)); g.stroke(); } }, .5);
    for (const [col, w] of [[GLINE, b + 3.4], [0, b + 2], [GLINE, b - 1.6], [LAPIS, b - 2.8]]) { g.strokeStyle = col || gilt(); g.lineWidth = w; g.stroke(p); } along(d, b * .92, (x, y, a, i) => { if (i % 2) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = GOLD; g.beginPath(); g.moveTo(-b * .2, 0); g.lineTo(0, -b * .13); g.lineTo(b * .2, 0); g.lineTo(0, b * .13); g.fill(); g.restore(); } else Craft.petals(g, x, y, b * .34, 10, WHITE, '#c2472f'); }, .5);
    frame = { key, c, m, H }; return frame;
  }

  /* The water gate and the season. The two big paintings show the gate shut, the ditches dry and the summer; what is different at other times lies over them as transparent pieces (baked by bakeover.py).
     water: the gate is up and the ditches run; drought: August without water, before the war; spring: the last crossing; locks: the two padlocks of the fifth arch. Name of the file, then x, y, width and height in world units */
  const OVER = {
    water: ['world-water', 0, 796.92, 1126.92, 507.69],
    waterNear: ['world-water-near', 1.03, 797.44, 1125.13, 506.15],
    drought: ['world-drought', 0, 864.62, 1302.31, 510],
    spring: ['world-spring', 0, 796.92, 2600, 533.85],
    locks: ['world-locks', 1052.82, 1197.44, 94.36, 29.74],
    foot: ['world-foot', 1144.1, 1254.36, 314.36, 66.67],
  }, tide = { water: 0, drought: 0, spring: 0, locks: 0 }, asked = {}; let tideT = 0, season = '';
  const want = (key) => { if (!asked[key]) { asked[key] = 1; load(key, OVER[key][0]); } return pics[key]; };
  function over(g, z, key, a) { if (a <= .01) return; const c = want(key), [, x, y, w, h] = OVER[key]; if (!c) return; g.save(); g.globalAlpha *= a * c.a; g.drawImage(c.im, sx(x), sy(y), w * z, h * z); g.restore(); }
  function tides() { // which of them should lie there now; they come and go slowly, but not after a jump from another page
    const at = was && was.to, to = { water: at ? +(at === PAST.land || at === PAST.old) : hero ? 1 : built[4], drought: +(at === PAST.dry), spring: +(!at && season === 'spring'), locks: at ? 0 : hero ? 1 : built[4] }, dt = now - tideT, jump = still || !tideT || dt > 500; if (!dt && tideT) return; tideT = now || 1;
    for (const k in tide) tide[k] = jump ? to[k] : tide[k] < to[k] ? Math.min(to[k], tide[k] + dt / 900) : Math.max(to[k], tide[k] - dt / 900); if (at === PAST.land) want('drought');
  }
  function shoals(g, z, only) { // what lies before the river and before the piers: the shore of the island round the feet of the two middle piers, with the door to the island; in the drought the mud before the bank. only: the part in color, or nothing
    const cut = (x0, y0, x1, y1, key, a, free) => { if (a <= .01) return; g.save(); if (only && !free) g.clip(only); g.beginPath(); g.rect(sx(x0), sy(y0), (x1 - x0) * z, (y1 - y0) * z); g.clip(); over(g, z, key, a); g.restore(); };
    for (const i of [3, 4]) { const x = X0 + i * BAY, a = was ? was.b : hero ? 1 : Math.max(0, (Math.max(built[i - 1], built[i]) - .7) / .3); cut(x - 100, 1200, x + 100, 1360, 'foot', a); if (only && !was && !hero) cut(x - 38, 1200, x + 38, 1360, 'foot', a, 1); } // the foot of a pier is whole as soon as one of its two arches stands
    cut(0, 1310, 700, 1400, 'drought', tide.drought);
  }
  function flow(g, z, a) {
    tides(); const v = Math.min(1, (z * dpr - 1.12) / .16); g.save(); g.globalAlpha *= a;
    over(g, z, 'drought', tide.drought); over(g, z, 'spring', tide.spring); over(g, z, 'water', tide.water); if (v > .01) over(g, z, 'waterNear', tide.water * v); over(g, z, 'locks', tide.locks); g.restore();
  }

  function page(g, z, kind) { // one of the two pictures; what lies above and below it goes on as paper, sky or water
    const pic = pics[kind], top = sy(Y0), low = sy(Y0 + PH), a = pic ? pic.a : 0;
    if (kind === 'ink' && (a < 1 || top > 0 || low < vh)) { paper = paper || Craft.paper(); g.save(); g.translate(sx(0), sy(0)); g.scale(z, z); g.fillStyle = paper; const from = -sy(0) / z, to = (vh - sy(0)) / z, X = -sx(0) / z; if (a < 1) g.fillRect(X, from, vw / z, to - from); else { if (top > 0) g.fillRect(X, from, vw / z, Y0 - from + 1); if (low < vh) g.fillRect(X, Y0 + PH - 1, vw / z, to - Y0 - PH + 1); } g.restore(); }
    if (kind === 'color') { if (a < 1) { g.fillStyle = '#dcb866'; g.fillRect(0, 0, vw, vh); } if (low < vh) { g.fillStyle = '#2f3a4b'; g.fillRect(0, low - 1, vw, vh - low + 1); } if (pic && top > 0) { const h = 110, sh = h / PH * pic.im.height; for (let n = 0, y = top; y > 0 && n < 16; n++, y -= h * z) { g.save(); g.translate(0, n % 2 ? y - h * z : y); g.scale(1, n % 2 ? 1 : -1); g.drawImage(pic.im, 0, 0, pic.im.width, sh, sx(0), 0, W * z, h * z + .6); g.restore(); } } }
    if (pic) { g.save(); g.globalAlpha *= a; g.drawImage(pic.im, sx(0), top, W * z, PH * z); g.restore(); closer(g, z, kind, a); }
  }
  function closer(g, z, kind, a = 1) { const c = pics[kind + 'Near'], v = c && Math.min(1, (z * dpr - 1.12) / .16) * c.a * a; if (v > .01) { g.save(); g.globalAlpha *= v; g.drawImage(c.im, sx(NEAR[0]), sy(NEAR[1]), NEAR[2] * z, NEAR[3] * z); g.restore(); } if (kind === 'color') flow(g, z, a); }
  const CROWD = { n: 20, steps: 6, w: 58, h: 114, x: 28, foot: 109, me: 12, pack: 14 }; // the sheet with those who cross the bridge (world.js): me: the player as a girl, next to it as a boy; from pack on a donkey and its driver, three cells wide
  function walker(g, z, p) { // p: x, who, f (1: to the right), s: the way walked so far. In the doors of the two towers they come and go
    const c = pics.crowd; if (!c) return; const w = c.im.width / CROWD.n, h = c.im.height / CROWD.steps, step = ((Math.floor(p.s / 25 * CROWD.steps) % CROWD.steps) + CROWD.steps) % CROWD.steps, me = p.who === CROWD.me && Cast.builder === Cast.builderb ? 1 : 0, n = p.who < CROWD.pack ? 1 : 3, a = Math.min(1, (p.x - 542) / 20, (2058 - p.x) / 20); if (a <= .01) return; g.save(); g.globalAlpha *= a; g.translate(sx(p.x), sy(DECK)); g.scale(z * p.f, z); g.drawImage(c.im, (p.who + me) * w, step * h, w * n, h, n > 1 ? -87 : -CROWD.x, -CROWD.foot, CROWD.w * n, CROWD.h); g.restore();
  }
  const EAST = [17, 0, 2, 4, 8, 11, 9], WEST = [14, 1, 3, 6, 5, 7, 10]; // apricots go to the Kiln Bank, bricks to the Orchard Bank; those who have sold theirs come back the other way. Everybody is there once
  const people = (seed, n, me) => { const R = rng(seed), L = EAST.flatMap((q, i) => [[q, 1], [WEST[i], -1]]).slice(0, n - (me ? 1 : 0)); if (me) L.splice(5, 0, [CROWD.me, 1]); const d = 1480 / L.length, q = L.length % 5 ? 5 : 4; return L.map(([who, f], i) => ({ x: 560 + (i * q + 2) % L.length * d + (.15 + R() * .5) * d, who, f, v: .015 + R() * .008, s: R() * 25 })); };
  const PASSERS = people(906, 14);
  const tread = (list, dt) => { for (const w of list) { w.x += w.f * w.v * dt; w.s += w.v * dt; if (w.x > 2060) w.x = 540; if (w.x < 540) w.x = 2060; } };

  /* ---------- the story of the river: the land in color, its old bridge, how it burned, and the ferry that crosses now ---------- */
  let was = null; // b: the old bridge, w: the people on it, m: the men who fight on it, f: the flames, q: how far the picture has burned away, r: smoke over the piers, sail: the ferry, bx: where it is, dir: where it goes, rest: how long it still lies at the landing, u: where the boatman stands
  const PAST = { land: { b: 0, w: 0, m: 0, f: 0, q: 0, r: 0 }, old: { b: 1, w: 1, m: 0, f: 0, q: 0, r: 0 }, war: { b: 1, w: 0, m: 1, f: 0, q: 0, r: 0 }, fire: { b: 1, w: 0, m: 0, f: 0, q: 1, r: 1 }, burnt: { b: 1, w: 0, m: 0, f: 0, q: 1, r: 0 } };
  const FLAMES = (() => { const R = rng(733), out = []; for (let i = 0; i < 17; i++) out.push([628 + i * 84 + (R() - .5) * 30, .5 + R() * .42 + (1 - Math.abs(i - 8) / 8) * .34, i % 3 === 1 ? 1006 : 985]); return out.sort((a, b) => a[2] - b[2]); })(), TOOTH = (() => { const R = rng(811); return Array.from({ length: 120 }, () => (R() - .5) * .12); })(); // the flames stand on the roadway and under its beams
  const SPOTS = { orchardbank: [300, 1258, 1080], kilnbank: [2300, 1258, 1080], island: [1300, 1302, 1200], watergate: [1068, 1290, 1200], claypit: [1486, 1290, 1190], oldbridge: [1300, 1284, 1000] }; // x, the upper edge of its name, the height the storyteller points at
  PAST.dry = Object.assign({}, PAST.land); // the river before the war, but in August, when the gate is shut
  Object.assign(SPOTS, { orchardbank: [300, 1284, 1080], kilnbank: [2300, 1284, 1080], watergate: [1100, 1290, 1200], claypit: [1470, 1290, 1190], oldbridge: [1300, 1320, 1000] }); // the names of the banks lie on the dark water and cover nobody, the one of the bridge leaves its door on the island free; gate and pit in their new places
  function scorch(z) { // what is left of the picture while it burns away from the bridge outward
    const q = was.q, a = ease(Math.min(1, q / .4)), far = Math.hypot(vw, vh) * 1.15 * Math.pow(Math.max(0, (q - .2) / .8), 1.7), X = sx(1300), Y = sy(1110);
    const pts = TOOTH.map((o, i) => { const t = -i / TOOTH.length * TAU, w = 1 + .1 * Math.sin(t * 3 + 1) + .07 * Math.sin(t * 5 + 2.4) + .045 * Math.sin(t * 9 + 4) + o; return [X + Math.cos(t) * (760 * z * a + far) * w, Y + Math.sin(t) * (170 * z * a + far) * w]; }), n = pts.length;
    const rim = new Path2D(); rim.moveTo((pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2); pts.forEach((p, i) => { const e = pts[(i + 1) % n]; rim.quadraticCurveTo(p[0], p[1], (p[0] + e[0]) / 2, (p[1] + e[1]) / 2); }); rim.closePath(); const keep = new Path2D(); keep.rect(-20, -20, vw + 40, vh + 40); keep.addPath(rim); return { keep, rim, pts };
  }
  /* the two sides on the old bridge, five and five: green caps from the Orchard Bank, red ones from the Kiln Bank. Painted once, each in two moments of the fight */
  const HOST = [[1254, 0], [1196, 1], [1136, 2], [1078, 3], [1012, 4], [1346, 5], [1404, 6], [1462, 7], [1526, 8], [1588, 9]], MAN = [120, 128, 52, 118]; let host = null; // MAN: the cell of one fighter: w, h, and where he stands in it
  function fighters() {
    if (host) return host; const k = Math.min(3, Math.max(1.4, baseZoom() * dpr * 1.8)), c = sheet(MAN[0] * 10 * k, MAN[1] * 2 * k), g = c.getContext('2d'), I = Folk.ITEMS, as = (id, hatc, robe) => Object.assign({}, Cast[id], { hat: 'cap', hatc, robe }), G = '#2f8a5e', V = '#b8322c';
    if (!I.pike) { I.pike = { back: 1, draw(g, t, a) { g.save(); g.rotate(.5); g.scale(1.9, 1.02); g.beginPath(); g.rect(-60, -320, 120, 364); g.clip(); I.lance.draw(g, t, a); g.restore(); } }; I.blade = { back: 1, draw(g, t, a) { g.save(); g.scale(1.5, 1.5); I.sword.draw(g, t, a); g.restore(); } }; } // a lance carried upright behind the men in front, its end at the hip, and a sword that can be seen from afar
    const men = [as('orchman', G, '#8fb68c'), as('farmer', G, '#6f9f94'), as('herder', G, '#b3b57e'), as('orchman', G, '#a9c4a0'), as('farmer', G, '#8296a8'), as('kilnman', V, '#c56a34'), as('herder', V, '#b5533a'), as('farmer', V, '#c98a4a'), as('kilnman', V, '#a9543a'), as('herder', V, '#9a5a4a')];
    const A = [{ near: [82, -34, 1, 'fist'], holdN: 'blade', far: [84, 46, 1, 'fist'], holdF: 'shield', lean: .05 }, { near: [98, 12, 1, 'fist'], holdN: 'blade', far: [66, 40, 1, 'fist'], holdF: 'shield', lean: .15 }], B = [{ near: [34, 62, 1, 'fist'], holdN: 'pike', far: [84, 26, 1, 'fist'], holdF: 'shield', lean: .06 }, { near: [66, 50, 1, 'fist'], holdN: 'pike', far: [92, 20, 1, 'fist'], holdF: 'shield', lean: .16 }], M = [A, B, A, B, B, A, B, B, A, B];
    g.scale(k, k); men.forEach((L, i) => { for (const n of [0, 1]) { g.save(); g.beginPath(); g.rect(i * MAN[0], n * MAN[1], MAN[0], MAN[1]); g.clip(); Folk.draw(g, L, Object.assign({ x: i * MAN[0] + MAN[2], y: n * MAN[1] + MAN[3], s: .225, mood: 'angry', walk: 1, step: n ? .14 : .06 }, M[i][n]), 0); g.restore(); } }); return host = c;
  }
  function fight(g, z) { // they push forward and back, each in his own time; slow, so that nothing flickers
    const c = fighters(), w = c.width / 10, h = c.height / 2; for (const [x, i] of [...HOST].reverse()) { const f = i < 5 ? 1 : -1, p = still ? 0 : Math.sin(now / 520 + i * 1.9), n = p > .25 ? 1 : 0; g.save(); g.translate(sx(x + f * p * 5), sy(DECK)); g.scale(z * f, z); g.drawImage(c, i * w, n * h, w, h, -MAN[2], -MAN[3], MAN[0], MAN[1]); g.restore(); }
  }
  let puff = null; function smoke(g, z, a) { // from the burned piers, drawn with the pen
    if (!puff) { puff = sheet(70 * 2, 160 * 2); const h = puff.getContext('2d'); h.scale(2, 2); h.translate(35, 158); Craft.wisp(h, rng(31)); } Craft.STUMPS.forEach(([h], n) => { const t = still ? 0 : now / 1000; g.save(); g.globalAlpha *= a * (.75 + .25 * Math.sin(t * .9 + n * 2)); g.translate(sx(X0 + (n + 1) * BAY + (n % 2 ? 9 : -9)), sy(WATER - h)); g.transform(1, 0, Math.sin(t * .5 + n) * .12, 1, 0, 0); g.scale(n % 2 ? -z : z, z * (.9 + .1 * Math.sin(t * .4 + n))); g.drawImage(puff, -35, -158, 70, 160); g.restore(); });
  }
  function shieldDown(g, z) { // one shield lies on the shore of the island; nobody is shown who fell
    g.save(); g.translate(sx(1352), sy(1290)); g.scale(z * .3, z * .3); quill(g, [-120, 26, -20, 14, 118, 0], 5, 6, 4, GLINE); quill(g, [-118, 25, -20, 13, 116, 0], 3, 3.8, 2, '#a5632f'); g.transform(1, .06, -.3, .52, 0, 0); Folk.ITEMS.shield.draw(g, 0, 0); g.restore();
  }
  function burning(g, z, out) { // the flames stand where the wood still is, and along the glowing edge of the gap; their light lies in strokes on the water
    const t = still ? 0 : now / 1000, f = was.f, gone = (x, y) => out && cx2d.isPointInPath(out.rim, sx(x) * dpr, sy(y) * dpr);
    for (let i = 0; i < 26; i++) { const x = i < 13 ? 640 + i * 27 : 1610 + (i - 13) * 28, y = 1112 + (i * 37) % 176, w = 13 + (i * 7) % 11, d = Math.sin(t * 1.4 + i) * 4; if (gone(x, y)) continue; quill(g, [sx(x - w + d), sy(y), sx(x), sy(y + 4), sx(x + w + d), sy(y)], .4, 3.2 * z, .4, i % 3 ? 'rgba(240,142,52,.8)' : 'rgba(255,205,110,.85)'); }
    for (const [x, k, y] of FLAMES) { if (gone(x, y - 8) || gone(x - 22, y - 8) || gone(x + 22, y - 8)) continue; g.save(); g.translate(sx(x), sy(y)); g.scale(z, z); Craft.fire(g, 0, 0, k * (.35 + .65 * f), t + x); g.restore(); }
    if (out && !still) out.pts.forEach(([x, y], i) => { if (i % 6 || x < -40 || x > vw + 40 || y > vh + 40 || y < sy(T - 40)) return; const lower = Math.sin(-i / TOOTH.length * TAU); if (lower < -.2 && y > sy(1010)) return; g.save(); g.translate(x, y + 3); g.scale(z, z); Craft.fire(g, 0, 0, (.26 + (i % 4) * .06) * (.4 + .6 * f), t + i); g.restore(); });
  }
  /* the ferry: its owner stands at the stern and pushes with his pole, two people can pay. It goes from landing to landing in front of the island */
  const SAIL = [806, 1794], RIDE = 1338; // the middle of the boat at the two landings, and the height at which it floats
  function ferry(g, z) {
    const t = still ? .6 : now / 1000, s = was, q = s.dir, k = .27, lie = s.rest > 0, y = -12 + Math.sin(t * 1.3) * 3.4 * .36, x = s.u * 60, I = Folk.ITEMS, c = (t * .42) % 1, push = lie || still ? .35 : c < .62 ? c / .62 : 1 - (c - .62) / .38, up = lie || still || c < .62 ? 0 : Math.sin((c - .62) / .38 * Math.PI) * 9, lean = lie ? .05 : .1 + push * .3; // lean: how far the foot of the pole has been left behind
    const hx = 40, hy = -196, foot = (19 - up - y) / k, far = [Math.sin(lean) * 74, -Math.cos(lean) * 74]; I.punt.turn = lean; I.punt.len = (foot - hy) / Math.cos(lean);
    g.save(); g.globalAlpha *= s.boat; g.translate(sx(s.bx), sy(RIDE)); g.scale(z, z); Stage.boat(g, 0, 0, .36, t, 0); for (const [who, X] of [['kilnman', -6], ['orchwoman', 30]]) Folk.draw(g, Cast[who], { x: X * q, y, s: k, a: 1, shadow: 0, flip: q < 0 }, t);
    Folk.draw(g, Cast.ferry, { x, y, s: k, a: 1, shadow: 0, flip: q < 0, near: [hx + 33, hy + 286, 1, 'fist'], far: [hx + far[0] - 31, hy + far[1] + 286, 1, 'fist'], holdN: 'punt' }, t); Stage.boat(g, 0, 0, .36, t, 1);
    const px = (v) => x + q * (hx - Math.tan(lean) * (v - hy)) * k, y0 = hy + 82, a = [px(y0), y + y0 * k], b = [px(foot), y + foot * k]; for (const [w, c] of [[2.6, '#3f2614'], [1.7, '#c08a4a']]) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } // on this side of the boat the pole goes into the water
    for (const [y, w] of [[13, 74], [18, 56]]) quill(g, [-w, y + 1, 0, y + 7, w, y], .3, 1.3, .3, 'rgba(70,46,32,.62)'); if (up < 1) for (const [r, w] of [[7, .9], [13, .55]]) { g.strokeStyle = `rgba(70,46,32,${w})`; g.lineWidth = 1.2; g.beginPath(); g.ellipse(b[0], b[1], r + Math.sin(t * 2) * 1.2, r * .3, 0, 0, 7); g.stroke(); } g.restore();
  }
  function past(g, z) {
    const s = was, all = s.q <= 0, any = s.q < 1, out = !all && any ? scorch(z) : null; if (!all) { page(g, z, 'ink'); for (let n = 0; n < 6; n++) stump(g, z, n, 1 - s.r); }
    if (any) { g.save(); if (out) g.clip(out.keep); page(g, z, 'color'); if (s.b > .01) { const o = oldBridge(), a = g.globalAlpha; g.globalAlpha = a * s.b; onto(g, z, o.back); if (s.w > .01) { g.globalAlpha = a * s.w; for (const p of PASSERS) if (sx(p.x) > -60 && sx(p.x) < vw + 60) walker(g, z, p); } if (s.m > .01) { g.globalAlpha = a * s.m; fight(g, z); } g.globalAlpha = a * s.b; onto(g, z, o.rail); } g.restore(); }
    river(g, z, out && out.keep, all, any, [0, vw]);
    if (any) shoals(g, z, out && out.keep);
    if (out) { g.save(); g.lineJoin = 'round'; for (const [c, w] of [['rgba(46,20,10,.28)', 34], ['rgba(46,20,10,.5)', 18], ['#2b140c', 8], ['#e0661c', 4], ['#ffd977', 1.6]]) { g.strokeStyle = c; g.lineWidth = w; g.stroke(out.rim); } g.restore(); }
    if (!all) { g.save(); g.globalAlpha = Math.min(1, s.q * 5); shieldDown(g, z); g.restore(); } if (!all && s.r > .01) smoke(g, z, s.r * Math.min(1, Math.max(0, s.q * 5 - .9)));
    const heat = Math.max(Math.min(1, s.f * 1.4), s.m * .5); if (heat > .01 && any) { g.save(); if (out) g.clip(out.keep); g.globalAlpha = heat; g.globalCompositeOperation = 'multiply'; g.fillStyle = '#e2a68c'; g.fillRect(0, 0, vw, vh); g.restore(); }
    if (s.f > .01) { g.save(); g.globalAlpha = Math.min(1, s.f * 1.4); burning(g, z, out); g.restore(); }
    if (s.boat > .01) ferry(g, z);
  }

  function draw() {
    const g = cx2d, z = cam.z; g.setTransform(dpr, 0, 0, dpr, 0, 0); if (was) { past(g, z); return; }
    const list = strips(), all = built.every((b) => b >= 1), clip = new Path2D(); let any = all; const win = hero && !all ? P(windowD(hero.x, hero.w, hero.top, vh + 30) + 'Z') : null;
    if (!all) { for (const s of list) { clip.addPath(stripPath(s)); any = true; } if (win) { clip.addPath(win); any = true; } else for (const k of [0, 1]) if (lit[k] > .01) { clip.addPath(bankPath(k)); any = true; } }
    const span = win ? [hero.x - hero.w / 2, hero.x + hero.w / 2] : lit[0] > .01 || lit[1] > .01 ? [lit[0] > .01 ? 0 : sx(X0 + 7 * BAY - 165), lit[1] > .01 ? vw : sx(X0 + 165)].map((v, i) => list.length ? (i ? Math.max(v, sx(list[list.length - 1][1] + 30)) : Math.min(v, sx(list[0][0] - 30))) : v) : list.length ? [sx(list[0][0] - 30), sx(list[list.length - 1][1] + 30)] : [0, 0];
    const shift = sway ? Math.sin((now - sway.t) / 55) * 5 * Math.max(0, 1 - (now - sway.t) / 700) : 0;
    if (!all) { page(g, z, 'ink'); for (let n = 0; n < 6; n++) if (!(built[n] > 0) && !(built[n + 1] > 0) && !(job && (job.i === n || job.i === n + 1))) stump(g, z, n); }
    if (any) { g.save(); if (!all) g.clip(clip); page(g, z, 'color'); if (all && signed > 0) crest(g, z); if (all) for (const p of walkers) walker(g, z, p); else if (win) for (const p of PASSERS) if (Math.abs(sx(p.x) - hero.x) < hero.w) walker(g, z, p); g.restore(); }
    if (!all && !win) { for (const [n, [a, b, ea, eb, l, r]] of list.entries()) { if (!l && a > 0 && !(ea === 0 && lit[0] > .5)) seam(g, a, ea, -1, list[n - 1]); if (!r && b < W && !(eb === 7 && lit[1] > .5)) seam(g, b, eb, 1, list[n + 1]); } for (const k of [0, 1]) if (lit[k] > .01 && !(built[k ? 6 : 0] > .5)) seam(g, bankX(k), k ? 7 : 0); }
    if (win) { g.save(); g.clip(win); for (let i = 0; i < 7; i++) if (sx(X0 + (i + 1) * BAY) > span[0] && sx(X0 + i * BAY) < span[1]) g.drawImage(BAYS[i].full, sx(X0 + i * BAY), sy(T), BAY * z + .6, BAYP * z); for (let i = 0; i < 8; i++) pierAt(g, z, i, 0, 1); g.restore(); }
    for (let i = 0; i < 7; i++) {
      const x = X0 + i * BAY, b = BAYS[i]; if (sx(x + BAY) < -20 || sx(x) > vw + 20) continue;
      const dy = sway ? (sway.i === i ? shift : shift * .3) : 0;
      if (built[i] > 0) { g.drawImage(b.full, sx(x), sy(T) + dy, BAY * z + .6, BAYP * z); }
      if (glow[i] > .01) { g.save(); g.globalAlpha = glow[i] * .5; g.fillStyle = '#fff6cf'; g.fillRect(sx(x), sy(T) + dy, BAY * z, (WATER - T) * z); g.restore(); }
      if (crack[i] && built[i] > 0) { g.strokeStyle = '#2b1420'; g.lineJoin = 'round'; g.lineWidth = Math.max(1.4, 2.2 * z); g.beginPath(); for (const [p, q] of [[112, 128], [118, 112], [110, 104], [124, 92], [117, 74], [128, 60], [122, 40], [131, 18]]) g.lineTo(sx(x + p), sy(T + q) + dy); g.stroke(); }
    }
    for (let i = 0; i < 8; i++) pierAt(g, z, i, shift);
    if (job) work(g, z);
    river(g, z, clip, all, any, span);
    if (next >= 0 && next < 7 && !job && !built[next]) sign0(g, z, X0 + next * BAY, next); /* after the river, so that the light of the lamp also lies on the water */
    if (win) { const f = border(); g.drawImage(f.c, hero.x - hero.w / 2 - f.m, hero.top - f.m, hero.w + f.m * 2, f.H); simorgh(g); }
    if (any) shoals(g, z, all ? null : clip);
  }
  function pierAt(g, z, i, shift = 0, whole = 0, low = 0) { // what joins bay i - 1 and bay i. low: only what stands in the water
    const X = sx(X0 + i * BAY); if (X < -150 * z || X > vw + 150 * z) return; const on = (n) => whole || built[n] > 0 ? 1 : 0, a = i ? on(i - 1) : 2, b = i < 7 ? on(i) : 2; if (a + b === 0 || (a === 2 || b === 2) && a + b === 2) return;
    const { c, w } = joint(a, b), k = BAYS[0].k, dy = shift * (sway && (sway.i === i || sway.i === i - 1) ? .65 : .3), y = low ? WATER - T : 0; g.drawImage(c, 0, y * k, c.width, c.height - y * k, X - w * z, sy(T + y) + dy, w * 2 * z, (BAYP - y) * z);
  }
  const BIRD = Craft.BIRD;
  function simorgh(g) { // on the title page it flies out of the painted world in the window, over the frame, toward the title
    const c = pics.simorgh; if (!c) return; if (hero.flew !== hero.side) { hero.flew = hero.side; hero.since = now; } const s = hero.side, e = still ? 1 : ease(Math.min(1, (now - hero.since) / 2600)), ph = vw < 900, k = hero.w / 320 * (ph ? .56 : .64) * (.1 + .9 * e), i = still ? 5 : Math.floor(now / BIRD.ms * BIRD.n) % BIRD.n, w = c.im.width / BIRD.cols, h = c.im.height / (BIRD.n / BIRD.cols);
    g.save(); g.globalAlpha = Math.min(c.a, e * 6); g.translate(hero.x + s * hero.w * (.12 - (ph ? .27 : .64) * e), hero.top + hero.w * (.66 - (ph ? .07 : .18) * e) + (still ? 0 : Math.sin(now / 1100) * 5 * e)); g.scale(s * k, k); g.drawImage(c.im, (i % BIRD.cols) * w, Math.floor(i / BIRD.cols) * h, w, h, -BIRD.x, -BIRD.y, BIRD.w, BIRD.h); g.restore();
  }
  function sign0(g, z, x, i) { // where the next arch goes: its timber already rests on the two piers, and a glass lamp hangs from it
    const a = .5 + Math.sin(now / 420) * .5, X = sx(x + 100), Y = sy(T + 236), r = 150 * z; if (!(r > 0) || !isFinite(X + Y)) return; /* a window so low that the map has no height */ const q = g.createRadialGradient(X, Y, 0, X, Y, r); q.addColorStop(0, `rgba(240,158,30,${.62 + a * .22})`); q.addColorStop(.45, `rgba(240,170,50,${.26 + a * .1})`); q.addColorStop(1, 'rgba(240,170,50,0)'); g.fillStyle = q; g.fillRect(X - r, Y - r, r * 2, r * 2);
    g.save(); g.translate(sx(x), sy(T)); g.scale(z, z); timbered(g, i); Craft.glass(g, 100, 214, .62, still ? 0 : now / 1000); g.restore();
  }
  function crest(g, z) { const c = pics.crest; if (!c) return; const e = ease(signed); g.save(); g.translate(sx(X0 + 3.5 * BAY), sy(T + 34) + (1 - e) * 70 * z); g.scale(z, z); g.globalAlpha = Math.min(1, signed * 3); g.drawImage(c.im, -156, -440, 312, 446); g.restore(); } // the builder's tile: a pavilion over the middle arch, as on the old bridges of Isfahan

  function work(g, z) { // the arch being laid
    const { i, c } = job, x = X0 + i * BAY, p = job.p, b = BAYS[i];
    { const n = Math.min(17, Math.floor(p / .34 * 17)), y = p < 1.12 && n < 17 ? BAYH - Math.max(3, n) * RH : 0; for (const m of [0, 1]) { const e = i + m, side = m ? (i < 6 ? built[i + 1] > 0 ? 9 : 0 : 2) : i ? built[i - 1] > 0 ? 9 : 0 : 2; if (side > 2) continue; const j = m ? joint(0, side, 1) : joint(side, 0, 1), k = BAYS[0].k, X = sx(X0 + e * BAY); if (!side) { g.save(); g.globalAlpha = 1 - Math.min(1, p * 2.6); stump(g, z, e - 1); g.restore(); } g.drawImage(j.c, 0, y * k, j.c.width, j.c.height - y * k, X - j.w * z, sy(T + y), j.w * 2 * z, (BAYP - y) * z); } } // first the new pier grows around the old one, course by course
    if (p < 1.12) { // the timber under the ring; at the end it is let down
      const f = p > 1 ? (p - 1) / .12 : 0; g.save(); g.globalAlpha = 1 - f; g.translate(sx(x), sy(T) + f * 60 * z); g.scale(z, z); timbered(g, i); g.restore();
    }
    const cg = c.getContext('2d'), src = (q) => q.p ? b.full : q.y < 99 && q.y >= 43 ? b.full : bare; while (job.n < PIECES.length && PIECES[job.n].o < p - .05) { const q = PIECES[job.n++]; lay(cg, src(q), b.k, q, 0, 1); }
    g.drawImage(c, sx(x), sy(T), BAY * z, BAYP * z);
    g.save(); g.translate(sx(x), sy(T)); g.scale(z, z); for (let n = job.n; n < PIECES.length && PIECES[n].o < p; n++) { const q = PIECES[n], e = ease((p - q.o) / .05); g.globalAlpha = e; lay(g, src(q), b.k, q, -(1 - e) * 46); } g.restore();
  }

  function river(g, z, clip, all, any, span) { // the verses: brown ink on paper, silver on the water
    const p = new Path2D(), top = sy(WATER); g.save(); // the shore of both banks
    p.moveTo(-10, sy(1342)); p.lineTo(sx(0), sy(1342)); p.bezierCurveTo(sx(200), sy(1340), sx(470), sy(1322), sx(566), sy(1300)); p.quadraticCurveTo(sx(596), sy(1290), sx(600), top); p.lineTo(sx(2000), top); p.quadraticCurveTo(sx(2004), sy(1290), sx(2034), sy(1300)); p.bezierCurveTo(sx(2130), sy(1322), sx(2400), sy(1340), sx(W), sy(1342)); p.lineTo(vw + 10, sy(1342)); p.lineTo(vw + 10, vh + 10); p.lineTo(-10, vh + 10); p.closePath(); g.clip(p); const out = feetOut(z); for (const l of LINES) { const to = l.h && (l.y - goal.y) * goal.z + focusGoal.y + l.h * goal.z / baseZoom() * .08 > floor ? 0 : 1; l.a = still || l.a === undefined ? to : to > l.a ? Math.min(1, l.a + .07) : Math.max(0, l.a - .07); } // a line that the tiles of a page would cut through its letters is left out; the waves stay
    if (!all) lines(g, z, 'brown', 0, vw, out); if (any) { if (!all) { g.clip(clip); g.save(); out(g); page2(g, z); g.restore(); } lines(g, z, 'silver', all ? 0 : Math.max(0, span[0]), all ? vw : Math.min(vw, span[1]), out); } g.restore();
  }
  const SHORE = [[1000, 1230], [1004, 1262], [1014, 1280], [1035, 1295], [1070, 1303], [1108, 1310], [1141, 1314], [1174, 1318], [1212, 1320], [1237, 1315], [1260, 1311], [1292, 1307], [1320, 1309], [1348, 1311], [1372, 1319], [1405, 1322], [1434, 1316], [1458, 1313], [1482, 1307], [1504, 1300], [1520, 1295], [1544, 1284], [1574, 1268], [1598, 1250], [1600, 1230]]; // the island with the row of stones before it and round the feet of its two piers
  function feetOut(z) { // everything but the feet of the piers, the towers, the two landings and the island; gives back what limits a drawing to that
    const p = new Path2D(), cut = (L) => { L.forEach(([x, y], i) => i ? p.lineTo(sx(x), sy(y)) : p.moveTo(sx(x), sy(y))); p.closePath(); }; p.rect(-20, -20, vw + 40, vh + 40); if (!was || was.b > .5) for (let i = 1; i < 7; i++) { const x = X0 + i * BAY; cut([[x - 31, 1250], [x + 31, 1250], [x + 31, 1274], [x + 39, 1306], [x - 39, 1306], [x - 31, 1274]]); }
    for (const m of [0, 1]) { const f = (L) => cut(m ? L.map(([x, y]) => [W - x, y]) : L); f([[502, 1250], [631, 1250], [631, 1274], [646, 1304], [709, 1304], [709, 1360], [440, 1360], [440, 1304], [502, 1304]]); }
    const q = new Path2D(); q.rect(-20, -20, vw + 40, vh + 40); SHORE.forEach(([x, y], i) => i ? q.lineTo(sx(x), sy(y)) : q.moveTo(sx(x), sy(y))); q.closePath(); return (g) => { g.clip(p, 'evenodd'); g.clip(q, 'evenodd'); };
  }
  const page2 = (g, z) => { const c = pics.color; if (!c) return; const y = sy(WATER), f = (WATER - Y0) / PH; g.save(); g.globalAlpha *= c.a; g.drawImage(c.im, 0, f * c.im.height, c.im.width, (1 - f) * c.im.height, sx(0), y, W * z, (1 - f) * PH * z); g.fillStyle = '#2f3a4b'; g.fillRect(0, sy(Y0 + PH) - 1, vw, vh); g.beginPath(); g.rect(0, y, vw, vh); g.clip(); closer(g, z, 'color'); g.restore(); feet(g, z); }; // the water again, over the brown verses
  function feet(g, z) { // the piers in the water, once more over it
    if (was) { if (was.b > .5) { const o = oldBridge().back, k = o.width / SPAN[2], y = WATER - SPAN[1]; g.drawImage(o, 0, y * k, o.width, o.height - y * k, sx(SPAN[0]), sy(WATER), SPAN[2] * z, (SPAN[3] - y) * z); } return; } for (let i = 0; i < 8; i++) pierAt(g, z, i, 0, hero ? 1 : 0, 1);
  }
  function lines(g, z, name, from, to, out) { // each line in short sheared pieces, so the letters bend like water
    const t = still ? 0 : now / 1000, base = baseZoom(), scale = z / base, step = slow ? 52 : 26;
    for (const l of LINES) {
      const y = sy(l.y), h = l.h * scale; if (y - h > vh || !l.ink || l.a <= .01) continue; const low = l.y - l.h / base * .5 < 1362, ga = g.globalAlpha; if (low) { g.save(); g.setTransform(dpr, 0, 0, dpr, 0, 0); out(g); } g.globalAlpha = ga * l.a; // only the first lines run past the feet; the clip is dear, so the others go without it
      const near = goal.z / base; if (near > 1.45 && scale > 1.2 && !l.fine && l.s < 32) l.fine = strip(l, dpr * Math.min(3, near)); const ink = scale > 1.2 && l.fine || l.ink;
      const off = (t * l.sp + l.ph * 160) % l.w, amp = (2.2 + l.s * .09) * scale, f = (px) => { const w = wx(px); return Math.sin(w * .013 + t * .9 + l.ph) * amp + Math.sin(w * .031 - t * .6) * amp * .35; };
      for (let x = from, d = f(from); x < to;) {
        const s = (((wx(x) * base + off) % l.w) + l.w) % l.w, w = Math.max(.75, Math.min(step, (l.w - s) * scale)), e = f(x + w), k = ink[name].width / l.w;
        g.setTransform(dpr, (e - d) / w * dpr, 0, dpr, x * dpr, (y - h * .55 + d) * dpr); g.drawImage(ink[name], s * k, 0, Math.max(1, w / scale * k), ink[name].height, 0, 0, w + .4, h); x += w; d = e;
      }
      if (low) g.restore(); g.globalAlpha = ga;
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
    if (was) { const s = was, G = s.to, near = (k, v, d) => { if (s[k] === v) return; busy = true; s[k] = still ? v : s[k] < v ? Math.min(v, s[k] + dt / d) : Math.max(v, s[k] - dt / d); }; near('b', G.b, 1300); near('w', G.w, 900); near('m', G.m, 900); near('r', G.r, G.r ? 900 : 7000); near('boat', s.sail, 900); near('f', G.q && s.q < .3 && !still ? 1 : G.f, 800); if (G.q && (s.q > 0 || s.f > .9 || still)) near('q', 1, 4600); if (s.boat > 0 && !still) { const e = Math.sign(-s.dir - s.u) * dt / 1100; s.u = Math.abs(-s.dir - s.u) < Math.abs(e) ? -s.dir : s.u + e; if (s.rest > 0) s.rest -= dt; else { const d = Math.min(s.bx - SAIL[0], SAIL[1] - s.bx); s.bx += s.dir * dt * .052 * Math.min(1, .25 + Math.max(0, d) / 70); if (s.bx >= SAIL[1] && s.dir > 0 || s.bx <= SAIL[0] && s.dir < 0) { s.bx = SAIL[s.dir > 0 ? 1 : 0]; s.dir = -s.dir; s.rest = 2600; } } } }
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
    ORDER, RIVER, gridOf, WORDS, calm(v) { still = v; wake(); },
    async init(canvas, { reduced }) {
      cv = canvas; cx2d = cv.getContext('2d'); still = reduced;
      try { await Promise.race([document.fonts.load('40px "Noto Nastaliq Urdu"', 'آشتی'), new Promise((r) => setTimeout(r, 2500))]); } catch { /* the next font is used */ }
      size(); ready = true; focus.x = focusGoal.x = vw / 2; focus.y = focusGoal.y = vh / 2;
      document.fonts.load('40px "Noto Nastaliq Urdu"', 'آشتی').then(() => { inkLines(); wake(); }).catch(() => {});
    },
    resize() { if (ready && size()) wake(); }, repaint() { if (ready) wake(); },
    // free: the part of the screen that no panel covers, in px; view: only this part is seen at all, through the window of the story book
    look(what, free = {}) {
      size(); const l = free.l || 0, t = free.t || 0, r = free.r || 0, b = free.b || 0; floor = b && !free.view && what !== 'hero' ? vh - b - 8 : 1e9; focusGoal.x = l + (vw - l - r) / 2; focusGoal.y = t + (vh - t - b) / 2; const base = baseZoom(), fw = vw - l - r, fh = vh - t - b;
      const low = (free.view ? fw : vw) / W; if (what === 'hero') Object.assign(goal, { x: 1300, y: 1092, z: base });
      else if (what === 'land') { const k = Math.max(fw / (fw < 620 ? 1900 : 2560), low); Object.assign(goal, { x: 1300, y: Math.min(1060, 1440 - fh / k / 2), z: k }); }
      else if (what === 'both') Object.assign(goal, { x: 1300, y: 1090, z: Math.max(Math.min(fw / (fw < 620 ? 1700 : 2160), fh / 620), low) });
      else if (what === 'war') Object.assign(goal, { x: 1300, y: 1052, z: Math.max(Math.min(fw / (fw < 620 ? 800 : 1000), fh / 540), low) }); // the middle of the old bridge, with the island under it
      else if (what === 'island') Object.assign(goal, { x: 1290, y: 1200, z: Math.max(Math.min(fw / 800, fh / 430), low) });
      else if (what === 'crest') Object.assign(goal, { x: 1300, y: T - 96, z: Math.min(fw / 520, fh / 640, base * 2.4) });
      else if (what === 'all' || what === 'deck') { const k = Math.max(Math.min(fw / (fw < 620 ? 1860 : 1560), fh / (signing ? 860 : 620)), low); Object.assign(goal, { x: 1300, y: signing ? Math.min(1000, 536 + fh / k / 2) : what === 'deck' ? Math.min(1110, T - 150 + fh / k / 2) : 1110, z: k }); } // a signed bridge needs room for its tower; 'deck' never cuts off the people who cross
      else if (what === 'orchard' || what === 'kiln') Object.assign(goal, { x: what === 'orchard' ? 330 : W - 330, y: 1090, z: Math.max(Math.min(fw / 820, fh / 560), low) });
      else Object.assign(goal, { x: X0 + (what + .5) * BAY, y: T + 160, z: Math.min(fw / 330, fh / 400, base * 3) }); if (typeof what === 'number' || ['orchard', 'kiln', 'island', 'war'].includes(what)) fetchNear();
      { const p = free.view ? l : 0, q = free.view ? r : 0; goal.x = Math.max((focusGoal.x - p) / goal.z, Math.min(W - (vw - q - focusGoal.x) / goal.z, goal.x)); } if (what === 'hero') { hero = hero || { x: l + (vw - l - r) / 2, to: 0, free: 0 }; hero.side = free.side || 1; hero.lo = l; hero.hi = vw - r; hero.top = Math.max(14, t); hero.w = Math.max(Math.min(150, vw - l - r - 30), Math.min(320, (vw - l - r) * .46)); } else hero = null;
      if (still || !last) { Object.assign(cam, goal); Object.assign(focus, focusGoal); } wake();
    },
    // the time before the war, for the story of the river: 'land', 'old', 'war', 'fire', 'burnt', or nothing for the river as it is in the game
    before(name, boat) {
      if (!name) { if (was) { was = null; wake(); } return; } const to = PAST[name]; if (!was) was = Object.assign({ boat: 0, bx: 980, dir: 1, rest: 0, u: -1 }, to, name === 'fire' ? { q: 0 } : {}); if (name === 'war') fighters(); if (name === 'fire' && was.q >= 1) was.q = 0; if (name === 'burnt' && was.q <= 0) was.q = 1; if (!to.q) was.q = 0; was.to = to; was.sail = boat ? 1 : 0; wake();
    },
    spot(n) { const q = n === 'ferry' ? [was ? was.bx : 1300, 1366, 1290] : SPOTS[n]; return q && { name: [sx(q[0]), sy(q[1])], at: [sx(q[0]), sy(q[2])] }; },
    get hero() { return hero && hero.x ? { x: hero.x, y: sy(1112), w: hero.w } : null; },
    point(x) { if (hero) { hero.to = x; hero.free = now + 2600; wake(); } },
    season(v) { if (season !== (v || '')) { season = v || ''; wake(); } }, // 'spring' for the last crossing, nothing for the summer of the story
    next(i) { next = i; wake(); }, sign(slowly) { signing = true; if (!slowly) signed = 1; wake(); }, unsign() { signing = false; signed = 0; },
    set(list, cracks = []) { for (let i = 0; i < 7; i++) { built[i] = list[i] ? 1 : 0; crack[i] = cracks[i] ? 1 : 0; } wake(); },
    light(a, b, now) { litTo = [a ? 1 : 0, b ? 1 : 0]; if (now) lit = litTo.slice(); wake(); },
    build(i, tap, end) { const k = BAYS[i].k; job = { i, c: sheet(200 * k, BAYP * k), p: 0, n: 0, ms: 5200, t: 0, tap, end }; wake(); },
    hurry() { if (job) job.p = Math.max(job.p, .97); },
    walk(n) { walkers = n ? people(12, n, 1) : []; wake(); }, // with the player among them
    sway(i) { sway = { i, t: now }; wake(); }, glow(i) { glow[i] = 1; wake(); }, crack(i, on) { crack[i] = on ? 1 : 0; wake(); },
    at(px, py) { const x = wx(px), y = (py - focus.y) / cam.z + cam.y; const bay = x > X0 && x < X0 + 7 * BAY && y > T - 30 && y < WATER + 40 ? Math.floor((x - X0) / BAY) : -1; let verse = -1; if (y > WATER + 40) { let best = 1e9; for (const l of LINES) { const d = Math.abs(l.y - y); if (d < best) { best = d; verse = l.v; } } } return { bay, verse }; },
    bayRect(i) { return { x: (X0 + i * BAY - goal.x) * goal.z + focusGoal.x, y: (T - goal.y) * goal.z + focusGoal.y, w: BAY * goal.z, h: (WATER - T) * goal.z }; }, // where it will be when the view has settled
    sleep(v) { awake = !v; if (awake) wake(); }
  };
})();
