// The perfect pairs: two gods that are made for each other. Fused, they aren't a god with a touch any more but somebody new, with rules of their own,
// two cards nobody else has, and a huge move. Only this way round: the first is who you play. rules.js calls this
const W3 = 'worth 3 times as much';
const DEF = {
  fireswarm: { body: 'hive', soul: 'furnace', n: 'The Fireswarm', c: '#ff6a1e', t: 'Fire bees', d: 'Whatever your bees sting burns for 2, and so does what’s right next to it. Every 5th building that burns down hatches one more bee, 3 per island at most.', cards: ['pp_wax', 'pp_spark'] },
  frostbite: { body: 'beast', soul: 'winter', n: 'The Frostbite', c: '#7ac8f0', t: 'Cold feet', d: 'Wherever it steps, the 4 tiles around freeze, and what’s frozen takes twice the damage. Frozen food fills it up twice as much.', cards: ['pp_slide', 'pp_dinner'] },
  livewire: { body: 'snake', soul: 'storm', n: 'The Live Wire', c: '#5a78f0', t: 'Live wire', d: 'Whatever it runs over or squeezes is struck by lightning, which jumps on to the closest building.', cards: ['pp_cable', 'pp_dart'] },
  bloodsun: { body: 'sun', soul: 'vamp', n: 'The Blood Sun', c: '#c81e34', t: 'Red light', d: 'Everything your ray brings down sends a bat to the closest building, which bites for 2. Every 4 give you 1 wrath, 5 per island at most.', cards: ['pp_dusk', 'pp_shade'] },
  goldpaw: { body: 'cat', soul: 'alch', n: 'The Golden Paw', c: '#f0a81e', t: 'Knock on gold', d: `Whatever goes over the edge turns the closest building to gold, ${W3}.`, cards: ['pp_beckon', 'pp_gilt'] },
  sirens: { body: 'choir', soul: 'tide', n: 'The Sirens', c: '#2aa4b4', t: 'Water music', d: 'Every sound brings the sea with it. Whatever stands in water is hit 1 harder by the next one.', cards: ['pp_swell', 'pp_lure'] },
  lavadrake: { body: 'drake', soul: 'mount', n: 'The Lava Dragon', c: '#e8481a', t: 'Lava breath', d: 'Its fire is lava. Where your fire brings something down, lava runs on over 4 tiles, just as hot. What lava brings down goes into your hoard, 5 per island at most.', cards: ['pp_rockz', 'pp_melt'] },
  drifter: { body: 'gun', soul: 'gale', n: 'The Drifter', c: '#c08a45', t: 'Windage', d: 'The wind carries your bullets on: what brings a building down flies on downwind, and hits the next 2 for 2.', cards: ['pp_tumble', 'pp_dusty'] },
  ghosttrain: { body: 'rail', soul: 'grave', n: 'The Ghost Train', c: '#6ad8a8', t: 'All aboard', d: 'Everyone in a building your train runs over gets off as a ghost, which hits the closest building for 2.', cards: ['pp_phantom', 'pp_haunted'] },
  springtide: { body: 'tide', soul: 'luna', n: 'The Spring Tide', c: '#5a7ae0', t: 'Pull of the Moon', d: 'Every other turn the moon is full: the 8 lowest tiles flood by themselves, whatever stands in water takes 2 more damage, and chains start 4 higher.', cards: ['pp_heavy', 'pp_hightide'] },
  hurricane: { body: 'storm', soul: 'gale', n: 'The Hurricane', c: '#8fb4d8', t: 'Thunder gusts', d: 'Every lightning strike comes with a gust: the next 2 buildings downwind are hit for 1 and charged.', cards: ['pp_eyewall', 'pp_front'] },
  barbecue: { body: 'furnace', soul: 'cook', n: 'The Barbecue', c: '#e0662a', t: 'Well done', d: 'Every 4 buildings that burn down are done: draw a card, free, 3 times per turn at most.', cards: ['pp_sauce', 'pp_skewer'] },
  avalanche: { body: 'winter', soul: 'flake', n: 'The Avalanche', c: '#a8d4f4', t: 'Rolling down', d: 'Whatever falls while it’s frozen starts to roll: a snowball runs 3 tiles downwind and hits for 1, 2 and 3.', cards: ['pp_powder', 'pp_slab'] },
  deepone: { body: 'cult', soul: 'fish', n: 'The Deep One', c: '#2a8a7a', t: 'From the deep', d: 'After every turn, something reaches out of the sea and takes the 3 priciest buildings within 2 tiles of the water. Everyone inside joins.', cards: ['pp_bait', 'pp_forest'] },
  blitz: { body: 'chess', soul: 'clock', n: 'The Blitz', c: '#c8a24a', t: 'Clock’s ticking', d: 'After each of the first 2 cards you play in a turn, all your pieces move right away.', cards: ['pp_premove', 'pp_flagf'] },
  midnight: { body: 'sam', soul: 'luna', n: 'The Midnight Blade', c: '#8a7ae0', t: 'Moonlight', d: 'Every building you cut down throws a crescent of light at the closest one, for 1. Every other turn the moon is full, and it’s 2.', cards: ['pp_cresc', 'pp_night'] }
};
// name, wrath, aim, element, text, for the ones only a pair has
const CARDS = {
  pp_wax: ['Burning wax', 1, 'tile', 'fire', u => `Pours over 9 tiles, hits for ${u ? 2 : 1} and sets them on fire. It sticks: bees sting twice as hard there.`],
  pp_spark: ['Fire drill', 1, 'none', 'fire', u => `Burning bees dive at the ${u ? 9 : 6} priciest buildings. Each hits for 1 and starts a fire.`],
  pp_slide: ['Slippery slope', 2, 'tile', 'ice', u => `The beast slides down this whole row and steps on everything in it.${u ? ' Costs 1.' : ''}`, 1],
  pp_dinner: ['Frozen dinner', 1, 'tile', 'ice', u => `Freezes 9 tiles. Then the beast jumps right into the middle, ${u ? 4 : 2} harder.`],
  pp_cable: ['Power line', 1, 'none', 'zap', u => `Lightning runs through its whole body and strikes everything next to it for ${u ? 2 : 1}.`],
  pp_dart: ['Like lightning', 1, 'tile', 'zap', u => `Darts up to 6 tiles this way and hits for ${u ? 3 : 2}. Lightning strikes the 4 tiles around its head.`],
  pp_dusk: ['Red evening', 2, 'none', 'light', u => `Your ray runs twice, right now.${u ? ' Costs 1.' : ''}`, 1],
  pp_shade: ['Long shadow', 1, 'tile', 'light', u => `Hits a building for ${u ? 6 : 4}. Its shadow falls over 3 tiles downwind and hits them for ${u ? 3 : 2}.`],
  pp_beckon: ['Come here, money', 1, 'none', 'hit', u => `Every golden building slides ${u ? 4 : 2} tiles to the edge that’s closest.`],
  pp_gilt: ['Gold plated', 1, 'tile', 'hit', u => `Turns 5 tiles to gold, ${W3}, and pushes the one in the middle ${u ? 5 : 3} tiles to the closest edge.`],
  pp_swell: ['Ground swell', 2, 'tile', 'water', u => `A wave rolls over this row and the ones next to it. Then all your singers sing.${u ? ' Costs 1.' : ''}`, 1],
  pp_lure: ['Come to us', 1, 'none', 'song', u => `The ${u ? 4 : 3} priciest buildings that stand in water walk out to sea.`],
  pp_rockz: ['Glowing rock', 1, 'tile', 'fire', u => `Hits a building for ${u ? 6 : 4} and what’s around it for 1. Whatever falls to it goes into your hoard.`],
  pp_melt: ['Molten river', 2, 'tile', 'fire', u => `Lava runs downhill from here over 9 tiles, as hot as your fire.${u ? ' Costs 1.' : ''}`, 1],
  pp_tumble: ['Tumbleweed', 1, 'tile', 'wind', u => `Rolls through this whole row or column with the wind and hits for ${u ? 3 : 2}. Everything that falls is a bullet for you.`],
  pp_dusty: ['Dust storm', 0, 'none', 'wind', u => `Hits ${u ? 9 : 5} random buildings for 1 and fills your cylinder up.`],
  pp_phantom: ['Off the rails', 1, 'tile', 'train', u => `The train leaves its tracks and runs through this whole row, for ${u ? 3 : 2}.`],
  pp_haunted: ['Haunted line', 1, 'none', 'ghost', u => `Everything right next to your tracks is hit for ${u ? 2 : 1}. For any other god, it’s 9 random buildings.`],
  pp_heavy: ['Drop the sea', 2, 'none', 'water', u => `The moon lifts the sea and drops it: everything that stands in water is hit for 2.${u ? ' Costs 1.' : ''}`, 1],
  pp_hightide: ['Moon’s early', 1, 'tile', 'water', u => `Floods ${u ? 9 : 5} tiles. The moon is full for the rest of this turn.`],
  pp_eyewall: ['Eyewall', 1, 'tile', 'wind', u => `The 16 tiles two steps from here are hit for ${u ? 2 : 1} and charged.`],
  pp_front: ['Squall front', 2, 'tile', 'zap', u => `A front moves over ${u ? 5 : 3} rows with the wind. It hits everything for 1 and charges it.`],
  pp_sauce: ['Hot sauce', 1, 'tile', 'fire', u => `Pours over 9 tiles and hits for ${u ? 2 : 1}. It burns like oil.`],
  pp_skewer: ['On a skewer', 1, 'tile', 'fire', u => `Goes through this whole row, hits for ${u ? 3 : 2} and sets everything on it on fire.`],
  pp_powder: ['Fresh powder', 1, 'none', 'ice', u => `Freezes ${u ? 18 : 12} buildings, the priciest first.`],
  pp_slab: ['White wall', 2, 'tile', 'ice', u => `Snow comes down over 3 whole rows with the wind: hits for 2, then freezes what still stands.${u ? ' Costs 1.' : ''}`, 1],
  pp_bait: ['Bait', 1, 'none', 'pull', u => `The ${u ? 5 : 3} cheapest buildings go into the sea. For every one, two members join.`],
  pp_forest: ['Forest of arms', 2, 'none', 'beast', u => `Arms come up under the ${u ? 9 : 6} priciest buildings and hit each for 3.`],
  pp_premove: ['Premove', 1, 'none', 'hit', u => `After this turn, all your pieces move ${u ? 'three times' : 'twice'} instead of once.`],
  pp_flagf: ['Flag down', 1, 'none', 'hit', u => `Time’s up for everything right next to your pieces: hits for ${u ? 3 : 2}.`],
  pp_cresc: ['Crescent', 1, 'tile', 'cut', u => `Cuts a half moon of 5 tiles for ${u ? 3 : 2}. They fall at once, without waiting for the sword.`],
  pp_night: ['Night walk', 1, 'none', 'cut', u => `He walks through the dark to the ${u ? 6 : 4} priciest buildings and cuts each for 2.`]
};
const HUGE = {
  fireswarm: ['Scorched sky', 'fire', () => 'All your bees fly out twice, on fire. Then everything that’s left burns.'],
  frostbite: ['The big freeze', 'ice', () => 'The whole island freezes. Then the beast jumps on the 6 priciest buildings, and the ice breaks all around.'],
  livewire: ['Bites its own tail', 'zap', () => 'It lies down around the whole island and bites its own tail. Lightning closes in from the shore to the middle, 1 harder with every ring.'],
  bloodsun: ['The last sunset', 'light', () => 'The sun comes down on the island: hits for 5 in the middle, and 1 less with every ring. You get 1 wrath for every 8 that fall.'],
  goldpaw: ['Spring cleaning', 'hit', () => 'Everything turns to gold. Then the whole island is swept 3 tiles towards the sea.'],
  sirens: ['Call of the deep', 'song', () => 'The sea rises over the whole island, and they sing twice. Every time, everything is hit for 2.'],
  lavadrake: ['The mountain wakes', 'fire', () => 'A volcano rises, and lava runs to the shore on all sides. It’s as hot as your fire, and 2 hotter. The rest burns.'],
  drifter: ['Twister at noon', 'wind', () => 'A twister full of bullets: 26 of them hit random buildings for 2, and each flies on.'],
  ghosttrain: ['Night express', 'train', () => 'The train comes out of the sky and runs through every row, one after the other, for 2. Everyone it hits gets off as a ghost.'],
  springtide: ['Moonfall tide', 'water', () => 'The moon comes so close that the sea stands up and follows it across the whole island. Hits for 2, floods, and hits again for 2.'],
  hurricane: ['Category six', 'wind', () => 'It turns around the island from the middle to the shore: everything is hit for 2, and then lightning strikes everything there is.'],
  barbecue: ['All you can grill', 'fire', () => 'The whole island goes on the grill. Every second row burns for 3, then it’s turned over, and the others do too.'],
  avalanche: ['Down it comes', 'ice', () => 'An avalanche goes down over the whole island with the wind. It hits for 1 where it starts, and 1 harder with every row, up to 5.'],
  deepone: ['It rises', 'beast', () => 'It stands up out of the sea. The shore is hit for 3 from all sides, then the 8 priciest buildings are taken down with it.'],
  blitz: ['Zero seconds', 'hit', () => 'Three queens join your pieces. Then everyone moves 5 times in a row, and goes on if there’s more to take.'],
  midnight: ['One night', 'cut', () => 'He’s everywhere at once. Every building is cut for 2, and whatever falls throws its light at the next one.']
};
function rules(Z) {
  const { B, C, X, Y, at, D4, UNIQ, later, say, DO, shuffle, rand, gap, square, towards, solid, taken, covered, dear, nearest, so, pull, edge, men, prize } = Z, N = () => Z.N, NN = () => Z.NN, MID = () => Z.MID;
  const all = (S, f = t => t.b) => S.t.map((_, i) => i).filter(i => f(S.t[i], i)), NB = i => D4.map(([a, b]) => at(X(i) + a, Y(i) + b)).filter(j => j >= 0), N8 = i => Z.N8(i).filter(j => j >= 0), sq = i => [i, ...N8(i)], plus = i => [i, ...NB(i)], row = y => Array.from({ length: N() }, (_, x) => at(x, y)), col = x => Array.from({ length: N() }, (_, y) => at(x, y)), open = (S, n = 99) => dear(S, 99).filter(j => !covered(S, j)).slice(0, n), once = (w, n) => (w.touched = (w.touched || 0) + 1) <= n;
  const line = (S, i, d, n) => { const [a, b] = D4[d], o = []; let j = i; while (o.length < n && (j = at(X(j) + a, Y(j) + b)) >= 0) o.push(j); return o; }, T_ = S => S.tt ||= {}, nearRing = j => Math.min(X(j), Y(j), N() - 1 - X(j), N() - 1 - Y(j)), across = (S, i) => S.wind % 2 ? col(X(i)) : row(Y(i)), strip = (S, i, n) => S.t.map((_, j) => j).filter(j => Math.abs(S.wind % 2 ? X(j) - X(i) : Y(j) - Y(i)) <= n), along = (S, i) => S.wind > 1 ? across(S, i).reverse() : across(S, i);
  const gild = (S, w, j, dt = 0) => { const t = S.t[j]; if (!t.b || UNIQ.has(t.b) || covered(S, j) || t.gold >= 3) return 0; t.gold = 3; w.ev.push({ t: w.t + dt, k: 'midas', i: j }); return 1; };
  // deep: these also count what a touch has set off itself
  const H = {
    fireswarm: { deep: 1, hit: (S, w, i, live, kind) => { if (kind != 'bug' || !once(w, 14)) return; for (const j of plus(i)) if (S.t[j].b && !w.fire.has(j)) { later(w, j == i ? .15 : .35, 'fire', j, 1); later(w, j == i ? .2 : .4, 'hit', j, 1, 'fire', -1); } }, fell: (S, w, i, k, kind) => { if (kind != 'fire') return; const T = T_(S); T.f = (T.f || 0) + 1; if (T.f % 5 || (T.b || 0) > 2) return; T.b = (T.b || 0) + 1; S.bees++; so(w, 'newbee', i); } },
    frostbite: { deep: 1, hit: (S, w, i, live, kind) => { if (kind == 'beast' && once(w, 9)) NB(i).forEach((j, z) => later(w, .2 + z * .04, 'freeze', j)); }, fell: (S, w, i, k, kind) => { if (kind == 'beast' && S.t[i].ice) { S.eat = (S.eat || 0) + 1; so(w, 'yum', i); } } },
    livewire: { hit: (S, w, i, live, kind) => { if (kind == 'snake' && once(w, 9)) { w.zap.delete(i); later(w, .1, 'zap', i, 1); later(w, .3, 'hop', i, 1, [i]); } } },
    bloodsun: { fell: (S, w, i, k, kind) => { if (kind != 'light') return; const T = T_(S), j = nearest(S, i, j => j != i && !covered(S, j) && !(w.bit_ || []).includes(j)); if (j >= 0 && once(w, 14)) { w.bit_ = [...w.bit_ || [], j]; so(w, 'sunbat', i, { to: j }); later(w, .45, 'hit', j, 2, 'beast', -1); } T.b = (T.b || 0) + 1; if (T.b % 4 || (T.hot || 0) > 4) return; T.hot = (T.hot || 0) + 1; if (w.card) S.wrath++; else S.next = (S.next || 0) + 1; so(w, 'drink', i, { n: T.hot }); w.ev.push({ t: w.t, k: 'wrath', i }); } },
    goldpaw: { deep: 1, fell: (S, w, i, k, kind) => { if (kind != 'cat' || !once(w, 9)) return; all(S, (t, j) => t.b && !UNIQ.has(t.b) && !(t.gold >= 3) && !covered(S, j)).sort((a, b) => gap(i, a) - gap(i, b) || B[S.t[b].b].v - B[S.t[a].b].v || a - b).slice(0, 1).forEach(j => gild(S, w, j, .15)); } },
    sirens: { more: (S, w, i, dir, kind) => kind == 'song' && S.t[i].wet ? 1 : 0, hit: (S, w, i, live, kind) => { if (kind == 'song' && once(w, 26)) later(w, .12, 'flood', i); } },
    lavadrake: { deep: 1, fell: (S, w, i, k, kind) => { const T = T_(S); if (kind == 'lava' && (T.h = (T.h || 0) + 1) < 6) { S.hoard = (S.hoard || 0) + 1; w.ev.push({ t: w.t + .1, k: 'hoard', i, n: S.hoard, d: 1 }); } if (kind == 'fire' && !w.lav?.has(i) && once(w, 4)) later(w, .2, 'runson', i, 4); } },
    drifter: { deep: 1, fell: (S, w, i, k, kind) => { if (kind != 'gun' || !once(w, 10)) return; const o = line(S, i, S.wind, 99).filter(j => S.t[j].b && !covered(S, j)).slice(0, 2); if (o.length) so(w, 'drift', i, { to: o.at(-1) }); o.forEach((j, z) => later(w, .2 + z * .1, 'hit', j, 2, 'gun', S.wind)); } }
  };
  const full = S => S.turn % 2 == 0 || T_(S).full, shore = (S, n) => all(S, (t, j) => t.b && !UNIQ.has(t.b) && !covered(S, j) && (nearRing(j) < n || NB(j).some(q => S.t[q].sea))), joinUp = (S, w, n, i) => { S.mem = Math.min(60, (S.mem || 0) + n); w.ev.push({ t: w.t, k: 'member', i, n, m: S.mem }); };
  const moves = (S, w, add, n, t0 = 0) => men(S).sort((a, b) => a - b).forEach((j, z) => add(t0 + z * .3, 'sends', j, n, 1)), voltage = (S, w, j) => { const t = S.t[j]; if (t.b && !covered(S, j) && !t.chg) { t.chg = 1; w.ev.push({ t: w.t, k: 'charge', i: j }); } };
  DO.voltage = (w, j) => voltage(w.S, w, j);
  Object.assign(H, {
    ghosttrain: { fell: (S, w, i, k, kind) => { if (kind != 'train' || !once(w, 16)) return; w.pend = w.pend || {}; later(w, .35, 'spook', i, 2); } },
    springtide: { chain: S => full(S) ? 4 : 0, more: (S, w, i) => full(S) && S.t[i].wet ? 2 : 0, deal: S => { const T = T_(S); T.full = 0; if (S.turn % 2) return; all(S, (t, j) => !t.wet && !t.ice && !solid(S, j) && !covered(S, j)).sort((a, b) => S.t[a].h - S.t[b].h || nearRing(a) - nearRing(b) || a - b).slice(0, 8).forEach(j => { S.t[j].wet = 1; S.t[j].oil = 0; }); } },
    hurricane: { hit: (S, w, i, live, kind) => { if (kind != 'zap' || !once(w, 9)) return; const o = line(S, i, S.wind, 99).filter(j => S.t[j].b && !covered(S, j)).slice(0, 2); if (o.length) so(w, 'gale', i, { d: S.wind, n: gap(i, o.at(-1)) }); o.forEach((j, z) => { later(w, .2 + z * .1, 'hit', j, 1, 'wind', S.wind); later(w, .26 + z * .1, 'voltage', j); }); } },
    barbecue: { deep: 1, fell: (S, w, i, k, kind) => { if (kind != 'fire' && kind != 'lava') return; const T = T_(S); T.g = (T.g || 0) + 1; if (T.g % 4 || (T.got || 0) > 2) return; T.got = (T.got || 0) + 1; const n = S.hand.length; pull(S, 1); if (S.hand.length > n) S.hand[S.hand.length - 1] = { ...S.hand.at(-1), zero: 1 }; so(w, 'done_', i); } },
    avalanche: { deep: 1, fell: (S, w, i, k, kind) => { if (kind == 'ball' || !S.t[i].ice && kind != 'ice' || !once(w, 7)) return; const L = line(S, i, S.wind, 3); if (!L.length) return; so(w, 'snowb', L[0], { to: L }); L.forEach((j, z) => later(w, .3 + z * .28, 'hit', j, z + 1, 'ball', S.wind)); } },
    deepone: { end: (S, after) => { const o = dear(S, 99).filter(j => shore(S, 2).includes(j)).slice(0, 3); if (o.length) after('soul', o[0], (w, add) => o.forEach((j, z) => { so(w, 'reach', j, { d: edge(S, j) }, z * .4); add(.55 + z * .4, 'taken', j); })); } },
    blitz: { card: (S, w, i, c) => { const T = T_(S), a = men(S); if ((T.mv || 0) > 1 || !a.length) return; T.mv = (T.mv || 0) + 1; so(w, 'tick_', a[0]); a.forEach((j, z) => later(w, .15 + z * .12, 'sends', j, 1)); }, deal: S => { T_(S).mv = 0; }, end: (S, after) => { const n = T_(S).pre || 0; T_(S).pre = 0; if (n && men(S).length) after('soul', men(S)[0], (w, add) => { so(w, 'tick_', men(S)[0]); for (let z = 0; z < n; z++) moves(S, w, add, 0, z * 1.4); }); } },
    midnight: { deep: 1, fell: (S, w, i, k, kind) => { if (kind != 'cut' || !once(w, 12)) return; const j = nearest(S, i, j => j != i && !covered(S, j)); if (j < 0) return; so(w, 'cresc', i, { to: j, full: full(S) ? 1 : 0 }); later(w, .25, 'hit', j, full(S) ? 2 : 1, 'light', towards(i, j)); } }
  });
  DO.taken = (w, j) => { const S = w.S; if (!S.t[j].b) return; DO.hit(w, j, 99, 'beast', edge(S, j)); if (!S.t[j].b) joinUp(S, w, 1, j); };
  DO.baited = (w, j) => { const S = w.S; if (!S.t[j].b) return; so(w, 'seaward', j, { b: S.t[j].b, d: edge(S, j) }); DO.hit(w, j, 99, 'pull', edge(S, j)); joinUp(S, w, 2, j); };
  DO.nightcut = (w, j, n) => { const S = w.S, t = S.t[j]; if (!t.b || covered(S, j)) return; so(w, 'sam', j); if (S.god != 'sam') return DO.hit(w, j, n, 'cut', -1); t.cut = (t.cut || 0) + n; t.cx = (t.cx || 0) + 1; t.cdir = -1; S.strokes = (S.strokes || 0) + 1; S.lines = [...S.lines || [], [j, j, 0]]; };
  // lava that a fire has started. It doesn't start any more of it
  DO.runson = (w, i, n) => { const S = w.S, t0 = w.t, a = w.q.length, e = w.ev.length; Z.lava(w, i, n - (S.t[i].volc || 0)); for (const q of w.q.slice(a)) q.t += t0; for (const q of w.ev.slice(e)) q.t += t0; };
  DO.hoards = (w, i, n) => { const S = w.S, had = !!S.t[i].b; DO.hit(w, i, n, 'fire', -1); if (had && !S.t[i].b && S.hoard != null) { S.hoard++; w.ev.push({ t: w.t + .1, k: 'hoard', i, n: S.hoard, d: 1 }); } };
  DO.bulletsin = (w, n) => { const g = Z.revolver(w.S); for (let z = 0; z < n; z++) if (g.m.length < 6) g.m.push(''); n > 1 ? w.ev.push({ t: w.t, k: 'reload', i: MID() }) : so(w, 'bulletin', MID()); };
  DO.rolled = (w, i, n) => { const S = w.S, f0 = S.t[i].b; DO.hit(w, i, n, 'blow', S.wind); if (f0 && !S.t[i].b) { w.tum = (w.tum || 0) + 1; DO.bulletsin(w, 1); } };
  DO.seaward = (w, i) => { const S = w.S; if (!S.t[i].b) return; so(w, 'seaward', i, { b: S.t[i].b, d: edge(S, i) }); DO.hit(w, i, 99, 'song', edge(S, i)); };
  DO.thirst = (w, n0) => { const S = w.S, n = Math.floor((w.fell - n0) / 8); if (n > 0) { S.wrath = Math.min(24, S.wrath + n); w.ev.push({ t: w.t, k: 'wrath', i: MID() }); } };
  const shadow = (S, i) => [i, ...line(S, i, S.wind, 3)], runRow = (S, i) => { const r = row(Y(i)).filter(j => !S.t[j].sea && !S.t[j].volc), q = S.beast; return q && X(q.i) > (N() - 1) / 2 ? r.reverse() : r; }, darts = (S, i) => S.snake ? Z.route(S, S.snake.b[0], i).slice(0, 6) : [i], skin = S => S.snake ? [...new Set(S.snake.b.flatMap(NB))].filter(j => !S.snake.b.includes(j)) : [], band = i => [0, -1, 1].flatMap(d => row(Y(i) + d)).filter(j => j >= 0), flowTo = (S, i, n) => { const o = [i], seen = new Set([i]); let c = i; while (o.length < n) { const q = NB(c).filter(j => !seen.has(j) && S.t[j].h <= S.t[c].h && !solid(S, j)).sort((a, b) => (S.t[b].b ? 1 : 0) - (S.t[a].b ? 1 : 0) || S.t[a].h - S.t[b].h || a - b)[0]; if (q == null) break; o.push(q); seen.add(q); c = q; } return o; };
  const AIM = {
    pp_wax: (S, k, i) => sq(i), pp_spark: (S, k, i, u) => open(S, u ? 9 : 6), pp_slide: (S, k, i) => runRow(S, i), pp_dinner: (S, k, i) => sq(i), pp_cable: S => skin(S), pp_dart: (S, k, i) => { const r = darts(S, i); return [...new Set([...r, ...NB(r.at(-1) ?? i)])]; },
    pp_shade: (S, k, i) => shadow(S, i), pp_beckon: S => all(S, (t, j) => t.b && t.gold > 1 && !covered(S, j)), pp_gilt: (S, k, i) => plus(i), pp_swell: (S, k, i) => band(i), pp_lure: (S, k, i, u) => dear(S, 99).filter(j => S.t[j].wet && !UNIQ.has(S.t[j].b) && !covered(S, j)).slice(0, u ? 4 : 3), pp_rockz: (S, k, i) => sq(i), pp_tumble: (S, k, i) => along(S, i),
    pp_phantom: (S, k, i) => row(Y(i)), pp_haunted: S => S.line ? [...new Set(S.line.flatMap(NB))].filter(j => !S.line.includes(j)) : [], pp_heavy: S => all(S, (t, j) => t.b && t.wet && !covered(S, j)), pp_hightide: (S, k, i, u) => u ? sq(i) : plus(i), pp_eyewall: (S, k, i) => S.t.map((_, j) => j).filter(j => square(i, j) == 2), pp_front: (S, k, i, u) => strip(S, i, u ? 2 : 1), pp_sauce: (S, k, i) => sq(i), pp_skewer: (S, k, i) => row(Y(i)),
    pp_powder: (S, k, i, u) => dear(S, 99).filter(j => !S.t[j].ice && !covered(S, j)).slice(0, u ? 18 : 12), pp_slab: (S, k, i) => strip(S, i, 1), pp_bait: (S, k, i, u) => dear(S, 99).filter(j => !UNIQ.has(S.t[j].b) && !covered(S, j)).reverse().slice(0, u ? 5 : 3), pp_forest: (S, k, i, u) => open(S, u ? 9 : 6), pp_flagf: S => [...new Set(men(S).flatMap(N8))].filter(j => !S.t[j].man), pp_cresc: (S, k, i) => { const [a, b] = D4[S.wind], f = [[0, 0], [b, a], [-b, -a], [b * 2 - a, a * 2 - b], [-b * 2 - a, -a * 2 - b]]; return f.map(([x, y]) => at(X(i) + x, Y(i) + y)).filter(j => j >= 0); }, pp_night: (S, k, i, u) => open(S, u ? 6 : 4)
  };
  const lineUp_ = (S, T) => { const [a, b] = D4[S.wind], c = (N() - 1) / 2; return T.slice().sort((p, q) => (X(p) - X(q)) * a + (Y(p) - Y(q)) * b || p - q).map(j => [j, (X(j) - c) * a + (Y(j) - c) * b + c]); };          // how far the wind has to go to get there
  const ACT = {
    pp_wax: (S, w, { i, u, add, T }) => { so(w, 'wax', i); T.forEach((j, z) => { const dt = .3 + square(i, j) * .1 + z * .015; add(dt, 'sticky', j); add(dt + .1, 'hit', j, u ? 2 : 1, 'fire', -1); add(dt + .25, 'fire', j, 1); }); },
    pp_spark: (S, w, { u, add }) => open(S, u ? 9 : 6).forEach((j, z) => { so(w, 'firebee', j, { from: Z.homeNest(S, j) }, z * .1); add(.5 + z * .1, 'hit', j, 1, 'bug', -1); add(.6 + z * .1, 'fire', j, 1); }),
    pp_slide: (S, w, { i, add, T }) => { so(w, 'slidez', T[0] ?? i, { to: T }); T.forEach((j, z) => S.t[j].b && add(.3 + z * .16, 'stomp', j, 0)); const end = T.at(-1); if (end != null && !S.t[end].b) add(.35 + T.length * .16, 'stomp', end, 0); T.forEach((j, z) => add(.5 + z * .16, 'freeze', j)); },
    pp_dinner: (S, w, { i, u, add, T }) => { so(w, 'chill', i); T.forEach((j, z) => add(.1 + z * .03, 'freeze', j)); add(.75, 'thawed'); add(.8, 'stomp', Z.ashore(S, i), u ? 4 : 2); },
    pp_cable: (S, w, { u, add, T }) => { so(w, 'cable', S.snake?.b[0] ?? MID(), { to: S.snake?.b || [] }); T.forEach((j, z) => add(.35 + z * .03, 'zap', j, u ? 2 : 1)); },
    pp_dart: (S, w, { i, u, add }) => { const r = darts(S, i); r.forEach((j, z) => add(z * .13, 'slither', j, u ? 3 : 2)); const e = r.at(-1) ?? i; so(w, 'flash_', e, {}, r.length * .13 + .1); NB(e).forEach((j, z) => add(r.length * .13 + .2 + z * .08, 'zap', j, 1)); add(r.length * .13 + .5, 'squeeze', 3); },
    pp_dusk: (S, w, { u }) => { let t = 0; so(w, 'dusk_', MID()); for (let z = 0; z < 2; z++) t += Z.shine(S, w, t, 0) + .25; },
    pp_shade: (S, w, { i, u, add, T }) => { so(w, 'shadow', i, { to: T, d: S.wind }); add(.3, 'hit', i, u ? 6 : 4, 'light', S.wind); T.slice(1).forEach((j, z) => add(.5 + z * .1, 'hit', j, u ? 3 : 2, 'light', S.wind)); },
    pp_beckon: (S, w, { u, add, T }) => { so(w, 'beckon', MID()); T.slice().sort((a, b) => nearRing(a) - nearRing(b)).forEach((j, z) => add(.45 + z * .12, 'shoo', j, edge(S, j), u ? 4 : 2)); },
    pp_gilt: (S, w, { i, u, add, T }) => { so(w, 'gilt', i); T.forEach((j, z) => gild(S, w, j, .1 + z * .07)); add(.6, 'shoo', i, edge(S, i), u ? 5 : 3); },
    pp_swell: (S, w, { i, add, T }) => { so(w, 'swell', i, { y: Y(i) }); T.forEach(j => { add(.1 + X(j) * .09, 'flood', j); }); add(.4 + N() * .09, 'choirs', 1); },
    pp_lure: (S, w, { add, T }) => { so(w, 'lure', MID(), { to: T }); T.forEach((j, z) => add(.6 + z * .25, 'seaward', j)); },
    pp_rockz: (S, w, { i, u, add, T }) => { so(w, 'glowrock', i); add(.5, 'hoards', i, u ? 6 : 4); T.slice(1).forEach(j => add(.55, 'hoards', j, 1)); add(.7, 'fire', i, 1); },
    pp_melt: (S, w, { i, u }) => { so(w, 'melts', i); Z.lava(w, i, 9 - (S.t[i].volc || 0)); }, pp_tumble: (S, w, { u, add, T }) => { so(w, 'tumble', T[0], { to: T, d: S.wind }); T.forEach((j, z) => S.t[j].b && add(.35 + z * .16, 'rolled', j, u ? 3 : 2)); },
    pp_dusty: (S, w, { u, add }) => { so(w, 'dusty', MID(), { d: S.wind }); shuffle(S, open(S)).slice(0, u ? 9 : 5).forEach((j, z) => add(.3 + z * .07, 'hit', j, 1, 'blow', S.wind)); w.unsure = 1; add(.2, 'bulletsin', 6); },
    /* ---- the huge moves ---- */
    p_fireswarm: (S, w, { add }) => { const c = Z.homeNest(S, MID()), n = Math.max(8, Z.flock(S) * 2); so(w, 'swarmz', c); add(.2, 'seek', c, n, { seen: [], mul: 1, from: c }); S.t.forEach((t, j) => add(2.4 + square(MID(), j) * .2, 'fire', j, 1, 1)); },
    p_frostbite: (S, w, { add }) => { S.t.forEach((t, j) => add(.1 + square(MID(), j) * .15, 'freeze', j)); add(1.05, 'thawed'); const o = []; for (const j of open(S)) if (o.length < 6 && !o.some(q => square(q, j) < 2)) o.push(j); o.forEach((j, z) => { add(1.2 + z * .6, 'stomp', j, 4); N8(j).forEach(m => add(1.4 + z * .6, 'hit', m, 1, 'beast', towards(j, m))); }); },
    p_livewire: (S, w, { add }) => { const m = nearRing(MID()); for (let r = 0; r <= m; r++) { const L = S.t.map((_, j) => j).filter(j => nearRing(j) == r).sort((a, b) => Math.atan2(Y(a) - (N() - 1) / 2, X(a) - (N() - 1) / 2) - Math.atan2(Y(b) - (N() - 1) / 2, X(b) - (N() - 1) / 2)); so(w, 'hoop', L[0], { to: L, r }, r * .75); L.forEach((j, z) => add(r * .75 + z / L.length * .6, 'hit', j, r + 2, 'zap', -1)); } },
    p_bloodsun: (S, w, { add }) => { S.t.forEach((t, j) => t.b && add(square(MID(), j) * .22, 'hit', j, Math.max(1, 5 - square(MID(), j)), 'light', j == MID() ? -1 : towards(MID(), j))); add(2.2, 'thirst', 0); },
    p_goldpaw: (S, w, { add }) => { all(S).forEach(j => gild(S, w, j, square(MID(), j) * .1)); for (let z = 0; z < 3; z++) { so(w, 'pawsweep', MID(), { d: S.wind, z }, .9 + z * .6); add(1.1 + z * .6, 'sweep', MID(), S.wind); } },
    p_sirens: (S, w, { add }) => { S.t.forEach((t, j) => add(.1 + Y(j) * .08, 'flood', j)); for (let z = 0; z < 2; z++) { so(w, 'chorus', MID(), {}, .9 + z * 1.1); S.t.forEach((t, j) => add(1.05 + z * 1.1 + square(MID(), j) * .1, 'hit', j, 1, 'song', j == MID() ? -1 : towards(MID(), j))); } },
    p_lavadrake: (S, w, { add }) => { const n = Z.heat(S) + 2, o = S.t.map((_, j) => j).filter(j => X(j) == X(MID()) || Y(j) == Y(MID()) || Math.abs(X(j) - X(MID())) == Math.abs(Y(j) - Y(MID()))); so(w, 'wakes', MID()); o.forEach(j => { add(.2 + square(MID(), j) * .22, 'hit', j, n, 'fire', j == MID() ? -1 : towards(MID(), j)); add(.25 + square(MID(), j) * .22, 'fire', j, 1, 1); }); S.t.forEach((t, j) => { if (!o.includes(j)) add(1.5 + square(MID(), j) * .1, 'fire', j, 1, 1); }); },
    p_drifter: (S, w, { add }) => { for (let z = 0; z < 26; z++) add(.2 + z * .11, 'twisted', 2); }
  };
  DO.sticky = (w, j) => { const S = w.S; if (solid(S, j) || covered(S, j)) return; S.t[j].honey = 1; say(w, 'honey', j); }; DO.thawed = w => { w.iced.clear(); };
  DO.twisted = (w, n) => { const S = w.S, o = all(S, (t, j) => t.b && !covered(S, j)); if (!o.length) return; const j = Z.pick(S, o); so(w, 'twist', j); DO.hit(w, j, n, 'gun', S.wind); };
  Object.assign(ACT, {
    pp_phantom: (S, w, { i, u, add, T }) => { so(w, 'train', T[0], { to: T, ghost: 1 }); T.forEach((j, z) => add(.5 + z * .11, 'hit', j, u ? 3 : 2, 'train', 0)); },
    pp_haunted: (S, w, { u, add, T }) => { const L = T.length ? T : shuffle(S, open(S)).slice(0, 9); if (!T.length) w.unsure = 1; L.forEach((j, z) => { so(w, 'boo_', j, {}, z * .04); add(.3 + z * .04, 'hit', j, u ? 2 : 1, 'ghost', -1); }); },
    pp_heavy: (S, w, { add, T }) => { so(w, 'heavy', MID(), { to: T }); T.forEach((j, z) => add(.55 + z * .02, 'hit', j, 2, 'water', -1)); },
    pp_hightide: (S, w, { i, u, add, T }) => { so(w, 'moonup', i); T_(S).full = 1; T.forEach((j, z) => add(.25 + z * .05, 'flood', j)); },
    pp_eyewall: (S, w, { i, u, add, T }) => { so(w, 'eyew', i); T.forEach((j, z) => { add(.3 + z * .03, 'hit', j, u ? 2 : 1, 'wind', -1); add(.34 + z * .03, 'voltage', j); }); },
    pp_front: (S, w, { i, add, T }) => { so(w, 'front_', i, { d: S.wind, to: T }); lineUp_(S, T).forEach(([j, d]) => { add(.2 + d * .13, 'hit', j, 1, 'wind', S.wind); add(.26 + d * .13, 'voltage', j); }); },
    pp_sauce: (S, w, { i, u, add, T }) => { so(w, 'sauce_', i); T.forEach((j, z) => { add(.25 + square(i, j) * .1, 'oil', j); add(.32 + square(i, j) * .1, 'hit', j, u ? 2 : 1, 'fire', -1); }); add(.75, 'fire', i, 1); },
    pp_skewer: (S, w, { i, u, add, T }) => { so(w, 'skewer', T[0], { to: T }); T.forEach((j, z) => { add(.35 + z * .05, 'hit', j, u ? 3 : 2, 'fire', 0); add(.55 + z * .05, 'fire', j, 1, 1); }); },
    pp_powder: (S, w, { add, T }) => { so(w, 'powder', MID()); T.forEach((j, z) => add(.2 + z * .05, 'freeze', j)); },
    pp_slab: (S, w, { add, T }) => { so(w, 'whitew', T[0], { d: S.wind, to: T }); lineUp_(S, T).forEach(([j, d]) => { add(.3 + d * .14, 'hit', j, 2, 'ball', S.wind); add(.45 + d * .14, 'freeze', j); }); },
    pp_bait: (S, w, { add, T }) => T.forEach((j, z) => add(.2 + z * .3, 'baited', j)), pp_forest: (S, w, { add, T }) => T.forEach((j, z) => { so(w, 'cult', j, {}, z * .12); add(.45 + z * .12, 'hit', j, 3, 'beast', -1); }),
    pp_premove: (S, w, { u }) => { T_(S).pre = u ? 2 : 1; so(w, 'clock_', MID()); }, pp_flagf: (S, w, { u, add, T }) => { so(w, 'clock_', MID()); T.forEach((j, z) => S.t[j].b && add(.45 + z * .03, 'hit', j, u ? 3 : 2, 'blow', -1)); },
    pp_cresc: (S, w, { i, u, add, T }) => { so(w, 'halfm', i, { to: T, d: S.wind }); T.forEach((j, z) => add(.25 + z * .04, 'hit', j, u ? 3 : 2, 'cut', -1)); }, pp_night: (S, w, { add, T }) => T.forEach((j, z) => add(.15 + z * .14, 'nightcut', j, 2)),
    /* ---- the huge moves of the second eight ---- */
    p_ghosttrain: (S, w, { add }) => { for (let y = 0; y < N(); y++) { const r = row(y); so(w, 'express', r[0], { to: r, y }, y * .95); (y % 2 ? r.slice().reverse() : r).forEach((j, z) => add(.2 + y * .95 + z * .1, 'hit', j, 2, 'train', y % 2 ? 2 : 0)); } },
    p_springtide: (S, w, { add }) => { so(w, 'moonnear', MID(), { d: S.wind }); lineUp_(S, S.t.map((_, j) => j)).forEach(([j, d]) => { add(.2 + d * .18, 'hit', j, 2, 'water', S.wind); add(.3 + d * .18, 'flood', j); add(.6 + N() * .18 + d * .1, 'hit', j, 2, 'water', (S.wind + 2) % 4); }); },
    p_hurricane: (S, w, { add }) => { so(w, 'turning', MID()); S.t.forEach((t, j) => { const a = Math.atan2(Y(j) - (N() - 1) / 2, X(j) - (N() - 1) / 2) / 6.283 + .5; add(.2 + square(MID(), j) * .4 + a * .35, 'hit', j, 2, 'wind', -1); if (t.b) add(2.1 + (j * 7 % NN()) / NN() * .9, 'zap', j, 1); }); },
    p_barbecue: (S, w, { add }) => { for (const h of [0, 1]) { so(w, h ? 'flipz' : 'grill', MID(), { h }, h * 1.5); S.t.forEach((t, j) => { if (Y(j) % 2 != h) return; add(.3 + h * 1.5 + X(j) * .05, 'hit', j, 3, 'fire', -1); add(.4 + h * 1.5 + X(j) * .05, 'fire', j, 1, 1); }); } },
    p_avalanche: (S, w, { add }) => { so(w, 'bigone', MID(), { d: S.wind }); lineUp_(S, S.t.map((_, j) => j)).forEach(([j, d]) => { add(.2 + d * .3, 'hit', j, Math.min(5, 1 + Math.round(d)), 'ball', S.wind); add(.35 + d * .3, 'freeze', j); }); },
    p_deepone: (S, w, { add }) => { so(w, 'rises', MID()); const L = S.t.map((_, j) => j).filter(j => nearRing(j) == 0 || NB(j).some(q => S.t[q].sea)); L.forEach((j, z) => add(.2 + z / L.length * .6, 'hit', j, 3, 'beast', towards(j, MID()))); add(1.2, 'hauled', 8); },
    p_blitz: (S, w, { add }) => { for (let z = 0; z < 3; z++) { const j = open(S)[z * 2] ?? MID(); add(z * .25, 'drops', j, 'q', 2); } add(1.1, 'rush', 5); },
    p_midnight: (S, w, { add }) => { w.plain = 1; so(w, 'onenight', MID()); const L = all(S), a = shuffle(S, L); a.forEach((j, z) => add(.3 + z * .055, 'hit', j, 2, 'cut', -1)); }
  });
  DO.hauled = (w, n) => { const S = w.S; dear(S, 99).filter(j => !UNIQ.has(S.t[j].b) && !covered(S, j)).slice(0, n).forEach((j, z) => { so(w, 'reach', j, { d: edge(S, j) }, z * .16); later(w, .4 + z * .16, 'taken', j); }); };
  DO.rush = (w, n) => { const S = w.S; for (let z = 0; z < n; z++) men(S).sort((a, b) => a - b).forEach((j, q) => later(w, z * 1.1 + q * .12, 'sends', j, 1, 1)); };
  return { H, AIM, ACT };
}
module.exports = { DEF, CARDS, HUGE, rules };
