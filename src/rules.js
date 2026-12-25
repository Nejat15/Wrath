// Wrath: the rules. Nothing here draws, so a test script can play it.
// One card sets off one chain. The first building to fall counts x1, the second x2, the third x3, and so on.
const N = 7, NN = N * N, D4 = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const X = i => i % N, Y = i => (i / N) | 0, at = (x, y) => x >= 0 && y >= 0 && x < N && y < N ? y * N + x : -1;
const NB = Array.from({ length: NN }, (_, i) => D4.map(d => at(X(i) + d[0], Y(i) + d[1])));
const N8 = Array.from({ length: NN }, (_, i) => { const o = []; for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) if (x || y) { const j = at(X(i) + x, Y(i) + y); if (j >= 0) o.push(j); } return o; });
const plus = i => [i, ...NB[i].filter(j => j >= 0)];

/* ---- buildings: v = value in thousands, hp, m = material, tall = falls over ---- */
const B = {
  hut:     { n: 'Cottage', v: 10, hp: 1, m: 'wood' },
  barn:    { n: 'Barn', v: 15, hp: 1, m: 'wood', d: 'Full of hay. Burns fast.' },
  house:   { n: 'Townhouse', v: 25, hp: 2, m: 'brick' },
  church:  { n: 'Church', v: 40, hp: 2, m: 'brick', tall: 1, d: 'Falls over when it breaks.' },
  flats:   { n: 'Apartments', v: 45, hp: 2, m: 'brick', tall: 1, d: 'Falls over when it breaks.' },
  office:  { n: 'Office tower', v: 90, hp: 3, m: 'steel', tall: 2, d: 'Falls over two tiles when it breaks.' },
  bank:    { n: 'Bank', v: 160, hp: 3, m: 'brick', d: 'Worth a fortune.' },
  petrol:  { n: 'Petrol station', v: 20, hp: 1, m: 'steel', d: 'Explodes.' },
  depot:   { n: 'Oil depot', v: 30, hp: 2, m: 'steel', d: 'Spills oil all around it.' },
  power:   { n: 'Power plant', v: 60, hp: 2, m: 'steel', d: 'Shocks everything next to it.' },
  tower:   { n: 'Water tower', v: 20, hp: 1, m: 'wood', d: 'Floods the tiles around it.' },
  works:   { n: 'Fireworks factory', v: 30, hp: 1, m: 'wood', d: 'Fires rockets at the 3 nearest buildings.' },
  freezer: { n: 'Ice cream factory', v: 35, hp: 2, m: 'steel', d: 'Freezes the tiles around it.' },
  mill:    { n: 'Windmill', v: 30, hp: 1, m: 'wood', tall: 1, d: 'Falls over and lets out a gust.' },
  dam:     { n: 'Dam', v: 70, hp: 3, m: 'brick', d: 'Bursts. A wave runs 4 tiles downwind.' },
  airport: { n: 'Airport', v: 80, hp: 2, m: 'steel', d: 'A plane takes off and crashes into the most valuable building.' },
  lab:     { n: 'Laboratory', v: 50, hp: 2, m: 'brick', d: 'Nobody knows what’s inside.' },
  zoo:     { n: 'Zoo', v: 40, hp: 1, m: 'wood', d: 'Elephants charge the way the wind blows.' }
};
/* ---- what the city builds against you ---- */
const DEF = {
  rod:   { n: 'Lightning rod', el: 'zap', d: 'Lightning stops here.' },
  pump:  { n: 'Sprinklers', el: 'fire', d: 'Fire can’t burn here.' },
  heat:  { n: 'Heating', el: 'ice', d: 'Can’t be frozen.' },
  brace: { n: 'Braces', el: 'hit', d: 'Takes 1 less damage from blows and wind.' },
  fence: { n: 'Electric fence', el: 'beast', d: 'Takes 1 less damage from the beast.' },
  anchor:{ n: 'Anchors', el: 'pull', d: 'Can’t be pulled or lifted.' },
  muff:  { n: 'Soundproofing', el: 'song', d: 'Sound can’t shake it.' },
  salt:  { n: 'Salt', el: 'ghost', d: 'Ghosts stay away.' },
  spray: { n: 'Bug spray', el: 'bug', d: 'Bugs can’t eat it.' }
};
/* ---- cards. t: how you aim. el: what the city learns to fear ---- */
const C = {
  bolt:    { n: 'Lightning', c: 1, t: 'tile', el: 'zap', tier: 0, d: u => `Strike a tile for ${u ? 2 : 1}. Runs through water and steel.` },
  rain:    { n: 'Downpour', c: 1, t: 'plus', el: 'wet', tier: 0, d: u => `Flood ${u ? '9' : '5'} tiles. Water runs downhill.` },
  ember:   { n: 'Ember', c: 1, t: 'tile', el: 'fire', tier: 0, d: u => `Set a tile on fire.${u ? ' Costs nothing.' : ' It spreads through wood, trees and oil.'}` },
  gust:    { n: 'Gust', c: 1, t: 'line', el: 'hit', tier: 0, d: (u, S) => `Hit ${u ? 5 : 3} tiles downwind for 1. ${S && S.god == 'gale' ? 'Whatever it hits is thrown.' : 'Tall buildings fall over.'}` },
  frost:   { n: 'Frost', c: 1, t: 'plus', el: 'ice', tier: 0, d: u => `Freeze ${u ? 9 : 5} tiles. Anything already frozen there shatters.` },
  hail:    { n: 'Hail', c: 1, t: 'nine', el: 'hit', tier: 1, d: u => `${u ? 8 : 5} blows of 1, spread over 9 tiles.` },
  oil:     { n: 'Black rain', c: 1, t: 'plus', el: 'oil', tier: 1, d: u => `Pour oil on ${u ? 9 : 5} tiles.` },
  flick:   { n: 'Flick', c: 0, t: 'tile', el: 'hit', tier: 1, d: u => `Hit a tile for ${u ? 3 : 1}. A tall building falls downwind.` },
  locust:  { n: 'Locusts', c: 1, t: 'tile', el: 'bug', tier: 1, d: u => `Eat a wooden building, then ${u ? 6 : 3} more nearby.` },
  turn:    { n: 'Change of wind', c: 0, t: 'none', el: '', tier: 1, d: u => `Turn the wind. Draw ${u ? 2 : 1}.` },
  prayer:  { n: 'Prayer', c: 0, t: 'none', el: '', tier: 1, d: u => `Draw ${u ? 3 : 2} cards.` },
  frogs:   { n: 'Frogs', c: 1, t: 'nine', el: '', tier: 1, d: u => `Frogs on 9 tiles. Buildings there count ${u ? 'three times' : 'twice'} in a chain.` },
  sink:    { n: 'Sinkhole', c: 1, t: 'tile', el: 'hit', tier: 1, d: u => `Hit a tile for ${u ? 4 : 2} and sink it. Tall neighbours fall in.` },
  meteor:  { n: 'Meteor', c: 2, t: 'plus', el: 'hit', tier: 2, d: u => `Hit a tile for ${u ? 5 : 3} and its neighbours for 1. Starts a fire.` },
  tornado: { n: 'Tornado', c: 2, t: 'line', el: 'hit', tier: 2, d: (u, S) => `Hit ${u ? 7 : 5} tiles downwind for 1, dragging fire, water or oil along.` },
  wave:    { n: 'Tidal wave', c: 2, t: 'wave', el: 'wet', tier: 2, d: u => `From the sea, 3 rows wide and ${u ? 5 : 3} deep: hit for 1 and flood.` },
  ball:    { n: 'Ball lightning', c: 2, t: 'tile', el: 'zap', tier: 2, d: u => `Strike a tile, then hop to the ${u ? 7 : 4} nearest buildings.` },
  dry:     { n: 'Heatwave', c: 1, t: 'none', el: 'fire', tier: 2, d: u => `This turn, fire spreads through brick too.${u ? ' Draw 1.' : ''}` },
  stars:   { n: 'Shooting stars', c: 2, t: 'none', el: 'fire', tier: 2, d: u => `${u ? 7 : 4} random buildings are hit for 1 and set on fire.` },
  omen:    { n: 'Bad omen', c: 1, t: 'none', el: '', tier: 2, d: u => `Your next chain starts at ×${u ? 9 : 5}.` },
  volcano: { n: 'Volcano', c: 3, t: 'tile', el: 'fire', tier: 3, d: u => `Raise a volcano. Every turn lava runs down ${u ? 6 : 4} tiles.` },
  flare:   { n: 'Solar flare', c: 2, t: 'none', el: 'zap', tier: 3, d: u => `Strike every steel building in the city${u ? ' for 2' : ''}.` },
  bigice:  { n: 'Ice age', c: 2, t: 'none', el: 'ice', tier: 3, d: u => `Freeze all water and hit everything frozen for ${u ? 2 : 1}.` },
  again:   { n: 'Encore', c: 1, t: 'copy', el: '', tier: 3, d: u => `Play your last disaster again somewhere else.${u ? ' Costs nothing.' : ''}` }
};
// new ones, opened up as you play
Object.assign(C, {
  geyser:  { n: 'Geyser', c: 1, t: 'tile', el: 'wet', tier: 1, d: u => `Water touching this tile bursts up: hits each tile for ${u ? 2 : 1}, then it’s dry.` },
  slide:   { n: 'Landslide', c: 2, t: 'path', el: 'hit', tier: 1, d: u => `Boulders roll downhill over ${u ? 6 : 4} tiles, hitting each for 2.` },
  whale:   { n: 'Whale', c: 2, t: 'nine', el: 'hit', tier: 2, d: u => `Hit a tile for ${u ? 5 : 3} and the 8 around it for 1, and flood them all.` },
  grem:    { n: 'Gremlins', c: 2, t: 'none', el: '', tier: 2, d: u => `The rocket takes 1 turn longer. Works once per city.${u ? ' Costs 1.' : ''}` },
  rot:     { n: 'Rot', c: 1, t: 'nine', el: '', tier: 1, d: u => `Buildings on 9 tiles will fall to any hit.${u ? ' Costs nothing.' : ''}` },
  vines:   { n: 'Vines', c: 1, t: 'plus', el: '', tier: 1, d: u => `Vines grow over ${u ? 9 : 5} tiles. Whatever is under them burns.` },
  ecl:     { n: 'Eclipse', c: 1, t: 'none', el: '', tier: 2, d: u => `Next turn: keep the rest of your hand and get ${u ? 3 : 2} more wrath.` },
  cloud:   { n: 'Storm cloud', c: 2, t: 'nine', el: 'zap', tier: 2, d: u => `Stays over 9 tiles. After every turn it strikes ${u ? 4 : 2} of them.` },
  judge:   { n: 'Judgement', c: 1, x: 1, t: 'nine', el: 'hit', tier: 3, d: u => `Costs all your wrath. Hit 9 tiles for ${u ? '1 more than that' : 'that much'}.` },
  midas:   { n: 'Golden touch', c: 0, t: 'tile', el: '', tier: 2, d: u => `Turn a building to gold. It’s worth ${u ? 6 : 4} times as much.` }
});
// each god's own disasters: only that god is offered them
Object.assign(C, {
  statik:  { own: 'storm', n: 'Static', c: 1, t: 'nine', el: 'zap', q: 1, tier: 1, d: u => `Charge 9 tiles. The next lightning strikes all of them too.${u ? ' Free.' : ''}` },
  fork:    { own: 'storm', n: 'Forked lightning', c: 1, t: 'tile', el: 'zap', tier: 1, d: u => `Strike a tile and the next ${u ? '2' : 'building'} on each side.` },
  spike:   { own: 'winter', n: 'Icicles', c: 1, t: 'nine', el: 'ice', tier: 1, d: u => `Hit frozen buildings on 9 tiles for ${u ? 4 : 2}. The ice stays.` },
  bliz:    { own: 'winter', n: 'Blizzard', c: 2, t: 'band', el: 'ice', tier: 2, d: u => `Freeze ${u ? 5 : 3} whole rows. Ice already there shatters.` },
  glac:    { own: 'winter', n: 'Glacier', c: 2, t: 'line', el: 'ice', tier: 2, d: u => `A wall of ice slides downwind, hits for ${u ? 4 : 2} and freezes.` },
  squall:  { own: 'gale', n: 'Squall', c: 1, t: 'tile', el: 'hit', tier: 1, d: u => `Blow outward from a tile: hit ${u ? '2 tiles' : '1 tile'} on all 4 sides for 1.` },
  updraft: { own: 'gale', n: 'Updraft', c: 1, t: 'tile', el: 'hit', tier: 1, d: u => `Throw a building at the richest one. Hits for its health plus ${u ? 2 : 1}.` },
  hurr:    { own: 'gale', n: 'Hurricane', c: 3, t: 'tile', el: 'hit', tier: 3, d: u => `Hit everything within 2 tiles for ${u ? 2 : 1} and sweep it around.` },
  call:    { own: 'beast', n: 'Come here', c: 1, t: 'path', el: 'beast', tier: 0, d: u => `The beast charges to a tile, stomping all the way.${u ? ' Free.' : ''}` },
  feast:   { own: 'beast', n: 'Feeding time', c: 1, t: 'none', el: 'beast', tier: 1, d: u => `The beast takes ${u ? 5 : 3} steps by itself.` },
  tail:    { own: 'beast', n: 'Tail swipe', c: 1, t: 'none', el: 'beast', tier: 1, d: u => `The beast hits the 8 tiles around it for ${u ? 3 : 1}.` },
  breath:  { own: 'beast', n: 'Fire breath', c: 2, t: 'path', el: 'fire', tier: 2, d: u => `Set ${u ? 7 : 5} tiles in a line on fire and hit them for ${u ? 2 : 1}.` },
  tug:     { own: 'void', n: 'Pull', c: 1, t: 'tile', el: 'pull', tier: 0, d: u => `Drag all within ${u ? 3 : 2} tiles closer and crush the middle. Bumps hit for 1.` },
  dense:   { own: 'void', n: 'Dense star', c: 1, t: 'nine', el: 'pull', tier: 1, d: u => `Hit 9 tiles for 1 per ${u ? 2 : 3} buildings standing there.` },
  float:   { own: 'void', n: 'Weightless', c: 1, t: 'nine', el: 'pull', q: 1, tier: 1, d: u => `9 tiles float up. After this turn they crash down, hit for ${u ? 3 : 2}.` },
  toll:    { own: 'choir', n: 'Toll', c: 1, t: 'tile', el: 'song', tier: 0, d: u => `Hit a building and every other one of its kind for ${u ? 2 : 1}.` },
  refr:    { own: 'choir', n: 'Refrain', c: 1, t: 'none', el: 'song', tier: 1, d: (u, S) => S && S.lastKind ? `Hit every ${B[S.lastKind].n.toLowerCase()} for ${u ? 3 : 2}. That’s the last kind that fell.` : `Hit every building of the kind that fell last for ${u ? 3 : 2}.` },
  shock:   { own: 'choir', n: 'Shockwave', c: 2, t: 'tile', el: 'song', tier: 2, d: u => `A ring of sound hits everything within ${u ? 3 : 2} tiles for 1.` },
  hush:    { own: 'choir', n: 'Silence', c: 0, t: 'none', el: '', tier: 1, d: u => `The city’s protections do nothing this turn.${u ? ' Draw 1.' : ''}` },
  haunt:   { own: 'grave', n: 'Haunt', c: 1, t: 'none', el: 'ghost', tier: 1, d: u => `Every ghost attacks the nearest building now${u ? ', and stays' : ''}.` },
  wake:    { own: 'grave', n: 'Wake the dead', c: 1, t: 'nine', el: 'ghost', q: 1, tier: 1, d: u => u ? 'A ghost rises from all rubble in the city.' : 'A ghost rises from all rubble on 9 tiles.' },
  poss:    { own: 'grave', n: 'Possess', c: 1, t: 'tile', el: 'ghost', tier: 0, d: u => `A building hits the ${u ? 8 : 4} around it for its health, then falls.` },
  erupt:   { own: 'mount', n: 'Eruption', c: 1, t: 'none', el: 'fire', tier: 1, d: u => `Every volcano erupts now${u ? ', and lava runs 3 tiles further' : ''}.` },
  nest:    { own: 'hive', n: 'Nest', c: 1, t: 'tile', el: 'bug', q: 1, tier: 0, d: u => `Put a nest on a tile${u ? ' and on 2 tiles next to it' : ''}.` },
  swarm:   { own: 'hive', n: 'Swarm', c: 1, t: 'none', el: 'bug', tier: 1, d: u => `Every nest eats into a building next to it for ${u ? 3 : 2} now.` },
  hatch:   { own: 'hive', n: 'Hatch', c: 1, t: 'none', el: 'bug', q: 1, tier: 2, d: u => `Every nest spreads to ${u ? '2 more tiles' : 'another tile'} next to it.` }
});
const FREEUP = ['ember', 'again', 'rot', 'statik', 'call'];
const costOf = (S, k) => { const id = k.id, u = k.u; if (k.free) return 0; let c = C[id].c; if (C[id].x) return Math.max(1, S.wrath); if (u && FREEUP.includes(id)) c = 0; if (u && id == 'grem') c = 1; if (S.rel.includes('first') && !S.played) c = Math.max(0, c - 1); return c; };
/* ---- blessings: rules you keep for the whole run ---- */
const Q = {
  three:   { n: 'Running start', tier: 1, d: 'Chains start at ×3.' },
  diag:    { el: 'fire', n: 'Wildfire', tier: 1, d: 'Fire spreads diagonally too.' },
  double:  { el: 'zap', n: 'Twice in one place', tier: 2, d: 'Lightning does 1 more damage.' },
  tide:    { n: 'Rising tide', tier: 1, d: 'Every turn, the 4 lowest dry tiles flood.' },
  boom:    { n: 'Bigger bang', tier: 2, d: 'Explosions do 1 more damage and spill oil.' },
  heavy:   { n: 'Top heavy', tier: 1, d: 'Tall buildings fall one tile further and hit 1 harder.' },
  wrath:   { n: 'Old Testament', tier: 3, d: '1 more wrath every turn.' },
  draw:    { n: 'Open palm', tier: 2, d: 'Draw 1 more card every turn.' },
  ten:     { n: 'Second wind', tier: 1, d: 'Every 8th building in a chain gives 1 wrath.' },
  ash:     { el: 'fire', n: 'Embers in the ash', tier: 1, d: 'Rubble burns.' },
  homes:   { n: 'Home wrecker', tier: 1, d: 'Cottages, barns and townhouses are worth 3 times as much.' },
  steel:   { n: 'Scrap value', tier: 2, d: 'Steel buildings are worth twice as much.' },
  first:   { n: 'First stone', tier: 2, d: 'The first card each turn costs 1 less.' },
  shatter: { el: 'ice', n: 'Brittle', tier: 1, d: 'Shattering ice does 1 more damage.' },
  mix:     { n: 'Perfect storm', tier: 2, d: 'A chain with 3 kinds of damage pays double.' },
  extra:   { n: 'Faulty rocket', tier: 3, d: 'The rocket takes 1 turn longer.' },
  grudge:  { n: 'Grudge', tier: 1, d: 'Destroying a protected building adds 4 to the chain.' },
  spark:   { n: 'Sparks fly', tier: 2, d: 'Every 5th building in a chain sets fire to another one nearby.' },
  keep:    { n: 'Long memory', tier: 3, d: 'The chain carries over from card to card within a turn.' },
  slow:    { n: 'Red tape', tier: 1, d: 'The city builds no protection on its first two turns.' }
};
Object.assign(Q, {
  flow:    { el: 'wet', n: 'Rapids', tier: 1, d: 'Water does 1 damage to whatever it floods.' },
  snow:    { n: 'Snowball', tier: 2, d: 'From ×15 on, every building adds 2 to the chain.' },
  eleven:  { n: 'Eleventh hour', tier: 1, d: 'On the last turn before launch, chains start at ×8.' },
  last1:   { n: 'Final word', tier: 1, d: 'The last card in your hand pays double.' },
  plate:   { n: 'Collection plate', tier: 1, d: '5 more faith after every city.' },
  sky:     { n: 'Skyline', tier: 2, d: 'Tall buildings count twice in a chain.' },
  cold:    { n: 'Cold snap', tier: 1, d: 'Every turn starts with 4 buildings frozen.' },
  leak:    { el: 'fire', n: 'Leaky pipes', tier: 1, d: 'Every turn starts with oil on 4 tiles.' },
  pat:     { n: 'Patience', tier: 2, d: 'Keep the cards you don’t play. Draw 1 fewer.' },
  twice:   { n: 'Second coming', tier: 3, d: 'The first card you play in each city happens twice.' }
});
/* ---- gods: a starting deck and one rule each ---- */
const GOD = {
  storm:   { n: 'The Storm', d: 'Lightning jumps on to 2 more buildings.', deck: 'bolt bolt bolt bolt rain rain statik fork fork flick', own: 'ball cloud flare' },
  tide:    { n: 'The Tide', d: 'Water never dries, and after every turn it hits whatever stands in it for 1.', deck: 'rain rain rain wave wave bolt bolt flick flick frost', own: 'geyser whale wave' },
  trick:   { n: 'The Trickster', d: 'Every turn brings an extra random card. It’s free, and gone the next turn.', deck: 'bolt ember gust frost rain flick hail locust turn prayer', own: '' },
  gale:    { n: 'The Gale', d: 'Wind throws buildings. They fly until they hit something, or land in the sea.', deck: 'gust gust gust gust squall squall updraft updraft tornado turn', own: 'tornado turn' },
  beast:   { n: 'The Beast', d: 'A monster walks the city. After every card it takes a step and stomps. It gets stronger as it eats.', deck: 'call call call feast tail tail breath flick flick prayer', own: '' },
  void:    { n: 'The Void', d: 'A black hole hangs over the city. After every turn it drags everything within 2 tiles closer.', deck: 'tug tug tug tug dense dense dense float float flick', own: 'sink' },
  choir:   { n: 'The Choir', d: 'The first building to fall in a chain shakes every other of its kind for 1.', deck: 'toll toll toll toll refr refr shock hush flick flick', own: '' },
  grave:   { n: 'The Grave', d: 'Every building that falls leaves a ghost. After every turn, each ghost attacks the nearest building.', deck: 'poss poss poss haunt wake flick flick ember bolt rain', own: 'rot' },
  hive:    { n: 'The Hive', d: 'Nests spread. After every turn, each nest eats into a building next to it and moves in there too.', deck: 'nest nest nest swarm swarm swarm locust locust flick prayer', own: 'locust rot' },
  furnace: { n: 'The Furnace', d: 'Fire does 1 more damage.', deck: 'ember ember ember ember oil oil oil flick turn dry', own: 'oil dry meteor stars volcano' },
  winter:  { n: 'Old Winter', d: 'Ice never melts, and it creeps further after every turn.', deck: 'frost frost frost frost spike spike spike glac hail flick', own: 'bigice hail' },
  mount:   { n: 'The Mountain', d: 'Every city starts with a volcano in it, and your lava does 1 more damage.', deck: 'erupt erupt erupt flick flick sink sink sink hail meteor', own: 'slide sink volcano meteor' }
};
const OLDGODS = ['storm', 'tide', 'trick', 'furnace', 'winter', 'mount'];
/* ---- what opens up, in order. The count is buildings brought down over all runs, so a lost run counts too ---- */
// the four elements are open from the start. The others join you once you've done what they ask
const BASIC = ['storm', 'tide', 'furnace', 'winter'], QUEST = {
  grave: { k: 'lost', n: 1, d: 'Let a rocket get away.' },
  choir: { k: 'chain', n: 25, d: 'Reach a ×25 chain.' },
  gale:  { k: 'topple', n: 40, d: 'Topple 40 tall buildings.' },
  trick: { k: 'kinds', n: 4, d: 'Mix 4 kinds of damage in one chain, like fire, ice, lightning and wind.' },
  hive:  { k: 'fell', n: 25, d: 'Bring down 25 buildings with one card.' },
  beast: { k: 'zoo', n: 8, d: 'Break open 8 zoos. Festival city has them.' },
  mount: { k: 'boss', n: 2, d: 'Destroy 2 boss cities in one run.' },
  void:  { k: 'empty', n: 1, d: 'Leave nothing standing in a city.' }
};
const TRACK = ['card:whale', 'rel:flow', 'city:airfield', 'card:midas', 'rel:snow', 'card:vines', 'card:geyser', 'rel:eleven', 'city:science', 'card:cloud', 'rel:last1', 'card:rot', 'rel:sky', 'city:mills', 'card:grem', 'rel:plate', 'card:slide', 'rel:cold', 'card:ecl', 'city:damtown', 'rel:pat', 'card:judge', 'rel:leak', 'rel:twice'];
const need = i => Math.round(25 + 30 * i + 1.5 * i * i), NEW = new Set(TRACK.map(k => k.split(':')[1])), opened = down => TRACK.filter((_, i) => down >= need(i)).map(k => k.split(':')[1]);
const isOpen = (S, k) => !NEW.has(k) || !S.open || S.open.includes(k);
/* ---- cities ---- */
const CITY = {
  hamlet:   { n: 'Quiet valley', d: 'Cottages, barns and trees.', pool: { hut: 6, barn: 3, church: 1, tower: 1, house: 2 }, trees: 9, hills: 1 },
  oiltown:  { n: 'Oil town', d: 'Petrol stations and oil depots.', pool: { hut: 3, house: 3, petrol: 3, depot: 2.5, flats: 1 }, trees: 4, hills: 1 },
  harbour:  { n: 'Harbour', d: 'Low ground and standing water.', pool: { hut: 3, house: 4, freezer: 1, tower: 1.5, church: 1, power: 1 }, trees: 3, wet: 9, hills: .5 },
  oldtown:  { n: 'Old town', d: 'Tall stone, close together.', pool: { church: 3, flats: 4, house: 3, bank: 1, hut: 1 }, trees: 3, hills: 1.4 },
  festival: { n: 'Festival city', d: 'Fireworks and a zoo.', pool: { works: 2.5, zoo: 1.6, hut: 4, house: 2, flats: 1, tower: 1 }, trees: 5, hills: 1 },
  grid:     { n: 'Power city', d: 'Steel and electricity.', pool: { power: 2.4, office: 2.4, flats: 2, depot: 1, house: 2 }, trees: 2, hills: .6 },
  resort:   { n: 'Ski resort', d: 'Hills, ice and an ice cream factory.', pool: { hut: 4, freezer: 1.8, flats: 2, church: 1, works: .8, house: 1 }, trees: 7, ice: 9, hills: 2 },
  finance:  { n: 'Money quarter', d: 'Banks and office towers.', pool: { bank: 2, office: 4, flats: 2, petrol: 1, power: 1 }, trees: 2, hills: .8 },
  airfield: { n: 'Airport city', d: 'Runways everywhere. Planes crash into the best building.', pool: { airport: 1.8, flats: 2, office: 1.5, petrol: 1.3, house: 3, hut: 2 }, trees: 3, hills: .5 },
  mills:    { n: 'Windmill hills', d: 'Windmills on every ridge.', pool: { mill: 3, hut: 4, barn: 2.5, church: 1, house: 1.5 }, trees: 7, hills: 2.4 },
  damtown:  { n: 'Dam valley', d: 'Dams, and a lot of low ground behind them.', pool: { dam: 2, house: 3, hut: 2, power: 1.2, flats: 1.5 }, trees: 5, wet: 5, hills: 1.6 },
  science:  { n: 'Science park', d: 'Laboratories. Nobody knows what’s inside.', pool: { lab: 3, office: 1.4, flats: 2, house: 2, power: 1 }, trees: 5, hills: .8 },
  // boss cities: each has a trick, and gives a blessing when it falls
  dome:     { n: 'The Dome', boss: 1, d: 'Nothing under the glass can be hurt until you break it.', pool: { house: 3, flats: 2, bank: 1.2, office: 1.5, petrol: 1, works: .8, hut: 2 }, trees: 4, hills: .5 },
  walk:     { n: 'The Walking City', boss: 1, d: 'After every turn, all buildings walk one tile with the wind.', pool: { hut: 2, house: 3, flats: 3, barn: 1, bank: .9, office: 1, petrol: 1.6, church: 1 }, trees: 5, hills: 1 },
  mist:     { n: 'The Hidden City', boss: 1, d: 'Mist covers everything. Set something off to see what’s there.', pool: { hut: 2, house: 2, petrol: 1.6, depot: 1.2, works: 1, flats: 2, bank: 1, power: 1 }, trees: 4, hills: 1 },
  ants:     { n: 'The Anthill', boss: 1, d: 'It rebuilds 3 buildings after every card you play.', pool: { hut: 5, house: 3, barn: 2, works: 1, flats: 1.5 }, trees: 3, hills: 1.4 },
  capital:  { n: 'The Capital', d: 'Everything at once, and it’s ready for you.', pool: { office: 3, bank: 2, flats: 2, power: 1.2, petrol: 1.4, depot: 1, works: 1, freezer: .8, church: 1, zoo: .7, tower: .7 }, trees: 3, hills: 1.2, guard: 4 }
};
const GOAL = [800, 1300, 2400, 4600, 8200, 14500, 24000, 105000], TURNS = 4;

