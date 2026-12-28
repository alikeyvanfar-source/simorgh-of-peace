'use strict';
/* The storyteller's curtain. For centuries storytellers in Iran have hung up a painted cloth and shown the people of the Shahnameh on it with a stick.
   Here the cloth is one long piece that slides along its rod: ten parts, from the poem and its poet to the thesis. For the last part it is rolled up, and the bridge of the game stands behind it. */
const Curtain = (() => {
  const { W, H } = Sets, { INK, P, sheet } = Folk, C = Craft, F = Tale.still, clamp = (v, a, b) => a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v)), soft = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const sit = { pose: 'sit' }, L = { flip: true }, sad = { mood: 'sad' }, open = { near: [84, 24, 1, 'open'] }, mix = (...a) => Object.assign({}, ...a);

  /* who stands where: [person of cast.js, x, y, size, posture]. The people of one part stand side by side, also when they never met in the poem. */
  const PART = {
    book: { three: 1 },
    poet: { set: ['meadow-spring'], who: { ferdowsi: ['ferdowsi', 640, 846, 1.42, mix(sit, { holdN: 'reed', near: [105.8, 60, 1], holdF: 'page', far: [43, 98, 1], crossF: 1, tilt: .14 })] }, props: [['bookstand', 974, 874, 1.36, 0, 900], ['inkbox', 1108, 912, 1.3], ['books', 440, 880, 1.25, 0, 800]] },
    age1: { set: ['damavand'], who: { zahhak: ['zahhak', 772, 806, .9, mix(L, sit, sad, { near: [56, 40, 1, 'fist'], far: [40, 40, -1, 'fist'], chained: 1 })], faranak: ['faranak', 1300, 900, 1.12, mix(L, { near: [52, 34, 1, 'open'] })], fereydun: ['fereydun', 1080, 916, 1.16, mix(L, { holdN: 'mace', near: [96, 56, 1] })], kaveh: ['kavehflag', 380, 908, 1.12, { holdF: 'kaviani', far: [66, -4, -1], near: [74, 40, 1, 'open'] }] } },
    sons: { set: ['hall-fereydun'], who: { oldfereydun: ['oldfereydun', 1130, 752, 1.04, mix(sit, L, open)], salm: ['salm', 250, 878, 1.06, { near: [60, 40, 1, 'open'] }], tur: ['tur', 488, 906, 1.06, { mood: 'angry', holdN: 'lance', near: [-10, 84, 1] }], iraj: ['irajbare', 690, 912, 1.06, mix({ holdN: 'crown', near: [92, 10, 1] }, L)], manuchehr: ['manuchehr', 910, 926, 1.06, open] } },
    zal: { set: ['road-zal'], who: { goudarz: ['goudarz', 1330, 880, 1.06, mix(L, open)], kavus: ['kavus', 1120, 906, 1.08, mix(L, { near: [64, 26, 1, 'open'] })], zal: ['zal', 270, 878, 1.08, { near: [70, -40, 1, 'open'] }], rostam: ['rostam', 510, 914, 1.06, { holdN: 'mace', near: [92, 54, 1] }], sohrab: ['sohrab', 800, 906, 1.04, mix(L, { near: [64, 34, 1, 'open'] })] }, props: [['simorgh', 790, 250, .74, 0]] },
    turan: { set: ['hall-turan'], who: { afrasiyab: ['afrasiyab', 1130, 752, 1.04, mix(sit, L, open)], garsivaz: ['garsivaz', 1356, 896, 1.04, mix(L, { near: [66, -26, 1, 'open'] })], piran: ['piranhome', 960, 922, 1.06, mix(L, open)], siavash: ['siavash', 290, 890, 1.06, open], farangis: ['farangis', 500, 912, 1.04, mix(L, { near: [56, 30, 1, 'open'] })], khosrow: ['khosrow', 716, 922, 1.02, { near: [60, 34, 1, 'open'] }] } },
    last: { set: ['hall-goshtasp'], who: { goshtasp: ['goshtasp', 1130, 752, 1.04, mix(sit, L, { near: [96, 10, 1, 'point'] })], esfandiyar: ['esfandiyar', 850, 918, 1.08, mix(L, { near: [66, 34, 1, 'open'] })], bahman: ['bahman', 612, 916, 1.06, { near: [60, 30, 1, 'open'] }], rostamplain: ['rostamplain', 330, 906, 1.08, open] } },
    age3: { set: ['river-done'], who: { shapur: ['shapur', 480, 898, 1.12, { near: [84, 10, 1, 'open'] }], baranush: ['baranush', 760, 918, 1.12, mix(L, { near: [80, -30, 1, 'point'] })], caesar: ['caesar', 1040, 906, 1.1, mix(L, { near: [56, 30, 1, 'open'] })] } },
    thesis: { leaves: 1 },
    game: { away: 1 }
  };
  const KEYS = Object.keys(PART);
  /* the three ages, side by side under three arches */
  const THREE = [{ set: ['damavand'], cx: 862, who: { zahhak: ['zahhak', 772, 806, .9, mix(L, sit, sad, { near: [56, 40, 1, 'fist'], far: [40, 40, -1, 'fist'], chained: 1 })], fereydun: ['fereydun', 962, 934, 1.16, mix(L, { holdN: 'mace', near: [84, 60, 1] })] } },
    { set: ['road-zal'], cx: 800, who: { zal: ['zal', 656, 912, 1.2, { near: [60, -30, 1, 'open'] }], rostam: ['rostam', 832, 934, 1.12, mix(L, { holdN: 'mace', near: [-10, 80, 1] })] } },
    { set: ['river-done'], cx: 800, who: { shapur: ['shapur', 708, 920, 1.2, { near: [66, 14, 1, 'open'] }], baranush: ['baranush', 894, 934, 1.2, mix(L, { near: [66, -18, 1, 'point'] })] } }];

  THREE[0].who.fereydun = ['fereydun', 934, 930, 1.08, mix(L, { holdN: 'mace', near: [-10, 78, 1] })]; /* the mace on the outer side: its head covers neither the snakes nor a face */

  let sub = null; // during a jump over several parts: the old part hangs right beside the new one
  PART.age1.who.zahhak = THREE[0].who.zahhak = ['zahhakbound', 771, 806, .88, mix(L, sit, sad, { near: [-92, -26, -1], far: [92, -26, 1], holdN: 'shackle', holdF: 'shackle', chained: 1 })]; // without crown and coat, his arms in irons
  let host, cv, g, O = null, R = null, free = { l: 0, r: 0, t: 0, b: 0 }, dpr = 1, raf = 0, last = 0, T = 0, at = 0, pos = 0, from = 0, k = 1, lift = 0, made = {}, art = {}, hot = null, told = null;
  const rtl = () => O && O.lang === 'fa', still = () => Calm.matches;

  /* ---------- the parts ---------- */
  function scene(i) { // built when it is first needed; only the neighbors are kept
    const key = KEYS[i], p = PART[key]; if (made[key]) return made[key]; if (p.away) return null;
    if (p.three) return made[key] = { three: THREE.map((s) => F.build(s, 1)) }; if (p.leaves) return made[key] = { leaves: 1 }; const S = F.build(p, 1); S.look = 'wide'; return made[key] = S;
  }
  function keep(i) { for (const n of KEYS) if (made[n] && Math.abs(KEYS.indexOf(n) - i) > 1) delete made[n]; const sets = [i - 1, i, i + 1].flatMap((j) => { const p = PART[KEYS[j]]; return !p ? [] : p.set ? [p.set[0]] : p.three ? THREE.map((s) => s.set[0]) : []; }); sets.forEach((n) => Sets.leaf(n)); }

  function archway(q, x, y, w, h) { const s = x + w / 2, r = Math.min(w * .52, h * .46); return `M${x} ${y + h} L${x} ${y + r} C${x} ${y + r * .46} ${x + w * .24} ${y + r * .3} ${s} ${y} C${x + w * .76} ${y + r * .3} ${x + w} ${y + r * .46} ${x + w} ${y + r} L${x + w} ${y + h}Z`; }
  function ages(S, x, y, w, h, d) { // the picture of the first part: every age of the poem in its own arch
    const n = 3, gap = Math.max(8, w * .022), pad = gap, top = Math.max(26, h * .12), aw = (w - 2 * pad - (n - 1) * gap) / n, ah = h - top - pad, key = [w, h, dpr].map(Math.round).join();
    if (art.agesKey !== key) { const c = sheet(w * dpr, h * dpr), q = c.getContext('2d'); q.scale(dpr, dpr); q.lineJoin = 'round'; const all = new Path2D(); all.rect(0, 0, w, h); C.scroll(q, all, [0, 0, w, h], '#22357f', { z: clamp(h * .13, 26, 60), seed: 12, stem: '#c9a042', leaf: ['#d7ab4c', '#6fae9c'], fl: ['#f6efe0', '#e0685a', '#8fb8dc', '#e6c47a'] });
      for (let i = 0; i < n; i++) { const a = P(archway(q, pad + i * (aw + gap), top, aw, ah)); q.globalCompositeOperation = 'destination-out'; q.fill(a); q.globalCompositeOperation = 'source-over'; for (const [lw, col] of [[7, '#5b3a10'], [5, '#d7ab4c'], [1.4, '#fff1c4']]) { q.lineWidth = lw; q.strokeStyle = col; q.stroke(a); } } art.ages = c; art.agesKey = key; }
    S.three.forEach((s, i) => { const j = rtl() ? n - 1 - i : i, ax = x + pad + j * (aw + gap), ay = y + top, a = P(archway(g, ax, ay, aw, ah)); F.step(s, d, T, false); const z = Math.max(aw / 860, ah / 1000); s.cam = { x: clamp(THREE[i].cx, aw / 2 / z, W - aw / 2 / z), y: clamp(1000 - ah / 2 / z, ah / 2 / z, 1000 - ah / 2 / z), z }; g.save(); g.clip(a); F.view(s, g, ax, ay, aw, ah, still() ? 0 : T); g.restore(); });
    g.drawImage(art.ages, x, y, w, h); art.box = S.three.map((_, i) => { const j = rtl() ? n - 1 - i : i; return [x + pad + j * (aw + gap), y, aw, top, ah]; });
    let fs = clamp(aw * .125, 17, 34); g.font = `400 ${fs}px Lalezar, serif`; fs *= Math.min(1, ...O.ages.map((s, i) => (art.box[i][2] - 12) / (g.measureText(s).width + fs * .5))); g.font = `400 ${fs}px Lalezar, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; if (fs > 9.5) O.ages.forEach((s, i) => { const [ax, ay, w1, t1, h1] = art.box[i], ty = ay + t1 + h1 - fs * .95; const tw = Math.min(w1 - 10, g.measureText(s).width + fs * 1.3); g.fillStyle = 'rgba(29,42,98,.93)'; g.strokeStyle = '#d7ab4c'; g.lineWidth = 1.6; const b = new Path2D(); b.roundRect(ax + w1 / 2 - tw / 2, ty - fs * .72, tw, fs * 1.44, 4); g.fill(b); g.stroke(b); g.fillStyle = '#fdf5df'; g.fillText(s, ax + w1 / 2, ty + fs * .04); });
  }
  function leaves(x, y, w, h) { // the thesis as an open book
    const key = [w, h, dpr, O.lang].map(String).join(); if (art.leavesKey !== key) {
      const c = sheet(w * dpr, h * dpr), q = c.getContext('2d'); q.scale(dpr, dpr); q.lineJoin = 'round'; const all = new Path2D(); all.rect(0, 0, w, h); C.scroll(q, all, [0, 0, w, h], '#5c2338', { z: clamp(h * .15, 30, 70), seed: 21, stem: '#c98f4a', leaf: ['#d7ab4c', '#8a9f6a'], fl: ['#f3d9c4', '#d7806a', '#e6c47a', '#8fb8dc'] });
      const bw = Math.min(w * .86, h * 1.36), bh = bw * .62, bx = (w - bw) / 2, by = (h - bh) / 2, half = bw / 2; q.save(); q.shadowColor = 'rgba(20,8,10,.55)'; q.shadowBlur = 24; q.shadowOffsetY = 8; q.fillStyle = '#4a1f2a'; q.fillRect(bx - 8, by - 6, bw + 16, bh + 14); q.restore(); q.strokeStyle = '#d7ab4c'; q.lineWidth = 1.6; q.strokeRect(bx - 5, by - 3, bw + 10, bh + 8);
      for (const s of [0, 1]) { const px = bx + s * half, G = q.createLinearGradient(px, 0, px + half, 0), dk = 'rgba(120,80,40,.34)'; q.fillStyle = '#f7efdb'; q.fillRect(px, by, half, bh); G.addColorStop(s ? 0 : 1, dk); G.addColorStop(s ? .16 : .84, 'rgba(120,80,40,0)'); q.fillStyle = G; q.fillRect(px, by, half, bh); C.jadval(q, px + half * .1, by + bh * .09, half * .8, bh * .82, Math.max(3, bw * .008));
        const fa = s === 1, title = O.thesis[fa ? 1 : 0], who = O.author[fa ? 1 : 0], fs = clamp(half * .078, 11, 25), cx = px + half / 2, maxw = half * .68; q.fillStyle = '#2a1a1c'; q.textAlign = 'center'; q.direction = fa ? 'rtl' : 'ltr'; q.font = `600 ${fs}px "Markazi Text", serif`; const rows = []; let row = ''; for (const word of title.split(' ')) { const next = row ? row + ' ' + word : word; if (q.measureText(next).width > maxw && row) { rows.push(row); row = word; } else row = next; } rows.push(row);
        const lh = fs * 1.24, ty = by + bh * .44 - (rows.length - 1) * lh / 2; rows.forEach((r, i) => q.fillText(r, cx, ty + i * lh)); q.font = `400 ${fs * .86}px "Markazi Text", serif`; q.fillStyle = '#6a2a24'; q.fillText(who, cx, by + bh * .8); C.band(q, px + half * .3, by + bh * .16, half * .4, Math.max(6, bh * .03), 'bead', { a: '#22357f', rule: 0 }); }
      q.strokeStyle = 'rgba(70,40,20,.6)'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(w / 2, by); q.lineTo(w / 2, by + bh); q.stroke(); art.leaves = c; art.leavesKey = key; } g.drawImage(art.leaves, x, y, w, h);
  }

  /* ---------- people: names, and who is meant ---------- */
  const crew = (S) => S.who ? [...S.props.filter((p) => p.thing === 'simorgh').map((p) => ({ id: 'simorgh', bird: 1, L: {}, s: { x: p.x + 40 * p.s, y: p.y + 330 * p.s, s: p.s, pose: 'fly' } })), ...Object.values(S.who)] : [], one = (S, id) => crew(S).find((A) => A.id === id); // everybody with a name in this part, the bird in the sky too
  const tall = (A) => A.bird ? 560 * A.s.s : (A.s.pose === 'sit' ? 238 : A.s.pose === 'kneel' ? 242 : 372) * A.s.s * (A.L.size || 1);
  const spotOf = (S, A, up) => { const c = S.cam; return [R.x + R.w / 2 + (A.s.x - c.x) * c.z, R.y + R.h / 2 + (A.s.y - tall(A) * up - c.y) * c.z]; };
  function names(S) { // under everybody the name; the one who is meant stands in light
    const z = S.cam.z, fs = clamp(30 * z, 16, 27), me = told || hot, box = []; g.save(); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; g.direction = rtl() ? 'rtl' : 'ltr';
    for (const A of crew(S)) { const n = O.names[A.id]; if (!n) continue; const seat = A.s.pose === 'sit' && A.id !== 'zahhak' && A.id !== 'ferdowsi', [x, y] = A.bird ? spotOf(S, { ...A, s: { ...A.s, x: A.s.x - 170 * A.s.s } }, .3) : spotOf(S, A, seat ? -.34 : -.1), on = A.id === me; g.font = `400 ${on ? fs * 1.12 : fs}px Lalezar, "Markazi Text", serif`; const w = g.measureText(n).width / 2 + 5; box.push({ A, n, on, w, x: clamp(x, R.x + w + 4, R.x + R.w - w - 4), y: Math.min(y + fs * .2, R.y + R.h - fs * .42) }); }
    for (let r = 0; r < 8; r++) box.forEach((a, i) => box.slice(0, i).forEach((b) => { const over = a.w + b.w + 10 - Math.abs(a.x - b.x); if (over <= 0 || Math.abs(a.y - b.y) > fs) return; const m = a.x < b.x ? -1 : 1; a.x = clamp(a.x + m * over / 2, R.x + a.w + 4, R.x + R.w - a.w - 4); b.x = clamp(b.x - m * over / 2, R.x + b.w + 4, R.x + R.w - b.w - 4); }));
    for (const b of box) { g.font = `400 ${b.on ? fs * 1.12 : fs}px Lalezar, "Markazi Text", serif`; g.strokeStyle = INK; g.lineWidth = fs * .3; g.strokeText(b.n, b.x, b.y); g.fillStyle = b.on ? '#ffdf86' : '#fff6dc'; g.fillText(b.n, b.x, b.y); } g.restore();
  }
  function light(S) { const A = one(S, told || hot); if (!A) return; const [x, y] = spotOf(S, A, .5), r = tall(A) * S.cam.z * .78; g.save(); g.beginPath(); g.rect(R.x, R.y, R.w, R.h); g.clip(); g.globalCompositeOperation = 'soft-light'; Sets.glow(g, x, y, r, 'rgba(255,240,180,.95)'); g.restore(); }

  /* ---------- the cloth ---------- */
  function cloth() { // borders, seams, fringe: painted once for each size
    const { w, h, b, cw, ch } = R, key = [cw, ch, b, dpr].join(); if (art.key === key) return; art.key = key; const one = (W1, H1, f) => { const c = sheet(W1 * dpr, H1 * dpr), q = c.getContext('2d'); q.scale(dpr, dpr); f(q); return c; }, E = { a: '#7a1f30', b: '#f3ead6', u: '#d7ab4c', e: '#e0a05a', d: '#4f9a92', rule: 0 }, unit = cw + b;
    art.rail = one(unit, b, (q) => { q.fillStyle = '#7a1f30'; q.fillRect(0, 0, unit, b); C.band(q, 0, b * .14, unit, b * .72, 'lotus', E); q.fillStyle = '#d7ab4c'; q.fillRect(0, b * .06, unit, 1.4); q.fillRect(0, b * .9, unit, 1.4); });
    art.seam = one(b, ch, (q) => { q.fillStyle = '#7a1f30'; q.fillRect(0, 0, b, ch); C.band(q, b * .14, 0, b * .72, ch, 'lotus', E, 1); q.fillStyle = '#d7ab4c'; q.fillRect(b * .06, 0, 1.4, ch); q.fillRect(b * .9, 0, 1.4, ch); });
    art.fringe = one(unit, R.fr, (q) => { const n = Math.round(unit / 5); for (let i = 0; i < n; i++) { q.strokeStyle = i % 5 ? '#e9dcb8' : '#c2472f'; q.lineWidth = 2; q.lineCap = 'round'; q.beginPath(); q.moveTo(2.5 + i * 5, 0); q.lineTo(2.5 + i * 5 + (i % 3 - 1), R.fr - 2 - (i % 4)); q.stroke(); } });
    art.fold = one(unit, 1, (q) => { const G = q.createLinearGradient(0, 0, unit, 0), n = Math.max(4, Math.round(unit / 150)); for (let i = 0; i <= n * 2; i++) G.addColorStop(i / (n * 2), i % 2 ? 'rgba(255,248,225,.10)' : 'rgba(40,14,12,.13)'); q.fillStyle = G; q.fillRect(0, 0, unit, 1); });
  }
  function rod() { // the wooden rod with its two knobs, and the rings the cloth hangs on
    const { x0, x1, ry, rh } = R, G = g.createLinearGradient(0, ry, 0, ry + rh); G.addColorStop(0, '#c98a54'); G.addColorStop(.45, '#8a4e2c'); G.addColorStop(1, '#4e2716'); g.fillStyle = G; g.fillRect(x0, ry, x1 - x0, rh); for (const x of [x0, x1]) { g.fillStyle = '#5b3a10'; g.beginPath(); g.arc(x, ry + rh / 2, rh * .86, 0, 7); g.fill(); g.fillStyle = '#d7ab4c'; g.beginPath(); g.arc(x, ry + rh / 2, rh * .72, 0, 7); g.fill(); g.fillStyle = '#fff1c4'; g.beginPath(); g.arc(x - rh * .2, ry + rh * .3, rh * .2, 0, 7); g.fill(); }
  }
  function draw(d) {
    const { cx, cy, cw, ch, b, x0, x1, ry, rh, fr } = R, unit = cw + b, off = pos * unit * (rtl() ? -1 : 1), y1 = cy + ch, up = soft(lift), low = y1 - up * (ch + b * 2 - 2), top = cy - b; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, R.W, R.H); cloth();
    if (up < 1) {
      g.save(); g.beginPath(); g.rect(x0, top, x1 - x0, Math.max(0, low + b - top)); g.clip(); const n0 = Math.floor(pos), list = [n0 - 1, n0, n0 + 1, n0 + 2].filter((i) => i >= 0 && i < KEYS.length);
      for (const i of list) { const X = cx + (rtl() ? -1 : 1) * i * unit - off; if (X > x1 + 2 || X + cw < x0 - 2) continue; const S = scene(sub && sub.at === i ? sub.part : i); g.save(); g.beginPath(); g.rect(X, cy, cw, ch); g.clip(); if (!S) { g.fillStyle = '#7a1f30'; g.fillRect(X, cy, cw, ch); } else if (S.three) ages(S, X, cy, cw, ch, d); else if (S.leaves) leaves(X, cy, cw, ch); else { R.x = X; R.y = cy; R.w = cw; R.h = ch; F.step(S, d, T, false); F.aim(S, cw, ch, T, 9); F.view(S, g, X, cy, cw, ch, still() ? 0 : T); light(S); names(S); } g.restore(); }
      R.x = cx; for (let j = -1; j <= 1; j++) { const m = ((-off) % unit + unit) % unit, X = cx - b + m + j * unit; g.drawImage(art.seam, X, cy, b, ch); g.drawImage(art.rail, X, cy - b, unit, b); g.drawImage(art.rail, X, y1, unit, b); g.drawImage(art.fold, X, cy - b, unit, ch + 2 * b); }
      g.restore();
    }
    if (up <= 0) { g.save(); g.beginPath(); g.rect(x0, y1 + b, x1 - x0, fr + 2); g.clip(); const m = ((-off) % unit + unit) % unit; for (let j = -1; j <= 1; j++) g.drawImage(art.fringe, cx - b + m + j * unit, y1 + b, unit, fr); g.restore(); }
    else { const r = 9 + up * 7, yy = Math.max(top + 2, low + b), G = g.createLinearGradient(0, yy, 0, yy + 2 * r); G.addColorStop(0, '#5a1524'); G.addColorStop(.3, '#b04a50'); G.addColorStop(.6, '#7a1f30'); G.addColorStop(1, '#3f0f1a'); g.fillStyle = G; g.fillRect(x0 + 6, yy, x1 - x0 - 12, 2 * r); g.fillStyle = '#d7ab4c'; for (const k of [.18, .82]) g.fillRect(x0 + 6, yy + 2 * r * k, x1 - x0 - 12, 1.2); } // the rolled cloth
    const m = ((-off) % 92 + 92) % 92; g.strokeStyle = '#5b3a10'; for (let X = x0 + m - 60; X < x1; X += 92) if (X > x0 + 8 && X < x1 - 8) { for (const [w1, c] of [[4.4, '#5b3a10'], [2.6, '#d7ab4c']]) { g.strokeStyle = c; g.lineWidth = w1; g.beginPath(); g.ellipse(X, ry + rh / 2 + 2, 6, rh * .8 + 3, 0, 0, 7); g.stroke(); } } rod();
  }

  /* ---------- time ---------- */
  function tick(ts) {
    raf = requestAnimationFrame(tick); const move = k < 1 || (PART[KEYS[at]].away ? lift < 1 : lift > 0); if (ts - last < (move ? 15 : 32)) return; const d = Math.min(.07, last ? (ts - last) / 1000 : .03); last = ts; T += d;
    if (k < 1) { k = Math.min(1, k + d / .95); pos = from + (goalOf(at) - from) * soft(k); if (k >= 1) { sub = null; keep(at); } } const w = PART[KEYS[at]].away && k >= 1 ? 1 : 0; if (lift !== w) lift = clamp(lift + (w ? 1 : -1) * d / .9, 0, 1); if (w && lift >= 1 && art.idle) return; art.idle = w && lift >= 1; draw(d);
  }
  const goalOf = (i) => PART[KEYS[i]].away ? i - 1 : i; // the last part is not on the cloth: the cloth is rolled up
  function rest() { cancelAnimationFrame(raf); raf = 0; last = 0; art.idle = 0; if (!O || !R) return; if (still()) { k = 1; sub = null; pos = goalOf(at); lift = PART[KEYS[at]].away ? 1 : 0; const now = () => { if (O && still()) draw(9); }; now(); const sets = PART[KEYS[at]].three ? THREE.map((s) => s.set[0]) : PART[KEYS[at]].set ? [PART[KEYS[at]].set[0]] : []; sets.forEach((n) => Sets.leaf(n, now)); setTimeout(now, 900); } else raf = requestAnimationFrame(tick); }
  function fit() {
    if (!O) return; dpr = Math.min(2, devicePixelRatio || 1); const W0 = Math.max(120, innerWidth - free.l - free.r), H0 = Math.max(110, innerHeight - free.t - free.b), slim = W0 < 560 || H0 < 330, m = slim ? 8 : 16, b = slim ? 11 : clamp(Math.min(W0, H0) * .05, 18, 30), rh = slim ? 7 : 10, fr = slim ? 7 : 12, ry = slim ? 5 : 10, cx = m + b, cy = ry + rh + (slim ? 5 : 8) + b;
    Object.assign(host.style, { left: free.l + 'px', top: free.t + 'px', width: W0 + 'px', height: H0 + 'px' }); cv.width = Math.round(W0 * dpr); cv.height = Math.round(H0 * dpr); R = { W: W0, H: H0, b, rh, fr, ry, cx, cy, cw: W0 - 2 * cx, ch: H0 - cy - b - fr - (slim ? 3 : 8), x0: m, x1: W0 - m }; Object.assign(R, { x: R.cx, y: R.cy, w: R.cw, h: R.ch }); Folk.detail(clamp(R.ch / 1000 * 1.35 * dpr, .8, 1.8)); rest();
  }
  function hit(px, py) { const S = made[KEYS[at]]; if (!S || !S.who || !S.cam || k < 1) return null; const r = host.getBoundingClientRect(), x = px - r.left, y = py - r.top; if (x < R.cx || x > R.cx + R.cw || y < R.cy || y > R.cy + R.ch) return null; let best = null; for (const A of crew(S)) { const [ax, ay] = spotOf(S, A, .5), h = tall(A) * S.cam.z, w = h * (A.s.pose === 'sit' ? .5 : A.bird ? .56 : .27); if (Math.abs(x - ax) < w && y > ay - h * .56 && y < ay + h * .62 && (!best || best.bird || A.s.y > best.s.y)) best = A; } return best && best.id; }
  const place = (id, up = .5) => { const S = made[KEYS[at]], A = S && S.cam && one(S, id); if (!A || !S.cam || !host || host.hidden) return null; const r = host.getBoundingClientRect(), [x, y] = spotOf(S, A, up); return [r.left + x, r.top + y, tall(A) * S.cam.z]; };

  return {
    parts: KEYS, people: (i) => { const p = PART[KEYS[i]] || {}; return [...(p.props || []).filter((x) => x[0] === 'simorgh').map((x) => x[0]), ...Object.keys(p.who || {})]; }, dress: (i, id) => { const w = (PART[KEYS[i]] || {}).who; return w && w[id] ? w[id][0] : null; },
    init(el) { host = el; host.innerHTML = '<canvas></canvas>'; cv = host.firstChild; g = cv.getContext('2d'); Calm.listen(() => rest()); },
    /* o: {lang, names: {id: name}, ages: [three names], thesis: [title, title], author: [name, name], hover(id, where)} */
    open(o, i) { const was = O, same = was && was.lang === o.lang; O = o; hot = told = null; if (!same) { art = {}; } if (!was) { at = i; pos = goalOf(i); k = 1; lift = PART[KEYS[i]].away ? 1 : 0; } else if (i !== at) { const go = goalOf(i), old = Math.round(pos); if (Math.abs(go - pos) > 1.5) { pos = go + (go > pos ? -1 : 1); sub = { at: pos, part: sub && old === sub.at ? sub.part : old }; } from = pos; at = i; k = 0; if (scene(i)) Sets.leaf((PART[KEYS[i]].set || ['damavand'])[0]); } if (k >= 1) keep(i); host.hidden = false; fit(); },
    area(f) { const key = [f.l, f.t, f.r, f.b, innerWidth, innerHeight, dpr].map(Math.round).join(); free = f; if (O && (!R || R.key !== key)) { fit(); if (R) R.key = key; } },
    point(id) { if (told === id) return; told = id; if (still() && O) draw(9); }, over(id) { if (hot === id) return; hot = id; if (still() && O) draw(9); },
    hit, place, get aim() { const p = (told || hot) && place(told || hot, .62); return p && [p[0], p[1]]; }, get at() { return at; }, get open_() { return !!O; },
    close() { if (!O) return; O = null; sub = null; cancelAnimationFrame(raf); raf = 0; made = {}; art = {}; R = null; host.hidden = true; }, repaint() { if (O) { art = {}; fit(); } }
  };
})();
