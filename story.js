'use strict';
/* The stories, told in full. Each one stands on its own: who is who, what happened, what turned it, how it ended.
   A line is [English, Farsi, cue]; a verse is {v: the couplet, m: its meaning, c: cue}.
   A cue moves the picture while the line is told: look (camera), tag (who is this), say (who is speaking), and one entry per person. */
const TALES = (() => {
  // hands, measured from the shoulder
  const talk = { near: [84, 24, 1, 'open'], far: null, holdN: null }, point = { far: [120, -14, -1, 'point'], holdF: null }, high = { far: [104, -64, -1, 'point'], holdF: null }, up = { far: [64, -100, -1, 'open'], holdF: null },
    give = { near: [94, 34, 1, 'open'], far: [94, 30, -1, 'open'] }, heart = { near: [52, 34, 1, 'open'], holdN: null }, grief = { far: [22, -56, -1, 'open'], tilt: .22, mood: 'sad' }, tied = { near: [56, 88, 1, 'fist'], far: [-8, 88, -1, 'fist'], holdN: 'rope', crossF: 1 }, rest = { near: null, far: null, holdN: null, holdF: null, tilt: 0, lean: 0 };
  const sit = { pose: 'sit' }, kneel = { pose: 'kneel' }, L = { flip: true }, sad = { mood: 'sad' }, angry = { mood: 'angry' }, mix = (...a) => Object.assign({}, ...a);
  const on = (x = 1130) => [x, 752, 1.04]; // sitting on the throne
  const HOME = ['game', { look: 'all', mine: 1 }]; // the player's own river, with the bridge as it stands now

  return [
    /* ------------------------------------------------------------------ the river: where the game takes place */
    { id: 'river', title: ['The river that lost its bridge', 'رودی که پلش سوخت'], scenes: [
      { set: ['game', { look: 'land' }], who: {}, lines: [
        ['This story takes place in an imaginary land. A wide river divides it in two.', 'این ماجرا در سرزمینی خیالی می‌گذرد. رودی پهن این سرزمین را دو بخش کرده است.', { paint: 'land', was: 'land' }],
        ['On one side of the river, people grow apricots. This side is called Orchard Bank.', 'در یک کرانهٔ رود، باغدارها زندگی می‌کنند. آن‌ها زردآلو می‌کارند.', { paint: 'orchard', was: 'land', tag: 'orchardbank' }],
        ['In the heat of August their trees dry up without water from the river.', 'در گرمای مرداد درخت‌هایشان بدون آب رود خشک می‌شوند.', { paint: 'orchard', was: 'land', tag: 'orchardbank' }],
        ['On the other side, people bake bricks in kilns. That side is called Kiln Bank.', 'در کرانهٔ دیگر، کوره‌دارها زندگی می‌کنند. آن‌ها در کوره آجر می‌پزند.', { paint: 'kiln', was: 'land', tag: 'kilnbank' }],
        ['They need clay for their bricks, and they need a road to the market.', 'برای آجرهایشان گِل لازم دارند و راهی می‌خواهند که به بازار برسد.', { paint: 'kiln', was: 'land', tag: 'kilnbank' }],
        ['In the middle of the river lies an island. A few families live there.', 'در میان رود جزیره‌ای هست. چند خانواده آنجا زندگی می‌کنند.', { paint: 'island', was: 'land', tag: 'island' }],
        ['A water gate stands on the island. When it is open, water from the river flows into the orchards.', 'روی جزیره دریچه‌ای هست. وقتی باز باشد، آب رود به باغ‌ها می‌رسد.', { paint: 'island', was: 'land', tag: 'watergate' }],
        ['There is a clay pit on the island, too. The clay for the bricks of Kiln Bank comes from it.', 'یک گودال گِل هم آنجا هست. گِل آجرهای کوره‌دارها از آن می‌آید.', { paint: 'island', was: 'land', tag: 'claypit' }]] },
      { set: ['game', { look: 'all' }], who: {}, lines: [
        ['For many years a bridge led over the island and joined the two banks.', 'سال‌ها پلی از روی جزیره می‌گذشت و دو کرانه را به هم می‌رساند.', { paint: 'both', was: 'old', tag: 'oldbridge' }],
        ['Orchard Bank carried its apricots across it, and Kiln Bank carried its bricks. For Kiln Bank it was the only road to the market.', 'باغدارها بار زردآلوی خود و کوره‌دارها بار آجر خود را از روی پل می‌بردند. این پل تنها راه کوره‌دارها به بازار بود.', { paint: 'all', was: 'old', tag: 'oldbridge' }],
        ['But each side said that the island belonged to them. In the end they fought a war over it.', 'ولی هر طرف می‌گفت که جزیره مال خودش است. سرانجام دو طرف بر سر جزیره جنگیدند.', { paint: 'both', was: 'war' }],
        ['Forty-two people from both sides were killed in this war, and the bridge burned down.', 'در این جنگ چهل و دو نفر از دو طرف کشته شدند و پل سوخت.', { paint: 'both', was: 'fire' }],
        ['The war is over now, but the people of the two banks don’t speak to each other anymore.', 'حالا جنگ تمام شده است، ولی مردم دو کرانه دیگر با هم حرف نمی‌زنند.', { paint: 'both', was: 'burnt' }],
        ['Only a small ferry still crosses the river.', 'فقط یک قایق کوچک هنوز از رود می‌گذرد.', { paint: 'all', was: 'burnt', boat: 1, tag: 'ferry' }]] },
      { set: ['river-burnt'], who: { orchard: ['orchard', 430, 905, 1.1, {}], you: ['builder', 800, 915, 1.1, {}], kiln: ['kiln', 1170, 905, 1.1, mix(L)] }, lines: [
        ['You build bridges. You belong to neither of the two banks.', 'کار شما پل‌سازی است. شما از هیچ‌یک از این دو کرانه نیستید.', { look: ['you', 1150], tag: 'you' }],
        ['Each bank has a chief. This is the chief of Orchard Bank.', 'هر کرانه یک بزرگ دارد. این مرد، بزرگ باغدارهاست.', { look: ['orchard', 820], tag: 'orchard', orchard: mix(heart) }],
        ['And this is the chief of Kiln Bank.', 'و این مرد، بزرگ کوره‌دارهاست.', { look: ['kiln', 820], tag: 'kiln', kiln: mix(heart), orchard: mix(rest) }],
        ['Both of them trust you, and they ask you to build a new bridge.', 'هر دو به شما اعتماد دارند و از شما می‌خواهند که پل تازه‌ای بسازید.', { look: [800, 640, 1150], kiln: mix(rest) }],
        ['But if the people stay enemies, the new bridge will burn like the old one.', 'ولی اگر مردم دشمن بمانند، پل تازه هم مثل پل قدیمی می‌سوزد.', { look: 'wide', kiln: mix(sad), orchard: mix(sad) }],
        ['So they have to make peace, and you help them with that.', 'پس باید با هم آشتی کنند و شما به آن‌ها کمک می‌کنید.', { look: [800, 640, 1150], orchard: { mood: 'calm' }, kiln: { mood: 'calm' } }],
        ['How do enemies make peace? You learn it from the stories in an old book.', 'دشمنان چگونه آشتی می‌کنند؟ این را از داستان‌های یک کتاب کهن یاد می‌گیرید.', { look: [800, 640, 1150], you: mix(heart) }],
        ['The first story is about a prisoner who built a bridge for his enemy.', 'داستان اول دربارهٔ یک اسیر است که برای دشمنش پلی ساخت.', { look: 'wide', you: mix(rest) }]] }
    ] },

    /* ------------------------------------------------------------------ the bridge */
    { id: 'bridge', title: ['The prisoner who built a bridge', 'آن اسیر که پل ساخت'], scenes: [
      { set: ['camp-shapur'], who: { shapur: ['shapur', 640, 900, 1.1, mix(point)], baranush: ['baranush', 960, 905, 1.04, mix(L, tied, sad)], guard: ['guard', 1110, 895, 1, mix(L, { holdF: 'lance', far: [40, 74, -1] })] }, lines: [
        ['This story comes from the Shahnameh, the Persian Book of Kings.', 'این داستان از شاهنامه است. شاهنامه کتاب داستان‌های شاهان و پهلوانان ایران است.', { look: 'wide' }],
        ['The poet Ferdowsi finished it about a thousand years ago.', 'فردوسی سرودن آن را نزدیک به هزار سال پیش به پایان برد.', { look: [800, 660, 1250] }],
        ['Shapur was the king of Iran. He had fought the army of Rome and won.', 'شاپور پادشاه ایران بود. با سپاه روم جنگیده و پیروز شده بود.', { look: ['shapur', 760], tag: 'shapur' }],
        ['The Roman commander was called Baranush, and now he was Shapur’s prisoner.', 'سردار رومیان برانوش نام داشت و حالا اسیر شاپور بود.', { look: ['baranush', 700], tag: 'baranush', shapur: mix(rest) }]] },
      { set: ['rome'], who: { caesar: ['caesar', ...on(), mix(L, sit, { holdF: 'letter', far: [70, 40, -1] })], roman: ['roman', 640, 895, 1.05, {}], roman2: ['roman', 430, 885, 1, mix({ holdF: 'lance', far: [40, 74, -1] })] }, lines: [
        ['The emperor of Rome wrote Shapur a letter.', 'قیصر روم به شاپور نامه نوشت.', { look: 'wide', tag: 'caesar' }],
        ['“So much blood has been shed for gold,” it said. “What will you answer on Judgment Day, when you are asked about it?”', 'نوشته بود: «این همه خون برای زر ریخته شد. روز حساب که از شما بپرسند، چه پاسخی دارید؟»', { look: ['caesar', 620], say: 'caesar', caesar: mix(heart, sad) }],
        ['He offered to pay tribute, and Shapur accepted.', 'قیصر پیشنهاد کرد که باج بدهد و شاپور پذیرفت.', { look: [800, 660, 1000], caesar: { mood: 'calm' }, roman: { x: 800, holdN: 'letter', near: [70, 44, 1] } }],
        ['The war was over.', 'جنگ به پایان رسید.', { look: [760, 660, 1300], roman: { flip: true }, roman2: { holdF: null, far: null } }]] },
      { set: ['road-rum'], fx: ['petals'], who: { shapur: ['shapur', 90, 900, 1.1, { horse: 'white', gait: 1 }], baranush: ['baranush', 480, 925, 1.06, { horse: 'bay', gait: 1 }] }, lines: [
        ['Shapur kept his prisoner close to him.', 'شاپور اسیرش را از خود دور نمی‌کرد.', { look: 'wide', shapur: { x: 420 }, baranush: { x: 820 } }],
        ['He took Baranush along wherever he went, and he listened to what Baranush said.', 'هر جا می‌رفت برانوش را با خود می‌برد و به حرفش گوش می‌داد.', { look: [800, 620, 960], say: 'baranush', baranush: mix(talk, { x: 1060, tilt: -.1 }), shapur: { x: 660 } }]] },
      { set: ['river-shushtar'], props: [['fish', 1090, 690, 1, 1]], who: { shapur: ['shapur', 560, 925, 1.1, {}], baranush: ['baranush', 860, 930, 1.05, {}] }, lines: [
        ['One day they came to Shushtar, a city in the southwest of Iran. A wide river runs past it.', 'روزی به شهر شوشتر در جنوب غربی ایران رسیدند. رودی پهن از کنار این شهر می‌گذرد.', { look: 'wide' }],
        ['The poem says that not even a fish could cross it.', 'شاهنامه می‌گوید که ماهی هم نمی‌توانست از آن بگذرد.', { look: [980, 560, 900], show: 'fish' }],
        ['“If you are an engineer, build a bridge here,” said Shapur.', 'شاپور گفت: «اگر مهندسی می‌دانی، اینجا پلی بساز.»', { look: [720, 700, 820], say: 'shapur', shapur: mix(high), baranush: { flip: true } }],
        { v: ['که ما بازگردیم و آن پل به جای', 'بماند به دانایی رهنمای'], m: ['Use your knowledge and build a bridge that will still stand when we have gone home.', 'پلی بساز که وقتی ما به خانه بازگشتیم، به یاری دانایی سازنده‌اش بر جا بماند.'], c: { look: [800, 640, 1150], baranush: mix(heart), shapur: mix(talk, { far: null }) } }] },
      { set: ['river-half'], props: [['blocks', 1230, 930], ['blocks', 1400, 900]], who: { baranush: ['baranush', 560, 930, 1.06, { holdN: 'paper', near: [74, 40, 1] }], roman: ['roman', 860, 925, 1, { walk: 1, holdN: 'stone', near: [60, 60, 1] }], man3: ['man3', 1090, 935, 1, mix(L, { near: [70, 70, 1] })], elder: ['elder2', 380, 925, .98, {}] }, lines: [
        ['The king gave him gold from the treasury, and wise builders came from Rome to help.', 'شاه از گنج خود به او زر داد و سازندگان دانا از روم به یاری آمدند.', { look: 'wide', roman: { x: 980 } }],
        ['He also made him a promise. Once the bridge was finished, Baranush could go home happy and safe.', 'شاه به برانوش این قول را هم داد که پس از ساختن پل می‌تواند شاد و آسوده به خانه‌اش برگردد.', { look: ['baranush', 720], baranush: mix(high, { holdN: 'paper' }), roman: { x: 860, flip: true } }]] },
      { set: ['river-done'], fx: ['petals'], crowd: [['man2', 300, 540, .34], ['woman', 372, 540, .32], ['boy', 420, 540, .34], ['man', 640, 540, .34, L], ['elder', 760, 540, .34], ['woman2', 905, 540, .33, L], ['herder', 1080, 540, .34], ['noble', 1190, 540, .34, L]], who: { baranush: ['baranush', 640, 930, 1.08, mix(up)], man: ['farmer', 330, 925, 1, mix(up)], woman: ['woman', 470, 935, .97, {}] }, lines: [
        ['Baranush built the bridge, and now everyone could cross the river.', 'برانوش پل را ساخت و حالا همه می‌توانستند از رود بگذرند.', { look: [800, 580, 1250] }],
        ['Then he hurried home.', 'بعد شتابان به خانه‌اش رفت.', { look: [900, 660, 1100], baranush: mix(rest, { x: 1250, holdN: 'bag', near: [10, 96, 1] }) }],
        ['Shapur had kept his promise, and the man who had come as a prisoner left a bridge behind.', 'شاپور به قولش عمل کرد و مردی که او را به اسیری آورده بودند، پلی از خود به جا گذاشت.', { look: [800, 560, 1000], baranush: { x: 1720 } }]] },
      { set: HOME, who: {}, lines: [
        ['The story from the Shahnameh ends here. Now you go back to your own river.', 'داستان اینجا تمام شد. حالا به رود خودتان برمی‌گردید.', { paint: 'both', was: 'burnt', boat: 1 }],
        ['The old bridge has burned down. Your new bridge needs seven arches.', 'پل قدیمی سوخته است. پل تازهٔ شما هفت طاق لازم دارد.', { paint: 'all', was: 'burnt', boat: 1 }],
        ['Each arch stands for one way of making peace.', 'هر طاق نشانهٔ یکی از راه‌های آشتی است.', { paint: 'all', was: 'burnt', boat: 1 }],
        ['For each arch you first hear a story from the Shahnameh and learn what it shows.', 'برای هر طاق، اول داستانی از شاهنامه می‌شنوید و درس آن را می‌آموزید.', { paint: 'all', next: 1 }],
        ['Then you use what you have learned in an exercise at the river.', 'بعد آنچه را آموخته‌اید در تمرینی کنار رود به کار می‌برید.', { paint: 'all', next: 1 }],
        ['When you finish the exercise, the arch is built.', 'وقتی تمرین را به پایان ببرید، آن طاق ساخته می‌شود.', { paint: 'arch', next: 1 }]] }
    ] },

    /* ------------------------------------------------------------------ 1 Kaveh */
    { id: 'dig', title: ['The blacksmith who would not sign', 'آن آهنگر که گواهی نداد'], scenes: [
      { set: ['hall-zahhak'], who: { zahhak: ['zahhak', ...on(), mix(L, sit)], guard: ['guard2', 880, 880, 1, mix(L, { holdF: 'lance', far: [40, 74, -1] })], youth: ['youth', 560, 905, 1, mix(tied, sad, { tilt: .2 })], youth3: ['youth3', 410, 890, 1, mix(tied, sad, { tilt: .16 })], guard2: ['guard', 250, 885, 1, mix({ holdF: 'lance', far: [40, 74, -1] })] }, lines: [
        ['Before you build the first arch, hear a story from the Shahnameh.', 'پیش از ساختن نخستین طاق، داستانی از شاهنامه بشنوید.', { look: 'wide' }],
        ['It shows what can lie under the anger of a whole country.', 'این داستان نشان می‌دهد زیر خشم مردم یک کشور چه چیزی پنهان است.'],
        ['Long ago a king named Zahhak ruled the world, and everyone was afraid of him.', 'روزگاری پادشاهی به نام ضحاک بر جهان فرمان می‌راند و همه از او می‌ترسیدند.', { look: [900, 640, 1200], tag: 'zahhak' }],
        ['The devil had kissed his shoulders, and a black snake had grown from each kiss.', 'ابلیس بر شانه‌هایش بوسه زده بود و از جای هر بوسه ماری سیاه روییده بود.', { look: ['zahhak', 560] }],
        ['Every night two young men were killed to feed the snakes.', 'هر شب دو جوان را می‌کشتند تا خوراک مارها شوند.', { look: [500, 690, 760] }]] },
      { set: ['hall-zahhak'], who: { zahhak: ['zahhak', ...on(), mix(L, sit)], fereydun: ['fereydun', 250, 800, 1.06, { a: 0, holdN: 'mace', near: [98, 56, 1] }], elder: ['elder', 800, 905, 1.02, {}], elder2: ['elder2', 640, 915, 1.02, {}], noble: ['noble2', 480, 905, 1.02, {}] }, lines: [
        ['Then the king had a bad dream. A wise man told him what it meant: a man named Fereydun would bring him down.', 'سپس شاه خواب بدی دید. یک خردمند خوابش را تعبیر کرد و گفت که مردی به نام فریدون سرنگونش می‌کند.', { look: [800, 600, 1150], tag: 'fereydun', fereydun: { a: .8 }, zahhak: mix(grief) }],
        ['From then on Zahhak was afraid, and one day he wanted proof that everybody called him good.', 'از آن پس ضحاک همیشه می‌ترسید و روزی خواست مدرکی داشته باشد که نشان دهد همهٔ مردم او را شاه خوبی می‌دانند.', { look: ['zahhak', 700], fereydun: { a: 0 }, zahhak: mix(rest, point, { mood: 'angry', far: [104, 20, -1, 'point'] }) }],
        ['So he had a paper written. It said that the king had done nothing but good.', 'پس دستور داد نوشته‌ای آماده کنند. در آن آمده بود که شاه جز تخم نیکی نکاشته است.', { look: ['elder', 640], elder: { holdN: 'paper', near: [72, 34, 1] } }],
        ['The elders of the land signed it, because they were afraid too.', 'بزرگان کشور هم آن را از ترس گواهی کردند.', { look: [600, 690, 700], elder: { flip: true, mood: 'sad' }, elder2: { near: [92, 40, 1, 'fist'], holdN: 'seal', mood: 'sad' }, noble: { mood: 'sad', tilt: .2 } }]] },
      { set: ['hall-zahhak'], who: { zahhak: ['zahhak', ...on(), mix(L, sit)], elder: ['elder', 880, 905, 1, mix(L, sad)], elder2: ['elder2', 760, 885, .98, mix(L, sad)], son: ['son', 1290, 915, 1, { flip: true, a: 0 }], kaveh: ['kaveh', 60, 915, 1.08, mix(up, { mood: 'shout' })] }, lines: [
        ['Just then a man came in, crying for justice.', 'همان دم مردی وارد شد که فریاد دادخواهی می‌زد.', { look: [640, 650, 1050], kaveh: { x: 480 } }],
        ['“I am Kaveh the blacksmith,” he said. “You have taken my son for your snakes.”', 'گفت: «من کاوهٔ آهنگرم. پسرم را برای مارهایت گرفته‌ای.»', { look: ['kaveh', 660], tag: 'kaveh', say: 'kaveh', kaveh: mix(rest, point, { mood: 'angry' }) }],
        ['The king was astonished to hear such words, and he gave the son back.', 'شاه از شنیدن چنین سخنی شگفت‌زده شد و پسر را پس داد.', { look: [700, 680, 900], son: { a: 1, x: 640 }, kaveh: mix(rest, give, { mood: 'calm' }), zahhak: { lean: -.06 } }],
        ['Then he held out the paper and asked the father to sign it as well. It said that the king was good.', 'بعد نوشته را پیش آورد و از پدر خواست او هم گواهی کند که شاه نیک است.', { look: [960, 640, 900], say: 'zahhak', zahhak: { holdF: 'paper', far: [108, 20, -1] , lean: 0 }, kaveh: mix(rest) }]] },
      { set: ['hall-zahhak'], who: { zahhak: ['zahhak', ...on(1130), mix(L, sit)], elder: ['elder', 920, 905, 1, mix(L, sad)], elder2: ['elder2', 790, 885, .98, mix(L, sad)], son: ['son', 330, 905, 1, {}], kaveh: ['kaveh', 520, 920, 1.1, { holdN: 'paper', near: [72, 34, 1] }] }, lines: [
        ['Kaveh read it. His own son was safe now, but every night two others would still be killed.', 'کاوه نوشته را خواند. پسر خودش نجات یافته بود، ولی هر شب دو جوان دیگر کشته می‌شدند.', { look: [660, 680, 860] }],
        ['He turned to the elders and said: “You have all bowed to the king’s words.”', 'رو به بزرگان کرد و گفت: «شما دل به گفتار شاه سپرده‌اید.»', { look: ['kaveh', 640], say: 'kaveh', kaveh: { mood: 'angry', far: [120, -14, -1, 'point'] }, elder: { tilt: .25 }, elder2: { tilt: .2 } }],
        { v: ['نباشم بدین محضر اندر گوا', 'نه هرگز براندیشم از پادشا'], m: ['I will not be a witness to this paper, and I will never be afraid of the king.', 'من گواه این نوشته نمی‌شوم و هرگز از شاه نمی‌ترسم.'], c: { look: ['kaveh', 760], say: 'kaveh', kaveh: { mood: 'shout', far: [70, -96, -1, 'fist'] } } },
        ['He tore up the paper and trampled on it.', 'نوشته را درید و زیر پا انداخت.', { look: [640, 760, 700], kaveh: { mood: 'angry', holdN: null, near: [60, 70, 1, 'open'], far: [70, 60, -1, 'open'] }, show: 'torn', zahhak: { mood: 'angry' } }]], props: [['torn', 640, 935, 1, 1]] },
      { set: ['bazaar'], crowd: [['woman2', 200, 860, .86], ['man2', 330, 850, .9], ['noble2', 1330, 850, .9, L], ['woman', 1450, 865, .86, L]], who: { man: ['man', 470, 905, 1, {}], man3: ['man3', 1040, 905, 1, L], herder: ['herder', 1190, 925, 1, L], son: ['son', 610, 925, 1, {}], kaveh: ['kaveh', 780, 930, 1.12, {}] }, lines: [
        ['Outside in the market, people gathered around him.', 'وقتی کاوه بیرون رفت، مردم در بازار دورش جمع شدند.', { look: 'wide' }],
        ['He put his leather apron on the point of a spear, and it became their flag.', 'پیش‌بند چرمی‌اش را بر سر نیزه کرد و همان، پرچم مردم شد.', { look: [780, 640, 1000], kaveh: { as: 'kavehflag', holdF: 'banner', far: [44, 70, -1] } }],
        { v: ['همی بر خروشید و فریاد خواند', 'جهان را سراسر سوی داد خواند'], m: ['He shouted aloud and called the whole world to justice.', 'خروشید و همهٔ جهان را به دادخواهی فراخواند.'], c: { look: ['kaveh', 760], say: 'kaveh', kaveh: { mood: 'shout', near: [-44, -104, -1, 'fist'] }, man: mix(up, { mood: 'shout' }), man3: mix(up, { mood: 'shout' }), herder: mix(up), son: mix(up) } }] },
      { set: ['road-kite'], who: { fereydun: ['fereydun', 1230, 925, 1.1, mix(L, { holdN: 'mace', near: [60, 84, 1] })], kaveh: ['kavehflag', 330, 930, 1.12, { holdF: 'banner', far: [44, 70, -1] }], son: ['son', 180, 915, 1, {}], man: ['man', 40, 925, 1, {}], man3: ['man3', -90, 905, 1, {}], herder: ['herder', -220, 925, 1, {}] }, lines: [
        ['They followed the flag to Fereydun, the man the king had seen in his dream.', 'مردم در پی آن پرچم نزد فریدون رفتند، همان مردی که شاه در خواب دیده بود.', { look: 'wide', tag: 'fereydun', kaveh: { x: 860 }, son: { x: 650 }, man: { x: 510 }, man3: { x: 370 }, herder: { x: 230 } }],
        ['When Fereydun was a child, his mother Faranak had hidden him from Zahhak in the mountains.', 'وقتی فریدون کودک بود، مادرش فرانک او را از دست ضحاک در کوه پنهان کرده بود.', { look: [1180, 650, 720] }],
        ['Now Fereydun led the people against the tyrant.', 'حالا فریدون پیشاپیش مردم به جنگ ضحاک می‌رفت.', { look: 'wide', fereydun: { flip: false, near: [96, -70, 1, 'fist'] }, kaveh: { x: 930 }, man: mix(up), son: mix(up), man3: mix(up), herder: mix(up) }]] },
      { set: ['damavand'], who: { zahhak: ['zahhak', 770, 806, .86, mix(L, sit, sad, { near: [56, 40, 1, 'fist'], far: [40, 40, -1, 'fist'], chained: 1 })], fereydun: ['fereydun', 470, 925, 1.1, { holdN: 'mace', near: [100, 58, 1] }], kaveh: ['kavehflag', 290, 905, 1.02, { holdF: 'kaviani', far: [44, 70, -1] }] }, lines: [
        ['Fereydun defeated Zahhak, but he did not kill him.', 'فریدون ضحاک را شکست داد، ولی او را نکشت.', { look: [640, 640, 1100], tag: 'fereydun' }],
        ['He chained him deep inside Mount Damavand and became king himself.', 'او را در دل کوه دماوند به بند کشید و خودش پادشاه شد.', { look: [780, 480, 1300], fereydun: mix(rest, point) }]] },
      { set: ['street'], fx: ['stars'], who: { faranak: ['faranak', 430, 925, 1.06, { holdF: 'lantern', far: [70, 30, -1], holdN: 'bag', near: [20, 90, 1] }], child: ['boy', 655, 925, 1.05, mix(L, { a: 0 })], mother: ['woman2', 830, 900, .98, mix(L, { a: 0 })] }, lines: [
        ['The killing was over. But some people were still in need, and they hid how hard their days were.', 'کشتار تمام شد. ولی هنوز کسانی نیازمند بودند و سختی روزگارشان را پنهان می‌کردند.', { look: 'wide' }],
        ['When Faranak heard that her son Fereydun was king, she did not celebrate at once.', 'وقتی فرانک شنید که پسرش فریدون پادشاه شده است، بی‌درنگ جشن نگرفت.', { look: ['faranak', 700], tag: 'faranak' }],
        ['For a week she secretly gave her wealth to everyone in need, and she told nobody who they were.', 'یک هفته پنهانی مال خود را به همهٔ نیازمندان بخشید و رازشان را نگه داشت.', { look: [640, 690, 760], child: { a: 1 }, mother: mix(heart, { a: 1 }), faranak: { x: 450, holdN: 'bread', near: [104, 62, 1], holdF: null, far: null } }],
        { v: ['یکی هفته زین گونه بخشید چیز', 'چنان شد که درویش نشناخت نیز'], m: ['For a week she gave like this, until there was no poor person left that she knew of.', 'یک هفته این‌گونه بخشید، تا جایی که دیگر هیچ آدم تهیدستی نمی‌شناخت.'], c: { look: [760, 600, 1150], child: { holdN: 'bread', near: [40, 60, 1] }, faranak: { near: [44, 60, 1, 'open'], holdN: null } } }] },
      { set: ['hall-feast'], props: [['spread', 800, 925, 1.15]], who: { faranak: ['faranak', 1160, 880, 1.06, mix(L, give)], woman: ['woman', 330, 885, 1, mix(sit)], elder: ['elder', 520, 850, 1, mix(sit)], boy: ['boy', 700, 830, 1.05, mix(sit)], man: ['farmer', 900, 832, 1, mix(sit, L)] }, lines: [
        ['Only after that did she open her house for a feast.', 'تازه پس از آن، خانه‌اش را برای جشن گشود.', { look: 'wide' }],
        ['Zahhak’s paper had changed nothing, because the need and the fear were still there.', 'نوشتهٔ ضحاک چیزی را عوض نکرده بود، چون نیاز و ترس مردم سر جایش بود.', { look: [800, 640, 1300] }],
        ['Faranak did change something, because she saw what people needed.', 'ولی فرانک چیزی را عوض کرد، چون دید که مردم چه کم دارند.', { look: ['faranak', 860], faranak: { near: [92, 6, 1, 'open'] } }]] },
      { set: HOME, who: {}, lines: [
        ['The legend ends here. Now you go back to your own river.', 'داستان اینجا تمام شد. حالا به رود خودتان برمی‌گردید.', { paint: 'all', next: 1 }]] }
    ] },

    /* ------------------------------------------------------------------ 2 Iraj */
    { id: 'council', title: ['The brother who came without an army', 'آن برادر که بی‌سپاه آمد'], scenes: [
      { set: ['hall-fereydun'], who: { fereydun: ['oldfereydun', ...on(), mix(L, sit)], salm: ['salm', 380, 895, 1.05, {}], tur: ['tur', 570, 915, 1.05, {}], iraj: ['iraj', 780, 925, 1.03, {}] }, lines: [
        ['This story from the Shahnameh is about a decision, and about people who were not asked.', 'این داستان شاهنامه دربارهٔ یک تصمیم است و دربارهٔ کسانی که هیچ‌کس نظرشان را نپرسید.', { look: 'wide' }],
        ['King Fereydun had freed the world from a tyrant. When his three sons had grown up, he divided it among them.', 'شاه فریدون جهان را از دست ضحاک ستمگر نجات داده بود. وقتی سه پسرش بزرگ شدند، جهان را میانشان تقسیم کرد.', { look: [900, 640, 1250], tag: 'fereydun', fereydun: mix(talk) }],
        ['Salm received Rome and the west.', 'روم و سرزمین‌های غرب به پسر بزرگش سلم رسید.', { look: ['salm', 680], tag: 'salm' }],
        ['Tur received China and Turan, the land next to Iran.', 'توران و چین به پسر دومش تور رسید. توران همسایهٔ ایران بود.', { look: ['tur', 680], tag: 'tur' }],
        ['The youngest was Iraj, and he received Iran.', 'ایران به کوچک‌ترین پسرش ایرج رسید.', { look: [790, 640, 1240], tag: 'iraj', iraj: mix(heart) }]] },
      { set: ['tent-salm'], who: { salm: ['salm', 560, 910, 1.08, { holdN: 'letter', near: [70, 40, 1] }], tur: ['tur', 1010, 915, 1.08, mix(L)] }, lines: [
        ['Salm thought that this was unjust, and he brooded over it for a long time.', 'سلم این تقسیم را ناعادلانه می‌دانست و زمانی دراز از آن رنج برد.', { look: 'wide', salm: { mood: 'sad' } }],
        ['He sent his brother Tur a message: “Our father has given the best part of the world to our little brother.”', 'به برادرش تور پیام داد: «پدرمان بهترین بخش جهان را به برادر کوچکمان داده است.»', { look: ['salm', 680], say: 'salm', salm: { mood: 'angry' } }],
        ['Together they sent their father a threat.', 'دو برادر با هم برای پدر پیامی تهدیدآمیز فرستادند.', { look: [790, 670, 900], tur: { holdN: 'sword', near: [92, 66, 1], mood: 'angry' } }],
        ['“Take the crown from Iraj, or we will come with our armies.”', '«تاج را از سر ایرج بردار، وگرنه با سپاه می‌آییم.»', { look: [800, 670, 960], say: 'tur', tur: { mood: 'angry', far: [70, -80, -1, 'fist'] } }]] },
      { set: ['hall-fereydun'], props: [['cushions', 330, 850]], who: { fereydun: ['oldfereydun', ...on(), mix(L, sit, { holdF: 'letter', far: [74, 40, -1] })], elder: ['elder', 640, 890, 1, mix(sit)], elder2: ['elder2', 830, 930, 1, mix(sit)], noble: ['noble2', 560, 935, .98, mix(sit)] }, lines: [
        ['Fereydun answered that he had not decided it alone.', 'فریدون پاسخ داد که به‌تنهایی تصمیم نگرفته است.', { look: [950, 640, 1000], say: 'fereydun', fereydun: { near: [84, 24, 1, 'open'] } }],
        { v: ['یکی انجمن کردم از بخردان', 'ستاره‌شناسان و هم موبدان'], m: ['I gathered an assembly of the wise, with astrologers and priests as well.', 'انجمنی از خردمندان و ستاره‌شناسان و موبدان گرد آوردم.'], c: { look: [760, 700, 900], elder: mix(high), elder2: mix(talk) } },
        ['But the poem does not say that he had asked his sons.', 'ولی شاهنامه نمی‌گوید که نظر پسرانش را هم پرسیده باشد.', { look: [420, 760, 820], elder: { far: null } }]] },
      { set: ['meadow-spring'], fx: ['petals'], crowd: [['youth2', 330, 850, .92, { horse: 'gray', empty: 0 }]], who: { iraj: ['iraj', 660, 910, 1.05, {}], fereydun: ['oldfereydun', 1010, 915, 1.05, mix(L, { holdF: 'staff', far: [44, 74, -1] })] }, lines: [
        ['Iraj did not want to fight his brothers. He wanted to go and talk with them.', 'ایرج نمی‌خواست با برادرانش بجنگد. می‌خواست برود و با آن‌ها حرف بزند.', { look: 'wide' }],
        { v: ['نباید مرا تاج و تخت و کلاه', 'شوم پیش ایشان دوان بی‌سپاه'], m: ['I need no crown, no throne and no royal cap. I will run to them without an army.', 'تاج و تخت و کلاه شاهی نمی‌خواهم. بی‌سپاه و شتابان نزد آنان می‌روم.'], c: { look: ['iraj', 720], say: 'iraj', iraj: mix(heart) } },
        ['“Your brothers want war, and you want to feast with them,” said his father.', 'پدر گفت: «برادرانت جنگ می‌خواهند و تو می‌خواهی با آن‌ها سر یک سفره بنشینی.»', { look: ['fereydun', 720], say: 'fereydun', fereydun: { near: [80, 30, 1, 'open'], mood: 'sad' }, iraj: mix(rest) }],
        ['He gave him a letter and a few companions, and he let him go.', 'نامه‌ای به او داد، چند نفر را همراهش کرد و گذاشت برود.', { look: [800, 660, 1050], iraj: { x: 760, holdN: 'letter', near: [66, 44, 1] }, fereydun: { x: 960, near: [70, 30, 1, 'open'] } }]] },
      { set: ['camp-salm'], who: { guard: ['guard', 350, 905, 1, {}], guard2: ['guard2', 500, 930, 1, {}], iraj: ['iraj', 560, 910, 1.05, { horse: 'white', gait: 1 }], man: ['guard', 1010, 930, 1, L], salm: ['salm', 1270, 895, 1.06, mix(L, angry)] }, lines: [
        ['When Iraj arrived, his brothers’ soldiers could not take their eyes off him.', 'وقتی ایرج رسید، سربازان برادرانش چشم از او برنمی‌داشتند.', { look: 'wide', tag: 'iraj', iraj: { x: 740 } }],
        ['They whispered that he was the one who should be king.', 'زیر لب می‌گفتند که او سزاوار پادشاهی است.', { look: [470, 690, 700], say: 'guard2', iraj: { gait: 0 }, guard: { tilt: -.1 }, guard2: { flip: true, near: [40, -10, 1, 'open'] } }],
        ['Salm noticed this, and now he was afraid as well as angry.', 'سلم این را فهمید و ترس هم به خشمش افزوده شد.', { look: [980, 660, 1210], tag: 'salm', salm: { mood: 'sad', near: [52, 10, 1, 'open'] } }],
        ['If his own army loved Iraj, Salm could lose his throne.', 'اگر سپاه خودش ایرج را می‌خواست، سلم تخت خود را از دست می‌داد.']] },
      { set: ['tent-red'], who: { iraj: ['iraj', 600, 915, 1.05, {}], tur: ['tur', 1040, 915, 1.08, L], salm: ['salm', 1230, 895, 1.05, L] }, props: [['chair', 820, 850]], lines: [
        ['The next morning the two brothers came to Iraj’s tent.', 'بامداد روز بعد، دو برادر به خیمهٔ ایرج آمدند.', { look: 'wide' }],
        ['“I am older. Why do you wear the crown?” shouted Tur.', 'تور فریاد زد: «من بزرگ‌ترم. چرا تاج بر سر توست؟»', { look: ['tur', 700], say: 'tur', tur: mix(point, { mood: 'angry' }) }],
        ['Iraj took off his crown and offered him everything.', 'ایرج تاج را از سر برداشت و همه چیز را به او پیشکش کرد.', { look: ['iraj', 700], iraj: { as: 'irajbare', holdN: 'crown', near: [92, 30, 1], far: [94, 40, -1, 'open'] } }],
        { v: ['سپردم شما را کلاه و نگین', 'بدین روی با من مدارید کین'], m: ['I give you the crown and the ring. Do not hate me because of them.', 'تاج و نگین را به شما سپردم. به خاطر آن‌ها از من کینه نداشته باشید.'], c: { look: [800, 670, 860], say: 'iraj', iraj: { pose: 'kneel', x: 640 } } }] },
      { set: ['tent-dark'], props: [['chairdown', 800, 905], ['crowndown', 1010, 915]], who: {}, lines: [
        ['Even that was not enough.', 'ولی این هم کافی نبود.', { look: [860, 680, 1200] }],
        ['Tur struck him with a golden chair, and Iraj never came home.', 'برادرش تور با کرسی زرین بر سر ایرج کوفت و ایرج هرگز به خانه برنگشت.', { look: [880, 800, 640] }]] },
      { set: ['road-dusk'], fx: ['dust'], props: [['bluethrone', 1130, 900, .86]], who: { fereydun: ['oldfereydun', 960, 925, 1.05, mix(L, { near: [84, -20, 1, 'open'] })], man2: ['man2', 1330, 925, 1, mix(L, { holdN: 'cup', near: [70, 40, 1] })], rider: ['youth2', 180, 905, 1.02, { horse: 'dun', gait: 1, mood: 'sad', tilt: .24, a: 0 }] }, lines: [
        ['His father was waiting for him with a turquoise throne, with wine and music.', 'پدر با تخت فیروزه‌ای و می و ساز چشم‌به‌راه او بود.', { look: [1050, 660, 1050], tag: 'fereydun' }],
        ['A single rider came out of the dust, and he was weeping. He brought the news that Iraj was dead.', 'از میان گرد و غبار، یک سوار تنها پیدا شد که می‌گریست. او خبر مرگ ایرج را آورده بود.', { look: [640, 660, 1000], rider: { a: 1, x: 470 }, fereydun: { mood: 'sad', near: null } }],
        ['Iraj was kind and brave, but he carried the peace alone.', 'ایرج مهربان و دلیر بود، ولی بار آشتی را تنها می‌کشید.', { look: 'wide' }],
        ['His brothers could break it, because they had no part in it.', 'برادرانش توانستند آشتی را به هم بزنند، چون خودشان در آن سهمی نداشتند.', { look: [980, 660, 1050], fereydun: mix(grief) }]] },
      { set: HOME, who: {}, lines: [
        ['The legend ends here. Now you go back to your own river.', 'داستان اینجا تمام شد. حالا به رود خودتان برمی‌گردید.', { paint: 'all', next: 1 }]] }
    ] },

    /* ------------------------------------------------------------------ 3 Goudarz */
    { id: 'kite', title: ['The old man who went to both sides', 'پیرمردی که نزد هر دو طرف رفت'], scenes: [
      { set: ['field-castle'], who: { guard: ['guard', 280, 905, 1, mix(sad)], sohrab: ['sohrab', 960, 915, 1.08, { flip: true, horse: 'gray', holdF: 'lance', far: [60, 40, -1] }] }, lines: [
        ['This story from the Shahnameh is about a quarrel, and about the man whom both sides would listen to.', 'این داستان شاهنامه دربارهٔ یک قهر است و دربارهٔ مردی که هر دو طرف به حرفش گوش می‌دادند.', { look: 'wide' }],
        ['In the Shahnameh, Iran and Turan are two neighboring kingdoms, and they are often at war.', 'در شاهنامه، ایران و توران دو پادشاهی همسایه‌اند و بارها با هم می‌جنگند.'],
        ['One year an army came from Turan with a very young champion named Sohrab.', 'یک سال، سپاه توران با یک پهلوان بسیار جوان به نام سهراب به ایران آمد.', { look: ['sohrab', 860], tag: 'sohrab' }],
        ['Nobody in Iran could stand against him.', 'در ایران کسی هماورد او نبود.', { look: [560, 660, 1050], guard: { tilt: .2, x: 240 } }]] },
      { set: ['meadow-gazelle'], fx: ['petals'], props: [['spread', 700, 935, .95]], who: { rakhsh: ['rostam', 270, 880, 1, { horse: 'rakhsh', empty: 1 }], rostam: ['rostam', 700, 865, 1.02, mix(sit, { holdN: 'cup', near: [66, 0, 1] })], giv: ['giv', 1120, 915, 1.05, mix(L, { holdN: 'letter', near: [80, 40, 1] })] }, lines: [
        ['The king of Iran was called Kavus. He sent for Rostam, the greatest fighter in the land.', 'شاه ایران کاووس نام داشت. او در پی رستم فرستاد که بزرگ‌ترین پهلوان ایران بود.', { look: ['rostam', 780], tag: 'rostam' }],
        ['The knight Giv brought him a letter. It said that he should come at once.', 'گیو پهلوان نامهٔ شاه را برایش برد. در نامه نوشته بود که بی‌درنگ بیاید.', { look: [900, 670, 950], tag: 'giv', giv: { x: 1010 } }],
        ['But Rostam did not see the danger, and he feasted for three days.', 'ولی رستم خطر را جدی نگرفت و سه روز بزم برپا کرد.', { look: 'wide', rostam: { mood: 'talk', near: [96, -34, 1] }, giv: { mood: 'sad' } }]] },
      { set: ['hall-kavus'], who: { kavus: ['kavus', 1080, 885, 1.1, L], rostam: ['rostam', 620, 920, 1.05, {}], noble: ['noble', 330, 895, 1, {}], goudarz: ['goudarz', 200, 915, 1, {}] }, lines: [
        ['When he came at last, the king was burning with anger.', 'وقتی سرانجام آمد، شاه از خشم می‌سوخت.', { look: 'wide', tag: 'kavus', kavus: { mood: 'angry' } }],
        ['“Take him away and hang him!” he shouted.', 'فریاد زد: «او را ببرید و دار بزنید!»', { look: ['kavus', 700], say: 'kavus', kavus: mix(point, { mood: 'shout' }), noble: mix(grief) }],
        ['“You will not see me in Iran again,” said Rostam, and he rode away.', 'رستم گفت: «دیگر مرا در ایران نمی‌بینید» و سوار شد و رفت.', { look: ['rostam', 760], say: 'rostam', rostam: { mood: 'angry', near: [40, 60, 1, 'fist'] } }],
        ['The strongest man was gone on the worst possible day.', 'نیرومندترین مرد ایران در بدترین روز رفته بود.', { look: [620, 670, 1150], rostam: { flip: true, x: -260 }, goudarz: { mood: 'sad' } }]] },
      { set: ['camp-council'], who: { goudarz: ['goudarz', 940, 915, 1.06, mix(L, { holdF: 'staff', far: [44, 74, -1] })], giv: ['giv', 640, 915, 1.04, {}], noble: ['noble', 490, 900, 1, {}], noble2: ['noble2', 340, 915, 1, {}] }, lines: [
        ['Goudarz was an old and respected man, and the king would listen to him. So the nobles turned to Goudarz.', 'گودرز پیرمردی بود که همه به او احترام می‌گذاشتند و شاه هم به حرفش گوش می‌داد. پس بزرگان نزد گودرز رفتند و از او کمک خواستند.', { look: 'wide', tag: 'goudarz' }],
        { v: ['به گودرز گفتند کاین کار تست', 'شکسته به دست تو گردد درست'], m: ['They said to Goudarz: this is work for you. What is broken becomes whole in your hands.', 'به گودرز گفتند که این کار، کار توست و هر چه شکسته است به دست تو درست می‌شود.'], c: { look: [780, 670, 860], say: 'giv', giv: mix(give), goudarz: { near: [52, 34, 1, 'open'] } } }] },
      { set: ['hall-kavus'], who: { kavus: ['kavus', ...on(), mix(L, sit, angry)], goudarz: ['goudarz', 720, 925, 1.08, { holdF: 'staff', far: [44, 74, -1] }] }, lines: [
        ['Goudarz went to the king first.', 'گودرز ابتدا نزد شاه رفت.', { look: 'wide' }],
        ['“What has Rostam done, that you speak of hanging him?” he asked.', 'پرسید: «رستم چه کرده است که از دار سخن می‌گویی؟»', { look: ['goudarz', 720], say: 'goudarz', goudarz: { near: [84, 24, 1, 'open'] } }],
        ['“It is not wise to insult the one man who can help.”', '«خردمندانه نیست تنها کسی را برنجانی که می‌تواند ما را یاری کند.»', { look: [920, 660, 900], say: 'goudarz', goudarz: { near: [104, -26, 1, 'point'] } }],
        ['The king listened, and he was sorry for his words.', 'شاه گوش داد و از گفته‌اش پشیمان شد.', { look: ['kavus', 700], kavus: { mood: 'sad', near: [52, 34, 1, 'open'], tilt: .14 }, goudarz: { near: null } }]] },
      { set: ['road-kite'], who: { rostam: ['rostam', 1050, 905, 1.02, { horse: 'rakhsh', gait: 1 }], goudarz: ['goudarz', 160, 925, 1.02, { horse: 'white', gait: 2 }] }, lines: [
        ['Only then did Goudarz ride after Rostam.', 'تازه آن وقت گودرز در پی رستم تاخت.', { look: 'wide', goudarz: { x: 560 }, rostam: { x: 1130 } }],
        ['He showed him respect, he told him that the king was sorry, and he spoke of the people.', 'به او احترام گذاشت، از پشیمانی شاه گفت و از مردم یاد کرد.', { look: [820, 640, 900], say: 'goudarz', goudarz: { x: 640, gait: 0, near: [92, 10, 1, 'open'] }, rostam: { gait: 0, mood: 'angry' } }],
        { v: ['تهمتن گر آزرده گردد ز شاه', 'هم ایرانیان را نباشد گناه'], m: ['If Rostam has been hurt by the king, the people of Iran are not to blame.', 'اگر رستم از شاه رنجیده باشد، گناه مردم ایران نیست.'], c: { look: ['goudarz', 800], say: 'goudarz', goudarz: mix(heart) } },
        ['At last Goudarz asked him to come back, but Rostam still said no.', 'سرانجام گودرز از او خواست که برگردد، ولی رستم باز هم نپذیرفت.', { look: [900, 640, 900], rostam: { near: [96, 0, 1, 'open'], mood: 'sad' } }],
        ['“Then people will think that you are afraid of that young man,” said Goudarz.', 'گودرز گفت: «پس مردم گمان می‌کنند که از آن پهلوان جوان ترسیده‌ای.»', { look: ['goudarz', 760], say: 'goudarz', goudarz: { near: [94, 20, 1, 'open'] } }],
        ['At that, Rostam turned his horse around.', 'با این سخن، رستم اسبش را برگرداند.', { look: ['rostam', 860], rostam: { flip: true, near: null, mood: 'calm' }, goudarz: { near: null } }]] },
      { set: ['hall-kavus'], who: { kavus: ['kavus', 1000, 910, 1.1, mix(L)], rostam: ['rostam', 700, 925, 1.05, {}], goudarz: ['goudarz', 420, 905, 1.02, {}] }, lines: [
        ['The king rose from his throne and asked Rostam to forgive him.', 'شاه از تخت برخاست و از رستم پوزش خواست.', { look: [850, 660, 960], say: 'kavus', kavus: mix(heart, { lean: .1, tilt: .16 }) }],
        ['The two men made peace, and neither of them had lost his honor.', 'آن دو با هم آشتی کردند و آبروی هیچ‌کدام نرفت.', { look: 'wide', rostam: mix(give), kavus: mix(give, { lean: 0, tilt: 0 }) }]] },
      { set: ['field-dusk'], props: [['helmdown', 760, 935, 1, 1]], who: { sohrab: ['sohrab', 600, 915, 1.05, {}], rostam: ['rostam', 1000, 920, 1.05, L] }, lines: [
        ['But this story has a bitter second half. Rostam and Sohrab met on the battlefield.', 'ولی این داستان نیمهٔ تلخی هم دارد. رستم و سهراب در میدان نبرد روبه‌رو شدند.', { look: 'wide' }],
        ['Sohrab was Rostam’s son, but he had grown up with his mother and had never seen his father. Now he was looking for him, and nobody would tell him which man it was.', 'سهراب پسر رستم بود، ولی نزد مادرش بزرگ شده و پدر را هرگز ندیده بود. حالا دنبالش می‌گشت و هیچ‌کس رستم را نشانش نمی‌داد.', { look: ['sohrab', 760], tag: 'sohrab' }],
        ['He asked his opponent: “Are you Rostam?”', 'از هماوردش پرسید: «آیا تو رستمی؟»', { look: ['sohrab', 700], say: 'sohrab', sohrab: mix(heart) }],
        ['Rostam answered: “No, I am not Rostam.”', 'رستم گفت: «نه، من رستم نیستم.»', { look: ['rostam', 700], say: 'rostam', rostam: { near: [90, 20, 1, 'open'] } }],
        ['They fought, and Rostam gave Sohrab a deadly wound. Only then did he learn that the young champion was his own son.', 'آن دو جنگیدند و رستم زخم کشنده‌ای به سهراب زد. تازه آن وقت فهمید که آن پهلوان جوان پسر خودش است.', { look: [900, 760, 800], sohrab: { a: 0 }, show: 'helmdown', rostam: mix(rest, grief, { pose: 'kneel' }) }],
        ['Goudarz ended a quarrel with words that were respectful and true.', 'گودرز با سخنی محترمانه و راست، یک قهر را به آشتی رساند.', { look: 'wide' }],
        ['One untrue word cost Sohrab his life.', 'یک سخن ناراست جان سهراب را گرفت.', { look: [890, 780, 760] }]] },
      { set: HOME, who: {}, lines: [
        ['The legend ends here. Now you go back to your own river.', 'داستان اینجا تمام شد. حالا به رود خودتان برمی‌گردید.', { paint: 'all', next: 1 }]] }
    ] },

    /* ------------------------------------------------------------------ 4 the golden chair */
    { id: 'level', title: ['The seat on the left', 'جایی در سمت چپ'], scenes: [
      { set: ['hall-goshtasp'], who: { goshtasp: ['goshtasp', ...on(), mix(L, sit)], esfandiyar: ['esfandiyar', 640, 920, 1.08, {}] }, lines: [
        ['This story from the Shahnameh is about two great men, and about a place to sit.', 'این داستان شاهنامه دربارهٔ دو پهلوان بزرگ است و دربارهٔ جایی برای نشستن.', { look: 'wide' }],
        ['Esfandiyar was a prince of Iran and a famous fighter.', 'اسفندیار شاهزادهٔ ایران و پهلوان نام‌آوری بود.', { look: ['esfandiyar', 780], tag: 'esfandiyar' }],
        ['His father Goshtasp was the king. He had promised Esfandiyar the crown, but he kept putting it off.', 'پدرش گشتاسپ شاه بود. قول داده بود که تاج را به پسرش بدهد، ولی هر بار این کار را عقب می‌انداخت.', { look: [900, 650, 1000], tag: 'goshtasp', goshtasp: { holdN: 'crown', near: [84, 10, 1] }, esfandiyar: { near: [92, 20, 1, 'open'] } }],
        ['The greatest hero of Iran was old Rostam. He had fought for its kings all his life.', 'بزرگ‌ترین پهلوان ایران رستم پیر بود. او همهٔ عمر برای شاهان ایران جنگیده بود.'],
        ['This time the king told his son: “Bring me old Rostam in chains, and the crown is yours.”', 'این بار شاه به پسرش گفت: «رستم پیر را دست‌بسته بیاور تا تاج از آنِ تو باشد.»', { look: ['goshtasp', 700], say: 'goshtasp', goshtasp: { holdN: 'crown', near: [40, 40, 1], holdF: 'chain', far: [100, 0, -1] } }],
        ['An astrologer had told the king that his son would die at Rostam’s hands.', 'یک ستاره‌شناس به شاه گفته بود که پسرش به دست رستم کشته می‌شود.'],
        ['The king sent him all the same, because he did not want to give up his crown.', 'با این همه، شاه او را فرستاد، چون نمی‌خواست تاجش را به او بدهد.'],
        ['The prince did not know that. He knew that the order was wrong, but he went.', 'شاهزاده از این خبر نداشت. می‌دانست که این فرمان نادرست است، ولی رفت.', { look: [640, 670, 900], esfandiyar: { holdN: 'chain', near: [44, 70, 1], mood: 'sad', tilt: .15 }, goshtasp: { holdF: null, far: null } }]] },
      { set: ['river-hirmand'], props: [['smalltent', 1370, 860]], who: { esfandiyar: ['esfandiyar', 1060, 925, 1.06, L], rostam: ['rostamplain', 180, 930, 1.04, {}] }, lines: [
        ['He made camp by the river Hirmand, near Rostam’s home.', 'کنار رود هیرمند و نزدیک خانهٔ رستم خیمه زد.', { look: 'wide' }],
        ['Rostam came to meet him without armor and without a weapon.', 'رستم بی‌زره و بی‌سلاح به دیدار شاهزاده آمد.', { look: [640, 680, 1000], tag: 'rostam', rostam: { x: 700 } }],
        ['The two men embraced.', 'دو مرد یکدیگر را در آغوش گرفتند.', { look: [840, 670, 720], rostam: { x: 790, near: [100, 20, 1, 'open'], far: [90, 0, -1, 'open'] }, esfandiyar: { x: 900, near: [96, 10, 1, 'open'], far: [80, 20, -1, 'open'] } }],
        ['“Be my guest,” said Rostam, “and I will do whatever you ask.”', 'رستم گفت: «مهمان من باش. هر چه بخواهی می‌کنم.»', { look: ['rostam', 760], say: 'rostam', rostam: mix(rest, heart, { x: 690 }), esfandiyar: mix(rest, { x: 1000 }) }],
        { v: ['مگر بند کز بند عاری بود', 'شکستی بود زشت کاری بود'], m: ['I will do anything except go in chains. That would be a disgrace, a defeat and an ugly deed.', 'هر چه بخواهی می‌پذیرم، ولی دست‌بسته نمی‌آیم. این کار ننگ است، شکست است و زشت است.'], c: { look: [850, 660, 860], say: 'rostam', rostam: mix(give), esfandiyar: { holdN: 'chain', near: [60, 50, 1] } } },
        ['If he walked in chains now, everyone would think that his whole life had been worth nothing.', 'اگر حالا دست‌بسته می‌رفت، همه گمان می‌کردند که سراسر عمرش بی‌ارزش بوده است.']] },
      { set: ['road-zal'], who: { rostam: ['rostamplain', 480, 920, 1.06, {}], zal: ['zal', 290, 905, 1, { holdF: 'staff', far: [44, 74, -1] }] }, lines: [
        ['Rostam and the prince agreed to eat together that same day.', 'رستم و شاهزاده قرار گذاشتند که همان روز با هم غذا بخورند.', { look: [560, 670, 900] }],
        ['Rostam went home and waited for the invitation, but it never came.', 'رستم به خانه رفت و چشم‌به‌راه دعوت ماند، ولی دعوتی نرسید.', { look: 'wide', tag: 'zal', rostam: { far: [58, -44, -1, 'open'], x: 560 } }]] },
      { set: ['tent-esfandiyar'], props: [['stool', 1400, 905], ['chair', 700, 905, 1, 1, 800]], who: { esfandiyar: ['esfandiyar', ...on(1150), mix(L, sit)], bahman: ['bahman', 900, 880, .98, L], rostam: ['rostamplain', 330, 925, 1.06, {}] }, lines: [
        ['So he went to the prince’s tent on his own.', 'پس خودش به خیمهٔ شاهزاده رفت.', { look: 'wide', rostam: { x: 600 } }],
        ['Esfandiyar showed him a seat on his left. But the place of honor was on the right.', 'اسفندیار جایی در سمت چپ خود نشانش داد. ولی جای بزرگان در سمت راست بود.', { look: [1040, 670, 1100], say: 'esfandiyar', esfandiyar: { flip: false, far: [104, 34, -1, 'point'] } }],
        { v: ['جهاندیده گفت این نه جای منست', 'بجایی نشینم که رای منست'], m: ['Rostam, who had seen much of the world, said: this is not my place. I will sit where I see fit.', 'رستم جهان‌دیده گفت: این جای من نیست. جایی می‌نشینم که خودم درست بدانم.'], c: { look: ['rostam', 740], say: 'rostam', rostam: { mood: 'angry', near: [92, 10, 1, 'open'] }, esfandiyar: { flip: true, far: null }, bahman: { x: 1330 } } },
        ['At last a golden chair was brought, and Rostam sat down in anger.', 'سرانجام کرسی زرینی آوردند و رستم خشمگین نشست.', { look: [860, 680, 960], show: 'chair', rostam: { x: 700, y: 812, pose: 'sit', holdN: 'citron', near: [64, 20, 1], jump: 1 } }]] },
      { set: ['tent-esfandiyar'], props: [['chair', 700, 905, 1, 0, 800]], who: { esfandiyar: ['esfandiyar', ...on(1150), mix(L, sit, angry)], rostam: ['rostamplain', 700, 812, 1.06, mix(sit, angry, { holdN: 'citron', near: [64, 20, 1] })], zal: ['zal', 330, 700, .96, { a: 0 }] }, lines: [
        ['Then the insults began.', 'بعد توهین‌ها آغاز شد.', { look: [920, 640, 900] }],
        ['The prince mocked white-haired Zal, who was Rostam’s father.', 'شاهزاده به زال توهین کرد که پدر سپیدموی رستم بود.', { look: [740, 620, 1100], tag: 'zal', say: 'esfandiyar', esfandiyar: mix(point, { mood: 'angry' }), zal: { a: .6 } }],
        ['With every sentence, peace moved further away.', 'با هر جمله، آشتی دورتر می‌شد.', { look: [920, 650, 1150], zal: { a: 0 }, rostam: { mood: 'shout', far: [90, -40, -1, 'fist'] } }]] },
      { set: ['field-simorgh'], who: { rostam: ['rostam', 430, 915, 1.02, { horse: 'rakhsh' }], esfandiyar: ['esfandiyar', 1150, 915, 1.04, mix(L, { horse: 'black', holdF: 'lance', far: [60, 40, -1] })] }, lines: [
        ['In the end they fought, and people died on both sides.', 'سرانجام جنگیدند و از هر دو سو کسانی کشته شدند.', { look: 'wide' }],
        ['Rostam himself was wounded. At night the Simorgh came to him and healed him.', 'خود رستم هم زخمی شد. شب، سیمرغ نزد او آمد و زخم‌هایش را درمان کرد.', { look: [700, 470, 1050], show: 'simorgh' }],
        ['This wise bird had raised his father. She told Rostam to plead for peace once more.', 'این پرندهٔ دانا روزگاری پدر رستم را بزرگ کرده بود. سیمرغ به رستم گفت که یک بار دیگر آشتی بخواهد.'],
        ['In the morning Rostam begged for peace, but the prince refused.', 'بامداد، رستم خواهش کرد که آشتی کنند، ولی شاهزاده نپذیرفت.', { look: [780, 650, 1080], say: 'rostam', rostam: mix(give, { mood: 'sad' }), esfandiyar: { mood: 'angry', near: [96, 0, 1, 'open'] } }],
        ['Ordinary weapons could not wound the prince. So Rostam shot the one arrow that the Simorgh had shown him, and it struck the prince.', 'سلاح‌های معمولی بر تن شاهزاده اثر نداشت. پس رستم همان تیری را رها کرد که سیمرغ نشانش داده بود و آن تیر به شاهزاده خورد.', { look: ['rostam', 820], rostam: mix(rest, { holdF: 'bow', far: [108, -20, -1], holdN: 'arrow', near: [94, 26, 1, 'fist'] }) }]], props: [['simorgh', 770, 322, .78, 1]] },
      { set: ['field-end'], props: [['bowdown', 1180, 945]], who: { esfandiyar: ['esfandiyar', 740, 915, 1.05, mix(sit, sad, { lean: -.1, near: [40, 40, 1, 'open'] })], bahman: ['bahman', 560, 905, 1, mix(grief)], rostam: ['rostam', 1010, 920, 1.04, mix(L, kneel, sad)] }, lines: [
        ['The dying prince did not blame Rostam.', 'شاهزاده در دم مرگ، رستم را گناهکار ندانست.', { look: [830, 720, 1000] }],
        { v: ['بهانه تو بودی پدر بد زمان', 'نه رستم نه سیمرغ و تیر و کمان'], m: ['Rostam, you only seemed to be the cause of my death. The real cause was my father, not you, not the Simorgh, and not the bow and arrow.', 'رستم، تو بهانه بودی. مرگ من از پدرم بود، نه از تو و سیمرغ و تیر و کمان.'], c: { look: ['esfandiyar', 720], say: 'esfandiyar', esfandiyar: { near: [80, 24, 1, 'open'] } } },
        ['He asked Rostam to raise his son Bahman, and Rostam gave his word.', 'اسفندیار پسرش بهمن را به رستم سپرد و رستم قول داد که او را بزرگ کند.', { look: [800, 700, 900], tag: 'bahman', rostam: mix(heart), bahman: mix(rest, { x: 590 }) }],
        ['The fight was not about a chair.', 'جنگ بر سر یک کرسی نبود.', { look: 'wide' }],
        ['But that seat on the left told Rostam that he was not received as an equal.', 'ولی رستم از آن جای سمت چپ فهمید که اسفندیار او را با خود برابر نمی‌داند.', { look: ['rostam', 820] }]] },
      { set: HOME, who: {}, lines: [
        ['The legend ends here. Now you go back to your own river.', 'داستان اینجا تمام شد. حالا به رود خودتان برمی‌گردید.', { paint: 'all', next: 1 }]] }
    ] },

    /* ------------------------------------------------------------------ 5 the drop of blood */
    { id: 'key', title: ['The oath and the friend', 'سوگند و دوستی'], scenes: [
      { set: ['meadow-tulips'], props: [['tulips', 700, 915], ['crowndown', 700, 935]], who: { horse: ['siavash', 1050, 915, 1.05, { horse: 'black', flip: true, empty: 1 }] }, lines: [
        ['This story from the Shahnameh is about two people who are both right.', 'این داستان شاهنامه دربارهٔ دو نفر است که هر دو حق دارند.', { look: 'wide' }],
        ['Iran and Turan were neighboring kingdoms, and they were often at war.', 'ایران و توران دو پادشاهی همسایه بودند و بارها با هم می‌جنگیدند.'],
        ['Siavash was a prince of Iran. After a quarrel with his father he had found shelter in Turan, and there he was killed.', 'سیاوش شاهزادهٔ ایران بود. پس از اختلاف با پدرش به توران پناه برده بود و همان‌جا کشته شد.', { look: [860, 700, 1150] }]] },
      { set: ['hall-turan-night'], who: { afrasiyab: ['afrasiyab', ...on(), mix(L, sit, angry)], farangis: ['farangis', 620, 920, 1.05, mix(kneel, sad, heart)], piran: ['piran', -220, 910, 1.06, {}] }, lines: [
        ['The king of Turan was called Afrasiyab. His daughter Farangis was the wife of Siavash, and she was expecting a child.', 'شاه توران افراسیاب نام داشت. دخترش فرنگیس همسر سیاوش بود و فرزندی در راه داشت.', { look: [860, 670, 1100], tag: 'farangis' }],
        ['The king himself had ordered the death of Siavash, because he believed the lies that were told about him.', 'خود شاه فرمان کشتن سیاوش را داده بود، چون دروغ‌هایی را که دربارهٔ او می‌گفتند باور کرده بود.', { look: ['afrasiyab', 700], tag: 'afrasiyab' }],
        ['He was afraid that a son of Siavash would take revenge one day, so he did not want the child to live.', 'می‌ترسید که فرزند سیاوش روزی انتقام بگیرد و نمی‌خواست این کودک زنده بماند.'],
        ['Piran was the king’s own commander, but he rode two days and two nights to save Farangis.', 'مردی به نام پیران، سپهسالار خود شاه بود، ولی دو روز و دو شب تاخت تا فرنگیس را نجات دهد.', { look: [700, 670, 980], tag: 'piran', piran: { x: 820, near: [96, 10, 1, 'open'] }, afrasiyab: { mood: 'calm', near: [52, 30, 1, 'open'] } }]] },
      { set: ['meadow-flock'], fx: ['petals'], who: { herder: ['herder', 440, 900, 1, { holdF: 'staff', far: [44, 74, -1] }], boy: ['boy', 660, 915, 1.08, {}], piran: ['piranhome', 930, 920, 1.05, mix(L, kneel)] }, lines: [
        ['The child of Farangis was a boy named Kay Khosrow.', 'فرزند فرنگیس پسری بود به نام کیخسرو.', { look: ['boy', 800], tag: 'boy' }],
        ['He grew up among shepherds, and Piran watched over him.', 'کیخسرو میان شبانان بزرگ شد و پیران مراقبش بود.', { look: 'wide', piran: { near: [96, 20, 1, 'open'] } }],
        ['When the king wanted to test the boy, Piran taught him to answer like a fool, and that saved his life.', 'وقتی شاه خواست کیخسرو را بیازماید، پیران به او یاد داد که مانند نادانان پاسخ بدهد و این کار جانش را نجات داد.', { look: [800, 720, 740], say: 'piran', piran: { near: [92, -4, 1, 'point'] }, boy: { tilt: .2, near: [66, -30, 1, 'open'] } }]] },
      { set: ['snow'], fx: ['snow'], who: { giv: ['giv', 380, 915, 1.04, { horse: 'bay', gait: 1 }] }, lines: [
        ['The boy was also an heir to the throne of Iran. The knight Giv set out from Iran to find him.', 'این پسر وارث تاج ایران هم بود. گیو پهلوان از ایران در پی او رفت.', { look: ['giv', 900], tag: 'giv', giv: { x: 640 } }],
        ['He searched for seven years.', 'هفت سال جست‌وجو کرد.', { look: 'wide', giv: { x: 900, tilt: .16 } }]] },
      { set: ['river-jeyhun'], who: { giv: ['giv', 200, 935, 1, { horse: 'bay', gait: 2 }], farangis: ['farangis', 540, 915, .98, { horse: 'gray', gait: 2 }], khosrow: ['khosrow', 880, 930, 1.02, { horse: 'black', gait: 2 }] }, lines: [
        ['At last Giv found young Kay Khosrow, and they fled toward Iran together with Farangis.', 'گیو سرانجام کیخسرو را یافت و هر دو همراه فرنگیس به سوی ایران گریختند.', { look: 'wide', tag: 'khosrow', giv: { x: 420 }, farangis: { x: 780 }, khosrow: { x: 1140 } }]] },
      { set: ['field-chase'], fx: ['dust'], who: { r1: ['guard2', -120, 860, .9, { horse: 'dun', gait: 2, holdF: 'lance', far: [60, 40, -1] }], r2: ['guard', 60, 900, .95, { horse: 'bay', gait: 2, holdF: 'lance', far: [60, 40, -1] }], piran: ['piran', 330, 925, 1.04, { horse: 'gray', gait: 2 }], giv: ['giv', 1280, 920, 1.04, { horse: 'bay', flip: true, a: 0 }] }, lines: [
        ['Piran was still a commander of Turan, and now he had to hunt the boy he had saved.', 'پیران هنوز سپهسالار توران بود و حالا باید همان پسری را دنبال می‌کرد که خودش نجات داده بود.', { look: 'wide', tag: 'piran', piran: { x: 620 }, r1: { x: 130 }, r2: { x: 330 } }],
        ['He came with a thousand riders.', 'با هزار سوار آمد.', { look: 'wide', piran: { x: 760 }, r1: { x: 210 }, r2: { x: 400 } }],
        ['Giv fought Piran all by himself and caught him with a lasso.', 'گیو به‌تنهایی با او جنگید و او را با کمند گرفت.', { look: [1030, 650, 900], giv: { a: 1, x: 1250, far: [96, -40, -1, 'fist'], jump: 1 }, piran: { x: 800, gait: 0, lean: .12, mood: 'sad' }, r1: { x: 150 }, r2: { x: 320 }, lasso: ['giv', 'piran'] }]] },
      { set: ['meadow-open'], who: { khosrow: ['khosrow', 420, 910, 1.05, {}], farangis: ['farangis', 610, 920, 1.05, {}], piran: ['piran', 860, 920, 1.05, mix(L, kneel, tied, sad)], giv: ['giv', 1080, 915, 1.06, mix(L, { holdN: 'dagger', near: [70, 40, 1] })] }, lines: [
        ['Giv had sworn an oath against Piran, by the moon, the crown and the throne.', 'گیو به ماه و تاج و تخت سوگند خورده و دربارهٔ پیران گفته بود:', { look: [860, 680, 1050] }],
        { v: ['که گر دست یابم برو روز کین', 'کنم ارغوانی ز خونش زمین'], m: ['If I lay hands on him on the day of battle, I will turn the earth crimson with his blood.', 'اگر روز نبرد دستم به او برسد، زمین را از خونش ارغوانی می‌کنم.'], c: { look: ['giv', 700], say: 'giv', giv: { mood: 'angry', near: [100, -36, 1] } } },
        ['Farangis wept and said: “This man saved our lives.”', 'فرنگیس می‌گریست و می‌گفت: «این مرد جان ما را نجات داد.»', { look: ['farangis', 700], say: 'farangis', farangis: mix(give, { mood: 'sad' }), giv: { mood: 'sad', near: [70, 40, 1] } }],
        ['Giv could not break his oath, and she could not let her friend die.', 'گیو نمی‌توانست سوگندش را بشکند و فرنگیس نمی‌توانست بگذارد دوستش بمیرد.', { look: [850, 690, 850] }],
        ['Is there a way that keeps the oath and also keeps the man alive?', 'آیا راهی هست که هم سوگند شکسته نشود و هم پیران زنده بماند؟', { look: [760, 670, 1150], khosrow: { near: [40, -20, 1, 'open'] } }]] }
    ], after: [
      { set: ['meadow-open'], who: { farangis: ['farangis', 430, 905, 1.04, {}], khosrow: ['khosrow', 620, 920, 1.08, {}], piran: ['piran', 860, 920, 1.05, mix(L, kneel, tied, sad)], giv: ['giv', 1080, 915, 1.06, mix(L, { holdN: 'dagger', near: [70, 40, 1] })] }, lines: [
        ['The young Kay Khosrow found a way.', 'کیخسرو جوان راهی پیدا کرد.', { look: ['khosrow', 800], tag: 'khosrow', khosrow: mix(high) }],
        ['“Pierce Piran’s ear with your dagger,” he said to Giv, “and let the blood fall on the earth.”', 'به گیو گفت: «با خنجرت گوش پیران را سوراخ کن تا خونش بر زمین بچکد.»', { look: [840, 690, 850], say: 'khosrow', khosrow: mix(rest, talk) }],
        { v: ['چو از خنجرت خون چکد بر زمین', 'هم از مهر یاد آیدت هم ز کین'], m: ['When blood drips from your dagger to the ground, remember both the kindness and the revenge.', 'وقتی خون از خنجرت بر زمین می‌چکد، هم مهر را به یاد آور و هم کین را.'], c: { look: ['khosrow', 760], say: 'khosrow', giv: { near: [84, 30, 1], mood: 'calm' } } },
        ['The oath was kept, and Piran lived.', 'سوگند به جا آمد و پیران زنده ماند.', { look: [840, 680, 1050], farangis: mix(heart), giv: { holdN: null, near: null }, piran: { mood: 'calm' } }]] },
      { set: ['road-dawn'], who: { piran: ['piran', 330, 915, 1.03, mix(tied, { horse: 'gray', gait: 1 })], golshahr: ['golshahr', 1060, 915, 1.05, mix(L, { near: [40, -10, 1, 'open'] })] }, lines: [
        ['Giv gave Piran his horse back on one condition. Piran swore to ride home with his hands tied and to let only his wife Golshahr untie them.', 'گیو اسب پیران را به یک شرط پس داد. پیران سوگند خورد که دست‌بسته به خانه برود و فقط همسرش گلشهر دست‌هایش را باز کند.', { look: [760, 660, 1100], tag: 'golshahr', piran: { x: 640 }, golshahr: { x: 930, near: [92, 10, 1, 'open'] } }],
        ['Giv did not have to break his word, and Farangis did not lose her friend.', 'گیو مجبور نشد سوگندش را بشکند و فرنگیس دوستش را از دست نداد.', { look: 'wide' }]] },
      { set: HOME, who: {}, lines: [
        ['The legend ends here. Now you go back to your own river.', 'داستان اینجا تمام شد. حالا به رود خودتان برمی‌گردید.', { paint: 'all', next: 1 }]] }
    ] },

    /* ------------------------------------------------------------------ 6 the hundred */
    { id: 'pact', title: ['A promise under pressure', 'پیمانی زیر فشار'], scenes: [
      { set: ['camp-siavash'], who: { siavash: ['siavash', 760, 920, 1.08, { horse: 'black', holdF: 'lance', far: [60, 40, -1] }] }, lines: [
        ['This story from the Shahnameh is about a promise, and about what it cost to keep it.', 'این داستان شاهنامه دربارهٔ یک پیمان است و دربارهٔ اینکه نگه داشتن آن به چه قیمتی تمام شد.', { look: 'wide' }],
        ['It is about Siavash, a young prince of Iran. It happened before the story that you hear at the fifth arch.', 'قهرمان این داستان سیاوش است که شاهزادهٔ جوان ایران بود. آنچه حالا می‌شنوید پیش از داستان طاق پنجم اتفاق افتاد.'],
        ['Iran and Turan were two neighboring kingdoms, and they were at war. The prince led the army of Iran.', 'ایران و توران دو پادشاهی همسایه بودند و با هم می‌جنگیدند. شاهزاده سپاه ایران را رهبری می‌کرد.', { look: [800, 640, 1250], tag: 'siavash' }]] },
      { set: ['hall-turan-night'], who: { afrasiyab: ['afrasiyab', ...on(), mix(L, sit, { tilt: .3, mood: 'calm' })], guard: ['guard2', 640, 905, 1, {}] }, lines: [
        ['The king of Turan was called Afrasiyab. One night he dreamed that he was defeated and taken prisoner.', 'شاه توران افراسیاب نام داشت. شبی خواب دید که شکست خورده و اسیر شده است.', { look: [980, 640, 1050], tag: 'afrasiyab' }],
        ['He woke up screaming, and he decided to ask for peace.', 'فریادکشان بیدار شد و تصمیم گرفت آشتی بخواهد.', { look: ['afrasiyab', 680], say: 'afrasiyab', afrasiyab: { mood: 'shout', tilt: 0, near: [-52, -98, -1, 'open'], far: [84, -92, -1, 'open'] }, guard: { x: 760 } }]] },
      { set: ['tent-siavash'], props: [['chest', 470, 925], ['cloths', 300, 910]], who: { garsivaz: ['garsivaz', 660, 925, 1.04, mix(kneel, give)], siavash: ['siavash', 1010, 915, 1.06, L], rostam: ['rostam', 1230, 900, 1.02, L] }, lines: [
        ['He sent his brother Garsivaz to Siavash with gold, horses and fine cloth.', 'برادرش گرسیوز را با زر و اسب و پارچه‌های گران‌بها نزد سیاوش فرستاد.', { look: [700, 680, 1050], tag: 'garsivaz' }],
        ['Siavash did not refuse the offer of peace, but he did not accept it blindly either.', 'سیاوش پیشنهاد آشتی را رد نکرد، ولی چشم‌بسته هم نپذیرفت.', { look: ['siavash', 760], siavash: { near: [40, -20, 1, 'open'] } }],
        ['He turned to old Rostam, the greatest hero of Iran, who stood at his side.', 'رو به رستم پیر کرد که بزرگ‌ترین پهلوان ایران بود و کنارش ایستاده بود.', { look: [980, 670, 1050], siavash: { flip: false, near: [70, 20, 1, 'open'] } }],
        { v: ['که این آشتی جستن از بهر چیست', 'نگه کن که تریاک این زهر چیست'], m: ['Why are they asking for peace? Look for the antidote to this poison.', 'این آشتی‌خواهی برای چیست؟ ببین پادزهر این زهر چیست.'], c: { look: [980, 660, 1000], say: 'siavash', rostam: { near: [36, -16, 1, 'open'] } } },
        ['He wanted to know how they could be sure that Afrasiyab was telling the truth.', 'می‌خواست بداند از کجا می‌توانند مطمئن شوند که افراسیاب راست می‌گوید.']] },
      { set: ['camp-hundred'], crowd: [['youth', 250, 790, .8], ['youth2', 330, 800, .82], ['youth3', 410, 790, .8], ['youth2', 490, 802, .8], ['youth', 570, 792, .82], ['youth3', 650, 800, .8], ['youth3', 210, 850, .9], ['youth', 310, 858, .92], ['youth2', 410, 850, .9], ['youth3', 510, 858, .92], ['youth', 610, 850, .9]], who: { y1: ['youth2', 270, 925, 1, {}], y2: ['youth', 400, 935, 1.02, {}], y3: ['youth3', 535, 925, 1, {}], garsivaz: ['garsivaz', 700, 925, 1.03, mix(talk)], siavash: ['siavash', 1010, 915, 1.06, L] }, lines: [
        ['Siavash and Rostam asked for two things that everyone could see.', 'سیاوش و رستم دو چیز خواستند که همه بتوانند ببینند.', { look: 'wide', siavash: mix(talk) }],
        ['A hundred men of the king’s own family had to come and stay as hostages. That was the custom in those days.', 'صد نفر از خویشان شاه باید می‌آمدند و گروگان می‌ماندند. در آن روزگار رسم چنین بود.', { look: [440, 690, 850] }],
        ['And the king had to give back the lands he had taken.', 'شاه هم باید سرزمین‌هایی را که گرفته بود پس می‌داد.', { look: [860, 640, 1000], siavash: mix(rest, high) }],
        ['Afrasiyab did both, and the fighting stopped.', 'افراسیاب هر دو کار را انجام داد و جنگ متوقف شد.', { look: [820, 670, 1200], siavash: mix(rest, give), garsivaz: mix(heart) }]] },
      { set: ['hall-kavus'], who: { kavus: ['kavus', 1080, 885, 1.1, mix(L, angry)], rostam: ['rostam', 660, 920, 1.05, {}] }, lines: [
        ['Rostam carried the good news home to King Kavus, the father of Siavash.', 'رستم خبر خوش را برای کاووس‌شاه برد که پدر سیاوش بود.', { look: 'wide', tag: 'kavus' }],
        ['But the king was furious. He thought that Afrasiyab had tricked his son.', 'ولی شاه خشمگین شد. فکر می‌کرد افراسیاب پسرش را فریب داده است.', { look: ['kavus', 760] }],
        ['He told Rostam: “Siavash must burn the gifts, attack, and send me the hundred men to be beheaded!”', 'به رستم گفت: «سیاوش باید هدیه‌ها را بسوزاند، حمله کند و آن صد نفر را بفرستد تا سرشان را ببُرم!»', { look: ['kavus', 700], say: 'kavus', kavus: mix(point, { mood: 'shout' }) }],
        ['“Do not ask your son to break his word,” said Rostam.', 'رستم گفت: «از پسرت نخواه که پیمانش را بشکند.»', { look: ['rostam', 740], say: 'rostam', rostam: { near: [94, 6, 1, 'open'] } }]] },
      { set: ['tent-siavash'], who: { siavash: ['siavash', 800, 915, 1.08, { flip: true, holdN: 'letter', near: [70, 40, 1] }], y1: ['youth2', 320, 905, 1, {}], y2: ['youth', 440, 925, 1.02, {}], y3: ['youth3', 560, 910, 1, {}] }, lines: [
        ['But the king did not listen. He sent the order, and Siavash read it.', 'ولی شاه گوش نداد. فرمان را فرستاد و سیاوش آن را خواند.', { look: 'wide', siavash: { mood: 'sad' } }],
        ['“They are a hundred innocent men,” he said, “and I have sworn before God.”', 'گفت: «این‌ها صد مرد بی‌گناه هستند و من پیش خدا پیمان بسته‌ام.»', { look: [640, 680, 860], say: 'siavash', siavash: { far: [110, 10, -1, 'open'], mood: 'calm' }, y1: { mood: 'sad' }, y3: { mood: 'sad' } }],
        { v: ['اگر سر بگردانم از راستی', 'فراز آید از هر سوی کاستی'], m: ['If I turn away from what is right, loss will come from every side.', 'اگر از راستی سر بپیچم، از هر سو زیان می‌بینم.'], c: { look: ['siavash', 700], say: 'siavash', siavash: { holdN: null, near: [52, 34, 1, 'open'], far: null } } }] },
      { set: ['road-pact'], props: [['crowndown', 560, 940, 1, 1]], who: { y1: ['youth2', 720, 880, .96, { holdN: 'bag', near: [10, 96, 1] }], y2: ['youth', 860, 900, 1, {}], y3: ['youth3', 1010, 890, .98, { holdN: 'bag', near: [10, 96, 1] }], siavash: ['siavash', 400, 915, 1.08, {}] }, lines: [
        ['He sent all of them home safely, together with their gifts.', 'همه را با هدیه‌هایشان به‌سلامت به خانه فرستاد.', { look: 'wide', y1: { x: 1000 }, y2: { x: 1150 }, y3: { x: 1330 }, siavash: { far: [96, -50, -1, 'open'] } }],
        ['After that he could not go home himself. He gave up his army and his crown and went to Turan.', 'پس از آن، خودش دیگر نمی‌توانست به خانه برگردد. از سپاه و تاجش دست کشید و به توران رفت.', { look: [560, 720, 850], show: 'crowndown', siavash: { as: 'siavashbare', far: null, mood: 'sad' }, y1: { x: 1500 }, y2: { x: 1650 }, y3: { x: 1800 } }]] },
      { set: ['hall-turan'], who: { afrasiyab: ['afrasiyab', 1020, 900, 1.08, mix(L, give)], siavash: ['siavashbare', 760, 920, 1.06, {}], garsivaz: ['garsivaz', 1330, 905, 1.02, mix(L, { a: 1 })] }, lines: [
        ['In Turan they honored him for it.', 'در توران او را برای این کار گرامی داشتند.', { look: [900, 670, 900], siavash: mix(heart) }],
        ['But later the same Garsivaz grew jealous and told lies about him. Afrasiyab believed them and had Siavash killed.', 'ولی بعدها همان گرسیوز به او حسادت کرد و درباره‌اش دروغ گفت. افراسیاب باور کرد و فرمان داد سیاوش را بکشند.', { look: [1160, 660, 820], tag: 'garsivaz', say: 'garsivaz', garsivaz: { x: 1210, near: [66, -20, 1, 'open'], lean: .06 }, afrasiyab: mix(rest, { flip: false, mood: 'angry' }), siavash: { a: 0 } }],
        ['Siavash kept his word, but his word was the only thing that held the peace.', 'سیاوش سر پیمانش ماند، ولی جز پیمان او چیز دیگری صلح را نگه نمی‌داشت.', { look: 'wide', garsivaz: mix(rest, { x: 1330, lean: 0 }) }],
        ['When Afrasiyab began to doubt him, the pact offered no way to find out the truth.', 'وقتی افراسیاب به او شک کرد، در پیمان نیامده بود که چگونه می‌شود به حقیقت پی برد.', { look: ['afrasiyab', 860] }],
        ['Some people asked the king to wait, but he did not listen.', 'کسانی از شاه خواستند که صبر کند، ولی او گوش نداد.', { look: [1160, 660, 1050], garsivaz: mix(rest) }]] },
      { set: HOME, who: {}, lines: [
        ['The legend ends here. Now you go back to your own river.', 'داستان اینجا تمام شد. حالا به رود خودتان برمی‌گردید.', { paint: 'all', next: 1 }]] }
    ] },

    /* ------------------------------------------------------------------ 7 the day of justice */
    { id: 'gate', title: ['The day of justice', 'روز داد'], scenes: [
      { set: ['hall-fereydun'], who: { fereydun: ['oldfereydun', ...on(), mix(L, sit)], salm: ['salm', 380, 895, 1.05, {}], tur: ['tur', 570, 915, 1.05, {}], iraj: ['iraj', 780, 925, 1.03, {}] }, lines: [
        ['This story from the Shahnameh is about how a war should end.', 'این داستان شاهنامه دربارهٔ این است که جنگ چگونه باید تمام شود.', { look: 'wide' }],
        ['It began with a crime. King Fereydun had divided the world among his three sons.', 'همه چیز با یک جنایت آغاز شد. شاه فریدون جهان را میان سه پسرش بخش کرده بود.', { look: [900, 640, 1250], tag: 'fereydun', fereydun: mix(talk) }],
        ['Salm and Tur were the two older sons. They were jealous of the share that their youngest brother Iraj had received.', 'سلم و تور دو پسر بزرگ‌تر بودند. آن‌ها به سهم برادر کوچکشان ایرج حسادت می‌کردند.', { look: [790, 640, 1240], tag: 'iraj', iraj: mix(heart), fereydun: mix(rest) }],
        ['In the end they killed him.', 'سرانجام او را کشتند.']] },
      { set: ['tent-dark'], props: [['chairdown', 800, 905], ['crowndown', 1010, 915]], who: {}, lines: [
        ['Iraj had come to them without an army, because he wanted peace.', 'ایرج بی‌سپاه نزدشان رفته بود، چون آشتی می‌خواست.', { look: [880, 740, 1000] }]] },
      { set: ['hall-fereydun'], props: [['chest', 520, 930]], who: { fereydun: ['oldfereydun', ...on(), mix(L, sit)], manuchehr: ['manuchehr', 1330, 905, 1.04, L], noble: ['noble', 660, 920, 1.03, mix(kneel)] }, lines: [
        ['Iraj had a grandson named Manuchehr. He grew up with old King Fereydun.', 'ایرج یک نوه به نام منوچهر داشت. منوچهر نزد فریدون پیر بزرگ شد.', { look: [1160, 660, 950], tag: 'manuchehr' }],
        ['Years later Salm and Tur sent gold to their father. They said that they were sorry.', 'سال‌ها بعد سلم و تور برای پدرشان زر فرستادند و گفتند که پشیمان‌اند.', { look: [720, 700, 900], noble: mix(give) }],
        ['They said that they loved Manuchehr, and they asked their father to send him to them.', 'گفتند که منوچهر را دوست دارند و از پدر خواستند که او را نزدشان بفرستد.'],
        ['“If you love Manuchehr so much, where is Iraj?” asked Fereydun.', 'فریدون پرسید: «اگر مهر منوچهر در دلتان است، ایرج کجاست؟»', { look: ['fereydun', 720], tag: 'fereydun', say: 'fereydun', fereydun: mix(point, { mood: 'angry', far: [104, 20, -1, 'point'] }) }],
        ['In all those years Fereydun had taken no revenge. “It would not have been right to attack my own sons first,” he said.', 'فریدون در همهٔ این سال‌ها انتقام نگرفته بود. گفت: «درست نبود که من جنگ با پسران خودم را آغاز کنم.»', { look: ['fereydun', 900], fereydun: mix(rest, grief) }]] },
      { set: ['field-justice'], who: { manuchehr: ['manuchehr', 360, 915, 1.06, { horse: 'white', holdF: 'kaviani', far: [60, 40, -1] }], tur: ['tur', 1230, 905, 1, mix(L, { horse: 'black', holdF: 'lance', far: [60, 40, -1] })] }, lines: [
        ['Then the two brothers marched against Iran with a huge army.', 'آن‌گاه دو برادر با سپاه بزرگی به جنگ ایران آمدند.', { look: 'wide' }],
        ['Manuchehr rode out to meet them, and he won.', 'منوچهر به رویارویی با آنان رفت و پیروز شد.', { look: ['manuchehr', 900], manuchehr: { x: 620, gait: 2 } }],
        ['Both brothers fell in that war.', 'هر دو برادر در آن جنگ کشته شدند.', { look: [1000, 660, 1050], tur: { a: 0 }, manuchehr: { gait: 0 } }],
        ['The poem says that Manuchehr’s cause was just. But every army says that of itself.', 'شاهنامه حق را به منوچهر می‌دهد. ولی هر سپاه دربارهٔ خودش همین را می‌گوید.', { look: 'wide' }]] },
      { set: ['snow'], fx: ['snow'], who: { a: ['guard2', 330, 890, .96, { mood: 'sad', walk: 1 }], b: ['man', 560, 925, 1, { mood: 'sad' }], c: ['herder', 800, 900, .98, mix(L, sad)], d: ['farmer', 1080, 930, 1, { mood: 'sad' }], envoy: ['envoy', 1290, 905, 1, L] }, lines: [
        ['Now look at the people who lost.', 'حالا به شکست‌خوردگان نگاه کنید.', { look: 'wide' }],
        ['They scattered like a flock in a snowstorm.', 'مانند رمه‌ای در کولاک پراکنده شدند.', { look: [700, 670, 1100], a: { x: 120, flip: true }, b: { x: 700 }, c: { x: 560 }, d: { x: 1500 } }],
        ['They were afraid of revenge, and they sent a wise man to Manuchehr.', 'از انتقام می‌ترسیدند و مردی خردمند را نزد منوچهر فرستادند.', { look: ['envoy', 820], tag: 'envoy', envoy: { x: 1160, holdF: 'staff', far: [44, 74, -1] } }]] },
      { set: ['camp-manuchehr'], crowd: [['herder', 230, 850, .9, sad], ['man', 330, 865, .92, sad], ['guard2', 430, 850, .9, sad]], who: { envoy: ['envoy', 640, 925, 1.04, mix(kneel)], manuchehr: ['manuchehr', 1010, 915, 1.08, L] }, lines: [
        ['“We are herders and farmers,” he said. “We did not come here of our own free will.”', 'گفت: «ما دامدار و کشاورزیم. به خواست خود به اینجا نیامدیم.»', { look: [560, 700, 900], say: 'envoy', envoy: mix(give) }],
        ['Manuchehr could have taken revenge on all of them. Instead he said:', 'منوچهر می‌توانست از همهٔ آنان انتقام بگیرد. ولی این کار را نکرد و گفت:', { look: ['manuchehr', 760], tag: 'manuchehr', manuchehr: { holdN: 'sword', near: [92, 66, 1] } }],
        { v: ['کنون روز دادست بیداد شد', 'سران را سر از کشتن آزاد شد'], m: ['Now is the day of justice, and injustice is gone. Not even the leaders of your army have to fear for their lives.', 'اکنون روز داد است و بیداد از میان رفت. حتی سران سپاه شما هم از کشته شدن در امان‌اند.'], c: { look: [850, 660, 1000], say: 'manuchehr', manuchehr: { holdN: null, near: [92, 6, 1, 'open'], far: [94, 20, -1, 'open'] } } }] },
      { set: ['camp-heap'], props: [['heap', 780, 930]], who: { a: ['guardbare', 560, 905, 1, { near: [84, 60, 1, 'open'] }], b: ['herder', 400, 925, 1, {}], c: ['farmer', 260, 905, 1, {}], manuchehr: ['manuchehr', 1070, 915, 1.06, L] }, lines: [
        ['In his eyes the two brothers who had started the war were guilty, and these people were not.', 'منوچهر آن دو برادر را که جنگ را آغاز کرده بودند گناهکار می‌دانست، نه این مردم را.', { look: 'wide' }],
        { v: ['همه مهر جویید و افسون کنید', 'ز تن آلت جنگ بیرون کنید'], m: ['Seek kindness, all of you, and take off your armor.', 'همگی مهر بجویید و جنگ‌افزار از تن بیرون کنید.'], c: { look: [720, 720, 900], say: 'manuchehr', manuchehr: mix(talk) } },
        ['Then he gave each of them a fitting place.', 'سپس به هر یک جایگاهی درخور داد.', { look: [760, 670, 1100], manuchehr: mix(rest, give, { x: 1000 }), b: mix(heart), a: mix(rest) }]] },
      { set: HOME, who: {}, lines: [
        ['The legend ends here. Now you go back to your own river.', 'داستان اینجا تمام شد. حالا به رود خودتان برمی‌گردید.', { paint: 'all', next: 1 }]] },
      { set: ['gate-locks'], spots: { gate: { name: [800, 44], at: [800, 330] } }, who: { g1: ['guard', 316, 962, .8, { holdF: 'lance', far: [44, 70, -1] }], g2: ['guard2', 1284, 962, .8, mix(L, { holdF: 'lance', far: [44, 70, -1] })], you: ['builder', 600, 970, .82, { near: [70, 0, 1, 'open'] }] }, lines: [
        ['In the exercise of this arch you stand in front of a gate first, and later in front of a door.', 'در تمرین این طاق، اول جلوی یک دروازه می‌ایستید و بعد جلوی یک در.', { look: 'wide' }],
        ['The gate leads to war, so it should be very hard to open.', 'این دروازه به جنگ باز می‌شود، پس باید باز کردنش بسیار سخت باشد.', { look: 'wide', tag: 'gate' }]] },
      { set: ['door-shut'], spots: { door: { name: [800, 372], at: [800, 620] } }, who: { you: ['builder', 1010, 930, .82, mix(L, { near: [70, 0, 1, 'open'] })] }, lines: [
        ['Behind the door lives a family whose village has lost a short fight. One day this door must open again.', 'پشت این در یک خانواده زندگی می‌کند. روستای آن‌ها در یک زدوخورد کوتاه شکست خورده است. این در باید روزی دوباره باز شود.', { look: [800, 620, 1400], tag: 'door' }]] }
    ] }
  ];
})();
/* who is who, for the name that appears when a person is pointed at: [name, role] in both languages */
/* the places of the game's own river, as the storyteller points them out */
const PLACES = {
  orchardbank: [['Orchard Bank', 'where people grow apricots'], ['کرانهٔ باغدارها', 'اینجا زردآلو می‌کارند']], kilnbank: [['Kiln Bank', 'where people bake bricks'], ['کرانهٔ کوره‌دارها', 'اینجا آجر می‌پزند']],
  island: [['The island', 'in the middle of the river'], ['جزیره', 'در میان رود']], watergate: [['The water gate', 'It lets water into the orchards'], ['دریچهٔ آب', 'آب رود را به باغ‌ها می‌رساند']], claypit: [['The clay pit', 'Clay for the bricks'], ['گودال گِل', 'گِل آجرها از اینجاست']],
  gate: [['The gate', 'It leads to war'], ['دروازه', 'به جنگ باز می‌شود']], door: [['The door', 'It leads to the people who lost'], ['در', 'به خانهٔ شکست‌خوردگان راه دارد']],
  oldbridge: [['The old bridge', 'before the war'], ['پل قدیمی', 'پیش از جنگ']], ferry: [['The ferry', 'the only way across'], ['قایق', 'تنها راه گذشتن از رود']]
};
const NAMES = {
  you: [['You', 'the bridge builder'], ['شما', 'سازندهٔ پل']], orchard: [['The chief', 'of Orchard Bank'], ['بزرگ باغدارها', 'مردمش زردآلو می‌کارند']], kiln: [['The chief', 'of Kiln Bank'], ['بزرگ کوره‌دارها', 'مردمش آجر می‌پزند']],
  shapur: [['Shapur', 'King of Iran'], ['شاپور', 'شاه ایران']], baranush: [['Baranush', 'Roman commander'], ['برانوش', 'سردار روم']], caesar: [['The emperor', 'of Rome'], ['قیصر', 'فرمانروای روم']],
  zahhak: [['Zahhak', 'the tyrant'], ['ضحاک', 'شاه ستمگر']], kaveh: [['Kaveh', 'the blacksmith'], ['کاوه', 'آهنگر']], fereydun: [['Fereydun', 'the future king'], ['فریدون', 'شاه آینده']], oldfereydun: [['Fereydun', 'the old king'], ['فریدون', 'شاه پیر']], faranak: [['Faranak', 'Fereydun’s mother'], ['فرانک', 'مادر فریدون']],
  salm: [['Salm', 'the eldest son'], ['سلم', 'پسر بزرگ']], tur: [['Tur', 'the second son'], ['تور', 'پسر دوم']], iraj: [['Iraj', 'the youngest son'], ['ایرج', 'پسر کوچک']],
  sohrab: [['Sohrab', 'the young champion'], ['سهراب', 'پهلوان جوان']], rostam: [['Rostam', 'the greatest fighter of Iran'], ['رستم', 'بزرگ‌ترین پهلوان ایران']], rostamplain: [['Rostam', 'the old champion'], ['رستم', 'پهلوان پیر']], giv: [['Giv', 'a knight of Iran'], ['گیو', 'پهلوان ایران']], kavus: [['Kavus', 'King of Iran'], ['کاووس', 'شاه ایران']], goudarz: [['Goudarz', 'the old nobleman'], ['گودرز', 'از بزرگان ایران']],
  esfandiyar: [['Esfandiyar', 'Prince of Iran'], ['اسفندیار', 'شاهزادهٔ ایران']], goshtasp: [['Goshtasp', 'King of Iran'], ['گشتاسپ', 'شاه ایران']], zal: [['Zal', 'Rostam’s father'], ['زال', 'پدر رستم']], bahman: [['Bahman', 'Esfandiyar’s son'], ['بهمن', 'پسر اسفندیار']],
  farangis: [['Farangis', 'widow of Siavash'], ['فرنگیس', 'همسر سیاوش']], afrasiyab: [['Afrasiyab', 'King of Turan'], ['افراسیاب', 'شاه توران']], piran: [['Piran', 'commander of Turan'], ['پیران', 'سپهسالار توران']], boy: [['Kay Khosrow', 'son of Siavash'], ['کیخسرو', 'پسر سیاوش']], khosrow: [['Kay Khosrow', 'son of Siavash'], ['کیخسرو', 'پسر سیاوش']], golshahr: [['Golshahr', 'Piran’s wife'], ['گلشهر', 'همسر پیران']],
  siavash: [['Siavash', 'Prince of Iran'], ['سیاوش', 'شاهزادهٔ ایران']], garsivaz: [['Garsivaz', 'Afrasiyab’s brother'], ['گرسیوز', 'برادر افراسیاب']], manuchehr: [['Manuchehr', 'grandson of Iraj'], ['منوچهر', 'نوهٔ ایرج']], envoy: [['The envoy', 'of the beaten army'], ['فرستاده', 'از سپاه شکست‌خورده']]
};
