'use strict';
/* What the storyteller says between the stories. He reads the page aloud, asks, answers what you do, and says it again when he is asked.
   GUIDE holds his own lines, SPOKEN knows every text he can say (the recordings are made from it), Tell does the talking. */
const GUIDE = {
  hello: ['Welcome to Simorgh of Peace.', 'به سیمرغ صلح خوش آمدید.'], // on the first page, before he reads it
  welcome: ['Welcome to Simorgh of Peace. In this game you learn how enemies can make peace.', 'به سیمرغ صلح خوش آمدید. در این بازی می‌آموزید که دشمنان چگونه می‌توانند آشتی کنند.'],
  first: ['Only the stumps of the old bridge are left in the river. You build the new bridge on them, and it needs seven arches.', 'از پل قدیمی فقط پایه‌هایش در رود مانده است. شما پل تازه را روی همین پایه‌ها می‌سازید و این پل هفت طاق لازم دارد.'],
  teller: ['The man with the stick is the storyteller. He tells the stories, reads the pages aloud and helps you. Tap him to hear something again.', 'مردی که چوب‌دستی در دست دارد نقال است. او داستان‌ها را تعریف می‌کند، صفحه‌ها را می‌خواند و به شما کمک می‌کند. اگر خواستید چیزی را دوباره بشنوید، روی تصویر او بزنید.'],
  invite: [
    ['Now comes the arch of justice. A blacksmith stands up to a cruel king, and his story shows what feeds a war.', 'حالا نوبت طاق اول است. نام این طاق «داد» است. داستان آن دربارهٔ یک آهنگر به نام کاوه است. کاوه در برابر یک شاه ستمگر می‌ایستد و داستان او نشان می‌دهد که جنگ از چه چیزی نیرو می‌گیرد.'],
    ['Next comes the arch of wisdom. A king divides the world among his three sons, and two of them are not content.', 'حالا نوبت طاق دوم است. نام این طاق «خرد» است. داستان آن دربارهٔ شاه فریدون و سه پسر اوست. فریدون جهان را میان پسرانش تقسیم می‌کند، ولی دو پسر بزرگ‌ترش از سهمشان راضی نیستند.'],
    ['Next comes the arch of speech. A king insults the only man who can help him.', 'حالا نوبت طاق سوم است. نام این طاق «سخن» است. داستان آن دربارهٔ رستم پهلوان و کاووس‌شاه است. شاه به رستم توهین می‌کند، در حالی که فقط رستم می‌تواند به او کمک کند.'],
    ['Next comes the arch of equality. Two great men meet, and one of them offers the other a seat that is beneath him.', 'حالا نوبت طاق چهارم است. نام این طاق «برابر» است. داستان آن دربارهٔ دیدار رستم پهلوان با شاهزاده اسفندیار است. شاهزاده از رستم می‌خواهد در جایی بنشیند که شایستهٔ او نیست.'],
    ['Next comes the arch of the third way. A knight has sworn to spill his prisoner’s blood, but this prisoner once saved a child.', 'حالا نوبت طاق پنجم است. نام این طاق «راه» است. داستان آن دربارهٔ یک پهلوان به نام گیو است. گیو سوگند خورده است که خون اسیرش را بریزد، ولی همین اسیر سال‌ها پیش جان یک کودک را نجات داده است.'],
    ['Next comes the arch of the pact. A prince gives his word, and his own father orders him to break it.', 'حالا نوبت طاق ششم است. نام این طاق «پیمان» است. داستان آن دربارهٔ شاهزاده سیاوش است. سیاوش با دشمن پیمان آشتی می‌بندد، ولی پدرش به او فرمان می‌دهد که این پیمان را بشکند.'],
    ['Last comes the arch of peace. A war has been won, and now the losers are afraid.', 'حالا نوبت آخرین طاق است. نام این طاق «آشتی» است. داستان آن دربارهٔ پایان یک جنگ است. شکست‌خوردگان از انتقام می‌ترسند و فرمانده پیروز باید تصمیم بگیرد که با آن‌ها چه کند.']
  ],
  allBuilt: ['All seven arches stand. Now find out what the bridge can carry.', 'هر هفت طاق ساخته شد. حالا پل را امتحان کنید تا ببینید چقدر محکم است.'],
  carried: ['The bridge has carried all seven problems. The people are waiting to cross.', 'پل هر هفت مشکل را تاب آورد. مردم منتظرند که از آن بگذرند.'],
  signed: ['You can go back to any arch, or plan a bridge of your own for a real conflict.', 'می‌توانید به هر طاقی برگردید یا برای کشمکشی واقعی پل خودتان را طراحی کنید.'],
  toTask: ['Now it is your turn. Go to your task.', 'حالا نوبت شماست. به تمرین بروید.'], ready: ['Start when you are ready.', 'هر وقت آماده بودید، شروع کنید.'],
  dig: [['Choose your answer.', 'جواب خود را انتخاب کنید.']],
  council: [['Who should get up, and who should come in from outside?', 'چه کسی باید بلند شود و چه کسی باید از بیرون بیاید؟'], ['Now one place is empty. Who should sit there?', 'حالا یک جای خالی مانده است. چه کسی باید آنجا بنشیند؟'], ['Now two places are empty. Who should sit there?', 'حالا دو جای خالی مانده است. چه کسانی باید آنجا بنشینند؟'], ['Now three places are empty. Who should sit there?', 'حالا سه جای خالی مانده است. چه کسانی باید آنجا بنشینند؟'], ['Now four places are empty. Who should sit there?', 'حالا چهار جای خالی مانده است. چه کسانی باید آنجا بنشینند؟'], ['Now five places are empty. Who should sit there?', 'حالا پنج جای خالی مانده است. چه کسانی باید آنجا بنشینند؟'], ['Now six places are empty. Who should sit there?', 'حالا شش جای خالی مانده است. چه کسانی باید آنجا بنشینند؟'], ['Now all seven places are empty. Who should sit there?', 'حالا هر هفت جا خالی است. چه کسانی باید آنجا بنشینند؟']], // as many as are empty
  kite: [['What should the midwife say first?', 'قابله اول چه بگوید؟'], ['What should she say next?', 'بعد چه بگوید؟'], ['Start again. Try other sentences or another order.', 'از نو شروع کنید و جمله‌های دیگری یا ترتیب دیگری را امتحان کنید.']],
  level: [['Choose what both sides could accept.', 'چیزی را انتخاب کنید که هر دو طرف بتوانند بپذیرند.']],
  key: [['Choose a proposal and watch the stone.', 'یکی از پیشنهادها را انتخاب کنید و به سنگ نگاه کنید.'], ['Which need has not been met yet?', 'کدام نیاز هنوز برآورده نشده است؟']],
  pact: [['Which line do you rewrite first?', 'اول کدام بند را از نو می‌نویسید؟'], ['How could a stranger tell whether this line is being kept?', 'یک غریبه از کجا می‌فهمد که به این بند عمل می‌شود یا نه؟'], ['Take the next line.', 'سراغ بند بعدی بروید.'], ['All six lines are clear. Seal the truce.', 'هر شش بند دقیق شد. پیمان را مهر کنید.']],
  gate: [LABORS[6].lockAsk, ['What should the family see first?', 'این خانواده اول چه چیزی را ببیند؟'], ['What should the family see next?', 'حالا این خانواده چه چیزی را ببیند؟']],
  wrong: [['Try another answer.', 'جواب دیگری را امتحان کنید.'], ['Choose again.', 'دوباره انتخاب کنید.'], ['Take another look, and then choose again.', 'یک بار دیگر نگاه کنید و بعد دوباره انتخاب کنید.']],
  on: [['Go on when you are ready.', 'هر وقت آماده بودید، ادامه بدهید.'], ['Take the next step.', 'قدم بعدی را بردارید.']],
  wait: [['Take your time. There is no hurry here.', 'عجله‌ای نیست. هر قدر که می‌خواهید فکر کنید.'], ['Tap the storyteller if you want to hear it again.', 'اگر می‌خواهید دوباره بشنوید، روی تصویر نقال بزنید.']],
  lesson: ['You have finished the exercise. Now see what you have learned in this arch.', 'تمرین را تمام کردید. حالا ببینید در این طاق چه آموختید.'],
  lay: ['Build the arch when you are ready.', 'هر وقت آماده بودید، طاق را بسازید.'],
  words: ['You can also try it in your own words.', 'می‌توانید همین کار را با جمله‌های خودتان هم امتحان کنید.'],
  stands: ['The arch stands.', 'طاق ساخته شد.'], brick: ['Its bricks spell a Persian word:', ''],
  means: (l) => [`It means “${l.gloss[0]}.”`, `آجرهایش واژهٔ «${l.gloss[1]}» را می‌سازند.`], keeps: ['The word on the arch stands for the way you have just practiced.', 'واژه‌ای که روی طاق می‌بینید نشانهٔ همان راهی است که تمرین کردید.'],
  tile: ['Set the tile when you are ready.', 'هر وقت آماده بودید، کاشی را بگذارید.']
};
/* in the exercise about the deck the options change places, so that the fair one is not always in the middle */
const TURN = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [1, 0, 2], [0, 2, 1]];

