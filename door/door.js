'use strict';
/* The front page of simopeace.org. Whoever has the code types it once on each device; then the game's programs are fetched and the gate opens.
   Everybody else can watch the opening story and register. The code keeps out people who come by chance. It is not a safe: every file of this page is public. */
(() => {
  const SUM = '1hi53xm1akxbfn', LONG = +'4', FILES = 'pen.js?v=5a41c5c9 folk.js?v=c235a9fd cast.js?v=207c5951 land.js?v=54e0e8f7 craft.js?v=743c9ca0 paint.js?v=8dda4370 sets.js?v=46786dd3 text.js?v=052312cf story.js?v=1232fec9 voice/manifest.js?v=377490a2 voice.js?v=38602805 guide.js?v=449e1827 words.js?v=794a5a7e tale.js?v=1595621a curtain.js?v=d609d163 stages.js?v=d9489877 host.js?v=796bff87 app.js?v=8ad7a3ce'.split(' '), DESK = 'https://register.simopeace.org/', MAIL = 'contact@simopeace.org', KEY = 'simorgh-door', root = document.documentElement, door = document.getElementById('door'), join = document.getElementById('join'), $ = (q, e = door) => e.querySelector(q), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hash = (t) => { let a = 0x811c9dc5, b = 0x1000193; for (let i = 0; i < t.length; i++) { const k = t.charCodeAt(i); a = Math.imul(a ^ k, 0x01000193) >>> 0; b = Math.imul(b ^ k, 0x5bd1e995) >>> 0; b ^= b >>> 13; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
  const plain = (t) => t.replace(/[\u06f0-\u06f9\u0660-\u0669\uff10-\uff19]/g, (c) => c.charCodeAt(0) & 15).replace(/[^\p{L}\p{N}]/gu, '').toLowerCase(); // Persian, Arabic and wide digits count as well, spaces don't
  const right = (t) => hash('simorgh|' + plain(t)) === SUM, wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const known = () => { try { return localStorage.getItem(KEY) === SUM; } catch { return false; } }, keep = () => { try { localStorage.setItem(KEY, SUM); } catch { /* it is asked for again next time */ } };

  /* ---------- the game's programs ---------- */
  let asked = null, near = false;
  const nearer = () => { if (near) return; near = true; for (const f of FILES) { const l = document.createElement('link'); l.rel = 'preload'; l.as = 'script'; l.href = f; document.head.append(l); } }; // fetch the programs while the code is being typed
  const bring = () => asked || (asked = new Promise((ok, no) => { let left = FILES.length; for (const f of FILES) { const s = document.createElement('script'); s.src = f; s.async = false; s.onload = () => { if (!--left) ok(); }; s.onerror = no; document.body.append(s); } }));
  const painted = async () => { const c = document.getElementById('paint'); for (let i = 0; i < 160 && !c.classList.contains('on'); i++) await wait(50); };
  const away = () => { door.remove(); join.remove(); root.classList.remove('gated'); };
  let loud = false;
  function wake() { // phones let a sound begin only in answer to a touch: the game gets a sound box that has been touched
    if (loud) return; loud = true; try { const a = window.SOUND = new Audio(); a.src = 'data:audio/wav;base64,UklGRkQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=='; const p = a.play(); if (p) p.catch(() => {}); } catch { /* then the game asks for a touch */ }
  }
  if (known()) { bring().then(away, lost); return; }

  /* ---------- the gate ---------- */
  const field = $('#door-code'), lock = $('#lock'), no = $('.d-no'), two = (en, fa) => `<span lang="en">${en}</span><span lang="fa" dir="rtl">${fa}</span>`, tell = (en, fa) => { no.innerHTML = two(en, fa); };
  const tongue = (l) => { door.dataset.l = l; for (const b of door.querySelectorAll('.d-tongue button')) b.setAttribute('aria-pressed', b.dataset.l === l); }; // on a phone the page shows one language at a time
  tongue(/^#fa\b/.test(location.hash) || !/^#en\b/.test(location.hash) && /^fa/i.test(navigator.language || '') ? 'fa' : 'en');
  const wrong = () => { door.classList.remove('wrong'); void door.offsetWidth; door.classList.add('wrong'); field.setAttribute('aria-invalid', 'true'); tell('That code isn’t right. Please check it and try again.', 'این کد درست نیست. لطفاً آن را بررسی کنید و دوباره وارد کنید.'); setTimeout(() => { field.value = ''; field.focus(); }, 420); };
  const check = (sent) => { if (door.classList.contains('right')) return; const n = plain(field.value).length; if (right(field.value)) enter(); else if (n >= LONG || sent && n) wrong(); else if (sent) { tell('Please type the code first.', 'لطفاً اول کد را وارد کنید.'); field.focus(); } };
  lock.addEventListener('submit', (e) => { e.preventDefault(); wake(); check(true); });
  field.addEventListener('input', () => { nearer(); if (field.value) { no.textContent = ''; field.removeAttribute('aria-invalid'); } check(false); });
  for (const k of ['keydown', 'touchend', 'click']) door.addEventListener(k, wake); field.addEventListener('focus', nearer);
  const busy = (v) => { for (const e of door.querySelectorAll('button, input')) e.disabled = v; };
  async function swing(ready) { // the lock springs open, the two leaves swing back, and one walks through
    door.classList.remove('wrong'); no.textContent = ''; field.blur(); busy(true); door.classList.add('right'); const slow = setTimeout(() => door.classList.add('slow'), 2600);
    try { await wait(still ? 60 : 420); await Promise.all([ready, wait(still ? 0 : 1400)]); } finally { clearTimeout(slow); door.classList.remove('slow'); }
    door.classList.add('through'); root.classList.remove('gated'); await wait(still ? 450 : 1200);
  }
  async function enter() {
    keep(); const seen = !!window.SHOW; try { await swing(seen ? 0 : bring().then(painted)); } catch { return lost(); }
    if (seen) location.reload(); else away(); // after the preview the game starts afresh
  }

  /* ---------- the preview: the opening story, told by the game itself ---------- */
  let last = null;
  async function show(l) {
    wake(); const from = last = l; try {
      const first = !window.SHOW, o = window.SHOW = Object.assign(window.SHOW || {}, { lang: +(l === 'fa'), end: () => back(from) }); await swing(first ? bring().then(() => told()) : 0); door.hidden = true; if (!first) o.play();
    } catch { lost(); }
  }
  const told = async () => { for (let i = 0; i < 160 && !document.getElementById('tale'); i++) await wait(50); };
  function back(l) { door.hidden = false; door.className = ''; root.classList.add('gated'); busy(false); root.lang = l; root.dir = 'ltr'; tongue(l); register(l, true); }

  /* ---------- registering ---------- */
  const SAYS = {
    en: { h: 'Register for the game', p: 'We will write to you when the game is ready.', was: 'That was the beginning of the game.', mail: 'Email address', name: 'Your name (you may leave this empty)', test: 'I would like to try the game before it is ready.', some: 'Some of the people who register get a code to try the game early.', go: 'Register', x: 'Close', again: 'Watch it again',
      small: `We use the information in this form only to write to you about this game, and we don’t share it with anyone. If you want us to delete it, please write to <a href="mailto:${MAIL}">${MAIL}</a>. If you are under 16, please ask a parent to register for you.`,
      bad: 'Please check the email address. It should look like name@example.com.', none: 'Please type your email address.', busy: 'Your registration is being sent.', done: 'Thank you!', got: 'Your registration has arrived. We will write to this address when the game is ready:', fail: `Your registration could not be sent. Please try again, or write to <a href="mailto:${MAIL}?subject=Register%20for%20Simorgh%20of%20Peace">${MAIL}</a>.`, post: `To register, please write to <a href="mailto:${MAIL}?subject=Register%20for%20Simorgh%20of%20Peace">${MAIL}</a>. We will let you know when the game is ready.` },
    fa: { h: 'ثبت‌نام برای بازی', p: 'وقتی بازی آماده شد، برایتان ایمیل می‌فرستیم.', was: 'آنچه دیدید آغاز بازی بود.', mail: 'نشانی ایمیل', name: 'نام شما (می‌توانید این را خالی بگذارید)', test: 'می‌خواهم بازی را پیش از آماده شدن امتحان کنم.', some: 'برای این کار به چند نفر از کسانی که ثبت‌نام می‌کنند یک کد می‌دهیم.', go: 'ثبت‌نام', x: 'بستن', again: 'دوباره ببینید',
      small: `از آنچه اینجا می‌نویسید فقط برای فرستادن ایمیل دربارهٔ همین بازی استفاده می‌کنیم. آن را به کس دیگری نمی‌دهیم. اگر می‌خواهید آن را پاک کنیم، به <a href="mailto:${MAIL}" dir="ltr">${MAIL}</a> ایمیل بفرستید. اگر کمتر از ۱۶ سال دارید، از پدر یا مادرتان بخواهید برای شما ثبت‌نام کند.`,
      bad: 'لطفاً نشانی ایمیل را بررسی کنید. نشانی باید شبیه <span dir="ltr">name@example.com</span> باشد.', none: 'لطفاً نشانی ایمیلتان را بنویسید.', busy: 'ثبت‌نام شما در حال انجام است.', done: 'سپاسگزاریم!', got: 'ثبت‌نام شما انجام شد. وقتی بازی آماده شد، به این نشانی ایمیل می‌فرستیم:', fail: `ثبت‌نام شما انجام نشد. لطفاً دوباره امتحان کنید یا به <a href="mailto:${MAIL}" dir="ltr">${MAIL}</a> ایمیل بفرستید.`, post: `برای ثبت‌نام لطفاً به <a href="mailto:${MAIL}" dir="ltr">${MAIL}</a> ایمیل بفرستید. وقتی بازی آماده شد، خبرتان می‌کنیم.` }
  };
  let home = null;
  function register(l, after) {
    const s = SAYS[l], fa = l === 'fa'; home = document.activeElement; join.lang = l; join.dir = fa ? 'rtl' : 'ltr';
    join.innerHTML = `<div class="j-cap"><h2 id="j-h" tabindex="-1">${s.h}</h2><button type="button" class="j-x" data-x aria-label="${s.x}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="j-in">${after ? `<p class="j-was">${s.was} <button type="button" class="j-again" data-again>${s.again}</button></p>` : ''}`
      + (DESK ? `<p>${s.p}</p><form novalidate><label for="j-mail">${s.mail}</label><input id="j-mail" name="email" type="email" inputmode="email" autocomplete="email" dir="ltr" maxlength="200" required aria-describedby="j-bad"><p class="j-bad" id="j-bad" role="alert"></p><label for="j-name">${s.name}</label><input id="j-name" name="name" autocomplete="name" maxlength="80" dir="auto"><p class="j-box"><input id="j-test" name="test" type="checkbox" aria-describedby="j-some"><label for="j-test">${s.test}</label></p><p class="j-some" id="j-some">${s.some}</p><p class="j-pot" aria-hidden="true"><label>Leave this empty <input name="leave_empty" tabindex="-1" autocomplete="off"></label></p><button class="d-b">${s.go}</button><p class="j-state" role="status"></p><p class="j-small">${s.small}</p></form>` : `<p>${s.post}</p>`) + '</div>';
    if (!join.open) join.showModal(); $('#j-h', join).focus({ preventScroll: true });
    const f = $('form', join); if (f) f.addEventListener('submit', (e) => { e.preventDefault(); send(f, l, s); });
  }
  async function send(f, l, s) {
    const mail = f.email.value.trim(), bad = $('.j-bad', f), state = $('.j-state', f), b = $('.d-b', f); bad.textContent = ''; state.textContent = ''; f.email.removeAttribute('aria-invalid');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) { bad.innerHTML = mail ? s.bad : s.none; f.email.setAttribute('aria-invalid', 'true'); f.email.focus(); return; }
    if (b.getAttribute('aria-disabled')) return; b.setAttribute('aria-disabled', 'true'); state.textContent = s.busy; let ok = false; const stop = new AbortController(), late = setTimeout(() => stop.abort(), 15000);
    try { const r = await fetch(DESK, { method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify({ email: mail, name: f.name.value.trim(), test: f.test.checked, lang: l, leave_empty: f.leave_empty.value }) }); ok = r.ok && (await r.json()).ok === true; } catch { /* no answer */ }
    clearTimeout(late); b.removeAttribute('aria-disabled'); if (!join.open) return; if (!ok) { state.innerHTML = `<span class="j-fail">${s.fail}</span>`; return; }
    $('#j-h', join).textContent = s.done; $('.j-in', join).innerHTML = `<p>${s.got}</p><p class="j-got" dir="ltr"></p><p><button type="button" class="d-b" data-x>${s.x}</button></p>`; $('.j-got', join).textContent = mail; $('#j-h', join).focus();
  }
  join.addEventListener('click', (e) => { if (e.target === join || e.target.closest('[data-x]')) join.close(); else if (e.target.closest('[data-again]')) { join.close(); show(last); } });
  join.addEventListener('close', () => { if (/^#(fa-)?register\b/.test(location.hash)) try { history.replaceState(null, '', location.pathname); } catch { /* it stays in the address */ } if (home && home.isConnected && home !== document.body) home.focus({ preventScroll: true }); });
  door.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const l = b.closest('[lang]').lang; if (b.dataset.l) tongue(b.dataset.l); else if (b.hasAttribute('data-join')) register(l); else if (b.hasAttribute('data-show')) show(l); });
  if (/^#(fa-)?register\b/.test(location.hash)) register(/^#fa/.test(location.hash) || door.dataset.l === 'fa' ? 'fa' : 'en');

  function lost() { // a program could not be fetched
    root.classList.remove('known'); root.classList.add('gated'); door.hidden = false; door.className = 'lost'; busyOff(); $('.d-light', door).innerHTML = '<p lang="en">The game didn’t load. Please check your internet connection and try again.</p><p lang="fa" dir="rtl">بازی بارگیری نشد. لطفاً اتصال اینترنت خود را بررسی کنید و دوباره امتحان کنید.</p><button type="button" class="d-b"><span lang="en">Try again</span><span lang="fa">دوباره امتحان کنید</span></button>';
    const b = $('.d-light button', door); b.addEventListener('click', () => location.reload()); b.focus();
  }
  function busyOff() { for (const e of door.querySelectorAll('button, input')) e.disabled = false; }
})();
