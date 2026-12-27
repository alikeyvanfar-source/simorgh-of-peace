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
    rostam: { robe: c('tiger', '#a8652f', '#35180f', '#e9cf9a'), armor: c('tiger', '#b8722f', '#35180f', '#f0dcae'), inner: WHITE, under: c('bud', LAPIS, G, W), lining: '#f5efe2', sash: '#1f6a68', gem: '#2b3a9b', hat: 'leopard', beard: 'fork', hair: '#6d3018', stache: 2, size: 1.13, short: 1, trousers: '#d98d94', boots: '#241d28' },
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
    guard: { robe: c('leaf', '#3f6f92', G, W), under: '#e2622c', inner: WHITE, armor: c('mail', '#7f8ba0', '#c4ccd8'), sash: VERM, hat: 'helm', beard: 'short', stache: 2, short: 1, trousers: '#e4cfa4' },
    guard2: { robe: c('star', '#b5461f', G, W), under: '#8fb0d8', inner: WHITE, armor: c('mail', '#6d7891', '#b0b9c8'), sash: LAPIS, hat: 'helm', beard: 'full', short: 1, trousers: '#93a873' },
    guardbare: { robe: c('leaf', '#3f6f92', G, W), under: '#e2622c', inner: '#efe0c0', sash: VERM, hat: 'band', hatc: '#3f6f92', beard: 'short', stache: 2, short: 1, trousers: '#e4cfa4' },
    envoy: { robe: '#927e66', inner: '#e9d9b6', coat: c('stripe', '#5f7280', '#d9c4a0', W), sash: '#a0523a', hat: 'turban', turban: '#efe6d2', hatc: '#5f7280', beard: 'long', beardc: '#b3a8aa', hair: '#b3a8aa', trim: '#d9c4a0' },
    // the two banks of the game, their council and the people of the exercises
    builder: { robe: c('stripe', '#3a9a8e', W, G), under: '#efe0c0', inner: WHITE, short: 1, trousers: '#6b4530', sash: VERM, hat: 'turban', turban: '#f0dca8', hatc: VERM, size: .98 },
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
    // who tells it
    teller: { robe: c('stripe', '#f0e4c8', '#a8321c', '#1f6a68'), inner: WHITE, coat: c('vine', '#0f5560', G, W), sash: '#a8321c', hat: 'turban', hatc: '#b8261c', beard: 'full', beardc: '#c4bab6', hair: '#c4bab6', stache: 2 }
  };
  // the same person in another moment: the smith whose apron became the flag, a prince without his crown, Rostam without armor
  const as = (id, o) => Object.assign({}, all[id], o);
  all.kavehflag = as('kaveh', { apron: 0 }); all.irajbare = as('iraj', { hat: 'band', hatc: '#3a8f72' }); all.siavashbare = as('siavash', { hat: 'band', hatc: '#8fb0d8' });
  all.rostamplain = as('rostam', { armor: 0, short: 0, robe: c('leaf', '#c0532a', G, W), under: 0, inner: WHITE, coat: c('vine', TEAL, G, W), hat: 'turban', hatc: '#c0532a', plume: 1 });
  return all;
})();