/* a text in sentences; a sentence that only names the speaker of a quote stays with the quote */
const cut = (s) => {
  const out = [], re = /[.!?؟…]+[”»)]*(?=\s|$)/g; let a = 0, m;
  while ((m = re.exec(s))) { const e = m.index + m[0].length; if (/(?:^|\s)(?:Dr|No)\.$/.test(s.slice(a, e)) || /^\s+(?:[a-z]|یکی زیر لب|کسی زیر لب)/.test(s.slice(e))) continue; out.push(s.slice(a, e).trim()); a = e; }
  const r = s.slice(a).trim(); if (r) out.push(r); return out;
};
/* a cue: {p: [en, fa]} a text, {ps: [pairs]} a list told in one breath, {v: [half, half]} a verse, {w: word} one Persian word */
const unitOf = (c, L) => c.v ? { lang: 'fa', parts: [c.v.join('،\n') + '.'], gap: 420 } : c.w ? { lang: 'fa', parts: [c.w], gap: 380 } : { lang: L ? 'fa' : 'en', parts: c.ps ? c.ps.map((p) => p[L]) : cut(c.p[L]), gap: c.gap || 340 };

const SPOKEN = (() => { // everything that can be said outside the stories, the most needed first
  const out = [], P = (...a) => a.forEach((p) => p && out.push({ p })), all = () => {
    if (out.length) return out; const G = GUIDE, W = [G.wrong, G.on, G.wait].flat();
    P(G.hello, UI.bird, UI.lead, UI.base, G.welcome, G.first, UI.mapText, UI.mapHow, G.teller, ...G.invite, G.toTask, G.ready, ...['dig', 'council', 'kite', 'level', 'key', 'pact', 'gate'].flatMap((k) => G[k]), ...W, G.lesson, G.lay, G.words, G.stands, G.brick, G.keeps, G.allBuilt, G.carried, G.signed, G.tile, UI.showsH, UI.dailyH);
    LABORS.forEach((l) => { out.push({ w: l.gloss[1] }); P(G.means(l), l.way, l.shows, l.daily, l.where, l.role, l.todo, l.read); });
    const [dig, council, kite, level, key, pact, gate] = LABORS, opt = (o) => { P(...o.map((x) => x.t)); o.forEach((x) => P(x.r, x.w)); };
    P(...dig.says, ...dig.answers); dig.digs.forEach((d) => { P(d.say, d.look); opt(d.opts); }); P(dig.rockH, dig.rock, dig.sandH, dig.sand, dig.sandAsk); opt(dig.sandOpts); P(dig.hint);
    P(council.seated, council.seatedDo, council.waiting, council.waitingDo); council.people.forEach((x) => { out.push({ ps: [x.n, x.s] }); P(x.in, x.out); }); P(council.holes, ...council.topics, ...council.people.map((x) => x.stays).filter(Boolean), council.done, council.tellH, council.tell); opt(council.tellOpts); P(council.hint);
    P(kite.envoyH, kite.envoy); opt(kite.envoyOpts); P(kite.taskH, kite.task, ...kite.cards.map((c) => c.t)); kite.cards.forEach((c) => P(c.r, c.w, c.early)); P(...kite.listen, kite.soon, kite.arrow, kite.calm, kite.done, kite.doneW, kite.hint);
    level.sets.forEach((s, n) => { out.push({ ps: [s.n, ...TURN[n].map((j) => s.o[j][0])] }); P(s.w, ...s.x); }); P(level.leanA, level.leanB, level.strain, level.done, level.insultH, level.insult); opt(level.insultOpts); P(level.hint);
    P(key.m, key.oathH, key.oath); opt(key.oathOpts); P(key.taskH, key.task); [0, 1].forEach((s) => out.push({ ps: [key.needsH[s], ...key.needL[s]] })); opt(key.terms); P(key.done, key.hint);
    P(pact.task, ...pact.lines.map((x) => x.soft)); pact.lines.forEach((x) => opt(x.o)); P(pact.firm, pact.notyet, pact.nightH, pact.night, pact.fail, pact.fail2, pact.failW, pact.done, pact.doneW, pact.hint);
    gate.locks.forEach((k) => P(k.q, k.by, k.c, k.r, k.x)); P(gate.think, gate.shutH, gate.shut, gate.shutW, gate.morningH, gate.morning, gate.morningDo); opt(gate.acts); P(gate.done, gate.doneW, gate.hint);
    P(LOAD_TEXT.h, LOAD_TEXT.intro, UI.choose, ...LOADS.flatMap((x) => [x.t, x.r, x.w]), LOAD_TEXT.hold, LOAD_TEXT.wrong, LOAD_TEXT.taught, LOAD_TEXT.clue, LOAD_TEXT.done);
    P(END.h, END.p); out.push({ v: END.v }); P(END.p2, END.h2, END.p3);
    P(UI.real, UI.thesis, UI.world, UI.care, UI.carry); LABORS.forEach((l) => P(l.rule, l.use, l.thesis, l.world, l.care, l.carry));
    P(SHAH.title, SHAH.lead); SHAH.steps.forEach((s) => { P(s.h, ...s.p, ...s.people.map((x) => x.who)); }); SHAH.moments.forEach((x) => out.push({ ps: [LABORS[x.arch].way, x.moment, x.learn] }));
    P(PLAN.h, PLAN.p, PLAN.begin, PLAN.all, ...LABORS.map((l) => l.first)); RIVER_TEXT.forEach((r, i) => { out.push({ v: Paint.RIVER[i] }); P(r.m); }); return out;
  }; return { get all() { return all(); } };
})();

