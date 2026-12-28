'use strict';
/* The voice. Every text has its recording. While one is still on its way, or cannot be had, there are quiet captions with time to read; the voice of the device is never used.
   play([{lang, parts: [sentences]}], {part(u, k), end()}) tells the sentences one after the other. */
const Voice = (() => {
  const hash = (t) => { let a = 0x811c9dc5, b = 0x1000193; for (let i = 0; i < t.length; i++) { const k = t.charCodeAt(i); a = Math.imul(a ^ k, 0x01000193) >>> 0; b = Math.imul(b ^ k, 0x5bd1e995) >>> 0; b ^= b >>> 13; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
  const key = (U) => hash(U.lang + '|' + U.parts.join('|')), secs = (s, lang) => Math.max(1.8, s.length / (lang === 'fa' ? 13 : 14.5) + .7);
  let on = true, now = null, au = window.SOUND || null, woke = false, playing = '', timer = 0, poll = 0, sounding = false, behind = false; const bad = new Set(), heard = [];

  /* The recordings of one story or one exercise lie together in one sound file. It is read from the front, and a clip can play as soon as its own part is here. */
  let list = null, places = {}; const files = new Map(), lost = new Set(), links = new Map();
  const where = (id) => { if (list !== window.VOICE) { list = window.VOICE; places = {}; for (const f in list) for (const i in list[f].clips) (places[i] = places[i] || []).push(f); } return (places[id] || []).filter((f) => !lost.has(f)); };
  const has = (U) => { const id = key(U), F = bad.has(id) ? [] : where(id), f = F.find((x) => files.has(x)) || F.find((x) => x.startsWith(document.documentElement.lang + '/')) || F[0]; return f ? { id, f, at: list[f].clips[id] } : null; };
  function file(f) {
    if (files.has(f)) return files.get(f); const size = list[f].size, P = { data: new Uint8Array(size), have: 0, wait: [] }; files.set(f, P);
    const take = (b) => { P.data.set(b.subarray(0, size - P.have), P.have); P.have = Math.min(size, P.have + b.length); const w = P.wait; P.wait = []; for (const x of w) if (P.have >= x.to) x.here(); else P.wait.push(x); };
    (async () => {
      const r = await fetch(`voice/${list[f].file || f}.mp3`); if (!r.ok) throw new Error(r.status); if (r.body && r.body.getReader) { const from = r.body.getReader(); for (;;) { const x = await from.read(); if (x.done) break; take(x.value); } } else take(new Uint8Array(await r.arrayBuffer()));
      if (P.have < size) throw new Error('cut short'); const then = f.replace(/-tale$/, ''); if (then !== f && list[then]) file(then); // while the story is told, its exercise arrives
    })().catch(() => { files.delete(f); lost.add(f); setTimeout(() => lost.delete(f), 4000); P.wait.forEach((x) => x.never()); P.wait = []; });
    return P;
  }
  function sound(h) { // the address of one clip, once it is here
    const l = links.get(h.id); if (l) { links.delete(h.id); links.set(h.id, l); return Promise.resolve(l); } const P = file(h.f), [a, b] = h.at;
    return new Promise((yes, never) => {
      const here = () => { const d = P.data.subarray(a, b); if (d[0] !== 0x49 && d[0] !== 0xff) return never(); const url = URL.createObjectURL(new Blob([d], { type: 'audio/mpeg' })); links.set(h.id, url); if (links.size > 12) { const [i, u] = links.entries().next().value; links.delete(i); URL.revokeObjectURL(u); } yes(url); };
      if (P.have >= b) here(); else P.wait.push({ to: b, here, never });
    });
  }
  /* The mouth of whoever speaks. The movements for all recordings of one language lie in one small file, which is fetched after the first sound.
     Every sign says: this shape (0-9, see mouth in folk.js) for so many steps of 20 ms (1-9). A space: here somebody begins or ends to be quoted. */
  const SIGNS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+,-./:;<=>?@[]^_{|}~', lips = {}; let row = null, seen = [0, 0];
  function moves(l) { const f = (window.LIPS || {})[l]; if (!f || lips[l]) return; lips[l] = {}; fetch(`voice/${f}.json`).then((r) => r.ok ? r.json() : Promise.reject(new Error(r.status))).then((j) => { lips[l] = j; }).catch(() => { setTimeout(() => { delete lips[l]; }, 9000); }); }
  function mouth() { // {m: the shape, q: 1 while somebody is quoted, 0 while the teller speaks for himself, undefined if nobody knows}; null while nothing is heard
    if (!sounding || !au) return null; const l = document.documentElement.lang, w = performance.now(); if (au.currentTime !== seen[0]) seen = [au.currentTime, w]; const t = seen[0] + Math.min(.25, (w - seen[1]) / 1000); moves(l);
    if (!row || row.id !== playing) { const s = (lips[l] || {})[playing]; if (!s) return { m: Math.sin(t * 13 + Math.sin(t * 5) * 2) > .1 ? 5 : 1 }; row = { id: playing, t: [], m: [], q: [], i: 0 }; let at = 0, q = 0; for (const c of s) { if (c === ' ') { q = 1 - q; continue; } const n = SIGNS.indexOf(c); row.t.push(at); row.m.push(Math.floor(n / 9)); row.q.push(q); at += (n % 9 + 1) * .02; } }
    while (row.i + 1 < row.t.length && row.t[row.i + 1] <= t) row.i++; while (row.i && row.t[row.i] > t) row.i--; return { m: row.m[row.i], q: row.q[row.i] };
  }
  const kind = (U) => !on ? 'off' : has(U) ? 'clip' : 'quiet';
  function silence() { const n = 800, b = new Uint8Array(44 + n).fill(128), d = new DataView(b.buffer), s = (o, t) => { for (let i = 0; i < t.length; i++) b[o + i] = t.charCodeAt(i); }; s(0, 'RIFF'); d.setUint32(4, 36 + n, true); s(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); s(36, 'data'); d.setUint32(40, n, true); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); }
  const set = (v) => { if (v !== sounding) { sounding = v; heard.forEach((f) => f(v)); } };

  function hush() { clearTimeout(timer); clearInterval(poll); if (au) { au.onended = au.onerror = au.onplaying = au.onloadedmetadata = null; try { au.pause(); } catch (e) { /* nothing to stop */ } } set(false); }
  function play(units, hooks = {}, at = [0, 0]) { hush(); const me = now = { units, hooks, u: at[0], k: at[1], paused: false }; unit(me); return me; }
  function part(me, k) { me.k = k; if (me.hooks.part) me.hooks.part(me.u, k); }
  function next(me, wait = 260) { if (now !== me) return; clearTimeout(timer); clearInterval(poll); set(false); me.u++; me.k = 0; if (me.u >= me.units.length) { now = null; if (me.hooks.end) me.hooks.end(); return; } timer = setTimeout(() => unit(me), wait); }
  function unit(me) { if (now !== me || me.paused) return; const U = me.units[me.u]; if (!U) return next(me); ({ off: quiet, quiet, clip })[kind(U)](me, U); }
  function onward(me, U) { if (me.hooks.manual) return; if (me.k + 1 < U.parts.length) { me.k++; unit(me); } else next(me, 0); } // the captions go on without the voice, and it joins in at the next sentence that has arrived

  function clip(me, U) {
    const h = has(U), at = h.at.slice(2), from = Math.max(0, (at[me.k] || 0) - .12), turn = me.turn = {}, mine = () => now === me && me.turn === turn && !me.paused; hushOnly(); part(me, me.k);
    const fail = () => { if (!mine()) return; bad.add(h.id); hushOnly(); set(false); unit(me); };
    timer = setTimeout(() => { if (mine()) { behind = true; onward(me, U); } }, behind ? secs(U.parts[me.k], U.lang) * 1000 : 9000); // nobody waits longer than this for a slow line
    sound(h).then((src) => {
      if (!mine()) return; clearTimeout(timer); behind = false; au = au || new Audio(); au.onerror = fail; au.onended = () => next(me, U.gap || 260); au.onplaying = () => { playing = h.id; set(true); }; if (au.src !== src) au.src = src; if (Math.abs(au.currentTime - from) > .05 || au.ended) au.currentTime = from;
      const p = au.play(); if (p) p.catch((e) => { if (!mine()) return; if (e && e.name === 'NotAllowedError') { if (me.hooks.blocked) me.hooks.blocked(); if (now === me) quiet(me, U); } else if (!e || e.name !== 'AbortError') fail(); });
      poll = setInterval(() => { if (!mine()) return clearInterval(poll); let k = me.k; while (k + 1 < U.parts.length && at[k + 1] <= au.currentTime + .06) k++; if (k !== me.k) part(me, k); }, 60);
      const N = me.units[me.u + 1], n = N && has(N); if (n) sound(n).catch(() => {});
    }, () => { if (!mine()) return; if (lost.has(h.f)) { clearTimeout(timer); unit(me); } else fail(); });
  }
  function hushOnly() { clearInterval(poll); clearTimeout(timer); }
  function quiet(me, U) { part(me, me.k); if (!me.hooks.manual) timer = setTimeout(() => { if (now === me && !me.paused) onward(me, U); }, secs(U.parts[me.k], U.lang) * 1000); }

  return {
    play, stop() { now = null; hush(); }, key, kind, secs,
    pause() { if (now && !now.paused) { now.paused = true; const me = now; hush(); now = me; } }, resume() { if (now && now.paused) { now.paused = false; unit(now); } },
    get busy() { return !!now; }, get paused() { return !!now && now.paused; }, get sounding() { return sounding; }, get on() { return on; }, set on(v) { on = !!v; },
    /* inside a tap or a click: some phones only let sound play later if something has played now */
    wake() { if (!woke) { woke = true; if (sounding) return; au = au || new Audio(); au.src = silence(); const p = au.play(); if (p) p.catch(() => {}); } },
    /* fetch a sound file before it is asked for; tell(true) as soon as its first words are here, tell(false) if it cannot be had */
    early(f, tell) { where(''); if (!list || !list[f]) return; const P = file(f), to = Math.min(...Object.values(list[f].clips).map((c) => c[1])); if (P.have >= to) tell(true); else P.wait.push({ to, here: () => tell(true), never: () => tell(false) }); },
    listen(f) { heard.push(f); }, get mouth() { return mouth(); }, real(U) { return on && !!has(U); }, unread: (lang) => ((window.UNREAD || {})[lang] || 0) > 40, able: (lang) => Object.keys(window.VOICE || {}).filter((f) => f.startsWith(lang + '/')).length > 9, get playing() { return sounding ? playing : ''; }
  };
})();
