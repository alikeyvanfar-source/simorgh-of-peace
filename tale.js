'use strict';
/* The story book. Every scene is a painted leaf in a ruled frame, and the teller stands beside it in the margin.
   Every sentence can move the picture: who is there, what they do, how close we look. */
const Tale = (() => {
  const { W, H } = Sets, { INK, GOLD, sheet } = Folk, C = Craft, TAU = 6.2832;
  const calm = Calm, clamp = (v, a, b) => a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, soft = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const LIVE = { fish: 1, simorgh: 1 }, DROPS = { torn: 1, crowndown: 1, helmdown: 1, chair: 1 };

  DROPS.goldchair = 1;
  DROPS.turhelm = DROPS.salmcrown = DROPS.piranhelm = 1;

  /* ---------- a scene: its place, its people, its things ---------- */
  function person(id, [cast, x, y, s = 1, o = {}], i = 0) { const goal = Object.assign({ x, y, s, ph: i * 1.9 }, o); return { id, cast, L: Cast[cast], goal, s: Object.assign({}, goal), arm: {}, f: 1 }; }
  function crew(crowd, set, k) { // the people who only watch, painted once
    if (!crowd.length) return null; const c = sheet(W * k, H * k), g = c.getContext('2d'); g.scale(k, k); const low = Sets.about(set).rail; if (low) { g.save(); g.beginPath(); g.rect(0, 0, W, low); g.clip(); } crowd.map((a, i) => person('c' + i, a, i)).sort((a, b) => a.s.y - b.s.y).forEach((A) => Folk.draw(g, A.L, A.s, A.s.ph)); if (low) g.restore(); return c;
  }
  function build(scene, k = 1.3) {
    const S = { scene, set: scene.set, who: {}, look: 'wide', lasso: null, say: null, cam: null, tint: Sets.tint(scene.set), own: scene.set[0] === 'game', f: Sets.ready(scene.set) ? 1 : 0 };
    if (!S.own) { Sets.leaf(scene.set[0]); S.crew = crew(scene.crowd || [], scene.set, k); } let i = 0; for (const [id, a] of Object.entries(scene.who || {})) S.who[id] = person(id, a, ++i);
    S.props = (scene.props || []).map(([thing, x, y, s = 1, hid, z = y, r = 0]) => ({ thing, x, y, z, s, r, a: hid ? 0 : 1, goal: hid ? 0 : 1, pic: null })); return S;
  }
  const look = (A) => A.cast + '|' + (A.goal.pose || '') + '|' + (A.goal.horse || '') + '|' + (A.goal.empty || '') + '|' + (A.goal.back || '');
  /* more a line can ask for: show and hide (one thing or several), bring: {thing: [x, y, size, turn]}, then: [seconds, cue] for a second moment inside the line, shot: [who, whom] for an arrow.
     A second moment that has not come yet when the line ends happens at once */
  function also(S, q) {
    for (const p of S.props) { if ([].concat(q.show || []).includes(p.thing)) p.goal = 1; if ([].concat(q.hide || []).includes(p.thing)) p.goal = 0; if (q.bring && q.bring[p.thing]) p.to = q.bring[p.thing]; } if (q.shot) S.shot = { a: q.shot[0], b: q.shot[1] }; if (q.then) S.then = { in: q.then[0], q: q.then[1] };
  }
  function second(S, t, now) { const n = S.then; if (!n) return; if (n.t === undefined) n.t = t; if (!now && t - n.t < n.in) return; S.then = null; const keep = [S.say, S.t0, S.tagged, S.eye]; cue(S, n.q); if (!('say' in n.q)) S.say = keep[0]; if (!('look' in n.q)) { S.t0 = keep[1]; if (!('eye' in n.q)) S.eye = keep[3]; } S.tagged = keep[2]; if (now) second(S, t, 1); }
  function carry(p, dt) { if (p.to) ['x', 'y', 's', 'r'].forEach((k, i) => { if (p.to[i] !== undefined) p[k] = dt > 5 ? p.to[i] : lerp(p[k], p.to[i], 1 - Math.exp(-dt * 2.6)); }); }
  function cue(S, q, hooks = {}) {
    if (S.then) second(S, 0, 1); S.shot = null; if (q) also(S, q);
    S.say = null; S.t0 = null; S.eye = null; S.tagged = q && q.tag || null; for (const [k, v] of Object.entries(q || {})) {
      if (k === 'look') S.look = v; else if (k === 'eye') S.eye = v; /* the middle on a narrow picture */ else if (k === 'say') S.say = v; else if (k === 'lasso') S.lasso = v; else if (k === 'paint') S.paint = v; else if (k === 'tag') { if (hooks.tag) hooks.tag(v); } else if (k === 'show') S.props.forEach((p) => { if (p.thing === v) p.goal = 1; });
      else if (k === 'hide') S.props.forEach((p) => { if ([].concat(v).includes(p.thing)) p.goal = 0; });
      else if (S.who[k]) { const A = S.who[k], was = look(A), old = { L: A.L, s: Object.assign({}, A.s), }, { as, jump, ...o } = v; Object.assign(A.goal, o); if (as) { A.cast = as; A.L = Cast[as]; } if (look(A) !== was || jump) { A.old = old; A.f = 0; for (const n of ['pose', 'horse', 'empty']) A.s[n] = A.goal[n]; if (jump) { A.s.x = A.goal.x; A.s.y = A.goal.y; } } }
    }
  }
  /* a crowd that walks in from the side (how far it has to come); and what is still hidden is painted early, while the scene is told, so that nothing stops when it appears */
  const COME = { hundred: -640 }, prop0 = prop; prop = function (g, p, t) { const w = COME[p.thing]; if (!w || p.a < .02) { p.t0 = undefined; prop0(g, p, t); return; } if (p.t0 === undefined) p.t0 = p.a > .9 || calm.matches ? t - 99 : t; const u = 1 - clamp((t - p.t0) / 3, 0, 1), e = u * u; g.save(); g.translate(w * e, -Math.abs(Math.sin(e * 24)) * 5); prop0(g, p, t); g.restore(); };
  const early = (S) => S.props.filter((p) => !p.a && !p.pic && !LIVE[p.thing]).forEach((p, n) => setTimeout(() => { if (now !== S || p.pic) return; const q = Object.assign({}, p, { a: 1, goal: 1 }); prop0(sheet(8, 8).getContext('2d'), q, 0); p.pic = q.pic; }, 900 + n * 400)), scene0 = scene; scene = function (i) { const was = now; scene0(i); if (now !== was && now.props) early(now); };
  /* lead: [['horse', 'man'], …] in a scene: the rope from the halter to the hand that leads the horse; it hangs, and it lies behind the man */
  function halter(g, a, b, k) { const f = (s) => s.flip ? -1 : 1, n = b.near || [0, 90], q = Math.min(1, 124 / (Math.hypot(n[0], n[1]) || 1)), x0 = a.x + f(a) * a.s * 163, y0 = a.y - a.s * 205, x1 = b.x + f(b) * k * (-33 + n[0] * q), y1 = b.y + k * (-286 + n[1] * q), w = Math.max(10, 74 - Math.hypot(x1 - x0, y1 - y0) * .3), d = Folk.P(`M${x0} ${y0} Q${(x0 + x1) / 2} ${Math.max(y0, y1) + w} ${x1} ${y1} q${f(b) * 5} 16 ${-f(b) * 3} 34`); g.save(); g.globalAlpha *= Math.min(a.a === undefined ? 1 : a.a, b.a === undefined ? 1 : b.a); g.lineCap = 'round'; for (const [c, v] of [['#4a2a16', 5], ['#d9b06a', 3]]) { g.strokeStyle = c; g.lineWidth = v; g.stroke(d); } g.restore(); }
  const human0 = human, build0 = build; human = function (g, A, t) { if (A.leads) halter(g, A.leads.s, A.s, A.s.s * (A.L.size || 1)); human0(g, A, t); }; build = function (scene, k) { const S = build0(scene, k); for (const [h, m] of scene.lead || []) S.who[m].leads = S.who[h]; return S; };
  /* cue keys for things: hide: 'name' or ['name', …] takes them away again; show: ['name', …] brings several at once */
  const cue0 = cue; cue = function (S, q, hooks) { cue0(S, q, hooks); if (q) for (const p of S.props) { if ([].concat(q.hide || []).includes(p.thing)) p.goal = 0; if (Array.isArray(q.show) && q.show.includes(p.thing)) p.goal = 1; } };
  /* cue key leaf: 'name': the place itself changes softly while the scene goes on */
  const cue1 = cue, step0 = step; cue = function (S, q, hooks) { if (q && q.leaf && S.set[0] !== q.leaf) { S.set = Object.assign([q.leaf], { from: S.set, a: 0 }); S.tint = Sets.tint(S.set); } cue1(S, q, hooks); }; step = function (S, dt, t, voice) { step0(S, dt, t, voice); const l = S.set; if (l.from && l.a < 1 && Sets.ready(l)) l.a = Math.min(1, l.a + dt / .9); };
  /* in the state of a person, pace: how fast he goes (.4 = he struggles on); trail: his footprints stay behind him, in this color */
  const move0 = move, human1 = human; move = function (A, dt, t, S, voice) { if (A.x0 === undefined) A.x0 = A.s.x; move0(A, dt < 5 ? dt * (A.goal.pace || 1) : dt, t, S, voice); };
  human = function (g, A, t) { const c = A.goal.trail; if (c && A.x0 !== undefined) { const s = A.s, k = Math.sign(s.x - A.x0), n = Math.floor((Math.abs(s.x - A.x0) - 6) / 33), p = new Path2D(); for (let i = 0; i < n; i++) { const x = A.x0 + k * (i * 33 + 4), y = s.y + (i % 2 ? 3 : -6) * s.s; p.moveTo(x + 11 * s.s, y); p.ellipse(x, y, 11 * s.s, 4.4 * s.s, 0, 0, 7); } g.save(); g.globalAlpha *= .9; g.fillStyle = c; g.fill(p); g.restore(); } human1(g, A, t); };
  const cue2 = cue, build1 = build; cue = function (S, q, hooks) { cue2(S, q, hooks); if (q) closer(S, q.slim); }; build = function (scene, k) { const S = build1(scene, k); closer(S, scene.slim, 1); return S; };
  const POSE = (s) => s.horse ? 'ride' : s.pose || 'stand';
  /* only the one whose words are being heard moves his lips. voice: false, true (nobody knows more) or what Voice.mouth says; S.verse: the whole line is spoken by S.say */
  const theirs = (S, v) => !!(S.verse || v === true || v.q === undefined || v.q), lipsOf = (S, v) => !theirs(S, v) ? 0 : v === true ? true : v.m + 1;
  function move(A, dt, t, S, voice) {
    const s = A.s, G = A.goal, rest = Folk.REST[POSE(G) === 'sit' && A.L.coat ? 'coat' : POSE(G)], snap = dt > 5; for (const k of ['mood', 'holdN', 'holdF', 'crossF', 'chained', 'jumped']) s[k] = G[k]; s.pose = G.pose; s.horse = G.horse; s.empty = G.empty;
    s.back = G.back; /* he looks back over his shoulder */
    s.round = G.round && S.who[G.round[0]] ? [S.who[G.round[0]].L, ...G.round.slice(1)] : null; /* round: ['name', x, y, turn]: the fingers of this one lie round him from behind */
    s.bow = G.bow; s.lay = G.lay; s.run = 0; /* run: 1 or 2: the horse goes on trotting or galloping after it has reached its place */
    const dx = G.x - s.x, far = Math.abs(dx) > 1.5; s.walk = 0; s.gait = 0;
    if (far && !snap) { const gal = G.gait > 1.5, v = (s.horse ? gal ? 470 : 150 : Math.abs(dx) > 500 ? 330 : 185) * Math.min(1, .35 + Math.abs(dx) / 60), d = Math.sign(dx) * Math.min(Math.abs(dx), v * dt); s.x += d; s.step = (s.step || 0) + Math.abs(d) / (s.horse ? gal ? 330 : 190 : 118); s.flip = dx < 0; if (s.horse) s.gait = gal ? 2 : 1; else s.walk = 1; } else { s.x = G.x; s.flip = !!G.flip; }
    if (G.run && s.horse) { s.run = G.run; if (!far || snap) { s.gait = G.run; s.step = calm.matches || snap ? .12 : (s.step || 0) + dt * (G.run > 1 ? 1.45 : .8); } }
    s.y = snap ? G.y : lerp(s.y, G.y, 1 - Math.exp(-dt * 5)); const e = snap ? 1 : 1 - Math.exp(-dt * 6.5), slow = snap ? 1 : 1 - Math.exp(-dt * 3.2);
    s.a = G.a === undefined ? s.a === undefined ? undefined : lerp(s.a, 1, slow) : lerp(s.a === undefined ? 1 : s.a, G.a, slow); s.lean = lerp(s.lean || 0, G.lean || 0, e); s.tilt = lerp(s.tilt || 0, G.tilt || 0, e); const on = S && S.say === A.id && voice; s.talk = on ? lipsOf(S, voice) : 0; A.sway = lerp(A.sway || 0, on ? 1 : 0, snap ? 1 : 1 - Math.exp(-dt * 7));
    for (const k of ['near', 'far']) { const T = G[k] || rest[k], c = A.arm[k] || (A.arm[k] = T.slice(0, 2)); c[0] = lerp(c[0], T[0], e); c[1] = lerp(c[1], T[1], e); const w = A.sway > .01 && k === 'near' && G[k] && !G.holdN ? [Math.sin(t * 2.9) * 7 * A.sway, Math.sin(t * 2.1 + 1) * 6 * A.sway] : s.walk && !G[k] ? [Math.sin(s.step * TAU) * (k === 'near' ? 13 : -13), 0] : [0, 0]; s[k] = [c[0] + w[0], c[1] + w[1], T[2], T[3], T[4], T[5]]; }
    if (A.f < 1) { A.f = Math.min(1, A.f + (snap ? 1 : dt / .32)); if (A.f >= 1) A.old = null; }
  }
  function step(S, dt, t, voice) { second(S, t, dt > 5); for (const p of S.props) carry(p, dt); if (S.f < 1 && Sets.ready(S.set)) S.f = Math.min(1, S.f + dt / .4); for (const A of Object.values(S.who)) move(A, dt, t, S, voice); for (const p of S.props) p.a = dt > 5 ? p.goal : lerp(p.a, p.goal, 1 - Math.exp(-dt * 5)); }
  /* the golden knot of her tail, the room of the short feathers round it, and how long the tail is here: Zal's brazier stands behind her, and no feather may lie in the fire */
  const KNOT = [105, 83, 72, .83]; function tailed(x, film) { // first the long feathers, drawn in toward the knot, then the whole bird without them
    const [a, b, r, k] = KNOT, path = (...q) => { const p = new Path2D(); for (const e of q) if (e.length > 3) p.rect(...e); else { p.moveTo(e[0] + e[2], e[1]); p.arc(...e, 0, Math.PI * 2); } return p; };
    x.save(); x.translate(a, b); x.scale(k, k); x.translate(-a, -b); x.clip(path([29, 67, 400, 400], [140, 57, 300, 10])); x.clip(path([-900, -900, 1800, 1800], [a, b, r]), 'evenodd'); film(); x.restore();
    x.save(); x.clip(path([-900, -900, 1800, 957], [-900, 57, 1040, 10], [-900, 67, 929, 900], [a, b, r])); film(); x.restore();
  }
  let kite = null; function bird(g, t) { // the turned Simorgh: the picture of this moment goes upright into a small canvas first, because it is slow to turn a part of the whole film
    const B = C.BIRD, n = Math.floor(t * 1000 / B.ms * B.n) % B.n; if (!kite) { kite = sheet(B.w, B.h); kite.n = -1; } if (kite.n !== n) { const x = kite.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, B.w, B.h); x.translate(B.x, B.y); tailed(x, () => Sets.things.simorgh(x, t)); if (B.im && B.im.complete && B.im.naturalWidth) kite.n = n; } g.drawImage(kite, -B.x, -B.y, B.w, B.h);
  }
  function prop(g, p, t) {
    if (p.a < .02) return; g.save(); g.globalAlpha *= p.a; const up = DROPS[p.thing] && p.goal ? (1 - p.a) * -46 : p.thing === 'simorgh' ? (1 - p.a) * -260 : 0; g.translate(p.x + (p.thing === 'simorgh' ? (1 - p.a) * 420 : 0), p.y + up); g.scale(p.s, p.s); g.rotate(p.r || 0);
    if (p.thing === 'simorgh' && p.r) bird(g, t); else if (LIVE[p.thing]) Sets.things[p.thing](g, t); else { if (!p.pic) { p.pic = sheet(1120, 992); const c = p.pic.getContext('2d'); c.scale(1.6, 1.6); c.translate(350, 520); Sets.things[p.thing](c, 0); } g.drawImage(p.pic, -350, -520, 700, 620); } g.restore();
  }
  function dust(g, A, t) { // small curls behind the hooves
    const s = A.s, d = s.flip ? -1 : 1; g.save(); g.translate(s.x, s.y); g.scale(d * s.s, s.s); g.lineCap = 'round'; for (let i = 0; i < 7; i++) { const u = (t * 1.15 + i / 7) % 1, x = -96 - (i % 3) * 26 - u * 92, y = -2 - (i % 2) * 7 - u * 26, r = 6 + u * 15; g.globalAlpha = (s.a === undefined ? 1 : s.a) * Math.min(1, u * 6) * (1 - u) * .95; g.fillStyle = '#f3e4c4'; g.beginPath(); g.arc(x, y, r, 0, 7); g.arc(x - r * .9, y + r * .3, r * .7, 0, 7); g.fill(); g.strokeStyle = '#8a6238'; g.lineWidth = 1.5; g.beginPath(); for (let k = 0; k < 20; k++) { const e = k / 19, q = r * (1 - e * .8), w = 2.6 + e * 5.2; g.lineTo(x + Math.cos(w) * q, y + Math.sin(w) * q); } g.stroke(); } g.restore();
  }
  function human(g, A, t) {
    const s = A.s; if (s.a !== undefined && s.a < .02) return;
    if (s.run > 1) dust(g, A, calm.matches ? .37 : t + A.goal.ph);
    if (A.old && A.f < 1) { const o = A.old, a = o.s.a === undefined ? 1 : o.s.a; o.s.a = a * (1 - A.f); Folk.draw(g, o.L, o.s, t); o.s.a = a; const b = s.a; s.a = (b === undefined ? 1 : b) * A.f; Folk.draw(g, A.L, s, t); s.a = b; } else Folk.draw(g, A.L, s, t);
    if (s.chained) { g.save(); g.translate(s.x, s.y); g.scale(s.s, s.s); Sets.things.goldchain(g); g.restore(); }
  }
  function handOf(A) { // where the raised hand is
    const s = A.s, k = s.s * (A.L.size || 1), d = s.flip ? -1 : 1, [n, f] = [s.near || [0, 90], s.far || [0, 90]], [px, h] = f[1] < n[1] ? [31, f] : [-33, n], [x, y, u] = s.horse ? [-8, -44, .86] : [0, 0, 1], q = Math.min(1, 124 / (Math.hypot(h[0], h[1]) || 1)); return [s.x + d * k * (x + u * (px + h[0] * q)), s.y + k * (y + u * (-286 + h[1] * q))];
  }
  /* the lasso. The loop lies round the upper arms of the one who is caught: its back half is painted before him, its front half over both arms. From there the rope runs taut to the thrower's fist and on to a coil at his saddle */
  function loop(b) { const s = b.s, k = s.s * (b.L.size || 1), d = s.flip ? -1 : 1, r = !!s.horse, v = r ? 160 : 214, h = (r ? 266 : 268) - v, u = r ? .86 : 1, l = s.lean || 0; return { x: s.x + d * k * ((r ? -8 : 0) + u * Math.sin(l) * h), y: s.y - k * ((r ? 44 : 0) + u * (v + Math.cos(l) * h)), rx: 54 * k * u, ry: 15 * k * u, a: d * l, d }; }
  function strand(g, p) { g.lineCap = g.lineJoin = 'round'; for (const [c, w] of [['#4a2a16', 7], ['#d9b06a', 4.8]]) { g.strokeStyle = c; g.lineWidth = w; g.stroke(p); } g.setLineDash([1.4, 4.4]); g.strokeStyle = '#8a5a2a'; g.lineWidth = 4.4; g.lineCap = 'butt'; g.stroke(p); g.setLineDash([]); }
  function noose(g, b) { const q = loop(b), p = new Path2D(); p.ellipse(q.x, q.y, q.rx, q.ry, q.a, Math.PI, TAU); strand(g, p); }
  function lasso(g, a, b, t) {
    const q = loop(b), [x0, y0] = fist(a), side = x0 > q.x ? 1 : -1, x1 = q.x + side * q.rx * Math.cos(q.a), y1 = q.y + side * q.rx * Math.sin(q.a), shake = Math.sin(t * 5) * 1.6, k = a.s.s, da = a.s.flip ? -1 : 1, sx = a.s.x + da * k * 26, sy = a.s.y - k * 176;
    strand(g, P2(`M${x0} ${y0} C${x0 + da * 4} ${y0 + 46} ${sx - da * 30} ${sy - 30} ${sx} ${sy - 12}`)); for (const i of [0, 1, 2]) { const p = new Path2D(); p.ellipse(sx + i * 4 * da, sy + 18, (19 - i * 3) * k, (28 - i * 4) * k, .16 * da, 0, 7); strand(g, p); }
    const p = new Path2D(); p.ellipse(q.x, q.y, q.rx, q.ry, q.a, 0, Math.PI); strand(g, p); strand(g, P2(`M${x1 - side * 3} ${y1} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 7 + shake} ${x0} ${y0}`)); g.fillStyle = '#4a2a16'; g.beginPath(); g.ellipse(x1 - side * 2, y1, 8.6, 7, q.a, 0, 7); g.fill(); g.fillStyle = '#d9b06a'; g.beginPath(); g.ellipse(x1 - side * 2, y1, 6.6, 5, q.a, 0, 7); g.fill(); g.strokeStyle = '#8a5a2a'; g.lineWidth = 1.4; g.stroke(P2(`M${x1 - side * 6} ${y1 - 3} l5 6 M${x1 - side * 2} ${y1 - 4} l5 6`)); Folk.again(g, a.L, a.s, t);
  }
  function fist(A) { // the near hand, also of somebody who leans
    const s = A.s, k = s.s * (A.L.size || 1), d = s.flip ? -1 : 1, h = s.near || [56, 66], v = s.horse ? -160 : -214, l = s.lean || 0, X = -33 + h[0], Y = -286 + h[1] - v, x = X * Math.cos(l) - Y * Math.sin(l), y = X * Math.sin(l) + Y * Math.cos(l) + v, [ox, oy, u] = s.horse ? [-8, -44, .86] : [0, 0, 1]; return [s.x + d * k * (ox + u * x), s.y + k * (oy + u * y)];
  }
  const P2 = Folk.P;
  function flight(g, S, t) { // the arrow on its way from one rider to the other's eyes
    const n = S.shot; if (!n || calm.matches) return; if (n.t === undefined) n.t = t; const u = (t - n.t) / .34; if (u >= 1) return; const a = S.who[n.a].s, b = S.who[n.b].s, d = b.x > a.x ? 1 : -1, x0 = a.x + d * 200 * a.s, y0 = a.y - 322 * a.s * .86 - 44 * a.s, x1 = b.x - d * 70 * b.s, y1 = b.y - 344 * b.s; g.save(); g.translate(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * 10); g.scale(d * a.s, a.s); g.rotate(Math.atan2(y1 - y0, Math.abs(x1 - x0))); Folk.dart(g, -120, 14); g.restore();
  }
  function rope(g, a, b, t) { // the lasso, from the thrower's hand to the other's waist
    const [x0, y0] = handOf(a), x1 = b.s.x, y1 = b.s.y - 226 * b.s.s, my = Math.min(y0, y1) - 60 + Math.sin(t * 3) * 8, d = Folk.P(`M${x0} ${y0} Q${(x0 + x1) / 2} ${my} ${x1 + 26} ${y1}`);
    g.lineCap = 'round'; for (const [c, w] of [['#4a2a16', 6.4], ['#d9b06a', 4]]) { g.strokeStyle = c; g.lineWidth = w; g.stroke(d); g.beginPath(); g.ellipse(x1, y1, 40, 12, -.1, 0, 7); g.stroke(); }
  }
  const extra = (S, g, t) => [...(S.lasso && S.who[S.lasso[0]].s.a !== 0 ? [[S.who[S.lasso[1]].s.y - .01, () => noose(g, S.who[S.lasso[1]])]] : []), ...Object.values(S.who).filter((A) => A.goal.hug && S.who[A.goal.hug]).map((A) => [S.who[A.goal.hug].s.y + .01, () => { if (Math.abs(A.s.x - S.who[A.goal.hug].s.x) < 190 * A.s.s) Folk.again(g, A.L, A.s, t); }])]; // hug: the near arm lies round this person
  /* cue key clasp: 'name': his near hand and the far hand of the other one take hold of each other as soon as they meet */
  function meet(S, t) {
    const out = []; for (const A of Object.values(S.who)) { const B = S.who[A.goal.clasp]; if (!B || !A.s.near || !B.s.far) continue; const p = Folk.wrist(A.L, A.s, t, 0), q = Folk.wrist(B.L, B.s, t, 1), k = A.s.s * (A.L.size || 1), n = Math.hypot(q[0] - p[0], q[1] - p[1]) / k; if (n < 18 || n > 42) continue; A.s.near[3] = B.s.far[3] = 'held'; out.push([Math.max(A.s.y, B.s.y) + .005, (g) => { g.save(); if (A.s.a !== undefined) g.globalAlpha *= A.s.a; Folk.clasp(g, A.L, B.L, p, q, k); g.restore(); }]); } return out;
  }
  function draw(S, g, t) { // in the units of the scene
    Sets.paint(g, S.set, S.f); if (S.crew) g.drawImage(S.crew, 0, 0, W, H); Sets.live(g, S.set, t);
    const list = [...meet(S, t).map(([z, f]) => [z, () => f(g)]), ...Object.values(S.who).map((A) => [A.s.y, () => human(g, A, t)]), ...S.props.map((p) => [p.thing === 'simorgh' ? p.z < 0 ? 0 : p.r ? p.z : 0 : p.thing === 'fish' ? 1 : p.z, () => prop(g, p, t)]), ...extra(S, g, t)].sort((a, b) => a[0] - b[0]); for (const [, f] of list) f();
    for (const A of Object.values(S.who)) if (A.goal.over) { g.save(); g.globalAlpha *= A.f; Folk.draw.over(g, A.L, A.s, t); g.restore(); } // an arm laid over somebody who lies before him
    if (S.lasso && S.who[S.lasso[0]].s.a !== 0) lasso(g, S.who[S.lasso[0]], S.who[S.lasso[1]], calm.matches ? 0 : t);
    if (S.shot) flight(g, S, t);
    if (S.tint) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = S.tint; g.fillRect(-40, -40, W + 80, H + 80); g.restore(); } Sets.shine(g, S.set, S.who, t);
    for (const f of S.scene.fx || []) if (!calm.matches || f === 'stars') Sets.drift[f](g, t, S.set);
  }

  /* ---------- where we look ---------- */
  /* a narrow picture: whoever speaks or is named stays inside, and with him as many as fit, first those he looks at, the nearest first; nobody is cut by the edge if that can be avoided */
  const there = (S) => Object.values(S.who).filter((A) => (A.goal.a === undefined || A.goal.a > .3) && A.goal.x > 0 && A.goal.x < W), rim = (A) => A.goal.horse ? 150 : 74, before = (S, who) => { const G = S.who[who].goal, d = G.flip ? -1 : 1; return (A) => (A.goal.x - G.x) * d > 0; };
  function company(S, who, half) {
    const me = S.who[who], G = me.goal, near = before(S, who), left = []; let a = G.x - rim(me), b = G.x + rim(me);
    for (const A of there(S).filter((A) => A !== me).sort((p, q) => near(q) - near(p) || Math.abs(p.goal.x - G.x) - Math.abs(q.goal.x - G.x))) { const u = Math.min(a, A.goal.x - rim(A)), v = Math.max(b, A.goal.x + rim(A)); if (v - u <= half * 2) { a = u; b = v; } else left.push(A); }
    let best = (a + b) / 2, least = 1e9; for (let c = b - half; c <= a + half + .5; c += 6) { const at = clamp(c, half, W - half), v = Math.abs(c - (a + b) / 2) + left.reduce((n, A) => { const e = Math.abs(A.goal.x - at); return n + (e > half - rim(A) * .9 && e < half + rim(A) * .8 ? 130 : 0); }, 0); if (v < least) { least = v; best = c; } } return best;
  }
  const missing = (S, who, cx, half) => { const G = S.who[who].goal, A = there(S).filter((A) => A !== S.who[who]).filter(before(S, who)).sort((p, q) => Math.abs(p.goal.x - G.x) - Math.abs(q.goal.x - G.x))[0]; return A && Math.abs(A.goal.x - cx) > half - 62; }; // the one he talks to is outside
  /* slim, in a scene or at a line: where people and things stand on a narrow picture: {name: x}, {name: {…}} for a person, {thing: [x, y, size]} */
  const slim = () => !!(R && R.w && R.w / R.h < 1.15);
  function closer(S, m, now) { if (m && slim()) for (const [id, v] of Object.entries(m)) { const A = S.who[id]; if (A) { Object.assign(A.goal, typeof v === 'number' ? { x: v } : v); if (now) for (const k of ['x', 'y', 's', 'a']) if (A.goal[k] !== undefined) A.s[k] = A.goal[k]; } else for (const p of S.props) if (p.thing === id) ['x', 'y', 's'].forEach((k, n) => { if (v[n] !== undefined) { p[k] = v[n]; if (p.to) p.to[n] = v[n]; } }); } }
  const crest = (A) => { const G = A.goal; return G.y - (G.horse ? 446 : G.pose === 'sit' ? 288 : G.pose === 'kneel' ? 292 : G.pose === 'lie' ? 150 : 424) * G.s * (A.L.size || 1) - (A.L.hat === 'sasan' ? 26 : 0); }; // where the hat ends
  function frameOf(S, pw, ph, t) { // → {x, y, z}: the middle of the view and pixels per unit
    if (S.t0 === null || S.t0 === undefined) S.t0 = t; let [a, b, size] = S.look === 'wide' ? [800, 612, 1600] : S.look, cx = a, cy = b; if (typeof a === 'string') { const A = S.who[a], G = A.goal; size = b; cx = G.x + (G.flip ? -1 : 1) * size * .07; cy = G.y - (G.horse ? 215 : G.pose === 'sit' ? 132 : G.pose === 'kneel' ? 136 : 214) * G.s * (A.L.size || 1) - (A.L.hat === 'sasan' ? 26 : 8); }
    const low = Math.max(pw / W, ph / H), thin = pw / ph < 1.15, who = S.who[S.tagged] ? S.tagged : S.who[S.say] ? S.say : null, pan = () => calm.matches ? .5 : soft(clamp((t - S.t0 - (S.tagged ? 1.8 : .4) /* first it stays with the person who is named */) / 4.6, 0, 1)); let z = clamp(Math.min(pw / size, ph / (size * .72)), low, 3), half = pw / 2 / z;
    const both = thin && (S.eye || who && who === S.say && size > 640 && missing(S, who, cx, half)); if (both) { z = low; half = pw / 2 / z; }
    if (both || size / 2 > half + 20) { const xs = there(S).map((A) => A.goal.x), lo = Math.max(cx - size / 2, Math.min(...xs, cx) - 130) + half, hi = Math.min(cx + size / 2, Math.max(...xs, cx) + 130) - half; if (Array.isArray(S.eye)) cx = lerp(S.eye[0], S.eye[1], pan()); else if (S.eye) cx = S.eye; else if (who) cx = company(S, who, half); else if (lo >= hi) cx = (lo + hi) / 2; else { const f = O && O.lang === 'fa'; cx = lerp(f ? hi : lo, f ? lo : hi, pan()); } }
    const hh = ph / 2 / z; if (hh * 2 < size * .72 - 4) { const T = there(S).filter((A) => Math.abs(A.goal.x - cx) < half + 10).map(crest); if (T.length) cy = Math.min(cy, Math.max(cy - size * .36, Math.min(...T) - 10) + hh); else { const P = S.props.filter((p) => p.goal && p.y > 800).map((p) => p.y); if (P.length) cy = Math.max(cy, Math.max(...P) + 26 - hh); } } // a telephone held sideways shows only a low strip: then the heads stay in it, not the feet; where nobody is, the things on the ground
    return { x: clamp(cx, pw / 2 / z, W - pw / 2 / z), y: clamp(cy, ph / 2 / z, H - ph / 2 / z), z };
  }
  function aim(S, pw, ph, t, dt) {
    const G = frameOf(S, pw, ph, t); if (!S.cam || dt > 5 || calm.matches) { S.cam = Object.assign({ vx: 0, vy: 0, vz: 0 }, G); return S.cam; }
    const c = S.cam, w = 3.1, e = (p, v, to) => { const d = p - to, a = v + w * d, q = Math.exp(-w * dt); return [to + (d + a * dt) * q, (v - w * a * dt) * q]; }; [c.x, c.vx] = e(c.x, c.vx, G.x); [c.y, c.vy] = e(c.y, c.vy, G.y); const [lz, vz] = e(Math.log(c.z), c.vz, Math.log(G.z)); c.z = Math.exp(lz); c.vz = vz;
    c.z = Math.max(c.z, pw / W, ph / H); c.x = clamp(c.x, pw / 2 / c.z, W - pw / 2 / c.z); c.y = clamp(c.y, ph / 2 / c.z, H - ph / 2 / c.z); return c;
  }
  function view(S, g, x, y, w, h, t) { const c = S.cam; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x + w / 2, y + h / 2); g.scale(c.z, c.z); const u = w / 2 / c.z, v = h / 2 / c.z; g.translate(-clamp(c.x - (calm.matches ? 0 : Math.sin(t * .23) * 3), u, W - u), -clamp(c.y - (calm.matches ? 0 : Math.sin(t * .31) * 2), v, H - v)); draw(S, g, t); g.restore(); } // the slow sway never looks past the edge of the leaf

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
    const L = fa() ? 1 : 0, U = []; let c = null; scene.lines.forEach((l, j) => { if (l.v) { U.push({ lang: 'fa', parts: [l.v.join('،\n') + '.'], at: [[j, 'v']], gap: 420 }); U.push(c = { lang: O.lang, parts: [l.m[L]], at: [[j, 'm']] }); } else { if (!c || l[2] && l[2].fresh) U.push(c = { lang: O.lang, parts: [], at: [] }); /* fresh: 1 at a line: a new recording begins with it */ c.parts.push(l[L]); c.at.push([j, '']); } }); return U;
  }
  function joined(scenes) { // on: 1 means that the voice goes on without a break from the scene before: the picture changes inside one recording. p, the first scene of such a group, has the recordings of all of them
    const all = scenes.map(() => []); for (let p = 0; p < scenes.length;) { let n = p + 1; while (n < scenes.length && scenes[n].on) n++; const from = []; for (let i = p; i < n; i++) scenes[i].lines.forEach((_, j) => from.push([i, j])); all[p] = units({ lines: from.map(([i, j]) => scenes[i].lines[j]) }); for (const U of all[p]) for (const a of U.at) { const [i, j] = from[a[0]]; a[0] = j; a[2] = i; } p = n; } return all;
  }
  function start(tale, o) { // o: {lang, words, end(), menu(), from}
    O = Object.assign({ from: 0 }, o); O.tale = tale; O.scenes = o.scenes || tale.scenes; beats = []; O.units = joined(O.scenes); O.units.forEach((us, p) => us.forEach((U, u) => U.at.forEach(([j, w, i], k) => { beats.push({ i, p, u, k, j, w }); }))); mount(); held = false; now = prev = null; slide = 1; open = o.curtain === false || calm.matches ? 1 : 0; T = 0; last = 0; ring = bind = flip = null; busy = false; at = 0; if (!gold.src) gold.src = 'art/margin.webp'; for (const x of O.scenes.slice(0, 2)) if (x.set[0] !== 'game') Sets.leaf(x.set[0]);
    layout(); if (open < 1) { title(); } else go(clamp(O.from, 0, beats.length - 1), 1); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); return api;
  }
  function mount() {
    const w = O.words; if (el) el.remove(); el = el$(`<section id="tale" tabindex="-1" aria-label="${say2(O.tale.title)}"><canvas role="img" aria-label="${say2(O.tale.title)}"></canvas><div class="tag" aria-hidden="true"><b></b><span></span></div><div class="card"><h1>${say2(O.tale.title)}</h1></div><div class="band"><p class="head" aria-hidden="true">${say2(O.tale.title)}</p><div class="line" aria-live="polite"></div><div class="bar"><div class="ways" aria-hidden="true">${O.scenes.map(() => '<i></i>').join('')}</div><div class="keys"><button data-t="back" aria-label="${say2(w.back)}">${icon('back')}</button><button data-t="hold" class="hold" aria-label="${say2(w.pause)}">${icon('pause')}</button><button data-t="next" aria-label="${say2(w.next)}">${icon('next')}</button></div><div class="more"><button data-t="read" aria-description="${say2(w.whole)}">${say2(w.read)}</button><button data-t="skip">${say2(w.skip)}</button></div></div></div></section>`);
    (O.box || document.body).append(el); cv = el.querySelector('canvas'); g = cv.getContext('2d', { alpha: true }); line = el.querySelector('.line'); tag = el.querySelector('.tag'); card = el.querySelector('.card'); bar = el.querySelector('.band'); dots = [...el.querySelectorAll('.ways i')];
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) act(b.dataset.t); else if (e.target === cv || e.target === card) act(live() ? 'hold' : 'next'); });
  }
  const live = () => Voice.on && (O.auto !== false);
  let freed = 0; // when a line that had waited for a note came
  function act(a) { if (!O || busy || a === 'next' && performance.now() - freed < 60) return; if (a === 'back') { if (open < 1 && wait) return; go(Math.max(0, back1()), 1); } else if (a === 'next') { if (wait) { clearTimeout(wait); wait = 0; Voice.stop(); lift(); } else at + 1 < beats.length ? go(ahead(), 0) : finish(); } else if (a === 'hold') hold(!held); else if (a === 'skip') finish(); else if (a === 'read' || a === 'verse') { const was = held, l = O.scenes[beats[at].i].lines[beats[at].j]; hold(true); if (O[a]) O[a](...(a === 'verse' ? [l, was] : [was])); } }
  const same = (a, b) => beats[a] && beats[b] && beats[a].i === beats[b].i && beats[a].j === beats[b].j, ahead = () => { let n = at + 1; while (!live() && n < beats.length && same(n, at)) n++; return Math.min(n, beats.length - 1); }, back1 = () => { let n = at - 1; while (n > 0 && (same(n, at) || same(n, n - 1))) n--; return n; };
  function title() { el.classList.add('closed'); card.classList.add('on'); const L = fa() ? 1 : 0, lift1 = () => { if (!O) return; wait = 0; lift(); }; wait = setTimeout(lift1, 60000); const pre = (O.pre || []).map((p) => ({ lang: O.lang, parts: cut(p[L]), gap: 500 })), U = [...pre, { lang: O.lang, parts: [O.tale.title[L]] }]; let done = false; const once = () => { if (done || !wait) return; done = true; clearTimeout(wait); wait = setTimeout(lift1, 500); }; if (live() && U.some((x) => Voice.real(x))) Voice.play(U, { part(u, k) { if (pre[u]) words([pre[u].parts[k], pre[u].parts[k]]); else line.innerHTML = ''; }, end: once }); else { clearTimeout(wait); wait = setTimeout(lift1, 1900); } }
  function lift() { // the book opens as soon as its first picture is there
    const mine = O, first = O.scenes[0].set, up = () => { if (!busy || O !== mine) return; busy = false; card.classList.remove('on'); el.classList.remove('closed'); opening = true; go(0, 1); }; busy = true; if (first[0] === 'game' || Sets.ready(first)) up(); else { Sets.leaf(first[0], up); setTimeout(up, 5000); }
  }
  let opening = false;

  function scene(i) { if (now && now.i === i) return; const S = build(O.scenes[i], R.k); S.i = i; if (now && !calm.matches && !opening) { prev = now; slide = 0; flip = null; kind = O.scenes[i].fade || prev.set[0] === S.set[0] || S.own || prev.own || !prev.cam ? 'fade' : 'turn'; } now = S; ring = null; if (O.sight && O.sight(i)) cv.setAttribute('aria-label', O.sight(i)); dots.forEach((d, k) => d.className = k < i ? 'done' : k === i ? 'on' : ''); ahead2(i); if (O.scene) O.scene(S); }
  function ahead2(i) { // fetch the next places and paint the next people while this scene is told
    const near = O.scenes.slice(Math.max(0, i - 1), i + 3), mine = O; Sets.keep(near.map((x) => x.set[0])); for (const x of near) if (x.set[0] !== 'game') Sets.leaf(x.set[0]); const cast = (x) => [...Object.values(x.who || {}).map((a) => a[0]), ...(x.crowd || []).map((a) => a[0])]; Folk.trim(['teller', ...near.flatMap(cast)].map((n) => Cast[n]));
    const next = O.scenes[i + 1], pad = sheet(8, 8).getContext('2d'), who = next ? Object.values(next.who || {}) : []; let n = 0; const one = () => { if (O !== mine || !now || now.i !== i || n >= who.length) return; const a = who[n++], s = Object.assign({ x: 0, y: 0, s: 1 }, a[4], { a: 1 }); Folk.draw(pad, Cast[a[0]], s, 0); Folk.draw(pad, Cast[a[0]], Object.assign(s, { talk: 1 }), .15); setTimeout(one, 130); }; setTimeout(one, 1700);
  }
  let kind = 'turn';
  /* go to a beat; fresh: set the stage as it is just before this line, without playing what came earlier */
  function go(n, fresh, told) {
    const b = beats[n], L = O.scenes[b.i].lines[b.j], other = !now || now.i !== b.i; if (fresh && now && now.i === b.i) now = null; const jump = fresh || other; at = n; if (jump) { scene(b.i); for (let j = 0; j < b.j; j++) cue(now, q(O.scenes[b.i].lines[j])); step(now, 9, T); now.cam = null; if (b.j) { aim(now, R.w, R.h, T, 9); } }
    if (jump || !told || !same(n, n - 1) || beats[n].w !== 'm') { if (b.w !== 'm' || jump) { if (ring && held && !(q(L) && q(L).tag)) ring = null; else if (ring && !(q(L) && q(L).tag)) { if (slide < 1) ring = null; /* turned on quickly: the name of the line before is not shown any more */ else { if (ring.stay) ring.t = T - 3.1; ring.stay = 0; ring.t = Math.min(ring.t, T - 3.1); } } cue(now, q(L), { tag: (id) => point(id) }); now.verse = !!L.v; } if (jump && !b.j) aim(now, R.w, R.h, T, 9); if (calm.matches || held) { step(now, 9, T); now.cam = null; } } /* in a story that has been stopped the picture jumps to the new line as well */
    words(L, b.w); if (O.beat) O.beat(b, L, now); if (!told) speak(b, jump);
  }
  const q = (l) => l.v ? l.c : l[2];
  function speak(b, jump) { clearTimeout(run); run = null; Voice.stop(); const mine = O, U = O.units[b.p], begin = () => { if (O !== mine) return; run = null; Voice.play(U, { manual: !live(), part(u, k) { const n = beats.findIndex((x) => x.p === b.p && x.u === u && x.k === k); if (n === at) return; if (!Words.open) { go(n, 0, 1); return; } Voice.pause(); Words.then(() => { if (O !== mine) return; freed = performance.now(); if (!held) Voice.resume(); go(n, 0, 1); }); }, /* somebody is reading the meaning of a word: the line stays until the note is closed */ end() { if (O !== mine) return; const on = () => { run = null; if (O !== mine || held) return; if (Words.open) { Words.then(() => { freed = performance.now(); on(); }); return; } const n = beats.findIndex((x) => x.p > b.p); if (n < 0) finish(); else go(n, 0); }; run = setTimeout(on, 620); } }, [b.u, b.k]); if (held) Voice.pause(); }; if (jump && live() && !calm.matches) run = setTimeout(begin, opening ? 1500 : 700); else begin(); }
  function words(l, w) {
    const inside = line.contains(document.activeElement); Words.close(); const L = fa() ? 1 : 0, b = beats[at], see = !b.j && b.w !== 'm' && O.sight && O.sight(b.i) ? `<p class="unseen">${say2(O.words.sight)} ${O.sight(b.i)}</p>` : ''; line.setAttribute('aria-live', live() && !held ? 'off' : 'polite'); /* a screen reader reads the lines aloud only when the storyteller doesn't; a new picture comes first */ if (l.v) { const key = 'v' + l.v[0]; if (line.dataset.k !== key) { line.dataset.k = key; line.innerHTML = `${see}<p class="v" lang="fa" dir="rtl" data-b="${l.v[0]}">${Words.verse(l.v)}</p><p class="m">${Words.mark(l.m[L], L)} <button type="button" class="wbw" data-t="verse">${say2(O.words.verse)}</button></p>`; fit(); pop(inside); } line.classList.toggle('heard', w === 'm' || !live()); return; }
    line.dataset.k = ''; line.classList.remove('heard'); line.innerHTML = `${see}<p class="s">${Words.mark(l[L], L)}</p>`; fit(); pop(inside); setTimeout(() => { if (O && line && !busy) Words.hint(line); }, 900);
  }
  const pop = (inside) => { el.scrollTop = 0; line.classList.remove('in'); void line.offsetWidth; line.classList.add('in'); if (inside) el.focus({ preventScroll: true }); }; // inside: the word that had the focus is gone, so the story takes it
  function point(id) { const A = now.who[id], P = !A && (now.own || (now.scene.spots || {})[id]) && PLACES[id]; if (P) { if (ring && ring.spot === id && ring.stay) return; const [name, what] = P[fa() ? 1 : 0]; tag.innerHTML = `<b>${name}</b><span>${what}</span>`; ring = { spot: id, t: T, stay: 1 }; return; } if (!A) return; const n = NAMES[id === 'fereydun' || id === 'rostam' || id === 'siavash' ? A.cast : id] || NAMES[A.cast] || NAMES[id]; if (!n) return; const [name, role] = n[fa() ? 1 : 0]; tag.innerHTML = `<b>${name}</b><span>${role}</span>`; ring = { A, t: T, stay: live() ? 0 : 1 }; } // without the voice the name stays until the reader goes on
  function knob() { const b = el.querySelector('[data-t=hold]'); b.innerHTML = icon(held ? 'play' : 'pause'); b.setAttribute('aria-label', say2(held ? O.words.play : O.words.pause)); el.classList.toggle('held', held); Paint.calm(held || calm.matches); }
  function hold(v) { if (!O) return; held = v; knob(); if (v) Voice.pause(); else if (Voice.paused) Voice.resume(); else if (!run && !Voice.busy && !wait) { if (!live()) act('next'); else go(at, 0); } }
  function finish() { if (!O) return; const f = O.end; close(); if (f) f(); }
  function close() { if (!O) return; Words.close(1); clearTimeout(run); clearTimeout(wait); wait = 0; run = null; Voice.stop(); cancelAnimationFrame(raf); O = null; now = prev = bind = flip = null; art = {}; opening = busy = false; Sets.keep([]); if (el) { const e = el; el = null; e.classList.add('gone'); setTimeout(() => e.remove(), calm.matches ? 0 : 420); } Folk.forget(); Paint.calm(calm.matches); }

  function layout() {
    if (!el) return; const r = el.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height), small = w < 720, side = w >= 1000 && w / h >= 1.32, set = (n, v) => el.style.setProperty(n, v + 'px'), f = fa(); dpr = Math.min(2, window.devicePixelRatio || 1); el.classList.toggle('spread', side); el.classList.toggle('small', small); cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px';
    const b = small ? 8 : 13; let x, y, pw, ph, col = 0, base = h, low = h; if (side) { col = clamp(Math.round(w * .275), 330, 440); set('--col', col); const mx = clamp(Math.round(w * .024), 24, 44), my = clamp(Math.round(h * .03), 14, 30); y = my + b; ph = h - 2 * y; pw = w - col - mx - 2 * b; x = f ? mx + b : col + b; } else { base = h - bar.offsetHeight; const m = small ? 7 : 16; x = m + b; y = m + b; pw = w - 2 * x; ph = base - y - b - (small ? 3 : 8); low = base; }
    const free = side ? h - bar.querySelector('.bar').offsetHeight - 40 : 0, tk = side ? clamp((free - 262) / 425, .43, .84) : small ? .46 : .72; R = { vw: w, vh: h, b, x, y, w: pw, h: ph, ph: base, col, small, side, tk, room: free - 425 * tk - 4, k: clamp(Math.max(ph / 640, .9) * dpr * 1.1, 1, 1.6), zk: small ? .5 : clamp(ph / 760, .7, 1.12) };
    const ox = b + 9; R.leaf = side ? f ? { x: 0, y: 0, w: x + pw + ox, h } : { x: x - ox, y: 0, w: w - x + ox, h } : { x: 0, y: 0, w, h: low }; R.left = Math.round(r.left); R.top = Math.round(r.top); const o = b + (small ? 2 : 7); R.book = { x: x - o, y: y - o, w: pw + 2 * o, h: ph + 2 * o }; for (const [n, v] of [['--bx', R.book.x], ['--by', R.book.y], ['--bw', R.book.w], ['--bh', R.book.h]]) set(n, v);
    Folk.detail(clamp((small ? 1.05 : 1.6) * dpr, 1.5, small ? 2.2 : 2.6)); C.res = clamp(dpr * 1.15, 1.2, 2); art = {}; flip = null; if (now) now.cam = null; fit();
  }
  function fit() { if (!R || !line) return; line.style.fontSize = ''; bar.classList.remove('over'); R.low = 0; const v = line.querySelector('.v'), room = R.side ? R.room : R.small ? R.vh - R.ph - bar.querySelector('.bar').offsetHeight - 26 : R.vh - R.ph - 22; let f = parseFloat(getComputedStyle(line).fontSize); while (line.offsetHeight > room && f > (R.side ? 19 : v && R.small ? 22 : 20)) line.style.fontSize = (f -= 1) + 'px'; if (bar.classList.toggle('over', line.offsetHeight > room + 3) && R.small) R.low = R.vh - bar.offsetHeight + 104; } // what is still too long, or was made larger by the reader, gets paper of its own behind it
  function page() { // paper, the gold drawing in the margin and the ruled frame, with a window for the picture
    if (!art.page) { const c = sheet(R.vw * dpr, R.vh * dpr), x = c.getContext('2d'); x.scale(dpr, dpr); x.fillStyle = C.paper(); x.fillRect(0, 0, R.vw, R.vh); if (R.side && gold.complete && gold.naturalWidth) { const w = R.col * 1.02, h = w * gold.naturalHeight / gold.naturalWidth; x.save(); if (fa()) { x.translate(R.vw, 0); x.scale(-1, 1); } x.drawImage(gold, 0, R.vh - h, w, h); x.restore(); } C.jadval(x, R.x, R.y, R.w, R.h, R.b); x.clearRect(R.x, R.y, R.w, R.h); art.page = c; } return art.page;
  }
  const gold = new Image(); gold.onload = () => { art = {}; };
  function spill(n) { // a branch and some stones that grow out over the frame
    const s = art.s || (art.s = {}); if (!s[n]) { const k = R.zk, c = sheet(300 * k * dpr, 290 * k * dpr), x = c.getContext('2d'); x.scale(dpr, dpr); x.translate(205 * k, (n.startsWith('top') ? 86 : 232) * k); Sets.spill(x, n, k); s[n] = c; } return s[n];
  }
  function dress(S, a = 1) { // everything that lies around the picture
    const f = fa(), k = R.zk, e = S && !S.own ? slim() && S.scene.thin /* thin, in a scene: what grows over the frame on a narrow picture */ || Sets.about(S.set).spill || (Sets.outdoors(S.set) ? ['top', 'low'] : []) : []; if (a >= 1) g.drawImage(page(), 0, 0, R.vw, R.vh); if (!e.length || a <= .01) return; g.save(); g.globalAlpha = Math.min(1, a) * (S.f === undefined ? 1 : S.f); for (const n of e) { const X = f ? R.x : R.x + R.w, Y = n.startsWith('top') ? R.y : R.y + R.h; g.save(); g.translate(X, Y); if (f) g.scale(-1, 1); g.drawImage(spill(n), -205 * k, -(n.startsWith('top') ? 86 : 232) * k, 300 * k, 290 * k); g.restore(); } g.restore();
  }
  function snap() { const q = R.leaf, c = document.createElement('canvas'); c.width = Math.ceil(q.w * dpr); c.height = Math.ceil(q.h * dpr); c.getContext('2d').drawImage(cv, q.x * dpr, q.y * dpr, q.w * dpr, q.h * dpr, 0, 0, c.width, c.height); return c; }
  function frame(ts) {
    raf = requestAnimationFrame(frame); const dt = Math.min(.05, last ? (ts - last) / 1000 : .016); last = ts; if (!held) T += dt; /* a pause stops the picture as well */ const d = held ? 0 : dt, voice = !held && !calm.matches && (Voice.sounding ? Voice.mouth : !live() && ring === null && T % 6 < 3), clear = () => { g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, R.vw, R.vh); }; clear();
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
  const POSES = [[92, 30], [104, -26], [90, 56], [50, 38], [104, 4]].map(([x, y]) => ({ near: [x, y, 1, 'fist'] })); let host = null;
  function Teller() { // his stick is always in his fist, his other arm stays under the cloak
    const A = person('teller', ['teller', 0, 0, 1, { far: [0, 0, 1, 'none'] }]), ROD = 86; let an = null, len = ROD;
    /* o: x, y (his feet), k (size), side (1 looks right), near (his hand), to [x, y] (what the stick shows), low (the picture ends above his hand and the words begin beside it: the stick is shorter and stays level), talk, d, t */
    return { draw(g, o) {
      const { x, y, k, side, t } = o, d = o.d || .0001, snap = d > 5; A.goal.x = A.s.x = x; A.goal.y = A.s.y = y; A.goal.s = A.s.s = k; A.goal.flip = A.s.flip = side < 0; A.goal.mood = 'calm'; let r, l = ROD;
      if (o.to) { const ax = (o.to[0] - (x + side * 24)) * side, ay = o.to[1] - (y - 286 * k), arm = clamp(Math.atan2(ay, ax), -.55, .7), hx = Math.cos(arm) * 112, hy = Math.sin(arm) * 112; A.goal.near = [hx, hy, 1, 'fist']; r = clamp(Math.atan2(ay - hy * k, Math.max(ax - hx * k, 30)), -1.15, .8); } // it points there and never grows, so it lies neither on the words nor on the painting
      else { const n = A.goal.near = [...o.near.slice(0, 3), 'fist']; r = n[0] < 72 ? 1.72 : o.low ? clamp(n[1] * .004, -.04, .2) : -.55 + n[1] * .0075; } if (o.low) l = ROD * .7; // the hand on his chest holds it downward
      const e = snap || an === null ? 1 : 1 - Math.exp(-d * 6); an = lerp(an || 0, r, e); len = lerp(len, l, e); move(A, d, t, { say: 'teller', verse: 1, who: {} }, o.talk); const s = A.s; Folk.draw(g, A.L, Object.assign({}, s, { shadow: 0, holdN: 'wand', wand: [len, an, Math.max(3.4, 1.7 / k - 2)] }), t);
    } };
  }
  function teller(d, voice) {
    host = host || Teller(); const q = R.side ? R.col * .4 : R.small ? 58 : 112, foot = R.side ? R.vh - bar.querySelector('.bar').offsetHeight - 26 : R.ph + (R.small ? 112 : 190), to = R.low ? R.low + 170 : foot; g.save(); g.beginPath(); g.rect(0, 0, R.vw, R.vh); g.clip(); /* on a telephone a long verse needs his place: then he steps down behind the paper */
    R.foot = R.foot === undefined || calm.matches ? to : R.foot + (to - R.foot) * Math.min(1, d * 7); host.draw(g, { x: fa() ? R.vw - q : q, y: R.foot, k: R.tk, side: fa() ? -1 : 1, to: ring && T - ring.t < 2.8 && now ? ring.spot ? spot('at') : place(ring.A, .55) : null, low: !R.side, near: open < 1 ? [106, -40, 1, 'open'] : POSES[at % POSES.length].near, talk: voice && now && now.say && now.who[now.say] && theirs(now, voice) ? voice === true : voice, d: calm.matches ? 9 : d, t: calm.matches ? 0 : T }); g.restore();
  }
  function place(A, up) { const c = now.cam, s = A.s, h = (s.horse ? 400 : s.pose === 'sit' ? 238 : s.pose === 'kneel' ? 242 : 372) * s.s * (A.L.size || 1); return [R.x + R.w / 2 + (s.x - c.x) * c.z, R.y + R.h / 2 + (s.y - h * up - c.y) * c.z]; }
  const spot = (k) => { const q = now.scene.spots, c = now.cam; if (q && q[ring.spot]) return c && [R.x + R.w / 2 + (q[ring.spot][k][0] - c.x) * c.z, R.y + R.h / 2 + (q[ring.spot][k][1] - c.y) * c.z]; const p = O.spot && O.spot(ring.spot); return p ? [p[k][0] - R.left, p[k][1] - R.top] : null; }; // a place in the big painting that shows through the window
  function label() {
    if (ring && slide < 1) ring.t = T; // a name waits until the page has turned
    else if (ring && !ring.spot && now && now.cam) { if (ring.b === undefined) ring.b = T; const q = place(ring.A, .5)[0]; if (q > R.x && q < R.x + R.w) ring.seen = 1; ring.off = ring.seen && (q < R.x || q > R.x + R.w); /* the view has left him: his name goes too */ if (T - ring.b < (Math.abs(ring.A.goal.x - ring.A.s.x) > 6 ? 4 : 1.8) && (q < R.x + 16 || q > R.x + R.w - 16)) ring.t = T; } // and until its person has come into the picture
    const own = ring && ring.spot, u = ring ? T - ring.t : 9, on = ring && (held ? slide >= 1 : u > .25 && (ring.stay || u < 3.4)) && now && (now.cam || own) && open > .8 && !ring.off; tag.classList.toggle('on', !!on); if (!ring || !now || !now.cam && !own) return; const [x, y] = own ? spot('name') || [0, 0] : place(ring.A, .1), hw = tag.offsetWidth / 2, keep = R.side ? 8 : R.small ? 92 : 204, side = (k) => clamp(x, R.x + hw + (fa() ? 8 : k), R.x + R.w - hw - (fa() ? k : 8)), aside = !own && keep > 8 && Math.abs(side(keep) - x) > (ring.A.s.horse ? 100 : 56) * now.cam.z * ring.A.s.s; /* beside the teller the name would stand under somebody else: then it goes above his cap, right on its own person */ tag.style.transform = `translate(${side(aside ? 8 : keep) - hw}px, ${clamp(own ? y : aside ? Math.min(y - tag.offsetHeight / 2, R.foot - 404 * R.tk - tag.offsetHeight) : y - tag.offsetHeight / 2, R.y + 8, R.y + R.h - tag.offsetHeight - 10)}px)`;
    if (on && !own) { const [cx, cy] = place(ring.A, .5), z = now.cam.z * ring.A.s.s, a = held ? 1 : Math.min(1, (u - .25) * 3, ring.stay ? 1 : (3.4 - u) * 3); g.save(); g.beginPath(); g.rect(R.x, R.y, R.w, R.h); g.clip(); g.globalAlpha = a; g.globalCompositeOperation = 'soft-light'; Sets.glow(g, cx, cy, 270 * z, 'rgba(255,238,170,.9)'); g.restore(); }
  }

  addEventListener('resize', () => { if (O) { layout(); if (now && now.own && O.beat && beats[at]) O.beat(beats[at], O.scenes[beats[at].i].lines[beats[at].j], now); } });
  addEventListener('keydown', (e) => { if (!O || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return; const k = e.key, f = fa(); if (e.repeat && (k === 'ArrowRight' || k === 'ArrowLeft' || k === ' ' && !(e.target.closest && e.target.closest('button')))) { e.preventDefault(); return; } /* a key that is held down goes one line further, not through the whole story */ if (k === 'ArrowRight' || k === 'ArrowLeft') { act((k === 'ArrowRight') !== f ? 'next' : 'back'); e.preventDefault(); } else if (k === ' ' && !(e.target.closest && e.target.closest('button'))) { act(live() ? 'hold' : 'next'); e.preventDefault(); } });
  document.addEventListener('visibilitychange', () => { if (O && document.hidden && !held && live()) hold(true); });
  addEventListener('error', () => { if (O && cv) cv.width = cv.width; }); // a drawing that stops halfway must not leave its clipping behind for the next pictures

  const api = { folk: { person, move, human }, Teller, poses: POSES, start, close, act, hold, get open() { return !!O; }, get held() { return held; }, get at() { return at; }, get room() { return el && R ? { l: R.left + R.x, t: R.top + R.y, r: innerWidth - R.left - R.x - R.w, b: innerHeight - R.top - R.y - R.h, view: 1 } : null; }, get beats() { return beats; }, repaint() { if (O) layout(); }, refresh() { if (!O) return; Voice.stop(); clearTimeout(run); run = null; held = false; knob(); if (wait) { clearTimeout(wait); wait = 0; title(); } else go(at, 0); }, still: { build, cue, step, aim, view, edge, cues: q } };
  return api;
})();