/* ---- saved random numbers ---- */
function rand(S) { S.rng = (S.rng + 0x6D2B79F5) | 0; let t = Math.imul(S.rng ^ S.rng >>> 15, 1 | S.rng); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
const pick = (S, a) => a[Math.floor(rand(S) * a.length)];
function shuffle(S, a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand(S) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const weigh = (S, o) => { let t = 0; for (const k in o) t += o[k]; let r = rand(S) * t; for (const k in o) if ((r -= o[k]) <= 0) return k; return Object.keys(o)[0]; };

/* ---- a run, and a city ---- */
const BOSS_AT = [2, 5];
function newRun(seed, level = 0, god = 'storm', open = null) {
  const S = { v: 1, seed, rng: seed | 0, level, stage: 0, deck: [], rel: [], faith: 0, phase: 'city', god, open, boss: [], best: 0, bestChain: 0, over: 0, total: 0, id: 1 };
  for (const k of GOD[god].deck.split(' ')) S.deck.push({ id: k, u: 0, n: S.id++ });
  startCity(S, 'hamlet'); return S;
}
const tile = () => ({ h: 1, b: null, hp: 0, tree: 0, wet: 0, ice: 0, oil: 0, rub: 0, def: null, volc: 0, frog: 0, gold: 0 });
function startCity(S, key) {
  const K = CITY[key]; S.city = key; if (K.boss) (S.boss = S.boss || []).push(key); S.phase = 'play'; S.turn = 1; S.turns = TURNS + (S.rel.includes('extra') ? 1 : 0); S.score = 0; S.goal = Math.round(GOAL[S.stage] * (1 + S.level * .3)); S.heat = 0; S.omen = 0; S.last = null; S.carry = 0; S.fear = {}; S.clouds = []; S.grem = S.ecl = S.cityPlays = 0; S.dome = 0; S.mist = null; S.beast = null; S.hole = null; S.lastKind = null; S.mute = 0; S.wind = Math.floor(rand(S) * 4);
  // rolling ground: a few bumps and a few dips
  const g = Array(NN).fill(0), bump = (n, v) => { for (let k = 0; k < n; k++) { const c = Math.floor(rand(S) * NN); for (let i = 0; i < NN; i++) { const d = Math.hypot(X(i) - X(c), Y(i) - Y(c)); g[i] += v * Math.max(0, 1 - d / 2.4); } } }; bump(2 + K.hills, 1); bump(3, -1);
  S.t = g.map(v => ({ ...tile(), h: v > .42 ? 2 : v < -.36 ? 0 : 1 }));
  const order = shuffle(S, S.t.map((_, i) => i)); for (const i of order.slice(0, K.trees)) S.t[i].tree = 1;
  const free = shuffle(S, S.t.map((_, i) => i).filter(i => !S.t[i].tree)), n = Math.min(free.length, 24 + S.stage + Math.floor(rand(S) * 3)); for (const i of free.slice(0, n)) raise(S, i, weigh(S, K.pool));
  for (const [f, q] of [['wet', K.wet], ['ice', K.ice]]) if (q) for (const i of order.slice().sort((a, b) => f == 'wet' ? S.t[a].h - S.t[b].h : S.t[b].h - S.t[a].h).slice(0, q)) S.t[i][f] = 2;     // 2 stays all game
  const guard = (K.guard || 0) + Math.max(0, S.stage - 3); for (let k = 0; k < guard; k++) protect(S, pick(S, fears(S)));
  if (S.god == 'mount') { const c = pick(S, [8, 9, 10, 11, 12, 15, 16, 17, 18, 19, 22, 23, 24, 25, 26, 29, 30, 31, 32, 33, 36, 37, 38, 39, 40]); S.t[c] = { ...tile(), h: 2, volc: 6 }; }
  const inner = [16, 17, 18, 23, 24, 25, 30, 31, 32], clear = i => { S.t[i] = { ...tile(), h: 1 }; };
  if (S.god == 'beast') { const c = pick(S, [0, 6, 42, 48, 3, 21, 27, 45]); clear(c); S.beast = { i: c, dir: 1 }; } if (S.god == 'void') { S.hole = pick(S, inner); clear(S.hole); } if (S.god == 'hive') for (const c of shuffle(S, inner).slice(0, 2)) S.t[c].nest = 1;
  if (key == 'dome') S.dome = 5 + S.stage; if (key == 'mist') S.mist = Array(NN).fill(1);
  S.draw = shuffle(S, S.deck.map(c => ({ ...c }))); S.hand = []; S.disc = []; deal(S);
}
const els = S => new Set([...S.deck.map(c => C[c.id].el), ...(S.god == 'mount' ? ['fire'] : [])]), fears = S => { const e = els(S), o = Object.keys(DEF).filter(k => e.has(DEF[k].el)); return o.length ? o : Object.keys(DEF); };
const solid = (S, i) => S.t[i].volc || i === S.hole;      // nothing can be built here
const covered = (S, i) => S.dome > 0 && Math.abs(X(i) - 3) < 3 && Math.abs(Y(i) - 3) < 3;
function raise(S, i, b) { const t = S.t[i]; t.gold = 0; t.b = b; t.hp = B[b].hp; t.rub = 0; t.tree = 0; t.def = null; t.flo = 0; t.rot = 0; }
function protect(S, d) { const o = S.t.map((_, i) => i).filter(i => S.t[i].b && !S.t[i].def); if (o.length) { const i = o.sort((a, b) => B[S.t[b].b].v - B[S.t[a].b].v)[Math.floor(rand(S) * Math.min(8, o.length))]; S.t[i].def = d; return i; } return -1; }
function pull(S, n) { while (n-- > 0 && S.hand.length < 9) { if (!S.draw.length) { S.draw = shuffle(S, S.disc); S.disc = []; } if (!S.draw.length) break; S.hand.push(S.draw.pop()); } }
function deal(S) { S.wrath = 3 + (S.rel.includes('wrath') ? 1 : 0); S.played = 0; S.heat = 0; S.mute = 0; S.carry = 0; const has = k => S.rel.includes(k), any = (n, f) => shuffle(S, S.t.map((_, i) => i).filter(i => !S.t[i].volc && !covered(S, i) && f(S.t[i]))).slice(0, n).map(i => S.t[i]);
  if (!S.ecl && !has('pat')) { S.disc.push(...S.hand); S.hand = []; } if (S.ecl) S.wrath += S.ecl; S.ecl = 0; pull(S, 5 + (has('draw') ? 1 : 0) - (has('pat') ? 1 : 0));
  if (S.god == 'trick') S.hand.push({ id: pick(S, Object.keys(C).filter(k => isOpen(S, k) && !C[k].own && !['again', 'grem'].includes(k))), u: rand(S) < .15 ? 1 : 0, n: S.id++, free: 1 });
  if (has('cold')) for (const t of any(4, t => t.b && t.def != 'heat')) { t.ice = Math.max(t.ice, 1); t.wet = 0; } if (has('leak')) for (const t of any(4, t => !t.wet && !t.ice)) t.oil = 1;
}

const gap = (i, j) => Math.abs(X(i) - X(j)) + Math.abs(Y(i) - Y(j)), square = (i, j) => Math.max(Math.abs(X(i) - X(j)), Math.abs(Y(i) - Y(j)));
const around = (i, n) => Array.from({ length: NN }, (_, j) => j).filter(j => j != i && square(i, j) <= n).sort((a, b) => square(i, a) - square(i, b) || Math.atan2(Y(a) - Y(i), X(a) - X(i)) - Math.atan2(Y(b) - Y(i), X(b) - X(i)));
const towards = (i, j) => { const dx = X(j) - X(i), dy = Y(j) - Y(i); return Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 0 : 2) : dy > 0 ? 1 : 3; };
const path = (i, j) => { const o = []; let c = i; while (c != j && o.length < 14) { const d = towards(c, j); c = at(X(c) + D4[d][0], Y(c) + D4[d][1]); o.push(c); } return o.length ? o : [j]; };
const beam = (i, j, n) => { const o = [], [a, b] = D4[i == j ? 1 : towards(i, j)]; for (let z = 1; z <= n; z++) { const k = at(X(i) + a * z, Y(i) + b * z); if (k < 0) break; o.push(k); } return o; };
const best1 = (S, i) => { let k = -1; for (let j = 0; j < NN; j++) if (j != i && S.t[j].b && !covered(S, j) && (k < 0 || B[S.t[j].b].v > B[S.t[k].b].v)) k = j; return k; };
const nearest = (S, i, ok) => { let k = -1, g = 1e9; for (let j = 0; j < NN; j++) if (S.t[j].b && (!ok || ok(j))) { const q = gap(i, j) * 1000 - B[S.t[j].b].v; if (q < g) { g = q; k = j; } } return k; };
const power = S => Math.min(6, 1 + Math.floor((S.eat || 0) / 10));
/* ---- aiming: which tiles a card touches first ---- */
const down = (S, i, n) => { const o = []; let x = X(i), y = Y(i); const [a, b] = D4[S.wind]; while (n-- > 0) { const j = at(x, y); if (j < 0) break; o.push(j); x += a; y += b; } return o; };
function aim(S, k, i) {
  if (k.id == 'again') return S.last ? aim(S, S.last, i) : [];
  const u = k.u; switch (k.id) {
    case 'vines': case 'rain': case 'frost': case 'oil': return u ? [i, ...N8[i]] : plus(i);
    case 'meteor': return plus(i); case 'slide': { const o = [i]; let c = i; while (o.length < (u ? 6 : 4)) { const f = NB[c].filter(j => j >= 0 && !o.includes(j) && S.t[j].h <= S.t[c].h && !S.t[j].volc); if (!f.length) break; f.sort((a, b) => S.t[a].h - S.t[b].h || (S.t[b].b ? 1 : 0) - (S.t[a].b ? 1 : 0) || a - b); o.push(c = f[0]); } return o; } case 'whale': case 'rot': case 'cloud': case 'judge': case 'hail': case 'frogs': return [i, ...N8[i]];
    case 'gust': return down(S, i, u ? 5 : 3); case 'tornado': return down(S, i, u ? 7 : 5);
    case 'wave': { const [a, b] = D4[S.wind], o = []; for (let s = -1; s < 2; s++) { let x = X(i), y = Y(i); if (a) { y += s; x = a > 0 ? 0 : N - 1; } else { x += s; y = b > 0 ? 0 : N - 1; } for (let k = 0; k < (u ? 5 : 3); k++) { const j = at(x, y); if (j >= 0) o.push(j); x += a; y += b; } } return o; }
    case 'statik': case 'spike': case 'dense': case 'float': case 'wake': return [i, ...N8[i]];
    case 'bliz': { const o = [], [a] = D4[S.wind], q = u ? 2 : 1; for (let z = 0; z < N; z++) for (let s = -q; s <= q; s++) { const j = a ? at(a > 0 ? z : N - 1 - z, Y(i) + s) : at(X(i) + s, D4[S.wind][1] > 0 ? z : N - 1 - z); if (j >= 0) o.push(j); } return o; }
    case 'glac': return down(S, i, N);
    case 'fork': { const o = [i]; for (const [a, b] of D4) { let x = X(i) + a, y = Y(i) + b, n = u ? 2 : 1, j; while ((j = at(x, y)) >= 0 && n) { if (S.t[j].b) { o.push(j); n--; } x += a; y += b; } } return o; }
    case 'squall': { const o = []; for (const [a, b] of D4) for (let z = u ? 2 : 1; z > 0; z--) { const j = at(X(i) + a * z, Y(i) + b * z); if (j >= 0) o.push(j); } return o; }
    case 'updraft': { const j = best1(S, i); return j < 0 || !S.t[i].b ? [i] : [i, j]; }
    case 'hurr': return around(i, 2);
    case 'call': return S.beast ? path(S.beast.i, i) : [i]; case 'breath': return S.beast ? beam(S.beast.i, i, u ? 7 : 5) : [i];
    case 'tug': return [i, ...around(i, u ? 3 : 2)]; case 'shock': return S.t.map((_, j) => j).filter(j => gap(i, j) <= (u ? 3 : 2));
    case 'toll': return S.t[i].b ? [i, ...S.t.map((_, j) => j).filter(j => j != i && S.t[j].b == S.t[i].b)] : [i];
    case 'poss': return u ? [i, ...N8[i]] : plus(i);
    default: return C[k.id].t == 'none' ? [] : [i];
  }
}
const needsTile = (S, k) => k.id == 'again' ? !!S.last && C[S.last.id].t != 'none' : C[k.id].t != 'none';
const canPlay = (S, k) => S.phase == 'play' && costOf(S, k) <= S.wrath && !(k.id == 'again' && !S.last) && !(k.id == 'grem' && S.grem) && !(k.id == 'refr' && !S.lastKind) && !(C[k.id].x && !k.free && S.wrath < 1);

/* ---- the chain: events wait in time order, each may cause more ---- */
function play(S, n, i) {
  const h = S.hand.findIndex(c => c.n == n), k = S.hand[h]; if (!k || !canPlay(S, k)) return null;
  const x = C[k.id].x ? (k.free ? 3 : S.wrath) + k.u : 0; S.wrath -= costOf(S, k); S.played++; S.hand.splice(h, 1); if (!k.free) S.disc.push(k); const dbl = S.rel.includes('last1') && !S.hand.length ? 2 : 1, first = S.rel.includes('twice') && !S.cityPlays; S.cityPlays = (S.cityPlays || 0) + 1;
  const r = run(S, k, i, 0, x, dbl); if (first && k.id != 'grem') r.more = run(S, k, i, 1, x, dbl); if (k.id != 'again' && C[k.id].el && C[k.id].el != '') S.last = { id: k.id, u: k.u, x };
  if (S.city == 'ants' && S.score < S.goal) { const o = shuffle(S, S.t.map((_, j) => j).filter(j => !S.t[j].b && !solid(S, j) && !S.t[j].tree && !(S.beast && S.beast.i == j))).slice(0, 3); for (const j of o) raise(S, j, weigh(S, CITY.ants.pool)); r.built = o; } return r;
}
const mk = (S, dbl = 1) => ({ S, q: [], ev: [], t: 0, chain: 0, from: 0, gain: 0, fell: 0, kinds: {}, zap: new Set(), fire: new Set(), crack: new Set(), iced: new Set(), seq: 0, dbl });
function chainStart(S) { let c = S.rel.includes('three') ? 2 : 0; if (S.rel.includes('eleven') && S.turn >= S.turns) c = 7; if (S.omen) { c = Math.max(c, S.omen - 1); S.omen = 0; } if (S.rel.includes('keep')) c = Math.max(c, S.carry); return c; }
function run(S, k, i, free, x, dbl = 1) {
  if (k.id == 'again') { k = S.last; x = k.x; } const el = C[k.id].el, u = k.u, has = r => S.rel.includes(r);
  const w = mk(S, dbl);
  const quiet = ['', 'wet', 'oil'].includes(el) && !['wave', 'geyser'].includes(k.id) && !(k.id == 'rain' && has('flow')) || k.id == 'cloud' || C[k.id].q; if (!quiet) w.chain = w.from = chainStart(S); if (el && !free) S.fear[el] = (S.fear[el] || 0) + 1;
  const T = aim(S, k, i), add = (t, f, ...a) => w.q.push({ t, s: w.seq++, f, a });
  switch (k.id) {
    case 'bolt': add(0, 'zap', i, u ? 2 : 1); if (S.god == 'storm') add(1, 'hop', i, 2, [i]); break;
    case 'fork': T.forEach((j, z) => { add(z ? .5 : 0, 'zap', j, 1); if (z) w.ev.push({ t: .5, k: 'arc', i: j, from: i }); }); break;
    case 'statik': T.forEach((j, z) => { if (!covered(S, j)) S.t[j].chg = 1; w.ev.push({ t: z * .12, k: 'charge', i: j }); }); break;
    case 'spike': T.forEach((j, z) => add(.2 + z * .1, 'spike', j, u ? 4 : 2)); break;
    case 'bliz': T.forEach((j, z) => add(Math.floor(z / (u ? 5 : 3)) * .35, 'freeze', j, 1)); w.ev.push({ t: 0, k: 'blow', d: S.wind, i }); break;
    case 'glac': T.forEach((j, z) => { w.ev.push({ t: z * .55, k: 'slab', i: j, n: z, d: S.wind, last: z == T.length - 1 }); add(z * .55 + .05, 'hit', j, u ? 4 : 2, 'ice', S.wind); add(z * .55 + .5, 'freeze', j); }); break;
    case 'squall': w.ev.push({ t: 0, k: 'puffs', i }); T.forEach(j => { const d = towards(i, j); add(gap(i, j) == 2 ? 0 : .35, 'hit', j, 1, 'wind', d); }); break;
    case 'updraft': if (S.t[i].b && T[1] != null && !covered(S, i)) add(0, 'throwAt', i, T[1], u ? 2 : 1); else if (S.t[i].b) add(0, 'hit', i, 1, 'wind', S.wind); break;
    case 'hurr': w.ev.push({ t: 0, k: 'eye', i }); T.forEach((j, z) => { const dx = X(j) - X(i), dy = Y(j) - Y(i), d = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 1 : 3) : dy > 0 ? 2 : 0; add(.3 + z * .16, 'hit', j, u ? 2 : 1, 'wind', d); }); break;
    case 'call': T.forEach((j, z) => add(z * .9, 'stomp', j)); break;
    case 'feast': for (let z = 0; z < (u ? 5 : 3); z++) add(z * 1.6, 'prowl'); break;
    case 'tail': w.ev.push({ t: 0, k: 'tail', i: S.beast.i }); N8[S.beast.i].forEach((j, z) => add(.2 + z * .08, 'hit', j, u ? 3 : 1, 'beast', towards(S.beast.i, j))); break;
    case 'breath': S.beast.dir = towards(S.beast.i, i); w.ev.push({ t: 0, k: 'breath', i: S.beast.i, to: T, d: S.beast.dir }); T.forEach((j, z) => { add(.3 + z * .3, 'hit', j, u ? 2 : 1, 'fire', S.beast.dir); add(.35 + z * .3, 'fire', j, 1); }); break;
    case 'tug': add(0, 'suck', i, u ? 3 : 2, 1); break;
    case 'dense': { const n = T.filter(j => S.t[j].b).length, d = Math.floor(n / (u ? 2 : 3)); w.ev.push({ t: 0, k: 'dense', i, n: d }); if (d) T.forEach((j, z) => add(.4 + z * .08, 'hit', j, d, 'pull', -1)); break; }
    case 'float': T.forEach((j, z) => { if (S.t[j].b && !covered(S, j) && !(safe(S, S.t[j]) == 'anchor')) S.t[j].flo = u ? 3 : 2; w.ev.push({ t: z * .1, k: 'float', i: j }); }); break;
    case 'toll': w.ev.push({ t: 0, k: 'sing', i }); T.forEach((j, z) => add(.2 + gap(i, j) * .12, 'hit', j, u ? 2 : 1, 'song', -1)); break;
    case 'refr': { const o = S.t.map((_, j) => j).filter(j => S.t[j].b == S.lastKind); o.forEach((j, z) => { w.ev.push({ t: z * .15, k: 'sing', i: j }); add(.2 + z * .15, 'hit', j, u ? 3 : 2, 'song', -1); }); if (!o.length) w.ev.push({ t: 0, k: 'draw' }); break; }
    case 'shock': w.ev.push({ t: 0, k: 'shock', i, n: u ? 3 : 2 }); T.forEach(j => add(.1 + gap(i, j) * .4, 'hit', j, 1, 'song', gap(i, j) ? towards(i, j) : -1)); break;
    case 'hush': S.mute = 1; if (u) pull(S, 1); w.ev.push({ t: 0, k: 'hush' }); break;
    case 'haunt': S.t.forEach((t, j) => t.gho && add(rand(S) * 1.2, 'haunt', j, u)); w.ev.push({ t: 0, k: 'moan' }); break;
    case 'wake': (u ? S.t.map((_, j) => j) : T).forEach((j, z) => { if (S.t[j].rub && !S.t[j].b && !S.t[j].gho) { S.t[j].gho = 1; w.ev.push({ t: z * .08, k: 'rise', i: j }); } }); break;
    case 'poss': if (S.t[i].b && !covered(S, i)) { const p = S.t[i].hp; w.ev.push({ t: 0, k: 'possess', i }); T.slice(1).forEach((j, z) => add(.6 + z * .12, 'hit', j, p, 'ghost', towards(i, j))); add(1.1, 'die', i); } else add(0, 'hit', i, 1, 'ghost', -1); break;
    case 'erupt': S.t.forEach((t, j) => t.volc && lava(w, j, u ? 3 : 0)); break;
    case 'nest': [i, ...(u ? shuffle(S, N8[i]).slice(0, 2) : [])].forEach((j, z) => { if (!solid(S, j) && !covered(S, j)) { S.t[j].nest = 1; w.ev.push({ t: z * .2, k: 'nest', i: j }); } }); break;
    case 'swarm': S.t.forEach((t, j) => t.nest && add(rand(S) * 1.2, 'eat', j, u ? 3 : 2, 0)); break;
    case 'hatch': S.t.map((t, j) => t.nest ? j : -1).filter(j => j >= 0).forEach((j, z) => add(z * .1, 'spreadNest', j, u ? 2 : 1)); break;
    case 'rain': T.forEach((j, z) => add(z * .3, 'flood', j)); break;
    case 'ember': add(0, 'fire', i, 1); break;
    case 'gust': T.forEach((j, z) => add(z, 'hit', j, 1, 'wind', S.wind)); break;
    case 'geyser': { const seen = [i], q = [[i, 0]]; while (q.length) { const [j, d] = q.shift(); add(d * .35, 'spout', j, u ? 2 : 1); if (S.t[j].wet) for (const m of NB[j]) if (m >= 0 && S.t[m].wet && !seen.includes(m)) { seen.push(m); q.push([m, d + 1]); } } break; }
    case 'slide': T.forEach((j, z) => { w.ev.push({ t: z * .7, k: 'roll', i: j, from: z ? T[z - 1] : j, n: z }); add(z * .7 + .1, 'hit', j, 2, 'blow', z ? D4.findIndex(([a, b]) => at(X(T[z - 1]) + a, Y(T[z - 1]) + b) == j) : -1); }); break;
    case 'whale': add(0, 'hit', i, u ? 5 : 3, 'blow', -1); for (const j of N8[i]) add(.2, 'hit', j, 1, 'blow', -1); for (const j of T) add(.6, 'flood', j); break;
    case 'judge': T.forEach((j, z) => add(j == i ? 0 : .3 + z * .05, 'hit', j, x || 1, 'blow', -1)); w.ev.push({ t: 0, k: 'judge', i }); break;
    case 'grem': S.grem = 1; S.turns++; w.ev.push({ t: 0, k: 'grem' }); break;
    case 'rot': T.forEach((j, z) => { if (S.t[j].b && !covered(S, j)) { S.t[j].hp = 1; S.t[j].rot = 1; } w.ev.push({ t: z * .15, k: 'rot', i: j }); }); break;
    case 'vines': T.forEach((j, z) => { if (!S.t[j].volc && !covered(S, j)) { S.t[j].tree = 1; w.ev.push({ t: z * .25, k: 'vines', i: j }); } }); break;
    case 'ecl': S.ecl = u ? 3 : 2; w.ev.push({ t: 0, k: 'ecl' }); break;
    case 'cloud': S.clouds.push({ i, n: u ? 4 : 2 }); w.ev.push({ t: 0, k: 'cloud', i }); break;
    case 'midas': if (S.t[i].b) S.t[i].gold = u ? 6 : 4; w.ev.push({ t: 0, k: 'midas', i }); break;
    case 'frost': T.forEach((j, z) => add(z * .3, 'freeze', j, 1)); break;
    case 'hail': for (let z = 0; z < (u ? 8 : 5); z++) add(z * .6, 'hit', pick(S, T), 1, 'ice', -1); break;
    case 'oil': T.forEach((j, z) => add(z * .3, 'oil', j)); break;
    case 'flick': add(0, 'hit', i, u ? 3 : 1, 'blow', S.wind, 1); break;
    case 'locust': add(0, 'bugs', i, u ? 6 : 3); break;
    case 'turn': S.wind = (S.wind + 1) % 4; pull(S, u ? 2 : 1); w.ev.push({ t: 0, k: 'wind', d: S.wind }); break;
    case 'prayer': pull(S, u ? 3 : 2); w.ev.push({ t: 0, k: 'draw' }); break;
    case 'frogs': T.forEach((j, z) => { S.t[j].frog = Math.max(S.t[j].frog, u ? 3 : 2); w.ev.push({ t: z * .3, k: 'frog', i: j }); }); break;
    case 'sink': add(0, 'sink', i, u ? 4 : 2); break;
    case 'meteor': add(0, 'hit', i, u ? 5 : 3, 'blow', -1); add(.2, 'fire', i, 1); NB[i].forEach((j, d) => j >= 0 && add(1, 'hit', j, 1, 'blow', d)); break;
    case 'tornado': { let load = ''; T.forEach((j, z) => add(z, 'spin', j)); w.load = ''; break; }
    case 'wave': T.forEach((j, z) => { add((z % (u ? 5 : 3)) * 1, 'hit', j, 1, 'water', S.wind); add((z % (u ? 5 : 3)) * 1 + .1, 'flood', j); }); break;
    case 'ball': add(0, 'zap', i, 1); add(1, 'hop', i, (u ? 7 : 4) + (S.god == 'storm' ? 2 : 0), [i]); break;
    case 'dry': S.heat = 1; if (u) pull(S, 1); w.ev.push({ t: 0, k: 'heat' }); break;
    case 'stars': shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b)).slice(0, u ? 7 : 4).forEach((j, z) => { add(z * .8, 'hit', j, 1, 'blow', -1); add(z * .8 + .1, 'fire', j, 1); }); break;
    case 'omen': S.omen = u ? 9 : 5; w.ev.push({ t: 0, k: 'omen' }); break;
    case 'volcano': S.t[i].volc = u ? 6 : 4; S.t[i].h = 2; S.t[i].wet = S.t[i].ice = 0; if (covered(S, i)) add(0, 'hit', i, S.dome, 'blow', -1); add(.4, 'hit', i, 9, 'blow', -1); w.ev.push({ t: 0, k: 'volcano', i }); break;
    case 'flare': S.t.forEach((t, j) => t.b && B[t.b].m == 'steel' && add(rand(S) * 2, 'zap', j, u ? 2 : 1)); break;
    case 'bigice': S.t.forEach((t, j) => t.wet && add(0, 'freeze', j)); S.t.forEach((_, j) => add(1.5 + rand(S), 'crack', j, u ? 2 : 1)); break;
  }
  settle(w);
  if (S.beast && !free && S.score + w.gain < S.goal) { if (quiet) w.chain = w.from = has('three') ? 2 : 0; w.t += .5; DO.prowl(w); settle(w); }                 // the beast answers every card
  return close(S, w, k, i);
}
function settle(w) { let n = 0; while (w.q.length && n++ < 4000) { let b = 0; for (let a = 1; a < w.q.length; a++) { const p = w.q[a], q = w.q[b]; if (p.t < q.t || p.t == q.t && p.s < q.s) b = a; } const e = w.q.splice(b, 1)[0]; w.t = e.t; DO[e.f](w, ...e.a); } }
function close(S, w, k, i) {
  let gain = w.gain; const kinds = Object.keys(w.kinds).length, mix = S.rel.includes('mix') && kinds >= 3; if (mix) gain *= 2; gain *= w.dbl || 1;
  S.score += gain; S.total += gain; S.best = Math.max(S.best, gain); S.bestChain = Math.max(S.bestChain, w.chain); if (w.fell) S.carry = w.chain;
  return { k: k && k.id, i, ev: w.ev, gain, fell: w.fell, chain: w.chain, from: w.from, mix, kinds, dbl: w.dbl == 2 && w.gain > 0 };
}
const later = (w, dt, f, ...a) => w.q.push({ t: w.t + dt, s: w.seq++, f, a });
const say = (w, k, i, o) => { w.ev.push({ t: w.t, k, i, ...o }); const m = w.S.mist; if (m && ['hit', 'zap', 'fire', 'fall', 'boom'].includes(k)) for (const j of [i, ...N8[i]]) m[j] = 0; };
// the glass takes the blow instead
const glass = (w, i, n) => { const S = w.S; if (!covered(S, i)) return false; if (n) { S.dome = Math.max(0, S.dome - n); say(w, 'glass', i, { left: S.dome }); if (!S.dome) say(w, 'domeBreak', i); } return true; };
const burns = (S, j) => { const t = S.t[j]; return !t.wet && !t.ice && safe(S, t) != 'pump' && (t.oil || t.tree || t.b && B[t.b].m == 'wood' || S.heat && t.b || S.rel.includes('ash') && t.rub); };
const safe = (S, t) => S.mute ? null : t.def;
const GUARD = { blow: 'brace', wind: 'brace', ice: 'brace', water: 'brace', beast: 'fence' }, SHUT = { song: 'muff', ghost: 'salt', bug: 'spray', pull: 'anchor' };
const DO = {
  hit(w, i, n, kind, dir, push) {            // damage to whatever stands here
    const S = w.S, t = S.t[i], ice = t.ice; if (glass(w, i, n)) return; say(w, 'hit', i, { kind, dir });
    if (kind == 'wind' && t.b && S.god == 'gale') return toss(w, i, dir < 0 ? S.wind : dir, n);
    if (ice && !['zap', 'fire', 'water', 'pull', 'ghost', 'bug'].includes(kind)) later(w, .1, 'crack', i, 1);
    if (t.tree && ['wind', 'blow', 'beast'].includes(kind)) { t.tree = 0; say(w, 'tree', i); }
    if (!t.b) return; const b = B[t.b]; let d = n; if (kind == 'zap' && b.m == 'steel') d++; if (kind == 'fire') d += (b.m == 'wood' ? 1 : 0) + (S.god == 'furnace' ? 1 : 0); if (ice) d *= 2; const df = safe(S, t); if (df && df == GUARD[kind]) d--; if (d <= 0 || df && df == SHUT[kind]) { say(w, 'block', i); return; }
    w.kinds[kind] = 1; if (dir >= 0) t.dir = dir;
    if ((kind == 'wind' || push) && b.tall) d = Math.max(d, t.hp);                                                    // wind knocks tall things straight over
    t.hp -= d; if (t.hp <= 0) fall(w, i, dir, kind); else say(w, 'crack', i, { hp: t.hp });
  },
  zap(w, i, n) {
    const S = w.S; if (w.zap.has(i)) return; w.zap.add(i); if (covered(S, i)) { say(w, 'zap', i); glass(w, i, n); return; } const t = S.t[i], pow = n + (S.rel.includes('double') ? 1 : 0); say(w, 'zap', i);
    if (w.zap.size == 1) S.t.forEach((q, j) => { if (q.chg) { q.chg = 0; if (j != i && q.b) { later(w, .5, 'zap', j, n); w.ev.push({ t: w.t + .5, k: 'arc', i: j, from: i }); } } });
    if (safe(S, t) == 'rod') { say(w, 'block', i); return; } const leads = j => S.t[j].wet || S.t[j].b && B[S.t[j].b].m == 'steel', go = leads(i);
    const dry = !t.wet && !t.ice; DO.hit(w, i, pow, 'zap', -1); if (dry && (t.oil || t.tree)) later(w, .3, 'fire', i, 1);
    if (go) for (const j of NB[i]) if (j >= 0 && !w.zap.has(j) && leads(j)) later(w, .5, 'zap', j, n);
  },
  hop(w, i, n, seen) { const S = w.S; let b = -1, bd = 99; for (let j = 0; j < NN; j++) if (S.t[j].b && !seen.includes(j)) { const d = Math.abs(X(j) - X(i)) + Math.abs(Y(j) - Y(i)); if (d < bd) { bd = d; b = j; } } if (b < 0) return; say(w, 'arc', b, { from: i }); w.zap.delete(b); DO.zap(w, b, 1); if (n > 1) later(w, 1, 'hop', b, n - 1, [...seen, b]); },
  fire(w, i, n, lava) {
    const S = w.S, t = S.t[i]; if (covered(S, i)) { if (!w.fire.has(i)) { w.fire.add(i); say(w, 'fire', i); glass(w, i, 1); } return; } if (safe(S, t) == 'pump' && t.b) { say(w, 'block', i); return; }
    if (t.ice && !lava) { if (t.ice < 2) { t.ice = 0; t.wet = 1; } say(w, 'melt', i); return; } if (t.wet && !lava) { if (t.wet < 2) t.wet = 0; say(w, 'steam', i); return; }
    if (w.fire.has(i)) return; w.fire.add(i); const fuel = burns(S, i) || lava; say(w, 'fire', i);
    if (t.oil) { t.oil = 0; boom(w, i, 1, .4); } if (t.tree) t.tree = 0; if (t.rub && S.rel.includes('ash')) t.rub = 0; DO.hit(w, i, 1, 'fire', -1);
    if (fuel) { const o = S.rel.includes('diag') ? N8[i] : NB[i].filter(j => j >= 0); for (const j of o) if (burns(S, j) && !w.fire.has(j)) later(w, .8, 'fire', j, 1); const [a, b] = D4[S.wind], f = at(X(i) + 2 * a, Y(i) + 2 * b); if (f >= 0 && burns(S, f) && !w.fire.has(f)) later(w, 1.2, 'fire', f, 1); }
  },
  flood(w, i) { const S = w.S, t = S.t[i]; if (t.volc || covered(S, i)) return; if (t.wet || t.ice) { if (!w.ran) w.ran = new Set(); if (w.ran.has(i)) return; } (w.ran = w.ran || new Set()).add(i); if (!t.ice && t.wet < 2) t.wet = 1; if (t.oil) t.oil = 0; say(w, 'flood', i); if (S.rel.includes('flow')) DO.hit(w, i, 1, 'water', -1); for (const j of NB[i]) if (j >= 0 && S.t[j].h < t.h && !w.ran.has(j)) later(w, .5, 'flood', j); },
  oil(w, i) { const t = w.S.t[i]; if (t.volc || covered(w.S, i)) return; t.oil = 1; if (t.wet < 2) t.wet = 0; say(w, 'oil', i); },
  freeze(w, i, hard) {                          // hard: straight from a card, so ice that was already there shatters
    const S = w.S, t = S.t[i]; if (t.volc || covered(S, i) || w.crack.has('f' + i)) return; w.crack.add('f' + i); if (safe(S, t) == 'heat' && t.b) { say(w, 'block', i); return; }
    if (hard && t.ice && !w.iced.has(i)) { DO.crack(w, i, 1); return; } const was = t.wet; w.iced.add(i); t.ice = Math.max(t.ice, was == 2 ? 2 : 1); t.wet = 0; t.oil = 0; say(w, 'freeze', i); if (was) for (const j of NB[i]) if (j >= 0 && S.t[j].wet) later(w, .3, 'freeze', j); },
  crack(w, i, n) {                            // broken ice passes the crack on to all ice touching it
    const S = w.S, t = S.t[i]; if (!t.ice || w.crack.has(i) || w.iced.has(i)) return; w.crack.add(i); say(w, 'shatter', i); const nb = NB[i].filter(j => j >= 0 && S.t[j].ice); if (t.b) { const b = t.hp; DO.hitIce(w, i, n + (S.rel.includes('shatter') ? 1 : 0)); } if (t.ice < 2) t.ice = 0; for (const j of nb) later(w, .4, 'crack', j, 1);
  },
  hitIce(w, i, n) { const t = w.S.t[i]; if (!t.b) return; w.kinds.ice = 1; t.hp -= n * 2; if (t.hp <= 0) fall(w, i, -1, 'ice'); else say(w, 'crack', i, { hp: t.hp }); },
  spike(w, i, n) { const t = w.S.t[i]; if (!t.b || !t.ice || covered(w.S, i)) return; say(w, 'spike', i); w.kinds.ice = 1; t.hp -= n; if (t.hp <= 0) fall(w, i, -1, 'ice'); else say(w, 'crack', i, { hp: t.hp }); },
  bite(w, i) { const t = w.S.t[i]; if (!t.b || !t.ice || safe(w.S, t) == 'heat') return; say(w, 'bite', i); w.kinds.ice = 1; if (--t.hp <= 0) fall(w, i, -1, 'ice'); else say(w, 'crack', i, { hp: t.hp }); },
  soak(w, i) { const t = w.S.t[i]; if (!t.b || !t.wet) return; say(w, 'soak', i); w.kinds.water = 1; if (--t.hp <= 0) fall(w, i, -1, 'water'); else say(w, 'crack', i, { hp: t.hp }); },
  die(w, i) { const t = w.S.t[i]; if (t.b) { t.hp = 0; fall(w, i, -1, 'ghost'); } },
  // wind that throws: the building flies, and lands on whatever is there
  throwAt(w, i, j, more) { const S = w.S, t = S.t[i]; if (!t.b) return; if (safe(S, t) == 'brace') { say(w, 'block', i); return; } const o = lift(S, i); say(w, 'toss', i, { to: j, b: o.b, far: 1, dt: 1.8 }); later(w, 1.8, 'land', j, { ...o, hp: o.hp + more }, -1, i); },
  land(w, j, o, dir, from) {
    const S = w.S, t = S.t[j]; if (covered(S, j)) { glass(w, j, Math.max(1, o.hp)); put(S, from, o); fall(w, from, -1, 'wind'); return; } w.kinds.wind = 1;
    if (t.b || solid(S, j)) { const old = t.b ? { b: t.b, hp: t.hp, def: t.def, gold: t.gold, rot: t.rot, nest: t.nest } : null; Object.assign(t, { b: o.b, hp: 0, gold: o.gold, def: null }); fall(w, j, -1, 'wind', 1); if (old) { Object.assign(t, old, { rub: 0 }); DO.hit(w, j, Math.max(1, o.hp + (o.more || 0)), 'blow', dir); } }
    else { put(S, j, o); t.hp = o.hp - 1; t.tree = 0; if (t.hp <= 0) fall(w, j, -1, 'wind'); else say(w, 'landed', j, { b: o.b }); }
  },
  // the beast
  stomp(w, i) { const S = w.S, q = S.beast; if (!q) return; if (q.i != i) q.dir = towards(q.i, i); const from = q.i; q.i = i; say(w, 'stomp', i, { from, dir: q.dir }); const had = S.t[i].b; DO.hit(w, i, power(S), 'beast', q.dir); if (had && !S.t[i].b) S.eat = (S.eat || 0) + 1; },
  prowl(w) { const S = w.S, q = S.beast; if (!q) return; const j = nearest(S, q.i); if (j < 0) return; const p = j == q.i ? [j] : path(q.i, j); w.q.push({ t: w.t, s: w.seq++, f: 'stomp', a: [p[0]] }); if (!S.t[p[0]].b && p[1] != null && S.t[p[1]].b) w.q.push({ t: w.t + .8, s: w.seq++, f: 'stomp', a: [p[1]] }); },
  // gravity: everything near moves one tile towards c
  suck(w, c, n, card) {
    const S = w.S; say(w, 'suck', c, { n }); if (card && S.t[c].b) later(w, .1, 'hit', c, 2, 'pull', -1);
    for (const j of around(c, n)) later(w, .15 + square(c, j) * .3, 'drag', j, c);
  },
  drag(w, j, c) {
    const S = w.S, t = S.t[j]; if (!t.b || covered(S, j)) return; if (safe(S, t) == 'anchor') { say(w, 'block', j); return; } const d = towards(j, c), k = at(X(j) + D4[d][0], Y(j) + D4[d][1]);
    if (k == c) { const o = lift(S, j); say(w, 'drag', j, { to: k, b: o.b, gone: 1 }); w.kinds.pull = 1; const old = { ...S.t[k] }; put(S, k, o); S.t[k].hp = 0; fall(w, k, -1, 'pull', 1); if (old.b) Object.assign(S.t[k], { b: old.b, hp: old.hp, def: old.def, gold: old.gold, rub: 0 }); else S.t[k].rub = solid(S, k) ? 0 : S.t[k].rub; }
    else if (S.t[k].b || solid(S, k)) { say(w, 'bump', j, { to: k }); DO.hit(w, j, 1, 'pull', -1); if (S.t[k].b) DO.hit(w, k, 1, 'pull', -1); }
    else { const o = lift(S, j); put(S, k, o); S.t[k].tree = 0; say(w, 'drag', j, { to: k, b: o.b }); }
  },
  haunt(w, i, stay) { const S = w.S, t = S.t[i]; if (!t.gho) return; const j = nearest(S, i, j => safe(S, S.t[j]) != 'salt'); if (j < 0) return; if (!stay) t.gho = 0; say(w, 'ghost', i, { to: j, stay }); later(w, .7, 'hit', j, 1, 'ghost', -1); },
  eat(w, i, n, move) { const S = w.S, o = S.t[i].b ? [i] : N8[i].filter(j => S.t[j].b && !covered(S, j) && safe(S, S.t[j]) != 'spray'); if (!o.length) { if (move) DO.spreadNest(w, i, 1); return; } const j = o.length > 1 ? pick(S, o) : o[0]; say(w, 'bugs', j, { from: i }); DO.hit(w, j, n, 'bug', -1); if (move) { if (j != i && !S.t[j].nest) { S.t[j].nest = 1; say(w, 'nest', j); } else if (j == i) DO.spreadNest(w, i, 1); } },
  spreadNest(w, i, n) { const S = w.S, o = shuffle(S, N8[i].filter(j => !S.t[j].nest && !solid(S, j) && !covered(S, j))).sort((a, b) => (S.t[b].b ? 1 : 0) - (S.t[a].b ? 1 : 0)).slice(0, n); for (const j of o) { S.t[j].nest = 1; say(w, 'nest', j); } },
  spout(w, i, n) { const t = w.S.t[i], was = t.wet; if (t.wet == 1) t.wet = 0; say(w, was ? 'spout' : 'steam', i); DO.hit(w, i, n, 'blow', -1); },
  sink(w, i, n) { const S = w.S, t = S.t[i]; if (glass(w, i, n)) return; t.h = 0; t.volc = 0; say(w, 'sink', i); DO.hit(w, i, n, 'blow', -1); NB[i].forEach((j, d) => { if (j < 0) return; if (S.t[j].wet) later(w, .4, 'flood', i); if (S.t[j].b && B[S.t[j].b].tall) later(w, .8, 'hit', j, 9, 'blow', (d + 2) % 4); }); },
  spin(w, i) { const S = w.S, t = S.t[i]; say(w, 'spin', i); if (!w.load) w.load = t.oil ? 'oil' : t.wet ? 'flood' : t.volc ? 'fire' : ''; DO.hit(w, i, 1, 'wind', S.wind); if (w.fire.size && !w.load) w.load = 'fire'; if (w.load == 'fire') later(w, .1, 'fire', i, 1); else if (w.load) later(w, .1, w.load, i); },
  bugs(w, i, n) { const S = w.S, t = S.t[i]; say(w, 'bugs', i); if (t.tree) { t.tree = 0; say(w, 'tree', i); } if (t.b && B[t.b].m == 'wood') DO.hit(w, i, 2, 'bug', -1); else if (t.b) DO.hit(w, i, 1, 'bug', -1); if (n > 0) { const o = S.t.map((_, j) => j).filter(j => S.t[j].b && B[S.t[j].b].m == 'wood'); if (o.length) { o.sort((a, b) => Math.hypot(X(a) - X(i), Y(a) - Y(i)) - Math.hypot(X(b) - X(i), Y(b) - Y(i))); later(w, .7, 'bugs', o[0], n - 1); } } }
};
const KEEP = ['b', 'hp', 'def', 'gold', 'rot'];
const lift = (S, i) => { const t = S.t[i], o = {}; for (const k of KEEP) o[k] = t[k]; t.b = null; t.hp = 0; t.def = null; t.gold = 0; t.rot = 0; t.flo = 0; return o; }, put = (S, i, o) => { for (const k of KEEP) S.t[i][k] = o[k]; S.t[i].rub = 0; };
function toss(w, i, dir, n) {                    // the Gale: hit by wind, thrown to the next tile
  const S = w.S, t = S.t[i]; if (safe(S, t) == 'brace') { say(w, 'block', i); w.kinds.wind = 1; t.hp -= n; if (t.hp <= 0) fall(w, i, dir, 'wind'); return; } let j = i; do j = at(X(j) + D4[dir][0], Y(j) + D4[dir][1]); while (j >= 0 && !S.t[j].b && !solid(S, j)); const far = j < 0 ? 0 : gap(i, j); w.kinds.wind = 1; if (t.tree) t.tree = 0;
  if (j < 0) { say(w, 'toss', i, { to: -1, dir, b: t.b, dt: 1.3 }); fall(w, i, -1, 'wind', 1); t.rub = 0; return; }
  const o = lift(S, i); const dt = .8 + far * .2; say(w, 'toss', i, { to: j, dir, b: o.b, dt }); later(w, dt, 'land', j, { ...o, more: n }, dir, i);
}
function boom(w, i, n, dt) { const S = w.S, big = S.rel.includes('boom'); later(w, dt, 'boomNow', i, n + (big ? 1 : 0), big); }
DO.boomNow = (w, i, n, big) => { const S = w.S; say(w, 'boom', i); if (big) for (const j of NB[i]) if (j >= 0 && !S.t[j].wet && !S.t[j].volc) S.t[j].oil = 1; NB[i].forEach((j, d) => { if (j < 0) return; DO.hit(w, j, n, 'blow', d); later(w, .3, 'fire', j, 1); }); };
function fall(w, i, dir, kind, fly) {          // a building comes down
  const S = w.S, t = S.t[i], k = t.b, b = B[k]; if (!k) return; const had = t.def; t.b = null; t.hp = 0; t.rub = 1; t.def = null; t.flo = 0; w.fell++; S.lastKind = k; if (S.god == 'grave') t.gho = 1;
  const ice = t.ice, gold = t.gold; t.gold = 0; t.rot = 0; w.chain += Math.max(1, t.frog); if (b.tall && S.rel.includes('sky')) w.chain++; if (w.chain >= 15 && S.rel.includes('snow')) w.chain++; if (had && S.rel.includes('grudge')) w.chain += 4; let v = b.v; if (S.rel.includes('homes') && ['hut', 'barn', 'house'].includes(k)) v *= 3; if (S.rel.includes('steel') && b.m == 'steel') v *= 2; if (gold) v *= gold; const got = v * w.chain; w.gain += got; say(w, 'fall', i, { b: k, dir, x: w.chain, got, sum: w.gain, fly, kind });
  if (S.god == 'choir' && !w.sung) { w.sung = 1; const o = S.t.map((_, j) => j).filter(j => j != i && S.t[j].b == k); if (o.length) say(w, 'sing', i, { all: 1 }); for (const j of o) { w.ev.push({ t: w.t + .5, k: 'sing', i: j }); later(w, .6, 'hit', j, 1, 'song', -1); } }
  if (S.rel.includes('ten') && Math.floor(w.chain / 8) > Math.floor((w.chain - 1) / 8)) { S.wrath++; say(w, 'wrath', i); }
  if (S.rel.includes('spark') && w.fell % 5 == 0) { const o = S.t.map((_, j) => j).filter(j => S.t[j].b && !w.fire.has(j)).sort((a, c) => Math.hypot(X(a) - X(i), Y(a) - Y(i)) - Math.hypot(X(c) - X(i), Y(c) - Y(i))); if (o.length) { say(w, 'rocket', o[0], { from: i }); later(w, 1, 'fire', o[0], 1); } }
  if (b.tall && dir >= 0) { const n = b.tall + (S.rel.includes('heavy') ? 1 : 0); let x = X(i), y = Y(i); say(w, 'topple', i, { dir, n }); for (let z = 1; z <= n; z++) { const j = at(x += D4[dir][0], y += D4[dir][1]); if (j < 0) break; later(w, .5 + z * .25, 'hit', j, 2 + (S.rel.includes('heavy') ? 1 : 0), 'blow', dir, 1); } }
  switch (k) {
    case 'petrol': boom(w, i, 2, .3); break;
    case 'depot': for (const j of N8[i]) later(w, .3, 'oil', j); later(w, .3, 'oil', i); if (kind == 'fire' || kind == 'zap') later(w, .7, 'fire', i, 1); break;
    case 'power': for (const j of [i, ...NB[i]]) if (j >= 0) { w.zap.delete(j); later(w, .4, 'zap', j, 1); } break;
    case 'tower': for (const j of plus(i)) later(w, .3, 'flood', j); break;
    case 'freezer': for (const j of [i, ...N8[i]]) later(w, .4, 'freeze', j); break;
    case 'works': { const o = S.t.map((_, j) => j).filter(j => S.t[j].b && j != i).sort((a, c) => Math.hypot(X(a) - X(i), Y(a) - Y(i)) - Math.hypot(X(c) - X(i), Y(c) - Y(i))).slice(0, 3); o.forEach((j, z) => { w.ev.push({ t: w.t + .3 + z * .3, k: 'rocket', i: j, from: i }); later(w, 1.2 + z * .3, 'hit', j, 1, 'blow', -1); later(w, 1.3 + z * .3, 'fire', j, 1); }); break; }
    case 'mill': { const o = down(S, i, 5).slice(1); o.forEach((j, z) => later(w, .8 + z * .4, 'hit', j, 1, 'wind', S.wind)); break; }
    case 'dam': { const o = down(S, i, 5).slice(1); say(w, 'burst', i, { to: o }); later(w, .2, 'flood', i); o.forEach((j, z) => { later(w, .5 + z * .5, 'hit', j, 1, 'water', S.wind); later(w, .6 + z * .5, 'flood', j); }); break; }
    case 'airport': { const o = S.t.map((_, j) => j).filter(j => S.t[j].b).sort((a, c) => B[S.t[c].b].v - B[S.t[a].b].v || a - c)[0]; if (o != null) { w.ev.push({ t: w.t + .2, k: 'plane', i: o, from: i }); later(w, 2.4, 'hit', o, 3, 'blow', -1); later(w, 2.5, 'fire', o, 1); } break; }
    case 'lab': { const f = pick(S, ['boom', 'ice', 'oil', 'zap', 'wet']); say(w, 'lab', i, { f }); if (f == 'boom') boom(w, i, 2, .5); else if (f == 'zap') for (const j of [i, ...NB[i]]) { if (j >= 0) { w.zap.delete(j); later(w, .5, 'zap', j, 1); } } else for (const j of [i, ...N8[i]]) later(w, .5, { ice: 'freeze', oil: 'oil', wet: 'flood' }[f], j); break; }
    case 'zoo': { let x = X(i), y = Y(i); for (let z = 1; z < 5; z++) { const j = at(x += D4[S.wind][0], y += D4[S.wind][1]); if (j < 0) break; w.ev.push({ t: w.t + z * .7, k: 'eleph', i: j, from: i }); later(w, z * .7, 'hit', j, 2, 'blow', S.wind); } break; }
  }
}
function lava(w, i, more) {                      // lava never runs uphill, and goes for buildings first
  const S = w.S, hot = S.god == 'mount' ? 2 : 1, seen = [i]; let c = i; w.ev.push({ t: 0, k: 'erupt', i });
  for (let z = 0; z < S.t[i].volc + more; z++) { const o = NB[c].filter(j => j >= 0 && !seen.includes(j) && S.t[j].h <= S.t[c].h && !solid(S, j)).sort((a, b) => (S.t[b].b ? 1 : 0) - (S.t[a].b ? 1 : 0) || S.t[a].h - S.t[b].h || a - b); if (!o.length) break; const from = c; c = o[0]; seen.push(c); w.q.push({ t: z * .8, s: w.seq++, f: 'fire', a: [c, 1, 1] }); w.q.push({ t: z * .8 + .05, s: w.seq++, f: 'hit', a: [c, hot, 'lava', -1] }); w.ev.push({ t: z * .8, k: 'lava', i: c, from }); }
}
const CREEP = 7;
/* ---- the city's turn ---- */
function endTurn(S) {
  const log = { chains: [], built: [], def: [], wind: 0, walk: null }; const keep = S.ecl || S.rel.includes('pat'); S.hand = S.hand.filter(k => !k.free); if (!keep) { S.disc.push(...S.hand); S.hand = []; }
  for (let i = 0; i < NN; i++) if (S.t[i].volc) { const w = mk(S); w.chain = w.from = chainStart(S); lava(w, i, 0); settle(w); log.chains.push(close(S, w, { id: 'volcano' }, i)); }
  for (const q of S.clouds || []) { const o = shuffle(S, [q.i, ...N8[q.i]].filter(j => S.t[j].b)).slice(0, q.n), w = mk(S); if (!o.length) continue; w.chain = w.from = chainStart(S); o.forEach((j, z) => w.q.push({ t: z * 1.2, s: w.seq++, f: 'zap', a: [j, 1] })); settle(w); log.chains.push(close(S, w, { id: 'cloud' }, q.i)); }
  // what the gods leave behind keeps working: frost bites, floating things drop, ghosts, nests, the black hole
  const after = (id, i, set) => { if (S.score >= S.goal) return; const w = mk(S); w.chain = w.from = chainStart(S); if (set(w, (t, f, ...a) => w.q.push({ t, s: w.seq++, f, a })) === false) return; settle(w); if (w.ev.length) log.chains.push(close(S, w, { id }, i)); }, all = f => S.t.map((_, i) => i).filter(i => f(S.t[i], i));
  { const o = all(t => t.flo); if (o.length) after('float', o[0], (w, add) => o.forEach((i, z) => { const n = S.t[i].flo; w.ev.push({ t: z * .1, k: 'drop', i }); S.t[i].flo = 0; add(.35 + z * .1, 'hit', i, n, 'pull', -1); })); }
  { const o = all(t => t.ice && t.b); if (o.length) after('frost', o[0], (w, add) => o.forEach((i, z) => add(z * .12, 'bite', i))); }
  { const o = all(t => t.wet && t.b); if (o.length && S.god == 'tide') after('tide', o[0], (w, add) => o.forEach((i, z) => add(z * .12, 'soak', i))); }
  if (S.hole != null) after('hole', S.hole, (w, add) => add(0, 'suck', S.hole, 2, 0));
  { const o = all(t => t.gho); if (o.length && S.god == 'grave') after('ghosts', o[0], (w, add) => o.forEach((i, z) => add(z * .22, 'haunt', i, 0))); }
  { const o = all(t => t.nest); if (o.length) after('nests', o[0], (w, add) => o.forEach((i, z) => add(z * .2, 'eat', i, 2, 1))); }
  if (S.score >= S.goal) { win(S); return log; }
  S.turn++; if (S.turn > S.turns) { S.over = -1; S.phase = 'over'; return log; }
  // water dries, ice thaws, rubble is rebuilt
  if (S.god == 'winter') { const e = shuffle(S, all((t, i) => !t.ice && !t.volc && !covered(S, i) && t.def != 'heat' && NB[i].some(j => j >= 0 && S.t[j].ice))).slice(0, CREEP); for (const i of e) { S.t[i].ice = S.t[i].wet == 2 ? 2 : 1; S.t[i].wet = 0; S.t[i].oil = 0; } log.creep = e; }
  for (const t of S.t) { if (t.ice == 1 && S.god != 'winter') { t.ice = 0; t.wet = 1; t.age = 0; } else if (t.wet == 1 && S.god != 'tide' && (t.age = (t.age || 0) + 1) > 1) { t.wet = 0; t.age = 0; } t.frog = 0; t.flo = 0; if (t.b && !t.rot && !t.ice && !(t.wet && S.god == 'tide')) t.hp = Math.min(B[t.b].hp, t.hp + 1); }
  const rub = shuffle(S, S.t.map((_, i) => i).filter(i => !S.t[i].b && !solid(S, i) && !S.t[i].tree && !(S.beast && S.beast.i == i))), full = S.t.filter(t => t.b).length, n = Math.min(rub.length, Math.max(3, Math.round((22 + S.stage - full) * .55))); for (const i of rub.slice(0, n)) { raise(S, i, weigh(S, CITY[S.city].pool)); log.built.push(i); }
  if (!(S.rel.includes('slow') && S.turn <= 3)) { const f = Object.entries(S.fear).filter(([e]) => Object.values(DEF).some(d => d.el == e)).sort((a, b) => b[1] - a[1])[0]; if (f) { const d = Object.keys(DEF).find(k => DEF[k].el == f[0]); for (let z = 0; z < 1 + Math.floor((S.stage + 1) / 3); z++) { const i = protect(S, d); if (i >= 0) log.def.push([i, d]); } } } S.fear = {};
  if (S.rel.includes('tide')) S.t.map((_, i) => i).filter(i => !S.t[i].wet && !S.t[i].ice && !S.t[i].volc).sort((a, b) => S.t[a].h - S.t[b].h).slice(0, 4).forEach(i => { S.t[i].wet = 1; S.t[i].age = 0; });
  if (S.city == 'walk') { log.walk = S.wind; const [a, b] = D4[S.wind], K = ['b', 'hp', 'def', 'tree', 'rub', 'gold', 'rot'], old = S.t.map(t => K.map(k => t[k])); for (let i = 0; i < NN; i++) { if (solid(S, i)) continue; let x = X(i), y = Y(i), g = 0, j; do { x = (x - a + N) % N; y = (y - b + N) % N; j = at(x, y); } while (solid(S, j) && g++ < 8); K.forEach((k, z) => { S.t[i][k] = old[j][z]; }); } }
  const nw = Math.floor(rand(S) * 4); if (nw != S.wind) { S.wind = nw; log.wind = 1; }
  deal(S); return log;
}
const won = S => S.score >= S.goal;
function win(S) { S.phase = 'won'; const left = S.turns - S.turn, over = S.score / S.goal; S.pay = { base: 4 + Math.floor(S.stage / 2), left: left * 3, over: Math.min(5, Math.floor(Math.log2(over) * 2)), saved: Math.min(5, Math.floor(S.faith / 5)), plate: S.rel.includes('plate') ? 5 : 0 }; S.faith += S.pay.base + S.pay.left + S.pay.over + S.pay.saved + S.pay.plate; const bossy = CITY[S.city].boss; S.stage++; if (S.stage >= GOAL.length) { S.over = 1; S.phase = 'over'; return; } S.offer = cards(S, 3, S.stage); S.gift = bossy ? rels(S, 3) : null; }
/* ---- rewards and the temple ---- */
const SIG = { beast: 1, void: 1, choir: 1, grave: 1, hive: 1, gale: 1, winter: 1 };      // gods whose own disasters fill two of the three offers
function mine(S) { const g = GOD[S.god]; return Object.keys(C).filter(k => C[k].own == S.god || g && g.own.split(' ').includes(k) && isOpen(S, k)); }
function cards(S, n, st) { const o = [], up = () => rand(S) < .06 + st * .03 ? 1 : 0, m = shuffle(S, mine(S)); if (m.length) o.push({ id: m[0], u: up() }); if (m.length > 1 && (S.god in SIG)) o.push({ id: m[1], u: up() }); while (o.length < n) { const x = rand(S) + st * .02, t = x > .93 ? 3 : x > .58 ? 2 : x > .12 ? 1 : 0, k = pick(S, Object.keys(C).filter(k => C[k].tier == t && !C[k].own && isOpen(S, k))); if (!o.some(c => c.id == k)) o.push({ id: k, u: up() }); } return n == 3 ? shuffle(S, o) : o; }
function rels(S, n) { const o = [], e = els(S); let g = 0; while (o.length < n && g++ < 200) { const x = rand(S) + S.stage * .02, t = x > .88 ? 3 : x > .5 ? 2 : 1, k = pick(S, Object.keys(Q).filter(k => Q[k].tier == t && isOpen(S, k) && (!Q[k].el || e.has(Q[k].el)))); if (k && !o.includes(k) && !S.rel.includes(k)) o.push(k); } return o; }
const RCOST = { 1: 7, 2: 10, 3: 14 }, CCOST = { 0: 3, 1: 4, 2: 6, 3: 9 };
function take(S, c) { if (c) S.deck.push({ id: c.id, u: c.u, n: S.id++ }); S.offer = null; stock(S); S.phase = 'shop'; }
function stock(S) { S.shop = { rel: rels(S, 3).map(k => ({ k, c: RCOST[Q[k].tier] })), cards: cards(S, 2, S.stage + 1).map(x => ({ ...x, c: CCOST[C[x.id].tier] + x.u * 2 })), burn: 3, up: 4, roll: 2 }; }
function next(S) { S.phase = 'map'; const o = shuffle(S, Object.keys(CITY).filter(k => !['hamlet', 'capital', S.city].includes(k) && !CITY[k].boss && isOpen(S, k))), bs = shuffle(S, Object.keys(CITY).filter(k => CITY[k].boss && !(S.boss || []).includes(k))); S.map = S.stage == GOAL.length - 1 ? ['capital'] : (BOSS_AT.includes(S.stage) ? bs : o).slice(0, 2); }

const leads = (S, j) => S.t[j].wet || S.t[j].b && B[S.t[j].b].m == 'steel';
const API = { BASIC, QUEST, FREEUP, power, solid, nearest, towards, gap, square, around, path, safe, mine, GOD, TRACK, need, NEW, opened, isOpen, covered, BOSS_AT, burns, leads, N, NN, NB, N8, D4, X, Y, B, C, Q, DEF, CITY, GOAL, rand, newRun, startCity, play, run, aim, needsTile, canPlay, costOf, endTurn, win, won, take, stock, next, rels, cards, RCOST, CCOST };
if (typeof module != 'undefined') module.exports = API;