/* ---------- the talking ---------- */
const Tell = (() => {
  let O = null, list = [], units = [], now = null, idle = 0, asked = new Set(), held = false, blocked = false, moved = 0, own = false; // own: the reader has scrolled away to read alone
  const L = () => O.lang(), tell = () => O.on(), root = () => O.root();
  const key = (c) => Voice.key(unitOf(c, L()));
  const quoted = (P, k) => { let n = 0; for (let i = 0; i < k; i++) for (const c of P[i]) n += c === '“' || c === '«' ? 1 : c === '”' || c === '»' ? -1 : 0; return n > 0 || /^[“«]/.test(P[k]); }; // the words of somebody in the picture, or the teller's own
  function clear() { document.querySelectorAll('.told').forEach((e) => e.classList.remove('told')); O.who(null); if (O.see) O.see(null); }
  function find(c) { const k = key(c); return [...root().querySelectorAll(`[data-v="${k}"]`)].find((e) => e.offsetParent !== null) || null; }
  function seen(e) { // keep what is read in sight, unless the reader has scrolled away or looks at the meaning of a word
    const sc = e.closest('.scroll'); if (!sc || Words.open) return; const a = e.getBoundingClientRect(), b = sc.getBoundingClientRect(), top = b.top + 12 + (parseFloat(getComputedStyle(sc).scrollPaddingTop) || 0), low = b.bottom - 18; if (a.top >= top && a.bottom <= low) { if (performance.now() - moved > 1000) own = false; return; } if (own) return;
    const d = a.top < top || a.height > low - top ? a.top - top : a.bottom - low, on = document.activeElement, f = sc.contains(on) && on.tabIndex === 0 && on.matches(':focus-visible') && on.getBoundingClientRect(), part = (y) => Math.min(f.bottom - y, b.bottom) - Math.max(f.top - y, top - 12); if (f && part(0) > 0 && part(d) < part(0)) return; // what the keyboard has reached stays in view
    sc.scrollBy({ top: d, behavior: O.still ? 'auto' : 'smooth' });
  }
  function mark() { // light up what is being said; called again whenever the page is drawn anew
    clear(); if (!now) return; const c = list[now[0]]; if (!c) return; if (c.see && O.see) O.see(c.see); const e = find(c); if (e) { const u = e.querySelectorAll('.u')[now[1]] || e, o = u.closest('.opt, .tri label, .bay'); u.classList.add('told'); if (o) o.classList.add('told'); seen(o || u); }
    if (c.at) { const b = root().querySelector(c.at); if (b) { b.classList.add('told'); seen(b); } } const P = unitOf(c, L()).parts; O.who(c.who && quoted(P, now[1]) ? c.who : null); show(!e || c.bub ? P[now[1]] : '');
  }
  function show(text) { const b = O.bubble(); if (!b) return; const s = b.querySelector('.now'); if (text && s.textContent !== text) s.textContent = text; b.classList.toggle('on', !!text); } // a line that is not on the page takes the place of his standing line
  function stop() { clearTimeout(idle); if (now || held) Voice.stop(); now = null; held = false; list = []; units = []; if (O) { clear(); show(''); O.changed(); } }
  /* say(cues, {key, ask}): ask means that the player has something to choose, so he may be reminded once */
  function say(cues, o = {}) {
    stop(); own = false; if (!cues || !cues.length) return; last = [cues, o]; if (!tell()) return; list = cues.filter((c) => c && (c.v || c.w || c.ps || c.p && c.p[L()])); units = list.map((c) => unitOf(c, L()));
    const mute = (i) => !Voice.real(units[i]); if (units.every((_, i) => mute(i))) { const i = list.findIndex((c) => !find(c)); if (i >= 0) { show(units[i].parts.join(' ')); idle = setTimeout(() => show(''), Voice.secs(units[i].parts.join(' '), units[i].lang) * 1000 + 1500); } return; } // no recording can be had just now: the page speaks for itself
    const keep = list.map((_, i) => i).filter((i) => !mute(i)); list = keep.map((i) => list[i]); units = keep.map((i) => units[i]); run(0, 0, o);
  }
  let last = null;
  function run(u, k, o) {
    now = [u, k]; const mine = list; Voice.play(units, {
      part(a, b) { if (list !== mine) return; now = [a, b]; mark(); }, blocked() { if (list !== mine) return; blocked = true; const keep = last; stop(); last = keep; O.changed(); },
      end() { if (list !== mine) return; now = null; clear(); show(''); O.changed(); if (o.ask) remind(o.key || ''); }
    }, [u, k]); O.changed();
  }
  function remind(k) { if (asked.has(k)) return; idle = setTimeout(() => { if (now || document.hidden || performance.now() - moved < 6000 || document.querySelector('dialog[open]')) return; asked.add(k); const c = { p: GUIDE.wait[asked.size % 2], bub: 1 }, keep = last; say([c], {}); last = keep; }, 17000); }
  return {
    init(o) {
      O = o; const mine = (e) => { moved = performance.now(); if (e.type === 'keydown' || e.target.closest && e.target.closest('.scroll')) own = true; }; addEventListener('wheel', mine, { passive: true }); addEventListener('touchmove', mine, { passive: true });
      addEventListener('keydown', (e) => { if (/^(Page|Arrow)(Up|Down)$|^(Home|End| )$/.test(e.key) && e.target.matches && !e.target.matches('input, textarea') && !(e.key === ' ' && e.target.matches('button, a, summary'))) mine(e); }, { passive: true }); addEventListener('pointerdown', (e) => { if (e.target.matches && e.target.matches('.scroll')) mine(e); }, { passive: true }); // the last one is the scroll bar
    },
    say, stop, mark, again() { blocked = false; if (last) say(last[0], last[1]); }, forget() { last = null; }, alone() { own = true; moved = performance.now(); },
    hold(v, quiet) { if (!now) return; held = v; if (v) Voice.pause(); else { if (!quiet) own = false; Voice.resume(); } O.changed(); }, // quiet: only the note of a word was closed
    get busy() { return !!now; }, get held() { return held; }, get blocked() { return blocked; }, set blocked(v) { blocked = v; }, get last() { return !!last; }
  };
})();
