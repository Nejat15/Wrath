// Two gods in one. The body stays who it is: its cards, its rules, its level. The soul adds a touch of its own to everything the body does,
// three of its cards, its colours, and half of the name. A few pairs were made for each other (pairs.js).
// a: what the soul makes of the body's name, c: its colour, t: on the button, d: what it does, k: the cards it brings along, and the ones it may bring later
const SOUL = {
  storm:   { a: 'Thunder', c: '#ffd23f', t: 'Sparks', d: 'After every card, lightning strikes the 2 buildings closest to where it hit.', k: 'fork statik ball', l: 'thun flare wire' },
  tide:    { a: 'Drowned', c: '#3fa8e0', t: 'Wet feet', d: 'Whatever falls floods the tiles around it. After every turn, everything standing in water is hit for 1.', k: 'wave whale rain', l: 'geyser deep' },
  trick:   { a: 'Tricky', c: '#c04ad8', t: 'Never the same', d: 'Every different card you play in a turn starts your chains 1 higher.', k: 'swit prankc dice', l: 'rigg shelg swind swap' },
  gale:    { a: 'Howling', c: '#8fd4c8', t: 'Tailwind', d: 'After every card, the wind goes on from there, and hits the next 4 tiles for 2.', k: 'squall gust jet', l: 'squall hurr kite' },
  beast:   { a: 'Wild', c: '#4fb08a', t: 'Something’s coming', d: 'For every 6 buildings that fall, something big jumps on the most valuable one and hits for 3.', k: 'so_beast so_beast sink', l: 'so_beast' },
  void:    { a: 'Hollow', c: '#5a3aa8', t: 'Drain', d: 'After every turn, the 3 buildings closest to the middle are swallowed whole.', k: 'tug dense float', l: 'moon flip' },
  choir:   { a: 'Singing', c: '#ec8aa4', t: 'Everybody now', d: 'The first building every card brings down hits all others of its kind for 1.', k: 'toll high shock', l: 'toll refr' },
  grave:   { a: 'Haunted', c: '#8fcfa4', t: 'Ghosts', d: 'Every 3rd building that falls leaves a ghost. After every turn, each ghost attacks the nearest building.', k: 'poss bane reap', l: 'rot split' },
  hive:    { a: 'Buzzing', c: '#f2b02e', t: 'Bees inside', d: 'Every other building that falls lets a bee out. It stings the nearest one for 1.', k: 'so_hive so_hive locust', l: 'so_hive locust' },
  furnace: { a: 'Burning', c: '#ff5a1e', t: 'Hot hands', d: 'Whatever you hit catches fire, and so does what’s next to whatever falls.', k: 'kiln stars ember', l: 'meteor volcano' },
  winter:  { a: 'Frozen', c: '#9adcf8', t: 'Cold hands', d: 'Whatever survives a hit freezes. Frozen buildings take double.', k: 'frost glac bliz', l: 'hail bliz' },
  debt:    { a: 'Greedy', c: '#5a9a4a', t: 'Interest', d: 'Whatever survives a hit owes you 1. After your turn, everybody pays at once.', k: 'so_debt so_debt midas', l: 'so_debt midas' },
  arch:    { a: 'Towering', c: '#c9a070', t: 'Everything topples', d: 'Whatever falls tips over with the wind, and hits the next tile for 2.', k: 'spire shove wreckb', l: 'domino spire' },
  mirr:    { a: 'Twofold', c: '#a9d3e6', t: 'Reflection', d: 'What your card is aimed at is also hit on the opposite side of the island, for 2.', k: 'glint shard burnm', l: 'ray seven crackm' },
  mount:   { a: 'Molten', c: '#d8401e', t: 'Lava', d: 'After every turn, lava breaks out under the toughest building: 3 there, and 1 all around, with fire.', k: 'slide sink meteor', l: 'volcano slide' },
  fury:    { a: 'Furious', c: '#e0372a', t: 'Temper', d: 'Whatever survives a hit makes you angrier. After your turn a fist comes down for every 2 of them, for 3.', k: 'jab slash wallop', l: 'pound blind flurry' },
  sleep:   { a: 'Sleepy', c: '#7a78c8', t: 'Tomorrow', d: 'Up to 2 wrath you don’t use stay for the next turn.', k: 'nightm lulla nightm', l: 'nightm lulla' },
  clock:   { a: 'Ticking', c: '#e0b04a', t: 'Once more', d: 'After your turn, the most expensive card you played happens again, and pays twice as much.', k: 'tbomb hours minef', l: 'midn tbomb' },
  idol:    { a: 'Holy', c: '#f0d890', t: 'Commandment', d: 'After every turn, the kind of building there’s most of is hit for 1. All of them.', k: 'smite lcrowd lwood', l: 'lrich smite' },
  snake:   { a: 'Coiling', c: '#59b36a', t: 'Tight squeeze', d: 'After every turn, everything on the edge of the island is hit for 1.', k: 'so_snake so_snake flick', l: 'so_snake' },
  kid:     { a: 'Childish', c: '#ff9a3a', t: 'Two of a kind', d: 'When something falls, buildings of the same kind right next to it are hit for 2.', k: 'smash tilt stackb', l: 'tilt globe tidy' },
  mason:   { a: 'Stone', c: '#9c948a', t: 'Full rows', d: 'After every turn, the fullest row or column of all is hit for 2.', k: 'plank crossb monol', l: 'crossb monol' },
  fate:    { a: 'Lucky', c: '#2f9f5f', t: 'Roll the dice', d: 'After every card a die is rolled: 1 to 4 random buildings are hit for 1.', k: 'so_fate so_fate dice', l: 'so_fate' },
  root:    { a: 'Overgrown', c: '#5f9a3e', t: 'Weeds', d: 'After every turn, whatever stands all alone, with nothing next to it, is pulled under.', k: 'flyt flyt oak', l: 'flyt oak' },
  luna:    { a: 'Moonlit', c: '#c8c4ea', t: 'Moonlight', d: 'Every other turn the moon is full: your cards hit 1 harder, and your chains start 3 higher.', k: 'moonb restl wolves', l: 'moonf springt' },
  cat:     { a: 'Purring', c: '#f0a040', t: 'Off you go', d: 'After every turn, the most valuable building on the edge is pushed off.', k: 'swat pounce yarn', l: 'zoom knead' },
  glitch:  { a: 'Broken', c: '#3fe0a0', t: 'Error', d: 'After every card, 8 random buildings break: they can only take 1 more damage.', k: 'pixel infl delrow', l: 'nullp swapx' },
  pin:     { a: 'Bouncing', c: '#ff5aa0', t: 'Extra ball', d: 'After every turn, a ball bounces off 9 buildings, and hits each of them for 1.', k: 'pinb lspin bowl', l: 'multib jackp' },
  cook:    { a: 'Hungry', c: '#e8a05a', t: 'Leftovers', d: 'For every 5 buildings that fall you draw a card that costs nothing, up to 3 per turn.', k: 'soup bakeo fpan', l: 'fpan banq' },
  rail:    { a: 'Rolling', c: '#4a5a78', t: 'Full steam', d: 'For every 10 buildings that fall, your chains start 1 higher until the island is gone. 6 at most.', k: 'so_rail so_rail derail', l: 'so_rail' },
  chess:   { a: 'Cunning', c: '#3a3644', t: 'Queen takes', d: 'After every turn, a queen takes 3 buildings, one after the other, for 3.', k: 'so_chess so_chess flick', l: 'so_chess' },
  paint:   { a: 'Colourful', c: '#e85a9a', t: 'Wet paint', d: 'Whatever survives a hit is painted. After every turn, everything with paint on it is hit for 2.', k: 'so_paint so_paint flick', l: 'so_paint' },
  flake:   { a: 'Snowy', c: '#dff0fa', t: 'Snowballing', d: 'Every card you play in a turn hits 1 harder than the one before, up to 3, and starts its chain 1 higher.', k: 'so_flake so_flake hail', l: 'so_flake hail' },
  germ:    { a: 'Sneezing', c: '#a4d84a', t: 'Bless you', d: 'Whatever survives a hit sneezes on the building next to it, and hits it for 2.', k: 'so_germ so_germ locust', l: 'so_germ' },
  gun:     { a: 'Armed', c: '#a8743a', t: 'Quick draw', d: 'After every card, a bullet hits the toughest building for 2.', k: 'gtwo gtwo gric', l: 'gric gnoon' },
  sam:     { a: 'Sharp', c: '#c8324a', t: 'Finish it', d: 'After every card, a building that could only take 1 more is cut down.', k: 'scut sround sheavy', l: 'sround snine' },
  sun:     { a: 'Shining', c: '#ffc21e', t: 'Sunbeam', d: 'After every turn, rays of light run from corner to corner, both ways, and hit for 2.', k: 'so_sun so_sun burng', l: 'so_sun burng' },
  ufo:     { a: 'Alien', c: '#7ae08a', t: 'Special delivery', d: 'After every turn, the 2 cheapest buildings are dropped on the 2 most valuable ones.', k: 'dropb cropc grabb', l: 'mothr grabb' },
  fish:    { a: 'Salty', c: '#2f7f9a', t: 'Good catch', d: 'You draw 2 more cards every turn.', k: 'castl harpo netca', l: 'trawl leviat' },
  crane:   { a: 'Swinging', c: '#e8a020', t: 'Heavy start', d: 'The first building every card hits takes 3 more, and so does the one behind it.', k: 'swing pendu roundb', l: 'pendu condm' },
  pump:    { a: 'Inflated', c: '#ff7ab8', t: 'Pop', d: 'Every 4th building that falls pops, and hits the 8 tiles around it for 1.', k: 'needl needl fs_pump', l: 'needl' },
  gem:     { a: 'Glittering', c: '#6ae0e8', t: 'Rough diamonds', d: 'Every 6th building that falls has a diamond in it, and is worth 3 times as much.', k: 'so_gem so_gem fs_gem', l: 'so_gem' },
  dig:     { a: 'Buried', c: '#8a6238', t: 'Buried treasure', d: 'Every 10th building that falls leaves you 1 faith, up to 3 on every island.', k: 'so_dig so_dig fs_dig', l: 'so_dig' },
  fold:    { a: 'Folded', c: '#f2ead8', t: 'Fold here', d: 'After every turn, the two outer columns are folded onto each other, and hit for 2.', k: 'planp papcu dogea', l: 'origc accor' },
  photo:   { a: 'Flashing', c: '#5a5f78', t: 'Smile', d: 'After every turn, a flash goes off over the 9 most crowded tiles, and hits for 2.', k: 'flasb flasb fs_photo', l: 'flasb' },
  egg:     { a: 'Hatching', c: '#9a7ae0', t: 'Something hatches', d: 'For every 10 buildings that fall, a small monster hatches. After every turn, each of them bites for 2.', k: 'so_egg so_egg flick', l: 'so_egg' },
  drake:   { a: 'Scaly', c: '#d83a2a', t: 'Golden touch', d: 'The first 2 buildings that survive a card turn to gold, and are worth twice as much.', k: 'breat breat flyby', l: 'breat wyrms' },
  hermit:  { a: 'Silent', c: '#7a8a6a', t: 'One thing at a time', d: 'The first card of every turn hits 2 harder.', k: 'staff_ lantr trail', l: 'owlcl silnc' },
  alch:    { a: 'Golden', c: '#f0c02e', t: 'Gold rush', d: 'After every turn, the 3 most valuable buildings left turn to gold, worth 3 times as much.', k: 'acids phial homnc', l: 'phils magnu' },
  mayor:   { a: 'Elected', c: '#3a5fa8', t: 'New buildings', d: 'On every island, 4 free plots are built on with the best there is.', k: 'bulld so_mayor so_mayor', l: 'bulld so_mayor' },
  actor:   { a: 'Dramatic', c: '#b8283c', t: 'Guest star', d: 'Every turn you’re dealt a free card from any god at all.', k: 'dramq dramq final_', l: 'dramq' },
  vamp:    { a: 'Bloodthirsty', c: '#b01e34', t: 'Thirsty', d: 'For every 4 buildings that fall you get 1 wrath back and draw a card, up to 2 per turn.', k: 'so_vamp so_vamp fs_vamp', l: 'so_vamp' },
  pulse:   { a: 'Beating', c: '#e8405a', t: 'Two beats', d: 'Every other card beats twice: what it was aimed at is hit for 2 again. If all of that fell, it’s the 3 closest.', k: 'so_pulse so_pulse fs_pulse', l: 'so_pulse' },
  cult:    { a: 'Forbidden', c: '#4a8a7a', t: 'From below', d: 'After every turn, an arm comes up for every card left in your hand, and hits for 3.', k: 'so_cult so_cult fs_cult', l: 'so_cult' }
};
// what the gods bring along whose own cards only work for themselves: [name, cost, aimed at, element, text, whose picture]
const GIFTS = {
  so_beast: ['Passing through', 1, 'tile', 'beast', u => `Something big walks through here, ${u ? 6 : 4} tiles with the wind, and hits for 2.`, 'call'],
  so_hive:  ['Stray swarm', 1, 'tile', 'bug', u => `Stings this building and the ${u ? 8 : 5} closest ones for 1.`, 'swarm'],
  so_debt:  ['Final notice', 1, 'nine', 'debt', u => `Buildings on 9 tiles pay up: hits for ${u ? 2 : 1}, and the priciest one for ${u ? 5 : 3}.`, 'dun'],
  so_snake: ['Loose coil', 1, 'nine', 'snake', u => `Winds around this tile, and hits the 8 around it for 1, and the one in the middle for ${u ? 5 : 3}.`, 'coil'],
  so_rail:  ['Lost train', 1, 'tile', 'train', u => `A train comes out of nowhere and runs along the whole row. Hits for ${u ? 2 : 1}.`, 'track'],
  so_chess: ['Knight’s move', 1, 'tile', 'hit', u => `Hits every tile a knight could jump to from here for ${u ? 3 : 2}.`, 'knightc'],
  so_paint: ['Spilt paint', 1, 'plus', 'paint', u => `Hits 5 tiles for ${u ? 2 : 1}. Then it runs downwind, and hits 5 more.`, 'bucket'],
  so_flake: ['Loose snowball', 1, 'tile', 'flake', u => `Rolls 4 tiles with the wind and gets bigger: hits for ${u ? '2, 3, 4 and 5' : '1, 2, 3 and 4'}.`, 'pushb'],
  so_germ:  ['Common cold', 1, 'tile', 'germ', u => `Goes round: up to ${u ? 9 : 6} buildings that touch each other are hit for 1.`, 'sneezec'],
  so_egg:   ['Lost egg', 1, 'tile', 'beast', u => `What hatches here bites for ${u ? 5 : 3}, and then runs off and bites 2 more for ${u ? 2 : 1}.`, 'eggla'],
  so_cult:  ['Long arm', 1, 'tile', 'beast', u => `Comes up here and pulls for ${u ? 6 : 4}. Everything right next to it is hit for 1.`, 'thirt'],
  so_fate:  ['Lucky throw', 1, 'none', 'hit', u => `Rolls ${u ? 'three dice' : 'two dice'}. That’s how many random buildings are hit for 1.`, 'dice'],
  so_sun:   ['Hot spot', 1, 'tile', 'light', u => `Hits a building for ${u ? 6 : 4}. Then the light runs on along the whole column, and hits it for 1.`, 'lens_'],
  so_gem:   ['Cut to size', 1, 'tile', 'hit', u => `Hits a building for ${u ? 6 : 4}. If it falls, it’s worth 4 times as much.`, 'cutge'],
  so_dig:   ['Deep hole', 1, 'tile', 'hit', u => `Hits a building for ${u ? 3 : 2}, and 1 harder for every building right next to it. They’re all hit for 1.`, 'shovl'],
  so_vamp:  ['Quick bite', 1, 'tile', 'beast', u => `Bites a building for ${u ? 5 : 3}. If it falls, you get 1 wrath back.`, 'fangs'],
  so_mayor: ['Ribbon cutting', 1, 'tile', 'hit', u => `Hits a building for ${u ? 6 : 4}. The best there is goes up on the closest free plot.`, 'evict'],
  so_pulse: ['Heartbeat', 1, 'plus', 'hit', u => `Hits 5 tiles for 1, ${u ? 'three times' : 'twice'}.`, 'thump']
};
const CAP = 8, RISE = 6;          // how often a card may set off the touch, and how much higher the chains after a turn start
function rules(Z) {
  const { B, C, X, Y, at, D4, UNIQ, LOOT, NEAR, later, say, DO, run, pick, shuffle, rand, raise, gap, square, towards, solid, taken, covered, dear, nearest, pull, boom, kept, close } = Z, N = () => Z.N, NN = () => Z.NN, MID = () => Z.MID;
  const all = (S, f = t => t.b) => S.t.map((_, i) => i).filter(i => f(S.t[i], i)), fair = (S, f = () => 1) => all(S, (t, i) => t.b && !covered(S, i) && f(t, i)), NB = i => D4.map(([a, b]) => at(X(i) + a, Y(i) + b)).filter(j => j >= 0), N8 = i => Z.N8(i).filter(j => j >= 0), worth = (S, i) => B[S.t[i].b].v, close_ = (S, i, n, no = []) => all(S, (t, j) => t.b && !no.includes(j)).sort((a, b) => gap(i, a) - gap(i, b) || worth(S, b) - worth(S, a) || a - b).slice(0, n);
  const line = (S, i, d, n = 99) => { const [a, b] = D4[d], o = []; let j = i; while (o.length < n && (j = at(X(j) + a, Y(j) + b)) >= 0) o.push(j); return o; }, so = (w, f, i, o = {}, dt = 0) => w.ev.push({ t: w.t + dt, k: 'soul', f, i, ...(w.aft ? { aft: 1 } : {}), ...o }), T_ = S => S.tt ||= {}, row = y => Array.from({ length: N() }, (_, x) => at(x, y)), col = x => Array.from({ length: N() }, (_, y) => at(x, y));
  // whatever a touch sets off doesn't set off the touch again, and a card does it 8 times at most
  const mine = w => (w.far || NEAR).so, far = (w, f) => { const was = w.far; w.far = { ...(was || NEAR), so: 1 }; f(); w.far = was; }, once = (w, n = CAP) => (w.touched = (w.touched || 0) + 1) <= n;
  const bestOf = S => Object.entries(Z.CITY[S.city].pool || {}).map(([k]) => k).filter(k => B[k] && !UNIQ.has(k)).sort((a, b) => B[b].v - B[a].v)[0], plots = S => all(S, (t, i) => !t.b && !t.tree && !solid(S, i) && !taken(S, i) && !kept(S, i));
  const H = {
    storm: { card: (S, w, i) => close_(S, i, 2).forEach((j, z) => later(w, .2 + z * .2, 'zap', j, 1)) },
    tide: { fell: (S, w, i) => { if (once(w, 6)) later(w, .1, 'flood', i), NB(i).slice(0, 2).forEach(j => later(w, .25, 'flood', j)); }, end: (S, after) => { const o = fair(S, t => t.wet); if (o.length) after('soul', o[0], (w, add) => o.forEach((j, z) => add(z * .06, 'soak', j))); } },
    trick: { card: (S, w, i, c) => { const T = T_(S); T.ids = T.ids || []; if (!T.ids.includes(c.id)) T.ids.push(c.id); }, chain: S => (T_(S).ids || []).length },
    gale: { card: (S, w, i) => { const L = line(S, i, S.wind, 4); so(w, 'gale', i, { d: S.wind, n: L.length }, .1); L.forEach((j, z) => later(w, .25 + z * .12, 'hit', j, 2, 'wind', S.wind)); } },
    beast: { fell: (S, w) => { if (T_(S).n % 6 || !once(w, 4)) return; later(w, .4, 'sobeast'); } },
    void: { end: (S, after) => { const o = fair(S, t => !UNIQ.has(t.b)).sort((a, b) => gap(MID(), a) - gap(MID(), b) || a - b).slice(0, 3); if (o.length) after('soul', MID(), (w, add) => { so(w, 'void', MID(), { to: o }); o.forEach((j, z) => add(.6 + z * .2, 'hit', j, 99, 'pull', towards(j, MID()))); }); } },
    choir: { fell: (S, w, i, k) => { if (w.sung) return; w.sung = 1; const o = all(S, (t, j) => t.b == k && j != i).sort((a, b) => gap(i, a) - gap(i, b)).slice(0, 9); if (o.length) { so(w, 'choir', i); o.forEach((j, z) => later(w, .3 + gap(i, j) * .08, 'hit', j, 1, 'song', -1)); } } },
    grave: { fell: (S, w, i) => { if (T_(S).n % 3 == 0 && !S.t[i].gho && once(w)) { S.t[i].gho = 1; say(w, 'rise', i); } }, end: (S, after) => { if (S.god == 'grave') return; const o = all(S, t => t.gho); if (o.length) after('soul', o[0], (w, add) => o.forEach((i, z) => add(z * .16, 'haunt', i, 0))); } },
    hive: { fell: (S, w, i) => { if (T_(S).n % 2 || !once(w)) return; const j = nearest(S, i, j => j != i && !(w.stung || []).includes(j)); if (j < 0) return; w.stung = [...w.stung || [], j]; so(w, 'hive', i, { to: j }); later(w, .5, 'hit', j, 1, 'bug', -1); } },
    furnace: { hit: (S, w, i) => { if (once(w, 9)) later(w, .15, 'fire', i, 1); }, fell: (S, w, i) => { const j = shuffle(S, NB(i).filter(j => S.t[j].b && !w.fire.has(j)))[0]; if (j != null && once(w, 9)) later(w, .3, 'fire', j, 1); } },
    winter: { hit: (S, w, i, live) => { if (live && !S.t[i].ice && once(w, 7)) later(w, .1, 'freeze', i); } },
    debt: { hit: (S, w, i, live) => { if (live && once(w, 7)) later(w, .05, 'owed', i, 1); }, end: (S, after) => { const o = fair(S, t => t.owe); if (o.length) after('soul', o[0], (w, add) => o.forEach((j, z) => add(z * .1, 'pay', j, 1))); } },
    arch: { fell: (S, w, i) => { const j = line(S, i, S.wind, 1)[0]; if (j == null || !S.t[j].b || !once(w, 7)) return; later(w, .4, 'hit', j, 2, 'domino', S.wind); } },
    mirr: { card: (S, w, i, c) => { const T = [...new Set((c.T.length ? c.T : [i]).map(j => NN() - 1 - j))].filter(j => S.t[j].b).slice(0, 5); if (T.length) { so(w, 'mirr', i, { to: T }); T.forEach((j, z) => later(w, .35 + z * .06, 'hit', j, 2, 'light', -1)); } } },
    mount: { end: (S, after) => { const o = fair(S).sort((a, b) => S.t[b].hp - S.t[a].hp || worth(S, b) - worth(S, a) || a - b)[0]; if (o != null) after('soul', o, (w, add) => { so(w, 'mount', o); add(.6, 'hit', o, 3, 'fire', -1); add(.7, 'fire', o, 1); N8(o).forEach((j, z) => { if (S.t[j].b) { add(.8 + z * .06, 'hit', j, 1, 'fire', towards(o, j)); add(.85 + z * .06, 'fire', j, 1); } }); }); } },
    fury: { hit: (S, w, i, live) => { if (live) T_(S).rage = (T_(S).rage || 0) + 1; }, end: (S, after) => { const n = Math.min(7, Math.floor((T_(S).rage || 0) / 2)); T_(S).rage = 0; const o = dear(S, 99).filter(j => !covered(S, j)).slice(0, n); if (o.length) after('soul', o[0], (w, add) => o.forEach((j, z) => { so(w, 'fury', j, {}, z * .3); add(.35 + z * .3, 'hit', j, 3, 'fury', -1); })); } },
    sleep: { keep: S => { if (S.god != 'sleep') S.kept = Math.max(S.kept || 0, Math.min(2, S.wrath)); } },
    clock: { card: (S, w, i, c) => { const q = T_(S).again, cost = C[c.id].c; if (!Z.ONCE.includes(c.id) && !C[c.id].huge && c.id != 'again' && C[c.id].el && (!q || cost >= C[q.id].c)) T_(S).again = { id: c.id, u: c.u, r: c.r, x: c.x, i }; }, echo: S => { const q = T_(S).again; T_(S).again = null; return q; } },
    idol: { end: (S, after) => { const m = {}; for (const j of fair(S, t => !UNIQ.has(t.b))) (m[S.t[j].b] ||= []).push(j); const o = Object.values(m).sort((a, b) => b.length - a.length || a[0] - b[0])[0]; if (o) after('soul', o[0], (w, add) => { so(w, 'idol', o[0], { to: o }); o.slice(0, 14).forEach((j, z) => add(.45 + z * .06, 'hit', j, 1, 'light', -1)); }); } },
    snake: { end: (S, after) => { const o = all(S, (t, j) => t.b && Math.min(X(j), Y(j), N() - 1 - X(j), N() - 1 - Y(j)) == 0); if (o.length) after('soul', o[0], (w, add) => { so(w, 'snake', MID()); o.forEach(j => add(.5 + (X(j) + Y(j)) * .03, 'hit', j, 1, 'snake', towards(j, MID()))); }); } },
    kid: { fell: (S, w, i, k) => { NB(i).filter(j => S.t[j].b == k).forEach(j => { if (once(w)) later(w, .25, 'hit', j, 2, 'blow', towards(i, j)); }); } },
    mason: { end: (S, after) => { const L = Array.from({ length: N() }, (_, z) => [row(z), col(z)]).flat().map(l => l.filter(j => S.t[j].b)), o = L.sort((a, b) => b.length - a.length)[0]; if (o.length) after('soul', o[0], (w, add) => { so(w, 'mason', o[0], { to: o }); o.forEach((j, z) => add(.5 + z * .05, 'hit', j, 2, 'blow', -1)); }); } },
    fate: { card: (S, w, i) => { const n = 1 + Math.floor(rand(S) * 4), o = shuffle(S, all(S)).slice(0, n); so(w, 'fate', i, { n }); o.forEach((j, z) => later(w, .5 + z * .12, 'hit', j, 1, 'blow', -1)); } },
    root: { end: (S, after) => { const o = fair(S, (t, j) => !UNIQ.has(t.b) && !NB(j).some(q => S.t[q].b)).slice(0, 6); if (o.length) after('soul', o[0], (w, add) => { so(w, 'root', o[0], { to: o }); o.forEach((j, z) => add(.45 + z * .12, 'hit', j, 99, 'root', -1)); }); } },
    luna: { strong: S => S.turn % 2 ? 0 : 1, chain: S => S.turn % 2 ? 0 : 3 },
    cat: { end: (S, after) => { const o = fair(S, (t, j) => !UNIQ.has(t.b) && (NB(j).length < 4 || NB(j).some(q => S.t[q].sea))).sort((a, b) => worth(S, b) - worth(S, a) || a - b).slice(0, 1); if (o.length) after('soul', o[0], (w, add) => o.forEach((j, z) => { so(w, 'cat', j, {}, z * .3); add(.35 + z * .3, 'hit', j, 99, 'cat', Z.edge(S, j)); })); } },
    glitch: { card: (S, w, i) => { const o = shuffle(S, fair(S, t => t.hp > 1 && !UNIQ.has(t.b))).slice(0, 8); for (const j of o) S.t[j].hp = 1; if (o.length) so(w, 'glitch', o[0], { to: o }, .15); } },
    pin: { end: (S, after) => { const o = []; let j = MID(); for (let z = 0; z < 9; z++) { const q = shuffle(S, close_(S, j, 4, o))[0]; if (q == null) break; o.push(j = q); } if (o.length) after('soul', o[0], (w, add) => { so(w, 'pin', o[0], { to: o }); o.forEach((j, z) => add(.3 + z * .22, 'hit', j, 1, 'ball', z ? towards(o[z - 1], j) : -1)); }); } },
    cook: { fell: (S, w) => { const T = T_(S); if (T.n % 5 || (T.got || 0) > 2) return; T.got = (T.got || 0) + 1; const n = S.hand.length; pull(S, 1); if (S.hand.length > n) S.hand[S.hand.length - 1] = { ...S.hand.at(-1), zero: 1 }; so(w, 'cook', MID()); } },
    rail: { chain: S => Math.min(6, Math.floor((T_(S).n || 0) / 10)) },
    chess: { end: (S, after) => { const o = []; let j = MID(); for (let z = 0; z < 3; z++) { const q = dear(S, 99).filter(q => !o.includes(q) && !covered(S, q)).sort((a, b) => worth(S, b) - worth(S, a) || gap(j, a) - gap(j, b))[0]; if (q == null) break; o.push(j = q); } if (o.length) after('soul', o[0], (w, add) => { so(w, 'chess', o[0], { to: o }); o.forEach((j, z) => add(.5 + z * .45, 'hit', j, 3, 'blow', -1)); }); } },
    paint: { hit: (S, w, i, live) => { if (!live) return; const T = T_(S); T.p = T.p || []; if (!T.p.includes(i) && T.p.length < 24) { T.p.push(i); so(w, 'paint', i); } }, end: (S, after) => { const o = (T_(S).p || []).filter(j => S.t[j]?.b); T_(S).p = []; if (o.length) after('soul', o[0], (w, add) => o.forEach((j, z) => { so(w, 'paint', j, { pop: 1 }, z * .05); add(.1 + z * .05, 'hit', j, 2, 'paint', -1); })); } },
    flake: { strong: S => Math.min(3, Math.max(0, (S.played || 0) - 1)), chain: S => Math.min(6, Math.max(0, (S.played || 0) - 1)) },
    germ: { hit: (S, w, i, live) => { if (!live || !once(w, 6)) return; const j = shuffle(S, NB(i).filter(j => S.t[j].b))[0]; if (j == null) return; so(w, 'germ', i, { to: j }); later(w, .3, 'hit', j, 2, 'germ', towards(i, j)); } },
    gun: { card: (S, w, i) => { const o = fair(S).sort((a, b) => S.t[b].hp - S.t[a].hp || worth(S, b) - worth(S, a) || a - b)[0]; if (o == null) return; so(w, 'gun', i, { to: o }); later(w, .3, 'hit', o, 2, 'gun', towards(i, o)); } },
    sam: { card: (S, w) => { fair(S, t => t.hp == 1 && !UNIQ.has(t.b)).sort((a, b) => worth(S, b) - worth(S, a) || a - b).slice(0, 1).forEach((j, z) => { so(w, 'sam', j, {}, .15 + z * .2); later(w, .25 + z * .2, 'hit', j, 1, 'cut', -1); }); } },
    sun: { end: (S, after) => { const L = [...new Set(Array.from({ length: N() }, (_, z) => [at(z, z), at(N() - 1 - z, z)]).flat())], o = L.filter(j => S.t[j].b); if (o.length) after('soul', L[0], (w, add) => { so(w, 'sun', L[0], { to: L }); L.forEach((j, z) => S.t[j].b && add(.4 + z * .05, 'hit', j, 2, 'light', -1)); }); } },
    ufo: { end: (S, after) => { const top = dear(S, 99).filter(j => !covered(S, j)).slice(0, 2), lo = fair(S, (t, j) => !UNIQ.has(t.b) && !top.includes(j)).sort((a, b) => worth(S, a) - worth(S, b) || a - b).slice(0, 2); if (lo.length && top.length) after('soul', top[0], (w, add) => lo.forEach((a, z) => { if (top[z] == null) return; so(w, 'ufo', a, { to: top[z] }, z * .5); add(.4 + z * .5, 'dropOn', a, top[z]); })); } },
    fish: { draws: () => 2 },
    crane: { more: (S, w, i, dir) => { if (w.swung || !w.card) return 0; w.swung = 1; const j = line(S, i, dir >= 0 ? dir : S.wind, 1)[0]; if (j != null) far(w, () => later(w, .3, 'hit', j, 3, 'blow', dir >= 0 ? dir : S.wind)); return 3; } },
    pump: { fell: (S, w, i) => { if (T_(S).n % 4 || !once(w, 5)) return; so(w, 'pump', i, {}, .15); N8(i).forEach(j => S.t[j].b && later(w, .3, 'hit', j, 1, 'blow', towards(i, j))); } },
    gem: { value: (S, w, i) => { if (((T_(S).n || 0) + 1) % 6) return 1; so(w, 'gem', i); return 3; } },
    dig: { fell: (S, w, i) => { const T = T_(S); if (T.n % 10 || (T.gold || 0) > 2) return; T.gold = (T.gold || 0) + 1; S.faith++; w.ev.push({ t: w.t, k: 'faith', n: 1, i }); } },
    fold: { end: (S, after) => { const o = [...col(0), ...col(N() - 1)].filter(j => S.t[j].b); if (o.length) after('soul', o[0], (w, add) => { so(w, 'fold', MID()); o.forEach(j => add(.6 + Y(j) * .03, 'hit', j, 2, 'blow', X(j) ? 2 : 0)); }); } },
    photo: { end: (S, after) => { let b = -1, m = 0; for (let j = 0; j < NN(); j++) { const n = [j, ...N8(j)].filter(q => S.t[q].b).length; if (n > m) { m = n; b = j; } } if (b >= 0) after('soul', b, (w, add) => { so(w, 'photo', b); [b, ...N8(b)].forEach(j => S.t[j].b && add(.4, 'hit', j, 2, 'light', -1)); }); } },
    egg: { end: (S, after) => { const n = Math.min(5, Math.floor((T_(S).n || 0) / 10)), o = dear(S, 99).filter(j => !covered(S, j)).slice(0, n); if (o.length) after('soul', o[0], (w, add) => o.forEach((j, z) => { so(w, 'egg', j, { n: z }, z * .2); add(.35 + z * .2, 'hit', j, 2, 'beast', -1); })); } },
    drake: { hit: (S, w, i, live) => { const t = S.t[i]; if (live && !UNIQ.has(t.b) && !(t.gold > 1) && once(w, 2)) { t.gold = 2; w.ev.push({ t: w.t + .1, k: 'midas', i }); } } },
    hermit: { strong: S => (S.played || 0) < 2 ? 2 : 0 },
    alch: { end: (S, after) => { const o = dear(S, 99).filter(j => !(S.t[j].gold > 1) && !UNIQ.has(S.t[j].b)).slice(0, 3); if (o.length) after('soul', o[0], w => { o.forEach((j, z) => { S.t[j].gold = 3; w.ev.push({ t: z * .15, k: 'midas', i: j }); }); }); } },
    mayor: { start: S => { const best = bestOf(S), o = shuffle(S, plots(S)).slice(0, 4); if (best) for (const i of o) raise(S, i, best); } },
    actor: { deal: S => { const id = pick(S, LOOT.filter(k => C[k].own != S.god && C[k].tier < 3)); S.hand.push({ id, u: 0, n: S.id++, free: 1 }); } },
    vamp: { fell: (S, w, i) => { const T = T_(S); if (T.n % 4 || (T.got || 0) > 1) return; T.got = (T.got || 0) + 1; S.wrath++; pull(S, 1); w.ev.push({ t: w.t, k: 'wrath', i }); } },
    pulse: { card: (S, w, i, c) => { const T = T_(S); T.beat = !T.beat; if (T.beat) return; let L = c.T.filter(j => S.t[j].b).slice(0, 6); if (!L.length) L = close_(S, i, 3); if (L.length) { so(w, 'pulse', i, { to: L }); L.forEach(j => later(w, .4, 'hit', j, 2, 'blow', -1)); } } },
    cult: { keep: S => { T_(S).left = S.hand.filter(k => !k.free).length; }, end: (S, after) => { const n = Math.min(5, T_(S).left || 0); T_(S).left = 0; const o = dear(S, 99).filter(j => !covered(S, j)).slice(0, n); if (o.length) after('soul', o[0], (w, add) => o.forEach((j, z) => { so(w, 'cult', j, {}, z * .22); add(.45 + z * .22, 'hit', j, 3, 'beast', -1); })); } }
  };
  DO.sobeast = w => { const S = w.S, j = dear(S, 99).filter(j => !covered(S, j))[0]; if (j == null) return; so(w, 'beast', j); later(w, .4, 'hit', j, 3, 'beast', -1); };
  /* ---- where the rules of the game ask what the soul has to say. P: the perfect pairs, which bring rules of their own ---- */
  const of = S => S.soul ? S.pair && Z.pairs()[S.pair] || H[S.soul] : null, guard = (w, f) => { if (!mine(w)) far(w, f); }, guard_ = (h, w, f) => h.deep ? far(w, f) : guard(w, f);
  const hook = {
    hit: (w, i, kind) => { const h = of(w.S); if (h?.hit) guard_(h, w, () => h.hit(w.S, w, i, !!w.S.t[i].b, kind)); },
    fell: (w, i, k, kind) => { const S = w.S; if (!S.soul) return; T_(S).n = (T_(S).n || 0) + 1; const h = of(S); if (h.fell) guard_(h, w, () => h.fell(S, w, i, k, kind)); },
    value: (w, i) => { const h = of(w.S); return h?.value ? h.value(w.S, w, i) : 1; },
    more: (w, i, dir, kind) => { const h = of(w.S); return h?.more && !mine(w) ? h.more(w.S, w, i, dir, kind) : 0; },
    card: (S, w, k, i, T, x) => { const h = of(S); if (h?.card) far(w, () => { w.t += .25; h.card(S, w, i, { id: k.id, u: k.u, r: k.r, x, T }); }); },
    end: (S, after) => { const h = of(S); if (h?.end) h.end(S, (id, i, f) => after(id, i, (w, add) => { w.aft = 1; w.chain += RISE; w.from += RISE; w.far = { ...NEAR, so: 1 }; const add_ = (t, g, ...a) => w.q.push({ t, s: w.seq++, f: g, a, far: { ...NEAR, so: 1 } }); return f(w, add_); })); },
    echo: S => of(S)?.echo?.(S) || null, keep: S => { of(S)?.keep?.(S); }, draws: S => of(S)?.draws?.(S) || 0, chain: S => of(S)?.chain?.(S) || 0, strong: S => of(S)?.strong?.(S) || 0,
    deal: S => { const h = of(S); if (S.soul) { const T = T_(S); T.ids = []; T.got = 0; } h?.deal?.(S); }, start: S => { S.tt = {}; of(S)?.start?.(S); }
  };
  /* ---- becoming one ---- */
  const nounOf = g => Z.GOD[g].n.replace(/^(The|Old) /, ''), nameOf = S => S.pair && Z.PAIR[S.pair] ? Z.PAIR[S.pair].n : S.soul ? `The ${SOUL[S.soul].a} ${nounOf(S.god)}` : Z.GOD[S.god].n, touchOf = S => S.pair && Z.PAIR[S.pair] || (S.soul ? SOUL[S.soul] : null), pairOf = (a, b) => Object.keys(Z.PAIR).find(p => Z.PAIR[p].body == a && Z.PAIR[p].soul == b) || null;
  // which three gods could move in. One it's made for comes by more often
  function souls(S) { const have = (S.gods || Object.keys(Z.GOD).filter(g => !Z.GOD[g].secret)).filter(g => g != S.god && SOUL[g]), o = shuffle(S, have), made = o.filter(g => pairOf(S.god, g)); if (made.length && rand(S) < .6) { o.splice(o.indexOf(made[0]), 1); o.unshift(made[0]); } return shuffle(S, o.slice(0, 3)); }
  const bring = g => SOUL[g].k.split(' ').filter(k => C[k]), lateOf = S => { const p = S.pair && Z.PAIR[S.pair]; return [...(p?.cards || []), ...SOUL[S.soul].l.split(' '), ...SOUL[S.soul].k.split(' ')].filter((k, i, a) => C[k] && !C[k].fam && a.indexOf(k) == i); };
  function fuse(S, g, at_ = 0) { if (S.soul || g == S.god || !SOUL[g]) return false; S.soul = g; S.pair = pairOf(S.god, g); S.tt = {}; S.fusedAt = S.stage; const p = S.pair && Z.PAIR[S.pair], add = p ? [...p.cards, p.cards[0]] : bring(g); S.gotc = add; for (const id of add) S.deck.push({ id, u: 1, n: S.id++ }); return true; }
  /* ---- the cards for the ones who can't lend theirs ---- */
  const around = (i, n) => all(null_(), (t, j) => square(i, j) <= n), null_ = () => ({ t: Array(NN()).fill(0) }), JUMP = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
  const chainOf = (S, i, n) => { const o = [], seen = new Set(); let L = [S.t[i].b ? i : nearest(S, i)]; if (L[0] < 0) return [i]; seen.add(L[0]); while (L.length && o.length < n) { const j = L.shift(); o.push(j); for (const q of N8(j)) if (S.t[q].b && !seen.has(q)) { seen.add(q); L.push(q); } } return o; };
  const AIM = { so_beast: (S, k, i, u) => [i, ...line(S, i, S.wind, u ? 5 : 3)], so_hive: (S, k, i, u) => [i, ...close_(S, i, u ? 8 : 5, [i])], so_debt: (S, k, i) => [i, ...N8(i)], so_snake: (S, k, i) => [i, ...N8(i)], so_rail: (S, k, i) => row(Y(i)), so_chess: (S, k, i) => { const o = JUMP.map(([a, b]) => at(X(i) + a, Y(i) + b)).filter(j => j >= 0); return o.length ? o : [i]; }, so_paint: (S, k, i) => { const a = [i, ...NB(i)], [x, y] = D4[S.wind]; return [...new Set([...a, ...a.map(j => at(X(j) + x * 2, Y(j) + y * 2)).filter(j => j >= 0)])]; }, so_flake: (S, k, i) => [i, ...line(S, i, S.wind, 3)], so_germ: (S, k, i, u) => chainOf(S, i, u ? 9 : 6), so_egg: (S, k, i) => [i, ...close_(S, i, 2, [i])], so_cult: (S, k, i) => [i, ...NB(i)], so_sun: (S, k, i) => [i, ...col(X(i)).filter(j => j != i)], so_dig: (S, k, i) => [i, ...NB(i)] };
  const ACT = {
    so_beast: (S, w, { i, add, T }) => { so(w, 'walk', i, { to: T }); T.forEach((j, z) => add(.35 + z * .3, 'hit', j, 2, 'beast', S.wind)); }, so_hive: (S, w, { i, add, T }) => { T.forEach((j, z) => { if (z) so(w, 'hive', i, { to: j }, .1 + z * .06); add(z ? .6 + z * .06 : .2, 'hit', j, 1, 'bug', -1); }); },
    so_debt: (S, w, { i, u, add, T }) => { const top = T.filter(j => S.t[j].b).sort((a, b) => worth(S, b) - worth(S, a))[0]; so(w, 'bill', i, { to: T }); T.forEach((j, z) => add(.3 + z * .05, 'hit', j, j == top ? u ? 5 : 3 : u ? 2 : 1, 'debt', -1)); }, so_snake: (S, w, { i, u, add, T }) => { so(w, 'coil', i); T.slice(1).forEach((j, z) => add(.3 + z * .07, 'hit', j, 1, 'snake', towards(j, i))); add(1, 'hit', i, u ? 5 : 3, 'snake', -1); },
    so_rail: (S, w, { i, u, add, T }) => { so(w, 'train', T[0], { to: T }); T.forEach((j, z) => add(.5 + z * .11, 'hit', j, u ? 2 : 1, 'train', 0)); }, so_chess: (S, w, { i, u, add, T }) => { so(w, 'knight', i, { to: T }); T.forEach((j, z) => add(.35 + z * .13, 'hit', j, u ? 3 : 2, 'blow', -1)); },
    so_paint: (S, w, { i, u, add }) => { const a = [i, ...NB(i)], [x, y] = D4[S.wind]; a.forEach((j, z) => { so(w, 'paint', j, {}, .05 + z * .04); add(.15 + z * .04, 'hit', j, u ? 2 : 1, 'paint', -1); }); a.forEach((j, z) => { const q = at(X(j) + x * 2, Y(j) + y * 2); if (q >= 0) { so(w, 'paint', q, {}, .7 + z * .05); add(.8 + z * .05, 'hit', q, u ? 2 : 1, 'paint', S.wind); } }); }, so_flake: (S, w, { i, u, add, T }) => { so(w, 'snowb', i, { to: T }); T.forEach((j, z) => add(.3 + z * .28, 'hit', j, z + 1 + (u ? 1 : 0), 'ball', S.wind)); },
    so_germ: (S, w, { add, T }) => T.forEach((j, z) => { if (z) so(w, 'germ', T[z - 1], { to: j }, z * .18 - .1); add(.15 + z * .18, 'hit', j, 1, 'germ', -1); }), so_egg: (S, w, { i, u, add, T }) => { so(w, 'egg', i, { n: 0 }); add(.4, 'hit', i, u ? 5 : 3, 'beast', -1); T.slice(1).forEach((j, z) => { so(w, 'egg', j, { n: z + 1 }, .7 + z * .25); add(1 + z * .25, 'hit', j, u ? 2 : 1, 'beast', -1); }); },
    so_cult: (S, w, { i, u, add, T }) => { so(w, 'cult', i); add(.5, 'hit', i, u ? 6 : 4, 'beast', -1); T.slice(1).forEach((j, z) => add(.6 + z * .05, 'hit', j, 1, 'beast', towards(i, j))); },
    so_fate: (S, w, { u, add }) => { let n = 0; for (let z = 0; z < (u ? 3 : 2); z++) n += 1 + Math.floor(rand(S) * 6); w.unsure = 1; so(w, 'fate', MID(), { n }); shuffle(S, all(S)).slice(0, n).forEach((j, z) => add(.5 + z * .08, 'hit', j, 1, 'blow', -1)); },
    so_sun: (S, w, { i, u, add, T }) => { so(w, 'sun', i, { to: T.slice().sort((a, b) => a - b) }); add(.3, 'hit', i, u ? 6 : 4, 'light', -1); T.slice(1).forEach(j => add(.5 + gap(i, j) * .08, 'hit', j, 1, 'light', towards(i, j))); },
    so_gem: (S, w, { i, u, add }) => { so(w, 'gem', i); add(.25, 'socut', i, u ? 6 : 4); }, so_dig: (S, w, { i, u, add, T }) => { const n = T.slice(1).filter(j => S.t[j].b).length; so(w, 'dig', i); add(.35, 'hit', i, (u ? 3 : 2) + n, 'blow', -1); T.slice(1).forEach((j, z) => add(.5 + z * .05, 'hit', j, 1, 'blow', towards(j, i))); },
    so_mayor: (S, w, { i, u, add }) => { so(w, 'mayor', i); add(.3, 'hit', i, u ? 6 : 4, 'blow', -1); add(.8, 'sohouse', i); },
    so_vamp: (S, w, { i, u, add }) => { so(w, 'bite', i); add(.3, 'sobite', i, u ? 5 : 3); }, so_pulse: (S, w, { i, u, add, T }) => { for (let b = 0; b < (u ? 3 : 2); b++) { so(w, 'pulse', i, { to: T }, b * .7); T.forEach(j => add(.25 + b * .7, 'hit', j, 1, 'blow', j == i ? -1 : towards(i, j))); } }
  };
  DO.sohouse = (w, i) => { const S = w.S, k = bestOf(S), o = plots(S).sort((a, b) => gap(i, a) - gap(i, b) || a - b)[0]; if (k && o != null) { raise(S, o, k); w.ev.push({ t: w.t, k: 'build', i: o, b: k }); } };
  DO.socut = (w, i, n) => { const t = w.S.t[i], g = t.gold || 0; if (!t.b) return; if (!UNIQ.has(t.b)) t.gold = Math.max(1, g) * 4; DO.hit(w, i, n, 'blow', -1); if (w.S.t[i].b && !UNIQ.has(w.S.t[i].b)) w.S.t[i].gold = g; };
  DO.sobite = (w, i, n) => { const S = w.S, had = !!S.t[i].b; DO.hit(w, i, n, 'beast', -1); if (had && !S.t[i].b) { S.wrath++; w.ev.push({ t: w.t, k: 'wrath', i }); } };
  return { hook, of, nameOf, touchOf, pairOf, souls, fuse, bring, lateOf, nounOf, ACT, AIM, H, so, T_, once, far, close_, fair, all, line, N8, NB, row, col };
}
module.exports = { SOUL, GIFTS, rules };
