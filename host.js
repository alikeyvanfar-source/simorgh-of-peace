'use strict';
/* The storyteller outside the theatre. Every page keeps a seat for him (.seat); he stands in it, moves when he talks, and shows things with his stick. */
const Host = (() => {
  let cv, g, btn, O, me = null, raf = 0, last = 0, T = 0, R = null, pose = 0, beat = -9, drawn = '';
  const REST = [58, 58, 1, 'open'], num = (s, n, d) => { const v = parseFloat(s.getPropertyValue(n)); return isNaN(v) ? d : v; };
  function spot(e) { let x = 0, y = 0; for (let n = e; n; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } for (let n = e.parentElement; n && n !== document.body; n = n.parentElement) { x -= n.scrollLeft; y -= n.scrollTop; } return [x, y, e.offsetWidth, e.offsetHeight]; } // where it is when nothing is moving
  function gone(e) { // in a low window his place can be scrolled out of sight: then he is not there, and neither is his button
    const [, y, , h] = spot(e), m = y + h * .55; if (m > innerHeight - 8 || m < 60) return true;
    for (let n = e.parentElement; n && n !== document.body; n = n.parentElement) if (n.scrollHeight > n.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(n).overflowY)) { const [, t, , k] = spot(n); if (m > t + k || m < t - 8) return true; } return false;
  }
  function place() {
    const seat = O.away() ? null : document.querySelector('#main .seat'); if (!seat || !seat.offsetWidth || gone(seat)) { if (R || !cv.hidden) { cv.hidden = btn.hidden = true; R = null; } return; }
    const [x, y, w, h] = spot(seat), s = getComputedStyle(seat), rtl = document.documentElement.dir === 'rtl', dpr = Math.min(2, devicePixelRatio || 1), reach = num(s, '--reach', 0), up = num(s, '--up', 0), sink = num(s, '--sink', 0), k = Math.min(num(s, '--k', .5), (h + up + sink) / 440), key = [x, y, w, h, k, rtl, dpr, reach].join(); if (R && R.key === key) return;
    const W = w + reach, H = h + up, left = rtl ? x - reach : x, c = num(s, '--mid', w / 2); cv.hidden = false; btn.hidden = O.mute(); Object.assign(cv.style, { left: left + 'px', top: y - up + 'px', width: W + 'px', height: H + 'px' }); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    Object.assign(btn.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }); const first = seat.closest('.first'), says = first ? first.querySelector('.top') : seat.parentElement.querySelector('.says, .desk'), t = says && spot(says); R = { key, k, dpr, W, H, left, top: y - up, x: rtl ? W - c : c, y: H + sink, side: rtl ? -1 : 1, reach, text: t && t[2] ? [rtl ? t[0] + t[2] : t[0], t[1]] : null }; drawn = '';
  }
  function clear(p) { // would the stick lie across the words?
    if (!p || !R.text) return p; const s = R.side, fx = R.left + R.x, fy = R.top + R.y - 286 * R.k, a = Math.max(-.55, Math.min(.7, Math.atan2(p[1] - fy, (p[0] - fx) * s))), hx = fx + s * (Math.cos(a) * 112 - 33) * R.k, hy = fy + Math.sin(a) * 112 * R.k, dx = (R.text[0] - hx) * s, far = (p[0] - hx) * s;
    return far <= dx || dx <= 0 || hy + (p[1] - hy) * dx / far < R.text[1] - 4 ? p : null;
  }
  function draw(d) {
    const talk = O.talk(), p = clear(R.reach && O.to()); if (talk && !O.still && T - beat > 2.7) { beat = T; pose = (pose + 1) % Tale.poses.length; } const mark = [talk && pose, p && p.map(Math.round), R.key].join(); if (O.still && mark === drawn) return; drawn = mark;
    me = me || Tale.Teller(); g.setTransform(R.dpr, 0, 0, R.dpr, 0, 0); g.clearRect(0, 0, R.W, R.H); me.draw(g, { x: R.x, y: R.y, k: R.k, side: R.side, d: O.still ? 9 : d, t: O.still ? 0 : T, talk: talk && !O.still, near: talk ? Tale.poses[pose].near : REST, to: p ? [p[0] - R.left, p[1] - R.top] : null });
  }
  function tick(ts) { raf = requestAnimationFrame(tick); if (ts - last < 32) return; const d = Math.min(.07, last ? (ts - last) / 1000 : .03); last = ts; T += d; place(); if (R) draw(d); }
  return {
    /* o: away() (he is on another stage), mute() (he has no voice here), talk() (false, or how his mouth is, see Voice), to() → [x, y] on the page or null, still */
    init(o) { O = o; cv = document.querySelector('#host'); btn = document.querySelector('#guide'); g = cv.getContext('2d'); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); },
    place() { R = null; place(); }, get at() { return R && [R.left, R.top, R.W, R.H]; }
  };
})();
