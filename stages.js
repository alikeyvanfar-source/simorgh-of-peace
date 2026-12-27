'use strict';
/* The exercises as painted scenes, in four layers: the place, painted beforehand and kept as a picture; the parts that move, as SVG and small
   painted things; living people, the same who stand in the stories; and the ruled frame. All scenes use one 1000 by 860 frame, and the pictures reach past it. */
const Stage = (() => {
  const { P, paint, ink, quill, dot, gild, gilt, thin, GLINE } = Pen, C = Craft, { person, move: act, human } = Tale.folk, LAPIS = '#22357f', TEAL = '#2f8f8a', VERM = '#c4472f', WINE = '#8e1f33', GOLD = '#d7ab4c', CREAM = '#f3ead6', INK = '#241a1c', WOOD = '#8a5230';
  const SP = { stem: GOLD, leaf: [GOLD, '#8fb59a'], fl: ['#f6efe0', '#e0685a', '#eeb9b4', '#8fb8dc'], lw: 1 }, rect = (x, y, w, h) => { const p = new Path2D(); p.rect(x, y, w, h); return p; }, clipped = (g, d, f) => { g.save(); g.clip(d instanceof Path2D ? d : P(d)); f(); g.restore(); };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
  let host, box, bg, fc, fg, rim, free = { l: 0, t: 0, r: 0, b: 0 }, now = null, still = false, vals = {}, anims = {}, timers = [], who = {}, say = null, chat = 0, T = 0, raf = 0, last = 0, R = null, dpr = 1;
  const $ = (id) => fg.querySelector('#s-' + id);
  const set = (id, o) => { const e = $(id); if (e) for (const k in o) e.setAttribute(k, o[k]); };
  const fade = (id, on) => { const e = $(id); if (e) e.style.opacity = on ? 1 : 0; };

  function glide(key, to, ms, fn, end) { // from wherever it is now to a new value
    const from = key in vals ? vals[key] : to; cancelAnimationFrame(anims[key]);
    if (!ms || still || from === to) { vals[key] = to; if (fn) fn(to); if (end) end(); return; }
    const t0 = performance.now();
    (function step() { const p = Math.min(1, (performance.now() - t0) / ms), e = 1 - Math.pow(1 - p, 3); vals[key] = from + (to - from) * e; if (fn) fn(vals[key]); if (p < 1) anims[key] = requestAnimationFrame(step); else if (end) end(); })();
  }
  const later = (ms, fn) => { if (still) fn(); else timers.push(setTimeout(fn, ms)); };
  const stop = () => { for (const k in anims) cancelAnimationFrame(anims[k]); timers.forEach(clearTimeout); timers = []; vals = {}; anims = {}; who = {}; say = null; chat = 0; }; // nothing may go on moving in a scene that is gone
  const shake = (id) => { const e = $(id); if (!e || still || !e.animate) return; e.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-9px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(0)' }], { duration: 360 }); };
  const drawn = {}, links = {};
  function pic(key, w, h, draw, k = 2) { if (!drawn[key]) { const c = Pen.sheet(w * k, h * k), g = c.getContext('2d'), was = C.res; g.scale(k, k); g.lineJoin = 'round'; C.res = 2; draw(g); C.res = was; drawn[key] = c; } return drawn[key]; } // painted once
  function thing(key, w, h, draw, x, y, id = '', more = '') { // a painted thing as a picture; x, y: where its foot stands
    if (!links[key]) links[key] = pic(key, w, h, draw).toDataURL(); return `<image ${id ? `id="s-${id}"` : ''} href="${links[key]}" x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" ${more}/>`;
  }
  const cord = (d, w, c, more = '') => `<path d="${d}" fill="none" stroke="${GLINE}" stroke-width="${w + 2.6}" ${more}/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${more}/>`;
  const label = (id, x, y, size, text, o = {}) => `<text id="s-${id}" x="${x}" y="${y}" font-size="${size}" text-anchor="${o.a || 'middle'}" fill="${o.f || '#fff6dc'}" stroke="${o.s || INK}" stroke-width="${o.w || 8}" class="tag" style="opacity:${o.on ? 1 : 0}">${esc(text)}</text>`;
  const halves = (s) => { const w = s.split(' '), off = (i) => Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); let n = 1; for (let i = 2; i < w.length; i++) if (off(i) < off(n)) n = i; return w.length > 1 ? [w.slice(0, n).join(' '), w.slice(n).join(' ')] : w; }; // two lines of about the same length
  function rimmed(g, d, c, k = 1) { const p = d instanceof Path2D ? d : P(d); g.save(); g.lineJoin = 'miter'; for (const [q, w] of [[GLINE, 11], [c, 9.4], [GLINE, 4.4]]) { g.strokeStyle = q; g.lineWidth = w * k; g.stroke(p); } g.strokeStyle = gilt(); g.lineWidth = 3 * k; g.stroke(p); g.restore(); }
  const gold = (g, d, w) => { const p = d instanceof Path2D ? d : P(d); g.lineWidth = w + 2; g.strokeStyle = GLINE; g.stroke(p); g.lineWidth = w; g.strokeStyle = gilt(); g.stroke(p); };

  /* shared by several scenes */
  const LAMP = '<radialGradient id="lamp"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".85"/><stop offset=".3" stop-color="#ffd36b" stop-opacity=".36"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient>';
  const sway = (t) => Math.sin(t * 1.3) * 3.4, ARROW = `${cord('M0 0H-126', 3.6, '#ecd6a8')}<path d="M0 0l14 -8M0 0l14 8M-13 0l14 -8M-13 0l14 8" stroke="${VERM}" stroke-width="4" fill="none"/>`;
  const TENT = [{ a: '#eef2ea', b: LAPIS, d: TEAL }, { a: '#f8f1de', b: '#c98a2c', d: TEAL, u: WINE }, { a: '#f3e2c4', b: '#a3213a', d: '#d0932e' }];
  function boat(g, x, y, s, t, front) { // the inside first, then the people, then its side
    const c = pic(front ? 'hull' : 'hold', 560, 190, (q) => {
      q.translate(280, 120); if (!front) { paint(q, 'M-216-46 Q0-14 216-46 L198-6 Q0 18 -198-6Z', '#6a3f28', 2); for (const k of [-10, 2]) quill(q, [-200, -34 - k, 0, -12 - k, 200, -34 - k], .4, 1.4, .4, thin('#2c1812', .7)); return; }
      const hull = 'M-252-84 C-240-34 -218-22 -196-18 Q0 12 196-18 C218-22 240-34 252-84 C262-6 214 46 158 50 L-158 50 C-214 46 -262-6 -252-84Z', b = 'M-264-66 Q0 34 264-66 L264-30 Q0 68 -264-30Z'; paint(q, hull, '#a5673f', 2.4); clipped(q, hull, () => { C.scroll(q, P(b), [-264, -66, 528, 116], LAPIS, { z: 40, seed: 4, ...SP }); gold(q, b, 2.4); for (const [k, w] of [[18, 1.6], [32, 1.3]]) quill(q, [-240, k - 6, 0, k + 28, 240, k - 6], .5, w, .5, '#5f3524'); quill(q, [-230, 6, 0, 40, 230, 6], .4, 1.5, .4, '#dca877'); }); ink(q, hull, GLINE, 2.4);
      for (const k of [-1, 1]) { q.save(); q.translate(k * 252, -84); q.scale(k, 1); gild(q, 'M-8 6 C-12-12 -6-26 8-30 C20-32 26-22 20-16 C16-12 8-14 8-8 C8-2 6 4 4 10Z', 1.6); dot(q, 12, -22, 2, GLINE); q.restore(); } for (const k of [0, 1]) quill(q, [-250 + k * 40, 56 + k * 8, 0, 66 + k * 7, 250 - k * 40, 56 + k * 8], .3, 2.2, .3, thin('#dfe8ee', .75 - k * .25));
    }, 1.7); g.save(); g.translate(x, y + sway(t)); g.rotate(Math.sin(t * .9) * .012); g.scale(s, s); g.drawImage(c, -280, -120, 560, 190); g.restore();
  }
  const SCENES = {};

  /* 1. two shafts, one rock */
  const SX = [208, 792], DEPTH = [384, 562, 728], TOP = 300;
  SCENES.dig = {
    draw(d, t) {
      const curb = (k) => thing('curb', 176, 100, (g) => { // the winch over a shaft
        for (const m of [-1, 1]) { const l = `M${88 + m * 66} 84 L${88 + m * 44} 14`; ink(g, l, GLINE, 10.6); ink(g, l, WOOD, 8); } paint(g, 'M22 10 H154 V25 H22Z', '#c98a5c', 1.6); for (let i = 0; i < 9; i++) quill(g, [66 + i * 5.4, 9, 68 + i * 5.4, 17, 65 + i * 5.4, 26], 2.4, 3, 2.4, i % 2 ? '#e8cfa0' : '#c9a874'); ink(g, 'M154 17 H166 V34', GLINE, 5.4); ink(g, 'M154 17 H166 V34', '#d7ab4c', 3.2); for (const x of [22, 154]) { dot(g, x, 17.5, 9.4, GLINE); dot(g, x, 17.5, 8, GOLD); C.petals(g, x, 17.5, 7, 8, CREAM, VERM); }
        C.band(g, 3, 80, 170, 18, 'tri', { a: k ? WINE : LAPIS, d: '#3f9a92' }); ink(g, rect(3, 80, 170, 18), GLINE, 1.8); }, SX[k], TOP + 8);
      const shaft = (k) => `<pattern id="shaft${k}" x="${SX[k] - 64}" y="0" width="128" height="28" patternUnits="userSpaceOnUse"><rect width="128" height="28" fill="#2b1a1e"/><path d="M0 0h15v13H0zM0 14h9v13H0zM113 0h15v13h-15zM119 14h9v13h-9z" fill="#cf9270" stroke="${GLINE}" stroke-width="1.2"/><path d="M10 14h7v13h-7zM111 14h7v13h-7z" fill="#a9684c" stroke="${GLINE}" stroke-width="1.2"/></pattern>`;
      return `<defs>${LAMP}${shaft(0)}${shaft(1)}</defs>` + [0, 1].map((k) => { const x = SX[k]; let r = ''; for (let y = TOP + 28; y < 728; y += 26) r += `<path class="rung" data-y="${y}" d="M${x - 40} ${y}h26"/>`; return `<g id="s-sh${k}"><rect id="s-hole${k}" x="${x - 64}" y="${TOP - 2}" width="128" height="60" fill="url(#shaft${k})" stroke="${GLINE}" stroke-width="2.4"/>${curb(k)}<g stroke="#d9a566" stroke-width="4.4" stroke-linecap="round" id="s-lad${k}">${r}<path id="s-rail${k}" d=""/></g><circle id="s-glow${k}" cx="${x}" r="150" fill="url(#lamp)"/></g>`; }).join('')
        + `<g id="s-rock" style="opacity:0"><path d="M150 748Q320 772 420 762T640 772T850 748" fill="none" stroke="${GLINE}" stroke-width="10" pathLength="1" class="vein"/><path d="M150 748Q320 772 420 762T640 772T850 748" fill="none" stroke="#f2cf72" stroke-width="6.4" pathLength="1" class="vein"/>${label('rockt', 500, 842, 52, t(d.rockTag), { f: '#fff0c2', s: '#141c38', on: 1 })}</g>`
        + `<g id="s-sand" style="opacity:0"><path d="M470 462Q452 530 482 600T468 736H534Q548 668 526 600T532 462Z" fill="#ecd8a6" stroke="#8a6a3a" stroke-width="2"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${476 + (i * 37) % 50}" cy="${474 + i * 10}" r="${1.4 + i % 3 * .6}" fill="${i % 2 ? '#c29a58' : '#a87c44'}"/>`).join('')}${label('sandt', 500, 644, 40, t(d.sandTag), { f: '#4a2412', s: '#f6e8c4', on: 1 })}</g>`
        + `<g id="s-wall" style="opacity:0" stroke="${GLINE}" stroke-width="1.3">${Array.from({ length: 9 }, (_, r) => Array.from({ length: 3 }, (_, i) => `<rect x="${456 + i * 30 - (r % 2) * 8}" y="${466 + r * 30}" width="29" height="29" fill="${(r + i) % 3 ? (r + i) % 2 ? '#dba583' : '#cf9270' : TEAL}"/>`).join('')).join('')}</g>`
        + label('isle', 500, 384, 30, t(WHO.island), { w: 7 }) + d.layers.map((x, i) => label('lay' + i, 500, [430, 492, 640, 792][i], i > 2 ? 29 : 32, t(x), { f: '#f3dfb4', w: 7 })).join('')
        + d.digs.map((q, i) => { const o = q.opts.find((a) => a.ok), k = q.side; return label('tag' + i, SX[k] + (k ? -82 : 82), (i < 2 ? 546 : 685) + (k ? 46 : 0), 40, t(o.tag), { a: k ? 'end' : 'start' }); }).join('');
    },
    side: (st, d) => st.step < 4 ? d.digs[st.step].side : -1,
    tags: (st) => ({ o: [WHO.orchard, 0, -264], k: [WHO.kiln, 0, -264], ow: [WHO.orchwoman, 0, -250], kw: [WHO.kilnwoman, 0, -250], m0: [WHO.you, -12, 36], m1: [WHO.you, 12, st.step >= 4 ? -212 : 36], ...(st.step >= 5 ? { f: [WHO.ferry, 0, 62] } : {}) }),
    cast(st, d) {
      const side = this.side(st, d), n = [0, 1].map((k) => d.digs.filter((q, i) => q.side === k && st.q['d' + i]?.ok).length), hot = (k) => { const q = st.q['d' + st.step], miss = side === k && q && !q.ok && q.last >= 0; return st.step >= 4 ? 'calm' : miss || !n[k] ? (miss ? 'shout' : 'angry') : 'sad'; };
      const arm = (k) => st.step >= 4 ? { near: [40, 60, 1, 'open'] } : !n[k] ? { near: [104, -34, 1, 'point'], far: [20, 88, -1] } : n[k] === 1 && !(st.fall === k) ? { near: [76, 26, 1, 'open'] } : { near: [44, 40, 1, 'open'] };
      const c = {
        o: ['orchard', 322, 322, .58, { mood: hot(0), ...arm(0) }], ow: ['orchwoman', 96, 324, .57, { mood: st.step >= 4 ? 'calm' : n[0] ? 'sad' : 'angry', near: [54, 44, 1, 'open'] }],
        k: ['kiln', 678, 322, .58, { flip: 1, mood: hot(1), ...arm(1) }], kw: ['kilnwoman', 900, 324, .57, { flip: 1, mood: st.step >= 4 ? 'calm' : n[1] ? 'sad' : 'angry', near: [54, 44, 1, 'open'] }],
        m0: ['builder', SX[0] + 12, 0, .47, { a: side === 1 || st.step >= 4 ? 0 : 1, holdF: 'lantern', far: [70, 10, -1], near: [58, 40, 1, 'open'], shadow: 0 }], m1: ['builder', SX[1] - 12, 0, .47, { a: side === 0 ? 0 : 1, flip: 1, holdF: 'lantern', far: [70, 10, -1], near: [58, 40, 1, 'open'], shadow: 0 }]
      };
      if (st.step >= 5) c.f = ['ferry', 486, 372, .5, { a: 1, mood: 'calm', near: [92, 30, 1, 'open'], shadow: 0 }]; return c;
    },
    pre(t) { for (const k of [0, 1]) if (who['m' + k] && vals['d' + k]) who['m' + k].goal.y = who['m' + k].s.y = vals['d' + k] - 5; if (who.f) who.f.goal.y = who.f.s.y = 372 + sway(t); },
    under(g, t) { if (now.st.step >= 5) boat(g, 500, 384, .42, t, 0); }, over(g, t) { if (now.st.step >= 5) boat(g, 500, 384, .42, t, 1); },
    show(st, d) {
      const n = [0, 1].map((k) => d.digs.filter((q, i) => q.side === k && st.q['d' + i]?.ok).length);
      [0, 1].forEach((k) => glide('d' + k, DEPTH[n[k]] - (st.fall === k ? 34 : 0), 900, (y) => { set('hole' + k, { height: y - TOP + 2 }); set('rail' + k, { d: `M${SX[k] - 44} ${TOP}V${y - 6}M${SX[k] - 18} ${TOP}V${y - 6}` }); set('glow' + k, { cy: y - 80 }); $('lad' + k)?.querySelectorAll('.rung').forEach((r) => { r.style.display = +r.dataset.y < y - 14 ? '' : 'none'; }); }));
      d.digs.forEach((q, i) => fade('tag' + i, st.q['d' + i]?.ok && st.step < 5)); [0, 1].forEach((k) => fade('glow' + k, st.step >= 4 ? k === 1 : this.side(st, d) !== 1 - k)); fade('isle', st.step < 5); fade('rock', st.step >= 4); if (st.step >= 4) $('rock')?.classList.add('on'); fade('sand', st.step >= 5 && !st.q.sand?.ok); fade('wall', st.q.sand?.ok); d.layers.forEach((_, i) => fade('lay' + i, i > 2 ? st.step >= 4 : st.step < 4 && i <= Math.max(...n)));
    },
    slip(st, k) { shake('sh' + k); const g = $('sh' + k); if (still || !g) return; for (let i = 0; i < 18; i++) { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'), x = SX[k] + (i % 2 ? 1 : -1) * (34 + Math.random() * 28), low = vals['d' + k] || 420; c.setAttribute('cx', x); c.setAttribute('cy', 336 + Math.random() * 40); c.setAttribute('r', 4 + Math.random() * 7); c.setAttribute('fill', ['#e8cf9a', '#dba583', '#c9a06a'][i % 3]); c.setAttribute('stroke', GLINE); c.setAttribute('stroke-width', 1.2); g.append(c); c.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${(SX[k] - x) * .6}px,${low - 366}px)`, opacity: 1, offset: .8 }, { transform: `translate(${(SX[k] - x) * .6}px,${low - 361}px)`, opacity: 0 }], { duration: 620 + Math.random() * 500, easing: 'cubic-bezier(.5,0,.9,.6)' }).onfinish = () => c.remove(); } }
  };

  /* 2. the carpet of the council */
  const SEAT = Array.from({ length: 7 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI * 2 / 7; return [500 + Math.cos(a) * 326, 470 + Math.sin(a) * 268]; }), FOLK = ['orchard', 'kiln', 'general', 'courtier', 'ferry', 'water', 'flour', 'granny', 'mother', 'sergeant'];
  const WAY = { 0: { near: [84, 34, 1, 'open'] }, 1: { near: [84, 34, 1, 'open'] }, 2: { holdF: 'lance', far: [70, 30, -1], mood: 'angry' }, 3: { near: [40, 26, 1, 'open'] }, 4: { near: [46, 74, 1], holdN: 'bag' }, 5: { near: [76, 10, 1, 'open'] }, 6: { near: [70, 48, 1], holdN: 'bread' }, 7: { near: [88, 20, 1, 'point'] }, 8: { near: [60, 44, 1], holdN: 'paper', mood: 'sad' }, 9: { near: [36, 44, 1, 'open'] } };
  const RAY = (i, r) => { const a = -Math.PI / 2 + i * Math.PI * 2 / 7; return `translate(${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)})`; };
  SCENES.council = {
    lay(st, d) { // subject -> seat: in front of the guest who knows about it; the others are holes in front of the remaining seats, and stay where they were if they can
      const was = vals.lay || [0, 1, 2, 3, 4, 5, 6], at = d.topics.map((_, k) => st.seat.findIndex((p) => p !== null && d.people[p].k === k)), sits = at.map((i) => i >= 0), left = () => [0, 1, 2, 3, 4, 5, 6].filter((i) => !at.includes(i));
      at.forEach((i, k) => { if (i < 0 && left().includes(was[k])) at[k] = was[k]; }); at.forEach((i, k) => { if (i < 0) at[k] = left()[0]; }); vals.lay = at; return { at, sits };
    },
    draw(d, t) {
      const tone = [[TEAL, CREAM, GOLD], ['#e0a83a', WINE, CREAM], ['#d8745c', CREAM, '#f0c860'], ['#8fb4d8', LAPIS, CREAM], ['#3f7f5a', '#f0d48a', CREAM], ['#a58fc4', '#5a2a5c', CREAM], [CREAM, LAPIS, VERM]], petal = 'M0 0C-78 -62 -66 -150 0 -184C66 -150 78 -62 0 0Z';
      return `<defs><pattern id="warp" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#5c1524"/><path d="M4 0V8" stroke="#ead9bd" stroke-width="1.5"/></pattern></defs><g transform="translate(500 434)">`
        + tone.map((_, i) => `<path transform="rotate(${i * 360 / 7})" d="${petal}" fill="url(#warp)" stroke="#ead9bd" stroke-width="1.8" stroke-dasharray="6 5"/>`).join('')
        + tone.map(([c, u, f], i) => `<g id="s-turn${i}" transform="rotate(${i * 360 / 7})">${thing('petal' + i, 160, 196, (g) => { g.translate(80, 190); const p = P(petal), q = P('M0-34C-36-72 -32-128 0-154C32-128 36-72 0-34Z'); C.scroll(g, p, [-72, -186, 144, 188], c, { z: 36, seed: i + 2, stem: u, leaf: [u], fl: [f, u], lw: 1.2 }); gold(g, p, 3.4); C.scroll(g, q, [-36, -156, 72, 124], i % 2 ? LAPIS : WINE, { z: 30, seed: i + 5, ...SP }); gold(g, q, 1.8); C.petals(g, 0, -96, 14, 10, CREAM, VERM); }, 0, 6, 'petal' + i, 'class="weave" style="opacity:0"')}</g>`).join('')
        + thing('heart', 80, 80, (g) => { g.translate(40, 40); C.star(g, 0, 0, 36, 12, .82); g.fillStyle = LAPIS; g.fill(); g.lineWidth = 4.4; g.strokeStyle = GLINE; g.stroke(); g.lineWidth = 2.6; g.strokeStyle = gilt(); g.stroke(); C.petals(g, 0, 0, 25, 12, CREAM, VERM); }, 0, 40)
        + d.petals.map((x, k) => { const rows = halves(t(x)), n = rows.length > 1; return `<g id="s-name${k}" class="on-petal">${rows.map((r, i) => label('pt' + k + i, 0, (n ? -5 : 10) + i * 29, 30, r, { w: 7, on: 1 })).join('')}</g>`; }).join('') + '</g>';
    },
    cast(st) {
      const c = {}; st.seat.forEach((p, i) => { if (p === null) return; const [x, y] = SEAT[i], left = x > 505; c['p' + p] = [FOLK[p], x, y + 12, .63, { pose: 'sit', flip: left, mood: 'calm', ...WAY[p], from: x > 500 ? 1120 : -120 }]; }); c.you = ['builder', 500, 812, .5, { mood: 'calm', near: [70, 34, 1, 'open'] }]; return c;
    },
    out: (A) => A.s.x > 500 ? 1130 : -130,
    tags: (st, d) => Object.fromEntries([['you', [WHO.you, 0, 34]], ...st.seat.filter((p) => p !== null && (R.s > .45 || p < 2)).map((p) => ['p' + p, [d.people[p].n, 0, 30, p > 1 ? 250 : 0]])]),
    show(st, d) { const { at, sits } = this.lay(st, d); at.forEach((i, k) => { set('turn' + k, { transform: `rotate(${i * 360 / 7})` }); set('name' + k, { transform: RAY(i, i === 3 || i === 4 ? 144 : 122) }); /* the two at the bottom stand side by side */ fade('petal' + k, sits[k]); $('name' + k)?.classList.toggle('hole', !sits[k]); }); }
  };

  /* 3. the kite and the archer */
  SCENES.kite = {
    draw(d, t) {
      const D = 'M318 640Q500 716 668 608'; // the thread of the kite, tied to a post on either bank
      return `<path id="s-rope" d="${D}" fill="none" stroke="${GLINE}" stroke-width="5" stroke-linecap="round" pathLength="1" class="vein" style="opacity:0"/><path id="s-rope2" d="${D}" fill="none" stroke="#f8efd8" stroke-width="2.4" stroke-linecap="round" pathLength="1" class="vein" style="opacity:0"/><path id="s-line" fill="none" stroke="${GLINE}" stroke-width="1.8"/>`
        + `<g id="s-kite" style="opacity:0"><g class="bob"><path id="s-tail" fill="none" stroke="${WINE}" stroke-width="2.8"/><g id="s-bows"></g>${thing('kite', 152, 216, (g) => { g.translate(76, 100); for (const [q, c] of [['M0-92L66 0H0Z', VERM], ['M0-92L-66 0H0Z', TEAL], ['M0 104L66 0H0Z', TEAL], ['M0 104L-66 0H0Z', VERM]]) C.scroll(g, P(q), [-66, -92, 132, 196], c, { z: 32, seed: 3, stem: GOLD, leaf: [GOLD], fl: [CREAM, '#f0c860'], lw: 1 }); ink(g, 'M0-92V104M-66 0H66', GLINE, 4.4); ink(g, 'M0-92V104M-66 0H66', CREAM, 2.6); const m = P('M0-44L30 0L0 48L-30 0Z'); g.fillStyle = LAPIS; g.fill(m); gold(g, m, 2.4); C.petals(g, 0, 1, 18, 10, CREAM, VERM); gold(g, 'M0-92L66 0L0 104L-66 0Z', 5); for (const [x, y] of [[0, -92], [66, 0], [-66, 0], [0, 104]]) { dot(g, x, y, 6.4, GLINE); dot(g, x, y, 5, CREAM); } }, 0, 116)}</g></g>`
        + `<g id="s-stuck" style="opacity:0" transform="translate(440 572) rotate(-38)">${ARROW}</g>`;
    },
    pre() { if (vals.kx !== undefined && vals.ky !== undefined) this.at(vals.kx, vals.ky); },
    at(x, y) { set('kite', { transform: `translate(${x} ${y})` }); const A = who.mid, s = A && A.s, z = s && s.near ? s.s * (A.L.size || 1) : 0, hx = z ? s.x + (s.near[0] - 30) * z : 243, hy = z ? s.y + (s.near[1] - 292) * z : 414; set('line', { d: `M${hx} ${hy}Q${(hx + x) / 2 + 20} ${Math.max(y, hy) + 44} ${x} ${y + 24}` }); },
    cast(st) {
      const T0 = st.tension, ok = st.q.envoy?.ok, no = st.q.envoy && !st.q.envoy.ok ? st.q.envoy.last : -1, low = T0 <= 1 || st.landed, mood = st.landed ? 'calm' : no >= 0 ? 'angry' : T0 >= 4 ? 'shout' : T0 >= 3 ? 'angry' : T0 === 2 ? 'sad' : 'calm';
      const c = { arch: ['archer', st.landed ? 786 : 812, 668, .82, st.landed ? { flip: 1, mood, near: [40, 62, 1, 'open'], far: [16, 88, -1] } : low ? { flip: 1, mood, near: [40, 84, 1, 'fist'], far: [70, 60, -1, 'fist'] } : { flip: 1, mood, near: [lerp(116, 6, clamp(T0 / 5, .1, 1)), -4, 1, 'fist'], far: [114, -8, -1, 'fist'] }], fr: ['kilnman', 938, 676, .72, { flip: 1, mood: low ? 'calm' : T0 > 3 ? 'angry' : 'sad', near: low ? [70, 30, 1, 'open'] : [30, 80, 1] }] };
      if (!ok) { const step = (i, x) => x + (no === i ? 34 : 0), m = (i) => ({ mood: no === i ? 'sad' : 'calm', near: no === i ? [84, 20, 1, 'open'] : [20, 88, 1] }); c.e0 = ['general', step(0, 58), 700, .74, { ...m(0), out: 1 }]; c.e1 = ['ferry', step(1, 172), 708, .72, { ...m(1), out: 1 }]; c.mid = ['midwife', step(2, 284), 718, .74, m(2)]; }
      else c.you = ['builder', 62, 716, .6, { mood: 'calm', near: st.landed ? [44, 60, 1, 'open'] : [80, 0, 1, 'open'] }], c.mid = ['midwife', 200, 706, .82, { mood: st.shot ? 'sad' : 'calm', ...(st.landed ? { near: [48, 52, 1, 'open'], far: [16, 88, -1] } : { near: [86, -70, 1, 'fist'], far: [66, 6, -1, 'fist'] }) }];
      return c;
    },
    out: () => -120,
    tags: (st) => ({ arch: [WHO.archer, 0, -352], fr: [WHO.brickmaker, 0, 36], ...(st.q.envoy?.ok ? { you: [WHO.you, 0, 60], mid: [WHO.midwife, 0, 34] } : { e0: [WHO.general, 10, 34], e1: [WHO.ferry, 0, 62], mid: [WHO.midwife, 0, 34] }) }),
    over(g, t) { // the bow, held by the hands wherever they are
      const A = who.arch; if (!A || !A.s.near) return; const st = now.st; if (st.landed) { g.save(); g.translate(752, 764); g.scale(.8, .8); Sets.things.bowdown(g); g.restore(); return; }
      const s = A.s, k = s.s, N = [-33 + s.near[0], -286 + s.near[1]], F = [31 + s.far[0], -286 + s.far[1]], a = vals.bow || 0, low = a > .25; g.save(); g.translate(s.x, s.y); g.scale(-k, k); g.translate(F[0], F[1]); g.rotate(a);
      const nk = low ? [-46, 0] : (() => { const x = N[0] - F[0], y = N[1] - F[1]; return [Math.min(-46, x * Math.cos(a) + y * Math.sin(a)), -x * Math.sin(a) + y * Math.cos(a)]; })(), pull = clamp((-46 - nk[0]) / 70, 0, 1), tip = [-40 - pull * 16, 122 - pull * 8], stave = P(`M${tip[0]} ${-tip[1]} C6 -108 26 -50 12 -8 L12 8 C26 50 6 108 ${tip[0]} ${tip[1]}`);
      g.lineCap = 'round'; g.lineJoin = 'round'; for (const [c, w] of [[GLINE, 11], ['#a3213a', 8.4], [GOLD, 2.6]]) { g.strokeStyle = c; g.lineWidth = w; g.stroke(stave); } g.strokeStyle = GLINE; g.lineWidth = 3.4; g.stroke(P(`M${tip[0]} ${-tip[1]} L${nk[0]} ${nk[1]} L${tip[0]} ${tip[1]}`)); g.strokeStyle = '#fff'; g.lineWidth = 1.8; g.stroke(P(`M${tip[0]} ${-tip[1]} L${nk[0]} ${nk[1]} L${tip[0]} ${tip[1]}`));
      if (!st.shot) { g.strokeStyle = GLINE; g.lineWidth = 6; g.stroke(P(`M${nk[0]} ${nk[1]} L58 0`)); g.strokeStyle = '#ecd6a8'; g.lineWidth = 3.6; g.stroke(P(`M${nk[0]} ${nk[1]} L58 0`)); paint(g, 'M54-10 L86 0 L54 10Z', '#cfd6dc', 1.8); g.strokeStyle = VERM; g.lineWidth = 5; g.stroke(P(`M${nk[0]} ${nk[1]} l-12-9 M${nk[0]} ${nk[1]} l-12 9 M${nk[0] + 13} ${nk[1]} l-12-9 M${nk[0] + 13} ${nk[1]} l-12 9`)); }
      g.restore();
    },
    show(st) {
      const T0 = st.tension, fly = st.q.envoy?.ok; fade('kite', fly && !st.landed); fade('line', fly && !st.landed); fade('stuck', 0); if (st.shot) later(430, () => fade('stuck', 1));
      const n = st.said.length, xy = st.landed ? [770, 470] : st.shot ? [452, 600] : [650 - T0 * 62, 164 + T0 * 26];
      glide('kx', xy[0], 1100, (x) => { this.at(x, vals.ky ?? xy[1]); }); glide('ky', xy[1], 1100, (y) => { this.at(vals.kx, y); });
      let p = 'M0 104', bows = ''; for (let i = 0; i < Math.max(2, n + 1); i++) { const y = 104 + (i + 1) * 46, s = i % 2 ? -1 : 1; p += `q${s * 34} 23 0 46`; if (i < n) bows += `<path d="M0 ${y}l-23 -14v28zM0 ${y}l23 -14v28z" fill="${[GOLD, '#d8745c', CREAM, '#8fb4d8'][i % 4]}" stroke="${GLINE}" stroke-width="1.6"/>`; } set('tail', { d: p }); $('bows').innerHTML = bows;
      glide('bow', st.landed ? 1.4 : T0 <= 1 ? 1.02 : 0, 700); for (const r of ['rope', 'rope2']) { fade(r, st.landed); if (st.landed) $(r)?.classList.add('go'); }
    },
    shoot() { if (still) return; const c = document.createElementNS('http://www.w3.org/2000/svg', 'g'); c.innerHTML = ARROW + `<path d="M-126 -9L-150 0L-126 9Z" fill="#cfd6dc" stroke="${GLINE}" stroke-width="1.4"/>`; fg.append(c); c.animate([{ transform: 'translate(640px,424px) rotate(-24deg)' }, { transform: 'translate(545px,478px) rotate(-32deg)', offset: .5 }, { transform: 'translate(440px,572px) rotate(-38deg)' }], { duration: 420, easing: 'linear', fill: 'forwards' }); timers.push(setTimeout(() => c.remove(), 460)); }
  };

  /* 4. the deck and the bowl of water */
  SCENES.level = {
    draw(d, t) {
      const throne = (x, f) => thing('throne' + f, 260, 300, (g) => Sets.throne(g, 130, 294, .56, f > 0 ? TEAL : '#a3213a'), x, 546), stool = (x) => thing('stool', 150, 84, (g) => { g.translate(75, 78); g.scale(1.06, .72); Sets.things.stool(g); }, x, 546), cushion = (x) => thing('cushion', 270, 64, (g) => { const p = P('M22 50 Q6 34 22 18 L248 18 Q264 34 248 50 Q135 61 22 50Z'); C.scroll(g, p, [8, 16, 254, 42], '#1f6a68', { z: 28, seed: 4, ...SP }); gold(g, p, 2.2); for (const k of [14, 256]) { dot(g, k, 34, 7.4, GLINE); dot(g, k, 34, 6, GOLD); } }, x, 552);
      const camp = (id, x, k) => thing('camp' + k, 420, 330, (g) => C.tent(g, 210, 324, 238, 284, TENT[k]), x, 546, 'place' + id, 'class="fade"');
      const gate = (id, x) => thing('gate', 124, 236, (g) => { g.translate(62, 230); C.scroll(g, rect(-50, -200, 100, 200), [-50, -200, 100, 200], LAPIS, { z: 30, ...SP }); C.box(g, -50, -200, 100, 200, 'rgba(0,0,0,0)', GLINE, 1.8); C.frame(g, -46, -196, 92, 196, 2.2); C.merlons(g, -54, 54, -200, 27, '#d9a44a', { in: '#2a7f8a', h: 24 }); const a = C.arch(0, 0, 70, 172); g.fillStyle = '#3b2230'; g.fill(P(a)); clipped(g, a, () => rimmed(g, a, TEAL, .9)); }, x, 546) + thing('leafs', 74, 176, (g) => { g.translate(37, 172); const a = C.arch(0, 0, 64, 166); clipped(g, a, () => { g.fillStyle = C.tiles('net', '#8a4a2c', GOLD, { s: 20 }); g.fillRect(-36, -172, 72, 172); C.band(g, -36, -58, 72, 12, 'braid', { a: '#5f2f22' }); C.band(g, -36, -120, 72, 12, 'braid', { a: '#5f2f22' }); quill(g, [0, -170, 0, -80, 0, 0], 2, 2.6, 2, '#3a1c12'); for (const k of [-6, 6]) dot(g, k, -86, 3.4, GOLD); }); ink(g, a, GLINE, 2); }, x, 544, 'shut' + id, 'class="fade"');
      const flag = (id, x, c, u) => thing('flag' + id, 214, 392, (g) => { ink(g, 'M16 386V26', GLINE, 8.4); ink(g, 'M16 386V26', WOOD, 6); quill(g, [14.4, 380, 14, 200, 14.4, 30], .6, 1.4, .6, '#d29a62'); const p = P('M18 34q58-22 108 4q40 20 68 4v84q-32 12-68-4q-50-24-108-4z'); C.scroll(g, p, [18, 20, 178, 112], c, { z: 38, seed: id + 3, stem: u, leaf: [u], fl: [u, CREAM], lw: 1.1 }); gold(g, p, 3); C.star(g, 104, 80, 27, 12, .8); g.fillStyle = GOLD; g.fill(); g.strokeStyle = GLINE; g.lineWidth = 1.6; g.stroke(); C.petals(g, 104, 80, 17, 10, CREAM, VERM); gild(g, 'M8 28 C6 16 12 12 16 2 C20 12 26 16 24 28Z', 1.6); }, x + 91, 546, 'name' + id, 'class="fade"');
      return `<g id="s-deck">${camp(0, 250, 0)}${camp(1, 500, 1)}${camp(2, 750, 2)}${flag(0, 380, TEAL, GOLD)}${flag(1, 440, CREAM, LAPIS)}${flag(2, 480, '#a3213a', GOLD)}${gate(0, 110)}${gate(1, 890)}`
        + `<g id="s-seat0" class="fade">${throne(282, -1)}${stool(718)}</g><g id="s-seat1" class="fade">${cushion(282)}${cushion(718)}</g><g id="s-seat2" class="fade">${stool(282)}${throne(718, 1)}</g>`
        + `<g id="s-staff">${thing('mast', 60, 190, (g) => { ink(g, 'M30 188V44', GLINE, 9); ink(g, 'M30 188V44', WOOD, 6.6); for (const y of [60, 110, 160]) C.box(g, 24, y, 12, 5, GOLD, GLINE, 1); C.star(g, 30, 26, 24, 12, .74); g.fillStyle = gilt(); g.fill(); g.strokeStyle = GLINE; g.lineWidth = 1.6; g.stroke(); C.petals(g, 30, 26, 14, 10, CREAM, VERM); }, 0, 4)}</g>`
        + thing('deck', 888, 46, (g) => { C.box(g, 6, 8, 876, 32, '#a5673f', GLINE, 2); for (let i = 1; i < 18; i++) quill(g, [6 + i * 48.7, 9, 7 + i * 48.7, 13, 6 + i * 48.7, 17], 1, 1.3, 1, '#5f3524'); C.band(g, 6, 17, 876, 21, 'rosette', {}); ink(g, rect(6, 8, 876, 32), GLINE, 2); }, 500, 578) + `<path id="s-strain" class="fade" d="M330 540l14 14l-10 8l12 10M664 540l-12 12l14 8l-8 12M500 540l-8 14l14 6l-6 12" fill="none" stroke="#2a1018" stroke-width="5"/>`
        + `<g id="s-bowl"><path d="M430 462H570Q562 538 500 542Q438 538 430 462Z" fill="#e8f0ee"/><clipPath id="bowl"><path d="M432 463H568Q560 536 500 540Q440 536 432 463Z"/></clipPath><g clip-path="url(#bowl)"><path id="s-water" d="M360 484H640V610H360Z" fill="#3f7fae"/></g>${thing('bowl', 160, 96, (g) => { g.translate(-420, -454); const b = P('M430 462H570Q562 538 500 542Q438 538 430 462Z'); clipped(g, b, () => { quill(g, [446, 474, 454, 512, 482, 534], .6, 5, .6, 'rgba(255,255,255,.55)'); C.band(g, 424, 521, 152, 11, 'bead', { a: LAPIS, rule: 0 }); for (let i = 0; i < 5; i++) C.petals(g, 460 + i * 20, 509 + Math.abs(i - 2) * -3, 5.4, 6, CREAM, VERM); }); gold(g, b, 2.6); gild(g, 'M426 456H574V466H426Z', 1.6); gild(g, 'M476 540H524L530 548H470Z', 1.4); }, 500, 550)}</g></g>${label('isle', 326, 794, 30, t(WHO.island), { w: 7, on: 1 })}`;
    },
    cast(st) {
      const v = st.v, sum = v.reduce((a, b) => a + b, 0), bad = v.some(Boolean), Y = { '-1': [496, 502], 0: [540, 540], 1: [502, 496] }[v[3]], ins = st.step && st.q.insult, ok = ins && ins.ok, spill = ins && !ins.ok;
      const m = (s) => st.step ? (ok ? 'calm' : s ? (spill ? 'angry' : 'sad') : spill ? 'shout' : 'angry') : !bad ? 'calm' : !sum ? 'angry' : (s ? -sum : sum) > 0 ? 'angry' : 'calm', far = (s) => st.step ? (s ? {} : { near: [96, 6, 1, ok ? 'open' : 'point'] }) : !bad ? { near: [84, 30, 1, 'open'] } : { near: [50, 60, 1] };
      return { you: ['builder', 66, 812, .52, { mood: 'calm', near: [76, 20, 1, 'open'] }], ca: ['orchard', 282, Y[0], .62, { pose: 'sit', mood: m(0), ...far(0) }], cb: ['kiln', 718, Y[1], .62, { pose: 'sit', flip: 1, mood: m(1), ...far(1), ...(ok ? { near: [90, 24, 1, 'open'] } : {}) }] };
    },
    spin: () => [vals.tilt || 0, 500, 580], tags: () => ({ you: [WHO.you, 0, 34], ca: [WHO.orchard, 0, 104], cb: [WHO.kiln, 0, 104] }),
    show(st) {
      const v = st.v, sum = v.reduce((a, b) => a + b, 0), bad = v.filter(Boolean).length, spill = st.q.insult && !st.q.insult.ok && st.q.insult.last === 0;
      [-1, 0, 1].forEach((k, i) => { fade('place' + i, v[0] === k); fade('name' + i, v[1] === k); fade('seat' + i, v[3] === k); }); fade('shut0', v[2] === 1); fade('shut1', v[2] === -1);
      glide('staff', v[4] === -1 ? 370 : v[4] === 0 ? 600 : 636, 500, (x) => set('staff', { transform: `translate(${x} 540)` }));
      glide('tilt', -sum * 2.3 + (spill ? 9 : 0), 900, (a) => { set('deck', { transform: `rotate(${a} 500 580)` }); set('water', { transform: `rotate(${-a} 500 490)` }); }); fade('strain', bad && !sum);
    }
  };

  /* 5. the keystone */
  const KEY = 'M392 300H608L574 512H426Z';
  SCENES.key = {
    draw(d, t) {
      const rows = [342, 402, 462], side = [TEAL, '#a3213a'], tooth = (s, i) => { const y = rows[i], x = s ? 608 - (y - 300) * 34 / 212 : 392 + (y - 300) * 34 / 212, k = s ? -1 : 1; return [`M${x - k * 2} ${y - 20}l${k * 40} 6v28l${-k * 40} 6z`, x, y]; };
      return `<g id="s-prop">${cord('M426 522C310 568 208 650 194 880M574 522C690 568 792 650 806 880', 12, '#b0744c')}${cord('M420 526H580M252 606H748M330 566V606M670 566V606M420 526L372 606M580 526L628 606M276 606V880M724 606V880', 9.6, '#c98f62')}</g>`
        + `<g id="s-stone"><g id="s-cord">${cord('M500 -900V232M500 232L420 302M500 232L580 302', 5.4, '#dcbc82')}</g>${thing('keystone', 236, 232, (g) => { g.translate(-382, -290); const k = P(KEY); C.scroll(g, k, [390, 298, 220, 216], '#f6efdc', { z: 44, seed: 6, stem: '#6f8fc0', leaf: ['#5b7fb8', '#8fa9cf'], fl: ['#c98a8a', '#4a6eae'], lw: 1 }); gold(g, k, 4.4); const m = P(C.lobed(500, 398, 48, 66, 12, .08, .1)); C.scroll(g, m, [450, 330, 100, 136], LAPIS, { z: 36, ...SP }); gold(g, m, 2.6); C.star(g, 500, 398, 26, 12, .8); g.fillStyle = GOLD; g.fill(); g.strokeStyle = GLINE; g.lineWidth = 1.4; g.stroke(); C.petals(g, 500, 398, 19, 12, CREAM, VERM); }, 500, 522)}`
        + [0, 1].map((s) => rows.map((_, i) => { const [p, x, y] = tooth(s, i), tx = s ? 624 : 376; return `<path d="${p}" fill="#3b2230" stroke="${GLINE}" stroke-width="1.6"/><path id="s-t${s}${i}" class="fade" d="${p}" fill="${side[s]}" stroke="${GOLD}" stroke-width="2.4"/><g id="s-l${s}${i}" class="need">${label('n' + s + i, tx, y + 13, 39, t(d.needs[s][i]), { a: s ? 'start' : 'end', f: INK, s: '#f8ecc8', w: 9, on: 1 })}</g>`; }).join('')).join('') + `<path id="s-split" class="fade" d="M470 300l22 62l-26 40l34 54l-16 56" fill="none" stroke="#2a1018" stroke-width="6"/></g><g id="s-lid" class="fade" style="opacity:0"><path d="M394 282.4H606V301.6H394Z" fill="#e6cfa6"/><path d="M394 282H606M394 302H606" fill="none" stroke="${GLINE}" stroke-width="1.6"/></g>`;
    },
    read(st, d) { const has = [[0, 0, 0], [0, 0, 0]], on = st.terms.map((i) => d.terms[i]), bad = on.some((x) => x.bad); on.forEach((x) => (x.fit || []).forEach(([s, i]) => { has[s][i] = 1; })); return { has, bad, all: !bad && has.flat().every(Boolean) }; },
    cast(st, d) {
      const { has, bad, all } = this.read(st, d), met = has.map((r) => r.reduce((a, b) => a + b, 0)), chief = (s) => bad ? { mood: 'shout', near: [98, -34, 1, 'point'] } : all ? { mood: 'calm', near: [96, 4, 1, 'open'] } : met[s] > 1 ? { mood: 'calm', near: [70, 34, 1, 'open'] } : { mood: 'angry', near: [44, 40, 1], far: [30, 46, -1] };
      const pull = all ? { near: [44, 58, 1, 'open'], far: [16, 88, -1], mood: 'calm' } : { near: [70, -86, 1, 'fist'], far: [54, -60, -1, 'fist'], mood: bad ? 'sad' : 'calm' };
      return { ca: ['orchard', 42, 287, .58, chief(0)], cb: ['kiln', 958, 287, .58, { flip: 1, ...chief(1) }], o: ['orchman', 402, 812, .5, { shadow: 0, ...pull }], b: ['builder', 500, 808, .5, { shadow: 0, mood: 'calm', near: all ? [40, 60, 1, 'open'] : [84, -78, 1, 'open'], far: all ? [40, 66, -1] : [40, -96, -1, 'open'] }], k: ['kilnman', 598, 812, .5, { shadow: 0, flip: 1, ...pull }] };
    },
    pre(t) { for (const [id, y] of [['o', 812], ['b', 808], ['k', 812]]) if (who[id]) who[id].goal.y = who[id].s.y = y + sway(t); },
    tags: () => ({ ca: [WHO.orchard, 0, 34], cb: [WHO.kiln, 0, 34], b: [WHO.you, 0, 42] }),
    under(g, t) { Sets.shimmer(g, 190, 810, 786, 856, t, 12); boat(g, 500, 830, .62, t, 0); const y = vals.stone || 0, a = 1 - (vals.prop || 0); if (a > .02) for (const [id, x] of [['o', 430], ['k', 570]]) { const A = who[id]; if (!A || !A.s.near) continue; const s = A.s, hx = s.x + (s.flip ? -1 : 1) * (-33 + s.near[0]) * s.s, hy = s.y + (-286 + s.near[1]) * s.s, d = P(`M${hx} ${hy + 40} L${hx} ${hy} Q${(hx + x) / 2} ${(hy + 508 + y) / 2 + 26} ${x} ${508 + y}`); g.save(); g.globalAlpha = a; g.lineCap = 'round'; g.strokeStyle = GLINE; g.lineWidth = 4.4; g.stroke(d); g.strokeStyle = '#dcbc82'; g.lineWidth = 2.4; g.stroke(d); g.restore(); } },
    over(g, t) { boat(g, 500, 830, .62, t, 1); },
    show(st, d) {
      const { has, bad, all } = this.read(st, d);
      [0, 1].forEach((s) => [0, 1, 2].forEach((i) => { fade(`t${s}${i}`, has[s][i] && !bad); $(`l${s}${i}`)?.classList.toggle('met', !!has[s][i] && !bad); fade(`l${s}${i}`, !all && st.step > 0); })); fade('split', bad); if (!all) fade('lid', 0); else if ($('lid')?.style.opacity !== '1') later(900, () => fade('lid', 1));
      glide('stone', all ? 0 : st.step < 1 ? -330 : -200, all ? 1100 : 700, (y) => set('stone', { transform: `translate(0 ${y})` })); fade('cord', !all); glide('prop', all ? 1 : 0, 1700, (v) => { set('prop', { transform: `translate(0 ${v * 70})` }); const e = $('prop'); if (e) e.style.opacity = 1 - v; });
    },
    slip() { shake('stone'); }
  };

  /* 6. the truce by night */
  const POST = [[84, 622], [232, 664], [398, 700], [602, 700], [768, 664], [916, 622]];
  function drum(g, x, y, s, t) {
    const c = pic('drum', 180, 200, (q) => {
      q.translate(90, 190); for (const l of ['M-44 0 L30-70', 'M44 0 L-30-70']) { ink(q, l, GLINE, 7.6); ink(q, l, WOOD, 5.2); }
      const b = 'M-66-166 L66-166 C74-122 60-72 34-62 L-34-62 C-60-72 -74-122 -66-166Z', z = 'M-65-150 L-42-72 L-20-150 L0-64 L20-150 L42-72 L65-150'; C.scroll(q, P(b), [-76, -170, 152, 112], WINE, { z: 34, seed: 3, ...SP }); ink(q, z, GLINE, 4); ink(q, z, '#ead9bd', 2.2); ink(q, b, GLINE, 2.2);
      const e = new Path2D(); e.ellipse(0, -166, 68, 17, 0, 0, 7); q.fillStyle = '#f3e2c4'; q.fill(e); gold(q, e, 3);
    }); g.save(); g.translate(x, y); g.scale(s, s * (1 + Math.sin(t * 9 + x) * .025)); g.drawImage(c, -90, -190, 180, 200); g.restore();
  }
  const named = (k) => [NAMES[k][0][0], NAMES[k][1][0]];
  SCENES.oath = {
    place: 'meadow-open', leaf: [-400, -299, 1920, 1200], tall: 920, draw: () => '', show() { ahead('key'); },
    cast(st) {
      const ok = st.q.oath?.ok; return { khosrow: ['khosrow', 104, 780, 1.2, { mood: 'calm', near: ok ? [70, -10, 1, 'open'] : [40, -20, 1, 'open'] }], farangis: ['farangis', 332, 792, 1.2, { near: [94, 34, 1, 'open'], far: [94, 30, -1, 'open'], mood: ok ? 'calm' : 'sad' }], piran: ['piran', 640, 792, 1.2, { flip: true, pose: 'kneel', near: [56, 88, 1, 'fist'], far: [-8, 88, -1, 'fist'], holdN: 'rope', crossF: 1, mood: 'sad' }], giv: ['giv', 896, 784, 1.2, { flip: true, holdN: 'dagger', near: [70, 40, 1], mood: ok ? 'calm' : 'sad' }] };
    },
    tags: () => Object.fromEntries(['khosrow', 'farangis', 'piran', 'giv'].map((k) => [k, [named(k), 0, 40]]))
  };
  SCENES.pact = {
    draw() {
      const STONES = [-1, 1].flatMap((m) => Array.from({ length: 9 }, (_, i) => [500 + m * (186 + i * 42), 786 + Math.sin(i) * 6 - i * 8])), stones = STONES.map(([x, y], i) => thing('white' + i % 4, 40, 30, (g) => Land.stone(g, Pen.rng(7 + i % 4), 20, 17, 30, 19, 'stone', 2), x, y)).join('');
      const pier = thing('pier', 230, 118, (g) => { for (const [x, h] of [[24, 78], [84, 84], [146, 80]]) { ink(g, `M${x} 26V${26 + h}`, GLINE, 12); ink(g, `M${x} 26V${26 + h}`, '#7a4a30', 9); C.box(g, x - 7, 30, 14, 5, '#b98f46', GLINE, 1); } C.box(g, 6, 18, 218, 20, '#a5673f', GLINE, 2); for (let i = 1; i < 10; i++) quill(g, [6 + i * 22, 19, 7 + i * 22, 28, 6 + i * 22, 37], 1, 1.4, 1, '#5f3524'); quill(g, [10, 22, 110, 23, 220, 22], .4, 1.6, .4, '#dca877'); }, 640, 868);
      const lamp = (lit) => (g) => { g.translate(40, 172); if (!lit) { ink(g, 'M0 0V-94', GLINE, 9); ink(g, 'M0 0V-94', '#5f4a52', 6.4); for (const y of [-14, -60]) C.box(g, -6, y, 12, 5, '#b98f46', GLINE, 1); } const b = 'M-20-96H20L15-140H-15Z'; g.fillStyle = lit ? '#ffe39a' : '#2f3358'; g.fill(P(b)); clipped(g, b, () => { if (lit) Sets.fire(g, 0, -99, .26, 1); g.strokeStyle = lit ? '#b9702e' : '#8a7a5a'; g.lineWidth = 1.2; for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(i * 9 - 22, -94); g.lineTo(i * 9 + 22, -142); g.moveTo(i * 9 + 22, -94); g.lineTo(i * 9 - 22, -142); g.stroke(); } }); gold(g, b, 2.6); gild(g, 'M-26-140 Q-22-150 -10-154 Q-4-158 0-170 Q4-158 10-154 Q22-150 26-140Z', 1.6); gild(g, 'M-25-98H25V-91H-25Z', 1.4); };
      return `<defs>${LAMP}</defs>` + POST.map(([x, y], i) => `<circle id="s-lit${i}" class="fade" cx="${x}" cy="${y - 116}" r="92" fill="url(#lamp)" style="opacity:0"/>${thing('lantern', 80, 176, lamp(0), x, y + 4)}${thing('lanternlit', 80, 176, lamp(1), x, y + 4, 'fl' + i, 'class="fade" style="opacity:0"')}`).join('')
        + `<g id="s-stones" class="fade" style="opacity:0">${stones}</g>` + `<g id="s-shaft" style="opacity:0">${cord('M0 0H-92', 4, '#ecd6a8')}<path d="M0 -8L24 0L0 8Z" fill="#cfd6dc" stroke="${GLINE}" stroke-width="1.4"/><path d="M-92 0l-14 -8M-92 0l-14 8M-80 0l-14 -8M-80 0l-14 8" stroke="${VERM}" stroke-width="4.4" fill="none"/></g>${pier}<rect id="s-red" class="fade" x="-1200" y="-900" width="3400" height="2700" fill="#8a1414" style="mix-blend-mode:screen;opacity:0"/>`;
    },
    cast(st) {
      const n = st.night, fail = n === 'fail', held = n === 'held', far = st.fix[1], L = far ? { near: [40, 62, 1, 'open'] } : { holdF: 'lance', far: [44, 70, -1] }, all = st.fix.every(Boolean); // far: the line that keeps weapons five hundred steps away
      const chief = fail ? { mood: 'shout', near: [104, -30, 1, 'point'] } : held ? { mood: 'calm', near: [84, 26, 1, 'open'] } : all ? { mood: 'calm', near: [66, 40, 1, 'open'] } : { mood: 'calm', near: [40, 30, 1, 'open'], far: [30, 50, -1] };
      const c = { g1: ['guard', 158, 686, .7, { ...L, mood: fail ? 'angry' : 'calm' }], ca: ['orchard', 316, 730, .72, chief], g2: ['guard2', 842, 686, .7, { ...L, flip: 1, mood: fail ? 'angry' : 'calm' }], cb: ['kiln', 684, 730, .72, { flip: 1, ...chief }] };
      if (!n) c.you = ['builder', 140, 820, .54, { mood: 'calm', holdN: 'paper', near: [74, 4, 1], far: [58, 18, -1] }]; if (n) c.hurt = ['man2', 748, 812, .62, { pose: 'kneel', flip: 1, mood: 'sad', near: [-8, 44, 1], far: [34, 64, -1] }];
      if (fail) { c.d1 = ['sergeant', 50, 806, .72, { mood: 'shout', near: [80, 40, 1, 'fist'], far: [66, 50, -1, 'fist'] }]; c.d2 = ['youth2', 950, 806, .72, { flip: 1, mood: 'shout', near: [80, 40, 1, 'fist'], far: [66, 50, -1, 'fist'] }]; }
      if (held) [['orchman', -92], ['orchwoman', -31], ['kilnman', 32], ['kilnwoman', 94]].forEach(([k, x], i) => { c['w' + i] = [k, 500 + x, 822, .54, { shadow: 0, mood: 'calm', at: x, ...(i ? { near: [40, 50, 1, 'open'] } : { holdN: 'lantern', near: [-62, -66, 1, 'fist'], far: [34, 60, -1] }), ...(i === 3 ? { holdF: 'lantern', far: [66, -70, 1, 'fist'] } : {}) }]; });
      return c;
    },
    pre(t) { const x = vals.boat === undefined ? 520 : vals.boat; for (let i = 0; i < 4; i++) { const A = who['w' + i]; if (A) { A.goal.x = A.s.x = x + A.goal.at; A.goal.y = A.s.y = 822 + sway(t); } } for (const id of ['d1', 'd2']) { const A = who[id]; if (A) { A.goal.near = [80, 34 + Math.sin(t * 9) * 26, 1, 'fist']; A.goal.far = [66, 40 - Math.sin(t * 9) * 26, -1, 'fist']; } } },
    tags: (st) => ({ ca: [WHO.orchard, 0, -314], cb: [WHO.kiln, 0, -314], ...(st.night ? { hurt: [WHO.wounded, 0, 32] } : { you: [WHO.you, 0, 34] }), ...(st.night === 'held' ? { w1: [WHO.observers, 30, 34] } : {}) }),
    under(g, t) { Sets.shimmer(g, 410, 590, 740, 850, t, 9); if (now.st.night === 'held') boat(g, vals.boat || 520, 836, .52, t, 0); },
    over(g, t) {
      const n = now.st.night; if (n === 'held') boat(g, vals.boat || 520, 836, .52, t, 1); if (n === 'fail') { drum(g, 122, 820, .95, t); drum(g, 878, 820, .95, t + 1); }
      g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = n === 'fail' ? 'rgba(90,16,60,.3)' : 'rgba(40,48,120,.27)'; g.fillRect(-1200, -900, 3400, 2700); now.st.fix.forEach((v, i) => { if (v) Sets.glow(g, POST[i][0], POST[i][1] - 96, 170, 'rgba(255,186,84,.2)'); }); if (n === 'held') Sets.glow(g, vals.boat || 520, 716, 150, 'rgba(255,186,84,.2)'); g.restore(); if (n === 'held') for (const [id, x, y] of [['w0', -95, -318], ['w3', 97, -322]]) { const A = who[id], z = A && .54 * (A.L.size || 1); if (A) { Sets.glow(g, A.s.x + x * z, A.s.y + y * z, 54, 'rgba(255,206,110,.62)'); Sets.glow(g, A.s.x + x * z, A.s.y + y * z, 15, 'rgba(255,248,214,.8)'); } }
    },
    show(st) {
      st.fix.forEach((v, i) => { fade('lit' + i, v); fade('fl' + i, v); }); fade('stones', st.fix[1]); const n = st.night, a = $('shaft'); fade('red', n === 'fail'); if (n === 'fail') $('red').style.opacity = .5; if (n !== 'held') vals.boat = 380; glide('boat', n === 'held' ? 452 : 380, 4200);
      if (n) { a.style.opacity = 1; a.setAttribute('transform', 'translate(610 762) rotate(56)'); if (st.fresh && !still) a.animate([{ transform: 'translate(250px,180px) rotate(48deg)' }, { transform: 'translate(610px,762px) rotate(56deg)' }], { duration: 520, easing: 'ease-in' }); } else a.style.opacity = 0;
    }
  };

  /* 7. the gate with seven locks, and the door on the first morning */
  const CLAIM = ['rider', 'rider', 'gen', 'gen', 'gen', 'gen', 'serg'];
  SCENES.gate = {
    under(g, t) { for (const x of [104, 896]) { C.fire(g, x, 444, .74, t + x); } },
    draw() {
      return Array.from({ length: 7 }, (_, i) => { const y = 176 + i * 97; return `<g id="s-lock${i}" class="lock" transform="translate(500 ${y})"><circle r="52" class="halo"/><path class="bar" d="M-21 -12V-32A21 21 0 0 1 21 -32V-12" fill="none" stroke="${GLINE}" stroke-width="13"/><path class="bar" d="M-21 -12V-32A21 21 0 0 1 21 -32V-12" fill="none" stroke="#d5dbe0" stroke-width="9"/><path d="M-38 -16H38V16C38 30 24 32 14 38C8 42 4 44 0 48C-4 44 -8 42 -14 38C-24 32 -38 30 -38 16Z" class="case"/><path d="M-31 -10H31V13C31 23 20 26 11 31C6 34 3 36 0 39C-3 36 -6 34 -11 31C-20 26 -31 23 -31 13Z" fill="none" stroke="#fff3cf" stroke-opacity=".7" stroke-width="1.6"/><circle cy="4" r="6.6" fill="${INK}"/><path d="M0 6V22" stroke="${INK}" stroke-width="5.4"/></g>`; }).join('') + thing('cart', 190, 128, (g) => { // the cart the rider brings: burned planks, one wheel off, its load of apricots spilled
        const Q = '#3a2a2c', E = '#e2702c', plank = (d, c) => paint(g, d, c, 1.7);
        for (const [x, y, k] of [[52, 34, 1], [104, 22, 1.25], [140, 40, .8]]) quill(g, [x, y + 34 * k, x + 13 * k, y + 20 * k, x - 7 * k, y + 4 * k, x + 8 * k, y - 14 * k], .6, 3.6, .5, thin('#7d6f84', .75));
        plank('M12 88 L150 62 L153 73 L14 100Z', Q); plank('M30 86 L24 52 L34 49 L41 83Z', '#4a3432'); plank('M66 79 L62 38 L73 40 L77 76Z', Q); plank('M102 72 L101 44 L111 42 L113 70Z', '#4a3432'); plank('M134 66 L138 34 L147 38 L144 64Z', Q); plank('M22 64 L100 50 L98 58 L24 73Z', '#56403a');
        for (const [x, y] of [[28, 51], [67, 39], [106, 43], [142, 36]]) { dot(g, x, y, 3.4, GLINE); dot(g, x, y, 2.2, E); } for (const x of [36, 58, 88, 120]) quill(g, [x, 92 - x * .19, x + 7, 88 - x * .19, x + 13, 90 - x * .19], .4, 1.8, .4, E);
        for (const [x, y, r] of [[58, 98, 25], [154, 110, 15]]) { for (const [w, c] of [[9.4, GLINE], [6.6, Q]]) { g.beginPath(); g.ellipse(x, y, r, r === 25 ? 25 : 9, r === 25 ? 0 : -.1, 0, 7); g.lineWidth = w; g.strokeStyle = c; g.stroke(); } if (r === 25) for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .3; if (i !== 1) quill(g, [x, y, x + Math.cos(a) * 11, y + Math.sin(a) * 11, x + Math.cos(a) * 22, y + Math.sin(a) * 22], 3, 3.4, 3, Q); } dot(g, x, y, r === 25 ? 6 : 3, GLINE); dot(g, x, y, r === 25 ? 4.4 : 2, '#5f4a48'); }
        for (const [x, y] of [[96, 118], [106, 121], [116, 117], [90, 123], [124, 122]]) { dot(g, x, y, 5, '#8a4218'); dot(g, x, y, 4, '#eb9a2e'); }
      }, 414, 862);
    },
    cast(st) {
      const at = st.step === 0 ? CLAIM[Math.min(st.at, 6)] : '', L = { holdF: 'lance', far: [44, 70, -1] }, hot = at !== 'serg' && st.step === 0, m = (id, arm) => at === id ? { near: arm, mood: id === 'serg' ? 'calm' : 'angry' } : { near: [44, 60, 1, 'open'], mood: hot ? 'sad' : 'calm' };
      return { g1: ['guard', 84, 850, .62, L], g2: ['guard2', 916, 850, .62, { ...L, flip: 1 }], serg: ['sergeant', 196, 852, .62, m('serg', [92, 0, 1, 'open'])], rider: ['rider', 306, 856, .64, m('rider', [104, -40, 1, 'point'])], you: ['builder', 806, 856, .56, { flip: 1, mood: 'calm', near: [50, 40, 1, 'open'] }], gen: ['general', 690, 856, .66, { flip: 1, ...m('gen', [98, -24, 1, 'fist']) }] };
    },
    tags: () => ({ g1: [WHO.sentry, 0, -270], g2: [WHO.sentry, 0, -270], serg: [WHO.guard, -4, -284], rider: [WHO.rider, 6, -252], gen: [WHO.general, 0, -290], you: [WHO.you, 4, -246] }),
    show(st, d) { d.locks.forEach((k, i) => { const e = $('lock' + i), done = st.done.includes(i); if (!e) return; e.classList.toggle('open', done && !!k.open); e.classList.toggle('kept', done && !k.open); e.classList.toggle('now', st.step === 0 && st.at === i); }); }
  };

  SCENES.door = {
    front: 1, // the leaves of the door hang in front of the people
    draw() {
      const shut = (x, k) => `<g id="s-win${k}">${[0, 1].map((m) => thing('shutter', 66, 132, (g) => { g.fillStyle = C.tiles('net', '#8a4a2c', GOLD, { s: 22 }); g.fillRect(0, 0, 66, 132); for (const y of [0, 60, 120]) C.band(g, 0, y, 66, 12, 'braid', { a: '#5f2f22' }); ink(g, rect(1.4, 1.4, 63.2, 129.2), GLINE, 2.8); C.frame(g, 4, 4, 58, 124, 1.8); }, x - 33 + m * 66, 536, '', `class="${m ? 'rt' : 'lf'}"`)).join('')}</g>`;
      const leaf = (x, m) => thing('leaf' + m, 128, 442, (g) => { g.save(); if (m) { g.translate(128, 0); g.scale(-1, 1); } g.fillStyle = '#8f5433'; g.fillRect(0, 0, 128, 442); for (let i = 1; i < 5; i++) quill(g, [i * 26, 0, i * 26 + 1, 220, i * 26, 442], .8, 1.3, .8, thin('#4a2618', .6)); for (const [y, h] of [[134, 110], [270, 140]]) { C.box(g, 18, y, 92, h, C.tiles('star', '#7a3b24', '#b9743f', { s: 26 }), GLINE, 1.8); C.frame(g, 22, y + 4, 84, h - 8, 2); const d = P(C.lobed(64, y + h / 2, 34, h / 2 - 16, 12, .08, .1)); C.scroll(g, d, [26, y, 76, h], '#6a2430', { z: 26, seed: 3, stem: GOLD, leaf: [GOLD], fl: [CREAM, '#e0a05a'], lw: .9 }); gold(g, d, 2); } for (const y of [112, 252, 418]) { C.band(g, 0, y, 128, 14, 'braid', { a: '#5f2f22' }); for (const X of [12, 38, 64, 90, 116]) { dot(g, X, y + 7, 5, GLINE); dot(g, X, y + 7, 4, '#e6c56a'); } } g.strokeStyle = GLINE; g.lineWidth = 5; g.beginPath(); g.arc(112, 272, 9, 0, 7); g.stroke(); g.strokeStyle = '#e6c56a'; g.lineWidth = 3; g.stroke(); dot(g, 112, 262, 5, GLINE); dot(g, 112, 262, 3.8, '#e6c56a'); ink(g, rect(1, 1, 126, 440), GLINE, 3); g.restore(); }, x + 64, 738);
      return `<defs><clipPath id="dr"><path d="M372 742V430C372 368 430 336 500 300C570 336 628 368 628 430V742Z"/></clipPath></defs>${shut(170, 0)}${shut(830, 1)}<g clip-path="url(#dr)"><g id="s-left">${leaf(372, 0)}</g><g id="s-right">${leaf(500, 1)}</g></g><path id="s-dusk" d="M372 742V430C372 368 430 336 500 300C570 336 628 368 628 430V742ZM104 404H236V536H104ZM764 404H896V536H764Z" fill="#1c2560"/>`;
    },
    good: (st, d) => st.acts.filter((i) => d.acts[i].ok), tags: () => ({ a4: [WHO.you, 0, 34], ...((vals.door || 0) > .85 ? { bo: [WHO.family, -2, -264] } : {}) }), // the family gets its name when the door is open
    cast(st, d) {
      const n = this.good(st, d), all = n.length >= 5, has = (i) => n.includes(i), c = { kw: ['kilnwoman', 556, 734, .66, { flip: 1, mood: all ? 'calm' : 'sad', near: all ? [70, 30, 1, 'open'] : [36, 40, 1], shadow: 0 }], gr: ['granny', 446, 734, .66, { mood: all ? 'calm' : 'sad', shadow: 0 }], bo: ['boy', 502, 735, .7, { mood: all ? 'calm' : 'sad', shadow: 0 }] };
      if (has(1)) c.a1 = ['guardbare', 102, 818, .66, { near: [60, 50, 1, 'open'], mood: 'calm' }]; if (has(2)) c.a2 = ['elder', 238, 808, .64, { holdN: 'paper', near: [74, 4, 1], far: [58, 18, -1], mood: 'calm' }];
      if (has(4)) c.a4 = ['builder', 762, 808, .64, { flip: 1, holdN: 'stone', near: [66, 34, 1], far: [70, 40, -1], mood: 'calm' }]; if (has(5)) c.a5 = ['mother', 902, 818, .66, { flip: 1, holdN: 'paper', near: [70, 14, 1], mood: 'sad' }];
      if (all) c.girl = ['girl', 500, 826, .74, { mood: 'calm', near: [100, -30, 1, 'open'], up: 1 }]; return c;
    },
    veil: () => Math.pow(1 - (vals.win || 0), 1.4), // how much of the night is left
    under(g) { g.save(); g.beginPath(); g.rect(372, 296, 256, 446); g.clip(); Sets.glow(g, 500, 560, 270, 'rgba(255,205,110,.5)'); g.restore(); },
    over(g) { const n = this.good(now.st, now.data), v = this.veil(); if (v > .02) { g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(40,48,120,${.34 * v})`; g.fillRect(-1200, -900, 3400, 2700); g.restore(); } if (n.includes(1)) { g.save(); g.translate(24, 838); g.scale(.66, .66); Sets.things.helmdown(g); g.restore(); } if (n.includes(7)) { book(g, 330, 818, .9, TEAL); book(g, 404, 828, .9, WINE); } },
    show(st, d) {
      const good = Math.min(5, this.good(st, d).length), bad = st.acts.length && !d.acts[st.acts[st.acts.length - 1]].ok; // step by step the shutters open and the day comes; the door only at the end
      glide('door', good > 4 ? 1 : 0, 1500, (o) => { set('left', { transform: `translate(${372 * o * .82} 0) scale(${1 - o * .82} 1)` }); set('right', { transform: `translate(${628 * o * .82} 0) scale(${1 - o * .82} 1)` }); });
      glide('win', Math.max(0, good - (bad && good < 5 ? 1 : 0)) / 5, 1000, (o) => { $('dusk').style.opacity = .5 * (1 - o); if (now && now.name === 'door') ground(); [[170, 0], [830, 1]].forEach(([x, k]) => { const w = $('win' + k); w?.querySelector('.lf').setAttribute('transform', `translate(${(x - 66) * o * .8} 0) scale(${1 - o * .8} 1)`); w?.querySelector('.rt').setAttribute('transform', `translate(${(x + 66) * o * .8} 0) scale(${1 - o * .8} 1)`); }); });
    },
    slip() { shake('left'); shake('right'); }
  };
  function book(g, x, y, s, c) { // open on its stand
    const p = pic('book' + c, 110, 80, (q) => { q.translate(55, 72); for (const l of ['M-32 0 L18-34', 'M32 0 L-18-34']) { ink(q, l, GLINE, 7.6); ink(q, l, WOOD, 5.2); } paint(q, 'M-46-47 L0-30 L46-47 L46-40 L0-22 L-46-40Z', c, 1.6); paint(q, 'M-41-53 Q-18-56 0-35 Q18-56 41-53 L41-46 Q18-47 0-28 Q-18-47 -41-46Z', '#f9f0da', 1.5); for (const m of [-1, 1]) for (const k of [0, 3]) quill(q, [m * 36, -50 + k, m * 20, -51 + k, m * 8, -42 + k], .4, .9, .4, '#8a7058'); quill(q, [0, -35, 0, -31, 0, -28], 1, 1.2, 1, GLINE); }, 3);
    g.save(); g.translate(x, y); g.scale(s, s); g.drawImage(p, -55, -72, 110, 80); g.restore();
  }

  /* ---------- the people of a scene ---------- */
  const pose = (A) => A.cast + '|' + (A.goal.pose || '');
  function turn(A, cast, goal) { const was = pose(A), old = { L: A.L, s: Object.assign({}, A.s) }; A.goal = goal; if (cast !== A.cast) { A.cast = cast; A.L = Cast[cast]; } if (pose(A) !== was) { A.old = old; A.f = 0; A.s.pose = goal.pose; } }
  function gather(st, snap) { // who is there now and what they do: new people walk in and sit down, others stand up and walk out
    const sc = SCENES[now.name]; if (!sc.cast) return; const want = sc.cast(st, now.data); let i = 0;
    for (const id in want) {
      const [cast, x, y, s = 1, o = {}] = want[id], { from, out, ...keep } = o, goal = Object.assign({ x, y, s, ph: ++i * 1.9 }, keep), walk = { x, y, s, ph: goal.ph, holdN: goal.holdN, holdF: goal.holdF, mood: goal.mood }; let A = who[id];
      if (A && !A.gone) { if (A.then) { A.then = goal; A.cast2 = cast; } else turn(A, cast, goal); }
      else if (A) { A.gone = 0; turn(A, cast, walk); A.then = goal; }
      else if (!snap && from !== undefined) { A = who[id] = person(id, [cast, from, y, s, walk], i); A.s.x = from; A.goal.x = x; A.then = goal; }
      else { A = who[id] = person(id, [cast, x, y, s, goal], i); if (!snap) A.s.a = 0; }
      A.walks = sc.out && (out || from !== undefined);
    }
    for (const id in who) { const A = who[id]; if (want[id] || A.gone) continue; if (snap) { delete who[id]; continue; } const G = A.goal; A.gone = 1; A.then = null; turn(A, A.cast, A.walks ? { x: sc.out(A), y: G.y, s: G.s, ph: G.ph, holdN: G.holdN, holdF: G.holdF, mood: 'sad' } : { ...G, a: 0 }); }
  }
  function settle() { for (const id in who) { const A = who[id], there = Math.abs(A.s.x - A.goal.x) < 2; if (A.then && there) { const g = A.then; A.then = null; turn(A, A.cast2 || A.cast, g); } else if (A.gone && (A.walks ? there : A.s.a !== undefined && A.s.a < .03)) delete who[id]; } }
  function names(g) { // who is who: a name under or above the people who matter; at least as large as small print
    const sc = SCENES[now.name], list = sc.tags && now.t ? sc.tags(now.st, now.data) : null; if (!list) return; const z = clamp(15 / R.s, 26, 46), lo = 8 - R.x / R.k, hi = (fc.width - R.x) / R.k - 8; g.save(); g.font = `400 ${z}px Lalezar, "Markazi Text", serif`; g.textAlign = 'center'; g.lineJoin = 'round'; const [deg, cx, cy] = sc.spin ? sc.spin() : [0, 0, 0], a = deg * Math.PI / 180, turn = (x, y) => a ? [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)] : [x, y]; g.direction = document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr';
    const low = (fc.height - R.y) / R.k - (free.lap || 0) / R.s - z * .34, box = []; // no name leaves the picture, and none lies on another
    for (const id in list) { const A = who[id]; if (!A || A.gone || A.then) continue; const [name, dx, dy, most] = list[id], s = now.t(name), rows = most && g.measureText(s).width > most ? halves(s) : [s], w = Math.max(...rows.map((r) => g.measureText(r).width)) / 2, down = dy > 0 ? (z - 26) * .7 : 0, [tx, ty] = id === 'you' ? [A.s.x + dx, A.s.y + dy] : turn(A.s.x + dx, A.s.y + dy); box.push({ rows, w, x: clamp(tx, lo + w, hi - w), y: Math.min(ty + down, low - (rows.length - 1) * z * .95), a: A.s.a === undefined ? 1 : clamp(A.s.a, 0, 1) }); }
    for (let r = 0; r < 9; r++) box.forEach((A, i) => box.slice(0, i).forEach((B) => { const over = A.w + B.w + 26 - Math.abs(A.x - B.x); if (over <= 0 || Math.abs(A.y - B.y) > z * .85) return; const m = A.x < B.x ? -1 : 1; A.x = clamp(A.x + m * over / 2, lo + A.w, hi - A.w); B.x = clamp(B.x - m * over / 2, lo + B.w, hi - B.w); }));
    for (const { rows, x, y, a } of box) { if (a < .05) continue; g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = z * .28; rows.forEach((s, i) => g.strokeText(s, x, y + i * z * .95)); g.fillStyle = '#fff6dc'; rows.forEach((s, i) => g.fillText(s, x, y + i * z * .95)); }
    g.restore();
  }
  function people(d) {
    if (!now || !R) return; const sc = SCENES[now.name], g = fc.getContext('2d'), voice = !!say && (Voice.sounding || T < chat); if (sc.pre) sc.pre(T);
    for (const A of Object.values(who)) act(A, d, T, { say }, voice); settle(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, fc.width, fc.height); g.setTransform(R.k, 0, 0, R.k, R.x, R.y); if (sc.under) sc.under(g, T);
    const sp = sc.spin && sc.spin(); if (sp) { g.save(); g.translate(sp[1], sp[2]); g.rotate(sp[0] * Math.PI / 180); g.translate(-sp[1], -sp[2]); } const all = Object.values(who).sort((a, b) => a.s.y - b.s.y); all.forEach((A) => { if (!sp || A.id !== 'you') human(g, A, T); }); if (sp) { g.restore(); if (who.you) human(g, who.you, T); } if (sc.over) sc.over(g, T); names(g);
  }
  function tick(ts) { raf = requestAnimationFrame(tick); if (ts - last < 28) return; const d = Math.min(.07, last ? (ts - last) / 1000 : .03); last = ts; T += d; people(d); }
  const rest = () => { cancelAnimationFrame(raf); raf = 0; last = 0; if (still) { people(9); people(9); } else raf = requestAnimationFrame(tick); };

  /* ---------- putting a scene on the page ---------- */
  const LEAF = [-400, -320, 1800, 1500], pages = {}; // how far a painted place reaches in the units of the frame
  function ahead(name) { // fetches a painted place before it is needed
    if (pages[name]) return pages[name]; const a = pages[name] = new Image(), ready = () => { a.ok = a.naturalWidth > 0; if (now && name.startsWith(now.name)) ground(); }; a.onerror = () => { delete pages[name]; }; a.onload = () => { (a.decode ? a.decode() : Promise.resolve()).then(ready, ready); }; a.src = `art/${(SCENES[name] || {}).place || 'x-' + name}.webp`; return a;
  }
  function ground() { // the place itself; until its picture is here, the paper of the page
    if (!R) return; const g = bg.getContext('2d'), a = ahead(now.name), lay = () => { g.setTransform(R.k, 0, 0, R.k, R.x, R.y); g.imageSmoothingQuality = 'high'; const sc = SCENES[now.name]; g.drawImage(a, ...(sc.leaf || LEAF)); const v = sc.veil ? sc.veil() : 0, b = v > .01 && ahead(now.name + '-night'); if (b && b.ok) { g.globalAlpha = v; g.drawImage(b, ...LEAF); g.globalAlpha = 1; } };
    if (a.ok) { lay(); bg.classList.remove('bare'); } else { bg.classList.add('bare'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, bg.width, bg.height); }
  }
  function fit() {
    if (!now) return; dpr = Math.min(2, devicePixelRatio || 1); const W0 = Math.max(90, innerWidth - free.l - free.r), H0 = Math.max(90, innerHeight - free.t - free.b), e = W0 < 620 || H0 < 400 ? 9 : 14, S = Math.min((W0 - 2 * e) / 1000, (H0 - 2 * e) / 860), W = Math.min(W0, Math.floor(S * 1790) + 2 * e), H = Math.min(H0, Math.floor(S * (SCENES[now.name].tall || 1490)) + 2 * e), w = W - 2 * e, h = H - 2 * e, s = Math.min(w / 1000, h / 860), L0 = free.l + (W0 - W) / 2, T0 = free.t + (H0 - H) / 2, tx = (w - 1000 * s) / 2, ty = (h - 860 * s) / 2, k = s * dpr;
    Object.assign(host.style, { left: L0 + 'px', top: T0 + 'px', width: W + 'px', height: H + 'px' }); Object.assign(box.style, { left: e + 'px', top: e + 'px', width: w + 'px', height: h + 'px' }); Object.assign(fg.style, { left: tx + 'px', top: ty + 'px', width: 1000 * s + 'px', height: 860 * s + 'px' });
    for (const c of [bg, fc]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); } rim.width = Math.round(W * dpr); rim.height = Math.round(H * dpr); R = { k, x: tx * dpr, y: ty * dpr, s }; Folk.detail(clamp(.9 * dpr, .9, 1.8));
    ground(); const q = rim.getContext('2d'); q.setTransform(dpr, 0, 0, dpr, 0, 0); q.clearRect(0, 0, W, H); Tale.still.edge(q, 0, 0, W, H, e); if (still) people(9);
  }
  return {
    init(el, reduced) { host = el; still = reduced; host.innerHTML = '<div><canvas></canvas><svg viewBox="0 0 1000 860"></svg><canvas></canvas></div><canvas class="rim"></canvas>'; box = host.firstChild; [bg, fg, fc] = box.children; rim = host.lastChild; },
    open(name, data, st, t) { const same = now && now.name === name; now = { name, data, st, t }; if (!same) stop(); box.insertBefore(fc, SCENES[name].front ? fg : null); fg.classList.add('cold'); fg.innerHTML = SCENES[name].draw(data, t); host.hidden = false; if (name === 'gate') { ahead('door'); ahead('door-night'); } if (!same) { gather(st, 1); fit(); } else gather(st, still); SCENES[name].show(st, data); rest(); requestAnimationFrame(() => requestAnimationFrame(() => fg.classList.remove('cold'))); },
    show(st) { if (!now) return; now.st = st; gather(st, still); SCENES[now.name].show(st, now.data); if (still) rest(); },
    speak(id, secs = 0) { if (id && !who[id]) id = null; say = id || null; chat = secs ? T + secs : 0; if (still) people(9); },
    slip(...a) { if (now && SCENES[now.name].slip) SCENES[now.name].slip(...a); },
    shoot() { SCENES.kite.shoot(); }, later, boat, claim: (i) => CLAIM[i], ahead,
    area(f) { free = Object.assign({ l: 0, t: 0, r: 0, b: 0 }, f); fit(); },
    close() { stop(); cancelAnimationFrame(raf); raf = 0; now = null; R = null; host.hidden = true; fg.innerHTML = ''; }, get name() { return now && now.name; }, get people() { return Object.keys(who); }
  };
})();
