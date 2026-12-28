'use strict';
/* Who is who. The dress is part of the story: each person can be told apart at a glance.
   The colors are the pigments of the old workshops: lapis, vermilion, red lead, malachite, orpiment, crimson lake, white and gold. */
const Cast = (() => {
  const c = (kind, base, one, two) => [kind, base, one, two], G = '#dcb04a', W = '#f3ead6', LAPIS = '#2b3f9b', VERM = '#cf3b22', CRIM = '#8e1f33', GREEN = '#2f6b50', TEAL = '#1f6a68', YEL = '#e6b04a', WHITE = '#f3ede0';
  const all = {
    // the bridge
    shapur: { robe: c('cloud', VERM, G), inner: WHITE, coat: c('vine', '#4f2f74', G, '#efc4c0'), sash: '#4fa9a0', hat: 'sasan', beard: 'full', long: 1 },
    baranush: { robe: '#efe6d4', inner: '#cfd6dc', trim: '#a8321c', cape: '#b93a26', sash: '#a8321c', hat: 'curls', laurel: 1, beard: 'short', hair: '#6d4027', bare: 1, boots: '#9a6238' },
    roman: { robe: '#b93a26', inner: WHITE, armor: c('scale', '#c9a042', '#e8cd7c', W), sash: '#7a2a1e', hat: 'crest', short: 1, trousers: '#e4cfa4', hair: '#5e3520', beard: 0, trim: 1, boots: '#8a5230' },
    caesar: { robe: '#f5efe2', cape: c('leaf', '#6a2450', G), sash: YEL, hat: 'curls', laurel: 1, hair: '#9c948c', bare: 1 },
    // the tyrant and the smith
    zahhak: { robe: c('leaf', '#2a2233', '#93505c', '#c9a24a'), inner: '#6a1a2c', coat: c('vine', '#431a3a', '#b98f40', '#c77a5a'), trim: '#a8843a', sash: '#6a1a2c', hat: 'crown', hatc: '#241d28', beard: 'point', hair: '#17111b', snakes: 1, dimgold: 1, long: 1 },
    kaveh: { robe: '#6c86ae', inner: '#e4d3b2', plain: 1, short: 1, trousers: '#5f3d28', sash: '#7a2a1e', apron: 1, hat: 'band', hatc: '#cf3b22', beard: 'full', hair: '#33262a', dark: 1, bare: 1, trim: '#e4d3b2', boots: '#3a241c' },
    son: { robe: '#8fbf9c', inner: WHITE, short: 1, trousers: '#c39a68', sash: '#cf3b22', hat: 'band', hatc: YEL, size: .86, trim: '#f3ede0' },
    elder: { robe: c('dots', '#6b7fa8', '#dfe6ee'), inner: WHITE, coat: c('leaf', '#50684a', '#cdd3a0', W), sash: '#d98d94', hat: 'turban', hatc: '#6b7fa8', beard: 'long', white: 1 },
    elder2: { dark: 1, robe: c('leaf', '#a0633f', '#f0d29a', W), inner: WHITE, under: '#8fb0d0', sash: LAPIS, hat: 'turban', turban: '#dfe6ee', hatc: '#a0633f', beard: 'full', beardc: '#857b80', hair: '#857b80' },
    fereydun: { robe: c('cloud', '#1f8a86', G), inner: c('stripe', '#f3e7d6', '#cf3b22', G), coat: c('star', LAPIS, G, W), sash: YEL, hat: 'helm', crowned: 1, beard: 'short', long: 1 },
    oldfereydun: { robe: c('cloud', '#1f8a86', G), inner: '#f3e7d6', coat: c('star', LAPIS, G, W), sash: YEL, hat: 'crown', hatc: LAPIS, beard: 'long', white: 1, long: 1, furred: 1 },
    faranak: { woman: 1, robe: c('bud', '#d9808a', W, G), inner: WHITE, coat: c('vine', '#1f5f57', G, W), sash: YEL, hat: 'veil', veil: '#f8f3e8', queen: 1 },
    // three brothers
    iraj: { robe: c('bud', '#f0e6cc', '#2f8f86', '#cf3b22'), inner: '#bfe0d2', coat: c('cloud', '#3a8f72', G), sash: VERM, hat: 'crown', hatc: '#3a8f72' },
    salm: { robe: c('leaf', '#e2c78c', CRIM, W), inner: '#d98d94', coat: c('vine', '#57285e', G, '#efc4c0'), sash: YEL, hat: 'crown', hatc: '#57285e', beard: 'point', hair: '#5a2c1e' },
    tur: { robe: c('vine', '#b5461f', G, W), inner: YEL, armor: c('mail', '#6d7891', '#b4bdcc'), sash: '#241d28', hat: 'helm', crowned: 1, flag: '#cf3b22', beard: 'fork', hair: '#17111b', cape: c('tiger', '#d9a04a', '#43241a', '#f3e3b8') },
    // Goudarz and Rostam
    rostam: { robe: c('tiger', '#a8652f', '#35180f', '#e9cf9a'), armor: c('tiger', '#b8722f', '#35180f', '#f0dcae'), inner: WHITE, under: c('bud', LAPIS, G, W), lining: '#f5efe2', sash: '#1f6a68', gem: '#2b3a9b', hat: 'leopard', beard: 'fork', hair: '#6d3018', stache: 2, size: 1.13, short: 1, trousers: '#7a1f35', boots: '#241d28' },
    kavus: { robe: c('star', '#e58a2c', W, VERM), inner: WHITE, coat: c('vine', '#a3213a', G, W), sash: LAPIS, hat: 'crown', hatc: '#a3213a', beard: 'full', beardc: '#5f5258', hair: '#5f5258', stache: 2, long: 1 },
    goudarz: { robe: c('bud', '#3f66b0', G, W), inner: WHITE, coat: c('cloud', '#e9dfc6', '#8b7a9e', W), sash: VERM, hat: 'turban', hatc: '#3f66b0', plume: 1, beard: 'long', white: 1, furred: 1 },
    giv: { dark: 1, robe: c('star', '#2a7a6c', G, W), under: '#e58a2c', inner: WHITE, armor: c('mail', '#54749a', '#a9bed6'), sash: VERM, hat: 'helm', flag: YEL, beard: 'short', stache: 2, short: 1, trousers: '#cfe0c4' },
    sohrab: { robe: c('cloud', VERM, G), under: '#e9d3a2', inner: WHITE, armor: c('mail', '#8b97ab', '#dbe1ea'), sash: YEL, hat: 'helm', flag: '#4fa9a0', hair: '#5a2c1e', short: 1, trousers: '#8fb0d8' },
    noble: { robe: c('pearl', '#7d4a92', G, W), under: YEL, inner: WHITE, sash: '#1f6a68', hat: 'turban', hatc: VERM, beard: 'short' },
    noble2: { dark: 1, robe: c('vine', '#3f8a5e', G, W), under: '#e2622c', inner: WHITE, sash: VERM, hat: 'turban', turban: '#f3dcd4', hatc: LAPIS, beard: 'full' },
    // the golden chair
    esfandiyar: { robe: c('cloud', LAPIS, G), armor: c('scale', '#b98a2e', '#e6c768', W), inner: WHITE, under: '#cf3b22', sash: VERM, hat: 'helm', crowned: 1, beard: 'short', cape: c('bud', VERM, G, W) },
    goshtasp: { robe: c('vine', '#5c3a80', G, W), inner: WHITE, coat: c('star', '#d0932e', CRIM, W), sash: LAPIS, hat: 'crown', hatc: '#5c3a80', beard: 'long', beardc: '#958a90', hair: '#958a90', long: 1 },
    bahman: { robe: c('bud', '#dd959a', W, G), inner: WHITE, coat: c('cloud', '#2f7f7a', G), sash: YEL, hat: 'cap', hatc: VERM, size: .8 },
    zal: { robe: c('bud', '#dbe3ec', '#6b7fa8', G), inner: '#bfd2e6', coat: c('leaf', '#7f9ac0', W, G), sash: LAPIS, hat: 'turban', hatc: '#7f9ac0', beard: 'long', white: 1 },
    // the drop of blood
    piran: { dark: 1, robe: c('leaf', '#6f7f3e', G, W), inner: '#efe0c0', coat: c('vine', '#84492c', G, W), sash: LAPIS, hat: 'helm', flag: '#6b8fc8', beard: 'full', white: 1, furred: 1 },
    piranhome: { dark: 1, robe: c('leaf', '#6f7f3e', G, W), inner: '#efe0c0', coat: c('vine', '#84492c', G, W), sash: LAPIS, hat: 'turban', turban: '#efe3c8', hatc: '#6f7f3e', beard: 'full', white: 1, furred: 1 },
    farangis: { woman: 1, robe: c('star', '#a53252', G, W), inner: WHITE, coat: c('cloud', '#26326f', G), sash: YEL, hat: 'veil', veil: '#e6eef2', queen: 1 },
    khosrow: { robe: c('star', '#e9b84c', VERM, W), inner: WHITE, coat: c('cloud', '#3d62b0', G), sash: VERM, hat: 'cap', hatc: '#3d62b0', size: .93 },
    boy: { robe: '#b98a55', inner: '#efe0c0', plain: 1, short: 1, trousers: '#7f5a3a', sash: '#5f7f4a', hat: 'band', hatc: '#c39a68', size: .66, trim: '#e4d3b2' },
    golshahr: { dark: 1, woman: 1, robe: c('vine', '#3f8f8a', W, G), inner: WHITE, coat: c('leaf', '#c56a34', G, W), sash: YEL, hat: 'veil', veil: '#f0e4c8' },
    // the hundred
    siavash: { robe: c('bud', '#f1eadb', '#6f9fd0', G), inner: '#c5d6e6', coat: c('cloud', '#3d62b0', G), sash: YEL, hat: 'helm', crowned: 1, long: 1 },
    afrasiyab: { robe: c('vine', '#1f4a48', G, W), inner: VERM, coat: c('cloud', '#29232f', G), sash: VERM, hat: 'crown', hatc: '#1f4a48', beard: 'fork', stache: 2, hair: '#1f141d', furred: 1, long: 1, sleeve: c('dots', '#d9a548', '#8e1f33') },
    garsivaz: { robe: c('stripe', '#7d8a3c', G, W), inner: '#efe0c0', coat: c('leaf', '#d0932e', '#5b2a1c', W), sash: '#6a1a2c', hat: 'turban', turban: '#e6d2a2', hatc: '#6a1a2c', beard: 'point', furred: 1 },
    youth: { robe: c('dots', '#a3c4a4', '#f8f3e8'), under: '#e2622c', inner: WHITE, sash: VERM, hat: 'cap', hatc: '#8a5230', size: .92 },
    youth2: { dark: 1, robe: c('star', '#b49ac8', W, '#6a4a8c'), under: '#5fa688', inner: WHITE, sash: '#1f6a68', hat: 'cap', hatc: '#5f7f4a', beard: 'short', size: .96 },
    youth3: { robe: c('leaf', '#e6b06a', CRIM, W), under: '#8fb0d8', inner: WHITE, sash: LAPIS, hat: 'cap', hatc: LAPIS, beard: 'point', size: .97 },
    // the day of justice
    manuchehr: { dark: 1, robe: c('cloud', '#2f8f7c', G), armor: c('mail', '#5f86a8', '#c7dcec'), inner: '#efe0c0', sash: VERM, hat: 'helm', crowned: 1, flag: '#2f8f7c', beard: 'short', cape: c('bud', VERM, G, W) },
    herder: { robe: '#a5825a', inner: '#e9d9b6', plain: 1, short: 1, trousers: '#6f5a48', sash: '#5f3d28', hat: 'cap', hatc: '#6b4530', beard: 'full', hair: '#4a3a3a', dark: 1, trim: '#d9c4a0', boots: '#4a2e24' },
    farmer: { robe: '#8296a8', inner: '#e9d9b6', plain: 1, short: 1, trousers: '#80583a', sash: '#c9a24a', hat: 'turban', turban: '#e6ddc8', hatc: '#8296a8', beard: 'short', dark: 1, trim: '#e6ddc8', boots: '#4a2e24' },
    // crowds and helpers
    man: { robe: c('stripe', '#dc9272', W, CRIM), under: '#8fb0d8', inner: WHITE, short: 1, trousers: '#5b79b9', sash: '#1f6a68', hat: 'turban', hatc: '#1f6a68', beard: 'short', dark: 1 },
    man2: { robe: c('dots', '#8fb0d8', W), under: '#d9584a', inner: WHITE, sash: VERM, hat: 'turban', turban: '#f0dca8', hatc: '#7d4a92', beard: 'full' },
    man3: { robe: c('leaf', '#93a873', W, G), under: '#e9d3a2', inner: WHITE, short: 1, trousers: '#a0603c', sash: YEL, hat: 'cap', hatc: VERM, dark: 1, beard: 'point' },
    woman: { woman: 1, robe: c('bud', '#e6a94a', W, VERM), under: '#7fb895', inner: WHITE, sash: '#7d4a92', hat: 'veil', veil: '#e4d8ec' },
    woman2: { woman: 1, robe: c('star', '#4f8f9f', W, G), under: '#efc4c0', inner: WHITE, sash: VERM, hat: 'veil', veil: '#f6dccf', dark: 1 },
    guard: { robe: c('leaf', '#3f6f92', G, W), under: '#e2622c', inner: WHITE, armor: c('mail', '#7f8ba0', '#c4ccd8'), sash: VERM, hat: 'helm', beard: 'short', stache: 2, short: 1, tuck: 0, trousers: '#e4cfa4' },
    guard2: { robe: c('star', '#b5461f', G, W), under: '#8fb0d8', inner: WHITE, armor: c('mail', '#6d7891', '#b0b9c8'), sash: LAPIS, hat: 'helm', beard: 'full', short: 1, tuck: 0, trousers: '#93a873' },
    guardbare: { robe: c('leaf', '#3f6f92', G, W), under: '#e2622c', inner: '#efe0c0', sash: VERM, hat: 'band', hatc: '#3f6f92', beard: 'short', stache: 2, short: 1, tuck: 0, trousers: '#e4cfa4' },
    envoy: { robe: '#927e66', inner: '#e9d9b6', coat: c('stripe', '#5f7280', '#d9c4a0', W), sash: '#a0523a', hat: 'turban', turban: '#efe6d2', hatc: '#5f7280', beard: 'long', beardc: '#b3a8aa', hair: '#b3a8aa', trim: '#d9c4a0' },
    // the two banks of the game, their council and the people of the exercises
    builderb: { robe: c('stripe', '#2f9c92', W, G), under: '#f3e3bd', inner: WHITE, short: 1, trousers: '#4a4f8a', sash: YEL, tools: 1, hat: 'round', hatc: VERM, hair: '#2a1a1c', skin: 1, size: .94 },
    builderg: { woman: 1, robe: c('stripe', '#2f9c92', W, G), under: '#f3e3bd', inner: WHITE, short: 1, trousers: '#8e3a5c', sash: YEL, tools: 1, hat: 'kerchief', veil: '#f0925c', hair: '#2a1a1c', skin: 1, size: .94 },
    orchard: { robe: c('bud', '#3f8a5e', '#f3c4b4', W), inner: '#f3e7d6', coat: c('leaf', '#e3ad4e', GREEN, W), sash: '#4fa9a0', hat: 'turban', hatc: '#3f8a5e', beard: 'long', white: 1, furred: 1 },
    kiln: { dark: 1, robe: c('star', '#b1452f', G, W), inner: '#efd9b4', coat: c('vine', '#4f2236', '#e2a04a', W), sash: YEL, hat: 'cap', hatc: VERM, beard: 'full', hair: '#1f141d', furred: 1 },
    general: { robe: c('leaf', '#6e1a30', G, W), inner: '#efd9b4', armor: c('mail', '#8b97ab', '#dbe1ea'), sash: YEL, hat: 'helm', flag: VERM, beard: 'fork', stache: 2, hair: '#1f141d', cape: c('star', '#33285a', G, W) },
    courtier: { robe: c('pearl', '#dc8fa4', G, W), inner: WHITE, coat: c('vine', '#6a4a9a', G, W), sash: YEL, hat: 'turban', turban: '#f8e4e6', hatc: '#6a4a9a', plume: 1, beard: 'point', hair: '#4a2c28' },
    ferry: { dark: 1, robe: c('stripe', '#d9a23a', CRIM, W), inner: '#efe0c0', coat: c('leaf', '#46607c', '#d9c4a0', W), sash: '#7a2a1e', hat: 'turban', turban: '#e6d2a2', hatc: '#7a2a1e', beard: 'point', stache: 2 },
    water: { dark: 1, robe: '#6b98c8', inner: WHITE, plain: 1, short: 1, trousers: '#e4d3b2', sash: '#f3ede0', hat: 'turban', turban: '#e6eef2', hatc: '#6b98c8', beard: 'full', white: 1, trim: '#e6eef2' },
    flour: { woman: 1, robe: c('bud', '#f0e4c8', '#c56a34', W), inner: WHITE, coat: c('stripe', '#c56a34', W, G), sash: '#7a2a1e', hat: 'veil' },
    granny: { woman: 1, dark: 1, robe: c('leaf', '#6a5a90', '#dccdee', W), under: '#b9c9dc', inner: WHITE, sash: VERM, hat: 'veil', veil: '#d3dbea', hair: '#e6e0e6', size: .92 },
    mother: { woman: 1, robe: c('star', '#26326f', '#9db6d2', W), under: '#56678a', inner: '#dbe3ec', sash: '#9db6d2', hat: 'veil', veil: '#3b4a86' },
    sergeant: { dark: 1, robe: '#7d6a52', armor: c('mail', '#8a6a4a', '#d2b088'), inner: '#efe0c0', sash: '#7a2a1e', hat: 'cap', hatc: '#5f3d28', beard: 'full', white: 1, short: 1, trousers: '#5f7280' },
    midwife: { woman: 1, robe: c('bud', '#f1eadb', '#d9808a', '#2f8f86'), inner: '#f3e7d6', coat: c('leaf', '#23766e', G, W), sash: '#d9808a', hat: 'veil' },
    archer: { robe: c('stripe', VERM, G, W), under: '#f0dca8', inner: '#efd9b4', short: 1, trousers: '#3d2f56', sash: LAPIS, hat: 'cap', hatc: '#7a2a1e', beard: 'short', hair: '#1f141d' },
    orchman: { dark: 1, robe: '#7fb287', inner: '#f3e7d6', plain: 1, short: 1, trousers: '#80583a', sash: '#e08a72', hat: 'turban', turban: '#f3e7d6', hatc: '#3f8a5e', beard: 'short', trim: '#f3dccb', boots: '#4a2e24' },
    orchwoman: { woman: 1, dark: 1, robe: c('bud', '#eba08a', W, '#3f8a5e'), under: '#bfe0c4', inner: WHITE, sash: '#3f8a5e', hat: 'veil', veil: '#dfeedd' },
    kilnman: { dark: 1, robe: '#c56a34', inner: '#efe0c0', plain: 1, short: 1, trousers: '#4f3444', sash: '#4f2236', apron: 1, hat: 'band', hatc: YEL, beard: 'full', hair: '#1f141d', bare: 1, trim: '#efd9b4', boots: '#2e1c1c' },
    kilnwoman: { woman: 1, robe: c('star', '#8a3246', G, W), under: '#e6b06a', inner: '#efd9b4', sash: YEL, hat: 'veil', veil: '#f3d6ae' },
    rider: { robe: c('leaf', '#d0932e', CRIM, W), under: '#8fb0d8', inner: WHITE, sash: VERM, hat: 'band', hatc: VERM, beard: 'short', dark: 1, short: 1, trousers: '#46607c' },
    girl: { woman: 1, robe: c('bud', '#eebc4e', VERM, W), under: '#7fb895', inner: WHITE, sash: '#1f6a68', hat: 'veil', veil: '#f6dcdc', size: .62 },
    // the poet, dressed like the learned men in the old pictures
    ferdowsi: { robe: c('leaf', '#efe6d2', '#b99a5a', W), inner: WHITE, coat: c('vine', '#22356f', G, W), sash: '#7a2a1e', hat: 'turban', bookish: 1, turban: '#f8f4e8', hatc: '#22356f', beard: 'long', white: 1 },
    // who tells it
    teller: { robe: '#f7f1e4', inner: '#fdf9ef', plain: 1, trim: '#dccfb4', short: 1, trousers: '#46506e', giveh: 1, boots: '#efe4cd', vest: c('dots', '#23596a', '#8fc3bd'), wrap: c('boteh', '#9c2438', '#e2b24c', '#1f6a68'), cloak: c('felt', '#8a6142', '#5f3f29', '#c39a70'), hat: 'felt', hatc: '#cfae7c', beard: 'short', beardc: '#a79d98', hair: '#a79d98', stache: 2 }
  };
  // the same person in another moment: the smith whose apron became the flag, a prince without his crown, Rostam without armor
  const as = (id, o) => Object.assign({}, all[id], { like: all[id] }, o); // like: he keeps his face
  /* the builders from Rome: bareheaded, in short plain tunics, their legs bare */
  all.mason1 = { robe: '#eadfca', inner: '#f3ede0', plain: 1, short: 1, trousers: '#dba982', sash: '#a8321c', hat: 'curls', hair: '#5e3520', beard: 0, bare: 1, trim: '#a8321c', boots: '#8a5230' };
  all.mason2 = { robe: '#c98a5a', inner: '#f3ede0', plain: 1, short: 1, trousers: '#c99472', sash: '#4a5f8a', hat: 'curls', hair: '#2e2018', beard: 'short', bare: 1, dark: 1, trim: '#f0dca8', boots: '#6a4028' };
  all.bearer1 = as('mason1', { robe: '#b9c3a8', sash: '#7a2a1e', hair: '#3a2a20', trim: '#7a2a1e' }); all.bearer2 = as('mason2', { robe: '#d9b98c', sash: '#7a2a1e', beard: 0 }); // the emperor's porters
  all.faranakyoung = as('faranak', { queen: 0, robe: c('bud', '#5fa678', W, G), coat: c('vine', '#2f7a55', G, W), veil: '#dfeedd' }); all.fereydunchild = as('boy', { robe: c('cloud', '#1f8a86', G), sash: YEL, hat: 'band', hatc: LAPIS }); // long ago: Faranak and her little son
  all.zahhakbound = as('zahhak', { snakes: 2, coat: 0, robe: '#d9cdb2', inner: '#c3b494', plain: 1, trim: '#a8977a', sash: '#8a7a62', hat: 'curls', dimgold: 0 }); // the king without crown and coat, in a plain shirt
  all.faranaknight = as('faranak', { queen: 0, coat: 0, cloak: c('felt', '#39406a', '#232848', '#666f9e'), cloakedge: '#8a90b8', veil: '#474e7c' }); // she goes out in secret: a dark cloak, no crown
  all.shapurback = as('shapur', { turned: 1 }); all.kavehtread = as('kaveh', { tread: 1 }); // the king looks back at the man who rides behind him; the smith sets his boot on the paper
  all.kavehflag = as('kaveh', { apron: 0 }); all.irajbare = as('iraj', { hat: 'band', hatc: '#3a8f72' }); all.siavashbare = as('siavash', { hat: 'band', hatc: '#8fb0d8' });
  all.kilnpale = as('kiln', { skin: 1 }); // the chief of Kiln Bank when he has turned pale
  all.kilnyouth = as('kilnman', { robe: '#8e1f33', sash: YEL, apron: 0, bare: 0, hat: 'cap', hatc: VERM, beard: 0 }); // one of his people who cheers
  all.rostamplain = as('rostam', { armor: 0, short: 0, robe: c('leaf', '#c0532a', G, W), under: 0, inner: WHITE, coat: c('vine', TEAL, G, W), hat: 'turban', hatc: '#c0532a', plume: 1 });
  all.rostamplain.gray = 1; all.rostamold = as('rostam', { gray: 1 }); // the same hero as an old man, in his armor
  all.captive = as('youth', { robe: '#a9bfa6', plain: 1, trim: '#e4dcc4', under: '#d9c8a4', sash: '#8a6a4a', hat: 'band', crownbare: 1, hatc: '#e6ddc8', down: 1 }); // two young men who are led away: no beard, no plume, eyes cast down
  all.captive2 = as('youth3', { robe: '#d3b48c', plain: 1, trim: '#efe3c8', under: '#a9b9c6', sash: '#6f7f8c', hat: 'band', crownbare: 1, hatc: '#cfd6dc', beard: 0, down: 1, hair: '#3a2420' });
  // nameless men for the ranks behind a hill: plain helmets, beards, no plumes
  const ranks = (robe, sash, trousers, o) => Object.assign({ robe, inner: WHITE, armor: c('mail', '#7f8ba0', '#c4ccd8'), sash, trousers, hat: 'helm', flag: 0, beard: 'full', short: 1, tuck: 0 }, o);
  all.iran1 = ranks(c('dots', '#3f66b0', W), VERM, '#8a6a4a', { beard: 'full', hair: '#3a2420' });
  all.iran2 = ranks(c('dots', '#3f8a5e', W), YEL, '#5b4a6a', { beard: 'short', hair: '#5a2c1e', armor: c('mail', '#8b97ab', '#dbe1ea') });
  all.iran3 = ranks(c('stripe', '#d9a23a', CRIM, W), LAPIS, '#5f7280', { beard: 'point', dark: 1, hair: '#221722' });
  all.iran4 = ranks(c('leaf', '#4fa9a0', W, G), CRIM, '#6b4530', { beard: 'full', dark: 1, beardc: '#6f6468', hair: '#6f6468', armor: c('scale', '#9a8a6a', '#d9c9a0', W) });
  all.turan1 = ranks(c('dots', '#a3213a', W), YEL, '#4f3444', { beard: 'fork', hair: '#1f141d', armor: c('mail', '#6d7891', '#b0b9c8') });
  all.turan2 = ranks(c('stripe', '#c9632a', W, CRIM), '#1f6a68', '#3d2f56', { beard: 'point', dark: 1, hair: '#1f141d' });
  all.turan3 = ranks(c('leaf', '#6a4a8c', G, W), VERM, '#5f3d28', { beard: 'full', hair: '#3a241c', armor: c('mail', '#8a6a4a', '#d2b088') });
  all.turan4 = ranks(c('dots', '#8a5a3c', '#f0dca8'), LAPIS, '#46607c', { beard: 'short', dark: 1, stache: 2, hair: '#1f141d' });
  all.guard3 = as('guard', { robe: c('dots', '#3f8a5e', W), under: '#e9d3a2', sash: LAPIS, trousers: '#6b4530', beard: 'fork', hair: '#5a2c1e', armor: c('mail', '#8a7a5a', '#d9c9a0') });
  // more faces, so that nobody plays two parts that contradict each other
  all.astrologer = { robe: c('star', '#31417f', G, W), inner: '#e9d9b6', coat: c('dots', '#7a5a9a', G, W), sash: '#d9a23a', hat: 'turban', turban: '#dfe6ee', hatc: '#31417f', beard: 'point', beardc: '#8a7f83', hair: '#8a7f83' };
  all.priest = { robe: '#f5f0e4', inner: '#fdf9ef', plain: 1, trim: '#cfc3a6', sash: '#d9c9a0', hat: 'cap', hatc: '#f8f3e8', beard: 'long', white: 1 };
  all.scholar = { dark: 1, robe: c('leaf', '#8a5a3a', '#e2c78c', W), inner: WHITE, coat: c('vine', '#3d5f4c', '#d9bd6a', W), sash: '#a3533f', hat: 'turban', bookish: 1, turban: '#efe3c8', hatc: '#3d5f4c', beard: 'full', white: 1 };
  all.seller = { dark: 1, robe: '#93a873', inner: '#efe0c0', plain: 1, short: 1, trousers: '#4f5a6a', sash: '#c9a24a', apron: 1, hat: 'turban', turban: '#e2a04a', hatc: '#7a2a1e', beard: 'short', beardc: '#b0a6a4', hair: '#b0a6a4', bare: 1, trim: '#efe6d2', boots: '#4a2e24' };
  all.merchant = { robe: c('stripe', '#4f8f9f', W, G), under: '#e9d3a2', inner: WHITE, sash: CRIM, hat: 'turban', turban: '#f3dcd4', hatc: '#4f8f9f', beard: 'point', hair: '#4a2c28' };
  all.oldman = { robe: '#b98f6a', inner: '#efe6d4', plain: 1, trim: '#e4d3b2', sash: '#5f7f8c', under: '#cfd6c0', hat: 'turban', turban: '#e4dcc4', hatc: '#8a6a4a', beard: 'full', white: 1 };
  all.lad = as('boy', { robe: '#7f9fb8', trousers: '#6b4a5a', sash: '#c9632a', hatc: '#c8553a', trim: '#e6eef2' }); all.lad2 = as('boy', { robe: '#c98a86', trousers: '#5b6f8a', sash: '#3f6f5e', hatc: '#e0b45a', trim: '#f3e3d0', dark: 1 });
  all.granny2 = as('granny', { robe: c('dots', '#a3563f', '#f3d8b0'), under: '#d9c79a', sash: '#3f6f7a', veil: '#e9dcc2' });
  all.mourner = as('mother', { robe: c('leaf', '#c98f3c', '#6a3a1c', W), under: '#5f8a5e', inner: '#f3ead6', sash: '#3f6b4a', veil: '#f8f4ea' });
  all.drummer = { dark: 1, robe: c('stripe', '#2f56a0', W, G), under: '#f0dca8', inner: '#efe0c0', short: 1, trousers: '#7a2a3a', sash: '#d9a23a', hat: 'band', hatc: '#c8322c', beard: 'short', hair: '#17111b' };
  all.drummer2 = { robe: c('stripe', '#a8412c', W, G), under: '#cfe0c4', inner: '#efe0c0', short: 1, trousers: '#3f4f6a', sash: '#1f6a68', hat: 'band', hatc: '#e0a83a', beard: 'short', hair: '#2a1a1c' };
  all.trumpeter = ranks(c('stripe', '#3f66b0', W, G), YEL, '#7a2a3a', { beard: 'short', hair: '#3a2420' }); all.trumpeter2 = ranks(c('stripe', '#a3213a', W, G), LAPIS, '#3d2f56', { beard: 'short', dark: 1, hair: '#1f141d' });
  all.sohrab.armlet = 1; all.sohrabbare = as('sohrab', { hat: 'curls' }); // the band on his arm, by which his father knows him too late
  all.lutist = { robe: c('bud', '#8a4a86', W, YEL), under: '#8fb0d8', inner: WHITE, sash: YEL, hat: 'turban', turban: '#f0e0b8', hatc: '#1f6a68', skin: 1, over: (g, dy) => lute(g, -4, dy - 246, -.46, 1) }; all.lutistrest = as('lutist', { over: (g, dy) => lute(g, 6, dy - 214, .16) });
  all.escort = { robe: c('leaf', '#7d5a9a', G, W), under: '#e6b04a', inner: WHITE, armor: c('scale', '#8a93a6', '#c3cad6'), sash: '#1f6a68', hat: 'cap', hatc: '#2f6b50', beard: 'point', hair: '#5a3420', short: 1, trousers: '#8e3a2c' }; // another guard of Salm: coat, cap and beard of his own
  all.guard.trousers = all.guardbare.trousers = '#2f3f72'; all.guard2.trousers = '#9a4632'; // dark blue and brick red: legs that can be seen on sand
  all.youth2torn = as('youth2', { over: (g, dy) => tear(g, dy) });
  function lute(g, x, y, a, play) { g.save(); g.translate(x, y); g.rotate(a); Folk.ITEMS.oud.draw(g); if (play) for (const k of [0, 1, 2, 3]) Pen.quill(g, [78 + k * 5.4, 6, 80 + k * 5.4, 1, 79 + k * 5.4, -4], 1.6, 4, 2.6, k % 2 ? '#e8bd94' : '#dfb087'); g.restore(); }
  function tear(g, dy) { // the collar torn open in grief
    g.save(); g.translate(0, dy); Pen.paint(g, 'M-9-313 L-13-298 L-6-292 L-11-278 L-2-272 L-5-256 L4-246 L7-262 L15-268 L11-282 L20-288 L16-302 L18-311 C9-306 -1-306 -9-313Z', '#f0cfa8', 1, '#87492d'); for (const q of ['M-9-313 L-22-300 L-17-292 L-24-282 L-13-280 L-11-278 L-6-292 L-13-298Z', 'M18-311 L29-299 L23-291 L30-280 L19-278 L11-282 L20-288 L16-302Z']) Pen.paint(g, q, '#fbf4e6', .9, '#8a7a78'); g.restore();
  }
  /* one face for Afrasiyab in every scene; at night he wears only a white shirt, and his crown stands beside the bed */
  Object.assign(all.afrasiyab, { skin: 1, face: { nose: .72, hook: .8, brow: .9, eye: .35, wide: .5, lip: .5, look: .6, wind: .6 } }); all.afrasiyabnight = as('afrasiyab', { robe: c('dots', '#efe7d6', '#d3c4a2', W), inner: '#dfe6ee', coat: 0, furred: 0, sleeve: 0, sash: '#9db6d2', trim: '#c9a86a', hat: 'cap', hatc: '#e9dfc8', plain: 1, long: 0 });
  /* young Pilsam, who asks the king of Turan to wait: wise and still without a beard */
  all.pilsam = { robe: c('bud', '#efd58e', CRIM, W), under: '#8fc3c0', inner: WHITE, coat: c('leaf', '#c9563c', '#f3d79a', W), sash: '#22357f', hat: 'cap', hatc: '#2f7f9a', hair: '#2a1a1c', furred: 1, skin: 0, size: .96, face: { wide: 1.12, brow: .1 } };
  /* Manuchehr as a boy; and the three men of the beaten army, first in helmet and mail over their working clothes, then without */
  all.manuchehryoung = as('manuchehr', { armor: 0, cape: 0, crowned: 0, beard: 0, stache: 0, hat: 'band', hatc: '#e6b04a', hair: '#1f141d', inner: WHITE, under: '#f0d9a0', coat: c('bud', VERM, G, W), sash: '#22357f', size: .8, skin: 2 });
  for (const [n, of, o] of [['lost1', 'farmer', { skin: 2, face: { nose: .3, hook: .4, brow: .5, eye: .5, wide: .6, lip: .5, look: .5, wind: .3 } }], ['lost2', 'herder', { skin: 1, face: { nose: .7, hook: .7, brow: .7, eye: .4, wide: .4, lip: .4, look: .5, wind: .6 } }], ['lost3', 'man', { skin: 1, face: { nose: .5, hook: .2, brow: .4, eye: .6, wide: .5, lip: .6, look: .5, wind: .5 } }]]) { all[n] = as(of, o); all[n + 'armed'] = as(of, { ...o, armor: c('mail', '#6d7891', '#b0b9c8'), hat: 'helm', plain: 0 }); }
  /* the hundred kinsmen of the king of Turan: old and young, each in his own dress, none of them armed */
  Object.assign(all, {
    kin1: { robe: c('bud', '#c8d6e2', '#6b7fa8', G), inner: WHITE, coat: c('vine', '#8e1f33', G, W), sash: '#e6b04a', hat: 'turban', turban: '#f3e9d2', hatc: '#8e1f33', beard: 'long', white: 1, furred: 1 },
    kin2: { dark: 1, robe: c('star', '#e2b54e', CRIM, W), inner: '#efe0c0', coat: c('leaf', '#23605c', G, W), sash: VERM, hat: 'cap', hatc: '#23605c', beard: 'full', stache: 2, hair: '#1f141d', furred: 1, size: 1.03 },
    kin3: { robe: c('cloud', '#dd8f86', W, G), under: '#bfe0d2', inner: WHITE, sash: '#22357f', hat: 'band', hatc: '#e6b04a', size: .9 },
    kin4: { robe: c('leaf', '#4f8f6a', G, W), under: '#f0c98a', inner: WHITE, sash: '#a3213a', hat: 'turban', turban: '#f3d3cc', hatc: '#4f8f6a', beard: 'point', hair: '#4a2c28' },
    kin5: { dark: 1, robe: c('pearl', '#6a4a92', G, W), inner: '#f0dca8', coat: c('stripe', '#c98a3e', '#5b2a1c', W), sash: '#4fa9a0', hat: 'cap', hatc: '#6a4a92', beard: 'fork', hair: '#17111b' },
    kin6: { robe: c('dots', '#cf5a34', '#f8e6c0'), under: '#dfe6ee', inner: WHITE, short: 1, trousers: '#5f7fae', sash: '#2f6b50', hat: 'round', hatc: '#2f7f79', size: .8 },
    kin7: { robe: c('vine', '#7ea6cc', W, G), under: '#d9584a', inner: WHITE, sash: '#6a2450', hat: 'turban', turban: '#ecc766', hatc: '#2b3f9b', beard: 'short', hair: '#6d4027', size: .98 },
    kin8: { dark: 1, robe: c('stripe', '#96603c', W, G), inner: '#efe0c0', coat: c('cloud', '#33507e', '#c9d6e6', W), sash: '#c8322c', hat: 'turban', turban: '#dfe6da', hatc: '#96603c', beard: 'full', beardc: '#8c8288', hair: '#8c8288', furred: '#8a7a6c' }
  });
  /* the stories of Esfandiyar and Piran: the wounded and the healed Rostam, Rostam with the feather, the blinded prince, the astrologer, Piran without his helmet and with the pierced ear, Farangis in tears */
  const shaft = (g, x, y, X, Y) => { const { quill, GLINE, dot } = Pen, a = Math.atan2(Y - y, X - x), m = Math.cos(a), n = Math.sin(a); dot(g, x, y, 5.4, '#a3131f'); quill(g, [x, y, (x + X) / 2, (y + Y) / 2, X, Y], 5.4, 5.4, 5.4, GLINE); quill(g, [x + m, y + n, (x + X) / 2, (y + Y) / 2, X - m, Y - n], 3.4, 3.4, 3.4, '#d9b06a'); quill(g, [X - n * 2.4, Y + m * 2.4, X + m * 4, Y + n * 4, X + n * 1.4, Y - m * 1.4], 1.4, 2.6, .3, '#e9cf9a'); };
  all.rostambare = as('rostamold', { hat: 'band', hatc: '#e9dcc0', over(g, dy) { Pen.dot(g, 27, -276 + dy, 3.4, '#a3131f'); } });
  all.rostamhurt = as('rostamold', { hat: 'band', hatc: '#e9dcc0', over(g, dy) { shaft(g, 30, -280 + dy, 58, -324 + dy); shaft(g, 13, -262 + dy, 20, -316 + dy); Pen.quill(g, [30, -277 + dy, 31, -268 + dy, 29.6, -258 + dy], 1.8, 1.6, .4, '#a3131f'); Pen.quill(g, [13, -259 + dy, 13.6, -252 + dy, 12.6, -244 + dy], 1.8, 1.4, .4, '#a3131f'); } });
  all.rostamfeather = as('rostamold', { over(g, dy) { g.save(); g.translate(-13, -204 + dy); g.rotate(-.62); Folk.feather(g, 142); g.restore(); } });
  all.esfandiyarblind = as('esfandiyar', { hat: 'curls', crowned: 0, cape: 0, mark(g) { const { paint, quill, dot } = Pen, p = paint(g, 'M-19.4-10.4 C-8-12.6 8-12.6 18.4-10.8 L18.6 2.4 C8 .8 -8 1 -18.8 3.4Z', '#f8f3e8', .9, '#8f857e'); quill(g, [-18, -7, -2, -9, 17.6, -8], .2, .6, .2, '#a79d98'); quill(g, [-18, .4, -2, -2, 17.6, -.6], .2, .6, .2, '#a79d98'); quill(g, [-9, -4, 2, -5.4, 15, -4.2], .5, 1.9, .5, '#b01d2a'); paint(g, 'M-18-9 C-27-10 -31-4 -35 3 C-29 2 -23 0 -18.6-2Z', '#f8f3e8', .8, '#8f857e'); paint(g, 'M-18.4-5 C-25-3 -27 6 -29 14 C-24 11 -20 5 -18 0Z', '#efe8da', .8, '#8f857e'); } });
  all.astrologer = { robe: c('star', '#22357f', G, W), inner: WHITE, coat: c('cloud', '#5c3a80', G, W), sash: YEL, hat: 'turban', turban: '#e8e4f0', hatc: '#22357f', beard: 'long', white: 1, bookish: 1, long: 1 };
  all.piranbare = as('piran', { hat: 'band', hatc: LAPIS, crownbare: 1 });
  all.piranear = as('piran', { hat: 'band', hatc: LAPIS, crownbare: 1, mark(g) { const { quill, dot } = Pen; dot(g, -19.8, 4.4, 1.9, '#6d1420'); dot(g, -19.8, 4.4, 1.3, '#c8202c'); quill(g, [-19.8, 5, -20.4, 9, -19.4, 13], 1.2, 1.1, .5, '#b01d2a'); } });
  all.farangisweep = as('farangis', { tear: 1 });
  all.builder = all.builderb; Object.defineProperty(all, 'you', { value: (girl) => { all.builder = girl ? all.builderg : all.builderb; } }); // the player: a girl or a boy
  return all;
})();
