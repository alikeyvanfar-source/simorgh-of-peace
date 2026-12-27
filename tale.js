'use strict';
/* The story book. Every scene is a painted leaf in a ruled frame, and the teller stands beside it in the margin.
   Every sentence can move the picture: who is there, what they do, how close we look. */
const Tale = (() => {
  const { W, H } = Sets, { INK, GOLD, sheet } = Folk, C = Craft, TAU = 6.2832;
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), clamp = (v, a, b) => a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, soft = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const LIVE = { fish: 1, simorgh: 1 }, DROPS = { torn: 1, crowndown: 1, helmdown: 1, chair: 1 };

  /* ---------- a scene: its place, its people, its things ---------- */
  function person(id, [cast, x, y, s = 1, o = {}], i = 0) { const goal = Object.assign({ x, y, s, ph: i * 1.9 }, o); return { id, cast, L: Cast[cast], goal, s: Object.assign({}, goal), arm: {}, f: 1 }; }
  function crew(crowd, set, k) { // the people who only watch, painted once
    if (!crowd.length) return null; const c = sheet(W * k, H * k), g = c.getContext('2d'); g.scale(k, k); const low = Sets.about(set).rail; if (low) { g.save(); g.beginPath(); g.rect(0, 0, W, low); g.clip(); } crowd.map((a, i) => person('c' + i, a, i)).sort((a, b) => a.s.y - b.s.y).forEach((A) => Folk.draw(g, A.L, A.s, A.s.ph)); if (low) g.restore(); return c;
  }
  function build(scene, k = 1.3) {
    const S = { scene, set: scene.set, who: {}, look: 'wide', lasso: null, say: null, cam: null, tint: Sets.tint(scene.set), own: scene.set[0] === 'game', f: Sets.ready(scene.set) ? 1 : 0 };
    if (!S.own) { Sets.leaf(scene.set[0]); S.crew = crew(scene.crowd || [], scene.set, k); } let i = 0; for (const [id, a] of Object.entries(scene.who || {})) S.who[id] = person(id, a, ++i);
    S.props = (scene.props || []).map(([thing, x, y, s = 1, hid, z = y]) => ({ thing, x, y, z, s, a: hid ? 0 : 1, goal: hid ? 0 : 1, pic: null })); return S;
  }
  const look = (A) => A.cast + '|' + (A.goal.pose || '') + '|' + (A.goal.horse || '') + '|' + (A.goal.empty || '');
  function cue(S, q, hooks = {}) {
    S.say = null; S.t0 = null; S.tagged = q && q.tag || null; for (const [k, v] of Object.entries(q || {})) {
      if (k === 'look') S.look = v; else if (k === 'say') S.say = v; else if (k === 'lasso') S.lasso = v; else if (k === 'paint') S.paint = v; else if (k === 'tag') { if (hooks.tag) hooks.tag(v); } else if (k === 'show') S.props.forEach((p) => { if (p.thing === v) p.goal = 1; });
      else if (S.who[k]) { const A = S.who[k], was = look(A), old = { L: A.L, s: Object.assign({}, A.s), }, { as, jump, ...o } = v; Object.assign(A.goal, o); if (as) { A.cast = as; A.L = Cast[as]; } if (look(A) !== was || jump) { A.old = old; A.f = 0; for (const n of ['pose', 'horse', 'empty']) A.s[n] = A.goal[n]; if (jump) { A.s.x = A.goal.x; A.s.y = A.goal.y; } } }
    }
  }
  const POSE = (s) => s.horse ? 'ride' : s.pose || 'stand';
  function move(A, dt, t, S, voice) {
    const s = A.s, G = A.goal, rest = Folk.REST[POSE(G)], snap = dt > 5; for (const k of ['mood', 'holdN', 'holdF', 'crossF', 'chained', 'jumped']) s[k] = G[k]; s.pose = G.pose; s.horse = G.horse; s.empty = G.empty;
    const dx = G.x - s.x, far = Math.abs(dx) > 1.5; s.walk = 0; s.gait = 0;
    if (far && !snap) { const gal = G.gait > 1.5, v = (s.horse ? gal ? 470 : 150 : Math.abs(dx) > 500 ? 330 : 185) * Math.min(1, .35 + Math.abs(dx) / 60), d = Math.sign(dx) * Math.min(Math.abs(dx), v * dt); s.x += d; s.step = (s.step || 0) + Math.abs(d) / (s.horse ? gal ? 330 : 190 : 118); s.flip = dx < 0; if (s.horse) s.gait = gal ? 2 : 1; else s.walk = 1; } else { s.x = G.x; s.flip = !!G.flip; }
    s.y = snap ? G.y : lerp(s.y, G.y, 1 - Math.exp(-dt * 5)); const e = snap ? 1 : 1 - Math.exp(-dt * 6.5), slow = snap ? 1 : 1 - Math.exp(-dt * 3.2);
    s.a = G.a === undefined ? s.a === undefined ? undefined : lerp(s.a, 1, slow) : lerp(s.a === undefined ? 1 : s.a, G.a, slow); s.lean = lerp(s.lean || 0, G.lean || 0, e); s.tilt = lerp(s.tilt || 0, G.tilt || 0, e); s.talk = S && S.say === A.id && voice;
    for (const k of ['near', 'far']) { const T = G[k] || rest[k], c = A.arm[k] || (A.arm[k] = T.slice(0, 2)); c[0] = lerp(c[0], T[0], e); c[1] = lerp(c[1], T[1], e); const w = s.talk && k === 'near' && G[k] && !G.holdN ? [Math.sin(t * 2.9) * 7, Math.sin(t * 2.1 + 1) * 6] : s.walk && !G[k] ? [Math.sin(s.step * TAU) * (k === 'near' ? 13 : -13), 0] : [0, 0]; s[k] = [c[0] + w[0], c[1] + w[1], T[2], T[3]]; }
    if (A.f < 1) { A.f = Math.min(1, A.f + (snap ? 1 : dt / .32)); if (A.f >= 1) A.old = null; }
  }
  function step(S, dt, t, voice) { if (S.f < 1 && Sets.ready(S.set)) S.f = Math.min(1, S.f + dt / .4); for (const A of Object.values(S.who)) move(A, dt, t, S, voice); for (const p of S.props) p.a = dt > 5 ? p.goal : lerp(p.a, p.goal, 1 - Math.exp(-dt * 5)); }
  function prop(g, p, t) {
    if (p.a < .02) return; g.save(); g.globalAlpha *= p.a; const up = DROPS[p.thing] && p.goal ? (1 - p.a) * -46 : p.thing === 'simorgh' ? (1 - p.a) * -260 : 0; g.translate(p.x + (p.thing === 'simorgh' ? (1 - p.a) * 420 : 0), p.y + up); g.scale(p.s, p.s);
    if (LIVE[p.thing]) Sets.things[p.thing](g, t); else { if (!p.pic) { p.pic = sheet(1120, 992); const c = p.pic.getContext('2d'); c.scale(1.6, 1.6); c.translate(350, 520); Sets.things[p.thing](c, 0); } g.drawImage(p.pic, -350, -520, 700, 620); } g.restore();
  }
  function human(g, A, t) {
    const s = A.s; if (s.a !== undefined && s.a < .02) return;
    if (A.old && A.f < 1) { const o = A.old, a = o.s.a === undefined ? 1 : o.s.a; o.s.a = a * (1 - A.f); Folk.draw(g, o.L, o.s, t); o.s.a = a; const b = s.a; s.a = (b === undefined ? 1 : b) * A.f; Folk.draw(g, A.L, s, t); s.a = b; } else Folk.draw(g, A.L, s, t);
    if (s.chained) { g.save(); g.translate(s.x, s.y); g.scale(s.s, s.s); Sets.things.goldchain(g); g.restore(); }
  }
  function handOf(A) { // where the raised hand is
    const s = A.s, k = s.s * (A.L.size || 1), d = s.flip ? -1 : 1, [n, f] = [s.near || [0, 90], s.far || [0, 90]], [px, h] = f[1] < n[1] ? [31, f] : [-33, n], [x, y, u] = s.horse ? [-8, -44, .86] : [0, 0, 1], q = Math.min(1, 124 / (Math.hypot(h[0], h[1]) || 1)); return [s.x + d * k * (x + u * (px + h[0] * q)), s.y + k * (y + u * (-286 + h[1] * q))];
  }
  function rope(g, a, b, t) { // the lasso, from the thrower's hand to the other's waist
    const [x0, y0] = handOf(a), x1 = b.s.x, y1 = b.s.y - 226 * b.s.s, my = Math.min(y0, y1) - 60 + Math.sin(t * 3) * 8, d = Folk.P(`M${x0} ${y0} Q${(x0 + x1) / 2} ${my} ${x1 + 26} ${y1}`);
    g.lineCap = 'round'; for (const [c, w] of [['#4a2a16', 6.4], ['#d9b06a', 4]]) { g.strokeStyle = c; g.lineWidth = w; g.stroke(d); g.beginPath(); g.ellipse(x1, y1, 40, 12, -.1, 0, 7); g.stroke(); }
  }
  function draw(S, g, t) { // in the units of the scene
    Sets.paint(g, S.set, S.f); if (S.crew) g.drawImage(S.crew, 0, 0, W, H); Sets.live(g, S.set, t);
    const list = [...Object.values(S.who).map((A) => [A.s.y, () => human(g, A, t)]), ...S.props.map((p) => [p.thing === 'simorgh' ? 0 : p.thing === 'fish' ? 1 : p.z, () => prop(g, p, t)])].sort((a, b) => a[0] - b[0]); for (const [, f] of list) f();
    if (S.lasso && S.who[S.lasso[0]].s.a !== 0) rope(g, S.who[S.lasso[0]], S.who[S.lasso[1]], t);
    if (S.tint) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = S.tint; g.fillRect(-40, -40, W + 80, H + 80); g.restore(); } Sets.shine(g, S.set, S.who, t);
    for (const f of S.scene.fx || []) if (!calm.matches || f === 'stars') Sets.drift[f](g, t);
  }

  /* ---------- where we look ---------- */
  function frameOf(S, pw, ph, t) { // → {x, y, z}: the middle of the view and pixels per unit
    if (S.t0 === null || S.t0 === undefined) S.t0 = t; let [a, b, size] = S.look === 'wide' ? [800, 612, 1600] : S.look, cx = a, cy = b; if (typeof a === 'string') { const A = S.who[a], G = A.goal; size = b; cx = G.x + (G.flip ? -1 : 1) * size * .07; cy = G.y - (G.horse ? 215 : G.pose === 'sit' ? 132 : G.pose === 'kneel' ? 136 : 214) * G.s * (A.L.size || 1) - (A.L.hat === 'sasan' ? 26 : 8); }
    const low = Math.max(pw / W, ph / H), z = clamp(Math.min(pw / size, ph / (size * .72)), low, 3), half = pw / 2 / z; if (size / 2 > half + 20) { const xs = Object.values(S.who).filter((A) => (A.goal.a === undefined || A.goal.a > .3) && A.goal.x > -60 && A.goal.x < W + 60).map((A) => A.goal.x), lo = Math.max(cx - size / 2, Math.min(...xs, cx) - 130) + half, hi = Math.min(cx + size / 2, Math.max(...xs, cx) + 130) - half, who = S.tagged || S.say; if (who && S.who[who]) cx = S.who[who].goal.x; else if (lo >= hi) cx = (lo + hi) / 2; else { const u = calm.matches ? .5 : soft(clamp((t - S.t0 - .4) / 4.6, 0, 1)), f = O && O.lang === 'fa'; cx = lerp(f ? hi : lo, f ? lo : hi, u); } }
    return { x: clamp(cx, pw / 2 / z, W - pw / 2 / z), y: clamp(cy, ph / 2 / z, H - ph / 2 / z), z };
  }
  function aim(S, pw, ph, t, dt) {
    const G = frameOf(S, pw, ph, t); if (!S.cam || dt > 5 || calm.matches) { S.cam = Object.assign({ vx: 0, vy: 0, vz: 0 }, G); return S.cam; }
    const c = S.cam, w = 3.1, e = (p, v, to) => { const d = p - to, a = v + w * d, q = Math.exp(-w * dt); return [to + (d + a * dt) * q, (v - w * a * dt) * q]; }; [c.x, c.vx] = e(c.x, c.vx, G.x); [c.y, c.vy] = e(c.y, c.vy, G.y); const [lz, vz] = e(Math.log(c.z), c.vz, Math.log(G.z)); c.z = Math.exp(lz); c.vz = vz;
    c.z = Math.max(c.z, pw / W, ph / H); c.x = clamp(c.x, pw / 2 / c.z, W - pw / 2 / c.z); c.y = clamp(c.y, ph / 2 / c.z, H - ph / 2 / c.z); return c;
  }
  function view(S, g, x, y, w, h, t) { const c = S.cam; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x + w / 2, y + h / 2); g.scale(c.z, c.z); g.translate(-c.x + (calm.matches ? 0 : Math.sin(t * .23) * 3), -c.y + (calm.matches ? 0 : Math.sin(t * .31) * 2)); draw(S, g, t); g.restore(); }

  /* ---------- the page and the leaf that turns ---------- */
  const edge = (g, x, y, w, h, b) => C.jadval(g, x + b, y + b, w - 2 * b, h - 2 * b, b); // the ruled frame, measured from outside
  function turn(g, pic, q, th, dir, dark = .34) { // a leaf or a cover turns about its spine; q: where it lies; dir 1: the spine is on the left
    if (th < .012) { g.drawImage(pic, q.x, q.y, q.w, q.h); return; } if (th > 1.555) return; const n = 54, D = q.w * 3.2, cy = q.y + q.h / 2, X = (u) => { const a = u * q.w, m = D / (D - a * Math.sin(th)); return [a * Math.cos(th) * m, m]; }, sw = pic.width / n;
    for (let i = 0; i < n; i++) { const [x0, m0] = X(i / n), [x1, m1] = X((i + 1) / n), m = (m0 + m1) / 2; if (x1 - x0 < .05) continue; g.drawImage(pic, dir > 0 ? i * sw : pic.width - (i + 1) * sw, 0, sw, pic.height, dir > 0 ? q.x + x0 : q.x + q.w - x1, cy - q.h / 2 * m, x1 - x0 + (i < n - 1 ? .7 : 0), q.h * m); }
    const [x1, m1] = X(1), ax = dir > 0 ? q.x : q.x + q.w, bx = ax + dir * x1, f = g.createLinearGradient(ax, 0, bx, 0), s = Math.sin(th); f.addColorStop(0, `rgba(40,20,10,${dark * s * 1.2})`); f.addColorStop(.3, `rgba(40,20,10,${dark * s * .4})`); f.addColorStop(1, `rgba(40,20,10,${dark * s})`); g.save(); g.fillStyle = f; g.beginPath(); g.moveTo(ax, q.y); g.lineTo(bx, cy - q.h / 2 * m1); g.lineTo(bx, cy + q.h / 2 * m1); g.lineTo(ax, q.y + q.h); g.closePath(); g.fill(); g.strokeStyle = 'rgba(70,40,20,.55)'; g.lineWidth = 1; g.beginPath(); g.moveTo(bx, cy - q.h / 2 * m1); g.lineTo(bx, cy + q.h / 2 * m1); g.stroke(); g.restore();
  }

  /* ---------- the play ---------- */
  let el, cv, g, line, tag, card, bar, dots, R = null, art = {}, dpr = 1, raf = 0, last = 0, T = 0, O = null, now = null, prev = null, slide = 1, beats = [], at = 0, open = 1, wait = 0, ring = null, held = false, run = null, bind = null, flip = null, busy = false;
  const el$ = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; }, fa = () => O.lang === 'fa', say2 = (x) => x[fa() ? 1 : 0];
  const ICON = { back: 'M14.5 5 L7.5 12 L14.5 19', next: 'M9.5 5 L16.5 12 L9.5 19', pause: 'M8.5 5 L8.5 19 M15.5 5 L15.5 19', play: 'M8 5 L18.5 12 L8 19Z' }, icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true" class="${n === 'play' ? 'full' : ''}"><path d="${ICON[n]}"/></svg>`;

  function units(scene) { // one recording for each run of sentences, one for each verse
    const L = fa() ? 1 : 0, U = []; let c = null; scene.lines.forEach((l, j) => { if (l.v) { U.push({ lang: 'fa', parts: [l.v.join('،\n') + '.'], at: [[j, 'v']], gap: 420 }); U.push(c = { lang: O.lang, parts: [l.m[L]], at: [[j, 'm']] }); } else { if (!c) U.push(c = { lang: O.lang, parts: [], at: [] }); c.parts.push(l[L]); c.at.push([j, '']); } }); return U;
  }
  function start(tale, o) { // o: {lang, words, end(), menu(), from}
    O = Object.assign({ from: 0 }, o); O.tale = tale; O.scenes = o.scenes || tale.scenes; beats = []; O.units = O.scenes.map(units); O.units.forEach((us, i) => us.forEach((U, u) => U.at.forEach(([j, w], k) => { beats.push({ i, u, k, j, w }); }))); mount(); held = false; now = prev = null; slide = 1; open = o.curtain === false || calm.matches ? 1 : 0; T = 0; last = 0; ring = bind = flip = null; busy = false; at = 0; if (!gold.src) gold.src = 'art/margin.webp'; for (const x of O.scenes.slice(0, 2)) if (x.set[0] !== 'game') Sets.leaf(x.set[0]);
    layout(); if (open < 1) { title(); } else go(clamp(O.from, 0, beats.length - 1), 1); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); return api;
  }
  function mount() {
    const w = O.words; if (el) el.remove(); el = el$(`<section id="tale" tabindex="-1" aria-label="${say2(O.tale.title)}"><canvas aria-hidden="true"></canvas><div class="tag" aria-hidden="true"><b></b><span></span></div><div class="card"><h1>${say2(O.tale.title)}</h1></div><div class="band"><p class="head" aria-hidden="true">${say2(O.tale.title)}</p><div class="line" aria-live="polite"></div><div class="bar"><div class="ways" aria-hidden="true">${O.scenes.map(() => '<i></i>').join('')}</div><div class="keys"><button data-t="back" aria-label="${say2(w.back)}">${icon('back')}</button><button data-t="hold" class="hold" aria-label="${say2(w.pause)}">${icon('pause')}</button><button data-t="next" aria-label="${say2(w.next)}">${icon('next')}</button></div><div class="more"><button data-t="read">${say2(w.read)}</button><button data-t="skip">${say2(w.skip)}</button></div></div></div></section>`);
    (O.box || document.body).append(el); cv = el.querySelector('canvas'); g = cv.getContext('2d', { alpha: true }); line = el.querySelector('.line'); tag = el.querySelector('.tag'); card = el.querySelector('.card'); bar = el.querySelector('.band'); dots = [...el.querySelectorAll('.ways i')];
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) act(b.dataset.t); else if (e.target === cv || e.target === card) act(live() ? 'hold' : 'next'); });
  }
  const live = () => Voice.on && (O.auto !== false);
  function act(a) { if (!O || busy) return; if (a === 'back') { if (open < 1 && wait) return; go(Math.max(0, back1()), 1); } else if (a === 'next') { if (wait) { clearTimeout(wait); wait = 0; Voice.stop(); lift(); } else at + 1 < beats.length ? go(ahead(), 0) : finish(); } else if (a === 'hold') hold(!held); else if (a === 'skip') finish(); else if (a === 'read') { const was = held; hold(true); if (O.read) O.read(was); } }
  const same = (a, b) => beats[a] && beats[b] && beats[a].i === beats[b].i && beats[a].j === beats[b].j, ahead = () => { let n = at + 1; while (!live() && n < beats.length && same(n, at)) n++; return Math.min(n, beats.length - 1); }, back1 = () => { let n = at - 1; while (n > 0 && (same(n, at) || same(n, n - 1))) n--; return n; };
  function title() { el.classList.add('closed'); card.classList.add('on'); const L = fa() ? 1 : 0, lift1 = () => { if (!O) return; wait = 0; lift(); }; wait = setTimeout(lift1, 60000); const pre = (O.pre || []).map((p) => ({ lang: O.lang, parts: cut(p[L]), gap: 500 })), U = [...pre, { lang: O.lang, parts: [O.tale.title[L]] }]; let done = false; const once = () => { if (done || !wait) return; done = true; clearTimeout(wait); wait = setTimeout(lift1, 500); }; if (live() && U.some((x) => Voice.real(x))) Voice.play(U, { part(u, k) { if (pre[u]) words([pre[u].parts[k], pre[u].parts[k]]); else line.innerHTML = ''; }, end: once }); else { clearTimeout(wait); wait = setTimeout(lift1, 1900); } }
  function lift() { // the book opens as soon as its first picture is there
    const mine = O, first = O.scenes[0].set, up = () => { if (!busy || O !== mine) return; busy = false; card.classList.remove('on'); el.classList.remove('closed'); opening = true; go(0, 1); }; busy = true; if (first[0] === 'game' || Sets.ready(first)) up(); else { Sets.leaf(first[0], up); setTimeout(up, 5000); }
  }
  let opening = false;

  function scene(i) { if (now && now.i === i) return; const S = build(O.scenes[i], R.k); S.i = i; if (now && !calm.matches && !opening) { prev = now; slide = 0; flip = null; kind = prev.set[0] === S.set[0] || S.own || prev.own || !prev.cam ? 'fade' : 'turn'; } now = S; ring = null; dots.forEach((d, k) => d.className = k < i ? 'done' : k === i ? 'on' : ''); ahead2(i); if (O.scene) O.scene(S); }
  function ahead2(i) { // fetch the next places and paint the next people while this scene is told
    const near = O.scenes.slice(Math.max(0, i - 1), i + 3), mine = O; Sets.keep(near.map((x) => x.set[0])); for (const x of near) if (x.set[0] !== 'game') Sets.leaf(x.set[0]); const cast = (x) => [...Object.values(x.who || {}).map((a) => a[0]), ...(x.crowd || []).map((a) => a[0])]; Folk.trim(['teller', ...near.flatMap(cast)].map((n) => Cast[n]));
    const next = O.scenes[i + 1], pad = sheet(8, 8).getContext('2d'), who = next ? Object.values(next.who || {}) : []; let n = 0; const one = () => { if (O !== mine || !now || now.i !== i || n >= who.length) return; const a = who[n++], s = Object.assign({ x: 0, y: 0, s: 1 }, a[4], { a: 1 }); Folk.draw(pad, Cast[a[0]], s, 0); Folk.draw(pad, Cast[a[0]], Object.assign(s, { talk: 1 }), .15); setTimeout(one, 130); }; setTimeout(one, 1700);
  }
  let kind = 'turn';
  /* go to a beat; fresh: set the stage as it is just before this line, without playing what came earlier */
  function go(n, fresh, told) {
    const b = beats[n], L = O.scenes[b.i].lines[b.j], other = !now || now.i !== b.i; if (fresh && now && now.i === b.i) now = null; const jump = fresh || other; at = n; if (jump) { scene(b.i); for (let j = 0; j < b.j; j++) cue(now, q(O.scenes[b.i].lines[j])); step(now, 9, T); now.cam = null; if (b.j) { aim(now, R.w, R.h, T, 9); } }
    if (jump || !told || !same(n, n - 1) || beats[n].w !== 'm') { if (b.w !== 'm' || jump) { if (ring && !(q(L) && q(L).tag)) { if (ring.stay) ring.t = T - 3.1; ring.stay = 0; ring.t = Math.min(ring.t, T - 3.1); } cue(now, q(L), { tag: (id) => point(id) }); } if (jump && !b.j) aim(now, R.w, R.h, T, 9); if (calm.matches) { step(now, 9, T); now.cam = null; } }
    words(L, b.w); if (O.beat) O.beat(b, L, now); if (!told) speak(b, jump);
  }
  const q = (l) => l.v ? l.c : l[2];
  function speak(b, jump) { clearTimeout(run); run = null; Voice.stop(); const mine = O, U = O.units[b.i], begin = () => { if (O !== mine) return; run = null; Voice.play(U, { manual: !live(), part(u, k) { const n = beats.findIndex((x) => x.i === b.i && x.u === u && x.k === k); if (n !== at) go(n, 0, 1); }, end() { if (O !== mine) return; run = setTimeout(() => { run = null; if (held) return; const n = beats.findIndex((x) => x.i === b.i + 1); if (n < 0) finish(); else go(n, 0); }, 620); } }, [b.u, b.k]); if (held) Voice.pause(); }; if (jump && live() && !calm.matches) run = setTimeout(begin, opening ? 1500 : 700); else begin(); }
  function words(l, w) {
    const L = fa() ? 1 : 0; if (l.v) { const key = 'v' + l.v[0]; if (line.dataset.k !== key) { line.dataset.k = key; line.innerHTML = `<p class="v" lang="fa" dir="rtl"><span>${l.v[0]}</span><span>${l.v[1]}</span></p><p class="m">${l.m[L]}</p>`; fit(); pop(); } line.classList.toggle('heard', w === 'm' || !live()); return; }
    line.dataset.k = ''; line.classList.remove('heard'); line.innerHTML = `<p class="s">${l[L]}</p>`; fit(); pop();
  }
  const pop = () => { line.classList.remove('in'); void line.offsetWidth; line.classList.add('in'); };
  function point(id) { const A = now.who[id], P = !A && (now.own || (now.scene.spots || {})[id]) && PLACES[id]; if (P) { if (ring && ring.spot === id && ring.stay) return; const [name, what] = P[fa() ? 1 : 0]; tag.innerHTML = `<b>${name}</b><span>${what}</span>`; ring = { spot: id, t: T, stay: 1 }; return; } if (!A) return; const n = NAMES[id === 'fereydun' || id === 'rostam' || id === 'siavash' ? A.cast : id] || NAMES[A.cast] || NAMES[id]; if (!n) return; const [name, role] = n[fa() ? 1 : 0]; tag.innerHTML = `<b>${name}</b><span>${role}</span>`; ring = { A, t: T }; }
  function knob() { const b = el.querySelector('[data-t=hold]'); b.innerHTML = icon(held ? 'play' : 'pause'); b.setAttribute('aria-label', say2(held ? O.words.play : O.words.pause)); el.classList.toggle('held', held); }
  function hold(v) { if (!O) return; held = v; knob(); if (v) Voice.pause(); else if (Voice.paused) Voice.resume(); else if (!run && !Voice.busy && !wait) { if (!live()) act('next'); else go(at, 0); } }
  function finish() { if (!O) return; const f = O.end; close(); if (f) f(); }
  function close() { if (!O) return; clearTimeout(run); clearTimeout(wait); wait = 0; run = null; Voice.stop(); cancelAnimationFrame(raf); O = null; now = prev = bind = flip = null; art = {}; opening = busy = false; Sets.keep([]); if (el) { const e = el; el = null; e.classList.add('gone'); setTimeout(() => e.remove(), calm.matches ? 0 : 420); } Folk.forget(); }

  function layout() {
    if (!el) return; const r = el.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height), small = w < 720, side = w >= 1000 && w / h >= 1.32, set = (n, v) => el.style.setProperty(n, v + 'px'), f = fa(); dpr = Math.min(2, window.devicePixelRatio || 1); el.classList.toggle('spread', side); el.classList.toggle('small', small); cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px';
    const b = small ? 8 : 13; let x, y, pw, ph, col = 0, base = h, low = h; if (side) { col = clamp(Math.round(w * .275), 330, 440); set('--col', col); const mx = clamp(Math.round(w * .024), 24, 44), my = clamp(Math.round(h * .03), 14, 30); y = my + b; ph = h - 2 * y; pw = w - col - mx - 2 * b; x = f ? mx + b : col + b; } else { base = h - bar.offsetHeight; const m = small ? 7 : 16; x = m + b; y = m + b; pw = w - 2 * x; ph = base - y - b - (small ? 3 : 8); low = base; }
    const free = side ? h - bar.querySelector('.bar').offsetHeight - 40 : 0, tk = side ? clamp((free - 262) / 425, .43, .84) : small ? .46 : .72; R = { vw: w, vh: h, b, x, y, w: pw, h: ph, ph: base, col, small, side, tk, room: free - 425 * tk - 4, k: clamp(Math.max(ph / 640, .9) * dpr * 1.1, 1, 1.6), zk: small ? .5 : clamp(ph / 760, .7, 1.12) };
    const ox = b + 9; R.leaf = side ? f ? { x: 0, y: 0, w: x + pw + ox, h } : { x: x - ox, y: 0, w: w - x + ox, h } : { x: 0, y: 0, w, h: low }; R.left = Math.round(r.left); R.top = Math.round(r.top); const o = b + (small ? 2 : 7); R.book = { x: x - o, y: y - o, w: pw + 2 * o, h: ph + 2 * o }; for (const [n, v] of [['--bx', R.book.x], ['--by', R.book.y], ['--bw', R.book.w], ['--bh', R.book.h]]) set(n, v);
    Folk.detail(clamp((small ? 1.05 : 1.6) * dpr, 1.5, small ? 2.2 : 2.6)); C.res = clamp(dpr * 1.15, 1.2, 2); art = {}; flip = null; if (now) now.cam = null; fit();
  }
  function fit() { if (!R || !line) return; line.style.fontSize = ''; const room = R.side ? R.room : R.small && !line.querySelector('.v') ? 164 : 0; if (!room) return; let f = parseFloat(getComputedStyle(line).fontSize); while (line.offsetHeight > room && f > (R.side ? 19 : 21)) line.style.fontSize = (f -= 1) + 'px'; }
  function page() { // paper, the gold drawing in the margin and the ruled frame, with a window for the picture
    if (!art.page) { const c = sheet(R.vw * dpr, R.vh * dpr), x = c.getContext('2d'); x.scale(dpr, dpr); x.fillStyle = C.paper(); x.fillRect(0, 0, R.vw, R.vh); if (R.side && gold.complete && gold.naturalWidth) { const w = R.col * 1.02, h = w * gold.naturalHeight / gold.naturalWidth; x.save(); if (fa()) { x.translate(R.vw, 0); x.scale(-1, 1); } x.drawImage(gold, 0, R.vh - h, w, h); x.restore(); } C.jadval(x, R.x, R.y, R.w, R.h, R.b); x.clearRect(R.x, R.y, R.w, R.h); art.page = c; } return art.page;
  }
  const gold = new Image(); gold.onload = () => { art = {}; };
  function spill(n) { // a branch and some stones that grow out over the frame
    const s = art.s || (art.s = {}); if (!s[n]) { const k = R.zk, c = sheet(300 * k * dpr, 290 * k * dpr), x = c.getContext('2d'); x.scale(dpr, dpr); x.translate(205 * k, (n.startsWith('top') ? 86 : 232) * k); Sets.spill(x, n, k); s[n] = c; } return s[n];
  }
  function dress(S, a = 1) { // everything that lies around the picture
    const f = fa(), k = R.zk, e = S && !S.own ? Sets.about(S.set).spill || (Sets.outdoors(S.set) ? ['top', 'low'] : []) : []; if (a >= 1) g.drawImage(page(), 0, 0, R.vw, R.vh); if (!e.length || a <= .01) return; g.save(); g.globalAlpha = Math.min(1, a) * (S.f === undefined ? 1 : S.f); for (const n of e) { const X = f ? R.x : R.x + R.w, Y = n.startsWith('top') ? R.y : R.y + R.h; g.save(); g.translate(X, Y); if (f) g.scale(-1, 1); g.drawImage(spill(n), -205 * k, -(n.startsWith('top') ? 86 : 232) * k, 300 * k, 290 * k); g.restore(); } g.restore();
  }
  function snap() { const q = R.leaf, c = document.createElement('canvas'); c.width = Math.ceil(q.w * dpr); c.height = Math.ceil(q.h * dpr); c.getContext('2d').drawImage(cv, q.x * dpr, q.y * dpr, q.w * dpr, q.h * dpr, 0, 0, c.width, c.height); return c; }
  function frame(ts) {
    raf = requestAnimationFrame(frame); const dt = Math.min(.05, last ? (ts - last) / 1000 : .016); last = ts; if (!held) T += dt; else T += dt * .25; const d = held ? 0 : dt, voice = !held && !calm.matches && (Voice.sounding || (!live() && ring === null && T % 6 < 3)), clear = () => { g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, R.vw, R.vh); }; clear();
    if (now) { step(now, d, T, voice); if (!now.own) aim(now, R.w, R.h, T, d); } if (prev) { step(prev, d, T, false); if (kind === 'turn' && !flip) { paint(prev); dress(prev); flip = snap(); clear(); } else slide += dt / (kind === 'fade' ? .7 : 1.05); if (slide >= 1) { prev = flip = null; slide = 1; } }
    const s = soft(Math.min(1, slide)); if (prev && kind === 'fade') { paint(prev); g.save(); g.globalAlpha = s; if (now.own) { g.globalCompositeOperation = 'destination-out'; g.fillRect(R.x, R.y, R.w, R.h); } g.restore(); if (!now.own) { g.save(); g.globalAlpha = s; paint(now); g.restore(); } g.drawImage(page(), 0, 0, R.vw, R.vh); dress(prev, Math.min(.999, 1 - s)); dress(now, Math.min(.999, s)); } else { if (now) paint(now); dress(now); if (prev && flip) turn(g, flip, R.leaf, s * 1.555, fa() ? -1 : 1, .3); }
    if (open < 1) cover(dt); teller(d, voice); label(); el.classList.toggle('see', !!(now && now.own || prev && prev.own)); // only the river shows through the page
  }
  function paint(S) { if (S.own) return; if (!S.cam) aim(S, R.w, R.h, T, 9); view(S, g, R.x, R.y, R.w, R.h, calm.matches ? 0 : T); }
  function cover(dt) { // the closed book; it opens at the spine, which lies on the side of the text
    const q = R.book; if (!bind) { const h1 = card.firstElementChild, c = sheet(q.w * dpr, q.h * dpr), x = c.getContext('2d'); x.scale(dpr, dpr); C.cover(x, q.w, q.h, { tw: h1.offsetWidth, th: h1.offsetHeight }); bind = c; }
    if (opening) open = calm.matches ? 1 : Math.min(1, open + dt / 1.5); if (open <= 0) { const f = fa() ? -1 : 1; for (let i = 3; i > 0; i--) { g.fillStyle = i % 2 ? '#fbf3df' : '#cdb98c'; g.fillRect(q.x + (f > 0 ? 3 : -i * 2), q.y + 3, q.w - 3 + i * 2, q.h - 3 + i * 2); } } turn(g, bind, q, soft(open) * 1.555, fa() ? -1 : 1, .42); if (open >= 1) { bind = null; opening = false; }
  }
  /* the teller himself: at the edge of the curtain here, and beside every other page as the guide */
  const POSES = [{ near: [92, 30, 1, 'open'] }, { near: [104, -26, 1, 'open'] }, { near: [90, 56, 1, 'open'] }, { near: [50, 38, 1, 'open'] }, { near: [104, 4, 1, 'point'] }]; let host = null;
  function Teller() {
    const A = person('teller', ['teller', 0, 0, 1, {}]); let stick = 0, an = 0, len = 430;
    /* o: x, y (his feet), k (size), side (1 looks right), near (his hand), to [x, y] (what the stick shows), talk, d, t */
    return { draw(g, o) {
      const { x, y, k, side, t } = o, d = o.d || .0001, snap = d > 5; A.goal.x = A.s.x = x; A.goal.y = A.s.y = y; A.goal.s = A.s.s = k; A.goal.flip = A.s.flip = side < 0; A.goal.mood = 'calm';
      if (o.to) { const ax = (o.to[0] - (x + side * 24)) * side, ay = o.to[1] - (y - 286 * k), arm = clamp(Math.atan2(ay, ax), -.55, .7), hx = Math.cos(arm) * 112, hy = Math.sin(arm) * 112; A.goal.near = [hx, hy, 1, 'fist']; an = clamp(Math.atan2(ay - hy * k, Math.max(ax - hx * k, 30)), -1.15, .8); const far = clamp(Math.hypot(ax - hx * k, ay - hy * k) / k, 120, 430); len = snap || stick < .05 ? far : lerp(len, far, 1 - Math.exp(-d * 6)); stick = snap ? 1 : lerp(stick, 1, 1 - Math.exp(-d * 7)); } else { A.goal.near = o.near; stick = snap ? 0 : lerp(stick, 0, 1 - Math.exp(-d * 6)); }
      move(A, d, t, { say: 'teller' }, o.talk); const s = A.s;
      if (stick > .03 && s.a > .05) { g.save(); g.globalAlpha = s.a; g.translate(s.x, s.y); g.scale(k * side, k); g.translate(-33 + s.near[0], -286 + s.near[1]); g.rotate(an); const l = len * stick; g.lineCap = 'round'; for (const [c, w] of [[INK, 13], ['#8a4a30', 8.6]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-40, 0); g.lineTo(l, 0); g.stroke(); } g.strokeStyle = GOLD; g.lineWidth = 8.6; g.beginPath(); g.moveTo(l - 34, 0); g.lineTo(l, 0); g.stroke(); g.fillStyle = '#d9432f'; g.beginPath(); g.arc(l + 3, 0, 9, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 2.4; g.stroke(); g.restore(); }
      Folk.draw(g, A.L, Object.assign({}, s, { shadow: 0, holdN: null }), t);
    } };
  }
  function teller(d, voice) {
    host = host || Teller(); const q = R.side ? R.col * .4 : R.small ? 58 : 112, foot = R.side ? R.vh - bar.querySelector('.bar').offsetHeight - 26 : R.ph + (R.small ? 112 : 190); g.save(); g.beginPath(); g.rect(0, 0, R.vw, R.vh); g.clip();
    host.draw(g, { x: fa() ? R.vw - q : q, y: foot, k: R.tk, side: fa() ? -1 : 1, to: ring && T - ring.t < 2.8 && now ? ring.spot ? spot('at') : place(ring.A, .55) : null, near: open < 1 ? [106, -40, 1, 'open'] : POSES[at % POSES.length].near, talk: voice, d: calm.matches ? 9 : d, t: calm.matches ? 0 : T }); g.restore();
  }
  function place(A, up) { const c = now.cam, s = A.s, h = (s.horse ? 400 : s.pose === 'sit' ? 238 : s.pose === 'kneel' ? 242 : 372) * s.s * (A.L.size || 1); return [R.x + R.w / 2 + (s.x - c.x) * c.z, R.y + R.h / 2 + (s.y - h * up - c.y) * c.z]; }
  const spot = (k) => { const q = now.scene.spots, c = now.cam; if (q && q[ring.spot]) return c && [R.x + R.w / 2 + (q[ring.spot][k][0] - c.x) * c.z, R.y + R.h / 2 + (q[ring.spot][k][1] - c.y) * c.z]; const p = O.spot && O.spot(ring.spot); return p ? [p[k][0] - R.left, p[k][1] - R.top] : null; }; // a place in the big painting that shows through the window
  function label() {
    if (ring && slide < 1) ring.t = T; // a name waits until the page has turned
    const own = ring && ring.spot, u = ring ? T - ring.t : 9, on = ring && u > .25 && (ring.stay || u < 3.4) && now && (now.cam || own) && open > .8; tag.classList.toggle('on', !!on); if (!ring || !now || !now.cam && !own) return; const [x, y] = own ? spot('name') || [0, 0] : place(ring.A, .1), hw = tag.offsetWidth / 2, keep = R.side ? 8 : R.small ? 92 : 204; tag.style.transform = `translate(${clamp(x, R.x + hw + (fa() ? 8 : keep), R.x + R.w - hw - (fa() ? keep : 8)) - hw}px, ${clamp(own ? y : y - tag.offsetHeight / 2, R.y + 8, R.y + R.h - tag.offsetHeight - 10)}px)`;
    if (on && !own) { const [cx, cy] = place(ring.A, .5), z = now.cam.z * ring.A.s.s, a = Math.min(1, (u - .25) * 3, (3.4 - u) * 3); g.save(); g.beginPath(); g.rect(R.x, R.y, R.w, R.h); g.clip(); g.globalAlpha = a; g.globalCompositeOperation = 'soft-light'; Sets.glow(g, cx, cy, 270 * z, 'rgba(255,238,170,.9)'); g.restore(); }
  }

  addEventListener('resize', () => { if (O) { layout(); if (now && now.own && O.beat && beats[at]) O.beat(beats[at], O.scenes[beats[at].i].lines[beats[at].j], now); } });
  addEventListener('keydown', (e) => { if (!O || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return; const k = e.key, f = fa(); if (k === 'ArrowRight' || k === 'ArrowLeft') { act((k === 'ArrowRight') !== f ? 'next' : 'back'); e.preventDefault(); } else if (k === ' ' && !(e.target.closest && e.target.closest('button'))) { act(live() ? 'hold' : 'next'); e.preventDefault(); } });
  document.addEventListener('visibilitychange', () => { if (O && document.hidden && !held && live()) hold(true); });

  const api = { folk: { person, move, human }, Teller, poses: POSES, start, close, act, hold, get open() { return !!O; }, get at() { return at; }, get room() { return el && R ? { l: R.left + R.x, t: R.top + R.y, r: innerWidth - R.left - R.x - R.w, b: innerHeight - R.top - R.y - R.h, view: 1 } : null; }, get beats() { return beats; }, repaint() { if (O) layout(); }, refresh() { if (!O) return; Voice.stop(); clearTimeout(run); run = null; held = false; knob(); if (wait) { clearTimeout(wait); wait = 0; title(); } else go(at, 0); }, still: { build, cue, step, aim, view, edge, cues: q } };
  return api;
})();
