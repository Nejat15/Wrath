// Wrath: the rules. Nothing here draws, so a test script can play it.
// One card sets off one chain. The first building to fall counts x1, the second x2, the third x3, and so on.
// islands are 7 by 7 tiles, some are bigger. Everything that depends on it is worked out again when the size changes
const PAN = require('./pantheon.js'), NEWG = Object.keys(PAN.G), panEach = f => NEWG.forEach(g => f(g, PAN.G[g]));          // the gods that live in a file of their own
let N, NN, MID, NB, N8, LINES, RING; const D4 = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const X = i => i % N, Y = i => (i / N) | 0, at = (x, y) => x >= 0 && y >= 0 && x < N && y < N ? y * N + x : -1;
function size(n) {
  if (n == N) return; N = n; NN = n * n; MID = NN >> 1; NB = Array.from({ length: NN }, (_, i) => D4.map(d => at(X(i) + d[0], Y(i) + d[1])));
  N8 = Array.from({ length: NN }, (_, i) => { const o = []; for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) if (x || y) { const j = at(X(i) + x, Y(i) + y); if (j >= 0) o.push(j); } return o; });
  LINES = [...Array(N).keys()].flatMap(a => [[...Array(N).keys()].map(b => a * N + b), [...Array(N).keys()].map(b => b * N + a)]);
  RING = []; for (let q = 0; q < N; q++) RING.push(q); for (let q = 1; q < N; q++) RING.push(q * N + N - 1); for (let q = N - 2; q >= 0; q--) RING.push((N - 1) * N + q); for (let q = N - 2; q > 0; q--) RING.push(q * N);          // once round the edge
}
const sizeUp = S => { if (S && S.t && S.t.length != NN) size(Math.sqrt(S.t.length)); };
const plus = i => [i, ...NB[i].filter(j => j >= 0)];
size(7);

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
  spire:   { n: 'Tower', v: 10, hp: 1, m: 'brick', tall: 3, d: 'One of yours. Falls over three tiles.' },
  zoo:     { n: 'Zoo', v: 40, hp: 1, m: 'wood', d: 'Elephants charge the way the wind blows.' },
  ruin:    { n: 'Empty house', v: 0, hp: 1, m: 'wood', d: 'Worth nothing, but it counts in the chain.' },
  palace:  { n: 'Golden palace', v: 100, hp: 8, m: 'brick', d: 'Never mends. Worth more the longer the chain is when it falls.' },
  cannon:  { n: 'Cannon', v: 400, hp: 7, m: 'steel', d: 'Shoots a card out of your hand after your 2nd card, and again after your 4th. Destroy it and it stops.' },
  wtower:  { n: 'Wizard’s tower', v: 400, hp: 7, m: 'brick', d: 'Locks two of your cards every turn. Destroy it and nothing is locked.' },
  altar:   { n: 'Rival’s altar', v: 400, hp: 7, m: 'brick', d: 'Where the rival god gets its power. Destroy it and it can’t do anything.' },
  lamp:    { n: 'Lighthouse', v: 400, hp: 7, m: 'brick', d: 'Nothing in its light can be hurt, and the light moves on after every card. Destroy it and it goes dark.' },
  bell:    { n: 'Bell tower', v: 400, hp: 7, m: 'brick', d: 'Rings after your 4th card, and then your turn is over. Destroy it and you can play as many as you like.' },
  den:     { n: 'Thieves’ den', v: 400, hp: 8, m: 'brick', d: 'This is where your stolen cards are. Destroy it and you get them all back, and they’re free.' },
  robot:   { n: 'Guard robot', v: 400, hp: 5, m: 'steel', d: 'Nothing next to it can be hurt. After every card it runs to where you struck.' },
  rocketb: { n: 'The last rocket', v: 100, hp: 10, m: 'steel', d: 'Never mends. Worth more the longer the chain is when it falls.' }
}, UNIQ = new Set(['palace', 'cannon', 'wtower', 'altar', 'lamp', 'bell', 'den', 'robot', 'rocketb']);
const SPACE = require('./space.js'); Object.assign(B, SPACE.B); for (const k of SPACE.UNIQ) UNIQ.add(k);          // what stands on the islands in space
/* ---- what the city builds against you ---- */
const DEF = {
  rod:   { n: 'Lightning rod', el: 'zap', d: 'Lightning stops here.' },
  pump:  { n: 'Sprinklers', el: 'fire', d: 'Fire can’t burn here.' },
  heat:  { n: 'Heating', el: 'ice', d: 'Can’t be frozen.' },
  brace: { n: 'Braces', el: 'hit', d: 'Takes 1 less damage from blows, shots, cuts and wind.' },
  fence: { n: 'Electric fence', el: 'beast', d: 'Takes 1 less damage from the Beast and the Serpent.' },
  alarm: { n: 'Alarm clock', el: 'dream', d: 'Can’t fall asleep, and dreams don’t hurt it.' },
  anchor:{ n: 'Anchors', el: 'pull', d: 'Can’t be pulled or lifted.' },
  muff:  { n: 'Soundproofing', el: 'song', d: 'Sound can’t shake it.' },
  lawyer: { n: 'Lawyers', el: 'debt', d: 'Never pays what it owes.' },
  curtain: { n: 'Curtains', el: 'light', d: 'Light does nothing here.' },
  salt:  { n: 'Salt', el: 'ghost', d: 'Ghosts stay away.' },
  spray: { n: 'Bug spray', el: 'bug', d: 'Bugs can’t eat it.' },
  glue:  { n: 'Glue', el: 'kid', d: 'Can’t slide or be joined.' },
  weedk: { n: 'Weed killer', el: 'root', d: 'Roots don’t grow here.' }
};
/* ---- cards. t: how you aim. el: what the city learns to fear ---- */
const C = {
  bolt:    { n: 'Lightning', c: 1, t: 'tile', el: 'zap', tier: 0, d: u => `Strike a tile for ${u ? 2 : 1}. Runs through water and steel.` },
  rain:    { n: 'Downpour', c: 1, t: 'plus', el: 'wet', tier: 0, d: u => `Flood ${u ? '9' : '5'} tiles. Water runs downhill.` },
  ember:   { n: 'Ember', c: 1, t: 'tile', el: 'fire', tier: 0, d: u => `Set a tile on fire.${u ? ' Costs nothing.' : ' It spreads through wood, trees and oil.'}` },
  gust:    { n: 'Gust', c: 1, t: 'line', el: 'hit', tier: 0, d: (u, S) => `Hit ${u ? 5 : 3} tiles downwind for 1. ${S && S.god == 'gale' ? 'Whatever it hits is thrown.' : 'Tall buildings fall over.'}` },
  frost:   { n: 'Frost', c: 1, t: 'plus', el: 'ice', tier: 0, d: u => `Freeze ${u ? 9 : 5} tiles. Anything already frozen there shatters.` },
  hail:    { n: 'Hail', c: 1, t: 'nine', el: 'hit', tier: 1, d: u => `${u ? 8 : 5} blows of 1, spread over 9 tiles.` },
  oil:     { n: 'Black rain', c: 1, t: 'plus', el: 'oil', tier: 1, d: u => `Pour oil on ${u ? 9 : 5} tiles. It soaks away when your turn ends.` },
  flick:   { n: 'Flick', c: 0, t: 'tile', el: 'hit', tier: 1, d: u => `Hit a tile for ${u ? 3 : 1}. A tall building falls downwind.` },
  locust:  { n: 'Locusts', c: 1, t: 'tile', el: 'bug', tier: 1, d: u => `Eat a wooden building, then ${u ? 6 : 3} more nearby.` },
  turn:    { n: 'Change of wind', c: 0, t: 'none', el: '', tier: 1, d: u => `Turn the wind. Draw ${u ? 2 : 1}.` },
  prayer:  { n: 'Prayer', c: 0, t: 'none', el: '', tier: 1, d: u => `Draw ${u ? 3 : 2} cards.` },
  frogs:   { n: 'Frogs', c: 1, t: 'nine', el: '', tier: 1, d: u => `Frogs on 9 tiles. Buildings there count ${u ? 'three times' : 'twice'} in a chain.` },
  sink:    { n: 'Sinkhole', c: 1, t: 'tile', el: 'hit', tier: 1, d: u => `Hit a tile for ${u ? 4 : 2} and sink it. Tall neighbours fall in.` },
  meteor:  { n: 'Meteor', c: 2, t: 'plus', el: 'hit', tier: 2, d: u => `Hit a tile for ${u ? 5 : 3} and its neighbours for 1. Starts a fire.` },
  tornado: { n: 'Tornado', c: 2, t: 'line', el: 'hit', tier: 2, d: (u, S) => `Hit ${u ? 7 : 5} tiles downwind for 1, dragging fire, water or oil along.` },
  wave:    { n: 'Tidal wave', c: 2, t: 'wave', el: 'wet', tier: 2, d: u => `Rolls in with the wind, 3 rows wide, ${u ? 5 : 3} deep. Hits for 1 and floods.` },
  ball:    { own: 'storm', n: 'Ball lightning', c: 2, t: 'tile', el: 'zap', tier: 2, d: u => `Strike a tile, then hop to the ${u ? 7 : 4} nearest buildings.` },
  dry:     { own: 'furnace', n: 'Heatwave', c: 1, t: 'none', el: 'fire', tier: 2, d: (u, S) => S && S.god != 'furnace' ? `This turn, fire also burns through brick and steel, 1 building deep.${u ? ' Draw 1.' : ''}` : `This turn, your fire is one step hotter.${u ? ' Draw 1.' : ''}` },
  stoke:   { own: 'furnace', n: 'Stoke', c: 0, t: 'none', el: '', q: 1, tier: 0, d: u => `${u ? 5 : 3} more heat. Draw 1.` },
  bellw:   { own: 'furnace', n: 'Bellows', c: 1, t: 'none', el: 'fire', tier: 0, d: u => `Whatever burned this turn and still stands burns again.${u ? ' Costs nothing.' : ''}` },
  stars:   { own: 'furnace', n: 'Shooting stars', c: 2, t: 'none', el: 'fire', tier: 2, d: u => `${u ? 6 : 4} random buildings are hit for 1 and set on fire.` },
  omen:    { n: 'Bad omen', c: 1, t: 'none', el: '', tier: 2, d: u => `Your next chain starts at ×${u ? 9 : 5}.` },
  volcano: { n: 'Volcano', c: 3, t: 'tile', el: 'fire', tier: 3, d: u => `Raise a volcano. Every turn lava runs down ${u ? 6 : 4} tiles.` },
  volta:   { own: 'storm', n: 'High voltage', c: 0, t: 'none', el: 'zap', q: 1, tier: 0, d: u => `Your next lightning hits ${u ? 2 : 1} harder, wherever it goes. Draw 1.` },
  induc:   { own: 'storm', n: 'Induction', c: 1, t: 'none', el: 'zap', q: 1, tier: 0, d: u => `Every charged building charges the ${u ? '2 closest ones that aren’t' : 'closest one that isn’t'}.` },
  shortc:  { own: 'storm', n: 'Short circuit', c: 2, t: 'none', el: 'zap', tier: 3, d: u => `Strikes all that’s charged, 2 harder. It stays charged.${u ? ' Costs 1.' : ''}` },
  flare:   { own: 'storm', n: 'Power surge', c: 2, t: 'none', el: 'zap', tier: 3, d: u => `Strike every steel building${u ? ' for 2' : ''}.` },
  bigice:  { own: 'winter', n: 'Ice age', c: 2, t: 'none', el: 'ice', tier: 3, d: u => `Freeze all water and hit everything frozen for ${u ? 2 : 1}.` },
  again:   { own: 'trick', n: 'Encore', c: 1, t: 'copy', el: '', tier: 3, d: u => `Play your last disaster again somewhere else.${u ? ' Costs nothing.' : ''}` }
};
// new ones, opened up as you play
Object.assign(C, {
  geyser:  { own: 'tide', n: 'Geyser', c: 1, t: 'tile', el: 'wet', tier: 1, d: u => `Water touching this tile bursts up: hits each tile for ${u ? 2 : 1}, then it’s dry.` },
  slide:   { own: 'mount', n: 'Landslide', c: 2, t: 'path', el: 'hit', tier: 1, d: u => `Boulders roll downhill over ${u ? 6 : 4} tiles, hitting each for 2.` },
  whale:   { own: 'tide', n: 'Whale', c: 2, t: 'nine', el: 'hit', tier: 2, d: u => `Hit a tile for ${u ? 5 : 3} and the 8 around it for 1, and flood them all.` },
  grem:    { own: 'trick', n: 'Gremlins', c: 2, t: 'none', el: '', tier: 2, d: u => `The rocket takes 1 turn longer. Works once per island.${u ? ' Costs 1.' : ''}` },
  rot:     { own: 'grave', n: 'Rot', c: 1, t: 'nine', el: '', tier: 1, d: u => `Buildings on 9 tiles will fall to any hit.${u ? ' Costs nothing.' : ''}` },
  vines:   { n: 'Vines', c: 1, t: 'plus', el: '', tier: 1, d: u => `Vines grow over ${u ? 9 : 5} tiles. Whatever is under them burns.` },
  ecl:     { n: 'Eclipse', c: 1, t: 'none', el: '', tier: 2, d: u => `Next turn: keep the rest of your hand and get ${u ? 3 : 2} more wrath.` },
  cloud:   { own: 'storm', n: 'Storm cloud', c: 2, t: 'nine', el: 'zap', tier: 2, d: u => `Stays over 9 tiles. After every turn it strikes ${u ? 4 : 2} of them.` },
  judge:   { n: 'Final verdict', c: 1, x: 1, t: 'nine', el: 'hit', tier: 3, d: u => `Costs all your wrath. Hit 9 tiles for ${u ? '1 more than that' : 'that much'}.` },
  midas:   { own: 'trick', n: 'Fool’s gold', c: 0, t: 'tile', el: '', tier: 2, d: u => `Turn a building to gold. It’s worth ${u ? 6 : 4} times as much.` }
});
// each god's own disasters: only that god is offered them
Object.assign(C, {
  statik:  { own: 'storm', n: 'Static', c: 1, t: 'nine', el: 'zap', q: 1, tier: 1, d: u => `Charges 9 tiles. Strike one of them, and lightning strikes them all.${u ? ' Free.' : ''}` },
  fork:    { own: 'storm', n: 'Forked lightning', c: 1, t: 'tile', el: 'zap', tier: 1, d: u => `Strike a tile and the next ${u ? '2' : 'building'} on each side.` },
  spike:   { own: 'winter', n: 'Icicles', c: 1, t: 'nine', el: 'ice', tier: 1, d: u => `Hit frozen buildings on 9 tiles for ${u ? 4 : 2}. The ice stays.` },
  bliz:    { own: 'winter', n: 'Blizzard', c: 2, t: 'band', el: 'ice', tier: 2, d: u => `Freeze ${u ? 5 : 3} whole rows. Ice already there shatters.` },
  glac:    { own: 'winter', n: 'Glacier', c: 2, t: 'line', el: 'ice', tier: 2, d: u => `A wall of ice slides downwind, hits for ${u ? 4 : 2} and freezes.` },
  squall:  { own: 'gale', n: 'Squall', c: 1, t: 'tile', el: 'hit', tier: 1, d: u => `Blow outward from a tile: hit ${u ? '2 tiles' : '1 tile'} on all 4 sides for 1.` },
  updraft: { own: 'gale', n: 'Updraft', c: 1, t: 'tile', el: 'hit', tier: 1, d: u => `Throw a building at the richest one. Hits for its health plus ${u ? 2 : 1}.` },
  hurr:    { own: 'gale', n: 'Hurricane', c: 3, t: 'tile', el: 'hit', tier: 3, d: u => `Hit everything within 2 tiles for ${u ? 2 : 1} and sweep it around.` },
  call:    { own: 'beast', n: 'Come here', c: 1, t: 'path', el: 'beast', tier: 0, d: u => `The beast charges to a tile, stomping all the way.${u ? ' Free.' : ''}` },
  feast:   { own: 'beast', n: 'Feeding time', c: 1, t: 'none', el: 'beast', tier: 1, d: u => `The beast takes ${u ? 5 : 3} steps, and what falls feeds it twice as much.` },
  tail:    { own: 'beast', n: 'Tail swipe', c: 1, t: 'none', el: 'beast', tier: 1, d: u => `The beast hits the 8 tiles around it for ${u ? 3 : 1}.` },
  breath:  { own: 'beast', n: 'Fire breath', c: 2, t: 'path', el: 'fire', tier: 2, d: u => `Set ${u ? 7 : 5} tiles in a line on fire and hit them for ${u ? 2 : 1}.` },
  tug:     { own: 'void', n: 'Pull', c: 1, t: 'tile', el: 'pull', tier: 0, d: u => `Drag everything within ${u ? 3 : 2} tiles closer. What bumps is hit for 1.` },
  dense:   { own: 'void', n: 'Dense star', c: 1, t: 'nine', el: 'pull', tier: 1, d: u => `Hit 9 tiles for 1 per ${u ? 3 : 4} buildings standing there.` },
  float:   { own: 'void', n: 'Weightless', c: 1, t: 'nine', el: 'pull', q: 1, tier: 1, d: u => `9 tiles float up. After this turn they crash down, hit for ${u ? 3 : 2}.` },
  // the Choir's singers. They stay where they are, and join in with every sound
  sopr:    { own: 'choir', voice: 1, n: 'Soprano', c: 1, t: 'tile', el: 'song', tier: 0, d: u => `Hits the 4 tiles next to her for 1, now and with every sound.${u ? ' Free.' : ''}` },
  alto:    { own: 'choir', voice: 2, n: 'Alto', c: 1, t: 'tile', el: 'song', tier: 0, d: u => `Hits the 8 tiles 2 steps away for 1, now and with every sound.${u ? ' Free.' : ''}` },
  bassv:   { own: 'choir', voice: 3, n: 'Bass', c: 1, t: 'tile', el: 'song', tier: 1, d: u => `Hits the 12 tiles 3 steps away for 1, now and with every sound.${u ? ' Free.' : ''}` },
  singc:   { own: 'choir', n: 'Sing', c: 1, t: 'none', el: 'song', tier: 0, d: u => `All your singers sing${u ? ', 1 harder than usual' : ''}.` },
  solo:    { own: 'choir', n: 'Solo', c: 1, t: 'tile', el: 'song', tier: 1, d: u => `The singer closest to this tile sings ${u ? 'three times' : 'twice'}. Then everyone joins in.` },
  tour:    { own: 'choir', n: 'On tour', c: 0, t: 'tile', el: '', tier: 1, d: u => `The singer who’s furthest away flies here.${u ? ' Draw 1.' : ''}` },
  duet:    { own: 'choir', n: 'Duet', c: 1, t: 'none', el: 'song', tier: 2, d: u => `Hits what’s between your 2 furthest singers for ${u ? 3 : 2}. All join in.` },
  toll:    { own: 'choir', n: 'Toll', c: 1, t: 'tile', el: 'song', tier: 0, d: u => `Hit a building and every other one of its kind for ${u ? 2 : 1}.` },
  refr:    { own: 'choir', n: 'Refrain', c: 1, t: 'none', el: 'song', tier: 1, d: (u, S) => S && S.lastKind ? `Hit every ${B[S.lastKind].n.toLowerCase()} for ${u ? 3 : 2}. That’s the last kind that fell.` : `Hit every building of the kind that fell last for ${u ? 3 : 2}.` },
  shock:   { own: 'choir', n: 'Shockwave', c: 2, t: 'tile', el: 'song', tier: 2, d: u => `A ring of sound hits everything within ${u ? 3 : 2} tiles for 1.` },
  hush:    { own: 'choir', n: 'Hush', c: 0, t: 'none', el: '', tier: 1, d: u => `The city’s protections do nothing this turn.${u ? ' Draw 1.' : ''}` },
  haunt:   { own: 'grave', n: 'Haunt', c: 2, t: 'none', el: 'ghost', tier: 1, d: u => `Every ghost attacks the nearest building now${u ? ', and stays' : ''}.` },
  wake:    { own: 'grave', n: 'Wake the dead', c: 1, t: 'nine', el: 'ghost', q: 1, tier: 1, d: u => u ? 'A ghost rises from all rubble on the island.' : 'A ghost rises from all rubble on 9 tiles.' },
  poss:    { own: 'grave', n: 'Possess', c: 1, t: 'tile', el: 'ghost', tier: 0, d: u => `A building hits the ${u ? 8 : 4} around it for its health, then falls.` },
  erupt:   { own: 'mount', n: 'Eruption', c: 1, t: 'none', el: 'fire', tier: 1, d: u => `Every volcano erupts now${u ? ', and lava runs 3 tiles further' : ''}.` },
  // the Collector: debts that grow until everyone pays at once
  bill:    { own: 'debt', n: 'Invoice', c: 1, t: 'nine', el: 'debt', q: 1, tier: 0, d: u => `9 tiles owe ${u ? 5 : 3} more. Debts grow by 1 after every turn.` },
  loan:    { own: 'debt', n: 'Loan', c: 0, t: 'tile', el: 'debt', q: 1, tier: 0, d: u => `A building owes ${u ? 6 : 3} more.` },
  dun:     { own: 'debt', n: 'Payday', c: 1, t: 'none', el: 'debt', tier: 0, d: u => `Every building is hit for what it owes.${u ? ' Half of the debt stays.' : ''}` },
  share:   { own: 'debt', n: 'Cosigners', c: 1, t: 'none', el: 'debt', q: 1, tier: 1, d: u => `Every building next to one in debt owes ${u ? 2 : 1} more.` },
  tax:     { own: 'debt', n: 'New tax', c: 2, t: 'none', el: 'debt', q: 1, tier: 1, d: u => `Every building on the island owes ${u ? 2 : 1} more.` },
  rate:    { own: 'debt', n: 'Bad rates', c: 1, t: 'none', el: 'debt', q: 1, tier: 2, d: u => `Every debt doubles.${u ? ' Free.' : ''}` },
  bailiff: { own: 'debt', n: 'Bailiffs', c: 1, t: 'nine', el: 'debt', tier: 2, d: u => `9 tiles pay right now, ${u ? 3 : 2} times what they owe.` },
  crash:   { own: 'debt', n: 'Market crash', c: 3, t: 'none', el: 'debt', tier: 3, d: u => `Everyone pays. What falls passes ${u ? 'more than ' : ''}half its debt on.` },
  // the Architect: puts up towers, and topples them like dominoes
  spire:   { own: 'arch', n: 'Tower', c: 0, t: 'line', el: 'domino', q: 1, tier: 0, d: u => `Put up a tower on ${u ? '3 free tiles' : 'a free tile'} downwind. It falls over 3 tiles.` },
  shove:   { own: 'arch', n: 'Shove', c: 1, t: 'tile', el: 'domino', tier: 0, d: u => `Topple a tall building the way it hits the most.${u ? ' Draw 1.' : ''}` },
  row:     { own: 'arch', n: 'Colonnade', c: 1, t: 'line', el: 'domino', q: 1, tier: 1, d: u => `Put up a tower on every free tile of ${u ? 7 : 4} downwind.` },
  floor:   { own: 'arch', n: 'One more floor', c: 1, t: 'nine', el: 'domino', q: 1, tier: 1, d: u => `Buildings on 9 tiles become tall, so they topple too.${u ? ' Free.' : ''}` },
  plan:    { own: 'arch', n: 'City plan', c: 1, t: 'none', el: 'domino', q: 1, tier: 1, d: u => `Put up ${u ? 9 : 5} towers next to your other towers and tall buildings.` },
  wreckb:  { own: 'arch', n: 'Knock-on effect', c: 2, t: 'nine', el: 'domino', tier: 2, d: u => `Hit a tile for ${u ? 5 : 3} and topple tall buildings around it.` },
  shaky:   { own: 'arch', n: 'Bad concrete', c: 1, t: 'none', el: 'domino', q: 1, tier: 2, d: u => `This turn, toppling buildings hit for ${u ? 3 : 2} more.` },
  domino:  { own: 'arch', n: 'Domino day', c: 3, t: 'none', el: 'domino', tier: 3, d: u => `Every tall building topples, the best way for each.${u ? ' Costs 2.' : ''}` },
  // the Mirror: everything also happens on the opposite side
  glint:   { own: 'mirr', n: 'Glint', c: 0, t: 'tile', el: 'light', tier: 0, d: u => `Hit a tile for ${u ? 2 : 1}. And its reflection.` },
  crackm:  { own: 'mirr', n: 'Cracked glass', c: 1, t: 'plus', el: 'light', tier: 0, d: u => `Hit ${u ? 9 : 5} tiles for 1. And their reflections.` },
  shard:   { own: 'mirr', n: 'Shards', c: 1, t: 'none', el: 'light', tier: 0, d: u => `Hit every building that has the same kind opposite it for ${u ? 3 : 2}.` },
  refl:    { own: 'mirr', n: 'Reflection', c: 0, t: 'tile', el: 'light', q: 1, tier: 1, d: u => `Copy a building ${u ? 'and its neighbours ' : ''}to the opposite side.` },
  ray:     { own: 'mirr', n: 'Light beam', c: 1, t: 'tile', el: 'light', tier: 1, d: u => `Light runs from a tile to its opposite: hit all in between for ${u ? 2 : 1}.` },
  kal:     { own: 'mirr', n: 'Hall of mirrors', c: 1, t: 'none', el: 'light', q: 1, tier: 2, d: u => `This turn, everything happens in 4 places${u ? '. Free.' : ', not 2.'}` },
  fold:    { own: 'mirr', n: 'Symmetry', c: 2, t: 'none', el: 'light', q: 1, tier: 2, d: u => `Copy the better half of the island onto the other half.${u ? ' Costs 1.' : ''}` },
  burnm:   { own: 'mirr', n: 'Magnifying glass', c: 2, t: 'nine', el: 'fire', tier: 2, d: u => `Hit a tile for ${u ? 4 : 2} and set 9 tiles on fire.` },
  seven:   { own: 'mirr', n: 'Seven years', c: 3, t: 'none', el: 'light', tier: 3, d: u => `Hit everything for ${u ? 2 : 1}, and matching pairs for 2 more.` },
  // cards the gods learn as they gain levels
  wire:    { own: 'storm', n: 'Live wires', c: 0, t: 'none', el: 'zap', q: 1, tier: 1, d: u => `Charges every steel building.${u ? ' Draw 1.' : ' Strike one, and you strike them all.'}` },
  thun:    { own: 'storm', n: 'Thunder', c: 2, t: 'none', el: 'zap', tier: 3, d: u => `Strike the ${u ? 9 : 6} most valuable buildings.` },
  spring:  { own: 'tide', n: 'Undertow', c: 1, t: 'none', el: 'wet', tier: 0, d: u => `The current runs right now, just like after a turn${u ? ', and 1 tile further' : ''}.` },
  river:   { own: 'tide', n: 'River', c: 1, t: 'tile', el: 'wet', q: 1, tier: 0, d: u => `Water runs from here the shortest way to the sea${u ? ', and hits all on it for 1' : ''}.` },
  flots:   { own: 'tide', n: 'Flotsam', c: 1, t: 'none', el: 'wet', tier: 2, d: u => `What the sea took on this island hits back: 1 blow of 1 each, up to ${u ? 16 : 10}.` },
  pool:    { own: 'tide', n: 'Whirlpool', c: 2, t: 'nine', el: 'wet', tier: 2, d: u => `Flood 9 tiles. What was already under water is hit for ${u ? 4 : 2}.` },
  deep:    { own: 'tide', n: 'The Deep', c: 3, t: 'none', el: 'wet', tier: 3, d: u => `The ${u ? 13 : 8} lowest buildings are flooded and hit for 2.` },
  seep:    { own: 'furnace', n: 'Seeping oil', c: 1, t: 'none', el: 'oil', tier: 1, d: u => `Oils the priciest building, then every tile next to oil.${u ? ' Free.' : ''}` },
  kiln:    { own: 'furnace', n: 'Kiln', c: 2, t: 'nine', el: 'fire', tier: 2, d: u => `Set 9 tiles on fire, even stone, steel and water.${u ? ' Hits for 1 more.' : ''}` },
  nova:    { own: 'furnace', n: 'Flashover', c: 2, t: 'none', el: 'fire', tier: 3, d: u => `Light every oil slick on the map. They explode ${u ? 2 : 1} harder.` },
  deepf:   { own: 'winter', n: 'Deep freeze', c: 1, t: 'none', el: 'ice', tier: 1, d: u => `Everything next to ice freezes too.${u ? ' Free.' : ''}` },
  snap:    { own: 'winter', n: 'Cold snap', c: 2, t: 'none', el: 'ice', tier: 3, d: u => `All the ice on the map shatters at once${u ? ', twice as hard' : ''}.` },
  swap:    { own: 'trick', n: 'Sleight of hand', c: 0, t: 'none', el: '', tier: 1, d: u => `Swap the rest of your hand for new cards${u ? ' and 1 more' : ''}.` },
  dice:    { own: 'trick', n: 'Roll the dice', c: 1, t: 'none', el: 'hit', tier: 2, d: u => `Two random disasters hit two random buildings.${u ? ' Free.' : ''}` },
  lull:    { own: 'gale', n: 'Eye of the storm', c: 0, t: 'none', el: 'hit', q: 1, tier: 1, d: u => `Wind hits for ${u ? 2 : 1} more this turn.` },
  kite:    { own: 'gale', n: 'Pile-up', c: 2, t: 'nine', el: 'hit', tier: 2, d: u => `Throw every building around a tile onto it${u ? ', 1 harder' : ''}.` },
  jet:     { own: 'gale', n: 'Jet stream', c: 3, t: 'band', el: 'hit', tier: 3, d: u => `Blow through ${u ? 5 : 3} whole rows: hit everything for 1.` },
  grow:    { own: 'beast', n: 'Second helping', c: 1, t: 'none', el: 'beast', q: 1, tier: 1, d: u => `The beast grows as if it had eaten ${u ? 12 : 7} more buildings.` },
  roar:    { own: 'beast', n: 'Roar', c: 2, t: 'none', el: 'beast', tier: 2, d: u => `Hit everything within 2 tiles of the beast for ${u ? 2 : 1}.` },
  leap:    { own: 'beast', n: 'Leap', c: 2, t: 'nine', el: 'beast', tier: 2, d: u => `The beast jumps to a tile, stomps it ${u ? 4 : 2} harder and hits the 8 around for 1.` },
  ramp:    { own: 'beast', n: 'Rampage', c: 3, t: 'none', el: 'beast', tier: 3, d: u => `The beast takes ${u ? 11 : 8} steps by itself.` },
  crush:   { own: 'void', n: 'Collapse', c: 1, t: 'none', el: 'pull', tier: 1, d: u => `The black hole pulls everything within 2 tiles, ${u ? 'three times' : 'twice'}.` },
  horizon: { own: 'void', n: 'Horizon', c: 1, t: 'none', el: 'pull', q: 1, tier: 2, d: u => `On this island, the black hole reaches 1 tile further.${u ? ' Free.' : ''}` },
  flip:    { own: 'void', n: 'Freefall', c: 2, t: 'none', el: 'pull', q: 1, tier: 2, d: u => `All buildings float, and crash down after this turn for ${u ? 2 : 1}.` },
  moon:    { own: 'void', n: 'Falling moon', c: 3, t: 'nine', el: 'pull', tier: 3, d: u => `Hit a tile for ${u ? 9 : 6}, the 8 around for 2, then pull the rest.` },
  echo:    { own: 'choir', n: 'Echo', c: 1, t: 'none', el: 'song', q: 1, tier: 1, d: u => `Your next card that makes a sound happens twice.${u ? ' Free.' : ''}` },
  high:    { own: 'choir', n: 'High note', c: 1, t: 'none', el: 'song', tier: 2, d: u => `Hit every steel building for ${u ? 3 : 2}.` },
  bass:    { own: 'choir', n: 'Deep note', c: 2, t: 'none', el: 'song', tier: 3, d: u => `Hit every building that’s already damaged for ${u ? 4 : 2}.` },
  split:   { own: 'grave', n: 'Split souls', c: 1, t: 'none', el: 'ghost', q: 1, tier: 1, d: u => `Every ghost calls ${u ? '2 more' : 'another'} next to it.` },
  seanc:   { own: 'grave', n: 'Whispers', c: 0, t: 'none', el: '', tier: 2, d: u => `Draw 1 for every ${u ? 2 : 3} ghosts on the island, up to ${u ? 4 : 3}.` },
  reap:    { own: 'grave', n: 'Reap', c: 2, t: 'nine', el: 'ghost', tier: 2, d: u => `Hit 9 tiles for ${u ? 2 : 1}, and 1 more for each ghost there.` },
  bane:    { own: 'grave', n: 'Bad ground', c: 1, t: 'none', el: 'ghost', tier: 2, d: u => `Hit every building next to rubble for ${u ? 2 : 1}.` },
  army:    { own: 'grave', n: 'Dead march', c: 3, t: 'none', el: 'ghost', tier: 3, d: u => `Every ghost attacks twice${u ? ', and stays' : ''}.` },
  fume:    { own: 'mount', n: 'Long burn', c: 1, t: 'none', el: 'fire', q: 1, tier: 1, d: u => `On this island, lava runs ${u ? 4 : 2} tiles further.` },
  heave:   { own: 'mount', n: 'Uplift', c: 1, t: 'tile', el: 'hit', tier: 1, d: u => `Push the ground up: hit a tile for ${u ? 4 : 2}. Tall neighbours fall away.` },
  bomb:    { own: 'mount', n: 'Lava bombs', c: 2, t: 'none', el: 'fire', tier: 2, d: u => `Volcanoes hit the ${u ? 6 : 4} nearest buildings for 2 and light them.` },
  pyro:    { own: 'mount', n: 'Fire cloud', c: 3, t: 'none', el: 'fire', tier: 3, d: u => `Everything within 2 tiles of a volcano is hit for ${u ? 4 : 2} and burns.` },
  // the Hive: a swarm that grows over the whole run. The number on the card is how many bees would fly right now
  swarm:   { own: 'hive', n: 'Swarm', c: 1, t: 'tile', el: 'bug', tier: 0, d: (u, S) => `${herBees(S, u ? 4 : 0)} sting once each. The rest split up and fly on.` },
  nest:    { own: 'hive', n: 'Nest', c: 1, t: 'tile', el: 'bug', q: 1, tier: 0, d: u => `${u ? 4 : 2} more bees on this island. After every turn they go out and sting.` },
  hatch:   { own: 'hive', n: 'Hatch', c: 1, t: 'none', el: 'bug', q: 1, tier: 1, d: u => `Every ${u ? 3 : 4} honey on the map hatch 1 bee, for good.` },
  pot:     { own: 'hive', n: 'Honey pot', c: 1, t: 'nine', el: 'bug', q: 1, tier: 1, d: u => `Pour honey on 9 tiles. Bees sting twice as hard there.${u ? ' Free.' : ''}` },
  drone:   { own: 'hive', n: 'Drones', c: 0, t: 'none', el: 'bug', q: 1, tier: 1, d: u => `${u ? 6 : 3} more bees until the end of the turn.` },
  scat:    { own: 'hive', n: 'Cloud of bees', c: 2, t: 'none', el: 'bug', tier: 2, d: (u, S) => `Each bee stings a different building${u ? ' for 2' : ''}, weakest first.` },
  waggle:  { own: 'hive', n: 'Waggle dance', c: 1, t: 'none', el: 'bug', q: 1, tier: 2, d: u => `The next swarm flies out twice, in one chain.${u ? ' Free.' : ''}` },
  dive:    { own: 'hive', n: 'Dive', c: 1, t: 'tile', el: 'bug', tier: 2, d: (u, S) => `A swarm that stings 3 times as hard. 1 in ${u ? 8 : 4} bees dies for good.` },
  jelly:   { own: 'hive', n: 'Royal jelly', c: 2, t: 'none', el: 'bug', q: 1, tier: 3, d: u => `Twice as many bees until the end of the turn.${u ? ' Costs 1.' : ''}` }
});
Object.assign(C, {
  // the Fury: every card in a turn hits harder than the last
  jab:     { own: 'fury', n: 'Jab', c: 0, t: 'tile', el: 'hit', tint: '#e06a55', tier: 0, d: u => `Hit a tile for ${u ? 2 : 1}. Draw 1.` },
  slash:   { own: 'fury', n: 'Backhand', c: 1, t: 'plus', el: 'hit', tint: '#e06a55', tier: 0, d: u => `Hit ${u ? 9 : 5} tiles for 1.` },
  pound:   { own: 'fury', n: 'Pound', c: 1, t: 'tile', el: 'hit', tint: '#e06a55', tier: 1, d: (u, S) => S && S.god != 'fury' ? `A fist comes down here and hits the 5 closest buildings for ${u ? 3 : 2}.` : `Brings your fist down right here, on at least 5 buildings.${u ? ' Hits 1 harder.' : ''}` },
  temper:  { own: 'fury', n: 'Temper', c: 0, t: 'none', el: '', tint: '#e06a55', tier: 1, d: u => `Get ${u ? 6 : 4} rage.` },
  grit:    { own: 'fury', n: 'Grit', c: 1, t: 'none', el: '', tint: '#e06a55', tier: 2, d: u => `This turn, whatever survives a hit gives you ${u ? 3 : 2} rage, not 1.` },
  flurry:  { own: 'fury', n: 'Flurry', c: 1, t: 'none', el: 'hit', tint: '#e06a55', tier: 1, d: (u, S) => S && S.god != 'fury' ? `${u ? 8 : 5} quick blows on random buildings, 1 each.` : `Random blows of 1: as many as you have rage, from 4 up to ${u ? 14 : 9}. You stay angry.` },
  scar:    { own: 'fury', n: 'Sore spot', c: 1, t: 'none', el: 'hit', tint: '#e06a55', tier: 1, d: u => `Hit every damaged building for ${u ? 2 : 1}.` },
  seered:  { own: 'fury', n: 'See red', c: 1, t: 'none', el: '', tint: '#e06a55', tier: 2, d: u => `Draw ${u ? 5 : 3} cards.` },
  wallop:  { own: 'fury', n: 'Wallop', c: 2, t: 'nine', el: 'hit', tint: '#e06a55', tier: 2, d: (u, S) => S && S.god != 'fury' ? `Hit a tile for ${u ? 5 : 3} and the 8 around it for ${u ? 2 : 1}.` : `Hit a tile as hard as you have rage, for 3 to 9, and the 8 around it for ${u ? 2 : 1}.` },
  countt:  { own: 'fury', n: 'Count to ten', c: 0, t: 'none', el: '', q: 1, tint: '#e06a55', tier: 1, d: u => `Your fist waits another turn. You keep all your rage and get ${u ? 7 : 4} more.` },
  blind:   { own: 'fury', n: 'Blind rage', c: 3, t: 'none', el: 'hit', tint: '#e06a55', tier: 3, d: u => `Hit everything on the island for ${u ? 2 : 1}.` },
  // the Sleeper: what isn't used stays
  nightm:  { own: 'sleep', n: 'Nightmare', c: 1, x: 1, t: 'none', el: 'dream', tier: 1, d: u => `Uses all wrath. Each hits ${u ? 3 : 2} of the priciest. Every 3 hit 1 harder.` },
  lulla:   { own: 'sleep', n: 'Lullaby', c: 1, t: 'nine', el: 'dream', q: 1, tier: 0, d: u => `9 tiles fall asleep. Sleeping buildings take double damage.${u ? ' Free.' : ''}` },
  inhale:  { own: 'sleep', n: 'Yawn', c: 0, t: 'none', el: '', tint: '#a48fd0', tier: 0, d: u => `${u ? 2 : 1} more wrath next turn.` },
  terror:  { own: 'sleep', n: 'Night terror', c: 1, t: 'none', el: 'dream', tier: 1, d: u => `Hit every sleeping building for ${u ? 2 : 1}. It takes double.` },
  walks:   { own: 'sleep', n: 'Sleepwalk', c: 1, t: 'none', el: 'dream', tier: 1, d: u => `Sleeping buildings bump into everything next to them for ${u ? 2 : 1}.` },
  daydr:   { own: 'sleep', n: 'Daydream', c: 0, t: 'none', el: '', tint: '#a48fd0', tier: 1, d: u => `Draw ${u ? 3 : 2} cards.` },
  lights:  { own: 'sleep', n: 'Lights out', c: 2, t: 'none', el: 'dream', q: 1, tier: 2, d: u => `The whole island falls asleep.${u ? ' Costs 1.' : ''}` },
  wakeup:  { own: 'sleep', n: 'Wake-up call', c: 0, t: 'none', el: '', tint: '#a48fd0', tier: 3, d: u => `The wrath you have left doubles.${u ? ' Draw 1.' : ''}` },
  // the Clock: things happen later, or once more
  tbomb:   { own: 'clock', n: 'Time bomb', c: 1, t: 'tile', el: 'hit', tint: '#c9a064', q: 1, tier: 0, d: u => `Goes off after your next turn and hits 9 tiles for ${u ? 5 : 3}.` },
  tock:    { own: 'clock', n: 'Tick tock', c: 1, t: 'none', el: 'hit', tint: '#c9a064', tier: 1, d: u => `Every time bomb goes off now${u ? ', 2 harder' : ''}.` },
  rewind:  { own: 'clock', n: 'Rewind', c: 1, t: 'none', el: '', tint: '#c9a064', tier: 1, d: u => `What fell this turn stands again, so it can fall again.${u ? ' Free.' : ''}` },
  hours:   { own: 'clock', n: 'On the hour', c: 1, t: 'plus', el: 'hit', tint: '#c9a064', tier: 1, d: u => `Hit 5 tiles for the number of the turn${u ? ', and 1 more' : ''}.` },
  slowm:   { own: 'clock', n: 'Slow motion', c: 1, t: 'none', el: '', tint: '#c9a064', tier: 1, d: u => `Nothing is rebuilt, mended or protected after this turn.${u ? ' Free.' : ''}` },
  ffwd:    { own: 'clock', n: 'Fast forward', c: 2, t: 'none', el: 'hit', tint: '#c9a064', tier: 2, d: u => `Your first card happens again, and all bombs tick once.${u ? ' Costs 1.' : ''}` },
  minef:   { own: 'clock', n: 'Minefield', c: 2, t: 'none', el: 'hit', tint: '#c9a064', q: 1, tier: 2, d: u => `Time bombs for 2 on ${u ? 8 : 5} random buildings.` },
  midn:    { own: 'clock', n: 'Midnight', c: 3, t: 'none', el: 'hit', tint: '#c9a064', tier: 3, d: u => `Hit everything for the number of the turn${u ? ', and 1 more' : ''}.` },
  // the Idol: faith is strength
  // the Idol's laws. They stay on its tablet, and are judged after every turn
  lwood:   { own: 'idol', law: 1, n: 'No wood', c: 1, t: 'none', el: 'hit', tint: '#ecd08a', tier: 0, d: u => `Hits everything wooden for ${u ? 2 : 1}, now and every turn.` },
  lcrowd:  { own: 'idol', law: 1, n: 'No crowds', c: 1, t: 'none', el: 'hit', tint: '#ecd08a', tier: 0, d: u => `Hits what has 3 or more next to it for ${u ? 2 : 1}, now and every turn.` },
  lshore:  { own: 'idol', law: 1, n: 'No beaches', c: 1, t: 'none', el: 'hit', tint: '#ecd08a', tier: 0, d: u => `Hits everything on the shore for ${u ? 2 : 1}, now and every turn.` },
  lbrick:  { own: 'idol', law: 1, n: 'No bricks', c: 1, t: 'none', el: 'hit', tint: '#ecd08a', tier: 1, d: u => `Hits everything of brick for ${u ? 2 : 1}, now and every turn.` },
  llone:   { own: 'idol', law: 1, n: 'No loners', c: 1, t: 'none', el: 'hit', tint: '#ecd08a', tier: 1, d: u => `Hits what has at most 1 next to it for ${u ? 2 : 1}, now and every turn.` },
  ltwin:   { own: 'idol', law: 1, n: 'No twins', c: 1, t: 'none', el: 'hit', tint: '#ecd08a', tier: 1, d: u => `Hits what’s next to its own kind for ${u ? 2 : 1}, now and every turn.` },
  ltall:   { own: 'idol', law: 1, n: 'No towers', c: 1, t: 'none', el: 'hit', tint: '#ecd08a', tier: 1, d: u => `Hits everything tall for ${u ? 2 : 1}, now and every turn.` },
  lrich:   { own: 'idol', law: 1, n: 'No riches', c: 1, t: 'none', el: 'hit', tint: '#ecd08a', tier: 2, d: u => `Hits what’s worth $40k or more for ${u ? 2 : 1}, now and every turn.` },
  lsteel:  { own: 'idol', law: 1, n: 'No steel', c: 1, t: 'none', el: 'hit', tint: '#ecd08a', tier: 2, d: u => `Hits everything of steel for ${u ? 2 : 1}, now and every turn.` },
  lguard:  { own: 'idol', law: 1, n: 'No hiding', c: 1, t: 'none', el: 'hit', tint: '#ecd08a', tier: 2, d: u => `Hits what’s protected for ${u ? 2 : 1}, now and every turn.` },
  smite:   { own: 'idol', n: 'Smite', c: 1, t: 'tile', el: 'hit', tint: '#ecd08a', tier: 0, d: u => `Hit a building for ${u ? 3 : 2}, and 1 harder for every law it breaks.` },
  accuse:  { own: 'idol', n: 'Guilty', c: 1, t: 'plus', el: '', tint: '#ecd08a', tier: 1, d: u => `What stands on these ${u ? 9 : 5} tiles is guilty: it breaks every law.` },
  zeal:    { own: 'idol', n: 'Zeal', c: 1, t: 'none', el: '', tint: '#ecd08a', tier: 1, d: u => `The next judgement hits ${u ? 2 : 1} harder.` },
  judgem:  { own: 'idol', n: 'Judgement', c: 2, t: 'none', el: 'hit', tint: '#ecd08a', tier: 1, d: u => `All your laws are judged right now${u ? ', and hit 1 harder' : ''}.` },
  sinc:    { own: 'idol', n: 'Forbidden fruit', c: 2, t: 'none', el: '', tint: '#ecd08a', tier: 3, d: u => `${u ? 15 : 9} random buildings are guilty: they break all laws.` },
  // the Serpent: its body is a wall
  slith:   { own: 'snake', n: 'Slither', c: 1, t: 'path', el: 'beast', tint: '#86bd62', tier: 0, d: u => `Slide up to ${u ? 7 : 5} tiles, hitting everything on the way for 1.` },
  fangb:   { own: 'snake', n: 'Bite', c: 0, t: 'tile', el: 'beast', tint: '#86bd62', tier: 0, d: u => `Hit a tile next to its body for ${u ? 3 : 2}.` },
  coil:    { own: 'snake', n: 'Coil', c: 1, t: 'none', el: 'beast', tint: '#86bd62', tier: 1, d: u => `Hit everything next to its body for ${u ? 2 : 1}.` },
  moult:   { own: 'snake', n: 'Shed skin', c: 0, t: 'none', el: '', tint: '#86bd62', tier: 1, d: u => `${u ? 5 : 3} tiles longer on this island.` },
  squee:   { own: 'snake', n: 'Squeeze', c: 1, t: 'none', el: 'beast', tint: '#86bd62', tier: 1, d: u => `Whatever is cut off right now is crushed for ${u ? 7 : 4}.` },
  venomc:  { own: 'snake', n: 'Venom', c: 1, t: 'none', el: 'beast', tint: '#86bd62', q: 1, tier: 2, d: u => `Next to its body, any hit now brings a building down.${u ? ' Free.' : ''}` },
  dash:    { own: 'snake', n: 'Lunge', c: 2, t: 'path', el: 'beast', tint: '#86bd62', tier: 2, d: u => `Slide to any tile, hitting everything on the way for ${u ? 3 : 2}.` },
  ouro:    { own: 'snake', n: 'Ouroboros', c: 3, t: 'none', el: 'beast', tint: '#86bd62', tier: 3, d: u => `Run once round the island, then crush everything inside for ${u ? 3 : 2}.` }
});
Object.assign(C, {
  // the Trickster's own: it lives off using something different every time
  wildc:   { own: 'trick', n: 'Wild card', c: 0, t: 'none', el: '', tier: 0, d: u => `Counts as ${u ? '2 more kinds' : 'one more kind'} of card this turn. Draw 1.` },
  prankc:  { own: 'trick', n: 'Prank', c: 1, t: 'none', el: 'trick', tier: 0, d: (u, S) => { const n = S && S.tricks && S.god == 'trick' ? tricks(S) + (S.tricks.includes('trick') ? 0 : 1) : 0, h = u ? 3 : 2; return n ? n == 1 ? `Hits the weakest building for ${h}. 1 more for every other kind played first.` : `Hits the ${n} weakest buildings for ${h}: one for every kind played.` : `Hits one of the weakest buildings for ${h}, for every kind played this turn.`; } },
  swit:    { own: 'trick', n: 'Switcheroo', c: 0, t: 'tile', el: 'trick', tier: 0, d: u => `This building trades places and health with the weakest one. Both land hard, for 1.${u ? ' Draw 1.' : ''}` },
  rigg:    { own: 'trick', n: 'Surprise party', c: 0, t: 'tile', el: 'trick', q: 1, tier: 1, d: u => u ? 'This and the closest building are now fireworks factories.' : 'This building is now a fireworks factory. Bring it down!' },
  shelg:   { own: 'trick', n: 'Shell game', c: 1, t: 'none', el: 'trick', q: 1, tier: 2, d: u => `The ${u ? 5 : 3} priciest buildings trade places and health with the ${u ? 5 : 3} weakest.` },
  swind:   { own: 'trick', n: 'Great swindle', c: 2, t: 'none', el: 'trick', tier: 3, d: u => `Deals out all health anew: the priciest get the least. Hits all for 1.${u ? ' Costs 1.' : ''}` },
});
Object.assign(C, {
  // the Child: slides the island's buildings together like toys
  tilt:    { own: 'kid', n: 'Tilt', c: 1, t: 'side', el: 'kid', tint: '#e79a4e', q: 1, tier: 0, d: u => `Everything slides to the side you tap.${u ? ' Draw 1.' : ''}` },
  smash:   { own: 'kid', n: 'Smash', c: 1, t: 'tile', el: 'hit', tint: '#e79a4e', tier: 0, d: u => `Hit a tile for ${u ? 5 : 3}. A joined building also hits the 8 around it for 2.` },
  scoot:   { own: 'kid', n: 'Scoot', c: 0, t: 'line', el: 'kid', tint: '#e79a4e', tier: 0, d: u => `Slide a building, downwind if it can. A bump hits for ${u ? 3 : 1}.` },
  crayon:  { own: 'kid', n: 'Crayon', c: 0, t: 'tile', el: 'kid', tint: '#e79a4e', q: 1, tier: 0, d: u => `A building turns into the best one next to it.${u ? ' Draw 1.' : ''}` },
  stackb:  { own: 'kid', n: 'Building blocks', c: 1, t: 'nine', el: 'kid', tint: '#e79a4e', q: 1, tier: 1, d: u => `Everything of the same kind on ${u ? 25 : 9} tiles is joined.` },
  copyc:   { own: 'kid', n: 'One more', c: 1, t: 'tile', el: 'kid', tint: '#e79a4e', q: 1, tier: 1, d: u => `Put the same building on the free tiles next to it${u ? ', corners too' : ''}.` },
  globe:   { own: 'kid', n: 'Snow globe', c: 2, t: 'none', el: 'hit', tint: '#e79a4e', tier: 2, d: u => `Every building jumps to another tile and is hit for ${u ? 2 : 1}.` },
  tantr:   { own: 'kid', n: 'Tantrum', c: 2, t: 'none', el: 'hit', tint: '#e79a4e', tier: 2, d: u => `Every joined building bursts and hits the 8 around it for ${u ? 3 : 2}.` },
  tidy:    { own: 'kid', n: 'Tidy up', c: 2, t: 'tile', el: 'kid', tint: '#e79a4e', q: 1, tier: 3, d: u => `Every building of this kind on the island is joined here.${u ? ' Costs 1.' : ''}` },
  // the Mason: stone slabs that crush a row or a column once it's full
  // every line that's filled also adds 3 to the chain
  // a piece is four tiles, counted from the one you tap: right and down. col: the colour of its stone
  plank:   { own: 'mason', n: 'Long piece', c: 1, t: 'shape', el: 'hit', tint: '#a59b8a', tier: 0, col: 2, piece: [[-1, 0], [0, 0], [1, 0], [2, 0]], d: u => `Four in a row. Hits for ${u ? 2 : 1}.` },
  brick:   { own: 'mason', n: 'Square', c: 1, t: 'shape', el: 'hit', tint: '#a59b8a', tier: 0, col: 3, piece: [[0, 0], [1, 0], [0, 1], [1, 1]], d: u => `Two by two. Hits for ${u ? 2 : 1}.` },
  post:    { own: 'mason', n: 'Tee', c: 1, t: 'shape', el: 'hit', tint: '#a59b8a', tier: 0, col: 4, piece: [[-1, 0], [0, 0], [1, 0], [0, -1]], d: u => `Three in a row and one in the middle. Hits for ${u ? 2 : 1}.` },
  ell:     { own: 'mason', n: 'Corner', c: 1, t: 'shape', el: 'hit', tint: '#a59b8a', tier: 0, col: 5, piece: [[-1, 0], [0, 0], [1, 0], [1, -1]], d: u => `Three in a row and one at the right end. Hits for ${u ? 2 : 1}.` },
  jay:     { own: 'mason', n: 'Elbow', c: 1, t: 'shape', el: 'hit', tint: '#a59b8a', tier: 0, col: 6, piece: [[-1, 0], [0, 0], [1, 0], [-1, -1]], d: u => `Three in a row and one at the left end. Hits for ${u ? 2 : 1}.` },
  zig:     { own: 'mason', n: 'Zig', c: 1, t: 'shape', el: 'hit', tint: '#a59b8a', tier: 0, col: 7, piece: [[-1, -1], [0, -1], [0, 0], [1, 0]], d: u => `Two and two, like stairs down. Hits for ${u ? 2 : 1}.` },
  zag:     { own: 'mason', n: 'Zag', c: 1, t: 'shape', el: 'hit', tint: '#a59b8a', tier: 0, col: 8, piece: [[0, -1], [1, -1], [-1, 0], [0, 0]], d: u => `Two and two, like stairs up. Hits for ${u ? 2 : 1}.` },
  settle:  { own: 'mason', n: 'Landslip', c: 1, t: 'side', el: 'hit', tint: '#a59b8a', tier: 1, d: u => `All slabs slide to the side you tap.${u ? ' Free.' : ''}` },
  pebb:    { own: 'mason', n: 'Loose stone', c: 0, t: 'tile', el: 'hit', tint: '#a59b8a', tier: 0, d: u => `A slab on 1 tile. Hits for ${u ? 3 : 1}.` },
  crossb:  { own: 'mason', n: 'Plus', c: 2, t: 'plus', el: 'hit', tint: '#a59b8a', tier: 1, d: u => `A slab on 5 tiles. Hits for ${u ? 3 : 2}.` },
  mortar:  { own: 'mason', n: 'Mortar', c: 1, t: 'none', el: 'hit', tint: '#a59b8a', tier: 1, d: u => `Fills up to ${u ? 5 : 3} gaps in the row or column that’s closest to full.` },
  weight:  { own: 'mason', n: 'Dead weight', c: 1, t: 'none', el: 'hit', tint: '#a59b8a', tier: 1, d: u => `Hit everything on a slab for ${u ? 2 : 1}.` },
  rainst:  { own: 'mason', n: 'Stone rain', c: 2, t: 'none', el: 'hit', tint: '#a59b8a', tier: 2, d: u => `Slabs fall on ${u ? 11 : 8} tiles that don’t have one. They hit for 1.` },
  monol:   { own: 'mason', n: 'Monolith', c: 3, t: 'nine', el: 'hit', tint: '#a59b8a', tier: 3, d: u => `A slab on 9 tiles. Hits for ${u ? 5 : 3}.` },
  // the Dealer: every card has a number, and the right order makes a streak
  numb:    { own: 'fate', n: 'Roll call', c: 1, t: 'tile', el: 'hit', tint: '#4b9a86', tier: 0, d: u => `Hits as many buildings near a tile as its number, for ${u ? 2 : 1}.` },
  hicard:  { own: 'fate', n: 'High card', c: 1, t: 'tile', el: 'hit', tint: '#4b9a86', tier: 0, d: u => `Hits for its number${u ? ' plus 2' : ''}. The rest goes on to the next building.` },
  acec:    { own: 'fate', n: 'Ace', c: 0, t: 'none', el: '', tint: '#4b9a86', tier: 0, d: u => `Fits after any number. Draw ${u ? 2 : 1}.` },
  loadd:   { own: 'fate', n: 'Loaded', c: 0, t: 'none', el: '', tint: '#4b9a86', tier: 0, d: u => `Every card in your hand gets the last number you played.${u ? ' Draw 1.' : ''}` },
  redeal:  { own: 'fate', n: 'New hand', c: 0, t: 'none', el: '', tint: '#4b9a86', tier: 0, d: u => `Swap your hand for ${u ? 'one card more' : 'as many new cards'}.` },
  pairc:   { own: 'fate', n: 'Pair', c: 1, t: 'plus', el: 'hit', tint: '#4b9a86', tier: 1, d: u => `Hit 5 tiles for 1. For ${u ? 5 : 3} if it has the same number as the card before.` },
  cutd:    { own: 'fate', n: 'Cut the deck', c: 0, t: 'none', el: '', tint: '#4b9a86', tier: 1, d: u => `Draw ${u ? 2 : 1} that will keep your streak going.` },
  straig:  { own: 'fate', n: 'Straight', c: 2, t: 'none', el: 'hit', tint: '#4b9a86', tier: 2, d: u => `4 random blows of ${u ? 2 : 1} for every step of your streak.` },
  flushc:  { own: 'fate', n: 'Flush', c: 2, t: 'none', el: 'hit', tint: '#4b9a86', tier: 2, d: u => `Hit everything for 1. For ${u ? 3 : 2} with a streak of 3 or more.` },
  royal:   { own: 'fate', n: 'Royal finish', c: 3, t: 'none', el: 'hit', tint: '#4b9a86', tier: 3, d: u => `Hit everything for your streak, up to ${u ? 9 : 4}. Then the streak ends.` },
  // the Garden: roots that grow, and pull under what they've closed in
  seedl:   { own: 'root', n: 'Plant', c: 1, t: 'plus', el: 'root', tint: '#6f9f4a', tier: 0, d: u => `Roots on ${u ? 9 : 5} tiles.` },
  runner:  { own: 'root', n: 'Runners', c: 0, t: 'line', el: 'root', tint: '#6f9f4a', tier: 0, d: u => `Roots on ${u ? 5 : 3} tiles downwind.` },
  goodr:   { own: 'root', n: 'Good rain', c: 1, t: 'none', el: 'root', tint: '#6f9f4a', tier: 0, d: u => `The roots grow to ${u ? 10 : 6} more tiles.` },
  flyt:    { own: 'root', n: 'Flytrap', c: 1, t: 'tile', el: 'root', tint: '#6f9f4a', tier: 0, d: u => `Hit a tile for ${u ? 5 : 3}. If it has roots, also hit the 8 around it for 1.` },
  thorns:  { own: 'root', n: 'Thorns', c: 1, t: 'none', el: 'root', tint: '#6f9f4a', tier: 1, d: u => `Hit everything that stands on roots for ${u ? 2 : 1}.` },
  pollen:  { own: 'root', n: 'Pollen', c: 0, t: 'none', el: 'root', tint: '#6f9f4a', tier: 1, d: u => `Roots under ${u ? 4 : 2} random buildings.` },
  harv:    { own: 'root', n: 'Harvest', c: 0, t: 'none', el: '', tint: '#6f9f4a', tier: 2, d: u => `1 wrath for every ${u ? 6 : 9} tiles with roots, up to 5.` },
  burno:   { own: 'root', n: 'Burn it off', c: 2, t: 'none', el: 'fire', tint: '#6f9f4a', tier: 2, d: u => `All roots burn. Everything on or next to them is hit for ${u ? 5 : 3}.` },
  oak:     { own: 'root', n: 'The old oak', c: 3, t: 'star', el: 'root', tint: '#6f9f4a', tier: 3, d: u => `Roots shoot out 3 tiles in all 8 directions and hit for ${u ? 3 : 2}.` }
});
Object.assign(C, {
  // the Moon: new, half, full
  moonb:   { own: 'luna', n: 'Moonbeam', c: 1, t: 'plus', el: 'light', tint: '#8f9ad8', tier: 0, d: u => `Hit 5 tiles for ${u ? 2 : 1}.` },
  darks:   { own: 'luna', n: 'Dark side', c: 1, t: 'tile', el: 'light', tint: '#8f9ad8', tier: 0, d: u => `Hit a tile for ${u ? 7 : 5}. At a full moon only for 1.` },
  restl:   { own: 'luna', n: 'Restless night', c: 1, t: 'none', el: 'light', tint: '#8f9ad8', tier: 0, d: u => `Hit ${u ? 8 : 5} random buildings for 1.` },
  wax:     { own: 'luna', n: 'Waxing', c: 0, t: 'none', el: '', tint: '#8f9ad8', q: 1, tier: 0, d: u => `The moon moves on to its next phase.${u ? ' Draw 1.' : ''}` },
  howl:    { own: 'luna', n: 'Howl', c: 0, t: 'none', el: '', tint: '#8f9ad8', tier: 0, d: u => `Draw 1. At a full moon, draw ${u ? 4 : 3}.` },
  silver:  { own: 'luna', n: 'Silver light', c: 1, t: 'nine', el: 'light', tint: '#8f9ad8', q: 1, tier: 1, d: u => `Buildings on 9 tiles are worth ${u ? 3 : 2} times as much.` },
  springt: { own: 'luna', n: 'Spring tide', c: 2, t: 'none', el: 'wet', tint: '#8f9ad8', tier: 1, d: u => `Flood the ${u ? 18 : 12} lowest tiles and hit them for 1.` },
  longn:   { own: 'luna', n: 'Long night', c: 2, t: 'none', el: '', tint: '#8f9ad8', q: 1, tier: 2, d: u => `The moon is full now, and next turn too.${u ? ' Costs 1.' : ''}` },
  wolves:  { own: 'luna', n: 'Wolf pack', c: 2, t: 'tile', el: 'light', tint: '#8f9ad8', tier: 2, d: u => `The ${u ? 5 : 3} buildings nearest to a tile are hit for 2.` },
  moonf:   { own: 'luna', n: 'Moonfall', c: 3, t: 'nine', el: 'light', tint: '#8f9ad8', tier: 3, d: u => `A piece of the moon hits 9 tiles for ${u ? 5 : 3}.` },
  // the Cat: pushes things off the table
  swat:    { own: 'cat', n: 'Swat', c: 1, t: 'tile', el: 'hit', tint: '#e08a5a', tier: 0, d: u => `Push a building ${u ? 3 : 2} tiles to the nearest edge, and all that’s in its way.` },
  pounce:  { own: 'cat', n: 'Pounce', c: 1, t: 'tile', el: 'hit', tint: '#e08a5a', tier: 0, d: u => `Hit a tile for ${u ? 5 : 3}.` },
  hairb:   { own: 'cat', n: 'Hairball', c: 0, t: 'tile', el: 'hit', tint: '#e08a5a', tier: 0, d: u => `Hit a tile for ${u ? 3 : 1}.` },
  yarn:    { own: 'cat', n: 'Ball of yarn', c: 1, t: 'line', el: 'hit', tint: '#e08a5a', tier: 0, d: u => `Rolls downwind and back, and hits everything for ${u ? 2 : 1}, twice.` },
  curio:   { own: 'cat', n: 'Curiosity', c: 1, t: 'none', el: 'hit', tint: '#e08a5a', tier: 0, d: u => `Push ${u ? 8 : 5} random buildings 1 tile to the nearest edge.` },
  knead:   { own: 'cat', n: 'Knead', c: 1, t: 'nine', el: 'hit', tint: '#e08a5a', tier: 1, d: u => `Hit 9 tiles for 1${u ? ', twice' : ''}.` },
  naps:    { own: 'cat', n: 'Cat nap', c: 0, t: 'none', el: '', tint: '#e08a5a', tier: 1, d: u => `Keep up to ${u ? 4 : 2} wrath for your next turn.` },
  zoom:    { own: 'cat', n: 'Zoomies', c: 2, t: 'cross', el: 'hit', tint: '#e08a5a', tier: 2, d: u => `Runs along a row and a column. Everything there is hit for ${u ? 3 : 2}.` },
  lives:   { own: 'cat', n: 'Nine lives', c: 1, t: 'none', el: '', tint: '#e08a5a', tier: 2, d: u => `The rocket waits 1 more turn. Works once on every island.${u ? ' Draw 2.' : ''}` },
  tablec:  { own: 'cat', n: 'Clear the table', c: 3, t: 'side', el: 'hit', tint: '#e08a5a', tier: 3, d: u => `Push everything ${u ? 2 : 1} ${u ? 'tiles' : 'tile'} to the side you tap.` },
  // the Glitch: nothing stays what it is
  pixel:   { own: 'glitch', n: 'Dead pixel', c: 1, t: 'tile', el: 'hit', tint: '#3fae9e', tier: 0, d: u => `Hit a tile for a random number from ${u ? 4 : 1} to 6.` },
  infl:    { own: 'glitch', n: 'Endless loop', c: 1, t: 'tile', el: 'hit', tint: '#3fae9e', tier: 0, d: u => `Hit a tile for 1, then the next one, until it stops.${u ? ' It stops later.' : ''}` },
  lag:     { own: 'glitch', n: 'Lag', c: 0, t: 'none', el: '', tint: '#3fae9e', q: 1, tier: 0, d: u => `Your next card happens twice.${u ? ' Draw 1.' : ''}` },
  patchn:  { own: 'glitch', n: 'Patch notes', c: 0, t: 'none', el: '', tint: '#3fae9e', tier: 0, d: u => `Every card in your hand turns into another one${u ? ', strengthened' : ''}.` },
  delrow:  { own: 'glitch', n: 'Delete row', c: 2, t: 'row', el: 'hit', tint: '#3fae9e', tier: 0, d: u => `Everything in a row is hit for ${u ? 4 : 2}.` },
  ctrlc:   { own: 'glitch', n: 'Copy, paste', c: 1, t: 'tile', el: '', tint: '#3fae9e', q: 1, tier: 1, d: u => `Puts ${u ? 5 : 3} copies of a building on random free tiles.` },
  overfl:  { own: 'glitch', n: 'Overflow', c: 1, t: 'none', el: '', tint: '#3fae9e', q: 1, tier: 1, d: u => `Your next chain starts somewhere between ×${u ? 8 : 2} and ×${u ? 20 : 14}.` },
  nullp:   { own: 'glitch', n: 'Null', c: 1, t: 'none', el: 'hit', tint: '#3fae9e', tier: 2, d: u => `All protection is gone, and ${u ? 8 : 5} random buildings are hit for 1.` },
  swapx:   { own: 'glitch', n: 'Shuffle', c: 2, t: 'none', el: 'hit', tint: '#3fae9e', tier: 2, d: u => `All buildings trade places and are hit for ${u ? 2 : 1}.` },
  crashx:  { own: 'glitch', n: 'Blue screen', c: 3, t: 'none', el: 'hit', tint: '#3fae9e', tier: 3, d: u => `Hit everything for ${u ? 3 : 2}.` }
});
Object.assign(C, {
  // the Bouncer: balls that roll on over what falls, and turn at what's still standing
  pinb:    { own: 'pin', n: 'Pinball', c: 1, t: 'shot', el: 'hit', tint: '#d86a8e', tier: 0, d: u => `A ball from the edge. It hits up to ${u ? 14 : 10} times for 1, and turns right.` },
  lspin:   { own: 'pin', n: 'Left spin', c: 1, t: 'shot', el: 'hit', tint: '#d86a8e', tier: 0, d: u => `A ball that turns left instead of right. It hits up to ${u ? 14 : 10} times for 1.` },
  bump:    { own: 'pin', n: 'Bumper', c: 0, t: 'tile', el: '', tint: '#d86a8e', tier: 0, d: u => `Put a bumper on a free tile. Balls bounce off it.${u ? ' Draw 1.' : ''}` },
  bowl:    { own: 'pin', n: 'Bowling ball', c: 2, t: 'shot', el: 'hit', tint: '#d86a8e', tier: 0, d: u => `Rolls straight across and hits everything in its way for ${u ? 4 : 2}.` },
  plung:   { own: 'pin', n: 'Plunger', c: 0, t: 'none', el: '', tint: '#d86a8e', q: 1, tier: 1, d: u => `Your next ball hits ${u ? 3 : 2} harder.` },
  tablep:  { own: 'pin', n: 'New table', c: 1, t: 'none', el: '', tint: '#d86a8e', tier: 1, d: u => `${u ? 5 : 3} bumpers on free tiles next to buildings.` },
  multib:  { own: 'pin', n: 'Multiball', c: 2, t: 'shot', el: 'hit', tint: '#d86a8e', tier: 1, d: u => `3 pinballs next to each other. Each hits up to ${u ? 14 : 10} times for 1.` },
  sling:   { own: 'pin', n: 'Slingshot', c: 1, t: 'none', el: 'hit', tint: '#d86a8e', tier: 2, d: u => `Every bumper hits the 4 tiles around it for ${u ? 2 : 1}.` },
  jackp:   { own: 'pin', n: 'Triple seven', c: 3, t: 'tile', el: 'hit', tint: '#d86a8e', tier: 3, d: u => `A pinball from all 4 sides towards a tile. Each hits up to ${u ? 14 : 10} times for ${u ? 2 : 1}.` },
  // the Cook: what falls goes in the pot, and three things make a dish
  chop:    { own: 'cook', n: 'Chop', c: 1, t: 'tile', el: 'hit', tint: '#d9803c', tier: 0, d: u => `Hit a tile for ${u ? 4 : 2}. If it falls, it counts twice in the pot.` },
  fpan:    { own: 'cook', n: 'Frying pan', c: 1, t: 'row3', el: 'hit', tint: '#d9803c', tier: 0, d: u => `Hit 3 tiles side by side for ${u ? 2 : 1}.` },
  taste:   { own: 'cook', n: 'Taste', c: 0, t: 'tile', el: '', tint: '#d9803c', tier: 0, d: u => `Put what a building is made of into the pot. It stays up.${u ? ' Draw 1.' : ''}` },
  soup:    { own: 'cook', n: 'Hot soup', c: 1, t: 'plus', el: 'wet', tint: '#d9803c', tier: 0, d: u => `Pour it over 5 tiles. Floods them and hits for ${u ? 2 : 1}.` },
  tipp:    { own: 'cook', n: 'Tip it out', c: 0, t: 'tile', el: 'hit', tint: '#d9803c', tier: 0, d: u => `Empty the pot over a tile. Hits for ${u ? 3 : 2} for each thing in it.` },
  spicy:   { own: 'cook', n: 'Hot spice', c: 0, t: 'none', el: '', tint: '#d9803c', q: 1, tier: 1, d: u => `Your next dish is served twice.${u ? ' Draw 1.' : ''}` },
  spoon:   { own: 'cook', n: 'Big spoon', c: 1, t: 'none', el: '', tint: '#d9803c', q: 1, tier: 1, d: u => `This turn, everything that falls counts twice in the pot.${u ? ' Free.' : ''}` },
  takea:   { own: 'cook', n: 'Takeaway', c: 1, t: 'tile', el: 'hit', tint: '#d9803c', tier: 2, d: u => `Your last dish again, on the buildings nearest to a tile.${u ? ' Free.' : ''}` },
  bakeo:   { own: 'cook', n: 'Brick oven', c: 2, t: 'nine', el: 'fire', tint: '#d9803c', tier: 2, d: u => `Hit 9 tiles for ${u ? 2 : 1} and set them on fire.` },
  banq:    { own: 'cook', n: 'Banquet', c: 3, t: 'tile', el: 'hit', tint: '#d9803c', tier: 3, d: u => `All four big dishes, one by one, on what’s nearest to a tile.${u ? ' Costs 2.' : ''}` },
  // the Conductor: track that stays, and a train that gets longer
  track:   { own: 'rail', n: 'Lay track', c: 1, t: 'tile', el: '', tint: '#5f8f7a', tier: 0, d: u => `Up to ${u ? 6 : 4} more tiles of track, from the end of the line towards a tile.` },
  aboard:  { own: 'rail', n: 'All aboard', c: 1, t: 'none', el: 'hit', tint: '#5f8f7a', tier: 0, d: u => `The train leaves right now.${u ? ' Free.' : ''}` },
  derail:  { own: 'rail', n: 'Loose wagon', c: 1, t: 'tile', el: 'hit', tint: '#5f8f7a', tier: 0, d: u => `A wagon flies off the tracks. Hit a tile for ${u ? 5 : 3}.` },
  coal:    { own: 'rail', n: 'More coal', c: 0, t: 'none', el: '', tint: '#5f8f7a', q: 1, tier: 0, d: u => `The train hits ${u ? 4 : 2} harder on its next trip.` },
  whist:   { own: 'rail', n: 'Whistle', c: 0, t: 'none', el: 'hit', tint: '#5f8f7a', tier: 0, d: u => `Everything on the tracks is hit for ${u ? 2 : 1}. Draw 1.` },
  goods:   { own: 'rail', n: 'Goods train', c: 1, t: 'none', el: '', tint: '#5f8f7a', tier: 1, d: u => `${u ? '2 more wagons' : '1 more wagon'}, for good.` },
  steamc:  { own: 'rail', n: 'Full steam', c: 1, t: 'none', el: '', tint: '#5f8f7a', q: 1, tier: 1, d: u => `On its next trip, the train also hits what’s beside the tracks for ${u ? 2 : 1}.` },
  tunnelc: { own: 'rail', n: 'Tunnel', c: 1, t: 'tile', el: '', tint: '#5f8f7a', tier: 2, d: u => `Track all the way to a tile, however far it is.${u ? ' Free.' : ''}` },
  express: { own: 'rail', n: 'Express', c: 2, t: 'none', el: '', tint: '#5f8f7a', q: 1, tier: 2, d: u => `The train makes one more trip after this turn.${u ? ' Costs 1.' : ''}` },
  runaw:   { own: 'rail', n: 'Runaway train', c: 3, t: 'none', el: 'hit', tint: '#5f8f7a', tier: 3, d: u => `Leaves now, ${u ? 5 : 3} harder. Beside the track it hits for ${u ? 3 : 2}.` },
  // the Grandmaster
  movec:   { own: 'chess', n: 'Move', c: 1, t: 'tile', el: 'hit', tint: '#8fa06a', tier: 0, d: u => `One of your pieces takes this, then goes on for ${u ? 4 : 2} more.` },
  checkc:  { own: 'chess', n: 'Check', c: 1, t: 'none', el: 'hit', tint: '#8fa06a', tier: 0, d: u => `Everything your pieces could take is hit for ${u ? 2 : 1}, once for each of them.` },
  pawnc:   { own: 'chess', n: 'Pawn', c: 0, t: 'tile', el: '', tint: '#8fa06a', tier: 0, d: u => `A pawn on a free tile. On the far side, it becomes a queen.${u ? ' Draw 1.' : ''}` },
  knightc: { own: 'chess', n: 'Knight', c: 1, t: 'tile', el: 'hit', tint: '#8fa06a', tier: 0, d: u => `A knight lands here, hits for ${u ? 4 : 2} and stays.` },
  bishopc: { own: 'chess', n: 'Bishop', c: 1, t: 'tile', el: 'hit', tint: '#8fa06a', tier: 1, d: u => `A bishop lands here, hits for ${u ? 4 : 2} and stays.` },
  rookc:   { own: 'chess', n: 'Rook', c: 2, t: 'tile', el: 'hit', tint: '#8fa06a', tier: 1, d: u => `A rook lands here, hits for ${u ? 5 : 3} and stays.` },
  tempo:   { own: 'chess', n: 'Tempo', c: 0, t: 'none', el: '', tint: '#8fa06a', q: 1, tier: 1, d: u => `Your next Move goes on for ${u ? 5 : 3} more.` },
  gambit:  { own: 'chess', n: 'Gambit', c: 0, t: 'tile', el: 'hit', tint: '#8fa06a', tier: 1, d: u => `The piece closest to here blows up: 9 tiles around it are hit for ${u ? 5 : 3}.` },
  promo:   { own: 'chess', n: 'Promotion', c: 1, t: 'none', el: '', tint: '#8fa06a', tier: 2, d: u => `The pawn that’s furthest ahead becomes a queen.${u ? ' Free.' : ''}` },
  attackc: { own: 'chess', n: 'Attack', c: 2, t: 'none', el: 'hit', tint: '#8fa06a', tier: 2, d: u => `Every one of your pieces takes up to ${u ? 3 : 2} things.` },
  queenc:  { own: 'chess', n: 'Queen', c: 3, t: 'tile', el: 'hit', tint: '#8fa06a', tier: 3, d: u => `A queen lands here, hits for 5 and stays.${u ? ' Costs 2.' : ''}` },
  // the Painter
  redp:    { own: 'paint', n: 'Red', c: 1, t: 'nine', el: '', tint: '#d07aa6', tier: 0, d: u => `Paints 9 tiles red.${u ? ' Free.' : ''}` },
  bluep:   { own: 'paint', n: 'Blue', c: 1, t: 'line', el: '', tint: '#d07aa6', tier: 0, d: u => `Paints a whole line blue, the way the wind blows.${u ? ' Free.' : ''}` },
  yellp:   { own: 'paint', n: 'Yellow', c: 1, t: 'tile', el: '', tint: '#d07aa6', tier: 0, d: u => `Paints a slanted cross of 9 tiles yellow.${u ? ' Free.' : ''}` },
  popc:    { own: 'paint', n: 'Set it off', c: 1, t: 'tile', el: 'hit', tint: '#d07aa6', tier: 0, d: u => `The paint here goes off, with all the paint it touches${u ? ', 1 harder' : ''}.` },
  bucket:  { own: 'paint', n: 'Bucket', c: 1, t: 'tile', el: '', tint: '#d07aa6', tier: 1, d: u => `All the paint that touches this tile gets one more colour.${u ? ' Free.' : ''}` },
  splatp:  { own: 'paint', n: 'Splatter', c: 1, t: 'none', el: '', tint: '#d07aa6', tier: 1, d: u => `${u ? 14 : 9} random tiles get a random colour each.` },
  varnish: { own: 'paint', n: 'Varnish', c: 1, t: 'none', el: '', tint: '#d07aa6', q: 1, tier: 1, d: u => `The next patch you set off keeps its paint.${u ? ' Free.' : ''}` },
  wetp:    { own: 'paint', n: 'Wet paint', c: 1, t: 'none', el: 'hit', tint: '#d07aa6', tier: 1, d: u => `Every painted building is hit for ${u ? 2 : 1}. The paint stays.` },
  stripes: { own: 'paint', n: 'Stripes', c: 2, t: 'tile', el: '', tint: '#d07aa6', tier: 2, d: u => `Three long stripes downwind: red, blue and yellow.${u ? ' Costs 1.' : ''}` },
  exhib:   { own: 'paint', n: 'Exhibition', c: 2, t: 'none', el: 'hit', tint: '#d07aa6', tier: 2, d: u => `All the paint on the island goes off${u ? ', 1 harder' : ''}.` },
  monoc:   { own: 'paint', n: 'Masterpiece', c: 2, t: 'tile', el: '', tint: '#d07aa6', tier: 3, d: u => `All buildings of this kind get all three colours.${u ? ' Costs 1.' : ''}` },
  // the Snowball
  pushb:   { own: 'flake', n: 'Push', c: 1, t: 'tile', el: 'hit', tint: '#8cc2da', tier: 0, d: u => `The ball rolls this way until something stops it.${u ? ' Hits 1 harder.' : ''}` },
  kickb:   { own: 'flake', n: 'Kick', c: 0, t: 'tile', el: 'hit', tint: '#8cc2da', tier: 0, d: u => `The ball rolls ${u ? 4 : 2} tiles this way. Draw 1.` },
  packs:   { own: 'flake', n: 'Pack it', c: 1, t: 'none', el: '', tint: '#8cc2da', q: 1, tier: 0, d: u => `The ball grows by ${u ? 8 : 5}.` },
  curlb:   { own: 'flake', n: 'Curl', c: 1, t: 'tile', el: 'hit', tint: '#8cc2da', tier: 1, d: u => `The ball rolls to this tile, round corners too, up to ${u ? 9 : 6} tiles far.` },
  hopb:    { own: 'flake', n: 'Belly flop', c: 1, t: 'tile', el: 'hit', tint: '#8cc2da', tier: 1, d: u => `The ball jumps here and hits 9 tiles as hard as it rolls${u ? ', plus 1' : ''}.` },
  snowf:   { own: 'flake', n: 'Snowfall', c: 0, t: 'none', el: '', tint: '#8cc2da', tier: 1, d: u => `Snow on ${u ? 14 : 9} tiles. The ball grows by 1 on each of them.` },
  downh:   { own: 'flake', n: 'Downhill', c: 1, t: 'none', el: 'hit', tint: '#8cc2da', tier: 1, d: u => `The ball rolls to the nearest building by itself, ${u ? 7 : 4} times.` },
  rockc:   { own: 'flake', n: 'Stone core', c: 1, t: 'none', el: '', tint: '#8cc2da', q: 1, tier: 2, d: u => `The ball hits ${u ? 4 : 2} harder until the end of the turn.` },
  burst:   { own: 'flake', n: 'Burst', c: 2, t: 'none', el: 'hit', tint: '#8cc2da', tier: 2, d: u => `What’s stuck to the ball flies off, ${u ? 2 : 1} damage each. It’s small again.` },
  roundt:  { own: 'flake', n: 'Round trip', c: 3, t: 'none', el: 'hit', tint: '#8cc2da', tier: 3, d: u => `The ball rolls once right round the island.${u ? ' Costs 2.' : ''}` },
  // the Sneeze
  sneezec: { own: 'germ', n: 'Sneeze', c: 1, t: 'plus', el: '', tint: '#a3b84e', tier: 0, d: u => `Whoever’s on these ${u ? 9 : 5} tiles catches a cold.` },
  achoo:   { own: 'germ', n: 'Achoo', c: 1, t: 'none', el: 'hit', tint: '#a3b84e', tier: 0, d: u => `Everything sick is hit for ${u ? 2 : 1}.` },
  cough:   { own: 'germ', n: 'Cough', c: 1, t: 'none', el: '', tint: '#a3b84e', tier: 0, d: u => `Symptom: what falls sick hits the 4 tiles next to it for ${u ? 2 : 1}.` },
  fever:   { own: 'germ', n: 'Fever', c: 1, t: 'none', el: '', tint: '#a3b84e', tier: 1, d: u => `Symptom: the cold always hits 1 harder.${u ? ' Free.' : ''}` },
  runnyn:  { own: 'germ', n: 'Runny nose', c: 1, t: 'none', el: '', tint: '#a3b84e', tier: 0, d: u => `Symptom: the cold jumps on to ${u ? 3 : 2} more buildings after every card.` },
  shakeh:  { own: 'germ', n: 'Handshake', c: 0, t: 'none', el: '', tint: '#a3b84e', tier: 1, d: u => `${u ? 5 : 3} random buildings catch the cold.` },
  sickd:   { own: 'germ', n: 'Sick day', c: 0, t: 'none', el: '', tint: '#a3b84e', tier: 1, d: u => `1 wrath for every ${u ? 5 : 7} sick buildings, up to 3.` },
  chills:  { own: 'germ', n: 'Chills', c: 1, t: 'none', el: '', tint: '#a3b84e', tier: 2, d: u => `Symptom: what falls sick adds 1 more to the chain.${u ? ' Draw 1.' : ''}` },
  superb:  { own: 'germ', n: 'Best friends', c: 1, t: 'tile', el: '', tint: '#a3b84e', tier: 2, d: u => `This building and all of its kind catch the cold.${u ? ' Hit for 1.' : ''}` },
  flu:     { own: 'germ', n: 'Bad flu', c: 3, t: 'none', el: 'hit', tint: '#a3b84e', tier: 3, d: u => `Everything sick is hit for 2, and 1 harder for every symptom.${u ? ' Costs 2.' : ''}` },
  // the Gunslinger. gun: 1 takes bullets out of the cylinder, 2 brings its own
  gshot:   { own: 'gun', n: 'Shoot', c: 0, t: 'tile', el: 'hit', tint: '#c08a45', gun: 1, tier: 0, d: u => `Fires a bullet.${u ? ' It hits 1 harder.' : ''}` },
  gtwo:    { own: 'gun', n: 'Double tap', c: 1, t: 'tile', el: 'hit', tint: '#c08a45', gun: 1, tier: 0, d: u => `Fires ${u ? 'three' : 'two'} bullets in a row.` },
  gload:   { own: 'gun', n: 'Reload', c: 0, t: 'none', el: '', tint: '#c08a45', tier: 0, d: u => `Fills the cylinder up. Draw ${u ? 2 : 1}.` },
  gfire:   { own: 'gun', n: 'Fire rounds', c: 0, t: 'none', el: '', tint: '#c08a45', q: 1, tier: 0, d: u => `The next ${u ? 4 : 2} bullets set what they hit on fire.` },
  gric:    { own: 'gun', n: 'Ricochet', c: 1, t: 'tile', el: 'hit', tint: '#c08a45', gun: 1, tier: 1, d: u => `A bullet that jumps on to the nearest building ${u ? 5 : 3} times, just as hard.` },
  gspin:   { own: 'gun', n: 'Spin', c: 0, t: 'none', el: '', tint: '#c08a45', tier: 1, d: u => `Spins the cylinder. Now 1 to ${u ? 3 : 6} bullets are left. Draw 1.` },
  gsilv:   { own: 'gun', n: 'Silver bullet', c: 1, t: 'none', el: '', tint: '#c08a45', q: 1, tier: 1, d: u => `The next bullet hits three times as hard, and no protection stops it.${u ? ' Free.' : ''}` },
  gblast:  { own: 'gun', n: 'Blast round', c: 1, t: 'none', el: '', tint: '#c08a45', q: 1, tier: 2, d: u => `The next bullet blows up and hits 9 tiles, each as hard.${u ? ' Free.' : ''}` },
  gfan:    { own: 'gun', n: 'Fan the hammer', c: 2, t: 'none', el: 'hit', tint: '#c08a45', gun: 1, tier: 2, d: u => `Fires all the bullets left at random buildings.${u ? ' Costs 1.' : ''}` },
  gnoon:   { own: 'gun', n: 'High noon', c: 3, t: 'none', el: 'hit', tint: '#c08a45', gun: 2, tier: 3, d: u => `A bullet for each of the ${u ? 12 : 9} priciest buildings, as hard as the 6th.` },
  // the Samurai: samurai.js has what they do
  scut:    { own: 'sam', n: 'Dash', c: 1, t: 'tile', el: 'hit', tint: '#b04a52', tier: 0, d: u => `Dashes to a tile and cuts everything on the way for ${u ? 3 : 2}.` },
  sround:  { own: 'sam', n: 'Full circle', c: 1, t: 'none', el: 'hit', tint: '#b04a52', tier: 0, d: u => `Cuts all 9 tiles around him for 2.${u ? ' Free.' : ''}` },
  sbreath: { own: 'sam', n: 'Light feet', c: 0, t: 'tile', el: '', tint: '#b04a52', q: 1, tier: 0, d: u => `Jumps to any tile without cutting anything. Draw ${u ? 2 : 1}.` },
  sharpn:  { own: 'sam', n: 'Sharpen', c: 0, t: 'none', el: '', tint: '#b04a52', q: 1, tier: 0, d: u => `Your next cutting card cuts twice as deep.${u ? ' Draw 1.' : ''}` },
  sdeep:   { own: 'sam', n: 'Click', c: 0, t: 'none', el: 'hit', tint: '#b04a52', tier: 0, d: u => `He sheathes his sword right now. Draw 1 for every ${u ? 3 : 4} buildings that fall.` },
  shome:   { own: 'sam', n: 'The way back', c: 0, t: 'none', el: 'hit', tint: '#b04a52', tier: 1, d: u => `Dashes back to where your turn began, and cuts for 2.${u ? ' Draw 1.' : ''}` },
  siaido:  { own: 'sam', n: 'One stroke', c: 1, t: 'tile', el: 'hit', tint: '#b04a52', tier: 1, d: u => `Cuts one building all the way through, however tough it is.${u ? ' Free.' : ''}` },
  swounds: { own: 'sam', n: 'Old wounds', c: 1, t: 'none', el: 'hit', tint: '#b04a52', tier: 2, d: u => `Everything that’s been cut is cut again for ${u ? 3 : 2}.` },
  sheavy:  { own: 'sam', n: 'Wide cut', c: 2, t: 'tile', el: 'hit', tint: '#b04a52', tier: 2, d: u => `Dashes to a tile and cuts a path 3 tiles wide for 2.${u ? ' Costs 1.' : ''}` },
  snine:   { own: 'sam', n: 'Eight winds', c: 2, t: 'none', el: 'hit', tint: '#b04a52', tier: 3, d: u => `Cuts to the shore in all 8 directions for 2.${u ? ' Costs 1.' : ''}` }
});
panEach((g, o) => Object.assign(C, o.cards, o.extra));
// one huge move for every god. Chains charge it, and it works once on every island
const HUGE = {
  storm: ['Storm of storms', 'none', 'Lightning strikes 14 buildings.'], tide: ['The great wave', 'none', 'One wave over the whole island. Floods everything and hits it for 1.'], trick: ['The big heist', 'none', 'Steal 4 strengthened cards. They’re free, and gone after this turn.'], gale: ['The eye', 'none', 'A whirlwind throws 12 buildings downwind.'], beast: ['King of the island', 'none', 'The Beast jumps on 5 buildings, one after the other.'], void: ['Everything falls in', 'none', 'The black hole pulls from 3 tiles away, twice.'], choir: ['The last note', 'none', 'The 3 most common kinds of buildings are hit for 3, and your singers join in.'], grave: ['Rise, all of you', 'none', 'Ghosts rise from all rubble, and every ghost strikes.'], hive: ['The whole swarm', 'none', 'Twice as many bees, and they fly right now.'], furnace: ['Inferno', 'none', '14 buildings catch fire, and your fire is white hot at once.'], winter: ['The long winter', 'none', 'Everything freezes. Then it’s hit for 1, and ice doubles that.'], debt: ['Final demand', 'none', 'Everyone owes you 2 more, and pays at once.'], arch: ['The skyline falls', 'none', '12 buildings grow a floor, and 8 tall ones topple.'], mirr: ['Shattered', 'none', 'Every building with a twin on the other side is hit for 3, all others for 1.'], mount: ['Blow the top off', 'none', 'Every volcano erupts 3 times.'], fury: ['The last straw', 'none', 'Five fists come down on 9 tiles each, always where the most is standing.'], sleep: ['The long sleep', 'none', 'Everything falls asleep and has a nightmare that hits for 1.'], clock: ['Stop the clocks', 'none', 'The rocket waits 1 more turn, and 6 bombs go off right now.'], idol: ['Light from above', 'none', 'Light falls on everything and hits it for 1. Then your laws are judged twice.'], snake: ['World serpent', 'none', 'Lies around the whole island and crushes what’s inside for 3.'], kid: ['Upside down', 'none', 'The island is turned over. Everything lands somewhere else and is hit for 2.'], mason: ['The great wall', 'none', 'Fills the 3 rows or columns that are closest to full.'], fate: ['All in', 'none', 'Your streak goes up by 4. Draw 3 that keep it going.'], root: ['Overgrown', 'none', 'The roots grow to 16 more tiles.'], luna: ['Full moon', 'none', 'The moon is full now. Everything is hit for 1, twice.'], cat: ['Off the table', 'side', 'Push everything 3 tiles to the side you tap.'], glitch: ['System failure', 'none', '6 random disasters happen in random places.'],
  pin: ['Multiball madness', 'none', '7 balls roll in with the wind, one in every row. Each hits up to 10 times.'], cook: ['All you can eat', 'none', 'Everything is hit for 1, and what falls counts twice in the pot.'], rail: ['Rush hour', 'none', 'The train makes 3 trips right now, and hits what’s beside the tracks for 1.'],
  chess: ['Checkmate', 'none', 'Every one of your pieces takes up to 4 things in a row.'], paint: ['Colour bomb', 'none', 'It rains red, blue and yellow, and then all of it goes off.'], flake: ['Avalanche', 'none', 'The ball rolls over the whole island, row by row.'], germ: ['The big sneeze', 'none', 'Everything sick is hit for 3. Then everyone else catches it.'],
  gun: ['Shootout', 'none', 'Eighteen bullets for random buildings. None of them come out of the cylinder.'], sam: ['A thousand cuts', 'none', 'Everything on the island is cut twice, and then he sheathes his sword.']
};
panEach((g, o) => { HUGE[g] = o.u; });
for (const g in HUGE) C['u_' + g] = { own: 'huge', huge: g, n: HUGE[g][0], c: 0, t: HUGE[g][1], el: g == 'tide' ? 'wet' : ['trick', 'fate'].includes(g) ? '' : 'hit', tint: '#e0a83a', tier: 9, d: () => HUGE[g][2] };
// not a card anybody holds: what happens when all of the Cult's arms are up (blood.js)
C.x_cult = { own: 'huge', huge: 'cult', n: 'There it is', c: 0, t: 'none', el: 'hit', tint: '#e0a83a', tier: 9, d: () => 'It comes up. Everything is hit for 1, then it bites off 9 tiles. From now on it bites after every turn.' };
// what a thief can use without the god it belongs to
const LOOT = 'smash globe crossb monol statik fork ball wire thun flare geyser whale pool deep kiln stars glac bliz squall updraft kite jet hurr tug dense float moon flip toll refr shock high bass poss reap bane glint shard ray burnm seven spire shove wreckb domino jab slash wallop flurry blind lulla nightm tbomb minef hours midn lwood lcrowd lrich pound slide gric gtwo sray burng grabb cropc castl harpo flyfi netca trawl feedf'.split(' ');
const kindOf = id => C[id].tint ? C[id].own : C[id].el, tricks = S => (S.tricks || []).length + (S.wilds || 0);
const LONG = 6, CRUSH = 3, SPAN = 5;          // how long the Serpent starts, how hard it crushes, and how far it slides
const REACH = 2, BEES = 3, HONEY = 9;          // bees at the start of a run, and how much honey left in a fallen city makes one more
const FREEUP = ['bellw', 'settle', 'ember', 'again', 'rot', 'statik', 'call', 'pot', 'waggle', 'seep', 'deepf', 'dice', 'horizon', 'echo', 'rate', 'floor', 'kal', 'lulla', 'rewind', 'slowm', 'venomc', 'spoon', 'takea', 'aboard', 'tunnelc', 'promo', 'bucket', 'varnish', 'redp', 'bluep', 'yellp', 'fever', 'sopr', 'alto', 'bassv', 'gsilv', 'gblast', 'sround', 'siaido'], CHEAPER = ['gfan', 'sheavy', 'snine', 'swind', 'shortc', 'stripes', 'monoc', 'grem', 'jelly', 'fold', 'lights', 'ffwd', 'tidy', 'longn', 'banq', 'express'];
panEach((g, o) => { FREEUP.push(...(o.free || '').split(' ').filter(Boolean)); CHEAPER.push(...(o.cheap || '').split(' ').filter(Boolean)); });
function flock(S) { let n = (S.bees || 0) + (S.extra || 0); for (const t of S.t) if (t.nest) n += t.nest < 2 ? 2 : t.nest; return S.jelly ? n * 2 : n; }
function herBees(S, more) { return S && S.bees != null && S.t ? `Your ${flock(S) + more} bees` : more ? `Your bees and ${more} more` : 'Your bees'; }
const isAgain = k => C[k.id].t == 'copy';          // the Trickster's Encore and the Actor's Prompter
// what a card costs. cost0: without what it has grown into (grow.js)
// the Vampire pays in blood: his own cards say how much, everybody else's cost him twice what they cost in wrath. And his cost others half
const costOf = (S, k) => { const c = Math.max(0, cost0(S, k) - (k.wa && k.wa.includes('cheap') && !C[k.id].x ? 1 : 0)), his = C[k.id].own == 'vamp' || k.id == 'lc_vamp'; return C[k.id].x || (S.god == 'vamp') == his ? c : his ? Math.ceil(c / 2) : c * 2; }, cost0 = (S, k) => { const id = k.id, u = k.u; if (k.free || k.huge || k.zero || k.m) return 0; let c = C[id].c; if (C[id].x) return Math.max(1, S.wrath); if (u && FREEUP.includes(id)) c = 0; if (u && CHEAPER.includes(id)) c = 1; if (u && LESS.has(id)) c--; if (id == 'tilt' && !S.tilts && S.god == 'kid' && perk(S, 2)) c = 0; if (id == 'swat' && !S.swats && S.god == 'cat' && perk(S, 0)) c = 0; if (u && ['domino', 'queenc', 'roundt', 'flu'].includes(id)) c = 2; if (S.rel.includes('first') && !S.played) c = Math.max(0, c - 1); if (S.rel.includes('lb_glitch')) c = Math.max(0, c - 1); if (C[id].law && S.god == 'idol' && !S.laid && perk(S, 0)) c = 0; if (k.role && S.rel.includes('metho') && (S.roles || 0) % 3 == 2) c = 0; if (S.foe && S.foe.k == 'jammer' && !C[id].x && SP.jammed(S, k)) return SP.jam(S, k); return PANR.COST[id] ? PANR.COST[id](S, c, k) : c; };
/* ---- blessings: rules you keep for the whole run ---- */
const Q = {
  three:   { n: 'Running start', tier: 1, d: 'Chains start at ×3.' },
  diag:    { el: 'fire', n: 'Jumping flames', tier: 1, d: 'Fire spreads diagonally too.' },
  double:  { el: 'zap', n: 'Twice in one place', tier: 2, d: 'Lightning does 1 more damage.' },
  tide:    { n: 'Rising tide', tier: 1, d: 'Every turn, the 4 lowest dry buildings are flooded, and what’s flooded takes 1 more damage.' },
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
  slow:    { n: 'Red tape', tier: 1, d: 'The island builds no protection on its first two turns.' },
  // blessings only one god can get, learnt at levels 4, 7 and 9
  jump:    { own: 'storm', n: 'Long reach', tier: 2, d: 'Your lightning jumps on to 2 more buildings.' },
  front:   { own: 'storm', n: 'Storm front', tier: 2, d: 'Every turn, 5 random buildings are charged.' },
  rods:    { own: 'storm', n: 'Bent rods', tier: 3, d: 'Lightning rods don’t work. Lightning hits what carries one for 2 more.' },
  brine:   { own: 'tide', n: 'Salt water', tier: 2, d: 'After every turn, water hits for 1 more.' },
  spout_:  { own: 'tide', n: 'High water', tier: 2, d: 'Every island starts with 8 more flooded tiles.' },
  wreck:   { own: 'tide', n: 'Undercurrent', tier: 3, d: 'The current carries everything 1 tile further.' },
  pitch:   { own: 'furnace', n: 'Tar roads', tier: 2, d: 'Every turn starts with oil on 8 tiles.' },
  blast:   { own: 'furnace', n: 'Round blasts', tier: 2, d: 'Explosions reach the corners too.' },
  cinder:  { own: 'furnace', n: 'Cinders', tier: 3, d: 'Half of your heat stays for the next turn.' },
  bitter:  { own: 'winter', n: 'Bitter cold', tier: 2, d: 'After every turn, ice hits for 1 more.' },
  first_:  { own: 'winter', n: 'First snow', tier: 2, d: 'Every island starts with 8 frozen tiles.' },
  black:   { own: 'winter', n: 'Black ice', tier: 3, d: 'Ice creeps 6 tiles further after every turn.' },
  pock:    { own: 'trick', n: 'Deep pockets', tier: 2, d: 'Stolen cards come strengthened.' },
  luck:    { own: 'trick', n: 'Beginner’s luck', tier: 2, d: 'Every 3rd kind you play in a turn gives 1 wrath.' },
  aces:    { own: 'trick', n: 'Aces up the sleeve', tier: 3, d: 'Every turn starts with 2 kinds already played.' },
  stones:  { own: 'gale', n: 'Skipping stones', tier: 2, d: 'Buildings that land in the sea are worth double.' },
  glide:   { own: 'gale', n: 'Long flight', tier: 2, d: 'Thrown buildings hit 1 harder for every tile they fly.' },
  head:    { own: 'gale', n: 'Headwind', tier: 3, d: 'Wind hits for 1 more.' },
  apet:    { own: 'beast', n: 'Big appetite', tier: 2, d: 'Everything the beast brings down feeds it twice as much.' },
  legs:    { own: 'beast', n: 'Long legs', tier: 2, d: 'The beast takes 2 steps after a card instead of 1.' },
  shock_:  { own: 'beast', n: 'Heavy feet', tier: 3, d: 'Every stomp also hits the 4 tiles around it for 1.' },
  tidal:   { own: 'void', n: 'Tidal forces', tier: 2, d: 'What bumps while being pulled is hit for 1 more.' },
  mass:    { own: 'void', n: 'More mass', tier: 2, d: 'The black hole reaches 1 tile further.' },
  debris:  { own: 'void', n: 'Debris', tier: 3, d: 'What the black hole swallows counts three times in a chain.' },
  reson:   { own: 'choir', n: 'Resonance', tier: 2, d: 'Where the voices of two singers meet, they hit 1 harder.' },
  ovat:    { own: 'choir', n: 'Perfect pitch', tier: 2, d: 'Every sound starts its chain 3 higher.' },
  canon:   { own: 'choir', n: 'Canon', tier: 3, d: 'After every turn, your singers sing once more.' },
  old:     { own: 'grave', n: 'Old graves', tier: 2, d: 'Every island starts with 5 ghosts.' },
  linger:  { own: 'grave', n: 'No rest', tier: 2, d: 'One in three ghosts stays after it attacks.' },
  rest:    { own: 'grave', n: 'Cold hands', tier: 3, d: 'Ghosts hit for 1 more.' },
  nectar:  { own: 'hive', n: 'Flower fields', tier: 2, d: 'Every island starts with honey on 8 tiles.' },
  comb:    { own: 'hive', n: 'Second home', tier: 2, d: 'Every island starts with one more nest.' },
  scout:   { own: 'hive', n: 'Scouts', tier: 3, d: 'Your bees fly on up to 4 tiles away.' },
  basalt:  { own: 'mount', n: 'Thin lava', tier: 2, d: 'Lava runs 2 tiles further.' },
  twin:    { own: 'mount', n: 'Twin peaks', tier: 2, d: 'Every island starts with a second volcano.' },
  magma:   { own: 'mount', n: 'Hot heart', tier: 3, d: 'Lava also hits the buildings next to it for 1.' },
  usury:   { own: 'debt', n: 'Compound interest', tier: 2, d: 'Debts grow by 2 after every turn instead of 1.' },
  heirs:   { own: 'debt', n: 'Heirs', tier: 2, d: 'When a building in debt falls, the nearest one owes 2 more.' },
  seize:   { own: 'debt', n: 'Seized goods', tier: 3, d: 'What falls while paying is worth twice as much.' },
  found:   { own: 'arch', n: 'Foundations', tier: 2, d: 'Every island starts with 5 of your towers.' },
  marble:  { own: 'arch', n: 'Marble', tier: 2, d: 'Your towers are worth $80k each.' },
  steep:   { own: 'arch', n: 'Steep streets', tier: 3, d: 'What topples falls 1 tile further.' },
  pairs:   { own: 'mirr', n: 'Twins', tier: 2, d: 'Every island starts with 6 more matching pairs.' },
  match:   { own: 'mirr', n: 'Sympathy', tier: 2, d: 'When a building falls, the same kind opposite is hit for 2.' },
  first4:  { own: 'mirr', n: 'Endless mirror', tier: 3, d: 'Your first card of every turn happens in 4 places.' },
  boil:    { own: 'fury', n: 'Boiling point', tier: 2, d: 'Your fist always hits 1 harder.' },
  simmer:  { own: 'fury', n: 'Slow boil', tier: 2, d: 'When your turn ends, everything that’s damaged gives 1 rage before your fist comes down.' },
  fuse:    { own: 'fury', n: 'Short fuse', tier: 3, d: 'Every card you play gives 1 rage, too.' },
  eider:   { own: 'sleep', n: 'Eiderdown', tier: 2, d: 'Every island starts with 2 more wrath.' },
  dayoff:  { own: 'sleep', n: 'Day of rest', tier: 2, d: 'A turn without playing a card gives 2 more wrath for the next.' },
  snorer:  { own: 'sleep', n: 'Snoring', tier: 3, d: 'After every turn, sleeping buildings lose 1.' },
  wound:   { own: 'clock', n: 'Wound up', tier: 2, d: 'Time bombs hit 1 harder.' },
  cuckoo:  { own: 'clock', n: 'Cuckoo clock', tier: 2, d: 'Every island starts with 4 time bombs.' },
  dejavu:  { own: 'clock', n: 'Déjà vu', tier: 3, d: 'Your first 2 cards happen again after your turn.' },
  halo:    { own: 'idol', n: 'Holier than thou', tier: 2, d: 'Judgement hits 1 harder if a building breaks 2 laws or more.' },
  vault:   { own: 'idol', n: 'Room for one more', tier: 2, d: 'Your tablet holds a 4th law.' },
  grace:   { own: 'idol', n: 'By the book', tier: 3, d: 'Your chains start 2 higher for every law on your tablet.' },
  longer:  { own: 'snake', n: 'Long tail', tier: 2, d: 'The Serpent starts every island 4 tiles longer.' },
  tighter: { own: 'snake', n: 'Tight grip', tier: 2, d: 'What it cuts off is crushed 1 harder.' },
  coldb:   { own: 'snake', n: 'Restless', tier: 3, d: 'After every turn it slides 3 tiles on, to the nearest building.' }
};
Object.assign(Q, {
  bumpy:   { own: 'kid', n: 'Bumper cars', tier: 2, d: 'When you tilt, buildings that bump without joining are hit for 1.' },
  spurt:   { own: 'kid', n: 'Growing up', tier: 2, d: 'Every 3rd time buildings are joined gives 1 wrath.' },
  favt:    { own: 'kid', n: 'Favourite toy', tier: 3, d: 'Buildings joined from 3 or more are worth twice as much.' },
  setst:   { own: 'mason', n: 'Set in stone', tier: 2, d: 'Every island starts with 6 more slabs.' },
  mark:    { own: 'mason', n: 'Mason’s mark', tier: 2, d: 'Every row or column you fill gives 1 wrath.' },
  grout:   { own: 'mason', n: 'Close enough', tier: 3, d: 'A row or column may have one gap.' },
  circle:  { own: 'fate', n: 'Back to one', tier: 2, d: 'After a 6, a 1 fits too.' },
  countd:  { own: 'fate', n: 'Countdown', tier: 2, d: 'The number just below fits too.' },
  roll_:   { own: 'fate', n: 'On a roll', tier: 3, d: 'Every step of a streak starts chains 4 higher instead of 3.' },
  mulch:   { own: 'root', n: 'Mulch', tier: 2, d: 'The roots grow to 2 more tiles after every turn.' },
  peren:   { own: 'root', n: 'Perennial', tier: 2, d: 'Every island starts with roots on 6 more tiles.' },
  strang:  { own: 'root', n: 'Strangler', tier: 3, d: 'Roots on 3 sides are enough to pull something under.' },
  lunar1:  { own: 'luna', n: 'Moonlit', tier: 2, d: 'Chains start 2 higher at a half moon, and 4 higher at a full moon.' },
  lunar3:  { own: 'luna', n: 'Moonstruck', tier: 2, d: 'A turn that begins with a full moon has 1 more wrath.' },
  lunar2:  { own: 'luna', n: 'Harvest moon', tier: 3, d: 'At a full moon, buildings are worth twice as much.' },
  claws:   { own: 'cat', n: 'Sharp claws', tier: 2, d: 'What you push is also hit for 1.' },
  curious: { own: 'cat', n: 'Always hungry', tier: 2, d: 'Every 4th building that falls off the edge gives 1 wrath.' },
  gravity_:{ own: 'cat', n: 'Long way down', tier: 3, d: 'Falling off the edge pays 5 times as much instead of 3.' },
  beta:    { own: 'glitch', n: 'Beta version', tier: 2, d: 'Cards that change come back strengthened.' },
  memleak: { own: 'glitch', n: 'Memory leak', tier: 2, d: 'Draw 1 more card every turn.' },
  easter:  { own: 'glitch', n: 'Easter egg', tier: 3, d: 'Every 3rd card you play in a turn happens twice.' },
  extrab:  { own: 'pin', n: 'Extra ball', tier: 2, d: 'The first ball that leaves the island each turn comes back in on the other side.' },
  rubberb: { own: 'pin', n: 'Rubber bumpers', tier: 2, d: 'Bumpers add 5 to the chain instead of 3.' },
  hisc:    { own: 'pin', n: 'High score', tier: 3, d: 'Balls hit 1 harder after every 3 things they touch.' },
  sauce:   { own: 'cook', n: 'Secret sauce', tier: 2, d: 'The first dish in every chain adds 4 to it.' },
  bigp:    { own: 'cook', n: 'Big portions', tier: 2, d: 'Every dish reaches 1 more building.' },
  star3:   { own: 'cook', n: 'Three stars', tier: 3, d: 'Leftovers also hit the 2 nearest buildings for 1.' },
  sleeprs: { own: 'rail', n: 'Railway sleepers', tier: 2, d: 'Every island starts with 5 more tiles of track.' },
  dining:  { own: 'rail', n: 'Dining car', tier: 2, d: 'The train starts its chains 4 higher.' },
  ringl:   { own: 'rail', n: 'Ring line', tier: 3, d: 'On a closed loop, the train goes round 4 times instead of 2.' },
  openg:   { own: 'chess', n: 'Opening book', tier: 2, d: 'A rook is waiting on every island, too.' },
  endg:    { own: 'chess', n: 'Endgame', tier: 2, d: 'Whenever a piece takes something, the chain goes up by 1 more.' },
  enpas:   { own: 'chess', n: 'En passant', tier: 3, d: 'Where a piece takes something, the 4 tiles next to it are hit for 1.' },
  primer:  { own: 'paint', n: 'Primer', tier: 2, d: '10 random tiles are already painted on every island.' },
  glossp:  { own: 'paint', n: 'Gloss paint', tier: 2, d: 'Mixed colours hit 1 harder.' },
  runnyp:  { own: 'paint', n: 'Thin paint', tier: 3, d: 'After every turn, paint runs 3 tiles far instead of 2.' },
  fresh_:  { own: 'flake', n: 'Fresh snow', tier: 2, d: 'Every island starts with snow on 12 tiles.' },
  snowpl:  { own: 'flake', n: 'Snowplough', tier: 2, d: 'The ball also hits what’s beside its way for 1.' },
  compc:   { own: 'flake', n: 'Hard as ice', tier: 3, d: 'The ball hits 1 harder for every 3 things stuck to it, not 5.' },
  kinderg: { own: 'germ', n: 'Kindergarten', tier: 2, d: '4 buildings on every island are already sick.' },
  airb:    { own: 'germ', n: 'Draughty houses', tier: 2, d: 'The cold jumps on to 1 more building after every card.' },
  mutat:   { own: 'germ', n: 'Stubborn cold', tier: 3, d: 'Every symptom counts twice.' },
  notch:   { own: 'gun', n: 'Notches', tier: 2, d: 'Every shot since the last reload starts your chains 3 higher, not 2.' },
  barrel:  { own: 'gun', n: 'Long barrel', tier: 2, d: 'Bullets hit 1 harder.' },
  spurs:   { own: 'gun', n: 'Spurs', tier: 3, d: 'Every 6th bullet gives 1 wrath and draws a card.' },
  steadyh: { own: 'sam', n: 'Follow through', tier: 2, d: 'His cuts don’t stop where he does. They go on all the way to the shore.' },
  calmm:   { own: 'sam', n: 'Calm mind', tier: 2, d: 'His first dash of every turn costs nothing.' },
  bloss:   { own: 'sam', n: 'Cherry blossoms', tier: 3, d: 'What’s been cut by two different cards falls, however tough it is.' },
  // strong, and cursed. Only the merchant ship sells these
  bloodm:  { own: 'sea', n: 'Blood moon', tier: 3, d: 'Chains start 4 higher.', curse: 'You draw 1 card less.' },
  crown:   { own: 'sea', n: 'Heavy crown', tier: 3, d: '1 more wrath every turn.', curse: 'Islands need 20% more damage.' },
  hourg:   { own: 'sea', n: 'Broken bones', tier: 3, d: 'Every hit is 1 harder.', curse: 'The temple costs 3 more.' },
  deviln:  { own: 'sea', n: 'Loan shark', tier: 3, d: 'Draw 2 more cards every turn.', curse: 'You lose 3 faith after every island.' },
  greed:   { own: 'sea', n: 'Greed', tier: 3, d: 'Every chain pays 30% more.', curse: 'The island protects 2 more buildings every turn.' },
  salt_:   { own: 'sea', n: 'Salted earth', tier: 3, d: 'Only half as much is rebuilt.', curse: 'Turns you have left give no faith.' },
  hill_:   { n: 'High ground', tier: 1, d: 'Buildings on hills count twice in a chain.' },
  lonely:  { n: 'Out on its own', tier: 1, d: 'A building with nothing next to it is worth 3 times as much.' },
  goldh:   { n: 'Golden hour', tier: 1, d: 'Every turn, a building turns to gold. It’s worth 4 times as much.' },
  half_:   { n: 'Halfway there', tier: 1, d: 'Once you’ve done half of the damage an island needs, chains start at ×5.' },
  shoddy:  { n: 'Shoddy work', tier: 1, d: 'Whatever the island rebuilds falls to any hit.' },
  petr_:   { n: 'Cheap petrol', tier: 1, d: 'Every island starts with 3 more petrol stations.' },
  zoo_:    { n: 'Field trip', tier: 1, d: 'Every island starts with 2 more zoos. What’s inside runs downwind when they fall.' },
  haggle:  { n: 'Haggling', tier: 1, d: 'The first thing you buy in every temple costs half.' },
  after_:  { n: 'Aftershock', tier: 1, d: 'After every turn, 3 random buildings are hit for 1.' },
  freeb:   { n: 'Freebie', tier: 1, d: 'The first card each turn that costs nothing draws another one.' },
  coast_:  { n: 'Beachfront', tier: 2, d: 'Buildings on the edge of the island are worth twice as much.' },
  bankh:   { n: 'Bank holiday', tier: 2, d: 'Every bank you bring down gives 2 faith.' },
  prayed:  { n: 'Answered prayers', tier: 2, d: 'Every church you bring down gives 1 wrath.' },
  record:  { n: 'Record breaker', tier: 2, d: 'A chain that’s longer than every one before it on the island pays double.' },
  pract:   { n: 'Practice', tier: 2, d: 'A card hits 1 harder if you’ve already played the same one this turn.' },
  rainy:   { not: 'sleep', n: 'Rainy day', tier: 2, d: 'Up to 2 wrath you don’t use is kept for the next turn.' },
  momen:   { n: 'Momentum', tier: 2, d: 'Every card you play makes the next chain in that turn start 1 higher.' },
  wgift:   { n: 'Welcome gift', tier: 2, d: 'Every island starts with one more card, from another god. It’s strengthened, free, and gone after the turn.' },
  nohide:  { n: 'Nowhere to hide', tier: 2, d: 'The last 8 buildings on an island are worth 3 times as much.' },
  temper_: { n: 'Short temper', tier: 2, d: 'Your huge move charges a third faster.' },
  crit_:   { n: 'Critical mass', tier: 3, d: 'When a chain reaches ×20, everything left on the island is hit for 1.' },
  encore:  { n: 'Second act', tier: 3, d: 'Your huge move works twice on every island, once it’s charged again.' },
  lucky7:  { n: 'Lucky seven', tier: 1, d: 'Every 7th building in a chain is worth 5 times as much.' },
  finale:  { n: 'Grand finale', tier: 2, d: 'The last building of every chain pays 3 times.' },
  lightt:  { n: 'Light touch', tier: 1, d: 'Cards that cost nothing start their chains at ×4.' },
  heavyh:  { n: 'Heavy hand', tier: 2, d: 'Cards that cost 2 or more hit 1 harder.' },
  slowb:   { n: 'Slow burn', tier: 1, d: 'For every turn that has passed on an island, chains start 2 higher.' },
  early:   { n: 'Early bird', tier: 1, d: '6 more faith for an island destroyed in the first turn.' },
  packb:   { n: 'Packed bags', tier: 2, d: 'For every 5 cards in your deck, chains start 1 higher.' },
  compa:   { n: 'Good company', tier: 2, d: 'For every 2 blessings you have, chains start 1 higher.' },
  sharp:   { n: 'Sharpened', tier: 2, d: 'Strengthened cards hit 1 harder.' },
  norep:   { n: 'No repairs', tier: 1, d: 'Damaged buildings don’t mend after a turn.' },
  rattle:  { n: 'Rattle', tier: 3, d: 'Every 4th building in a chain hits the 4 around it for 1.' },
  breath_: { n: 'Fresh start', tier: 1, d: 'The first time your hand is empty in a turn, draw 2.' },
  change:  { n: 'Loose change', tier: 1, d: '1 faith for every 25 buildings you bring down.' },
  overt:   { n: 'Overtime', tier: 1, d: 'On the last turn before launch: 2 more wrath and 2 more cards.' }
});
Object.assign(Q, {
  flow:    { el: 'wet', n: 'Rapids', tier: 1, d: 'Water does 1 damage to whatever it floods.' },
  snow:    { n: 'Snowball effect', tier: 2, d: 'From ×15 on, every building adds 2 to the chain.' },
  eleven:  { n: 'Eleventh hour', tier: 1, d: 'On the last turn before launch, chains start at ×8.' },
  last1:   { n: 'Final word', tier: 1, d: 'The last card in your hand pays double.' },
  plate:   { n: 'Collection plate', tier: 1, d: '3 more faith after every island.' },
  sky:     { n: 'Skyline', tier: 2, d: 'Tall buildings count twice in a chain.' },
  cold:    { n: 'Frosty mornings', tier: 1, d: 'Every turn starts with 4 buildings frozen.' },
  leak:    { el: 'fire', n: 'Leaky pipes', tier: 1, d: 'Every turn starts with oil on 4 tiles.' },
  pat:     { n: 'Patience', tier: 2, d: 'Keep the cards you don’t play. Draw 1 fewer.' },
  twice:   { n: 'Second coming', tier: 3, d: 'The first card you play on each island happens twice.' }
});
const TWINS = require('./twins.js'); Object.assign(Q, TWINS.Q);          // the ones of the Earth and of the Moon
/* ---- gods: a starting deck and one rule each ---- */
const GOD = {
  storm:   { n: 'The Storm', d: 'Lightning jumps on to 3 more buildings, and whatever survives stays charged. Strike something charged, and all of it is struck at once, 1 harder for every 5.', deck: 'bolt bolt bolt bolt fork fork statik induc volta rain', own: 'bolt rain', learn: 'ball wire cloud thun shortc' },
  tide:    { n: 'The Tide', d: 'Water never dries. After every turn it hits what stands in it for 1. Where it runs all the way to the sea, the current carries buildings 2 tiles along and washes them out.', deck: 'rain rain rain wave wave river river river spring flick', own: 'rain wave', learn: 'geyser pool whale flots deep' },
  trick:   { n: 'The Trickster', d: 'Swaps buildings around, and steals cards from other gods. Every different kind of card you play in a turn starts your chains 1 higher.', deck: 'swit swit swit prankc prankc wildc bolt ember gust locust', own: '', learn: 'rigg shelg midas dice swind' },
  gale:    { n: 'The Gale', d: 'Wind throws buildings. They fly until they hit something, or land in the sea.', deck: 'gust gust gust gust squall squall squall tornado turn flick', own: 'gust tornado turn', learn: 'updraft lull kite jet hurr' },
  beast:   { n: 'The Beast', d: 'A monster walks the island. After every card that costs wrath it takes a step and stomps. It gets stronger as it eats.', deck: 'call call call call feast feast tail tail tail flick', own: '', learn: 'grow breath roar leap ramp' },
  void:    { n: 'The Void', d: 'A black hole hangs over the island. After every turn it swallows everything next to it.', deck: 'tug tug tug tug dense dense dense sink flick flick', own: 'sink', learn: 'float crush horizon flip moon' },
  choir:   { n: 'The Choir', d: 'Its singers hover over the island, and join in with every sound you make.', deck: 'sopr alto alto bassv singc singc singc toll toll refr', own: '', learn: 'solo duet shock high bass' },
  grave:   { n: 'The Grave', d: 'Every building that falls leaves a ghost, unless a ghost did it. After every turn, each ghost attacks the nearest building.', deck: 'poss poss poss poss bane bane wake wake haunt haunt', own: '', learn: 'rot split reap seanc army' },
  hive:    { n: 'The Hive', d: 'Your swarm stays with you for the whole run and splits up to attack. What it brings down leaves honey, and honey hatches more bees.', deck: 'swarm swarm swarm swarm nest nest hatch hatch drone drone', own: '', learn: 'pot scat waggle dive jelly' },
  furnace: { n: 'The Furnace', d: 'Everything that burns makes your fire hotter for this turn. At 10 heat it’s red hot and hits 1 harder. At 20 it’s white hot: 1 harder again, and it burns through brick and steel.', deck: 'ember ember ember ember oil oil stoke stoke bellw turn', own: 'ember oil meteor volcano', learn: 'dry seep kiln stars nova' },
  winter:  { n: 'Old Winter', d: 'Ice never melts, and it creeps further after every turn.', deck: 'frost frost frost frost spike spike spike hail hail flick', own: 'frost hail', learn: 'glac deepf bliz bigice snap' },
  debt:    { n: 'The Collector', d: 'You put buildings in debt. After every turn they owe 1 more, until you make them all pay at once.', deck: 'bill bill bill bill loan loan loan dun dun dun', own: '', learn: 'share tax rate bailiff crash' },
  arch:    { n: 'The Architect', d: 'Every island starts with 3 of your own towers, and you can put up more. What you topple falls 1 tile further.', deck: 'spire spire spire shove shove shove row row flick turn', own: 'turn', learn: 'floor plan wreckb shaky domino' },
  mirr:    { n: 'The Mirror', d: 'Everything you do to a tile also happens on the opposite side of the island. What falls over there pays, but doesn’t make the chain longer.', deck: 'glint glint shard shard refl refl crackm crackm crackm hail', own: '', learn: 'ray fold kal burnm seven' },
  mount:   { n: 'The Mountain', d: 'Every island starts with a volcano. Your lava does 2 more damage and starts its chains 2 higher.', deck: 'erupt erupt erupt flick flick sink sink sink hail meteor', own: 'sink meteor volcano', learn: 'fume heave slide bomb pyro' },
  fury:    { n: 'The Fury', d: 'Whatever survives a hit makes it angrier. After your turn its fist comes down: on 1 building for every 2 rage, for 2, and 1 harder for every 10 rage.', deck: 'jab jab jab jab slash slash slash temper temper pound', own: 'flick', learn: 'scar countt wallop grit blind' },
  sleep:   { n: 'The Sleeper', d: 'Wrath and cards you don’t use stay for the next turn.', deck: 'nightm nightm nightm lulla lulla lulla inhale inhale flick flick', own: '', learn: 'terror walks daydr lights wakeup' },
  clock:   { n: 'The Clock', d: 'The first card you play every turn happens again after your turn.', deck: 'tbomb tbomb tbomb tbomb tbomb tock tock rewind flick flick', own: '', learn: 'hours slowm ffwd minef midn' },
  idol:    { n: 'The Idol', d: 'Lays down laws. After every turn, whatever breaks them is hit.', deck: 'lwood lcrowd lshore smite smite smite smite accuse judgem flick', own: '', learn: 'zeal ltwin lguard lrich sinc' },
  snake:   { n: 'The Serpent', d: 'Its body lies across the island. What it cuts off from the rest is crushed for 3 after every move. It grows as it eats.', deck: 'slith slith slith slith slith coil coil fangb fangb flick', own: '', learn: 'moult squee venomc dash ouro' },
  kid:     { n: 'The Child', d: 'Slides buildings around like toys. Two of a kind that meet become one: worth both together and half as much again, and both count in the chain.', deck: 'tilt tilt tilt tilt smash smash smash scoot scoot crayon', own: '', learn: 'stackb copyc globe tantr tidy' },
  mason:   { n: 'The Mason', d: 'Drops stone pieces. Tap one again to turn it. Fill a whole row or column and everything on it is crushed. Filling several at once pays far more.', deck: 'plank plank brick post post ell jay zig zag pebb', own: '', learn: 'mortar settle crossb weight rainst monol' },
  fate:    { n: 'The Dealer', d: 'Every card you draw has a number. Play the same number again or the next one up to keep a streak going. Every step starts chains 3 higher.', deck: 'numb numb numb numb hicard hicard hicard acec loadd redeal', own: '', learn: 'pairc cutd straig flushc royal' },
  root:    { n: 'The Garden', d: 'Its roots grow to 4 more tiles after every turn. What stands on roots with roots on all 4 sides is pulled under.', deck: 'seedl seedl seedl seedl runner runner runner goodr flyt flyt', own: '', learn: 'thorns pollen harv burno oak' },
  luna:    { n: 'The Moon', secret: 1, d: 'It changes every turn: new, half, full. At a half moon your cards hit 1 harder. At a full moon they do that and happen twice.', deck: 'moonb moonb moonb moonb darks darks restl restl wax howl', own: '', learn: 'silver springt longn wolves moonf' },
  cat:     { n: 'The Cat', secret: 1, d: 'Pushes buildings around. What falls off the edge of the island is worth 3 times as much.', deck: 'swat swat swat swat pounce pounce hairb hairb yarn curio', own: '', learn: 'knead naps zoom lives tablec' },
  glitch:  { n: 'The Glitch', secret: 1, d: 'Every card you play turns into a different one for the rest of the run. It can be any card in the game.', deck: 'pixel pixel pixel pixel infl infl infl lag patchn delrow', own: '', learn: 'ctrlc overfl nullp swapx crashx' },
  pin:     { n: 'The Bouncer', secret: 1, d: 'Shoots balls that roll on over what falls and turn at what’s still standing. Every island starts with 5 bumpers, and each bumper a ball touches adds 3 to the chain.', deck: 'pinb pinb pinb pinb lspin lspin bump bump bump bowl', own: '', learn: 'plung tablep multib sling jackp' },
  cook:    { n: 'The Cook', secret: 1, d: 'Everything that falls goes into its pot. Three things make a dish, and which one depends on what’s in it: wood, brick or steel.', deck: 'chop chop chop fpan fpan fpan taste taste soup tipp', own: '', learn: 'spicy spoon takea bakeo banq' },
  rail:    { n: 'The Conductor', secret: 1, d: 'Lays track that stays. After every turn the train runs along it and hits everything on the way for 2. Every 15 buildings give it a wagon for good, and every wagon starts its chains 1 higher.', deck: 'track track track track aboard aboard derail derail coal whist', own: '', learn: 'goods steamc tunnelc express runaw' },
  chess:   { n: 'The Grandmaster', secret: 1, d: 'Its chess pieces stand on the island. They move like in chess, and hit what they land on for 3. After every turn, each of them takes something.', deck: 'movec movec movec movec checkc checkc pawnc pawnc knightc bishopc', own: '', learn: 'tempo gambit promo attackc queenc' },
  paint:   { n: 'The Painter', secret: 1, d: 'Paints the island and sets it off. It hits for 2 for every colour that’s mixed in, and the chain starts higher the bigger the patch is. After every turn, the paint runs downwind.', deck: 'redp redp bluep bluep yellp yellp popc popc popc bucket', own: '', learn: 'varnish wetp stripes exhib monoc' },
  flake:   { n: 'The Snowball', secret: 1, d: 'Rolls a ball over the island. For every 5 things that stick to it, it hits 1 harder and its chains start 1 higher. After every turn it rolls on by itself.', deck: 'pushb pushb pushb pushb kickb kickb packs packs curlb hopb', own: '', learn: 'snowf downh rockc burst roundt' },
  germ:    { n: 'The Sneeze', secret: 1, d: 'Gives buildings a cold. It jumps on to one more after every card, and after every turn it hits everyone sick for 1.', deck: 'sneezec sneezec sneezec achoo achoo achoo cough fever runnyn flick', own: '', learn: 'shakeh sickd chills superb flu' },
  gun:     { n: 'The Gunslinger', d: 'Has a revolver with 6 bullets. They fly on over whatever falls. Each one starts its chain 2 higher than the last, and the 6th hits for 6. Once it’s empty, it’s reloaded after the turn.', deck: 'gshot gshot gshot gshot gtwo gtwo gric gfire gload gload', own: '', learn: 'gspin gsilv gblast gfan gnoon' },
  sam:     { n: 'The Samurai', d: 'Runs across the island and cuts everything on the way. Nothing falls until he sheathes his sword. Then all of it comes down in one chain, which starts 2 higher for every stroke he’s made. He does that at the end of your turn, or whenever you like.', deck: 'scut scut scut scut sround sround sbreath sbreath sharpn sdeep', own: '', learn: 'shome siaido swounds sheavy snine' }
};
panEach((g, o) => { for (const k in o.rel) Q[k] = { own: g, ...o.rel[k] }; });
const OLDGODS = ['storm', 'tide', 'trick', 'furnace', 'winter', 'mount'];
/* ---- what opens up, in order. The count is buildings brought down over all runs, so a lost run counts too ---- */
// the four elements are open from the start. The others join you once you've done what they ask
panEach((g, o) => { GOD[g] = { n: o.n, d: o.d, deck: o.deck, own: '', learn: o.learn, ...(o.secret && { secret: 1 }) }; });
// what it is in one line. The exact rules (how) are there to be looked up during a run
const BRIEF = {
  storm: 'Charges the island with lightning, then lets it all go at once.',
  tide: 'Floods the island, and the current washes buildings out to sea.',
  trick: 'Swaps buildings around and steals cards from other gods.',
  gale: 'Blows buildings all over the island.',
  beast: 'A monster that stomps around and grows as it eats.',
  void: 'A black hole that swallows everything near it.',
  choir: 'Sings buildings to pieces.',
  grave: 'Everything that falls comes back as a ghost on your side.',
  hive: 'A swarm of bees that grows over the whole run.',
  furnace: 'The more it burns, the hotter it gets, until even steel melts.',
  winter: 'Freezes the island, then shatters it.',
  debt: 'Puts buildings in debt, then makes them all pay at once.',
  arch: 'Builds towers and topples them onto everything else.',
  mirr: 'Does everything twice: here, and on the opposite side.',
  mount: 'Has a volcano that pours lava over the island.',
  fury: 'Gets angrier with every hit. The angrier it is, the bigger its fist.',
  sleep: 'Saves up wrath and cards for one big turn.',
  clock: 'Repeats the first thing it does every turn.',
  idol: 'Lays down laws, and punishes whoever breaks them.',
  snake: 'A long body that crushes whatever it cuts off.',
  kid: 'Slides buildings together until they merge.',
  mason: 'Drops stone pieces and fills whole rows with them.',
  fate: 'Rolls numbers and builds up lucky streaks.',
  root: 'Grows roots that pull buildings under.',
  luna: 'Gets stronger and weaker with the moon.',
  cat: 'Pushes things off the edge.',
  glitch: 'Its cards turn into something else every time.',
  pin: 'Shoots balls that bounce through the island.',
  cook: 'Throws everything that falls into a pot and cooks with it.',
  rail: 'Lays track for a train that gets longer and longer.',
  chess: 'Moves chess pieces that take whatever they land on.',
  paint: 'Covers the island in paint, then sets it off.',
  flake: 'Rolls a snowball that gets bigger and bigger.',
  germ: 'Gives buildings a cold that spreads by itself.',
  gun: 'Shoots a revolver. The sixth bullet hits hardest.',
  sam: 'Cuts now. It all falls when he puts his sword away.',
  sun: 'Sends a ray of light around the island with mirrors.',
  ufo: 'Takes buildings on board and drops them on others.',
  fish: 'Hooks buildings and reels them into the sea.',
  crane: 'Swings a wrecking ball that gets faster and faster.',
  pump: 'Pumps buildings up until they pop.',
  gem: 'Lines up gems that shatter over the island.',
  dig: 'Digs for gas and blows it up.',
  fold: 'Folds the island like a sheet of paper.',
  photo: 'Takes photos of ruins and makes them come true elsewhere.',
  egg: 'Raises little monsters that merge and bite.',
  drake: 'Hoards buildings. The bigger the hoard, the hotter its fire.',
  hermit: 'Only has five cards, but gets better at them every time.',
  alch: 'Turns buildings into gold, which breaks at a touch.',
  mayor: 'Builds his own town, and it pushes everyone else out.',
  vamp: 'Pays with blood, and turns buildings into bats.',
  pulse: 'A heart that beats with every card, and hits along its veins.',
  cult: 'Gives up cards to feed something under the island.',
  sweep: 'Runs over the rooftops, and drops soot on them.',
  actor: 'Plays a different god every turn.'
}; for (const g in BRIEF) { GOD[g].how = GOD[g].d; GOD[g].d = BRIEF[g]; }
const BASIC = ['storm', 'tide', 'furnace', 'winter'], QUEST = {
  grave: { k: 'lost', n: 1, d: 'Let a rocket get away.' },
  choir: { k: 'chain', n: 25, d: 'Reach a ×25 chain.' },
  gale:  { k: 'topple', n: 40, d: 'Topple 40 tall buildings.' },
  trick: { k: 'kinds', n: 4, d: 'Mix 4 kinds of damage in one chain, like fire, ice, lightning and wind.' },
  hive:  { k: 'fell', n: 25, d: 'Bring down 25 buildings with one card.' },
  beast: { k: 'zoo', n: 8, d: 'Break open 8 zoos. The Festival city and the Jungle have them.' },
  mount: { k: 'boss', n: 2, d: 'Destroy 2 boss islands in one run.' },
  void:  { k: 'empty', n: 1, d: 'Leave nothing standing on an island.' },
  debt:  { k: 'faith', n: 30, d: 'Have 30 faith at once.' },
  arch:  { k: 'dom', n: 6, d: 'Topple 6 tall buildings in one chain.' },
  mirr:  { k: 'gods', n: 6, d: 'Destroy an island with 6 different gods.' },
  // the hard ones
  fury:  { k: 'cards', n: 7, d: 'Play 7 cards in one turn.' },
  idol:  { k: 'faith', n: 100, d: 'Have 100 faith at once.' },
  sleep: { k: 'single', n: 3, d: 'Destroy 3 islands in a row with a single card each.' },
  clock: { k: 'full', n: 1, d: 'Destroy the first 12 islands in one run.' },
  snake: { k: 'chain', n: 70, d: 'Reach a ×70 chain.' },
  mason: { k: 'clean', n: 5, d: 'Leave nothing standing on 5 islands.' },
  kid:   { k: 'lvl', n: 4, d: 'Get a god to level 4.' },
  root:  { k: 'quick', n: 5, d: 'Destroy 5 islands in a row in the first turn.' },
  fate:  { k: 'end', n: 16, d: 'Reach island 16.' },
  gun:   { k: 'six', n: 6, d: 'Bring something down with 6 cards in a row. A card that brings nothing down starts you over.' },
  sam:   { k: 'duel', n: 1, d: 'Destroy a boss island with a single card.' },
  luna:  { k: 'hid1', n: 1, d: '???' }, cat: { k: 'hid2', n: 1, d: '???' }, glitch: { k: 'hid3', n: 1, d: '???' },
  pin:   { k: 'hid4', n: 1, d: '???' }, cook: { k: 'hid5', n: 1, d: '???' }, rail: { k: 'hid6', n: 1, d: '???' },
  chess: { k: 'hid7', n: 1, d: '???' }, paint: { k: 'hid8', n: 1, d: '???' }, flake: { k: 'hid9', n: 1, d: '???' }, germ: { k: 'hid10', n: 1, d: '???' }
};
// what they asked for before: whoever had done that keeps the god
const OLDQ = Object.fromEntries(Object.entries(QUEST).map(([g, q]) => [g, { k: q.k, n: g == 'gun' ? 6 : q.n }])); for (const g in PAN.QUESTS) QUEST[g] = PAN.QUESTS[g]; { const last = Object.entries(QUEST).filter(([, q]) => q.d == '???'); last.forEach(([g]) => delete QUEST[g]); panEach((g, o) => { if (o.quest.d != '???') QUEST[g] = o.quest; }); last.forEach(([g, q]) => { QUEST[g] = q; }); panEach((g, o) => { if (o.quest.d == '???') QUEST[g] = o.quest; }); }
// and what some of them asked for in the version after that
const OLDQ7 = { grave: { k: 'churches', n: 150 }, choir: { k: 'chord', n: 9 }, hive: { k: 'fell', n: 45 }, void: { k: 'empty2', n: 1 }, mirr: { k: 'pairs', n: 18 }, sleep: { k: 'single', n: 4 }, mason: { k: 'rows', n: 12 }, sam: { k: 'duel', n: 1 }, sun: { k: 'ray6', n: 40 }, ufo: { k: 'barns', n: 100 }, fish: { k: 'shore', n: 26 }, crane: { k: 'steel_', n: 24 }, gem: { k: 'same', n: 20 }, egg: { k: 'lvl4s', n: 4 }, drake: { k: 'banks', n: 90 } };
// and in the one before space was a place to go to
const OLDQ8 = { void: { k: 'swept', n: 5 }, mount: { k: 'hill', n: 500 }, sun: { k: 'beam_', n: 8 }, ufo: { k: 'circle', n: 2 }, drake: { k: 'prey', n: 6 }, pulse: { k: 'steady', n: 3 }, dig: { k: 'places', n: 7 } };
// every god has its own experience. Each level opens one more of its cards, later ones give a head start
// a won run is worth about 1,050 experience, a lost one about half that
const LEVELS = [0, 400, 1000, 1900, 3100, 4600, 6400, 8600, 11200, 14200], levelOf = xp => LEVELS.filter(n => xp >= n).length;
/* ---- head starts: what each god gets at levels 5, 8 and 10, always for the way it plays ---- */
const PERKS = {
  storm:   [{ d: 'Every island starts with 5 buildings charged.' }, { d: 'Static and one Lightning start strengthened.', up: 'statik bolt' }, { d: 'Lightning jumps on to 2 more buildings.' }],
  tide:    [{ d: 'Every island starts with its 6 lowest tiles flooded.' }, { d: 'Tidal wave and one Downpour start strengthened.', up: 'wave rain' }, { d: 'Whirlpool is in your deck from the start.', add: 'pool' }],
  trick:   [{ d: 'Start every run with a stolen card.' }, { d: 'Two Switcheroos start strengthened.', up: 'swit swit' }, { d: 'Choose from 4 disasters after every island, 2 of them stolen.' }],
  gale:    [{ d: 'On your first turn of every island, thrown buildings hit 1 harder.' }, { d: 'Two Gusts start strengthened.', up: 'gust gust' }, { d: 'Hurricane is in your deck from the start.', add: 'hurr' }],
  beast:   [{ d: 'The Beast starts every run half way to stomping harder.' }, { d: 'Two Come heres start strengthened.', up: 'call call' }, { d: 'The Beast stomps for 2 from the start of every run.' }],
  void:    [{ d: 'Every island starts with 6 buildings floating. They crash down after your first turn.' }, { d: 'Two Pulls start strengthened.', up: 'tug tug' }, { d: 'On your first turn of every island, the black hole reaches 1 tile further.' }],
  choir:   [{ d: 'An alto is already waiting on every island.' }, { d: 'Two Sings start strengthened.', up: 'singc singc' }, { d: 'The first sound on every island plays twice.' }],
  grave:   [{ d: 'Every island starts with 3 ghosts.' }, { d: 'Both Possesses start strengthened.', up: 'poss poss' }, { d: 'Every island starts with 6 ghosts.' }],
  hive:    [{ d: 'Start every run with 3 more bees.' }, { d: 'Every island starts with honey on 6 tiles.' }, { d: 'Start every run with 9 more bees.' }],
  furnace: [{ d: 'Every turn starts with oil on 6 tiles.' }, { d: 'Two Embers start strengthened.', up: 'ember ember' }, { d: 'Every island starts with 5 heat.' }],
  winter:  [{ d: 'Every island starts with 6 tiles frozen.' }, { d: 'Two Frosts start strengthened.', up: 'frost frost' }, { d: 'Every island starts with 14 tiles frozen.' }],
  debt:    [{ d: 'Every island starts with 6 buildings that owe you 2.' }, { d: 'Two Invoices start strengthened.', up: 'bill bill' }, { d: 'On every new island, 12 more buildings already owe you 1.' }],
  arch:    [{ d: 'Every island starts with 2 more of your towers.' }, { d: 'Two Shoves start strengthened.', up: 'shove shove' }, { d: 'Every island starts with 3 ordinary buildings one floor too tall.' }],
  mirr:    [{ d: 'Every island starts with 4 more matching pairs.' }, { d: 'Both Shards start strengthened.', up: 'shard shard' }, { d: 'On your first turn of every island, everything happens in 4 places.' }],
  mount:   [{ d: 'The lava of your first volcano runs 2 tiles further.' }, { d: 'Two Eruptions start strengthened.', up: 'erupt erupt' }, { d: 'Every island starts with a second, smaller volcano.' }],
  fury:    [{ d: 'Every island starts with 5 rage.' }, { d: 'Two Jabs start strengthened.', up: 'jab jab' }, { d: 'Draw 2 more cards on your first turn of every island.' }],
  sleep:   [{ d: 'Every island starts with 1 more wrath.' }, { d: 'Every island starts with 6 buildings asleep.' }, { d: 'Every island starts with 3 more wrath.' }],
  clock:   [{ d: 'Every island starts with 2 time bombs.' }, { d: 'Both Tick tocks start strengthened.', up: 'tock tock' }, { d: 'On boss islands, the rocket takes 1 turn longer.' }],
  idol:    [{ d: 'The first law you lay down on every island is free.' }, { d: 'Two Smites start strengthened.', up: 'smite smite' }, { d: 'Every island starts with a random law on your tablet.' }],
  snake:   [{ d: 'The Serpent starts every island 2 tiles longer.' }, { d: 'Two Slithers start strengthened.', up: 'slith slith' }, { d: 'The Serpent keeps half of what it grew on the island before.' }],
  kid:     [{ d: 'Every island starts with 3 buildings that are already joined.' }, { d: 'Two Tilts start strengthened.', up: 'tilt tilt' }, { d: 'The first Tilt of every turn is free.' }],
  mason:   [{ d: 'Every island starts with 4 more slabs.' }, { d: 'One Long piece and one Tee start strengthened.', up: 'plank post' }, { d: 'The first row or column you fill on every island gives 2 wrath.' }],
  fate:    [{ d: 'A second Ace is in your deck from the start.', add: 'acec' }, { d: 'Two Roll calls start strengthened.', up: 'numb numb' }, { d: 'Every turn starts with a streak of 1.' }],
  root:    [{ d: 'Every island starts with roots on 4 more tiles.' }, { d: 'Two Plants start strengthened.', up: 'seedl seedl' }, { d: 'The roots grow to 1 more tile after every turn.' }],
  luna:    [{ d: 'Every island starts with a half moon.' }, { d: 'Two Moonbeams start strengthened.', up: 'moonb moonb' }, { d: 'You draw 2 more cards at a full moon.' }],
  cat:     [{ d: 'The first Swat of every turn is free.' }, { d: 'Two Swats start strengthened.', up: 'swat swat' }, { d: 'Everything it pushes goes 1 tile further.' }],
  glitch:  [{ d: 'A second Lag is in your deck from the start.', add: 'lag' }, { d: 'Two Dead pixels start strengthened.', up: 'pixel pixel' }, { d: 'Every turn starts with a random free card.' }],
  pin:     [{ d: 'Every island starts with 2 more bumpers.' }, { d: 'Two Pinballs start strengthened.', up: 'pinb pinb' }, { d: 'Your balls can hit 4 more times.' }],
  cook:    [{ d: 'Every island starts with a brick and a piece of steel in the pot.' }, { d: 'Two Chops start strengthened.', up: 'chop chop' }, { d: 'The first dish of every turn is served twice.' }],
  rail:    [{ d: 'Every island starts with 2 more tiles of track.' }, { d: 'Two Lay tracks start strengthened.', up: 'track track' }, { d: 'The train gets a wagon for every 11 buildings, not 15.' }],
  chess:   [{ d: 'Every island starts with one more pawn.' }, { d: 'Two Moves start strengthened.', up: 'movec movec' }, { d: 'After every turn, each of your pieces takes up to 2 things, not 1.' }],
  paint:   [{ d: 'Every island starts with a red patch in the middle.' }, { d: 'Two Set it offs start strengthened.', up: 'popc popc' }, { d: 'The first patch you set off on every island keeps its paint.' }],
  flake:   [{ d: 'The ball starts every island with 3 things stuck to it.' }, { d: 'Two Pushes start strengthened.', up: 'pushb pushb' }, { d: 'The ball keeps a third of its size for the next island.' }],
  germ:    [{ d: 'Two buildings on every island are already sick.' }, { d: 'Two Sneezes start strengthened.', up: 'sneezec sneezec' }, { d: 'Every island starts with a fever.' }],
  gun:     [{ d: 'Every island starts with a silver bullet at the front.' }, { d: 'Two Shoots start strengthened.', up: 'gshot gshot' }, { d: 'The 6th bullet hits for 9.' }],
  sam:     [{ d: 'Every island starts with a cut from corner to corner.' }, { d: 'Two Dashes start strengthened.', up: 'scut scut' }, { d: 'When 10 or more buildings fall at once, your next turn starts with 1 more wrath.' }]
}, PERKAT = [5, 8, 10], perk = (S, n) => PERKAT[n] <= (S.lv ?? 0);
panEach((g, o) => { PERKS[g] = o.perks; });
const learnt = (g, lv) => GOD[g].learn.split(' ').slice(0, Math.max(0, lv - 1)), learnAt = k => C[k].own == 'fus' ? 0 : C[k].god ? GREAT[0] : C[k].own ? GOD[C[k].own].learn.split(' ').indexOf(k) + 2 : 0;          // 1: known from the start
const TRACK = ['rel:flow', 'city:airfield', 'rel:snow', 'card:vines', 'rel:eleven', 'city:science', 'rel:last1', 'rel:sky', 'city:mills', 'rel:plate', 'rel:cold', 'card:ecl', 'city:damtown', 'rel:pat', 'card:judge', 'rel:leak', 'rel:twice', 'city:spiral', 'rel:rattle', 'city:treasure', 'rel:compa', 'city:sinking', 'rel:finale', 'rel:petr_', 'rel:record', 'rel:nohide', 'rel:zoo_', 'rel:wgift', 'rel:crit_', 'rel:rainy', 'rel:encore'];
const need = i => Math.round(25 + 30 * i + 1.5 * i * i), NEW = new Set(TRACK.map(k => k.split(':')[1])), opened = down => TRACK.filter((_, i) => down >= need(i)).map(k => k.split(':')[1]);
const isOpen = (S, k) => !NEW.has(k) || !S.open || S.open.includes(k);
/* ---- cities ---- */
const LASTT = 6;           // the last harbour is one island in three parts, and this is how many turns there are for all of it
const CITY = {
  hamlet:   { n: 'Quiet valley', d: 'Cottages, barns and trees.', pool: { hut: 6, barn: 3, church: 1, tower: 1, house: 2 }, trees: 9, hills: 1 },
  oiltown:  { n: 'Oil town', d: 'Petrol stations and oil depots.', k: 1.1, pool: { hut: 3, house: 3, petrol: 3, depot: 2.5, flats: 1 }, trees: 4, hills: 1 },
  harbour:  { n: 'Harbour', d: 'Low ground and standing water.', pool: { hut: 3, house: 4, freezer: 1, tower: 1.5, church: 1, power: 1 }, trees: 3, wet: 9, hills: .5 },
  oldtown:  { n: 'Old town', d: 'Tall stone, close together.', k: 0.8, pool: { church: 3, flats: 4, house: 3, bank: 1, hut: 1 }, trees: 3, hills: 1.4 },
  festival: { n: 'Festival city', d: 'Fireworks and a zoo.', k: 0.75, pool: { works: 2.5, zoo: 1.6, hut: 4, house: 2, flats: 1, tower: 1 }, trees: 5, hills: 1 },
  grid:     { n: 'Power city', d: 'Steel and electricity.', k: 1.4, pool: { power: 2.4, office: 2.4, flats: 2, depot: 1, house: 2 }, trees: 2, hills: .6 },
  resort:   { n: 'Ski resort', d: 'Hills, ice and an ice cream factory.', pool: { hut: 4, freezer: 1.8, flats: 2, church: 1, works: .8, house: 1 }, trees: 7, ice: 9, hills: 2 },
  finance:  { n: 'Money quarter', d: 'Banks and office towers.', k: 1.35, pool: { bank: 2, office: 4, flats: 2, petrol: 1, power: 1 }, trees: 2, hills: .8 },
  airfield: { n: 'Airport city', d: 'Runways everywhere. Planes crash into the best building.', k: 1.15, pool: { airport: 1.8, flats: 2, office: 1.5, petrol: 1.3, house: 3, hut: 2 }, trees: 3, hills: .5 },
  mills:    { n: 'Windmill hills', d: 'Windmills on every ridge.', k: 0.8, pool: { mill: 3, hut: 4, barn: 2.5, church: 1, house: 1.5 }, trees: 7, hills: 2.4 },
  damtown:  { n: 'Dam valley', d: 'Dams, and a lot of low ground behind them.', k: 0.9, pool: { dam: 2, house: 3, hut: 2, power: 1.2, flats: 1.5 }, trees: 5, wet: 5, hills: 1.6 },
  science:  { n: 'Science park', d: 'Laboratories. Nobody knows what’s inside.', k: 1.2, pool: { lab: 3, office: 1.4, flats: 2, house: 2, power: 1 }, trees: 5, hills: .8 },
  // islands with a shape of their own. ~ is open sea, 0 low ground, 2 high ground, r river, v volcano, # anything
  lagoon:   { n: 'The Lagoon', d: 'A ring of houses around open water.', k: 0.65, pool: { hut: 4, house: 3, tower: 1, petrol: 1.2, flats: 1.5, works: .8 }, trees: 4, hills: .6, map: '#######,#######,##~~~##,##~~~##,##~~~##,#######,#######' },
  islets:   { n: 'Four Islands', d: 'Water in between. Fire can’t swim, lightning can.', k: 0.7, pool: { house: 3, flats: 2, hut: 2, petrol: 1.6, power: 1.2, church: 1.2, depot: .8 }, trees: 3, hills: .6, map: '###~###,###~###,###~###,~~~~~~~,###~###,###~###,###~###' },
  bay:      { n: 'Moon Bay', d: 'A thin moon of land around a bay.', k: 0.7, pool: { hut: 3, house: 3, flats: 2, church: 1.4, works: 1, bank: 1, petrol: 1 }, trees: 4, hills: 1, map: '~#####~,#######,####~~~,###~~~~,####~~~,#######,~#####~' },
  canyon:   { n: 'The Canyon', d: 'High cliffs on both sides and a river at the bottom.', k: 1.15, pool: { house: 3, flats: 2.5, hut: 2, dam: 1, tower: 1.4, depot: 1, petrol: 1 }, trees: 4, hills: 0, map: '221r012,22100r1,2210r12,221r012,210r122,21r0122,221r012' },
  jungle:   { n: 'The Jungle', d: 'Trees on every free spot, and vines on the houses.', wild: 1, k: 0.6, pool: { hut: 5, barn: 2, house: 2, zoo: 1.4, tower: 1, church: 1 }, trees: 0, hills: 1.4 },
  desert:   { n: 'The Desert', d: 'So dry that every building burns. Water is gone after a turn.', hot: 1, k: 1.25, pool: { house: 3, flats: 2, hut: 2, petrol: 1.4, depot: 1, bank: 1, church: 1 }, trees: 0, hills: .5 },
  crater:   { n: 'Crater Island', d: 'The volcano in the middle erupts after every turn.', k: 0.6, pool: { hut: 4, house: 3, barn: 1.4, flats: 1.6, works: 1, church: 1 }, trees: 5, hills: 0, map: '~#####~,#######,##222##,##2v2##,##222##,#######,~#####~' },
  needles:  { n: 'Needle Rock', d: 'A tiny rock, packed with towers.', full: 1, k: 0.95, pool: { office: 3, flats: 3, church: 2, bank: .8, petrol: .8 }, trees: 0, hills: .6, map: '~~~~~~~,~~###~~,~#####~,~#####~,~#####~,~~###~~,~~~~~~~' },
  sinking: { n: 'The Sinking Island', d: 'After every turn, 3 tiles at the edge fall into the sea, with whatever stands on them.', sink: 3, k: 1, pool: { house: 3, flats: 2, hut: 3, church: 1.2, petrol: 1.2, tower: 1, bank: .6 }, trees: 4, hills: 1 },
  shelf:    { n: 'The Ice Shelf', d: 'It freezes over again after every turn. Hit ice and it shatters.', frost: 10, ice0: 14, k: 1, pool: { hut: 3, house: 3, flats: 2, freezer: 1.4, church: 1, lab: .8, depot: .8 }, trees: 2, hills: 1 },
  stairs:   { n: 'The Stairs', d: 'Three terraces. Water and lava run all the way down.', k: 1, pool: { house: 3, tower: 1.6, flats: 2, church: 1, dam: .8, power: 1, hut: 2 }, trees: 4, hills: 0, map: '2222222,2222222,2222222,1111111,1111111,0000000,0000000' },
  treasure: { n: 'Treasure Island', d: 'Four golden buildings. Each is worth five times as much.', gold: 4, k: 1.1, pool: { hut: 4, house: 3, church: 1, flats: 1.6, petrol: 1, tower: 1, bank: .6 }, trees: 6, hills: 1 },
  bridge:   { n: 'The Narrows', d: 'Two halves, and one narrow way across.', k: 0.85, pool: { house: 3, flats: 2.4, power: 1, petrol: 1.4, church: 1, hut: 2, depot: .8 }, trees: 3, hills: .8, map: '###~###,###~###,###~###,#######,###~###,###~###,###~###' },
  spiral:   { n: 'The Spiral', d: 'One long strip of land, wound up like a snail.', full: 1, k: 0.7, pool: { house: 3, flats: 2.4, petrol: 1.4, hut: 2, church: 1.2, works: .8, office: 1 }, trees: 1, hills: .4, map: '#######,~~~~~~#,#####~#,#~~~#~#,#~###~#,#~~~~~#,#######' },
  monsoon:  { n: 'Monsoon Bay', d: 'It pours after every turn: 12 tiles are flooded.', pour: 12, k: 1.1, pool: { hut: 3, house: 3, tower: 1.4, power: 1.6, flats: 2, office: .8, depot: .6 }, trees: 5, wet: 4, hills: 1.2 },
  ghostt:   { n: 'Ghost Town', d: 'Every third house is empty. Those are worth nothing, but they count in the chain.', k: 0.75, pool: { ruin: 6, hut: 2, house: 3, church: 1.6, flats: 2, bank: .7, mill: .8 }, trees: 4, hills: 1 },
  // big ones, 9 by 9 tiles. They turn up from the 5th island on
  mainl:   { n: 'The Mainland', size: 9, turns: 5, d: 'Not an island at all, but a whole coast. Villages, towns and woods.', k: 1.8, pool: { hut: 4, house: 4, barn: 1.4, church: 1.2, flats: 2, petrol: 1.4, bank: .8, tower: .8, mill: .7 }, trees: 14, hills: 2.4 },
  metro:   { n: 'The Big City', size: 9, turns: 5, d: 'Street after street of offices, flats and banks.', k: 3.2, pool: { flats: 4.4, house: 4, office: 1.4, bank: 1.5, church: 1.2, petrol: 1.2, power: .5, works: .5 }, trees: 6, hills: .8 },
  plain:   { n: 'The Great Plain', size: 9, turns: 5, d: 'Farms and mills as far as you can see, and not a hill between them.', k: 1.5, pool: { hut: 5, barn: 4, mill: 2.4, house: 2, petrol: 1, tower: 1, church: .6 }, trees: 16, hills: 0 },
  shores:  { n: 'Two Shores', size: 9, turns: 5, d: 'A wide river runs right through it. Both sides think theirs is the better one.', k: 2.1, pool: { house: 4, flats: 2.6, church: 1.2, bank: 1, tower: 1, petrol: 1.6, works: .8, hut: 2 }, trees: 7, hills: 0, map: '111221100,111111000,1110000~~,000~~~~00,~~~~00000,000111100,011111110,112222111,111221111' },
  oldcap:  { n: 'The Old Capital', size: 9, turns: 5, d: 'It climbs from all sides to a square in the middle. Churches, flats and old money.', k: 2.5, pool: { church: 2.4, flats: 3.4, house: 3.6, bank: 1.6, hut: 1.6, petrol: 1.2, tower: .8 }, trees: 6, hills: 0, map: '000000000,011111110,011111110,011222110,011222110,011222110,011111110,011111110,000000000' },
  // boss cities: each has a trick, and gives a blessing when it falls
  dome:     { n: 'The Dome', boss: 1, d: 'Nothing under the glass can be hurt until you break it.', k: 1, pool: { house: 3, flats: 2, bank: 1.2, office: 1.5, petrol: 1, works: .8, hut: 2 }, trees: 4, hills: .5 },
  walk:     { n: 'The Walking City', boss: 1, d: 'After every turn, all buildings walk one tile with the wind.', k: 1.1, pool: { hut: 2, house: 3, flats: 3, barn: 1, bank: .9, office: 1, petrol: 1.6, church: 1 }, trees: 5, hills: 1 },
  mist:     { n: 'The Hidden City', boss: 1, d: 'Mist covers everything. Set something off to see what’s there.', k: 1.25, pool: { hut: 2, house: 2, petrol: 1.6, depot: 1.2, works: 1, flats: 2, bank: 1, power: 1 }, trees: 4, hills: 1 },
  ants:     { n: 'The Anthill', boss: 1, d: 'It rebuilds 3 buildings after every card you play.', k: 1, pool: { hut: 5, house: 3, barn: 2, works: 1, flats: 1.5 }, trees: 3, hills: 1.4 },
  fort:     { n: 'The Fortress', boss: 1, d: 'Half of its buildings are already protected against you.', half: 1, k: 0.9, pool: { house: 3, flats: 3, bank: 1.6, church: 1.5, office: 1, hut: 1.5, petrol: 1.2 }, trees: 2, hills: .8 },
  launch:   { n: 'Launch Day', boss: 1, d: 'The rocket is nearly ready. It leaves two turns earlier.', turns: 2, k: 1.1, pool: { house: 2, flats: 2, office: 1.6, lab: 1, depot: 1.6, petrol: 1.4, power: 1, hut: 2 }, trees: 2, hills: .5 },
  palace:   { n: 'The Golden Palace', boss: 1, d: 'Most of the money is in the palace in the middle. It takes 8 damage, and the longer the chain, the more it pays.', k: 1.3, pool: { house: 3, flats: 2, church: 1, petrol: 1.4, bank: .6, hut: 2, power: .8 }, trees: 4, hills: .6 },
  wall:     { n: 'The Shield Wall', boss: 1, d: 'A building with 3 or more buildings next to it takes 1 less damage. Start at the edges.', k: 0.85, pool: { house: 3, flats: 3, church: 1, office: .8, bank: .8, petrol: 1.4, hut: 2 }, trees: 1, hills: .6 },
  gunner:   { n: 'The Cannon Fort', boss: 1, foe: 'cannon', d: 'The cannon shoots a card out of your hand after your 2nd card, and again after your 4th. You can see which one it’s aiming at.', k: 1.1, pool: { house: 3, flats: 2, church: 1, petrol: 1.6, depot: .8, hut: 2, works: .6 }, trees: 3, hills: 1 },
  wizard:   { n: 'Wizard’s Tower', boss: 1, foe: 'wtower', d: 'The wizard locks two of your cards every turn, until you knock his tower down.', k: 0.75, pool: { hut: 3, house: 3, church: 1.6, lab: .8, tower: 1, petrol: 1, flats: 1.4 }, trees: 5, hills: 1.4 },
  fleet:    { n: 'The Balloon Fleet', boss: 1, foe: 'balloon', d: 'Buildings with a balloon fly away after your turn, and pay nothing. They like to take the best ones, so get them first.', k: 0.85, pool: { hut: 3, house: 3, flats: 2, airport: .6, petrol: 1.2, church: 1, office: .8 }, trees: 4, hills: 1 },
  rival:    { n: 'The Rival God', boss: 1, foe: 'altar', d: 'Another god guards this island, and shows you what it will do next. Destroy its altar and it’s powerless.', k: 1, pool: { house: 3, flats: 2, church: 2, bank: .6, power: 1, petrol: 1.2, hut: 2 }, trees: 3, hills: 1.2 },
  beam:     { n: 'The Lighthouse', boss: 1, foe: 'lamp', d: 'A light sweeps over the island. Nothing in it can be hurt, and it moves on after every card you play.', k: 0.9, pool: { house: 3, hut: 2.4, flats: 2, church: 1.2, depot: 1, petrol: 1.4, tower: 1, bank: .6 }, trees: 3, hills: 1 },
  belfry:   { n: 'The Bell Tower', boss: 1, foe: 'bell', d: 'After your 4th card the bell rings, and your turn is over. Knock the tower down and you can play as many as you like.', k: 0.9, pool: { house: 3, church: 1.6, flats: 2, hut: 2, petrol: 1.4, office: .8, barn: 1, mill: .8 }, trees: 4, hills: 1.2 },
  thieves:  { n: 'The Thieves’ Den', boss: 1, foe: 'den', d: 'Thieves take two cards out of your hand every turn. Destroy their den and you get them all back, free to play.', k: 0.95, pool: { hut: 3, barn: 1.4, house: 2.4, depot: 1.4, petrol: 1.2, flats: 1.4, works: .8 }, trees: 5, hills: 1.4 },
  robots:   { n: 'The Robot Guard', boss: 1, foe: 'robot', d: 'Nothing next to the robot can be hurt. After every card it runs to where you struck, so lure it away.', k: 1.05, pool: { house: 2.4, flats: 2, lab: 1, works: 1.2, power: 1, petrol: 1.4, office: 1, hut: 2 }, trees: 2, hills: .8 },
  last1:    { n: 'The Last Harbour', last: 1, turns: LASTT, d: `Everyone who got away has come here. It has three parts, and you have ${LASTT} turns for all of them.`, pool: { house: 2.4, flats: 2.4, petrol: 1.6, depot: 1.2, tower: 1, works: 1, hut: 2, church: .8 }, trees: 2, hills: .6, guard: 2, map: '1111111,1111111,1111111,1111111,1111111,00rrr00,0~~~~~0' },
  last2:    { n: 'The High Town', last: 2, turns: LASTT, sink: 2, d: 'The harbour is gone, and the island is breaking apart. 2 tiles fall into the sea after every turn.', pool: { office: 2, flats: 2.6, power: 1.4, bank: 1, petrol: 1.4, church: 1, freezer: .8, house: 1.6 }, trees: 1, hills: 0, guard: 3, map: '1111111,1222221,1222221,1222221,1222221,1222221,1111111' },
  last3:    { n: 'The Last Rocket', last: 3, turns: LASTT, full: 1, d: 'The very last rocket. It takes 10 damage, never mends, and pays more the longer your chain is.', pool: { office: 2, flats: 2, power: 1.6, petrol: 1.8, depot: 1, works: 1, bank: .8, house: 1.4 }, trees: 0, hills: 0, guard: 4, map: '~~111~~,~12221~,1222221,1222221,1222221,~12221~,~~111~~' },
  capital:  { n: 'The Capital', d: 'Everything at once, and it’s ready for you.', pool: { office: 3, bank: 2, flats: 2, power: 1.2, petrol: 1.4, depot: 1, works: 1, freezer: .8, church: 1, zoo: .7, tower: .7 }, trees: 3, hills: 1.2, guard: 4 }
};
Object.assign(CITY, SPACE.CITY);
// how much damage each island of a run needs, in thousands. The last one is the Capital. An endless run goes on from there: 16% more each time at first, and slowly faster
const GOAL = [800, 1600, 2700, 4500, 6800, 10200, 14500, 20000, 27000, 35000, 45000, 100000], TURNS = 4, RUN = GOAL.length;
const bossAt = st => st % 3 == 2 && st % RUN != RUN - 1, lastOf = st => st % RUN == RUN - 1;
const DOWN = .65;          // what stands on Earth is worth less than what they've built up there
const GOAL2 = [145000, 195000, 245000, 300000, 360000, 430000, 515000, 615000, 740000, 900000, 1100000, 2500000];          // the twelve in space. Whoever gets there has 25 blessings, and 45 at the end of it
const goalAt = (st, raw) => { if (st < RUN) return GOAL[st]; if (st < 2 * RUN) return GOAL2[st - RUN]; let g = GOAL2[10] * (raw || spaceAt(st) ? 1 : DOWN); for (let m = 1; m <= st - 2 * RUN + 1; m++) g *= 1.16 + .004 * m; return Math.round(g * (lastOf(st) ? 1.8 : 1) / 1000) * 1000; };
// round 1 is on Earth and ends with the harbour. Whoever is left flees into space: round 2 is up there, and ends with the Ark. That's a whole run. Without an end, Earth and space take turns
const spaceAt = st => Math.floor(Math.max(0, st) / RUN) % 2 == 1, finaleOf = S => laps(S) % 2 ? 'ark1' : 'last1', FULL = 2 * RUN + 2, visits = S => laps(S) >> 1;
// after every 12 islands there's a big one in three parts: the harbour, the Ark, the harbour ... laps: how many of those have fallen
const laps = S => S.laps || 0, due = (S, st = S.stage) => st > 0 && st % RUN == 0 && st / RUN > laps(S), numberOf = (S, st = S.stage) => st + 1 + laps(S);
// once the Ark has fallen too, people get tired: they rebuild half as fast, don't mend what's damaged, and don't protect more and more. But nobody sells blessings any more
const weary = S => !!S.endless && laps(S) > 1;
// the harbour comes back harder every time: more protection, faster sinking ground, a bigger rocket, and enemies that have moved in
const rocketHp = (S, ark) => { const n = visits(S); return B[ark ? 'arkcore' : 'rocketb'].hp + (ark ? 3 : 2.5) * n * (n + 5); };          // 10, 25, 45, 70, 100. The Ark's heart: 16, 34, 58 ...
function cityOf(S, key = S.city) { const K = CITY[key], n = visits(S); if (!K.last || !n) return K; if (K.ark) return { ...K, guard: K.guard + Math.min(10, 3 * n), rocks: K.last == 1 ? 3 : 0, foe: ['jammer', 'saucer', 'shgen'][K.last - 1] }; return { ...K, guard: K.guard + Math.min(10, 3 * n), sink: K.sink && Math.min(6, K.sink + n), foe: ['cannon', 'wtower', n > 1 && 'den'][K.last - 1] || undefined }; }
function about(S, key = S.city) { const K = cityOf(S, key); if (!K.last || !visits(S)) return K.d; if (K.ark) return K.last == 1 ? `They’ve mended it, and built in a jammer: what your cards cost changes every turn. ${K.turns} turns for all three parts, and it turns by a quarter after every one.` : K.last == 2 ? 'Thicker glass than last time, and the Neighbours have come to help.' : `Nothing can hurt the heart until both shield generators are down. This time it takes ${rocketHp(S, 1)} damage, and pays more the longer your chain is.`; return K.last == 1 ? `They’ve built it all again, and now there’s a cannon. ${LASTT} turns for all three parts.` : K.last == 2 ? `This time ${K.sink} tiles fall into the sea after every turn, and a wizard has moved in.` : `A bigger rocket: it takes ${rocketHp(S)} damage, never mends, and pays more the longer your chain is.${K.foe ? ' Thieves guard it.' : ''}`; }

/* ---- saved random numbers ---- */
function rand(S) { S.rng = (S.rng + 0x6D2B79F5) | 0; let t = Math.imul(S.rng ^ S.rng >>> 15, 1 | S.rng); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
const pick = (S, a) => a[Math.floor(rand(S) * a.length)];
function shuffle(S, a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand(S) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const weigh = (S, o) => { let t = 0; for (const k in o) t += o[k]; let r = rand(S) * t; for (const k in o) if ((r -= o[k]) <= 0) return k; return Object.keys(o)[0]; };

/* ---- what a god earns at level 3, 7 and 10: a legendary blessing and card, then a second huge move, a mastered card and a head start, then its ascended form ---- */
const GREAT = [3, 7, 10], great = (S, n) => !S.day && (S.lv ?? 0) >= GREAT[n];
const LEGQ = {
  storm: ['Storm without end', 'Whatever your lightning brings down sends it on to the 2 nearest buildings.'], tide: ['Heavy water', 'Buildings in water take double damage.'], trick: ['Master thief', 'Every different kind of card you play in a turn starts your chains 2 higher instead of 1.'],
  gale: ['Tailwind', 'Thrown buildings count three times in the chain.'], beast: ['Earthshaker', 'Every 4th stomp hits everything within 2 tiles just as hard.'], void: ['Nothing escapes', 'What the black hole swallows is worth five times as much.'],
  choir: ['Full choir', 'A soprano, an alto and a bass are already waiting on every island.'], grave: ['Restless dead', 'Ghosts stay after they attack, and what they bring down is worth twice as much.'], hive: ['Queen bee', 'Your chains start 1 higher for every 5 bees you have, up to 10.'],
  furnace: ['Flying sparks', 'Whatever fire brings down sets the 2 nearest buildings on fire. Those don’t throw sparks.'], winter: ['Absolute zero', 'What falls while it’s frozen is worth twice as much, and the 4 tiles around it freeze.'], debt: ['Worth every penny', 'What falls while paying is worth 25% more for each 1 it owed, up to 4 times as much.'],
  arch: ['Domino city', 'Whatever a toppling building brings down topples too, even if it isn’t tall.'], mirr: ['Perfect symmetry', 'When two opposite buildings fall in the same chain, the second one is worth 4 times as much.'], mount: ['Two rivers', 'Every eruption sends out two streams of lava.'],
  fury: ['Adrenaline', 'Your fist starts its chain 1 higher for every 2 rage.'], sleep: ['Golden slumber', 'For every wrath you kept from the turn before, your chains start 1 higher.'], clock: ['Stroke of twelve', 'What happens again after your turn starts its chain at ×12.'],
  idol: ['Eternal law', 'Your laws come with you to the next island.'], snake: ['Death grip', 'What the Serpent crushes is worth three times as much.'], kid: ['Collector’s item', 'Joined buildings are worth twice as much.'],
  mason: ['Shaken loose', 'A row or column you fill also hits everything beside it for 2.'], fate: ['Lucky charm', 'A card that doesn’t fit no longer ends your streak.'], root: ['Ancient wood', 'Whatever is pulled under makes the roots grow to 2 more tiles.'],
  luna: ['Red moon', 'At a half and at a full moon, everything that falls is worth twice as much.'], cat: ['Off the shelf', 'What falls off the edge counts three times in the chain.'], glitch: ['Cheat code', 'Every chain starts somewhere between ×4 and ×12.'],
  pin: ['Electric bumpers', 'Every bumper a ball touches hits the 4 tiles around it for 1.'], cook: ['Grand chef', 'Every dish is served twice.'], rail: ['First class', 'Every wagon starts the train’s chains 3 higher instead of 1.'],
  chess: ['Royal family', 'A queen is waiting on every island.'], paint: ['Splash zone', 'Everything that falls on paint splashes it onto the 4 tiles next to it.'], flake: ['Abominable', 'The ball doesn’t get smaller when it bursts, and brings up to 25 things to the next island.'], germ: ['Going round', 'Everything that falls sick passes its cold on to the nearest building.'],
  gun: ['Two revolvers', 'Every bullet brings a second one with it, for a random building.'], sam: ['Falling halves', 'When he sheathes his sword, the top of everything that falls lands on the nearest building and hits it for 1.']
}, LEGC = {
  storm: ['Thunderhead', 3, 'none', 'zap', u => `Lightning strikes every building on the island${u ? ' for 2' : ''}.`], tide: ['Maelstrom', 3, 'none', 'wet', u => `Flood the whole island and hit everything on it for ${u ? 2 : 1}.`, 1], trick: ['Perfect crime', 1, 'none', '', u => `Steal ${u ? 3 : 2} strengthened cards. Free, for this turn only.`],
  gale: ['Twister', 2, 'none', 'wind', u => `Throw the ${u ? 8 : 6} priciest buildings, 3 harder.`], beast: ['The hunt', 2, 'none', 'beast', u => `Jumps on the ${u ? 6 : 4} priciest buildings, 1 harder.`], void: ['Big crunch', 3, 'none', 'pull', u => `Pulls at the whole island, twice.${u ? ' Costs 2.' : ''}`],
  choir: ['Unison', 3, 'none', 'song', u => `Hit everything for 1, and the kind there’s most of for ${u ? 4 : 3}.`], grave: ['Open graves', 3, 'none', 'ghost', u => `A ghost rises on every free tile.${u ? ' Costs 2.' : ''}`], hive: ['Great swarm', 3, 'none', 'bug', u => `Three times as many bees fly out.${u ? ' Costs 2.' : ''}`],
  furnace: ['Wildfire', 2, 'none', 'fire', u => `Everything made of wood${u ? ' or brick' : ''} catches fire.`], winter: ['Whiteout', 3, 'none', 'ice', u => `Freeze everything. Old ice shatters.${u ? ' Costs 2.' : ''}`], debt: ['Takeover', 2, 'none', 'debt', u => `The ${u ? 11 : 8} priciest buildings owe 3 more and pay now.`],
  arch: ['Up and over', 2, 'none', 'domino', u => `Everything becomes tall, and the best ${u ? 7 : 4} topple.`], mirr: ['Kaleidoscope', 2, 'tile', 'light', u => `Hit a tile for ${u ? 3 : 2}, and the same tile in all 7 reflections.`], mount: ['Ring of fire', 3, 'none', 'fire', u => `A small volcano in every corner, and they erupt.${u ? ' Costs 2.' : ''}`],
  fury: ['Last round', 2, 'none', 'hit', u => `${u ? 3 : 2} random blows of 1 for every card played this turn.`], sleep: ['Lucid dream', 0, 'none', '', u => `1 wrath for every 4 buildings that are asleep, up to ${u ? 8 : 5}.`], clock: ['Time loop', 2, 'none', '', u => `Everything you’ve played this turn happens again after it.${u ? ' Costs 1.' : ''}`],
  idol: ['Day of reckoning', 2, 'none', 'hit', u => `Hits all for ${u ? 2 : 1}, plus 1 per broken law.`], snake: ['Constrictor', 2, 'none', 'beast', u => `Hit what’s next to it for ${u ? 3 : 2}. Crush what’s cut off for ${u ? 5 : 3}.`], kid: ['All the same', 3, 'tile', 'kid', u => `Every building on the island turns into this one.${u ? ' Costs 2.' : ''}`, 1],
  mason: ['Foundation stone', 3, 'tile', 'hit', u => `A slab of 5 by 5 tiles. Hits for ${u ? 2 : 1}.`], fate: ['Full house', 1, 'none', 'hit', u => `Hit the 5 priciest buildings for your streak, up to ${u ? 8 : 5}.`], root: ['World tree', 3, 'none', 'root', u => `Roots under every building.${u ? ' Costs 2.' : ''}`],
  luna: ['Moonquake', 3, 'none', 'light', u => `Hit everything for ${u ? 2 : 1}. At a full moon for ${u ? 3 : 2}.`], cat: ['Catastrophe', 3, 'none', 'cat', u => `Push ${u ? 14 : 10} random buildings 2 tiles towards the nearest edge.`], glitch: ['Kernel panic', 2, 'none', 'hit', u => `${u ? 6 : 4} random strengthened disasters.`],
  pin: ['Golden ball', 3, 'shot', 'hit', u => `One ball that hits up to ${u ? 40 : 30} times for 2.`], cook: ['Seven courses', 2, 'tile', '', u => `${u ? 9 : 6} random things go into the pot, near a tile.`], rail: ['Bullet train', 1, 'none', 'hit', u => `The train leaves, 1 harder for every wagon, up to 6.${u ? ' Hits both sides.' : ''}`],
  chess: ['Queen’s day', 2, 'none', '', u => `This turn, all your pieces move like queens. Draw ${u ? 4 : 2}.`, 1], paint: ['Colour storm', 2, 'none', '', u => `Every tile on the island gets ${u ? 'two more colours' : 'one more colour'}.`], flake: ['Giant snowman', 2, 'none', '', u => `This turn, the ball is 3 tiles wide and hits ${u ? 3 : 1} harder.`, 1], germ: ['Everybody’s sick', 2, 'none', '', u => `${u ? 'Every building' : 'Every other building'} on the island catches the cold.`],
  gun: ['Golden gun', 2, 'tile', 'hit', u => `Hits a building and all behind it for 6${u ? ', 3 lines wide' : ''}.`], sam: ['Dragon strike', 2, 'none', 'hit', u => `Dashes ${u ? 7 : 5} times on his own, wherever he can cut the most.`]
}, HUGE2 = {
  storm: ['Rolling thunder', 'Lightning strikes the 8 most valuable buildings for 3.'], tide: ['Low tide', 'The sea pulls back and takes along whatever it can reach. What still stands in water is hit for 4. Then the island is dry.'], trick: ['Sticky fingers', 'Plays every card in your hand for free, each on a random building.'], gale: ['Crosswinds', 'Throws everything downwind, and then whatever still stands the other way.'],
  beast: ['Giant', 'Until the end of the turn, every stomp also hits the 8 tiles around it as hard. The beast takes 3 steps right now.'], void: ['White hole', 'Hits everything for 1, and 1 harder for every 10 buildings the black hole has swallowed on this island.'], choir: ['Crescendo', 'Everything wooden is hit for 2, then everything of brick, then everything of steel. Your singers join in.'],
  grave: ['Possessed', 'Ghosts slip into 8 buildings. Each hits the 4 around it for its health, then falls.'], hive: ['Honeyfall', 'Honey pours over the whole island, and all your bees fly out.'], furnace: ['Meltdown', 'The 3 most valuable buildings explode: hit for 6, and the 8 around them for 2.'], winter: ['Icebergs', 'The 10 most valuable buildings freeze and are hit for 3. The ice stays.'],
  debt: ['Foreclosure', 'Everyone pays twice what they owe, and still owes half of it.'], arch: ['City of towers', 'Up to 14 towers go up, and then every tower falls.'], mirr: ['The better half', 'The better half of the island is copied onto the other. Then every building with a twin is hit for 3.'], mount: ['Rain of rock', 'Volcanoes throw lava at 12 random buildings. Hits for 2 and sets them on fire.'],
  fury: ['Berserk', 'Everything is hit for 1, twice, and every survivor makes you angrier.'], sleep: ['Worst dream ever', 'Everything that’s asleep is hit for 5. Everything else falls asleep.'], clock: ['Turn back time', 'Everything that fell this turn stands again, and is hit for 3.'], idol: ['The long list', 'Lays down the 3 laws that the most buildings break, all strengthened, and judges them.'],
  snake: ['Four-course meal', 'Slides to the 4 most valuable buildings, one after the other, and hits everything on the way for 2.'], kid: ['Round and round', 'The island tilts to all 4 sides, one after the other.'], mason: ['Chessboard', 'A slab falls on every second tile of the island. Hits for 2.'], fate: ['Marked cards', 'Until the end of the turn, every card fits. Draw 3.'],
  root: ['Stranglehold', 'Everything on roots is hit for 3, and everything next to them for 1.'], luna: ['Dark moon', 'The 8 most valuable buildings are hit for 4. Next turn there’s a full moon.'], cat: ['Edge of the table', 'Everything on the shore falls off the edge.'], glitch: ['Rollback', 'Your hand fills up with random strengthened cards. They’re free, and gone after this turn.'],
  pin: ['Bumper city', '10 bumpers pop up. Then a ball rolls in from all 4 sides.'], cook: ['Food fight', 'All four big dishes at once, each for one of the 4 most valuable buildings.'], rail: ['The golden spike', '14 more tiles of track towards the most valuable buildings. Then the train leaves twice.'],
  chess: ['Pawn storm', 'A pawn runs up every column and hits everything for 1. The one in the middle becomes a queen.'], paint: ['Second coat', 'All the paint on the island goes off, and stays. Then it goes off again.'], flake: ['Snowball fight', 'Everything stuck to the ball flies off for 2 damage each. But the ball stays big.'], germ: ['Mutation', 'The cold gets all four symptoms, on top of the ones it has.'],
  gun: ['Showdown', 'The cylinder is full again, and until the end of the turn every bullet hits like the 6th.'], sam: ['Empty mind', 'This turn, one cut goes all the way through anything. Draw 2.']
}, ASC = {
  storm: 'Lightning hits for 1 more, but only jumps on to 2 more buildings.', tide: 'The current carries everything all the way out to sea, but after two turns the water dries.', trick: 'Everything but two Switcheroos is stolen: 8 random strengthened cards from other gods.', gale: 'The wind has no direction. Every building flies the way it does the most.', beast: 'The Beast takes a step after every card, even free ones.',
  void: 'The black hole jumps to the first tile you strike in every turn, and swallows what’s there.', choir: 'Every time a singer sings, the chain goes up by 2.', grave: 'Ghosts don’t wait. After every card, the 2 nearest to it attack.', hive: 'After every card that costs wrath, half of your bees fly out by themselves.',
  furnace: 'What burns down leaves a puddle of oil. When your turn ends, all the oil that’s left goes up in flames.', winter: 'Ice creeps to 3 more tiles after every card, instead of after every turn.', debt: 'Debts grow by 1 after every card that costs wrath, instead of after every turn.', arch: 'Every turn, 5 ordinary buildings grow a floor, so that they topple too.', mirr: 'When a building falls, the one opposite is hit for 1, whatever it is.',
  mount: 'After every 3rd card in a turn, your volcanoes erupt.', fury: 'Your fist hits 1 building for every single rage, not for every 2. But you draw 1 card less.', sleep: 'After every turn, 8 more buildings fall asleep.', clock: 'Time bombs also tick after every card that costs wrath.', idol: 'Whenever you lay down a law, all of them are judged right away.',
  snake: 'After every card it slides 2 more tiles by itself, to the nearest building.', kid: 'Buildings made of the same material join too. The better one stays.', mason: 'After every turn, 3 slabs fall where a row or column is closest to full.', fate: 'The numbers only go up to 4, and after a 4 a 1 fits too.', root: 'The roots grow to 1 more tile after every card.',
  luna: 'The moon moves on after every card, not after every turn.', cat: 'What falls off the edge is worth 5 times as much, but everything else only half.', glitch: 'Every card turns into one of the next rank up. After the best ones, it starts again.', pin: 'Every pinball brings a second one, from the opposite side.', cook: 'Two things are enough for a dish.', rail: 'The train also leaves after every 3rd card you play.',
  chess: 'All your pieces move like queens, and they always go on for 1 more.', paint: 'The first patch you set off in every turn keeps its paint.', flake: 'The ball is always 3 tiles wide, but it takes twice as much to make it hit harder.', germ: 'After every 2nd card in a turn, everything sick is hit for 1.', gun: 'The 3rd bullet in the cylinder hits as hard as the 6th.', sam: 'Right before he sheathes his sword, he makes one more dash by himself, to where there’s the most to cut.'
};
panEach((g, o) => { LEGQ[g] = o.lb; LEGC[g] = o.lc; HUGE2[g] = o.v; ASC[g] = o.asc; });
const HIGHER = 'storm gale beast void choir hive furnace winter debt fury snake fate idol mirr pin glitch arch gun sam'.split(' ');
{ const tint = g => Object.values(C).find(c => c.own == g && c.tint)?.tint; for (const g in LEGQ) { Q['lb_' + g] = { own: 'leg', god: g, n: LEGQ[g][0], tier: 4, d: LEGQ[g][1] }; const [n, c, t, el, d0, q, f] = LEGC[g], up = HIGHER.includes(g) ? 4 : 0, d = up ? (u, S) => `${d0(u, S)} Starts ${up} higher.` : d0; C['lc_' + g] = { own: 'leg', god: g, n, c, t, el, tint: tint(g), tier: 4, d, ...(up && { up }), ...(q && { q }), ...(f && { f }) }; C['v_' + g] = { own: 'huge', huge: g, n: HUGE2[g][0], c: 0, t: 'none', el: ['trick', 'fate', 'glitch'].includes(g) ? '' : 'hit', tint: '#e0a83a', tier: 9, d: () => HUGE2[g][1] }; } }
C.lc_gun.gun = 2;
/* ---- fused cards: every card belongs to one of ten families, and each pair of families makes a card of its own.
   They work once per island: a used one isn't put on the pile, and the next island starts with the whole deck again ---- */
const FAM = { s: ['Sky', '#5b8fd6'], w: ['Water', '#2f9fc4'], f: ['Fire', '#e8622e'], e: ['Stone', '#93866f'], b: ['Beasts', '#5f9a43'], g: ['Spirits', '#8a6ac0'], v: ['Space', '#3a3f78'], l: ['Games', '#d94f7e'], k: ['Blades', '#b8364c'], r: ['Guns', '#b07a2c'] };
const FAMG = { storm: 's', tide: 'w', trick: 'l', gale: 's', beast: 'b', void: 'v', choir: 'g', grave: 'g', hive: 'b', furnace: 'f', winter: 'w', debt: 'l', arch: 'e', mirr: 'g', mount: 'f', fury: 'e', sleep: 'g', clock: 'v', idol: 'g', snake: 'b', kid: 'l', mason: 'e', fate: 'l', root: 'b', luna: 'v', cat: 'b', glitch: 'v', pin: 'l', cook: 'f', rail: 'e', chess: 'l', paint: 'l', flake: 'w', germ: 'b', gun: 'r', sam: 'k' };
panEach((g, o) => { FAMG[g] = o.fam; });
const FAME = { zap: 's', wet: 'w', ice: 'w', fire: 'f', oil: 'f', bug: 'b', beast: 'b', ghost: 'g', song: 'g', dream: 'g', pull: 'v' }, FAMC = { gust: 's', tornado: 's', turn: 's', hail: 'w', sink: 'e', flick: 'e', meteor: 'v', ecl: 'v', frogs: 'b', vines: 'b', prayer: 'g', omen: 'g', judge: 'g' };
// Flick and Sinkhole belong to nobody: they count as whatever god is holding them
const LOOSE = new Set(['flick', 'sink']), famOf = (id, me) => LOOSE.has(id) && FAMG[me] || FAMC[id] || FAME[C[id].el] || FAMG[C[id].god || C[id].own] || 'e', FAMS = Object.keys(FAM), godOfCard = id => C[id].god || (GOD[C[id].own] ? C[id].own : null), fusOf = (a, b, me) => { const of = id => LOOSE.has(id) && FAMG[me] ? me : godOfCard(id), g = of(a); if (g && g == of(b) && C['fs_' + g]) return 'fs_' + g; const [x, y] = [famOf(a, me), famOf(b, me)].sort((p, q) => FAMS.indexOf(p) - FAMS.indexOf(q)); return 'fu_' + x + y; };
// what the slot machine pays: nothing alike, a pair, three of a kind
const COINS = [0, 6, 12, 30], FLY = 1.5;
{ const F = {
  ss: ['Superstorm', 3, 'none', 'zap', u => `The wind hits everything for 1. Then lightning strikes the ${u ? 8 : 4} priciest buildings for 2.`],
  sw: ['Thunderstorm', 2, 'tile', 'zap', u => `Floods 5 by 5 tiles. Then lightning runs through the water and hits for ${u ? 2 : 1}.`],
  sf: ['Firestorm', 2, 'tile', 'fire', u => `A burning whirlwind crosses the island with the wind. Hits for ${u ? 2 : 1} and sets everything on fire, stone and steel too.`],
  se: ['Sandstorm', 2, 'none', 'hit', u => `Grinds all protection off the island. Then it hits everything for 1.${u ? ' Costs 1.' : ''}`],
  sb: ['Thunderbird', 2, 'tile', 'zap', u => `Flies from building to building, ${u ? 12 : 8} times. Lightning strikes each of them for 1.`],
  sg: ['Northern lights', 1, 'none', '', u => `Your next chain starts at ×${u ? 12 : 8}. Draw 2.`],
  sv: ['Magnetic storm', 2, 'tile', 'zap', u => `Lightning strikes this building and every other one like it for ${u ? 3 : 2}.`],
  sl: ['Rainbow', 2, 'none', 'hit', u => `Seven random buildings are hit for ${u ? 4 : 3}, each in a different way.`],
  ww: ['Iceberg', 2, 'tile', 'ice', u => `Freezes 5 by 5 tiles. Then all the ice cracks and hits for ${u ? 4 : 2}.`],
  wf: ['Hot springs', 2, 'none', 'hit', u => `Boiling water bursts out under the ${u ? 8 : 6} priciest buildings. Hits for 3, and the 4 tiles around each for 1.`],
  we: ['Mudslide', 2, 'tile', 'hit', u => `Mud rolls over 3 whole rows with the wind. Hits for ${u ? 3 : 2} and leaves everything wet.`],
  wb: ['Kraken', 2, 'none', 'beast', u => `Its arms reach for the ${u ? 12 : 8} priciest buildings on the shore. Hits for 5.`],
  wg: ['Ghost ship', 1, 'tile', 'ghost', u => `Sails straight across the island with the wind. Hits for ${u ? 4 : 3}, and no protection stops it.`],
  wv: ['The plug', 2, 'tile', 'pull', u => `Somebody pulls the plug: everything within 3 tiles slides towards it, ${u ? 3 : 2} times. What bumps into something is hit for 1.`],
  wl: ['Rubber duck', 3, 'tile', 'hit', u => `Swims across the island with the wind, 3 rows wide, and pushes everything into the sea.${u ? ' Costs 2.' : ''}`],
  ff: ['Sea of flames', 2, 'none', 'fire', u => `The whole island burns, stone and steel too. Hits for 1.${u ? ' Costs 1.' : ''}`],
  fe: ['Lava field', 2, 'tile', 'fire', u => `The ground melts, 3 by 3 tiles. Hits for ${u ? 4 : 3}, and lava runs on for ${u ? 9 : 6} tiles.`],
  fb: ['Fire drake', 2, 'none', 'fire', u => `Swoops down on the ${u ? 8 : 6} priciest buildings. Hits for 3 and sets everything around them on fire.`],
  fg: ['Will-o’-the-wisps', 2, 'none', 'fire', u => `Little flames for the ${u ? 18 : 13} weakest buildings, one after the other. Hits for 2.`],
  fv: ['Supernova', 3, 'tile', 'fire', u => `A star explodes: hits for ${u ? 5 : 4}, and 1 less for every tile further out.`],
  fl: ['Fireworks', 2, 'none', 'fire', u => `${u ? 18 : 13} rockets for random buildings. Each hits for 2.`],
  ee: ['Earthquake', 3, 'none', 'hit', u => `Hits everything for ${u ? 2 : 1}, and tall buildings fall over.`],
  eb: ['Giant worm', 2, 'tile', 'beast', u => `Comes up right here. Hits 3 by 3 tiles for ${u ? 8 : 5}, and the 16 around them for 1.`],
  eg: ['Stone circle', 2, 'tile', 'hit', u => `Standing stones drop onto the 16 tiles around it and hit for 2. Then they fall inwards and hit for ${u ? 3 : 2}.`],
  ev: ['Asteroids', 3, 'none', 'hit', u => `Nine rocks, spread out over the island. Each hits for ${u ? 4 : 2}, and the 8 tiles around it for 1.`],
  el: ['Big dice', 1, 'none', 'hit', u => `Rolls two dice, and hits that many of the priciest buildings for ${u ? 4 : 3}.`],
  bb: ['Hydra', 2, 'tile', 'beast', u => `Bites for 2. For everything it bites off, two new heads bite the nearest buildings. Up to ${u ? 24 : 16} bites.`],
  bg: ['Vampire bats', 1, 'tile', 'beast', u => `Bite the ${u ? 14 : 10} buildings nearest to a tile for 1. For every 3 that fall you get 1 wrath, up to 4.`],
  bv: ['Flying saucer', 2, 'none', 'pull', u => `Beams up the ${u ? 8 : 5} priciest buildings. Whatever they’re made of, they’re gone.`],
  bl: ['Leapfrog', 2, 'tile', 'beast', u => `A giant frog hops from building to building, ${u ? 8 : 6} times. The first hop hits for 1, and every hop after that for 1 more.`],
  gg: ['Séance', 1, 'none', 'ghost', u => `A ghost from every ruin, 8 to 20 of them. Each hits the nearest building for ${u ? 2 : 1}.`],
  gv: ['Rift', 2, 'tile', 'hit', u => `The world tears open along both diagonals. Hits for ${u ? 5 : 3}.`],
  gl: ['Voodoo doll', 2, 'tile', 'ghost', u => `Hits a building for ${u ? 3 : 2}. Everything made of the same material feels it too.`],
  vv: ['Big bang', 3, 'none', 'pull', u => `Pulls the whole island together twice, then blows it up. Hits for ${u ? 2 : 1}.`],
  vl: ['Extra time', 2, 'none', '', u => `One more turn on this island. A second one draws 3 cards.${u ? ' Costs 1.' : ''}`],
  ll: ['Jackpot', 2, 'none', 'hit', u => `${COINS[1]} coins fly out, ${COINS[2]} for a pair, ${COINS[3]} for three of a kind. Each hits for ${u ? 2 : 1}. Draw ${u ? 4 : 3}, free this turn.`],
  sk: ['Wind blade', 2, 'tile', 'hit', u => `A cut that flies with the wind, 3 rows wide, for 2.${u ? ' Costs 1.' : ''}`],
  wk: ['Parted sea', 2, 'tile', 'hit', u => `Splits the island: a whole column is cut clean. The sea rushes in, floods both sides and hits them for ${u ? 2 : 1}.`],
  fk: ['Burning blade', 2, 'tile', 'fire', u => `Cuts 7 tiles in a line for ${u ? 3 : 2}. They all catch fire.`],
  ek: ['Mountain splitter', 3, 'tile', 'hit', u => `Cuts right across the island for 4. The ground breaks up on both sides: hits for 2.${u ? ' Costs 2.' : ''}`],
  bk: ['Mantis', 2, 'none', 'beast', u => `Its blades cut the ${u ? 8 : 5} toughest buildings clean.`],
  gk: ['Phantom sword', 2, 'none', 'ghost', u => `Cuts ${u ? 4 : 3} random buildings clean, now and after every turn on this island.`],
  vk: ['Warp cut', 3, 'tile', 'pull', u => `Cuts a whole row and a whole column clean.${u ? ' Costs 2.' : ''}`],
  lk: ['Slice and dice', 3, 'none', 'hit', u => `Rolls two dice. That many cuts go through random rows and columns, for 1.${u ? ' Costs 2.' : ''}`],
  kk: ['Perfect match', 3, 'tile', 'hit', u => `Cuts this building clean, and the 9 closest that can take exactly as much.${u ? ' Costs 2.' : ''}`],
  sr: ['Railgun', 2, 'tile', 'zap', u => `Shoots through a whole column for ${u ? 6 : 4}. Lightning jumps to both sides for 1.`],
  wr: ['Torpedo', 2, 'tile', 'hit', u => `Comes in from the sea and blows up: hits 9 tiles for ${u ? 5 : 3} and floods them.`],
  fr: ['Flamethrower', 2, 'tile', 'fire', u => `A cone of fire, wider and wider. Hits for ${u ? 3 : 2} and sets everything on fire.`],
  er: ['Cannonball', 2, 'tile', 'hit', u => `A cannonball for ${u ? 14 : 10}. It flies on over what falls, and rubble hits both sides for 1.`],
  br: ['Stampede', 2, 'none', 'beast', u => `Wild horses run up every column. Each runs into the first ${u ? 3 : 2} buildings for 2.`],
  gr: ['Headless rider', 2, 'none', 'ghost', u => `Rides once around the island and shoots everything on the shore for ${u ? 3 : 2}.`],
  vr: ['Ray gun', 2, 'tile', 'light', u => `A ray that bounces off the edges ${u ? 6 : 4} times. Hits for 3.`],
  lr: ['Shooting gallery', 2, 'none', 'hit', u => `Shoots random buildings for ${u ? 3 : 2}, one after the other, until 3 of them stay up.`],
  kr: ['Split bullet', 2, 'tile', 'hit', u => `A bullet, cut in half again and again. Hits 1 building for ${u ? 5 : 4}, 2 for ${u ? 4 : 3}, 4 for ${u ? 3 : 2} and 8 for ${u ? 2 : 1}.`],
  rr: ['Gatling gun', 3, 'none', 'hit', u => `Sweeps over the island: ${u ? 7 : 5} bullets up every column, each for 1.`]
}, UP = { se: 3, sl: 4, wf: 4, wb: 6, ff: 4, el: 4, bv: 8, gg: 3, bl: 3, fg: 2 }; for (const k in F) { const [n, c, t, el, d] = F[k]; C['fu_' + k] = { own: 'fus', fam: k, n, c, t, el, tint: FAM[k[0]][1], tier: 4, d: (u, S) => `${d(u, S)}${UP[k] ? ` Starts ${UP[k]} higher.` : ''} Once per island.`, ...(UP[k] && { up: UP[k] }) }; } }
// two cards of the same god melt into something of its own
const SIGS = require('./sigs.js'); for (const g in SIGS.C) { const [n, c, t, el, d, up] = SIGS.C[g], f = FAMG[g]; if (!FAM[f]) throw new Error('family of ' + g + ' ' + f); C['fs_' + g] = { own: 'fus', sig: g, fam: f + f, n, c, t, el, tint: FAM[f][1], tier: 4, d: (u, S) => `${d(u, S)}${up ? ` Starts ${up} higher.` : ''} Once per island.`, ...(up && { up }) }; }
for (const k in C) if (C[k].fam && !C[k].sig) { if (C[k].fam.includes('k')) C[k].blade = 1; if (C[k].fam.includes('r')) C[k].gun = 2; } C.fu_fk.cut = 7; C.fu_ek.cut = 99;
// what only space has: disasters for everyone up there, and the ring that's dropped once per turn
const ORB = require('./orbit.js'); for (const id in ORB.C) { const [n, c, t, el, tier, f, d] = ORB.C[id]; if (C[id]) throw new Error('two cards called ' + id); C[id] = { n, c, t, el, tier, d, sp: 1 }; FAMC[id] = f; }
// two gods in one: what a soul adds, and the cards of the ones who can't lend their own
const SOULS = require('./souls.js'), PAIR = {}; for (const id in SOULS.GIFTS) { const [n, c, t, el, d, pic] = SOULS.GIFTS[id], g = id.slice(3); if (C[id]) throw new Error('two cards called ' + id); C[id] = { own: 'soul', god: g, n, c, t, el, tier: 1, d, pic, tint: SOULS.SOUL[g].c }; }
// two gods that are made for each other: rules, cards and a huge move of their own (pairs.js)
const PAIRS = require('./pairs.js'); for (const p in PAIRS.DEF) { const q = PAIRS.DEF[p], [n, el, d] = PAIRS.HUGE[p]; PAIR[p] = { ...q, u: 'p_' + p }; C['p_' + p] = { own: 'huge', huge: q.body, pr: p, n, c: 0, t: 'none', el, tier: 4, d, tint: q.c }; for (const id of q.cards) { const [n, c, t, el, d] = PAIRS.CARDS[id]; if (C[id]) throw new Error('two cards called ' + id); C[id] = { own: 'soul', god: q.soul, pr: p, n, c, t, el, tier: 2, d, tint: q.c }; } }
C.ringd = { own: 'ring', n: 'The ring', c: 0, t: 'tile', el: 'hit', tier: 4, d: (u, S) => `${S?.ring || 0} ${S?.ring == 1 ? 'piece comes' : 'pieces come'} down on this row or column, one after the other. Each hits what still stands there for 1.` };
const LESS = new Set(['snova', 'pulsar', ...Object.keys(PAIRS.CARDS).filter(k => PAIRS.CARDS[k][5]), ...NEWG.flatMap(g => (PAN.G[g].less || '').split(' ').filter(Boolean)), 'fu_sk', 'fu_ek', 'fu_vk', 'fu_lk', 'fu_kk', 'fu_wl', 'fu_vl', 'fu_se', 'fu_ff', ...'void grave hive winter mount clock kid root'.split(' ').map(g => 'lc_' + g)]);          // strengthened, these cost 1 less
/* ---- a run, and an island ---- */
// some islands are harder than others, so they ask for less. Never less than the one before, though
// daily islands keep the numbers they were made with, whatever happens to a run
const DAYGOAL = [800, 1200, 2000, 3200, 5000, 7500, 11000, 16000, 22500, 31500, 44000, 125000], curve = S => S.day ? st => DAYGOAL[Math.min(11, st)] : goalAt;
const PAIRUP = 1.25;          // how much more a perfect pair picked at the start has to do
const LASTGOAL = [80000, 180000, 360000], ARKGOAL = [2500000, 5200000, 14500000], LASTK = [2.3, 5, 9]; const needs = (S, key, st = S.stage, hard = S.hard) => CITY[key].last ? Math.round((visits(S) ? goalAt(st, 1) * (CITY[key].ark ? 1 : DOWN) * LASTK[CITY[key].last - 1] / (1 + .3 * (visits(S) - 1)) : (CITY[key].ark ? ARKGOAL : LASTGOAL)[CITY[key].last - 1]) * (1 + S.level * .3) * (S.rel.includes('crown') ? 1.2 : 1) * (S.paired ? PAIRUP : 1) * (S.asc ? 1.25 : 1) * (CITY[key].ark ? OR.chase(S) : 1) / 10) * 10 : Math.round(Math.max(curve(S)(st) * (CITY[key].k || 1), st && st < RUN ? curve(S)(st - 1) : 0) * (hard ? HARD : 1) * (1 + S.level * .3) * (S.rel.includes('crown') ? 1.2 : 1) * (S.paired ? PAIRUP : 1) * (S.angry ? 1.35 : 1) * (1 - LIGHTER * (S.light || 0)) * (S.asc ? 1.25 : 1) / 10) * 10;
// what: chosen before the run. h: the second huge move, m: the card that's mastered, b: a blessing to start with, a: the ascended form
function newRun(seed, level = 0, god = 'storm', open = null, endless = 0, lv = 6, what = null) {
  const S = { v: 9, seed, rng: seed | 0, level, stage: 0, deck: [], rel: [], faith: 0, phase: 'city', god, open, boss: [], best: 0, bestChain: 0, over: 0, total: 0, id: 1, endless, lv, power: 0 };
  for (const k of GOD[god].deck.split(' ')) S.deck.push({ id: k, u: 0, n: S.id++ });
  if (god == 'beast') S.eat = lv > 9 ? MEAL : lv > 4 ? MEAL >> 1 : 0; if (god == 'hive') S.bees = BEES + (lv > 9 ? 9 : lv > 4 ? 3 : 0);
  PERKS[god].forEach((q, n) => { if (!perk(S, n)) return; for (const id of (q.up || '').split(' ')) { const c = S.deck.find(c => c.id == id && !c.u); if (c) c.u = 1; } if (q.add) S.deck.push({ id: q.add, u: 0, n: S.id++ }); }); if (god == 'trick' && lv > 4) S.deck.push({ id: pick(S, LOOT.filter(k => C[k].tier > 0)), u: 0, n: S.id++ });
  if (what) { if (what.a && great(S, 2)) S.asc = 1; if (S.asc && god == 'trick') { const n = S.deck.length; S.deck = []; for (const id of ['swit', 'swit', ...shuffle(S, LOOT).slice(0, n - 2)]) S.deck.push({ id, u: 1, n: S.id++ }); }
    if (great(S, 1)) { if (what.h) S.big2 = 1; if (what.m) for (const c of S.asc && god == 'trick' ? S.deck.slice(0, 2) : S.deck.filter(c => c.id == what.m)) c.u = c.m = 1; if (what.b && gifts(god, lv).includes(what.b)) S.rel.push(what.b); } }
  // started as a perfect pair: it's two gods from the first island on, so everything asks for a little more
  if (what?.p && PAIR[what.p] && PAIR[what.p].body == god) { SO.fuse(S, PAIR[what.p].soul); S.paired = 1; S.eclipsed = 1; }
  startCity(S, 'hamlet'); return S;
}
const tile = () => ({ h: 1, b: null, hp: 0, tree: 0, wet: 0, ice: 0, oil: 0, rub: 0, def: null, volc: 0, frog: 0, gold: 0, zzz: 0, tick: 0, tnt: 0, big: 0, slab: 0, root: 0, bmp: 0, mir: 0, len: 0, pri: 0, sol: 0, air: 0, gas: 0, mark: 0, dug: 0, may: 0, dom: 0, plt: 0 });
const within = n => Array.from({ length: NN }, (_, i) => i).filter(i => square(i, MID) <= n);          // the middle of an island
function startCity(S, key) {
  S.domes = null;   const K = cityOf(S, key); size(K.size || 7); S.city = key; if (K.boss) (S.boss = S.boss || []).push(key); S.phase = 'play'; S.turn = 1; S.turns = (K.turns || TURNS) + (S.rel.includes('extra') ? 1 : 0) + (K.ark && OR.days(S) < 1 ? 1 : 0); S.score = 0; S.goal = needs(S, key); S.light = 0; if (S.prep == 'turn') S.turns++; S.heat = 0; S.hot = 0; S.burnt = []; S.volt = 0; S.omen = 0; S.last = null; S.carry = 0; S.fear = {}; S.clouds = []; S.grem = S.ecl = S.cityPlays = S.xtra = 0; S.dome = 0; S.mist = null; S.beast = null; S.hole = null; S.lastKind = null; S.mute = 0; S.reach = S.rel.includes('mass') ? 1 : 0; S.echo = 0; S.kept = S.next = 0; S.rage = S.god == 'fury' && perk(S, 0) ? 5 : 0; S.laws = S.rel.includes('lb_idol') ? S.laws || [] : []; S.laid = S.zeal = S.grit = 0; const ball0 = S.ball; S.ball = null; S.symp = null; S.popped = S.keepP = 0; const grew = S.god == 'snake' && S.snake && perk(S, 2) ? Math.max(0, S.snake.len - S.snake.len0) >> 1 : 0; S.snake = null; S.firsts = []; S.fallen = []; S.backs_ = []; S.stopped = 0; S.foe = null; S.gulp = S.steps = 0; S.hugeUsed = 0; S.lag = 0; S.angry = 0; S.place = null; S.lune = perk(S, 0) ? 1 : 0; S.holdm = 0; S.wind = Math.floor(rand(S) * 4);
  // rolling ground: a few bumps and a few dips
  const g = Array(NN).fill(0), bump = (n, v) => { for (let k = 0; k < n; k++) { const c = Math.floor(rand(S) * NN); for (let i = 0; i < NN; i++) { const d = Math.hypot(X(i) - X(c), Y(i) - Y(c)); g[i] += v * Math.max(0, 1 - d / 2.4); } } }; bump(2 + K.hills, 1); bump(3, -1);
  S.t = g.map(v => ({ ...tile(), h: v > .42 ? 2 : v < -.36 ? 0 : 1 }));
  if (K.map) [...K.map.replace(/,/g, '')].forEach((c, i) => { const t = S.t[i]; if (c == '~') Object.assign(t, { sea: 1, wet: 2, h: 0 }); else if (c == 'r') Object.assign(t, { wet: 2, h: 0 }); else if (c == 'v') Object.assign(t, { volc: 3, h: 2 }); else if (c != '#') t.h = +c; });
  const land = S.t.map((_, i) => i).filter(i => !solid(S, i)), order = shuffle(S, land); for (const i of order.slice(0, K.trees)) S.t[i].tree = 1;
  const free = shuffle(S, land.filter(i => !S.t[i].tree)), n = Math.min(free.length, Math.round((24 + Math.min(10, S.stage) + Math.floor(rand(S) * 3)) * (K.full ? 1 : K.size > 7 ? land.length / 49 : Math.min(1, land.length / 46)))); for (const i of free.slice(0, n)) raise(S, i, weigh(S, K.pool)); if (K.wild) for (const i of land) if (!S.t[i].b || rand(S) < .5) S.t[i].tree = 1;
  for (const [f, q] of [['wet', K.wet], ['ice', K.ice]]) if (q) for (const i of order.slice().sort((a, b) => f == 'wet' ? S.t[a].h - S.t[b].h : S.t[b].h - S.t[a].h).slice(0, q)) S.t[i][f] = 2;     // 2 stays all game
  const guard = (K.guard || 0) + Math.min(9, Math.max(0, S.stage - 3)) + (K.half ? Math.round(n * .45) : 0) + (S.hard ? 4 : 0) + (K.size > 7 ? 4 : 0); for (let k = 0; k < guard; k++) protect(S, pick(S, fears(S)));
  const dry = o => { const q = o.filter(i => land.includes(i)); return q.length ? q : land; };
  if (S.god == 'mount') { const c = pick(S, dry(within(2))); S.t[c] = { ...tile(), h: 2, volc: perk(S, 0) ? 10 : 8 }; }
  const inner = within(1), clear = i => { S.t[i] = { ...tile(), h: 1 }; };
  if (S.god == 'beast') { const c = pick(S, dry([0, N - 1, NN - N, NN - 1, N >> 1, MID - (N >> 1), MID + (N >> 1), NN - 1 - (N >> 1)])); clear(c); S.beast = { i: c, dir: 1 }; } if (S.god == 'void') { S.hole = pick(S, dry(inner)); clear(S.hole); } if (S.god == 'hive') { if (S.bees == null) S.bees = BEES; S.extra = S.jelly = S.waggle = 0; S.t[pick(S, dry(inner))].nest = 2; }
  const some = (n, f) => shuffle(S, land.filter(i => !solid(S, i))).slice(0, n).forEach(f), own = k => S.rel.includes(k);
  if (own('spout_')) some(8, i => { S.t[i].wet = S.t[i].wet || 1; }); if (own('pitch')) some(8, i => { if (!S.t[i].wet) S.t[i].oil = 1; }); if (own('first_')) some(8, i => { S.t[i].ice = S.t[i].ice || 1; }); if (own('old')) some(5, i => { S.t[i].gho = 1; }); if (own('nectar')) some(8, i => { S.t[i].honey = 1; }); if (own('comb')) some(1, i => { S.t[i].nest = (S.t[i].nest || 0) + 2; });
  { const on = n => perk(S, n), g = S.god, full = n => shuffle(S, land.filter(i => S.t[i].b && !solid(S, i))).slice(0, n);
    if (on(0)) { if (g == 'storm') full(5).forEach(i => { S.t[i].chg = 1; }); if (g == 'tide') land.filter(i => !solid(S, i)).sort((a, b) => S.t[a].h - S.t[b].h).slice(0, 6).forEach(i => { S.t[i].wet = S.t[i].wet || 1; }); if (g == 'void') full(6).forEach(i => { S.t[i].flo = 1; }); if (g == 'grave') some(on(2) ? 6 : 3, i => { S.t[i].gho = 1; }); if (g == 'furnace') some(6, i => { if (!S.t[i].wet) S.t[i].oil = 1; }); if (g == 'winter') some(on(2) ? 14 : 6, i => { S.t[i].ice = S.t[i].ice || 1; }); if (g == 'debt') full(6).forEach(i => { S.t[i].owe = 2; }); if (g == 'mirr') shuffle(S, land.filter(i => i < MID && S.t[i].b && !solid(S, NN - 1 - i))).slice(0, 4).forEach(i => raise(S, NN - 1 - i, S.t[i].b)); if (g == 'clock') full(2).forEach(i => { S.t[i].tick = 2; S.t[i].tnt = 3; }); }
    if (on(1)) { if (g == 'hive') some(6, i => { S.t[i].honey = 1; }); if (g == 'sleep') full(6).forEach(i => { S.t[i].zzz = 1; }); }
    if (on(2)) { if (g == 'debt') full(12).forEach(i => { S.t[i].owe = (S.t[i].owe || 0) + 1; }); if (g == 'arch') full(12).filter(i => !B[S.t[i].b].tall).slice(0, 3).forEach(i => { S.t[i].tall = 1; }); if (g == 'mount') some(1, i => { S.t[i] = { ...tile(), h: 2, volc: 4 }; }); if (g == 'clock' && K.boss) S.turns++; }
    if (g == 'sleep') S.kept = on(2) ? 3 : on(0) ? 1 : 0; }
  if (S.god == 'sleep' && own('eider')) S.kept += 2; if (own('cuckoo')) some(4, i => { S.t[i].tick = 2; S.t[i].tnt = 3; }); if (S.god == 'snake') { const c = pick(S, dry([0, 1, N - 2, N - 1, N, 2 * N - 1, NN - 2 * N, NN - N - 1, NN - N, NN - N + 1, NN - 2, NN - 1])); clear(c); const len0 = LONG + (own('longer') ? 4 : 0) + (perk(S, 0) ? 2 : 0); S.snake = { b: [c], len: len0 + grew, len0, ate: 0 }; }
  if (S.god == 'arch') shuffle(S, land.filter(i => !S.t[i].b && !S.t[i].tree && !solid(S, i))).slice(0, perk(S, 0) ? 5 : 3).forEach(i => raise(S, i, 'spire'));
  if (own('twin')) some(1, i => { S.t[i] = { ...tile(), h: 2, volc: 6 }; }); if (own('found')) shuffle(S, land.filter(i => !S.t[i].b && !S.t[i].tree && !solid(S, i))).slice(0, 5).forEach(i => raise(S, i, 'spire')); if (own('pairs')) shuffle(S, land.filter(i => i < MID && S.t[i].b && !solid(S, NN - 1 - i))).slice(0, 6).forEach(i => raise(S, NN - 1 - i, S.t[i].b));
  for (const [q, n, b] of [['petr_', 3, 'petrol'], ['zoo_', 2, 'zoo']]) if (own(q)) shuffle(S, land.filter(i => S.t[i].b != b && !S.t[i].nest && !solid(S, i) && !(S.beast && S.beast.i == i) && !(S.snake && S.snake.b.includes(i)))).sort((i, j) => (S.t[i].b ? 1 : 0) - (S.t[j].b ? 1 : 0)).slice(0, n).forEach(i => raise(S, i, b));          // on free tiles if there are any
  if (K.ice0) some(K.ice0, i => { if (!S.t[i].wet) S.t[i].ice = 1; }); if (K.gold) shuffle(S, land.filter(i => S.t[i].b && !solid(S, i))).slice(0, K.gold).forEach(i => { S.t[i].gold = 5; });
  if (key == 'last3') { S.t[MID] = { ...tile(), h: 2 }; raise(S, MID, 'rocketb'); S.t[MID].hp = rocketHp(S); S.t[MID].gold = Math.max(1, Math.round(S.goal / 900)); }
  if (key == 'ark3') { S.t[MID] = { ...tile(), h: 2 }; raise(S, MID, 'arkcore'); S.t[MID].hp = rocketHp(S, 1); S.t[MID].gold = Math.max(1, Math.round(S.goal / 1800)); }
  if (K.foe == 'shgen') { S.foe = { k: 'shgen', lit: [MID] }; for (const c0 of [MID - 2 * N, MID + 2 * N]) { const c = [c0, c0 - 1, c0 + 1, MID - 2, MID + 2].find(i => !solid(S, i) && !taken(S, i) && !UNIQ.has(S.t[i].b)); if (c == null) continue; S.t[c] = { ...tile(), h: S.t[c].h }; raise(S, c, 'shgen'); S.t[c].hp += 4 * visits(S); } }
  else if (K.foe) { S.foe = { k: K.foe }; if (B[K.foe]) { const c = [K.foe == 'lamp' || K.foe == 'gravi' ? MID : MID - N, MID, MID - N, MID - N - 1, MID - N + 1, MID - 1, MID + 1, MID + N].find(i => !solid(S, i) && !(S.beast && S.beast.i == i) && !(S.snake && S.snake.b.includes(i))) ?? MID; S.t[c] = { ...tile(), h: S.t[c].h }; raise(S, c, K.foe); S.t[c].hp += Math.min(5, Math.floor(S.stage / 3)); S.foe.at = c; } if (K.foe == 'lamp') S.foe.side = Math.floor(rand(S) * 4); if (K.foe == 'lamp' || K.foe == 'robot') S.foe.lit = beamOn(S.foe); if (K.foe == 'den') S.foe.loot = []; }
  if (key == 'palace') { const c = [MID, MID - N, MID - 1, MID + 1, MID + N].find(i => !solid(S, i) && !(S.beast && S.beast.i == i)) ?? MID; S.t[c] = { ...tile(), h: 1 }; raise(S, c, 'palace'); S.t[c].gold = Math.max(1, Math.round(S.goal / 900)); }
  S.tilts = S.joins = S.lines = 0; if (S.god == 'kid' && perk(S, 0)) shuffle(S, land.filter(i => S.t[i].b && !UNIQ.has(S.t[i].b) && !solid(S, i))).slice(0, 3).forEach(i => { S.t[i].big = 2; });
  if (S.god == 'mason') { const n = 5 + (perk(S, 0) ? 4 : 0) + (own('setst') ? 6 : 0); if (n) some(n, i => { S.t[i].slab = 1; }); }
  if (S.god == 'root') { const c = pick(S, dry(inner)); S.t[c].root = 1; spread(S, 7 + (perk(S, 0) ? 4 : 0) + (own('peren') ? 6 : 0)).forEach(i => { S.t[i].root = 1; }); }
  if (S.god == 'pin') shuffle(S, land.filter(i => !S.t[i].b && !solid(S, i))).slice(0, 5 + (perk(S, 0) ? 2 : 0)).forEach(i => { S.t[i].bmp = 1; S.t[i].tree = 0; });
  S.pot = S.god == 'cook' ? perk(S, 0) ? S.asc ? ['brick'] : ['brick', 'steel'] : [] : null; S.dish = null; S.spice = S.spoon = S.plung = 0;
  S.line = null; if (S.god == 'rail') { S.cars = S.cars || 0; S.ate = S.ate || 0; S.far = 0; S.coal = S.steam = S.trips = 0; S.line = [pick(S, dry((m => [m, MID - m, MID + m, NN - 1 - m, m - 1, m + 1, MID - m - N, MID - m + N, MID + m - N, MID + m + N, NN - 2 - m, NN - m])(N >> 1)))]; S.line.push(...rails(S, MID, 5 + (perk(S, 0) ? 2 : 0) + (own('sleeprs') ? 5 : 0))); S.lay = 6 + (perk(S, 0) ? 2 : 0) + (own('sleeprs') ? 5 : 0); }
  if (S.god == 'choir') { const c = shuffle(S, [MID, ...N8[MID]]); (own('lb_choir') ? [1, 2, 3] : perk(S, 0) ? [2] : []).forEach((v, z) => { S.t[v == 2 ? MID : c.filter(j => j != MID)[z]].voc = v; }); }
  if (S.god == 'idol' && perk(S, 2) && S.laws.length < roomFor(S)) S.laws.push({ id: pick(S, LAWS.filter(k => !S.laws.some(l => l.id == k))), u: 0 });
  if (S.god == 'chess') { const put_ = (m, x, y) => { const c = freeNear(S, at(x, y)), j = c < 0 ? at(x, y) : c; if (c < 0) clear(j); S.t[j].man = m; S.t[j].tree = 0; }, m = N >> 1, y = N - 1; put_('n', m - 1, y); put_('b', m + 1, y); put_('p', m - 2, y - 1); put_('p', m + 2, y - 1); if (perk(S, 0)) put_('p', m, y - 1); if (own('openg')) put_('r', 0, y); if (own('lb_chess')) put_('q', m, y); }
  if (S.god == 'paint') { if (perk(S, 0)) plus(MID).forEach(j => { if (!S.t[j].sea && !S.t[j].volc) S.t[j].pnt = 1; }); if (own('primer')) shuffle(S, land.filter(i => !S.t[i].volc)).slice(0, 10).forEach(i => { S.t[i].pnt |= 1 << Math.floor(rand(S) * 3); }); }
  if (S.god == 'flake') { const c = pick(S, dry([NN - N, NN - 1, MID + N * (N >> 1), MID - (N >> 1), MID + (N >> 1)])); clear(c); S.ball = { i: c, n: (own('lb_flake') ? Math.min(25, ball0?.n || 0) : perk(S, 2) ? Math.floor((ball0?.n || 0) / 3) : 0) + (perk(S, 0) ? 3 : 0), d: towards(c, MID) }; if (own('fresh_')) some(12, i => { S.t[i].snw = 1; }); }
  S.gun = S.god == 'gun' ? { m: loaded() } : null; if (S.gun && perk(S, 0)) S.gun.m[0] = 's'; S.show = S.calm = S.edge = S.wraith = 0; S.ronin = null;
  if (S.god == 'germ') { S.symp = { c: 0, f: perk(S, 2) ? 1 : 0, r: 0, h: 0 }; shuffle(S, land.filter(i => S.t[i].b && !UNIQ.has(S.t[i].b))).slice(0, (perk(S, 0) ? 2 : 0) + (own('kinderg') ? 4 : 0)).forEach(i => { S.t[i].sick = 1; }); }
  if (key == 'dome') S.dome = 5 + S.stage; if (key == 'mist') S.mist = Array(NN).fill(1);
  S.ruins = {}; S.shored = S.dear = S.unbrick = S.bricks = 0; S.ray = null; S.pail = []; PANR.fresh(S); S.trees0 = S.t.flatMap((t, i) => t.tree ? [i] : []); PANR.START[S.god]?.(S, { perk: n => perk(S, n), own, land, dry, clear, some }); SP.settleIn(S, key); OR.settle(S); TW.settle(S); if (S.soul) SO.hook.start(S);
  if (S.n0 == null) S.n0 = S.stage ? -1 : S.id; S.draw = shuffle(S, S.deck.map(c => ({ ...c }))); GROW_.first(S); S.hand = []; S.disc = []; S.fresh = 1; S.top_ = 0; deal(S); if (S.prep == 'wrath') S.wrath += S.god == 'vamp' ? 6 : 3; if (S.prep == 'cards') pull(S, 3); S.prep = null; if (own('wgift')) { const c = { id: pick(S, spat(S)), u: 1, n: S.id++, free: 1 }; if (S.god == 'fate') c.p = 1 + Math.floor(rand(S) * 6); S.hand.push(c); }
  if (perk(S, 0)) { if (S.god == 'gale') S.gusty = 1;  }
  if (perk(S, 2)) { if (S.god == 'choir') S.echo = 1; if (S.god == 'furnace') S.hot = 5; if (S.god == 'mirr') S.kal = 1; if (S.god == 'fury') pull(S, 2); if (S.god == 'void') { S.reach++; S.once = 1; } }
}
const els = S => new Set([...S.deck.map(c => C[c.id].el), ...(S.god == 'mount' ? ['fire'] : [])]), fears = S => { const e = els(S), o = Object.keys(DEF).filter(k => e.has(DEF[k].el)); return o.length ? o : Object.keys(DEF); };
const solid = (S, i) => S.t[i].volc || S.t[i].sea || S.t[i].bmp || S.t[i].man || S.t[i].may || i === S.hole || !!S.ball && S.ball.i === i;      // nothing can be built here
const taken = (S, i) => !!(S.beast && S.beast.i == i || S.snake && S.snake.b.includes(i));      // something is standing here
const lit = (S, i) => !!S.foe && !!S.foe.lit && S.foe.lit.includes(i);                          // in the light of the lighthouse, and next to the robot, nothing can be hurt
const covered = (S, i) => S.dome > 0 && square(i, MID) < 3 || !!S.t[i].dom && SP.domed(S, i) || lit(S, i);
// a quarter of the island, seen from the lighthouse. It turns clockwise
const beamOn = f => f.k == 'robot' ? N8[f.at].slice() : Array.from({ length: NN }, (_, i) => i).filter(i => { const x = X(i) - X(f.at), y = Y(i) - Y(f.at); return [x >= 0 && y < 0, x > 0 && y >= 0, x <= 0 && y > 0, x < 0 && y <= 0][f.side]; });
function raise(S, i, b) { const t = S.t[i]; t.big = t.bal = t.air = t.plt = 0; t.owe = t.tall = t.zzz = t.guilt = t.sick = t.soil = t.fang = t.nose = 0; t.gold = 0; t.b = b; t.hp = B[b].hp; t.rub = 0; t.tree = 0; t.def = null; t.flo = 0; t.rot = 0; }
function protect(S, d) { const o = S.t.map((_, i) => i).filter(i => S.t[i].b && !S.t[i].def); if (o.length) { const i = o.sort((a, b) => B[S.t[b].b].v - B[S.t[a].b].v)[Math.floor(rand(S) * Math.min(8, o.length))]; S.t[i].def = d; return i; } return -1; }
// roots creep to the free side that's closest to being closed in
const GROW = 4, shut = (S, j) => j < 0 || S.t[j].sea || S.t[j].root || S.t[j].volc;
function spread(S, n) { const o = [], has = i => S.t[i].root || o.includes(i); while (n-- > 0) { let b = -1, bv = -1; for (let i = 0; i < NN; i++) { if (has(i) || solid(S, i) || covered(S, i) || S.t[i].def == 'weedk' && !S.mute || !NB[i].some(j => j >= 0 && has(j))) continue; const v = NB[i].filter(j => j < 0 || has(j) || S.t[j].sea).length + (S.t[i].b ? .6 : 0) + rand(S) * .5; if (v > bv) { bv = v; b = i; } } if (b < 0) break; o.push(b); } return o; }
const swallowed = S => S.t.map((_, i) => i).filter(i => S.t[i].b && S.t[i].root && (S.t[i].def != 'weedk' || S.mute) && NB[i].filter(j => shut(S, j)).length >= (S.rel.includes('strang') ? 3 : 4));
// the Mason's pieces: how many ways a piece can be turned, and which tiles it covers. At the edge it moves over until it fits
const turnsOf = id => { const p = C[id]?.piece; return id == 'ringd' ? 2 : C[id]?.cut ? 4 : !p ? 1 : id == 'brick' ? 1 : ['plank', 'zig', 'zag'].includes(id) ? 2 : 4; };
const pieceOn = (id, i, r = 0) => { let p = C[id].piece; for (let z = r % turnsOf(id); z > 0; z--) p = p.map(([a, b]) => [-b, a]); const x = p.map(q => q[0]), y = p.map(q => q[1]), cx = Math.max(-Math.min(...x), Math.min(N - 1 - Math.max(...x), X(i))), cy = Math.max(-Math.min(...y), Math.min(N - 1 - Math.max(...y), Y(i))); return p.map(([a, b]) => at(cx + a, cy + b)); };
// what filling lines is worth: the more at once, the higher the chain goes
const LINEUP = [0, 1, 7, 15, 25], lineUp = (S, n) => S.god == 'mason' ? LINEUP[Math.min(4, n)] + 10 * Math.max(0, n - 4) : 3 * n;
// the Mason's rows and columns: which are full, or how many gaps are left
const gapsOf = S => LINES.map(l => l.filter(i => !solid(S, i))).filter(l => l.length > 2).map(l => ({ l, gaps: l.filter(i => !S.t[i].slab) }));
// the Conductor: more track from the end of the line, by the shortest way that doesn't cross what's there. It stops as close as it can get
function rails(S, to, n) {
  const L = S.line, e = L.at(-1), d = Array(NN).fill(1e9), from = [], left = new Set(d.keys()); d[e] = 0; while (left.size) { let c = -1; for (const k of left) if (d[k] < 1e9 && (c < 0 || d[k] < d[c])) c = k; if (c < 0) break; left.delete(c); for (const k of NB[c]) if (k >= 0 && !L.includes(k) && !S.t[k].volc && d[c] + (S.t[k].sea ? 4 : 1) < d[k]) { d[k] = d[c] + (S.t[k].sea ? 4 : 1); from[k] = c; } }
  let b = -1; for (let k = 0; k < NN; k++) if (k != e && d[k] < 1e9 && (b < 0 || gap(k, to) < gap(b, to) || gap(k, to) == gap(b, to) && d[k] < d[b])) b = k; if (b < 0) return []; const o = []; for (let c = b; c != e; c = from[c]) o.unshift(c); return o.slice(0, n);
}
// before the first card, the player can lay the first tiles anywhere: from a start of their own, on to wherever they tap
const layAt = (S, i) => !S.t[i].volc && !S.t[i].sea && !S.t[i].bmp, layable = S => S.god == 'rail' && !!S.lay && S.phase == 'play' && (S.justUp || S.turn == 1 && !S.played);
const ring_ = S => S.line && S.line.length > 3 && gap(S.line[0], S.line.at(-1)) == 1;          // a closed loop
// where a ball comes in: from the edge that's closest to the tile
function shotAt(S, i) { const x = X(i), y = Y(i), o = [x, y, N - 1 - x, N - 1 - y], d = o.indexOf(Math.min(...o)); return lane(d, d % 2 ? x : y); }
const lane = (d, n) => d == 0 ? { x: -1, y: n, d } : d == 1 ? { x: n, y: -1, d } : d == 2 ? { x: N, y: n, d } : { x: n, y: N, d };
// what three things in the pot turn into
const dishOf = o => o.length < 3 ? o[0] == o[1] ? o[0] : 'rest' : o[0] == o[1] && o[1] == o[2] ? o[0] : new Set(o).size == 3 ? 'menu' : 'rest';
// the Dealer: does this number go on after the last one?
const fits = (S, k) => S.anyp || k.id == 'acec' || !S.pip || !k.p || k.p == S.pip || k.p == S.pip + 1 || S.rel.includes('countd') && k.p == S.pip - 1 || (S.rel.includes('circle') || S.asc) && S.pip == (S.asc ? 4 : 6) && k.p == 1;
const sideOf = (S, i) => i == MID ? S.wind : towards(MID, i), sizeOf = t => Math.max(1, t.big || 1);
function pull(S, n) { while (n-- > 0 && S.hand.length < 9) { if (!S.draw.length) { S.mix = (S.mix || 0) + 1; S.draw = S.day ? shuffle({ rng: seedOf(S.day * 31 + S.mix) }, S.disc.slice().sort((a, b) => a.n - b.n)) : shuffle(S, S.disc); S.disc = []; } if (!S.draw.length) break; let c = S.draw.pop(); if (S.god == 'actor') c = PANR.DRAWN(S, c); if (c.zero) { c = { ...c }; delete c.zero; } if (S.god == 'fate') c.p = 1 + Math.floor((S.day ? rand({ rng: seedOf(S.day * 57 + (S.dealt = (S.dealt || 0) + 1)) }) : rand(S)) * (S.asc ? 4 : 6)); S.hand.push(c); } }
function deal(S) { const jar_ = S.wrath, less = S.fewer || 0; S.fewer = 0; OR.fresh(S); if (S.rel.includes('front')) shuffle(S, S.t.map((_, i) => i).filter(i => S.t[i].b && !covered(S, i))).slice(0, 5).forEach(i => { S.t[i].chg = 1; }); S.kal = 0; const last = S.rel.includes('overt') && S.turn >= S.turns; S.giant = S.anyp = S.moved = 0; S.seq_ = []; S.pip = 0; S.streak = S.god == 'fate' && perk(S, 2) ? 1 : 0; S.tilts = S.breathed = S.freed = S.backs = S.spoon = S.served = S.plung = S.spice = 0; S.dids = []; S.wrath = Math.min(24, 3 + (last ? 2 : 0) + (S.rel.includes('wrath') ? 1 : 0) + (S.rel.includes('crown') ? 1 : 0) + TW.wrath(S) + (S.kept || 0) + (S.next || 0)); if (S.god == 'vamp') S.wrath = PANR.jarDeal(S, jar_, S.wrath - 3); S.slept = S.fresh ? 0 : Math.min(12, S.kept || 0); S.kept = S.next = 0; S.grit = 0; S.temp = S.queens = S.core = S.widen = S.pops_ = S.show = S.calm = 0; if (S.gun && !S.gun.m.length) S.gun.m = loaded(); S.firsts = []; S.fallen = []; S.backs_ = []; S.stopped = 0; S.tricks = []; S.wilds = S.rel.includes('aces') ? 2 : 0; S.gusty = S.shaky = 0; S.played = 0; S.heat = CITY[S.city].hot ? 1 : 0; S.hot = S.rel.includes('cinder') ? (S.hot || 0) >> 1 : 0; S.burnt = []; S.mute = 0; S.carry = 0; const has = k => S.rel.includes(k), any = (n, f) => shuffle(S, S.t.map((_, i) => i).filter(i => !S.t[i].volc && !covered(S, i) && f(S.t[i]))).slice(0, n).map(i => S.t[i]);
  if (!S.ecl && !has('pat') && S.god != 'sleep') { S.disc.push(...S.hand); S.hand = []; } if (S.ecl) S.wrath += S.ecl; S.ecl = 0; if (S.god == 'luna') { if (S.holdm) { S.holdm--; S.lune = 2; } else if (!S.fresh && !S.asc) S.lune = (S.lune + 1) % 3; if (S.lune == 2 && has('lunar3')) S.wrath++; } S.fresh = 0; PANR.PREDEAL[S.god]?.(S); pull(S, 5 + TW.draws(S) + (last ? 2 : 0) + (has('draw') ? 1 : 0) + (has('memleak') ? 1 : 0) + (has('deviln') ? 2 : 0) - (has('bloodm') ? 1 : 0) - (has('pat') ? 1 : 0) - (S.asc && S.god == 'fury' ? 1 : 0) + (S.god == 'luna' && S.lune == 2 && perk(S, 2) ? 2 : 0) - less + SO.hook.draws(S)); if (S.soul) SO.hook.deal(S);
  if (S.asc && S.god == 'arch') shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b && !high_(S, j) && !UNIQ.has(S.t[j].b) && !covered(S, j))).slice(0, 5).forEach(j => { S.t[j].tall = 1; });
  if (S.god == 'glitch' && perk(S, 2)) S.hand.push({ id: other(S), u: 0, n: S.id++, free: 1 }); if (!S.rising) { foeTurn(S); OR.scheme(S); }
  { const n = TW.chill(S); if (n) for (const t of any(n, t => t.b && t.def != 'heat')) { t.ice = Math.max(t.ice, 1); t.wet = 0; } } if (has('cold')) for (const t of any(4, t => t.b && t.def != 'heat')) { t.ice = Math.max(t.ice, 1); t.wet = 0; } if (has('leak')) for (const t of any(4, t => !t.wet && !t.ice)) t.oil = 1; { const n = S.turn < 2 ? 0 : (has('pitch') ? 8 : 0) + (S.god == 'furnace' && perk(S, 0) ? 6 : 0); if (n) for (const t of any(n, t => !t.wet && !t.ice && !t.oil)) t.oil = 1; } if (has('goldh')) for (const t of any(1, t => t.b && !t.gold && !UNIQ.has(t.b))) t.gold = 4;
  TW.comesBack(S); S.kindz = []; S.idz = []; S.swell = null; if (!S.rising) PANR.DEAL[S.god]?.(S);
}

const gap = (i, j) => Math.abs(X(i) - X(j)) + Math.abs(Y(i) - Y(j)), square = (i, j) => Math.max(Math.abs(X(i) - X(j)), Math.abs(Y(i) - Y(j)));
const around = (i, n) => Array.from({ length: NN }, (_, j) => j).filter(j => j != i && square(i, j) <= n).sort((a, b) => square(i, a) - square(i, b) || Math.atan2(Y(a) - Y(i), X(a) - X(i)) - Math.atan2(Y(b) - Y(i), X(b) - X(i)));
const towards = (i, j) => { const dx = X(j) - X(i), dy = Y(j) - Y(i); return Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 0 : 2) : dy > 0 ? 1 : 3; };
// the Beast and the Serpent stay on land: round the water if there's a way, and only across it (a jump, a dive) if there isn't
function ashore(S, i) { if (!S.t[i].sea) return i; let b = i, bd = 99; for (let j = 0; j < NN; j++) if (!S.t[j].sea && gap(i, j) < bd) { bd = gap(i, j); b = j; } return b; }
function route(S, i, j) {
  j = ashore(S, j); const p = path(i, j); if (!p.some(k => S.t[k].sea)) return p;
  const d = Array(NN).fill(1e9), from = [], left = new Set(d.keys()); d[i] = 0;
  while (left.size) { let c = -1; for (const k of left) if (c < 0 || d[k] < d[c]) c = k; left.delete(c); if (c == j) break; for (const k of NB[c]) if (k >= 0 && d[c] + (S.t[k].sea ? 50 : 1) < d[k]) { d[k] = d[c] + (S.t[k].sea ? 50 : 1); from[k] = c; } }
  const o = []; for (let c = j; c != i; c = from[c]) if (!S.t[c].sea) o.unshift(c); return o.length ? o : [j];
}
const coast = S => { const o = []; for (let j of RING) { while (S.t[j].sea && j != MID) j = path(j, MID)[0]; if (!S.t[j].sea && !o.includes(j)) o.push(j); } return o; };          // the way round: the edge of the land
const path = (i, j) => { const o = []; let c = i; while (c != j && o.length < 14) { const d = towards(c, j); c = at(X(c) + D4[d][0], Y(c) + D4[d][1]); o.push(c); } return o.length ? o : [j]; };
const beam = (i, j, n) => { const o = [], [a, b] = D4[i == j ? 1 : towards(i, j)]; for (let z = 1; z <= n; z++) { const k = at(X(i) + a * z, Y(i) + b * z); if (k < 0) break; o.push(k); } return o; };
const best1 = (S, i) => { let k = -1; for (let j = 0; j < NN; j++) if (j != i && S.t[j].b && !covered(S, j) && (k < 0 || B[S.t[j].b].v > B[S.t[k].b].v)) k = j; return k; };
const along = (S, j) => { const [a, b] = D4[S.wind]; return a ? (a > 0 ? X(j) : N - 1 - X(j)) : b > 0 ? Y(j) : N - 1 - Y(j); };          // how far a tile lies from where the wind comes in
const nearest = (S, i, ok) => { let k = -1, g = 1e9; for (let j = 0; j < NN; j++) if (S.t[j].b && (!ok || ok(j))) { const q = gap(i, j) * 1000 - B[S.t[j].b].v; if (q < g) { g = q; k = j; } } return k; };
const MEAL = 35, power = S => Math.min(3, 1 + Math.floor((S.eat || 0) / MEAL));          // how much it has to eat to stomp 1 harder
/* ---- aiming: which tiles a card touches first ---- */
const down = (S, i, n) => { const o = []; let x = X(i), y = Y(i); const [a, b] = D4[S.wind]; while (n-- > 0) { const j = at(x, y); if (j < 0) break; o.push(j); x += a; y += b; } return o; };
function topple(S, i, d) { const o = [i], n = high_(S, i) + (high_(S, i) ? (S.god == 'arch' ? 1 : 0) + (S.rel.includes('steep') ? 1 : 0) + (S.rel.includes('heavy') ? 1 : 0) : 0); for (let z = 1; z <= n; z++) { const j = at(X(i) + D4[d][0] * z, Y(i) + D4[d][1] * z); if (j >= 0) o.push(j); } return o; }
function beamTo(a, b) { const o = [], n = Math.max(1, Math.abs(X(a) - X(b)), Math.abs(Y(a) - Y(b))); for (let z = 0; z <= n; z++) { const j = Math.round(Y(a) + (Y(b) - Y(a)) * z / n) * N + Math.round(X(a) + (X(b) - X(a)) * z / n); if (!o.includes(j)) o.push(j); } return o; }
const nearN = (S, i, n) => S.t.map((_, j) => j).filter(j => S.t[j].b).sort((a, b) => gap(i, a) - gap(i, b) || a - b).slice(0, n);
function aim(S, k, i) {
  if (isAgain(k)) return S.last ? aim(S, S.last, i) : [];
  const u = k.u; if (C[k.id].cut) return cutOn(S, i, k.r, u && k.id == 'scut' ? 99 : C[k.id].cut + (u && k.id == 'sdeep' ? 2 : 0)); switch (k.id) {
    case 'gshot': case 'gtwo': { const q = bulletOf(S); return q.b ? (T => [...new Set([...T, ...(S.t[T.at(-1)].b ? N8[T.at(-1)] : [])])])(flightOf(S, i, 1)) : flightOf(S, i, q.n + (u && k.id == 'gshot' ? 1 : 0)); } case 'gric': { const o = [flightOf(S, i, 1).at(-1)]; for (let z = u ? 5 : 3; z > 0; z--) { const j = nearest(S, o.at(-1), j => !o.includes(j)); if (j < 0) break; o.push(j); } return o; }
    case 'lc_gun': return u ? [0, -1, 1].flatMap(d => { const j = at(X(i) + d, Y(i)); return j < 0 ? [] : line_(j); }) : line_(i);
    case 'vines': case 'rain': case 'frost': case 'oil': return u ? [i, ...N8[i]] : plus(i);
    case 'meteor': return plus(i); case 'slide': { const o = [i]; let c = i; while (o.length < (u ? 6 : 4)) { const f = NB[c].filter(j => j >= 0 && !o.includes(j) && S.t[j].h <= S.t[c].h && !S.t[j].volc); if (!f.length) break; f.sort((a, b) => S.t[a].h - S.t[b].h || (S.t[b].b ? 1 : 0) - (S.t[a].b ? 1 : 0) || a - b); o.push(c = f[0]); } return o; } case 'whale': case 'rot': case 'cloud': case 'judge': case 'hail': case 'frogs': return [i, ...N8[i]];
    case 'bill': return [i, ...N8[i]]; case 'spire': { const o = down(S, i, N).filter(j => !S.t[j].b && !solid(S, j) && !covered(S, j) && !(S.beast && S.beast.i == j)); return o.slice(0, u ? 3 : 1); } case 'row': return down(S, i, u ? 7 : 4).filter(j => !S.t[j].b && !solid(S, j) && !covered(S, j)); case 'shove': return S.t[i].b ? topple(S, i, bestWay(S, i)) : [i]; case 'refl': return u ? plus(i) : [i]; case 'ray': return beamTo(i, NN - 1 - i);
    case 'movec': { const n = (u ? 4 : 2) + (S.temp || 0) + onAsc(S), a = pieceFor(S, i, n); return a < 0 ? [i] : walkOf(S, a, i, n).way; } case 'gambit': { const a = men(S).sort((a, b) => gap(i, a) - gap(i, b) || a - b)[0]; return a == null ? [i] : [a, ...N8[a]]; }
    case 'redp': return [i, ...N8[i]]; case 'sneezec': return u ? [i, ...N8[i]] : plus(i); case 'bluep': return bands(S, i)[1]; case 'yellp': return slant(i, 2); case 'popc': case 'bucket': { const o = [...patchOf(S, i).keys()]; return o.length ? o : [i]; } case 'stripes': return bands(S, i).flat(); case 'monoc': case 'superb': return S.t[i].b ? [i, ...S.t.map((_, j) => j).filter(j => j != i && S.t[j].b == S.t[i].b)] : [i];
    case 'pushb': return S.ball ? ray_(S.ball.i, toBall(S, i)) : [i]; case 'kickb': return S.ball ? ray_(S.ball.i, toBall(S, i)).slice(0, u ? 4 : 2) : [i]; case 'curlb': return S.ball && i != S.ball.i ? route(S, S.ball.i, i).slice(0, u ? 9 : 6) : [i]; case 'hopb': return [i, ...N8[i]];
    case 'accuse': return u ? [i, ...N8[i]] : plus(i); case 'sopr': case 'alto': case 'bassv': return ringOf(i, C[k.id].voice); case 'solo': { const c = singers(S).sort((a, b) => gap(i, a) - gap(i, b))[0]; return c == null ? [i] : ringOf(c, S.t[c].voc); } case 'tour': { const c = singers(S).sort((a, b) => gap(i, b) - gap(i, a))[0]; return c == null ? [i] : [i, ...ringOf(i, S.t[c].voc)]; }
    case 'slash': return u ? [i, ...N8[i]] : plus(i); case 'hours': return plus(i); case 'lulla': case 'wallop': return [i, ...N8[i]]; case 'tbomb': return [i, ...N8[i]];
    case 'fu_sw': case 'fu_ww': case 'fu_eb': case 'fu_eg': return [i, ...around(i, 2)]; case 'fu_wv': return [i, ...around(i, 3)]; case 'fu_fv': return [i, ...around(i, u ? 4 : 3)]; case 'fu_sf': return down(S, i, N); case 'fu_fe': return [i, ...N8[i]]; case 'fu_we': case 'fu_wl': return aim(S, { id: 'jet', u: 0 }, i); case 'fu_wg': return bands(S, i)[1].sort((a, b) => along(S, a) - along(S, b)); case 'fu_gv': return slant(i, N); case 'fu_bg': return nearN(S, i, u ? 14 : 10);
    case 'fu_sk': return bands(S, i).flat(); case 'fu_wk': return [...S.t.keys()].filter(j => X(j) == X(i)).concat([...S.t.keys()].filter(j => Math.abs(X(j) - X(i)) == 1)); case 'fu_vk': return [...S.t.keys()].filter(j => X(j) == X(i) || Y(j) == Y(i)); case 'fu_kk': return S.t[i].b ? [i, ...S.t.map((_, j) => j).filter(j => j != i && S.t[j].b && S.t[j].hp == S.t[i].hp).sort((a, b) => gap(i, a) - gap(i, b) || a - b).slice(0, 9)] : [i];
    case 'fu_sr': return [...S.t.keys()].filter(j => X(j) == X(i)).reverse().concat([...S.t.keys()].filter(j => Math.abs(X(j) - X(i)) == 1)); case 'fu_wr': return [i, ...N8[i]]; case 'fu_fr': return coneOf(i); case 'fu_er': return flightOf(S, i, u ? 14 : 10); case 'fu_vr': return bounced(i, u ? 6 : 4); case 'fu_kr': return halvesOf(S, i).flat();
    case 'fu_sv': return S.t[i].b ? [i, ...S.t.map((_, j) => j).filter(j => j != i && S.t[j].b == S.t[i].b).sort((a, b) => gap(i, a) - gap(i, b) || a - b)] : [i]; case 'fu_gl': return S.t[i].b ? [i, ...S.t.map((_, j) => j).filter(j => j != i && S.t[j].b && B[S.t[j].b].m == B[S.t[i].b].m).sort((a, b) => gap(i, a) - gap(i, b) || a - b)] : [i];
    case 'lc_mirr': return [...new Set([i, NN - 1 - i, Y(i) * N + N - 1 - X(i), (N - 1 - Y(i)) * N + X(i), X(i) * N + Y(i), (N - 1 - X(i)) * N + Y(i), X(i) * N + N - 1 - Y(i), (N - 1 - X(i)) * N + N - 1 - Y(i)])]; case 'lc_mason': return [i, ...around(i, 2)]; case 'moonb': return plus(i); case 'silver': case 'moonf': case 'knead': return [i, ...N8[i]]; case 'wolves': return nearN(S, i, u ? 5 : 3); case 'swat': return S.t[i].b ? rowTo(S, i, edgeDir(S, i)) : [i]; case 'yarn': return down(S, i, N); case 'zoom': return S.t.map((_, j) => j).filter(j => X(j) == X(i) || Y(j) == Y(i)); case 'delrow': return S.t.map((_, j) => j).filter(j => Y(j) == Y(i));
    case 'tablec': case 'u_cat': case 'tilt': case 'settle': { const [a, b] = D4[sideOf(S, i)]; return S.t.map((_, j) => j).filter(j => { const n = at(X(j) + a, Y(j) + b); return !S.t[j].sea && (n < 0 || S.t[n].sea); }); } case 'scoot': { const d = scootDir(S, i); return d < 0 ? [i] : [i, ...runOf(S, i, d).all]; } case 'stackb': return u ? [i, ...around(i, 2)] : [i, ...N8[i]]; case 'tidy': return S.t[i].b ? [i, ...S.t.map((_, j) => j).filter(j => j != i && S.t[j].b == S.t[i].b)] : [i];
    case 'plank': case 'post': case 'brick': case 'ell': case 'jay': case 'zig': case 'zag': return pieceOn(k.id, i, k.r); case 'crossb': return plus(i); case 'monol': return [i, ...N8[i]];
    case 'pinb': case 'lspin': case 'multib': case 'bowl': { const q = shotAt(S, i), o = id_ => { const p = lane(q.d, id_), r = []; let x = p.x, y = p.y; for (let z = 0; z < N; z++) { x += D4[q.d][0]; y += D4[q.d][1]; r.push(at(x, y)); if (k.id != 'bowl' && (S.t[at(x, y)].b || S.t[at(x, y)].bmp)) break; } return r; }, n = q.d % 2 ? q.x : q.y; return (k.id == 'multib' ? [n - 1, n, n + 1].filter(z => z >= 0 && z < N) : [n]).flatMap(o); }
    case 'chop': case 'taste': case 'bump': case 'derail': return [i]; case 'fpan': { const x = Math.max(1, Math.min(N - 2, X(i))); return [-1, 0, 1].map(d => at(x + d, Y(i))); } case 'soup': return plus(i); case 'tipp': return [i]; case 'bakeo': return [i, ...N8[i]]; case 'takea': return nearN(S, i, S.dish == 'menu' || S.dish == 'rest' && S.rel.includes('star3') ? 5 : 2); case 'banq': return nearN(S, i, 5);
    case 'track': case 'tunnelc': return S.line ? rails(S, i, k.id == 'track' ? u ? 6 : 4 : NN) : [];
    case 'numb': return nearN(S, i, (S.god == 'fate' && k.p) || 3); case 'pairc': return plus(i);
    case 'seedl': return u ? [i, ...N8[i]] : plus(i); case 'runner': return down(S, i, u ? 5 : 3); case 'flyt': return S.t[i].root ? [i, ...N8[i]] : [i]; case 'oak': { const o = [i]; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) for (let z = 1; z < 4; z++) { const j = at(X(i) + a * z, Y(i) + b * z); if (j >= 0) o.push(j); } return o; }
    case 'slith': return S.snake ? route(S, S.snake.b[0], i).slice(0, u ? 7 : SPAN) : [i]; case 'dash': return S.snake ? route(S, S.snake.b[0], i) : [i]; case 'fangb': return beside(S).includes(i) || S.snake && S.snake.b.includes(i) ? [i] : [];
    case 'gust': return down(S, i, u ? 5 : 3); case 'tornado': return down(S, i, u ? 7 : 5);
    case 'wave': { const [a, b] = D4[S.wind], o = []; for (let s = -1; s < 2; s++) { let x = X(i), y = Y(i); if (a) { y += s; x = a > 0 ? 0 : N - 1; } else { x += s; y = b > 0 ? 0 : N - 1; } for (let k = 0; k < (u ? 5 : 3); k++) { const j = at(x, y); if (j >= 0) o.push(j); x += a; y += b; } } return o; }
    case 'statik': case 'spike': case 'dense': case 'float': case 'wake': case 'pot': case 'pool': case 'kiln': case 'moon': case 'reap': case 'kite': case 'bailiff': case 'floor': case 'wreckb': case 'burnm': return [i, ...N8[i]];
    case 'bliz': case 'jet': { const o = [], [a] = D4[S.wind], q = u ? 2 : 1; for (let z = 0; z < N; z++) for (let s = -q; s <= q; s++) { const j = a ? at(a > 0 ? z : N - 1 - z, Y(i) + s) : at(X(i) + s, D4[S.wind][1] > 0 ? z : N - 1 - z); if (j >= 0) o.push(j); } return o; }
    case 'glac': return down(S, i, N);
    case 'fork': { const o = [i]; for (const [a, b] of D4) { let x = X(i) + a, y = Y(i) + b, n = u ? 2 : 1, j; while ((j = at(x, y)) >= 0 && n) { if (S.t[j].b) { o.push(j); n--; } x += a; y += b; } } return o; }
    case 'squall': { const o = []; for (const [a, b] of D4) for (let z = u ? 2 : 1; z > 0; z--) { const j = at(X(i) + a * z, Y(i) + b * z); if (j >= 0) o.push(j); } return o; }
    case 'updraft': { const j = best1(S, i); return j < 0 || !S.t[i].b ? [i] : [i, j]; }
    case 'hurr': return around(i, 2);
    case 'leap': { const q = ashore(S, i); return [q, ...N8[q]]; }
    case 'call': return S.beast ? route(S, S.beast.i, i) : [i]; case 'breath': return S.beast ? beam(S.beast.i, i, u ? 7 : 5) : [i];
    case 'tug': return [i, ...around(i, u ? 3 : 2)]; case 'shock': return S.t.map((_, j) => j).filter(j => gap(i, j) <= (u ? 3 : 2));
    case 'toll': return S.t[i].b ? [i, ...S.t.map((_, j) => j).filter(j => j != i && S.t[j].b == S.t[i].b)] : [i];
    case 'poss': return u ? [i, ...N8[i]] : plus(i);
    default: return PANR.AIM[k.id] ? PANR.AIM[k.id](S, k, i, u) : PANR.ACT[k.id] && C[k.id].t == 'nine' ? [i, ...N8[i]] : PANR.ACT[k.id] && C[k.id].t == 'plus' ? [i, ...NB[i].filter(j => j >= 0)] : C[k.id].t == 'none' ? [] : [i];
  }
}
/* ---- the Serpent: where its body lies, what's next to it, and what it cuts off ---- */
const beside = (S, b = S.snake ? S.snake.b : []) => [...new Set(b.flatMap(j => NB[j]))].filter(j => j >= 0 && !b.includes(j));
function parts(ok) { const o = [], seen = new Set(); for (let i = 0; i < NN; i++) if (ok(i) && !seen.has(i)) { const q = [i], c = []; seen.add(i); while (q.length) { const a = q.pop(); c.push(a); for (const j of NB[a]) if (j >= 0 && ok(j) && !seen.has(j)) { seen.add(j); q.push(j); } } o.push(c); } return o; }
function cutOff(S, b = S.snake ? S.snake.b : []) { const land = i => !S.t[i].sea, o = []; for (const c of parts(land)) { const p = parts(i => c.includes(i) && !b.includes(i)); if (p.length < 2) continue; p.sort((x, y) => y.length - x.length); o.push(...p.slice(1).flat()); } return o; }          // the biggest piece is the rest of the island
const crawl = (b, way, len) => { for (const j of way) b = [j, ...b.filter(x => x != j)].slice(0, len); return b; };
const needsTile = (S, k) => isAgain(k) ? !!S.last && C[S.last.id].t != 'none' : C[k.id].t != 'none';
const canPlay = (S, k) => k.ring ? OR.ringReady(S) : S.phase == 'play' && costOf(S, k) <= S.wrath && !(isAgain(k) && !S.last) && !(k.id == 'grem' && S.grem) && !(k.id == 'refr' && !S.lastKind) && !(C[k.id].x && !k.free && !k.zero && !k.m && S.wrath < 1) && !((C[k.id].f || 0) > S.faith) && !S.faint && !C[k.id].give && !locked(S, k) && !(k.huge && !hugeReady(S)) && !(!k.huge && rung(S));
/* ---- the huge moves ---- */
// how many buildings the ultimate takes to charge: more every time it's been used in this run. Runs from before this count one use for every three islands
const FULLP = 55, MOREP = 25, MOSTP = 200, usesOf = S => S.hugeN ?? Math.floor((S.stage || 0) / 3), fullOf = S => Math.round(Math.min(MOSTP, FULLP + MOREP * usesOf(S)) * (S.rel.includes('temper_') ? .75 : 1)), hugeLeft = S => (S.hugeUsed || 0) < (S.rel.includes('encore') ? 2 : 1), hugeOf = S => ({ id: S.pair ? 'p_' + S.pair : (S.big2 ? 'v_' : 'u_') + S.god, u: 0, n: -1, huge: 1 }), hugeReady = S => S.phase == 'play' && (S.power || 0) >= fullOf(S) && hugeLeft(S) && !(S.god == 'beast' && !S.beast) && !(S.god == 'void' && S.hole == null);
// the ring comes down: once per turn, and it costs nothing
function playRing(S, k, i) { const n = S.ring; S.ring = 0; S.ringT = 1; S.paid = null; const r = run(S, { ...k, pieces: n }, i, 1, 0, 1); r.ring = n; swells(S, r); PANR.flush(S); return r; }
function playHuge(S, k, i) { S.power = 0; S.hugeN = usesOf(S) + 1; S.hugeUsed = (S.hugeUsed || 0) + 1; S.paid = null; if (S.god == 'mirr') S.cityPlays = S.cityPlays || 0; const r = run(S, k, i, 1, 0, 1); r.huge = 1; if (k.id == 'u_luna') r.more = run(S, k, i, 1, 0, 1); S.cityPlays = (S.cityPlays || 0) + 1; if (S.soul && !S.pair && !won(S)) { let z = r; while (z.more) z = z.more; z.more = joinIn(S); } swells(S, r); foeAfter(S, r, k, i); PANR.flush(S); return r; }
// the soul's part of it: everything that's left is hit for 1
function joinIn(S) { const w = mk(S); w.chain = w.from = chainStart(S); w.far = { ...NEAR, so: 1 }; SO.so(w, 'joins', MID, { g: S.soul }); S.t.map((_, j) => j).filter(j => S.t[j].b && !covered(S, j)).sort((a, b) => gap(MID, a) - gap(MID, b) || a - b).forEach((j, z) => later(w, .6 + gap(MID, j) * .12, 'hit', j, 1, 'light', j == MID ? -1 : towards(MID, j))); settle(w); const r = close(S, w, { id: 'joined' }, MID); r.joined = 1; return r; }
/* ---- islands that fight back ---- */
const foeUp = S => !!S.foe && !S.foe.down && (!B[S.foe.k] || S.t.some(t => t.b == S.foe.k)), locked = (S, k) => !!S.foe && !k.huge && [].concat(S.foe.lock || []).some(q => q === k.n || q === k.id) && foeUp(S);
const RING_ = 4, ringsIn = S => S.foe && S.foe.k == 'bell' && foeUp(S) ? Math.max(0, RING_ - (S.played || 0)) : -1, rung = S => ringsIn(S) == 0;          // how many cards are left before the bell
const PLANS = ['build', 'guard', 'clear', 'drain', 'move'], STEAL = 2;
function foeTurn(S) { const f = S.foe; if (!f) return; f.calm = 0; f.aim = f.lock = null; f.shot = 0; f.took = []; if (!foeUp(S)) { f.plan = null; giveBack(S); return; }
  if (f.k == 'cannon') f.aim = S.hand.length ? pick(S, S.hand).n : null;
  if (f.k == 'wtower') { f.lock = shuffle(S, S.hand.map(k => k.n)).slice(0, S.hand.length > 3 ? 2 : S.hand.length > 1 ? 1 : 0); }
  if (f.k == 'den') { const o = shuffle(S, S.hand.filter(k => !k.free)).slice(0, Math.max(0, Math.min(STEAL, S.hand.length - 3))); S.hand = S.hand.filter(k => !o.includes(k)); f.loot = [...f.loot, ...o]; f.took = o.map(k => k.id); }
  if (f.k == 'balloon') { S.t.forEach(t => { t.bal = 0; }); const o = shuffle(S, S.t.map((_, i) => i).filter(i => S.t[i].b && !UNIQ.has(S.t[i].b) && !covered(S, i))), n = 4 + Math.floor(S.stage / 4), top = o.slice().sort((a, b) => B[S.t[b].b].v - B[S.t[a].b].v).slice(0, n >> 1); [...top, ...o.filter(i => !top.includes(i))].slice(0, n).forEach(i => { S.t[i].bal = 1; }); }
  if (f.k == 'altar') f.plan = pick(S, PLANS.filter(p => p != f.plan)); SP.turnFoe(S); }
// the cannon fires after the 2nd and the 4th card of a turn, if the card it's aiming at is still in the hand. Then it picks its next target
function foeShoots(S, r) { const f = S.foe; if (f.shot > 1 || S.played < 2 * ((f.shot || 0) + 1)) return; f.shot = (f.shot || 0) + 1; const h = S.hand.findIndex(c => c.n == f.aim); if (h >= 0) { const [k] = S.hand.splice(h, 1); if (!k.free) S.disc.push(k); r.shot = { n: k.n, id: k.id, i: S.t.findIndex(t => t.b == 'cannon') }; } f.aim = f.shot < 2 && S.hand.length ? pick(S, S.hand).n : null; }
// what was stolen comes back, and costs nothing until it's played
function giveBack(S) { const f = S.foe; if (!f || !f.loot || !f.loot.length || foeUp(S)) return null; const o = f.loot; f.loot = []; f.gave = o.map(k => k.id); for (const k of o) if (S.hand.length < 9) S.hand.push({ ...k, zero: 1 }); else S.disc.push(k); return f.gave; }
// the robot runs up to 3 tiles, to the free tile that's closest to where you struck
function robotRuns(S, i) { const f = S.foe, a = S.t.findIndex(t => t.b == 'robot'); if (a < 0) return null; const far = j => gap(j, i) + square(j, i) / 9; let b = a; for (let j = 0; j < NN; j++) if (j != a && gap(a, j) < 4 && !S.t[j].b && !solid(S, j) && !taken(S, j) && (far(j) < far(b) || b != a && far(j) == far(b) && gap(a, j) < gap(a, b))) b = j; if (b == a) return null; put(S, b, lift(S, a)); S.t[b].tree = 0; f.at = b; f.lit = beamOn(f); return { from: a, to: b }; }
// what an island does right after a card. While looking ahead it does nothing: what's shown is what the card itself will do
function foeAfter(S, r, k, i) { const f = S.foe; if (!f || f.peek || f.calm) return; if (!foeUp(S)) { const o = giveBack(S); if (o) r.back = o; return; } if (won(S) || k.huge) return;
  if (f.k == 'cannon') foeShoots(S, r); if (f.k == 'lamp') { f.side = (f.side + 1) % 4; f.lit = beamOn(f); r.light = f.side; } if (f.k == 'bell' && rung(S)) r.rung = 1; if (f.k == 'robot' && !['none', 'side'].includes(C[k.id].t)) r.robo = robotRuns(S, i); SP.afterCard(S, r, k); }
function foeActs(S, log) { const f = S.foe; if (!f || !foeUp(S)) return; const all = q => S.t.map((_, i) => i).filter(i => q(S.t[i], i));
  if (f.k == 'balloon') { log.fled = all(t => t.bal && t.b); for (const i of log.fled) { const t = S.t[i]; t.b = null; t.hp = 0; t.def = null; t.gold = t.rot = t.owe = t.tall = t.zzz = t.big = t.bal = 0; } S.t.forEach(t => { t.bal = 0; }); }
  if (f.k == 'altar' && f.plan) { const o = { k: f.plan, to: [] }; if (f.plan == 'build') for (const i of shuffle(S, all((t, i) => !t.b && !solid(S, i) && !covered(S, i) && !(S.beast && S.beast.i == i) && !(S.snake && S.snake.b.includes(i)))).slice(0, 9)) { raise(S, i, weigh(S, CITY[S.city].pool)); S.t[i].tree = 0; o.to.push(i); }
    if (f.plan == 'guard') { const e = Object.entries(S.fear).sort((a, b) => b[1] - a[1])[0], d = e && Object.keys(DEF).find(k => DEF[k].el == e[0]); for (let z = 0; z < 8; z++) { const i = protect(S, d || pick(S, fears(S))); if (i >= 0) o.to.push(i); } }
    if (f.plan == 'move') { const a = S.t.findIndex(t => t.b == 'altar'), q = all((t, i) => !t.b && !solid(S, i) && !taken(S, i)).sort((x, y) => gap(y, a) - gap(x, a)), b = q.length ? pick(S, q.slice(0, 5)) : -1; if (b >= 0) { put(S, b, lift(S, a)); S.t[b].tree = 0; f.at = b; o.from = a; o.to.push(b); } const n = b >= 0 ? b : a; S.t[n].hp = Math.max(S.t[n].hp, B.altar.hp + Math.floor(S.stage / 3)); }
    if (f.plan == 'clear') for (const i of all((t, i) => (t.wet == 1 || t.ice == 1 || t.oil || t.tnt || t.gho || t.honey) && !t.sea)) { Object.assign(S.t[i], { wet: 0, ice: 0, oil: 0, tnt: 0, tick: 0, gho: 0, honey: 0 }); o.to.push(i); }
    if (f.plan == 'drain') S.next = (S.next || 0) - 1; log.rival = o; } SP.endFoe(S, log); }
/* ---- the Cat: pushing things off ---- */
function edgeDir(S, i) { let b = S.wind, bd = 99; D4.forEach(([a, c], d) => { let x = X(i), y = Y(i), n = 0, j; do { j = at(x += a, y += c); n++; } while (j >= 0 && !S.t[j].sea); if (n < bd || n == bd && d == S.wind) { bd = n; b = d; } }); return b; }
const rowTo = (S, i, d) => { const o = [i], [a, b] = D4[d]; let j = at(X(i) + a, Y(i) + b); while (j >= 0 && !S.t[j].sea) { o.push(j); j = at(X(j) + a, Y(j) + b); } return o; };
const heavy_ = (S, i) => UNIQ.has(S.t[i].b) || covered(S, i) || safe(S, S.t[i]) == 'brace';
/* ---- the Glitch: what a card can turn into ---- */
const other = (S, not) => { if (S.asc && C[not]) { const t = (Math.min(3, C[not].tier) + 1) % 4, o = [...LOOT, ...Object.keys(C).filter(k => C[k].own == 'glitch')].filter(k => k != not && C[k].tier == t); if (o.length) return pick(S, o); } const own = Object.keys(C).filter(k => C[k].own == 'glitch' && k != not), l = rand(S) < .4 ? own : LOOT.filter(k => k != not); return pick(S, l); };
function mutate(S, k) { const id = other(S, k.id), u = S.rel.includes('beta') || k.u || rand(S) < .12 ? 1 : 0, was = k.id; for (const l of [S.deck, S.disc, S.hand, S.draw]) for (const c of l) if (c.n == k.n) { c.id = id; c.u = c.m ? 1 : u; } return { was, id, u }; }
/* ---- fusing: two cards melt, and something entirely new comes out ---- */
const fusable = k => !k.m && C[k.id].own != 'fus' && !C[k.id].huge;
function fuse(S, n1, n2) { const a = S.deck.find(c => c.n == n1), b = S.deck.find(c => c.n == n2); if (!a || !b || a == b || !fusable(a) || !fusable(b)) return null; S.deck = S.deck.filter(c => c != a && c != b); const k = { id: fusOf(a.id, b.id, S.god), u: a.u && b.u ? 1 : 0, n: S.id++ }, wa = [...new Set([...a.wa || [], ...b.wa || []])].filter(w => !['restless', 'stubborn', 'cheap'].includes(w) || w == 'cheap' && C[k.id].c > 0); if (wa.length) k.wa = wa; S.deck.push(k); if (a.id == b.id) S.secret = 'glitch'; return k; }
const strengthen = c => { c.u = 1; return c; };


/* ---- the Child: sliding and joining ---- */
const stuck = (S, i) => covered(S, i) || S.t[i].def == 'glue' && !S.mute;
function join(S, w, i, to, t, half) { const n = sizeOf(S.t[i]) + sizeOf(S.t[to]), o = lift(S, i), q = S.t[to]; q.big = n; q.hp = B[q.b].hp; q.def = q.def || o.def; q.gold = Math.max(q.gold || 0, o.gold || 0); q.owe = (q.owe || 0) + (o.owe || 0); S.joins = (S.joins || 0) + 1; if (S.rel.includes('spurt') && S.joins % 3 == 0) { S.wrath++; w.ev.push({ t: t + .3, k: 'wrath', i: to }); } w.ev.push({ t, k: 'glide', i, to, b: q.b, join: n }); }
function slide(S, w, d, one = -1, hurt = 0, both = 0) {
  const [a, b] = D4[d], on = j => at(X(j) + a, Y(j) + b), far = j => X(j) * a + Y(j) * b, done = new Set(), edge = Math.max(...[0, NN - 1].map(far)); w.ev.push({ t: 0, k: one < 0 ? 'tilt' : 'nudge', i: one < 0 ? MID : one, dir: d });
  for (const j of (one < 0 ? S.t.map((_, j) => j).sort((p, q) => far(q) - far(p)) : [one])) {
    const t = S.t[j]; if (!t.b || UNIQ.has(t.b) || stuck(S, j)) continue; let k = j, n; while ((n = on(k)) >= 0 && !S.t[n].b && !solid(S, n) && !covered(S, n)) k = n; const at_ = one < 0 ? (edge - far(j)) * .05 : 0, q = n >= 0 && S.t[n].b;
    if (q && (q == t.b || S.asc && S.god == 'kid' && !UNIQ.has(q) && B[q].m == B[t.b].m) && !done.has(n) && !stuck(S, n)) { if (B[t.b].v > B[q].v) S.t[n].b = t.b; join(S, w, j, n, at_); done.add(n); continue; }
    if (k != j) { const o = lift(S, j); put(S, k, o); S.t[k].tree = 0; w.ev.push({ t: at_, k: 'glide', i: j, to: k, b: o.b }); }
    if (hurt && q && (one >= 0 || k != j)) { w.q.push({ t: at_ + .45, s: w.seq++, f: 'hit', a: [n, hurt, 'blow', d] }); if (both) w.q.push({ t: at_ + .45, s: w.seq++, f: 'hit', a: [k, hurt, 'blow', -1] }); }
  }
}
// how far one building would slide, and what it would meet. Under the mist nobody knows
function runOf(S, i, d) { const [a, b] = D4[d], all = []; let j = at(X(i) + a, Y(i) + b), n = 0; while (j >= 0 && !solid(S, j) && !covered(S, j) && (!S.t[j].b || S.mist?.[j])) { all.push(j); n++; j = at(X(j) + a, Y(j) + b); } const hit = j >= 0 && S.t[j].b ? j : -1; if (hit >= 0) all.push(hit); return { n, hit, all }; }
// Scoot goes with the wind. Where that's no use, at the edge or at the water, it takes the best other way: to its own kind, then the longest slide
function scootDir(S, i) { const t = S.t[i]; if (!t.b || UNIQ.has(t.b) || stuck(S, i)) return -1; const o = [0, 1, 2, 3].map(q => (S.wind + q) % 4).map(d => ({ d, ...runOf(S, i, d) })).filter(r => r.n || r.hit >= 0); if (!o.length) return -1; if (o[0].d == S.wind) return S.wind; const v = r => r.hit >= 0 && S.t[r.hit].b == t.b && !stuck(S, r.hit) ? 100 - r.n : r.n + (r.hit >= 0 ? .5 : 0); return o.reduce((m, r) => v(r) > v(m) ? r : m).d; }
// which way a card is going to move things: shown as an arrow while it's aimed
function wayOf(S, k, i) { const id = k.id; if (['pinb', 'lspin', 'multib', 'bowl'].includes(id)) { const q = shotAt(S, i); return { d: q.d, i: at(q.x + D4[q.d][0], q.y + D4[q.d][1]), from: 1 }; } if (['tilt', 'tablec', 'u_cat', 'settle'].includes(id)) return { d: sideOf(S, i), all: 1 }; if (id == 'scoot') { const d = scootDir(S, i); return d < 0 ? null : { d, i }; } if (id == 'swat' && S.t[i].b && !heavy_(S, i)) return { d: edgeDir(S, i), i }; if (['pushb', 'kickb'].includes(id) && S.ball) return { d: toBall(S, i), i: S.ball.i }; if (id == 'stripes') return { d: S.wind, i }; if (['gshot', 'gtwo', 'lc_gun'].includes(id)) return { d: 3, i }; if (id == 'u_tide' || id == 'u_gale') return { d: S.wind, all: 1 }; if (id == 'wave' || id == 'jet') { const T = aim(S, { id, u: k.u }, i); return { d: S.wind, i: T[T.length >> 1] ?? i }; } if (['gust', 'tornado', 'glac', 'bluep', 'yarn', 'runner', 'spire', 'row'].includes(id)) return { d: S.wind, i }; if (['flick', 'shove'].includes(id) && !S.mist?.[i] && !covered(S, i) && high_(S, i)) return { d: id == 'shove' ? bestWay(S, i) : S.wind, i }; return k.f ? wayOf(S, k.f, i) : null; }
// a card that would do nothing at all says why, so that it isn't wasted. Not with blessings that count the cards played or empty the hand: there a wasted card can be a good one
const COUNTS = ['orbit', 'easter', 'breath_', 'last1'], WHY = { erupt: 'There’s no volcano.', bomb: 'There’s no volcano.', pyro: 'There’s no volcano.', fume: 'There’s no volcano.', tock: 'There are no time bombs.', haunt: 'There are no ghosts.', army: 'There are no ghosts.', split: 'There are no ghosts.', wake: 'There’s no rubble here.', snap: 'There’s no ice.', deepf: 'There’s no ice yet.', bigice: 'There’s no water and no ice.', nova: 'There’s no oil.', seep: 'There’s no oil.', spring: 'No building stands in water.', dun: 'Nobody owes you anything.', rate: 'Nobody owes you anything.', crash: 'Nobody owes you anything.', share: 'Nobody owes you anything.', bailiff: 'Nobody here owes you anything.', hatch: 'There isn’t enough honey.', terror: 'Nothing is asleep.', walks: 'Nothing is asleep.', judgem: 'You haven’t laid down any laws yet.', movec: 'None of your pieces can get there.', checkc: 'Your pieces can’t take anything right now.', attackc: 'Your pieces can’t take anything right now.', gambit: 'You have no pieces left.', promo: 'You have no pawns.', popc: 'There’s no paint here.', bucket: 'There’s no paint here.', wetp: 'No building is painted yet.', exhib: 'Nothing is painted yet.', burst: 'Nothing is stuck to the ball yet.', achoo: 'Nobody’s sick yet.', flu: 'Nobody’s sick yet.', sickd: 'Not enough buildings are sick.', superb: 'They all have it already.', sneezec: 'Nobody here can catch it.', pawnc: 'That tile isn’t free.', singc: 'You have no singers on this island yet.', solo: 'You have no singers on this island yet.', tour: 'You have no singers on this island yet.', duet: 'It takes two singers.', scar: 'Nothing is damaged.', bass: 'Nothing is damaged.', rewind: 'Nothing has fallen this turn.', weight: 'No building stands on a slab.', tantr: 'Nothing is joined yet.', thorns: 'No building stands on roots.', burno: 'There are no roots.', harv: 'There aren’t enough roots yet.', spike: 'Nothing is frozen here.', geyser: 'There’s no water here.', flare: 'There’s no steel building.', high: 'There’s no steel building.', wire: 'There’s no steel building.', domino: 'There’s nothing tall to topple.', squee: 'Nothing is cut off right now.', coil: 'Nothing stands next to its body.', venomc: 'Nothing stands next to its body.', bane: 'Nothing stands next to rubble.', shard: 'No building has a twin opposite it.', crayon: 'There’s nothing better next to it.', copyc: 'There’s no free tile next to it.', stackb: 'There are no two of a kind here.', tidy: 'There’s no other one like it.', spire: 'There’s no free tile in that row.', row: 'There’s no free tile there.', dense: 'There are too few buildings here.', lulla: 'Nobody’s awake here.', lights: 'Everyone’s asleep already.', fangb: 'That’s not next to its body.', squall: 'Nothing stands around it.', kite: 'There’s nothing around it to throw.', updraft: 'There’s nothing to throw it at.', reap: 'There’s nothing here.', u_grave: 'There are no ghosts and no rubble.', swat: 'It won’t move.', bump: 'There’s no room for it here.', sling: 'There are no bumpers.', taste: 'There’s nothing to taste here.', tipp: 'The pot is empty.', takea: 'You haven’t made a dish on this island yet.', track: 'There’s no way on from the end of the line.', tunnelc: 'There’s no way on from the end of the line.', whist: 'Nothing stands on the tracks.', aboard: 'Nothing stands on the tracks.', runaw: 'Nothing stands on the tracks.', u_rail: 'Nothing stands on the tracks.', pinb: 'It wouldn’t hit anything.', lspin: 'It wouldn’t hit anything.', bowl: 'It wouldn’t hit anything.', multib: 'They wouldn’t hit anything.', jackp: 'They wouldn’t hit anything.' };
// at the lighthouse and with the robot about, a card that does nothing else still moves the light on or draws the robot away
const lures = (S, k) => !!S.foe && !!S.foe.lit && !k.huge && (S.foe.k == 'lamp' || !['none', 'side'].includes(C[k.id].t));
function dud(S, k, i, f = foresee(S, k, i)) {
  if (PANR.DUD[k.id]) { const q = PANR.DUD[k.id](S, k, i); if (q != null) return q; }
  if (C[k.id].gun == 1 && S.gun && !S.gun.m.length) return 'The revolver is empty.'; if (['gfire', 'gsilv', 'gblast'].includes(k.id) && S.gun && (!S.gun.m.length || S.gun.m.every(x => x.includes({ gfire: 'f', gsilv: 's', gblast: 'b' }[k.id])))) return S.gun.m.length ? 'Every bullet is one of those already.' : 'The revolver is empty.'; if (!f || !f.dud || lures(S, k) || S.mist && S.mist.some(Boolean) || COUNTS.some(q => S.rel.includes(q))) return ''; const t = C[k.id].t, q = S.t[i]; if (t == 'side') return 'Nothing would move that way.'; if (t == 'none') return WHY[k.id] || (S.hand.length > 8 ? 'Your hand is full.' : 'Nothing would happen right now.');
  if (['tile', 'line', 'copy'].includes(t)) { if (!q.b && !['spire', 'row', 'runner', 'geyser', 'bump', 'track', 'tunnelc', 'tipp', 'takea', 'banq', 'jackp', 'movec', 'pawnc', 'knightc', 'bishopc', 'rookc', 'queenc', 'gambit', 'yellp', 'bluep', 'stripes', 'popc', 'bucket', 'pushb', 'kickb', 'curlb', 'hopb', 'sopr', 'alto', 'bassv', 'solo', 'tour'].includes(k.id)) return 'There’s no building here.'; if (lit(S, i)) return S.foe.k == 'robot' ? 'The robot protects it.' : 'Nothing in the light can be hurt.'; if (covered(S, i)) return 'It’s under the glass.'; if (UNIQ.has(q.b)) return `${B[q.b].n} can’t be moved or changed.`; if (['scoot', 'tidy'].includes(k.id) && q.def == 'glue') return 'It’s glued down and can’t move.'; if (k.id == 'refl') return i == MID || solid(S, NN - 1 - i) || covered(S, NN - 1 - i) ? 'It can’t stand on the opposite side.' : 'The same one is already opposite it.'; if (f.block && q.def && q.b) return `${DEF[q.def].n}: ${DEF[q.def].d}`; if (C[k.id].el == 'fire' && q.ice) return 'The ice puts it out.'; } return WHY[k.id] || 'Nothing would happen here.';
}
/* ---- the chain: events wait in time order, each may cause more ---- */
// i: the tile. 1000, 2000 and 3000 more mean that a piece is turned once, twice or three times
function play(S, n, i) {
  if (i > 999) { const r = Math.floor(i / 1000); i %= 1000; S.hand = S.hand.map(c => c.n == n ? { ...c, r } : c); }
  const h = S.hand.findIndex(c => c.n == n), k = n == -2 ? OR.ringOf(S) : n == -1 ? hugeOf(S) : S.hand[h]; if (!k || !canPlay(S, k)) return null; S.justUp = 0; if (k.huge) return playHuge(S, k, i); if (k.ring) return playRing(S, k, i);
  const x = C[k.id].x ? (k.m ? Math.max(3, S.wrath) : k.free || k.zero ? 3 : S.god == 'vamp' ? Math.max(1, S.wrath >> 1) : S.wrath) + k.u : 0; S.paid = costOf(S, k); S.wrath -= S.paid; const jar_ = S.wrath; if (S.god == 'fate') { const on = fits(S, k); S.same = !!S.pip && k.p == S.pip; S.streak = S.pip ? on ? (S.streak || 0) + 1 : S.rel.includes('lb_fate') ? S.streak || 0 : 0 : S.streak || 0; S.num = k.p || 3; if (k.id != 'acec') S.pip = k.p; } S.faith -= C[k.id].f || 0; if (k.id == 'swat') S.swats = 1; const lag = S.lag && k.id != 'lag'; if (lag) S.lag = 0; S.played++; TW.before(S, k, i); if (S.god == 'fury' && S.rel.includes('fuse')) S.rage = (S.rage || 0) + 1; if (k.role) S.roles = (S.roles || 0) + 1; S.hand.splice(h, 1); if (!k.free && !C[k.id].fam) S.disc.push(k); const dbl = (S.rel.includes('last1') && !S.hand.length ? 2 : 1) * GROW_.worth(k), first = S.rel.includes('twice') && !S.cityPlays; S.cityPlays = (S.cityPlays || 0) + 1;
  if (S.god == 'trick' && S.tricks) { const q = kindOf(isAgain(k) && S.last ? S.last.id : k.id); if (q && !S.tricks.includes(q)) { S.tricks.push(q); if (S.rel.includes('luck') && S.tricks.length % 3 == 0) S.wrath++; } }
  { const q = kindOf(isAgain(k) && S.last ? S.last.id : k.id); if (q && !(S.kindz || []).includes(q)) S.kindz = [...S.kindz || [], q]; S.idz = [...S.idz || [], k.id]; S.dear = Math.max(S.dear || 0, S.god == 'vamp' ? S.paid >> 1 : S.paid || 0); }
  let r; if (k.id == 'dice') { const roll = () => { const id = pick(S, DICE), o = S.t.map((_, j) => j).filter(j => S.t[j].b); return [{ id, u: 0 }, o.length ? pick(S, o) : MID]; }, a = roll(); r = run(S, a[0], a[1], 0, 0, dbl); r.as = a; const b = roll(); r.more = run(S, b[0], b[1], 1, 0, dbl); r.more.as = b; }
  else { r = run(S, k, i, 0, x, dbl); const full = S.god == 'luna' && S.lune == 2 && k.id != 'wax' && k.id != 'longn'; let again = S.echo && C[k.id].el == 'song' && k.id != 'echo' && !C[k.id].voice; if (again) S.echo = 0; if ((TW.again(S, k) | GROW_.twice(S, k) || lag || S.rel.includes('easter') && S.played % 3 == 0 || full) && !ONCE.includes(k.id)) again = 1; if (first && k.id != 'grem' || again) r.more = run(S, k, i, 1, x, dbl); }
  if (!isAgain(k) && k.id != 'echov' && C[k.id].el && C[k.id].el != '') S.last = { id: k.id, u: k.u, x, r: k.r }; if (S.god == 'clock' && S.firsts.length < (S.rel.includes('dejavu') ? 2 : 1) && !ONCE.includes(k.id)) S.firsts.push({ id: isAgain(k) ? S.last.id : k.id, u: k.u, x, i }); if (!ONCE.includes(k.id)) S.seq_ = [...S.seq_ || [], { id: isAgain(k) ? S.last.id : k.id, u: k.u, x, i }]; if (S.rel.includes('breath_') && !S.hand.length && !S.breathed) { S.breathed = 1; pullDry(S, 2); }
  if (S.rel.includes('pract')) S.dids = [...S.dids || [], k.id]; if (S.rel.includes('freeb') && S.paid === 0 && !S.freed) { S.freed = 1; pullDry(S, 1); }
  if (S.city == 'ants' && !won(S)) { const o = shuffle(S, S.t.map((_, j) => j).filter(j => !S.t[j].b && !solid(S, j) && !(S.eggs || []).includes(j) && !(S.god == 'egg' && (S.pets || []).some(p => p.i == j)) && !S.t[j].tree && !(S.beast && S.beast.i == j) && !(S.snake && S.snake.b.includes(j)))).slice(0, 3); for (const j of o) { raise(S, j, weigh(S, CITY.ants.pool)); TW.regrown(S, j); } r.built = o; }
  PANR.api.woke(S, r); if (S.god == 'glitch' && !k.free && C[k.id].own != 'fus') r.turned = mutate(S, k); if (S.asc && S.god == 'luna') { let z = r; while (z.more) z = z.more; S.lune = (S.lune + 1) % 3; z.ev.push({ t: z.ev.length ? Math.max(...z.ev.map(e => e.t)) + .3 : 0, k: 'lune', i: MID, n: S.lune }); } swells(S, r); GROW_.played(S, k, r); foeAfter(S, r, k, i); PANR.flush(S, jar_); if (S.god == 'vamp' && !S.wrath) S.faint = 1; return r;
}
// how many cards in a row this turn each brought down more than the one before: [the last one's number, how many]
function swells(S, r) { let n = 0; for (let z = r; z; z = z.more) n += z.fell; const q = S.swell || [0, 0]; S.swell = n > q[0] ? [n, q[1] + 1] : [n, n ? 1 : 0]; }
const ONCE = ['fu_vl', 'dice', 'grem', 'ecl', 'ffwd', 'cloud', 'volcano', 'lc_trick', 'lc_clock', 'lc_mount', 'lc_sleep'];          // never repeated by the Clock or a short fuse
// swaps the hand for new cards. If the pile runs out, the used cards are shuffled back in, all but the ones that do this very thing, so it can't go round for ever.
// If there still aren't enough, the rest of the old hand stays: you never end up with fewer cards. Free cards aren't swapped
function newHand(S, more, id) {
  const free = S.hand.filter(c => c.free), old = shuffle(S, S.hand.filter(c => !c.free)), n = old.length, own = c => c.id == id, out = S.disc.filter(own); S.disc = S.disc.filter(c => !own(c)); S.hand = free.slice(); pull(S, n + more); S.disc.push(...out);
  while (S.hand.length < free.length + n && old.length) S.hand.push(old.pop()); S.disc.push(...old);
}
const pullDry = (S, n) => pull(S, Math.min(n, S.draw.length));          // draws that can't shuffle the used cards back in, so a turn always ends
const DICE = ['bolt', 'ember', 'gust', 'hail', 'meteor', 'sink', 'tornado', 'locust', 'ball', 'whale', 'kiln', 'toll', 'fork', 'squall', 'pool'];
const mk = (S, dbl = 1) => ({ S, q: [], ev: [], t: 0, chain: 0, from: 0, gain: 0, fell: 0, kinds: {}, plus: 0, zap: new Set(), fire: new Set(), crack: new Set(), iced: new Set(), seq: 0, dbl });
function chainStart(S) { let c = (S.soul ? SO.hook.chain(S) : 0) + (S.god == 'actor' ? PANR.api.stageN(S) : 0) + (S.rel.includes('three') ? 2 : 0) + (S.god == 'trick' ? tricks(S) * (S.rel.includes('lb_trick') ? 2 : 1) : 0) + (S.streak || 0) * (S.rel.includes('roll_') ? 4 : 3) + (S.rel.includes('slowb') ? 2 * (S.turn - 1) : 0) + (S.rel.includes('packb') ? Math.floor(S.deck.length / 5) : 0) + (S.rel.includes('compa') ? S.rel.length >> 1 : 0) + (S.rel.includes('bloodm') ? 4 : 0) + (S.rel.includes('grace') ? 2 * (S.laws || []).length : 0) + (S.god == 'luna' && S.rel.includes('lunar1') ? S.lune * 2 : 0) + (S.rel.includes('lb_hive') ? Math.min(10, Math.floor(flock(S) / 5)) : 0) + (S.rel.includes('lb_sleep') ? S.slept || 0 : 0) + (S.rel.includes('lb_glitch') ? 3 + Math.floor(rand(S) * 9) : 0) + (S.ball ? Math.min(6, Math.floor(S.ball.n / packed(S))) : 0); if (S.rel.includes('lightt') && S.paid === 0) c = Math.max(c, 3); if (S.rel.includes('eleven') && S.turn >= S.turns) c = Math.max(c, 7); if (S.rel.includes('momen') && S.paid != null) c += Math.max(0, S.played - 1); if (S.rel.includes('half_') && !S.day && S.score * 2 >= S.goal) c = Math.max(c, 4); if (S.omen) { c = Math.max(c, S.omen - 1); S.omen = 0; } if (S.rel.includes('keep')) c = Math.max(c, S.carry); return c; }
// what's added to every hit of a card
const strong = S => (S.soul ? SO.hook.strong(S) : 0) + (S.rel.includes('hourg') ? 1 : 0) + (S.god == 'luna' ? S.lune ? 1 : 0 : 0);
function run(S, k, i, free, x, dbl = 1) {
  if (isAgain(k)) { k = S.last; x = k.x; } const el = C[k.id].el, u = k.u, has = r => S.rel.includes(r);
  const w = mk(S, dbl); w.pieces = k.pieces; w.card = free ? 0 : 1; const paid = C[k.id].c > 0 && !(k.u && FREEUP.includes(k.id)) && !k.m && !k.zero;
  w.plus = strong(S) + GROW_.plus(k) + PANR.api.harder(S) + (has('heavyh') && S.paid >= (S.god == 'vamp' ? 4 : 2) ? 1 : 0) + (has('sharp') && u ? 1 : 0) + (k.role && S.god == 'actor' && perk(S, 2) && !S.role_ ? (S.role_ = 1) : 0) + (has('pract') && S.paid != null && (S.dids || []).includes(k.id) ? 1 : 0); const quiet = ['', 'wet', 'oil'].includes(el) && !['wave', 'geyser'].includes(k.id) && !(k.id == 'rain' && has('flow')) || k.id == 'cloud' || C[k.id].q && !(k.id == 'tilt' && has('bumpy')); if (!quiet) w.chain = w.from = chainStart(S); if (!quiet) { w.from += (C[k.id].gun ? fired(S) * (has('notch') ? 3 : 2) : 0) + (has('ovat') && el == 'song' ? 3 : 0) + (C[k.id].up || 0) + (k.m ? 4 : 0) + GROW_.up(k) + (S.paid != null && S.trod || 0); w.chain = w.from; } if (el && !free) S.fear[el] = (S.fear[el] || 0) + 1;
  const T0_ = S.soul && !free ? aim(S, k, i) || [] : []; const places = [i]; if (S.god == 'mirr' && C[k.id].t != 'none' && !['refl', 'ray', 'again', 'lc_mirr', 'ringd', 'reentry'].includes(k.id)) { places.push(NN - 1 - i); if (S.kal || has('first4') && S.played < 2 ) places.push(Y(i) * N + N - 1 - X(i), (N - 1 - Y(i)) * N + X(i)); }
  [...new Set(places)].forEach((i, side) => { const n0 = w.q.length; act(S, w, k, i, u, x, has, side * .35); if (side) for (const q of w.q.slice(n0)) q.far = { ...(q.far || NEAR), m: 1 }; });          // m: this comes out of the mirror
  if ((el == 'song' && !C[k.id].voice && k.id != 'echo' || S.god == 'choir' && k.huge) && S.t.some(t => t.voc)) w.q.push({ t: k.id == 'singc' ? 0 : k.id == 'solo' ? (u ? 2.1 : 1.4) : .5, s: w.seq++, f: 'choirs', a: [k.id == 'singc' && u ? 2 : 1] });
  settle(w);
  if (S.god == 'germ' && !free && (S.day || S.score + w.gain < S.goal)) { w.t += .3; DO.spreads(w, jumps(S)); settle(w); }
  if (!free && (S.day || S.score + w.gain < S.goal)) PANR.each(S, w, k, quiet);
  if (S.soul && !free && (S.day || S.score + w.gain < S.goal)) { SO.hook.card(S, w, k, i, C[k.id].t == 'none' ? [] : T0_, x); settle(w); }
  if (S.asc && !free && (S.day || S.score + w.gain < S.goal)) ascends(S, w, k, i, paid, quiet);
  if (S.beast && !free && (paid || S.asc) && (S.day || S.score + w.gain < S.goal)) { if (quiet) w.chain = w.from = has('three') ? 2 : 0; w.t += .5; DO.prowl(w); if (has('legs')) later(w, 1, 'prowl'); settle(w); }                 // the beast answers every card
  return close(S, w, k, i);
}
// the most valuable buildings; the ones a beast or serpent would go for, nearest first if they're worth the same; the kind there's most of; and the four corners of the land
const dear = (S, n) => S.t.map((_, j) => j).filter(j => S.t[j].b).sort((a, b) => B[S.t[b].b].v * sizeOf(S.t[b]) - B[S.t[a].b].v * sizeOf(S.t[a]) || a - b).slice(0, n);
const hunt = (S, n, from = S.beast ? S.beast.i : MID) => { const o = []; let c = from; for (let z = 0; z < n; z++) { const j = S.t.map((_, j) => j).filter(j => S.t[j].b && !o.includes(j)).sort((a, b) => B[S.t[b].b].v - B[S.t[a].b].v || gap(c, a) - gap(c, b))[0]; if (j == null) break; o.push(c = j); } return o; };
const crowd = S => { const n = {}; for (const t of S.t) if (t.b) n[t.b] = (n[t.b] || 0) + 1; return Object.keys(n).sort((a, b) => n[b] - n[a])[0]; };
const corners = S => [0, N - 1, NN - N, NN - 1].map(c => S.t.map((_, j) => j).filter(j => !solid(S, j) && !covered(S, j) && !taken(S, j) && !UNIQ.has(S.t[j].b)).sort((a, b) => gap(c, a) - gap(c, b))[0]).filter((j, z, o) => j != null && o.indexOf(j) == z);
const rim = i => Math.min(X(i), Y(i), N - 1 - X(i), N - 1 - Y(i));
// what an ascended god does after every card
function ascends(S, w, k, i, paid, quiet) {
  const t0 = w.t + (w.ev.length ? .35 : 0), put_ = (t, f, ...a) => w.q.push({ t: t0 + t, s: w.seq++, f, a }), all = f => S.t.map((_, j) => j).filter(j => f(S.t[j], j)), third = S.played % 3 == 0, tile_ = !['none', 'side'].includes(C[k.id].t); if (quiet && ['grave', 'hive', 'clock', 'snake', 'mount', 'rail', 'root', 'germ'].includes(S.god)) w.chain = w.from = Math.max(w.chain, S.rel.includes('three') ? 2 : 0);
  if (S.god == 'grave') all(t => t.gho).sort((a, b) => gap(i, a) - gap(i, b) || a - b).slice(0, 2).forEach((j, z) => put_(z * .2, 'haunt', j, 0));
  if (S.god == 'hive' && paid && flock(S) > 1) { const c = homeNest(S, i); put_(0, 'seek', c, flock(S) >> 1, { seen: [], mul: 1, from: c }); }
  if (S.god == 'winter') creepN(S, 3).forEach((j, z) => w.ev.push({ t: t0 + z * .12, k: 'freeze', i: j }));
  if (S.god == 'debt' && paid) all((t, j) => t.owe && t.b && !covered(S, j)).forEach((j, z) => { const n = S.t[j].owe + (S.rel.includes('usury') ? 2 : 1); S.t[j].owe = Math.min(99, n); w.ev.push({ t: t0 + z * .04, k: 'owe', i: j, n: S.t[j].owe }); });
  if (S.god == 'mount' && third) all(t => t.volc).forEach(j => put_(.2, 'erupts', j, 0));
  if (S.god == 'clock' && paid) tickAll(S, w, t0);
  if (S.god == 'snake' && S.snake) { const j = nearest(S, S.snake.b[0], j => !S.snake.b.includes(j)); if (j >= 0) { route(S, S.snake.b[0], j).slice(0, 2).forEach((m, z) => put_(z * .32, 'slither', m, 1)); put_(.95, 'squeeze', CRUSH); } }
  if (S.god == 'root') { spread(S, 1).forEach(j => put_(0, 'root', j)); put_(.25, 'under'); }
  if (S.god == 'rail' && third && S.line) put_(.2, 'depart');
  if (S.god == 'germ' && S.played % 2 == 0) put_(.3, 'colds', 1);
  if (S.god == 'void' && !S.moved && tile_ && S.hole != null && i != S.hole && !S.t[i].volc && !S.t[i].sea && !S.t[i].bmp && !covered(S, i) && !UNIQ.has(S.t[i].b)) { S.moved = 1; put_(.1, 'holeTo', i); }
  settle(w);
}
// ice creeps on to the tiles next to it
const creepN = (S, n) => { const e = shuffle(S, S.t.map((_, i) => i).filter(i => { const t = S.t[i]; return !t.ice && !t.volc && !covered(S, i) && t.def != 'heat' && NB[i].some(j => j >= 0 && S.t[j].ice); })).slice(0, n); for (const i of e) { S.t[i].ice = S.t[i].wet == 2 && !S.t[i].sea ? 2 : 1; S.t[i].wet = 0; S.t[i].oil = 0; } return e; };
// what each card does, starting from tile i
function act(S, w, k, i, u, x, has, off = 0) {
  if (S.volt && C[k.id].el == 'zap' && !C[k.id].q) { w.plus += S.volt; S.volt = 0; }          // High voltage
  const T = aim(S, k, i), add = (t, f, ...a) => w.q.push({ t: t + off, s: w.seq++, f, a });
  if (C[k.id].law) { const out = S.laws.filter(l => l.id != k.id); S.laws = [...out, { id: k.id, u }].slice(-roomFor(S)); S.laid = (S.laid || 0) + 1; w.ev.push({ t: 0, k: 'lay', i: MID, id: k.id }); if (S.asc && S.god == 'idol') add(.5, 'judgement'); else add(.5, 'judged', k.id, u ? 2 : 1); return; }
  if (PANR.ACT[k.id]) return void PANR.ACT[k.id](S, w, { k, i, u, x, add, T });
  switch (k.id) {
    // the legendary cards
    // the fused cards. 'fu' is what's shown: a duck, a dragon, a flying saucer
    case 'fu_ss': w.ev.push({ t: 0, k: 'fu', f: 'gale', i: MID, d: S.wind }); S.t.forEach((t, j) => t.b && add(.3 + along(S, j) * .3, 'hit', j, 1, 'wind', S.wind)); add(3.4, 'best_', u ? 8 : 4, .4, 'zap', 2); break;
    case 'fu_sw': T.forEach(j => { add(square(i, j) * .15, 'flood', j); add(1.1 + square(i, j) * .3, 'zap', j, u ? 2 : 1); }); break;
    case 'fu_sf': T.forEach((j, z) => add(z * .7, 'whirl', j, u ? 2 : 1)); break;
    case 'fu_se': w.ev.push({ t: 0, k: 'fu', f: 'sand', i: MID, d: S.wind }); add(.3, 'bare'); S.t.forEach((t, j) => t.b && add(.8 + along(S, j) * .4, 'hit', j, 1, 'blow', S.wind)); break;
    case 'fu_sb': add(0, 'bird', i, u ? 12 : 8, [], -1); break;
    case 'fu_sg': S.omen = Math.max(S.omen || 0, u ? 12 : 8); w.ev.push({ t: 0, k: 'fu', f: 'aurora', i: MID }); pullDry(S, 2); break;
    case 'fu_sv': w.ev.push({ t: 0, k: 'fu', f: 'magnet', i, to: T }); T.forEach((j, z) => add(.5 + z * .16, 'zap', j, u ? 3 : 2)); break;
    case 'fu_sl': { const o = shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b && !covered(S, j))).slice(0, 7); w.ev.push({ t: 0, k: 'fu', f: 'rainbow', i: MID, to: o }); o.forEach((j, z) => add(1.4 + z * .45, 'hit', j, u ? 4 : 3, ['fire', 'light', 'zap', 'wind', 'water', 'ghost', 'blow'][z], S.wind)); break; }
    case 'fu_ww': w.ev.push({ t: 0, k: 'fu', f: 'berg', i }); T.forEach(j => { add(.5 + square(i, j) * .15, 'freeze', j, 0); add(3 + square(i, j) * .35, 'crack', j, u ? 2 : 1); }); add(2.9, 'brittle'); break;
    case 'fu_wf': dear(S, u ? 8 : 6).forEach((j, z) => add(z * .45, 'spring_', j, 3)); break;
    case 'fu_we': w.ev.push({ t: 0, k: 'fu', f: 'mud', i, d: S.wind }); T.forEach(j => add(.4 + along(S, j) * .7, 'mud', j, u ? 3 : 2)); break;
    case 'fu_wb': coast(S).filter(j => S.t[j].b && !covered(S, j)).sort((a, b) => B[S.t[b].b].v - B[S.t[a].b].v || a - b).slice(0, u ? 12 : 8).forEach((j, z) => { w.ev.push({ t: z * .6, k: 'fu', f: 'arm', i: j }); add(1.9 + z * .6, 'hit', j, 5, 'beast', -1); }); break;
    case 'fu_wg': w.ev.push({ t: 0, k: 'fu', f: 'ship', i, d: S.wind, to: T }); T.forEach((j, z) => add(.9 + z * .7, 'ram', j, u ? 4 : 3)); break;
    case 'fu_wv': for (let q = 0; q < (u ? 3 : 2); q++) add(q * 1.5, 'suck', i, 3, 0); break;
    case 'fu_wl': { w.ev.push({ t: 0, k: 'fu', f: 'duck', i, d: S.wind }); const seen = new Set(), a = D4[S.wind][0]; T.filter(j => S.t[j].b).sort((p, q) => along(S, p) - along(S, q)).forEach(j => { const row = a ? Y(j) : X(j); if (seen.has(row)) return; seen.add(row); add(.4 + along(S, j) * .34, 'shoo', j, S.wind, N); }); break; }
    case 'fu_ff': w.ev.push({ t: 0, k: 'fu', f: 'inferno', i: MID }); S.t.forEach((t, j) => t.b && add(.3 + square(MID, j) * .4 + (j % 3) * .05, 'fire', j, 1, 1)); break;
    case 'fu_fe': w.ev.push({ t: 0, k: 'fu', f: 'melt', i }); T.forEach(j => add(.2 + square(i, j) * .2, 'hit', j, u ? 4 : 3, 'lava', -1)); add(1, 'flows', T, u ? 9 : 6); break;
    case 'fu_fb': dear(S, u ? 8 : 6).forEach((j, z, o) => { w.ev.push({ t: z * 1.6, k: 'fu', f: 'dragon', i: j, from: z ? o[z - 1] : -1, last: z == o.length - 1 }); add(1.3 + z * 1.6, 'scorch', j, 3); }); break;
    case 'fu_fg': { const o = S.t.map((_, j) => j).filter(j => S.t[j].b && !covered(S, j)).sort((a, b) => S.t[a].hp - S.t[b].hp || B[S.t[a].b].v - B[S.t[b].b].v || a - b).slice(0, u ? 18 : 13); w.ev.push({ t: 0, k: 'fu', f: 'wisps', i: MID, to: o }); o.forEach((j, z) => add(1.3 + z * .32, 'hit', j, 2, 'fire', -1)); break; }
    case 'fu_fv': w.ev.push({ t: 0, k: 'fu', f: 'nova', i }); T.forEach(j => S.t[j].b && add(1.7 + square(i, j) * .4, 'hit', j, (u ? 5 : 4) - square(i, j), 'fire', j == i ? -1 : towards(i, j))); break;
    case 'fu_fl': for (let z = 0; z < (u ? 18 : 13); z++) add(z * .35, 'rocket', 2, z); break;
    case 'fu_ee': w.ev.push({ t: 0, k: 'fu', f: 'quake', i: MID }); S.t.forEach((t, j) => t.b && add(.3 + square(MID, j) * .25 + (j % 4) * .04, 'hit', j, u ? 2 : 1, 'blow', high_(S, j) ? bestWay(S, j) : -1, high_(S, j) ? 1 : 0)); break;
    case 'fu_eb': w.ev.push({ t: 0, k: 'fu', f: 'worm', i }); T.forEach(j => S.t[j].b && add(1.9 + square(i, j) * .2, 'hit', j, square(i, j) < 2 ? (u ? 8 : 5) : 1, 'beast', j == i ? -1 : towards(i, j))); break;
    case 'fu_eg': { const ring = T.filter(j => square(i, j) == 2); w.ev.push({ t: 0, k: 'fu', f: 'stones', i, to: ring }); T.forEach((j, z) => S.t[j].b && add(square(i, j) == 2 ? .9 + (z % 16) * .1 : 3.7, 'hit', j, square(i, j) == 2 ? 2 : u ? 3 : 2, 'blow', square(i, j) == 2 ? towards(j, i) : -1)); break; }
    case 'fu_ev': { const o = [1, N >> 1, N - 2]; o.flatMap(y => o.map(x => at(x, y))).forEach((j, z) => add(z * .45, 'aster', ashore(S, j), u ? 4 : 2)); break; }
    case 'fu_el': { const a = 1 + Math.floor(rand(S) * 6), b = 1 + Math.floor(rand(S) * 6); w.ev.push({ t: 0, k: 'fu', f: 'dice', i: MID, a, b }); add(3.8, 'best_', a + b, .25, 'hit', u ? 4 : 3, 'blow', -1); break; }
    case 'fu_bb': w.heads = u ? 24 : 16; add(0, 'hydra', i, -1); break;
    case 'fu_bg': w.ev.push({ t: 0, k: 'fu', f: 'bats', i, to: T }); T.forEach((j, z) => add(1.6 + z * .25, 'hit', j, 1, 'beast', -1)); add(3.4 + T.length * .25, 'sips'); break;
    case 'fu_bv': dear(S, 99).filter(j => !UNIQ.has(S.t[j].b) && !covered(S, j)).slice(0, u ? 8 : 5).forEach((j, z, o) => { w.ev.push({ t: z * 2.2, k: 'fu', f: 'saucer', i: j, from: z ? o[z - 1] : -1, last: z == o.length - 1 }); add(1.7 + z * 2.2, 'abduct', j); }); break;
    case 'fu_bl': add(0, 'leaps', i, 1, u ? 8 : 6, [], -1); break;
    case 'fu_gg': { const ru = S.t.map((_, j) => j).filter(j => !S.t[j].b && S.t[j].rub), o = [...ru, ...shuffle(S, S.t.map((_, j) => j).filter(j => !ru.includes(j) && !S.t[j].sea)).slice(0, Math.max(0, 8 - ru.length))].slice(0, 20); w.pend = {}; o.forEach((j, z) => { w.ev.push({ t: z * .05, k: 'rise', i: j, soon: 1 }); add(.7 + z * .14, 'spook', j, u ? 2 : 1); }); break; }
    case 'fu_gv': w.ev.push({ t: 0, k: 'fu', f: 'rift', i, to: T }); T.forEach(j => S.t[j].b && add(.9 + square(i, j) * .4, 'hit', j, u ? 5 : 3, 'blow', -1)); break;
    case 'fu_gl': w.ev.push({ t: 0, k: 'fu', f: 'doll', i, to: T }); T.forEach((j, z) => S.t[j].b && add(j == i ? 1.8 : 2.6 + gap(i, j) * .14, 'hit', j, u ? 3 : 2, 'ghost', -1)); break;
    case 'fu_vv': add(0, 'suck', MID, N, 0); add(2, 'suck', MID, N, 0); add(4, 'bang', u ? 2 : 1); break;
    case 'fu_vl': w.ev.push({ t: 0, k: 'fu', f: 'time', i: MID }); if (!S.xtra) { S.xtra = 1; S.turns++; } else pullDry(S, 3); break;
    case 'fu_sk': { const n = 2 + (S.edge || 0), [a] = D4[S.wind]; S.edge = 0; stroke(S, w); w.ev.push({ t: 0, k: 'fu', f: 'windcut', i, d: S.wind, to: T }); T.forEach(j => S.t[j].b && add(.5 + along(S, j) * .22, 'hit', j, n, 'cut', S.wind)); break; }
    case 'fu_wk': { stroke(S, w, 1); w.ev.push({ t: 0, k: 'slash', i, r: 2, c: k.id, to: T.filter(j => X(j) == X(i)), pure: 1 }); T.forEach(j => { if (X(j) == X(i)) { if (S.t[j].b) add(1.5 + Y(j) * .02, 'hit', j, 1, 'cut', -1); } else { add(2.1 + (N - 1 - Y(j)) * .12, 'flood', j); add(2.2 + (N - 1 - Y(j)) * .12, 'hit', j, u ? 2 : 1, 'water', X(j) < X(i) ? 2 : 0); } }); break; }
    case 'fu_fk': case 'fu_ek': { const q = k.id == 'fu_fk', n = (q ? u ? 3 : 2 : 4) + (S.edge || 0); S.edge = 0; stroke(S, w); w.ev.push({ t: 0, k: 'slash', i, r: k.r || 0, c: k.id, to: T, pure: w.pure }); T.forEach((j, z) => { if (S.t[j].b) add(1.5 + z * .03, 'hit', j, n, 'cut', [0, -1, 3, -1][(k.r || 0) % 4]); if (q) add(1.75 + z * .05, 'fire', j, 1, 1); }); if (!q) { const side = new Set(T.flatMap(j => (k.r || 0) % 2 ? NB[j] : (k.r || 0) % 4 ? [NB[j][0], NB[j][2]] : [NB[j][1], NB[j][3]]).filter(j => j >= 0 && !T.includes(j))); w.ev.push({ t: 2, k: 'fu', f: 'quake', i: MID }); side.forEach(j => S.t[j].b && add(2.3, 'hit', j, 2, 'blow', -1)); } break; }
    case 'fu_bk': case 'fu_gk': { const m = k.id == 'fu_bk'; stroke(S, w, 1); if (!m) S.wraith = (S.wraith || 0) + (u ? 4 : 3); if (m) S.t.map((_, j) => j).filter(j => S.t[j].b && !covered(S, j)).sort((a, b) => S.t[b].hp - S.t[a].hp || B[S.t[b].b].v - B[S.t[a].b].v || a - b).slice(0, u ? 8 : 5).forEach((j, z, o) => { w.ev.push({ t: z * .8, k: 'fu', f: 'mantis', i: j, from: z ? o[z - 1] : -1, last: z == o.length - 1 }); add(.7 + z * .8, 'hit', j, 1, 'cut', -1); }); else haunted(S, w, u ? 4 : 3, add); break; }
    case 'fu_vk': stroke(S, w, 1); w.ev.push({ t: 0, k: 'fu', f: 'warp', i, to: T }); T.forEach(j => S.t[j].b && add(1.4 + gap(i, j) * .06, 'hit', j, 1, 'cut', -1)); break;
    case 'fu_lk': { const a = 1 + Math.floor(rand(S) * 6), b = 1 + Math.floor(rand(S) * 6), n = 1 + (S.edge || 0); S.edge = 0; stroke(S, w); w.ev.push({ t: 0, k: 'fu', f: 'dice', i: MID, a, b }); for (let z = 0; z < a + b; z++) { const q = Math.floor(rand(S) * N), v = rand(S) < .5, L = [...S.t.keys()].filter(j => (v ? X(j) : Y(j)) == q); w.ev.push({ t: 3.2 + z * .4, k: 'slash', i: L[N >> 1], r: v ? 2 : 0, c: 'fu_lk', to: L, fast: 1 }); L.forEach((j, y) => add(3.5 + z * .4 + y * .01, 'hit', j, n, 'cut', -1)); } break; }
    case 'fu_kk': stroke(S, w, 1); w.ev.push({ t: 0, k: 'fu', f: 'match', i, to: T }); T.forEach((j, z) => S.t[j].b && add(1.5 + gap(i, j) * .09, 'hit', j, 1, 'cut', -1)); break;
    case 'fu_sr': w.ev.push({ t: 0, k: 'fu', f: 'railgun', i }); T.forEach(j => { if (X(j) == X(i)) add(1.1 + (N - 1 - Y(j)) * .02, 'hit', j, u ? 6 : 4, 'zap', 3); else add(1.5 + (N - 1 - Y(j)) * .1, 'zap', j, 1); }); break;
    case 'fu_wr': w.ev.push({ t: 0, k: 'fu', f: 'torpedo', i }); T.forEach(j => { add(1.9 + square(i, j) * .12, 'hit', j, u ? 5 : 3, 'gun', j == i ? -1 : towards(i, j)); add(2.3, 'flood', j); }); break;
    case 'fu_fr': w.ev.push({ t: 0, k: 'fu', f: 'flamer', i, to: T }); T.forEach(j => { const z = Y(i) - Y(j); add(.5 + z * .4, 'hit', j, u ? 3 : 2, 'fire', 3); add(.55 + z * .4, 'fire', j, 1, 1); }); break;
    case 'fu_er': w.ev.push({ t: 0, k: 'fu', f: 'cannon', i }); add(1, 'bullet', i, u ? 14 : 10, { seen: [], side: 1 }, i); break;
    case 'fu_br': for (let x = 0; x < N; x++) { const L = [...S.t.keys()].filter(j => X(j) == x && S.t[j].b && !covered(S, j)).reverse().slice(0, u ? 3 : 2), t0 = (x * 5 % N) * .16; w.ev.push({ t: t0, k: 'fu', f: 'horse', i: at(x, N - 1), to: L }); L.forEach(j => add(t0 + .5 + (N - 1 - Y(j)) * .3, 'hit', j, 2, 'beast', 3)); } break;
    case 'fu_gr': { const L = coast(S); w.ev.push({ t: 0, k: 'fu', f: 'rider', i: L[0], to: L }); L.forEach((j, z) => S.t[j].b && add(.4 + z * .17, 'hit', j, u ? 3 : 2, 'ghost', -1)); break; }
    case 'fu_vr': w.ev.push({ t: 0, k: 'fu', f: 'raygun', i, to: T }); T.forEach((j, z) => S.t[j].b && add(.7 + z * .1, 'hit', j, 3, 'light', -1)); break;
    case 'fu_lr': w.ev.push({ t: 0, k: 'fu', f: 'gallery', i: MID }); add(.8, 'gallery', u ? 3 : 2, 25); break;
    case 'fu_kr': halvesOf(S, i).forEach((L, q, o) => L.forEach((j, z) => { w.ev.push({ t: q * .8, k: 'fu', f: 'halfb', i: j, from: q ? o[q - 1][z >> 1] : -1, lv: q }); add(.5 + q * .8, 'hit', j, 4 - q + (u ? 1 : 0), 'gun', -1); })); break;
    case 'fu_rr': w.ev.push({ t: 0, k: 'fu', f: 'gatling', i: MID, n: u ? 7 : 5 }); for (let x = 0; x < N; x++) for (let z = 0; z < (u ? 7 : 5); z++) add(.6 + (x * (u ? 7 : 5) + z) * .085, 'gat', x); break;
    case 'fu_ll': { const n = S.hand.length, q = rand(S), m = q < .15 ? 3 : q < .65 ? 2 : 1, [a, b, c] = shuffle(S, [0, 1, 2, 3]), r = m > 2 ? [a, a, a] : m > 1 ? shuffle(S, [a, a, b]) : [a, b, c]; w.ev.push({ t: 0, k: 'fu', f: 'reels', i: MID, r, n: m });
      for (let z = 0; z < COINS[m]; z++) add(2 + FLY + z * [0, .4, .26, .13][m], 'coin', u ? 2 : 1); pullDry(S, u ? 4 : 3); S.hand = S.hand.map((c, z) => z < n ? c : { ...c, zero: 2 }); break; }
    case 'lc_storm': S.t.forEach((t, j) => t.b && add(.1 + square(MID, j) * .22 + (j % 5) * .03, 'zap', j, u ? 2 : 1)); break;
    case 'lc_tide': w.ev.push({ t: 0, k: 'bigwave', i: MID, dir: S.wind }); S.t.forEach((t, j) => { const d = .2 + square(MID, j) * .3; add(d, 'flood', j); if (t.b) add(d + .15, 'hit', j, u ? 2 : 1, 'water', -1); }); break;
    case 'lc_trick': for (const id of shuffle(S, LOOT.filter(k => C[k].tier > 0)).slice(0, u ? 3 : 2)) if (S.hand.length < 9) S.hand.push({ id, u: 1, n: S.id++, free: 1 }); w.ev.push({ t: 0, k: 'prank', i: MID }); break;
    case 'lc_gale': dear(S, u ? 8 : 6).forEach((j, z) => add(z * .28, 'hit', j, 4, 'wind', S.wind)); w.ev.push({ t: 0, k: 'eye', i: MID }); break;
    case 'lc_beast': if (S.beast) hunt(S, u ? 6 : 4).forEach((j, z) => add(z * .75, 'stomp', j, 1)); break;
    case 'lc_void': if (S.hole != null) for (let q = 0; q < 2; q++) add(q * 2, 'suck', S.hole, N, 0); break;
    case 'lc_choir': { const top = crowd(S); w.ev.push({ t: 0, k: 'bigring', i: MID }); S.t.forEach((t, j) => t.b && add(.2 + square(MID, j) * .2, 'hit', j, t.b == top ? (u ? 4 : 3) : 1, 'song', -1)); break; }
    case 'lc_grave': S.t.map((_, j) => j).filter(j => !S.t[j].b && !solid(S, j) && !S.t[j].gho && !covered(S, j)).forEach((j, z) => { S.t[j].gho = 1; w.ev.push({ t: z * .05, k: 'rise', i: j }); }); break;
    case 'lc_hive': { const c = homeNest(S, MID); add(0, 'seek', c, Math.max(6, flock(S) * 3), { seen: [], mul: 1, from: c }); break; }
    case 'lc_furnace': S.t.map((_, j) => j).filter(j => S.t[j].b && (B[S.t[j].b].m == 'wood' || u && B[S.t[j].b].m == 'brick')).forEach((j, z) => add(z * .07, 'fire', j, 1)); break;
    case 'lc_winter': S.t.forEach((t, j) => add(square(MID, j) * .25, 'freeze', j, 1)); break;
    case 'lc_debt': dear(S, u ? 11 : 8).filter(j => !covered(S, j)).forEach((j, z) => { S.t[j].owe = (S.t[j].owe || 0) + 3; w.ev.push({ t: z * .1, k: 'owe', i: j, n: S.t[j].owe }); add(.9 + z * .3, 'pay', j, 1); }); break;
    case 'lc_arch': S.t.map((_, j) => j).filter(j => S.t[j].b && !high_(S, j) && !UNIQ.has(S.t[j].b) && !covered(S, j)).forEach((j, z) => { S.t[j].tall = 1; w.ev.push({ t: z * .04, k: 'grow', i: j }); }); S.t.map((_, j) => j).filter(j => high_(S, j) && !covered(S, j)).map(j => [j, topple(S, j, bestWay(S, j)).filter(m => m != j && S.t[m].b).length]).sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, u ? 7 : 4).forEach(([j], z) => add(1 + z * .4, 'shove', j)); break;
    case 'lc_mirr': T.forEach((j, z) => add(z * .12, 'hit', j, u ? 3 : 2, 'light', -1)); w.ev.push({ t: 0, k: 'moonray', i, to: T }); break;
    case 'lc_mount': corners(S).forEach((j, z) => { Object.assign(S.t[j], { volc: 3, h: 2, wet: 0, ice: 0, tree: 0, slab: 0, root: 0, honey: 0, gho: 0, nest: 0 }); w.ev.push({ t: z * .3, k: 'volcano', i: j }); if (S.t[j].b) add(z * .3 + .3, 'hit', j, 99, 'blow', -1); add(1.6 + z * .3, 'erupts', j, 0); }); break;
    case 'lc_fury': { const o = shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b)); for (let z = 0; z < (u ? 3 : 2) * Math.max(1, S.played) && o.length; z++) add(z * .16, 'hit', o[z % o.length], 1, 'blow', -1); break; }
    case 'lc_sleep': { const n = Math.min(u ? 8 : 5, S.t.filter(t => t.b && t.zzz).length >> 2); S.wrath = Math.min(24, S.wrath + n); w.ev.push({ t: 0, k: 'inhale', i: MID }); break; }
    case 'lc_clock': S.firsts = (S.seq_ || []).slice(0, 12); w.ev.push({ t: 0, k: 'midnight', i: MID }); break;
    case 'lc_idol': w.ev.push({ t: 0, k: 'judge', i: MID }); S.t.forEach((t, j) => t.b && add(.3 + square(MID, j) * .3, 'hit', j, (u ? 2 : 1) + sins(S, j), 'holy', -1)); break;
    case 'lc_snake': w.ev.push({ t: 0, k: 'coil', i: MID }); beside(S).forEach((j, z) => add(.15 + z * .05, 'hit', j, u ? 3 : 2, 'snake', -1)); add(1.2, 'squeeze', u ? 5 : 3); break;
    case 'lc_kid': { const b = S.t[i].b; if (!b || UNIQ.has(b)) break; S.t.map((_, j) => j).filter(j => S.t[j].b && S.t[j].b != b && !UNIQ.has(S.t[j].b) && !stuck(S, j)).sort((x, y) => gap(i, x) - gap(i, y)).forEach((j, z) => { S.t[j].b = b; S.t[j].hp = B[b].hp; S.t[j].tall = 0; w.ev.push({ t: gap(i, j) * .12, k: 'paint', i: j, b }); }); break; }
    case 'lc_mason': T.forEach((j, z) => add(square(i, j) * .2 + z * .02, 'slab', j, u ? 2 : 1)); add(1.1, 'lines'); break;
    case 'lc_fate': { const d = Math.min(S.streak || 0, u ? 8 : 5); if (d) dear(S, 5).forEach((j, z) => add(.1 + z * .2, 'hit', j, d, 'blow', -1)); w.ev.push({ t: 0, k: 'dealt', i: MID, n: S.num, big: 1 }); break; }
    case 'lc_root': S.t.map((_, j) => j).filter(j => S.t[j].b && !S.t[j].root).sort((a, b) => square(MID, a) - square(MID, b)).forEach((j, z) => add(z * .05, 'root', j)); w.ev.push({ t: 0, k: 'drizzle', i: MID }); add(2, 'under'); break;
    case 'lc_luna': { const d = (u ? 2 : 1) + (S.lune == 2 ? 1 : 0); w.ev.push({ t: 0, k: 'moonfall', i: MID }); S.t.forEach((t, j) => t.b && add(2.5 + square(MID, j) * .2, 'hit', j, d, 'light', -1)); break; }
    case 'lc_cat': shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b && !heavy_(S, j))).slice(0, u ? 14 : 10).sort((a, b) => rim(a) - rim(b) || a - b).forEach((j, z) => { const d = edgeDir(S, j); add(.1 + z * .11, 'shoo', j, d, 2 + (perk(S, 2) ? 1 : 0)); }); w.ev.push({ t: 0, k: 'paw', i: MID, down: 1, big: 1 }); break;
    case 'lc_glitch': w.ev.push({ t: 0, k: 'glitch', i: MID, big: 1 }); for (let z = 0; z < (u ? 6 : 4); z++) { const o = S.t.map((_, j) => j).filter(j => S.t[j].b), j = o.length ? pick(S, o) : MID; act(S, w, { id: pick(S, DICE), u: 1 }, j, 1, 0, has, off + .3 + z * 1.1); } break;
    case 'lc_pin': { const q = shotAt(S, i), more = S.plung || 0; S.plung = 0; shoot(w, add, 0, q, { n: 2 + more, left: u ? 40 : 30, spin: 1 }); break; }
    case 'lc_cook': if (S.pot) for (let z = 0; z < (u ? 9 : 6); z++) add(z * .45, 'potted', i, pick(S, ['wood', 'brick', 'steel']), 1); break;
    case 'lc_rail': if (S.line) add(0, 'depart', Math.min(6, S.cars || 0), u ? 1 : 0); break;
    // the second huge moves
    case 'v_storm': dear(S, 8).forEach((j, z) => add(z * .3, 'zap', j, 3)); break;
    case 'v_trick': { const o = S.hand.filter(k => !['wildc'].includes(k.id)); S.hand = S.hand.filter(k => !o.includes(k)); S.disc.push(...o.filter(k => !k.free && !C[k.id].fam)); w.ev.push({ t: 0, k: 'prank', i: MID }); o.forEach((c, z) => { const g = S.t.map((_, j) => j).filter(j => S.t[j].b), j = g.length ? pick(S, g) : MID; act(S, w, { id: c.id == 'again' ? 'ember' : c.id, u: c.u }, j, c.u, 3, has, .3 + z * 1.1); }); break; }
    case 'v_gale': w.ev.push({ t: 0, k: 'eye', i: MID }); S.t.map((_, j) => j).filter(j => S.t[j].b).forEach((j, z) => add(.2 + (j % N) * .06 + z * .02, 'hit', j, 1, 'wind', S.wind)); add(3.4, 'blowBack', (S.wind + 2) % 4); break;
    case 'v_beast': if (S.beast) { S.giant = 1; w.ev.push({ t: 0, k: 'grow', i: S.beast.i }); for (let z = 0; z < 3; z++) add(.5 + z * .8, 'prowl'); } break;
    case 'v_void': { const d = 1 + Math.floor((S.gulp || 0) / 10); w.ev.push({ t: 0, k: 'bigring', i: S.hole ?? MID }); S.t.forEach((t, j) => t.b && add(.3 + square(S.hole ?? MID, j) * .22, 'hit', j, d, 'pull', -1)); break; }
    case 'v_choir': w.ev.push({ t: 0, k: 'bigring', i: MID }); ['wood', 'brick', 'steel'].forEach((m, q) => S.t.forEach((t, j) => t.b && B[t.b].m == m && add(.2 + q * .9 + square(MID, j) * .08, 'hit', j, 2, 'song', -1))); break;
    case 'v_grave': shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b && !covered(S, j) && !UNIQ.has(S.t[j].b))).slice(0, 8).forEach((j, z) => act(S, w, { id: 'poss', u: 0 }, j, 0, 0, has, z * .45)); break;
    case 'v_hive': { S.t.forEach((t, j) => { if (!solid(S, j) && !covered(S, j)) { t.honey = 1; w.ev.push({ t: square(MID, j) * .12, k: 'honey', i: j }); } }); const c = homeNest(S, MID); add(.8, 'seek', c, Math.max(6, flock(S)), { seen: [], mul: 1, from: c }); break; }
    case 'v_furnace': dear(S, 3).forEach((j, z) => { w.ev.push({ t: .2 + z * .9, k: 'boom', i: j, b: 1 }); add(.2 + z * .9, 'hit', j, 6, 'fire', -1); N8[j].forEach(m => { add(.3 + z * .9, 'hit', m, 2, 'fire', towards(j, m)); add(.5 + z * .9, 'fire', m, 1); }); }); break;
    case 'v_winter': dear(S, 10).forEach((j, z) => { add(z * .12, 'freeze', j); add(1.4 + z * .12, 'spike', j, 3); }); break;
    case 'v_debt': w.ev.push({ t: 0, k: 'bigring', i: MID }); S.t.forEach((t, j) => { if (t.b && t.owe && !covered(S, j)) add(.3 + square(MID, j) * .22 + (j % 5) * .04, 'pay', j, 2, 1); }); break;
    case 'v_arch': { const free = shuffle(S, S.t.map((_, j) => j).filter(j => !S.t[j].b && !solid(S, j) && !covered(S, j) && !taken(S, j))).slice(0, 14); free.forEach((j, z) => { raise(S, j, 'spire'); w.ev.push({ t: z * .06, k: 'build', i: j, b: 'spire' }); }); S.t.map((_, j) => j).filter(j => S.t[j].b == 'spire').forEach((j, z) => add(1.3 + z * .22, 'shove', j)); break; }
    case 'v_mirr': act(S, w, { id: 'fold', u: 0 }, i, 0, 0, has, 0); S.t.forEach((t, j) => { if (t.b && j != MID && S.t[NN - 1 - j].b == t.b) add(1.2 + square(MID, j) * .15, 'hit', j, 3, 'light', -1); }); w.ev.push({ t: 1, k: 'bigring', i: MID }); break;
    case 'v_mount': { const v = S.t.map((_, j) => j).filter(j => S.t[j].volc); shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b)).slice(0, 12).forEach((j, z) => { w.ev.push({ t: z * .16, k: 'rocket', i: j, from: v.length ? v[z % v.length] : MID }); add(.95 + z * .16, 'hit', j, 2, 'lava', -1); add(1 + z * .16, 'fire', j, 1); }); break; }
    case 'v_fury': w.ev.push({ t: 0, k: 'fume2', i: MID }); for (const z of [0, 1]) S.t.forEach((t, j) => t.b && add(.2 + z * 1.6 + square(MID, j) * .22 + (j % 5) * .03, 'hit', j, 1, 'blow', -1)); break;
    case 'v_sleep': w.ev.push({ t: 0, k: 'dusk', i: MID }); S.t.forEach((t, j) => { if (!t.b || covered(S, j)) return; if (t.zzz) { w.ev.push({ t: .2 + j * .02, k: 'dread', i: j }); add(.4 + j * .03, 'hit', j, 5, 'dream', -1); } else nod(S, w, j, 1.2 + square(MID, j) * .1); }); break;
    case 'v_clock': w.ev.push({ t: 0, k: 'midnight', i: MID }); (S.fallen || []).forEach(([j, b], z) => { if (!S.t[j].b && !solid(S, j) && !taken(S, j)) { raise(S, j, b); w.ev.push({ t: z * .05, k: 'build', i: j, b, back: 1 }); add(1.6 + z * .06, 'hit', j, 3, 'blow', -1); } }); S.fallen = []; break;
    case 'v_idol': { const n = k => S.t.filter((t, j) => t.b && !covered(S, j) && LAW[k](S, j, t, B[t.b])).length; S.laws = LAWS.map(k => [k, n(k)]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id]) => ({ id, u: 1 })); w.ev.push({ t: 0, k: 'judge', i: MID }, { t: .1, k: 'lay', i: MID, id: S.laws[0].id }); add(.6, 'judgement'); break; }
    case 'v_snake': if (S.snake) { let c = S.snake.b[0], z = 0; for (const j of hunt(S, 4, c)) { for (const m of route(S, c, j)) if (z < 26) add(z++ * .2, 'slither', m, 2); c = j; } add(z * .2 + .3, 'squeeze', CRUSH); } break;
    case 'v_kid': [0, 1, 2, 3].forEach((q, z) => add(z * 1.2, 'tiltTo', (S.wind + q) % 4)); break;
    case 'v_mason': { const half = q => S.t.map((_, j) => j).filter(j => (X(j) + Y(j)) % 2 == q && !solid(S, j)), worth = q => half(q).reduce((a, j) => a + (S.t[j].slab ? 0 : 20) + (S.t[j].b ? B[S.t[j].b].v : 0), 0); const o = half(worth(1) > worth(0) ? 1 : 0); o.forEach((j, z) => add(z * .06, 'slab', j, 2)); add(o.length * .06 + .4, 'lines'); break; }
    case 'v_fate': { S.anyp = 1; pullDry(S, 3); w.ev.push({ t: 0, k: 'dealt', i: MID, n: S.pip || 1, big: 1 }); break; }
    case 'v_root': { const on = S.t.map((_, j) => j).filter(j => S.t[j].root), near = [...new Set(on.flatMap(j => NB[j]))].filter(j => j >= 0 && !S.t[j].root); on.forEach((j, z) => S.t[j].b && add(.1 + z * .03, 'hit', j, 3, 'root', -1)); near.forEach((j, z) => S.t[j].b && add(1 + z * .03, 'hit', j, 1, 'root', -1)); w.ev.push({ t: 0, k: 'drizzle', i: MID }); break; }
    case 'v_luna': S.lune = 0; S.holdm = 1; w.ev.push({ t: 0, k: 'lune', i: MID, n: 0 }); dear(S, 8).forEach((j, z) => { w.ev.push({ t: .3 + z * .2, k: 'moonray', i: j, to: [j], dark: 1 }); add(.35 + z * .2, 'hit', j, 4, 'light', -1); }); break;
    case 'v_cat': w.ev.push({ t: 0, k: 'zoomies', i: MID }); S.t.map((_, j) => j).filter(j => S.t[j].b && !heavy_(S, j) && NB[j].some(m => m < 0 || S.t[m].sea)).forEach((j, z) => add(.2 + z * .1, 'off', j, NB[j].findIndex(m => m < 0 || S.t[m].sea))); break;
    case 'v_glitch': { w.ev.push({ t: 0, k: 'glitch', i: MID, big: 1 }); while (S.hand.length < 9) S.hand.push({ id: other(S), u: 1, n: S.id++, free: 1 }); break; }
    case 'v_pin': { shuffle(S, S.t.map((_, j) => j).filter(j => !S.t[j].b && !solid(S, j) && !covered(S, j) && !taken(S, j))).slice(0, 10).forEach((j, z) => { Object.assign(S.t[j], { bmp: 1, tree: 0, rub: 0, slab: 0 }); w.ev.push({ t: z * .08, k: 'bumper', i: j }); }); const m = N >> 1; [0, 1, 2, 3].forEach(d => shoot(w, add, 1 + d * .3, lane(d, m), { n: 1, left: hops(S, 0) + 4, spin: d % 2 ? 1 : 3 })); break; }
    case 'v_cook': dear(S, 4).forEach((j, z) => add(.2 + z * 1.9, 'serve', j, ['wood', 'steel', 'brick', 'menu'][z], 0)); break;
    case 'v_rail': if (S.line) { const T = []; for (const j of dear(S, 8)) { if (T.length > 13) break; if (S.line.includes(j)) continue; const o = rails(S, j, 14 - T.length); S.line.push(...o); T.push(...o); } T.forEach((j, z) => w.ev.push({ t: z * .16, k: 'rails', i: j })); if (ring_(S)) w.ev.push({ t: T.length * .16 + .3, k: 'ringed', i: S.line[0] }); add(T.length * .16 + .6, 'depart', 0, 0, 1); } break;
    // the Bouncer
    case 'pinb': case 'lspin': case 'multib': case 'bowl': { const q = shotAt(S, i), c = q.d % 2 ? q.x : q.y, more = S.plung || 0; S.plung = 0; (k.id == 'multib' ? [c, c - 1, c + 1].filter(z => z >= 0 && z < N) : [c]).forEach((c, z) => shoot(w, add, z * .15, lane(q.d, c), k.id == 'bowl' ? { n: (u ? 4 : 2) + more, left: 99, spin: 0, big: 1 } : { n: 1 + more, left: hops(S, u), spin: k.id == 'lspin' ? 3 : 1 })); if (S.asc && ['pinb', 'lspin'].includes(k.id)) shoot(w, add, .4, lane((q.d + 2) % 4, c), { n: 1 + more, left: hops(S, u), spin: k.id == 'lspin' ? 3 : 1 }); break; }
    case 'jackp': { const more = S.plung || 0; S.plung = 0; [lane(0, Y(i)), lane(1, X(i)), lane(2, Y(i)), lane(3, X(i))].forEach((q, z) => shoot(w, add, z * .1, q, { n: (u ? 2 : 1) + more, left: hops(S, u), spin: 1 })); break; }
    case 'u_pin': for (let z = 0; z < N; z++) shoot(w, add, z * .25, lane(S.wind, (z * 3) % N), { n: 1, left: 10, spin: z % 2 ? 1 : 3 }); break;
    case 'bump': if (!S.t[i].b && !solid(S, i) && !covered(S, i) && !taken(S, i)) { Object.assign(S.t[i], { bmp: 1, tree: 0, rub: 0, slab: 0 }); w.ev.push({ t: 0, k: 'bumper', i }); if (u) pullDry(S, 1); } break;
    case 'plung': S.plung = u ? 3 : 2; w.ev.push({ t: 0, k: 'plunge', i: MID }); break;
    case 'tablep': { const o = S.t.map((_, j) => j).filter(j => !S.t[j].b && !solid(S, j) && !covered(S, j) && !taken(S, j)), near = o.filter(j => NB[j].some(m => m >= 0 && S.t[m].b)); [...shuffle(S, near), ...shuffle(S, o.filter(j => !near.includes(j)))].slice(0, u ? 5 : 3).forEach((j, z) => { Object.assign(S.t[j], { bmp: 1, tree: 0, rub: 0, slab: 0 }); w.ev.push({ t: z * .15, k: 'bumper', i: j }); }); break; }
    case 'sling': S.t.map((_, j) => j).filter(j => S.t[j].bmp).forEach((j, z) => { w.ev.push({ t: z * .15, k: 'bumped', i: j }); NB[j].forEach((m, d) => m >= 0 && add(z * .15 + .05, 'hit', m, u ? 2 : 1, 'ball', d)); }); break;
    // the Cook
    case 'chop': w.ev.push({ t: 0, k: 'chop', i }); add(.2, 'chopAt', i, u ? 4 : 2); break;
    case 'fpan': w.ev.push({ t: 0, k: 'pan', i: T[1] }); T.forEach(j => add(.25, 'hit', j, u ? 2 : 1, 'blow', -1)); break;
    case 'taste': if (S.t[i].b && !covered(S, i)) { add(0, 'potted', i, B[S.t[i].b].m, 1); if (u) pullDry(S, 1); } break;
    case 'soup': w.ev.push({ t: 0, k: 'pour', i }); T.forEach((j, z) => { add(.2 + z * .08, 'flood', j); add(.3 + z * .08, 'hit', j, u ? 2 : 1, 'water', -1); }); break;
    case 'tipp': { const n = (S.pot || []).length; if (!n) break; S.pot = []; w.ev.push({ t: 0, k: 'pour', i, thick: 1 }); add(.2, 'hit', i, n * (u ? 3 : 2), 'blow', -1); break; }
    case 'spicy': S.spice = 1; w.ev.push({ t: 0, k: 'spice', i: MID }); if (u) pullDry(S, 1); break;
    case 'spoon': S.spoon = 1; w.ev.push({ t: 0, k: 'spice', i: MID, spoon: 1 }); break;
    case 'takea': if (S.dish) add(0, 'serve', i, S.dish, 0); break;
    case 'bakeo': w.ev.push({ t: 0, k: 'oven', i }); T.forEach((j, z) => { add(.3 + z * .05, 'hit', j, u ? 2 : 1, 'fire', -1); add(.35 + z * .05, 'fire', j, 1); }); break;
    case 'banq': ['wood', 'steel', 'brick', 'menu'].forEach((d, z) => add(z * 2.2, 'serve', i, d, 0)); break;
    case 'u_cook': S.spoon = Math.max(S.spoon || 0, 1); w.ev.push({ t: 0, k: 'spice', i: MID, spoon: 1 }); S.t.forEach((t, j) => t.b && add(.3 + square(MID, j) * .25, 'hit', j, 1, 'blow', -1)); break;
    // the Conductor
    case 'track': case 'tunnelc': if (S.line) { S.line.push(...T); T.forEach((j, z) => w.ev.push({ t: z * .3, k: 'rails', i: j })); if (ring_(S)) w.ev.push({ t: T.length * .3 + .3, k: 'ringed', i: S.line[0] }); } break;
    case 'aboard': if (S.line) add(0, 'depart'); break;
    case 'runaw': if (S.line) add(0, 'depart', u ? 5 : 3, u ? 3 : 2); break;
    case 'u_rail': if (S.line) add(0, 'depart', 0, 1, 2); break;
    case 'derail': w.ev.push({ t: 0, k: 'wagon', i }); add(.6, 'hit', i, u ? 5 : 3, 'train', -1); break;
    case 'coal': S.coal = (S.coal || 0) + (u ? 4 : 2); w.ev.push({ t: 0, k: 'coal', i: MID }); break;
    case 'whist': w.ev.push({ t: 0, k: 'whistle', i: S.line ? S.line[0] : MID }); (S.line || []).forEach((j, z) => add(.2 + z * .05, 'hit', j, u ? 2 : 1, 'train', -1)); pullDry(S, 1); break;
    case 'goods': S.cars = (S.cars || 0) + 1; if (u) pullDry(S, 1); w.ev.push({ t: 0, k: 'coupled', i: MID, n: S.cars }); break;
    case 'steamc': S.steam = Math.max(S.steam || 0, u ? 2 : 1); w.ev.push({ t: 0, k: 'coal', i: MID, steam: 1 }); break;
    case 'express': S.trips = (S.trips || 0) + 1; w.ev.push({ t: 0, k: 'whistle', i: S.line ? S.line[0] : MID }); break;
    // the Moon
    case 'moonb': T.forEach((j, z) => add(z * .07, 'hit', j, u ? 3 : 2, 'light', -1)); w.ev.push({ t: 0, k: 'moonray', i, to: T }); break;
    case 'darks': add(0, 'hit', i, S.lune == 2 ? 1 : u ? 7 : 5, 'light', -1); w.ev.push({ t: 0, k: 'moonray', i, to: [i], dark: 1 }); break;
    case 'restl': shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b)).slice(0, u ? 8 : 5).forEach((j, z) => { add(z * .16, 'hit', j, 1, 'light', -1); w.ev.push({ t: z * .16, k: 'moonray', i: j, to: [j] }); }); break;
    case 'wax': S.lune = (S.lune + 1) % 3; w.ev.push({ t: 0, k: 'lune', i: MID, n: S.lune }); if (u) pullDry(S, 1); break;
    case 'howl': pullDry(S, S.lune == 2 ? (u ? 4 : 3) : 1); w.ev.push({ t: 0, k: 'howl', i: MID }); break;
    case 'silver': T.forEach((j, z) => { const t = S.t[j]; if (t.b && !covered(S, j) && !UNIQ.has(t.b)) { t.gold = Math.max(t.gold || 0, u ? 3 : 2); w.ev.push({ t: z * .07, k: 'gold', i: j }); } }); break;
    case 'springt': S.t.map((_, j) => j).filter(j => !S.t[j].sea && !S.t[j].volc).sort((a, b) => S.t[a].h - S.t[b].h || a - b).slice(0, u ? 18 : 12).forEach((j, z) => { add(z * .07, 'flood', j); add(z * .07 + .1, 'hit', j, 1, 'water', -1); }); break;
    case 'longn': S.lune = 2; S.holdm = 1; w.ev.push({ t: 0, k: 'lune', i: MID, n: 2 }); break;
    case 'wolves': T.forEach((j, z) => { w.ev.push({ t: z * .3, k: 'wolf', i: j, from: z ? T[z - 1] : i }); add(z * .3 + .25, 'hit', j, 2, 'light', -1); }); break;
    case 'moonf': w.ev.push({ t: 0, k: 'moonfall', i }); T.forEach((j, z) => add(2.6 + (j == i ? 0 : .1 + z * .03), 'hit', j, u ? 5 : 3, 'light', j == i ? -1 : towards(i, j))); break;
    // the Cat
    case 'swat': w.ev.push({ t: 0, k: 'paw', i, dir: edgeDir(S, i) }); add(.15, 'shoo', i, edgeDir(S, i), (u ? 3 : 2) + (S.god == 'cat' && perk(S, 2) ? 1 : 0)); break;
    case 'pounce': w.ev.push({ t: 0, k: 'paw', i, down: 1 }); add(.2, 'hit', i, u ? 5 : 3, 'blow', -1); break;
    case 'hairb': add(0, 'hit', i, u ? 3 : 1, 'blow', -1); break;
    case 'yarn': { const o = [...T, ...T.slice(0, -1).reverse()]; w.ev.push({ t: 0, k: 'yarn', i, to: o }); o.forEach((j, z) => add(z * .22, 'hit', j, u ? 2 : 1, 'blow', -1)); break; }
    case 'curio': shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b && !heavy_(S, j))).slice(0, u ? 8 : 5).forEach((j, z) => { const d = edgeDir(S, j); w.ev.push({ t: z * .3, k: 'paw', i: j, dir: d }); add(z * .3 + .15, 'shoo', j, d, 1 + (S.god == 'cat' && perk(S, 2) ? 1 : 0)); }); break;
    case 'knead': for (let q = 0; q < (u ? 2 : 1); q++) { w.ev.push({ t: q * .6, k: 'paw', i, down: 1 }); T.forEach((j, z) => add(q * .6 + .15 + z * .03, 'hit', j, 1, 'blow', -1)); } break;
    case 'naps': { const n = Math.min(S.wrath, u ? 4 : 2); S.wrath -= n; S.next = (S.next || 0) + n; w.ev.push({ t: 0, k: 'dusk', i: MID }); break; }
    case 'zoom': T.sort((a, b) => gap(i, a) - gap(i, b)).forEach((j, z) => add(.1 + z * .06, 'hit', j, u ? 3 : 2, 'blow', j == i ? -1 : towards(i, j))); w.ev.push({ t: 0, k: 'zoomies', i }); break;
    case 'lives': if (!S.livesUp || S.livesUp != S.stage + 1) { S.livesUp = S.stage + 1; S.turns++; w.ev.push({ t: 0, k: 'more1', i: MID }); } if (u) pullDry(S, 2); break;
    case 'tablec': case 'u_cat': for (let q = 0; q < (k.id == 'u_cat' ? 3 : u ? 2 : 1); q++) add(.2 + q * .55, 'sweep', i, sideOf(S, i)); w.ev.push({ t: 0, k: 'tilt', i: MID, dir: sideOf(S, i) }, { t: 0, k: 'paw', i: MID, dir: sideOf(S, i), big: 1 }); break;
    // the Glitch
    case 'pixel': add(0, 'hit', i, (u ? 4 : 1) + Math.floor(rand(S) * (u ? 3 : 6)), 'blow', -1); w.ev.push({ t: 0, k: 'glitch', i }); break;
    case 'infl': { let n = 1; while (n < 24 && rand(S) < (u ? .9 : .8)) n++; add(0, 'loop', i, n, []); break; }
    case 'lag': S.lag = 1; if (u) pullDry(S, 1); w.ev.push({ t: 0, k: 'glitch', i: MID, big: 1 }); break;
    case 'patchn': for (const c of S.hand) { const id = other(S, c.id); if (c.free) { c.id = id; continue; } for (const l of [S.deck, S.hand, S.disc, S.draw]) for (const q of l) if (q.n == c.n) { q.id = id; if (u) q.u = 1; } } w.ev.push({ t: 0, k: 'glitch', i: MID, big: 1 }); break;
    case 'delrow': T.forEach((j, z) => { add(z * .1, 'hit', j, u ? 4 : 2, 'blow', -1); w.ev.push({ t: z * .1, k: 'glitch', i: j }); }); break;
    case 'ctrlc': if (S.t[i].b && !UNIQ.has(S.t[i].b)) shuffle(S, S.t.map((_, j) => j).filter(j => !S.t[j].b && !solid(S, j) && !covered(S, j) && !(S.beast && S.beast.i == j) && !(S.snake && S.snake.b.includes(j)))).slice(0, u ? 5 : 3).forEach((j, z) => { raise(S, j, S.t[i].b); S.t[j].tree = 0; w.ev.push({ t: z * .15, k: 'glitch', i: j }, { t: z * .15, k: 'build', i: j, b: S.t[i].b }); }); break;
    case 'overfl': S.omen = u ? 8 + Math.floor(rand(S) * 13) : 2 + Math.floor(rand(S) * 13); w.ev.push({ t: 0, k: 'glitch', i: MID, big: 1 }); break;
    case 'nullp': S.t.forEach(t => { if (t.def) t.def = null; }); w.ev.push({ t: 0, k: 'glitch', i: MID, big: 1 }); shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b)).slice(0, u ? 8 : 5).forEach((j, z) => add(.2 + z * .14, 'hit', j, 1, 'blow', -1)); break;
    case 'swapx': case 'u_kid': { const from = S.t.map((_, j) => j).filter(j => S.t[j].b && !UNIQ.has(S.t[j].b) && !stuck(S, j)), o = from.map(j => lift(S, j)), to = shuffle(S, k.id == 'swapx' ? from : S.t.map((_, j) => j).filter(j => !S.t[j].b && !solid(S, j) && !covered(S, j))); w.ev.push(k.id == 'swapx' ? { t: 0, k: 'glitch', i: MID, big: 1 } : { t: 0, k: 'flip', i: MID }); from.forEach((j, z) => { put(S, to[z], o[z]); S.t[to[z]].tree = 0; w.ev.push({ t: .1, k: 'hopto', i: j, to: to[z], b: o[z].b }); add(1.5 + z * .05, 'hit', to[z], k.id == 'u_kid' || u ? 2 : 1, 'blow', -1); }); break; }
    case 'crashx': S.t.forEach((t, j) => t.b && add(.1 + X(j) * .05 + Y(j) * .12, 'hit', j, u ? 3 : 2, 'blow', -1)); w.ev.push({ t: 0, k: 'glitch', i: MID, big: 1 }); break;
    // the huge moves
    case 'u_storm': shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b)).slice(0, 14).forEach((j, z) => add(z * .16, 'zap', j, 1)); break;
    case 'u_tide': { const [a, b] = D4[S.wind], far = j => X(j) * a + Y(j) * b, lo = Math.min(far(0), far(NN - 1)); w.ev.push({ t: 0, k: 'bigwave', i: MID, dir: S.wind }); S.t.forEach((t, j) => { const d = (far(j) - lo) * .5; add(d, 'flood', j); add(d + .08, 'hit', j, 1, 'water', S.wind); }); break; }
    case 'u_trick': for (const id of shuffle(S, LOOT.filter(k => C[k].tier > 0)).slice(0, 4)) if (S.hand.length < 9) S.hand.push({ id, u: 1, n: S.id++, free: 1 }); w.ev.push({ t: 0, k: 'prank', i: MID }); break;
    case 'u_gale': w.ev.push({ t: 0, k: 'eye', i: MID }); shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b)).slice(0, 12).forEach((j, z) => add(.3 + z * .14, 'hit', j, 2, 'wind', S.wind)); break;
    case 'u_beast': { let c = S.beast.i; const seen = []; for (let z = 0; z < 5; z++) { const j = S.t.map((_, j) => j).filter(j => S.t[j].b && !seen.includes(j)).sort((a, b) => B[S.t[b].b].v - B[S.t[a].b].v || gap(c, a) - gap(c, b))[0]; if (j == null) break; seen.push(c = j); add(z * .75, 'stomp', j, 4); N8[j].forEach(m => add(z * .75 + .2, 'hit', m, 1, 'beast', towards(j, m))); } break; }
    case 'u_void': add(0, 'suck', S.hole, 3, 0); add(1.4, 'suck', S.hole, 3, 0); break;
    case 'u_choir': { const n = {}; for (const t of S.t) if (t.b) n[t.b] = (n[t.b] || 0) + 1; const top = Object.keys(n).sort((a, b) => n[b] - n[a]).slice(0, 3); w.ev.push({ t: 0, k: 'bigring', i: MID }); S.t.forEach((t, j) => top.includes(t.b) && add(.2 + top.indexOf(t.b) * .5 + square(MID, j) * .06, 'hit', j, 3, 'song', -1)); break; }
    case 'u_grave': S.t.forEach((t, j) => { if (t.rub && !t.b && !solid(S, j)) t.gho = 1; }); S.t.map((_, j) => j).filter(j => S.t[j].gho).forEach((j, z) => add(.1 + z * .12, 'haunt', j, 0)); w.ev.push({ t: 0, k: 'dusk', i: MID }); break;
    case 'u_hive': { const o = S.t.map((_, j) => j).filter(j => S.t[j].nest), c = o[0] ?? MID, n = flock(S) * 2; add(0, 'seek', c, Math.max(6, n), { seen: [], mul: 1, from: c }); break; }
    case 'u_furnace': if (S.god == 'furnace') { S.hot = Math.max(S.hot || 0, HOT[1]); w.ev.push({ t: 0, k: 'hotter', i: MID, lv: 2 }); } else S.heat = 1; shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b)).slice(0, 14).forEach((j, z) => add(z * .12, 'fire', j, 1)); break;
    case 'u_winter': S.t.forEach((t, j) => { const d = square(MID, j) * .2; add(d, 'freeze', j); if (t.b) add(1.1 + d, 'hit', j, 1, 'blow', -1); }); break;
    case 'u_debt': w.ev.push({ t: 0, k: 'bigring', i: MID }); S.t.forEach((t, j) => { if (!t.b || covered(S, j)) return; t.owe = (t.owe || 0) + 2; w.ev.push({ t: square(MID, j) * .1, k: 'owe', i: j, n: t.owe }); add(.9 + square(MID, j) * .22 + (j % 5) * .04, 'pay', j, 1); }); break;
    case 'u_arch': { shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b && !high_(S, j) && !UNIQ.has(S.t[j].b))).slice(0, 12).forEach((j, z) => { S.t[j].tall = 1; w.ev.push({ t: z * .05, k: 'grow', i: j }); }); S.t.map((_, j) => j).filter(j => high_(S, j)).sort((a, b) => a - b).slice(0, 8).forEach((j, z) => add(1 + z * .3, 'shove', j)); break; }
    case 'u_mirr': S.t.forEach((t, j) => { if (!t.b) return; const twin = j != MID && S.t[NN - 1 - j].b; add(.15 + square(MID, j) * .15, 'hit', j, twin ? 3 : 1, 'light', -1); }); w.ev.push({ t: 0, k: 'bigring', i: MID }); break;
    case 'u_mount': { const o = S.t.map((_, j) => j).filter(j => S.t[j].volc); for (let q = 0; q < 3; q++) for (const j of o) add(q * 2.4, 'erupts', j, q); break; }
    case 'u_fury': w.ev.push({ t: 0, k: 'fume2', i: MID }); for (let z = 0; z < 5; z++) add(.4 + z * .6, 'fist', -1); break;
    case 'u_sleep': S.t.forEach((t, j) => { if (!t.b || covered(S, j)) return; if (safe(S, t) != 'alarm') { t.zzz = 1; w.ev.push({ t: square(MID, j) * .12, k: 'zzz', i: j }); } add(.8 + square(MID, j) * .2, 'hit', j, 1, 'dream', -1); }); w.ev.push({ t: 0, k: 'dusk', i: MID }); break;
    case 'u_clock': S.turns++; w.ev.push({ t: 0, k: 'midnight', i: MID }); shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b && !covered(S, j))).slice(0, 6).forEach((j, z) => { S.t[j].tnt = (S.t[j].tnt || 0) + 2; S.t[j].tick = 1; w.ev.push({ t: .2 + z * .08, k: 'tnt', i: j, n: 1 }); add(1 + z * .3, 'blowup', j, 0); }); break;
    case 'u_idol': S.t.forEach((t, j) => t.b && add(.2 + square(MID, j) * .2, 'hit', j, 1, 'holy', -1)); w.ev.push({ t: 0, k: 'bless', i: MID, to: [MID], big: 1 }); add(1.6, 'judgement'); add(2.2 + 2.2 * S.laws.length, 'judgement'); break;
    case 'u_snake': { const ring = coast(S), h = ring.reduce((a, j, z) => gap(S.snake.b[0], j) < gap(S.snake.b[0], ring[a]) ? z : a, 0), way = [...ring.slice(h), ...ring.slice(0, h)]; S.snake.len = Math.max(S.snake.len, RING.length); way.forEach((j, z) => add(z * .12, 'slither', j, 2)); S.t.forEach((t, j) => !ring.includes(j) && t.b && add(24 * .12 + .3 + square(MID, j) * .1, 'hit', j, 3, 'snake', -1)); w.ev.push({ t: 24 * .12, k: 'cut', i: MID, to: S.t.map((_, j) => j).filter(j => !ring.includes(j) && !S.t[j].sea) }); break; }
    case 'u_mason': { const o = gapsOf(S).filter(q => q.gaps.length).sort((a, b) => a.gaps.length - b.gaps.length).slice(0, 3); [...new Set(o.flatMap(q => q.gaps))].forEach((j, z) => add(z * .08, 'slab', j, 1)); add(1.6, 'lines'); break; }
    case 'u_fate': { S.streak = (S.streak || 0) + 4; const n = S.hand.length; pullDry(S, 3); for (const c of S.hand.slice(n)) c.p = S.pip || 3; if (!S.pip) S.pip = 3; w.ev.push({ t: 0, k: 'dealt', i: MID, n: S.pip, big: 1 }); break; }
    case 'u_root': { const o = spread(S, 16); w.ev.push({ t: 0, k: 'drizzle', i: MID }); o.forEach((j, z) => add(.1 + z * .07, 'root', j)); add(.4 + o.length * .07, 'under'); break; }
    case 'u_luna': S.lune = 2; w.ev.push({ t: 0, k: 'lune', i: MID, n: 2 }); S.t.forEach((t, j) => t.b && add(.4 + square(MID, j) * .2, 'hit', j, 1, 'light', -1)); break;
    case 'u_glitch': w.ev.push({ t: 0, k: 'glitch', i: MID, big: 1 }); for (let z = 0; z < 6; z++) { const o = S.t.map((_, j) => j).filter(j => S.t[j].b), j = o.length ? pick(S, o) : MID; act(S, w, { id: pick(S, DICE), u: 0 }, j, 0, 0, has, .3 + z * 1.1); } break;
    // the Child
    case 'tilt': slide(S, w, sideOf(S, i), -1, has('bumpy') ? 1 : 0, 1); S.tilts = (S.tilts || 0) + 1; if (u) pullDry(S, 1); break;
    case 'scoot': { const d = scootDir(S, i); if (d >= 0) slide(S, w, d, i, u ? 3 : 1); break; }
    case 'smash': { const z = sizeOf(S.t[i]); add(0, 'hit', i, u ? 5 : 3, 'blow', -1); w.ev.push({ t: 0, k: 'thump', i }); if (z > 1) N8[i].forEach((j, q) => add(.25 + q * .04, 'hit', j, 2, 'blow', towards(i, j))); break; }
    case 'crayon': { const t = S.t[i], o = NB[i].filter(j => j >= 0 && S.t[j].b && S.t[j].b != t.b && !UNIQ.has(S.t[j].b)).sort((a, b) => B[S.t[b].b].v - B[S.t[a].b].v)[0]; if (t.b && !UNIQ.has(t.b) && o != null && !stuck(S, i)) { t.b = S.t[o].b; t.hp = B[t.b].hp; t.tall = 0; w.ev.push({ t: 0, k: 'paint', i, b: t.b }); } if (u) pullDry(S, 1); break; }
    case 'stackb': case 'tidy': { const kinds = k.id == 'tidy' ? [S.t[i].b] : [...new Set(T.map(j => S.t[j].b))]; let z = 0; for (const b of kinds) { if (!b || UNIQ.has(b)) continue; const o = T.filter(j => S.t[j].b == b && !stuck(S, j)).sort((p, q) => square(i, p) - square(i, q) || gap(i, p) - gap(i, q)); for (const j of o.slice(1)) join(S, w, j, o[0], z++ * .07); } break; }
    case 'copyc': if (S.t[i].b && !UNIQ.has(S.t[i].b)) (u ? N8[i] : NB[i]).filter(j => j >= 0 && !S.t[j].b && !solid(S, j) && !covered(S, j) && !taken(S, j)).forEach((j, z) => { raise(S, j, S.t[i].b); w.ev.push({ t: z * .1, k: 'build', i: j, b: S.t[i].b }); }); break;
    case 'globe': { const from = S.t.map((_, j) => j).filter(j => S.t[j].b && !UNIQ.has(S.t[j].b) && !stuck(S, j)), o = from.map(j => lift(S, j)), to = shuffle(S, S.t.map((_, j) => j).filter(j => !S.t[j].b && !solid(S, j) && !covered(S, j))); w.ev.push({ t: 0, k: 'globe' }); from.forEach((j, z) => { put(S, to[z], o[z]); S.t[to[z]].tree = 0; w.ev.push({ t: .1, k: 'hopto', i: j, to: to[z], b: o[z].b }); add(1.5 + z * .05, 'hit', to[z], u ? 2 : 1, 'blow', -1); }); break; }
    case 'tantr': S.t.map((_, j) => j).filter(j => sizeOf(S.t[j]) > 1 && S.t[j].b).forEach((j, z) => { add(z * .3, 'hit', j, 9, 'blow', -1); w.ev.push({ t: z * .3, k: 'thump', i: j }); N8[j].forEach((m, q) => add(z * .3 + .2 + q * .03, 'hit', m, u ? 3 : 2, 'blow', towards(j, m))); }); break;
    // the Mason
    case 'plank': case 'post': case 'brick': case 'ell': case 'jay': case 'zig': case 'zag': T.forEach(j => add(0, 'slab', j, u ? 2 : 1, C[k.id].col)); add(.55, 'lines'); break;
    case 'settle': { const [a, b] = D4[sideOf(S, i)], far = j => X(j) * a + Y(j) * b, go = j => at(X(j) + a, Y(j) + b), ok = j => j >= 0 && !solid(S, j) && !covered(S, j); w.ev.push({ t: 0, k: 'tilt', i: MID, dir: sideOf(S, i) }); for (const j of S.t.map((_, j) => j).sort((p, q) => far(q) - far(p))) { if (!S.t[j].slab || !ok(j)) continue; let m = j; while (ok(go(m)) && !S.t[go(m)].slab) m = go(m); if (m != j) { S.t[m].slab = S.t[j].slab; S.t[j].slab = 0; w.ev.push({ t: .1, k: 'slip', i: j, to: m, c: S.t[m].slab }); } } add(2.2, 'lines'); break; }
    case 'monol': case 'pebb': { const d = { pebb: u ? 3 : 1, crossb: u ? 3 : 2, monol: u ? 5 : 3 }[k.id]; T.forEach((j, z) => add(z * .07, 'slab', j, d)); add(T.length * .07 + .3, 'lines'); break; }
    case 'mortar': { const q = gapsOf(S).filter(q => q.gaps.length).sort((a, b) => a.gaps.length - b.gaps.length || b.l.reduce((v, j) => v + (S.t[j].b ? B[S.t[j].b].v : 0), 0) - a.l.reduce((v, j) => v + (S.t[j].b ? B[S.t[j].b].v : 0), 0))[0]; if (q) q.gaps.slice(0, u ? 5 : 3).forEach((j, z) => add(z * .12, 'slab', j, 1)); add(.9, 'lines'); break; }
    case 'weight': S.t.map((_, j) => j).filter(j => S.t[j].slab && S.t[j].b).forEach((j, z) => add(.1 + z * .05, 'hit', j, u ? 2 : 1, 'blow', -1)); break;
    case 'rainst': shuffle(S, S.t.map((_, j) => j).filter(j => !S.t[j].slab && !solid(S, j))).slice(0, u ? 11 : 8).forEach((j, z) => add(z * .12, 'slab', j, 1)); add((u ? 11 : 8) * .12 + .3, 'lines'); break;
    // the Dealer
    case 'numb': T.forEach((j, z) => add(z * .1, 'hit', j, u ? 2 : 1, 'blow', -1)); w.ev.push({ t: 0, k: 'dealt', i, n: S.num }); break;
    case 'hicard': add(0, 'pierce', i, (S.num || 3) + (u ? 2 : 0)); w.ev.push({ t: 0, k: 'dealt', i, n: S.num }); break;
    case 'acec': pullDry(S, u ? 2 : 1); w.ev.push({ t: 0, k: 'draw' }); break;
    case 'loadd': for (const c of S.hand) c.p = S.pip || S.num || 3; if (u) pullDry(S, 1); w.ev.push({ t: 0, k: 'draw' }); break;
    case 'redeal': newHand(S, u ? 1 : 0, 'redeal'); w.ev.push({ t: 0, k: 'draw' }); break;
    case 'cutd': { const n = S.hand.length; pullDry(S, u ? 2 : 1); for (const c of S.hand.slice(n)) c.p = S.pip || 3; w.ev.push({ t: 0, k: 'draw' }); break; }
    case 'pairc': T.forEach((j, z) => add(z * .07, 'hit', j, S.same ? (u ? 5 : 3) : 1, 'blow', z ? towards(i, j) : -1)); w.ev.push({ t: 0, k: 'dealt', i, n: S.num }); break;
    case 'straig': { const o = shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b)); for (let z = 0; z < 4 * (S.streak || 0) && o.length; z++) add(z * .14, 'hit', o[z % o.length], u ? 2 : 1, 'blow', -1); w.ev.push({ t: 0, k: 'dealt', i: MID, n: S.num, big: 1 }); break; }
    case 'flushc': case 'royal': { const d = k.id == 'royal' ? Math.min(S.streak || 0, u ? 9 : 4) : S.streak >= 3 ? (u ? 3 : 2) : 1; if (d) S.t.forEach((t, j) => t.b && add(.1 + square(MID, j) * .22 + (j % 5) * .03, 'hit', j, d, 'blow', -1)); w.ev.push({ t: 0, k: 'dealt', i: MID, n: S.num, big: 1 }); if (k.id == 'royal') { S.streak = 0; S.pip = 0; } break; }
    // the Garden
    case 'seedl': case 'runner': T.forEach((j, z) => add(z * .08, 'root', j)); add(T.length * .08 + .2, 'under'); break;
    case 'goodr': { const o = spread(S, u ? 10 : 6); w.ev.push({ t: 0, k: 'drizzle' }); o.forEach((j, z) => add(.2 + z * .1, 'root', j)); add(.4 + o.length * .1, 'under'); break; }
    case 'flyt': { const had = S.t[i].root; add(0, 'hit', i, u ? 5 : 3, 'root', -1); w.ev.push({ t: 0, k: 'chomp', i }); if (had) N8[i].forEach((j, z) => add(.25 + z * .04, 'hit', j, 1, 'root', -1)); break; }
    case 'thorns': S.t.map((_, j) => j).filter(j => S.t[j].root && S.t[j].b).forEach((j, z) => add(.1 + z * .06, 'hit', j, u ? 2 : 1, 'root', -1)); break;
    case 'pollen': shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b && !S.t[j].root && !covered(S, j))).slice(0, u ? 4 : 2).forEach((j, z) => add(z * .15, 'root', j)); add(.7, 'under'); break;
    case 'harv': { const n = Math.min(5, Math.floor(S.t.filter(t => t.root).length / (u ? 6 : 9))); S.wrath += n; w.ev.push({ t: 0, k: 'harvest', n, to: S.t.map((_, j) => j).filter(j => S.t[j].root) }); break; }
    case 'burno': { const o = S.t.map((_, j) => j).filter(j => S.t[j].root), near = [...new Set(o.flatMap(j => [j, ...NB[j]]))].filter(j => j >= 0); w.ev.push({ t: 0, k: 'burnoff', to: o }); for (const j of o) S.t[j].root = 0; near.filter(j => S.t[j].b).forEach((j, z) => add(.35 + z * .07, 'hit', j, u ? 5 : 3, 'fire', -1)); break; }
    case 'oak': T.forEach(j => { const d = square(i, j); add(d * .18, 'root', j); add(d * .18 + .08, 'hit', j, u ? 3 : 2, 'root', d ? towards(i, j) : -1); }); add(1.1, 'under'); break;
    // the Grandmaster
    case 'movec': { const n = (u ? 4 : 2) + (S.temp || 0) + onAsc(S), a = pieceFor(S, i, n); if (a < 0) break; S.temp = 0; add(0, 'goes', a, i, n); break; }
    case 'checkc': men(S).forEach((a, z) => { const o = movesOf(S, a, S.t[a].man).filter(j => S.t[j].b); if (o.length) w.ev.push({ t: z * .45, k: 'eyes', i: a, to: o }); o.forEach((j, q) => add(.35 + z * .45 + q * .03, 'hit', j, u ? 2 : 1, 'blow', -1)); }); break;
    case 'pawnc': if (!S.t[i].b && !solid(S, i) && !covered(S, i) && !taken(S, i)) { w.ev.push({ t: 0, k: 'mandrop', i, m: 'p' }); add(.9, 'drops', i, 'p', 0); } if (u) pullDry(S, 1); break;
    case 'knightc': case 'bishopc': case 'rookc': case 'queenc': { const m = { knightc: 'n', bishopc: 'b', rookc: 'r', queenc: 'q' }[k.id]; w.ev.push({ t: 0, k: 'mandrop', i, m }); add(.9, 'drops', i, m, m == 'q' ? 5 : m == 'r' ? (u ? 5 : 3) : u ? 4 : 2); break; }
    case 'tempo': S.temp = (S.temp || 0) + (u ? 5 : 3); w.ev.push({ t: 0, k: 'draw' }); break;
    case 'gambit': { const a = men(S).sort((a, b) => gap(i, a) - gap(i, b) || a - b)[0]; if (a == null) break; w.ev.push({ t: 0, k: 'gambit', i: a }); S.t[a].man = 0; [a, ...N8[a]].forEach(j => add(.5, 'hit', j, u ? 5 : 3, 'blow', j == a ? -1 : towards(a, j))); break; }
    case 'promo': { const a = men(S).filter(j => S.t[j].man == 'p').sort((a, b) => a - b)[0]; if (a != null) { S.t[a].man = 'q'; w.ev.push({ t: 0, k: 'crown', i: a }); } break; }
    case 'attackc': men(S).forEach((a, z) => add(z * .8, 'sends', a, (u ? 2 : 1) + onAsc(S))); break;
    case 'u_chess': men(S).forEach((a, z) => add(z * .8, 'sends', a, 3 + onAsc(S))); break;
    case 'v_chess': for (let x = 0; x < N; x++) { w.ev.push({ t: x * .15, k: 'pawnrun', i: at(x, N - 1), to: at(x, 0) }); for (let y = N - 1; y >= 0; y--) add(.3 + x * .15 + (N - 1 - y) * .45, 'hit', at(x, y), 1, 'blow', 3); } add(.6 + N * .55, 'drops', at(N >> 1, 0), 'q', 0); break;
    case 'lc_chess': S.queens = 1; pullDry(S, u ? 4 : 2); men(S).forEach((a, z) => w.ev.push({ t: z * .1, k: 'crown', i: a, short: 1 })); break;
    // the Painter
    case 'redp': T.forEach((j, z) => add(z * .06, 'paint', j, 1)); break; case 'bluep': T.forEach((j, z) => add(z * .1, 'paint', j, 2)); break; case 'yellp': T.forEach((j, z) => add(z * .06, 'paint', j, 4)); break;
    case 'popc': add(.1, 'pops', i, u ? 1 : 0); break;
    case 'bucket': { const L = [...patchOf(S, i).keys()]; if (!L.length) break; const c = [1, 2, 4].sort((a, b) => L.filter(j => S.t[j].pnt & a).length - L.filter(j => S.t[j].pnt & b).length || a - b)[0]; for (const [j, n] of patchOf(S, i)) add(n * .12, 'paint', j, c); break; }
    case 'splatp': shuffle(S, S.t.map((_, j) => j).filter(j => !S.t[j].sea && !S.t[j].volc && S.t[j].pnt != 7 && !covered(S, j))).slice(0, u ? 14 : 9).forEach((j, z) => { const c = shuffle(S, [1, 2, 4].filter(c => !(S.t[j].pnt & c)))[0]; add(z * .08, 'paint', j, c); }); break;
    case 'varnish': S.keepP = 1; w.ev.push({ t: 0, k: 'draw' }); break;
    case 'wetp': S.t.map((_, j) => j).filter(j => S.t[j].b && S.t[j].pnt).forEach((j, z) => add(.1 + z * .05, 'hit', j, u ? 2 : 1, 'blow', -1)); break;
    case 'stripes': bands(S, i).forEach((L, q) => L.forEach((j, z) => add(q * .3 + z * .07, 'paint', j, [1, 2, 4][q]))); break;
    case 'exhib': add(.1, 'popall', u ? 1 : 0); break;
    case 'monoc': { const b = S.t[i].b; if (b) S.t.forEach((t, j) => { if (t.b == b) add(gap(i, j) * .06, 'paint', j, 7); }); break; }
    case 'u_paint': [1, 2, 4].forEach((c, q) => shuffle(S, S.t.map((_, j) => j).filter(j => !S.t[j].sea && !S.t[j].volc)).slice(0, 14).forEach((j, z) => add(q * .5 + z * .05, 'paint', j, c))); add(2.6, 'popall', 0); break;
    case 'v_paint': add(.1, 'popall', 0, 1); add(4.5, 'popall', 0); break;
    case 'lc_paint': S.t.forEach((t, j) => { const o = [1, 2, 4].filter(c => !(t.pnt & c)); if (o.length) add(square(MID, j) * .15, 'paint', j, (z => u && o.length > 1 ? o[z] | o[(z + 1) % o.length] : o[z])((X(j) + 2 * Y(j)) % o.length)); }); break;
    // the Snowball
    case 'pushb': add(0, 'trundle', { d: toBall(S, i), left: 99, hard: u ? 1 : 0 }); break;
    case 'kickb': add(0, 'trundle', { d: toBall(S, i), left: u ? 4 : 2 }); pullDry(S, 1); break;
    case 'packs': S.ball.n += u ? 8 : 5; w.ev.push({ t: 0, k: 'grew', i: S.ball.i, n: S.ball.n, big: 1 }); break;
    case 'curlb': if (i != S.ball.i) add(0, 'trundle', { way: T.slice(), left: 99 }); break;
    case 'hopb': w.ev.push({ t: 0, k: 'jumps', i, from: S.ball.i }); add(1.6, 'flop', i, u ? 1 : 0); break;
    case 'snowf': shuffle(S, S.t.map((_, j) => j).filter(j => !S.t[j].snw && !S.t[j].sea && !S.t[j].volc && j != S.ball?.i)).slice(0, u ? 14 : 9).forEach((j, z) => { S.t[j].snw = 1; w.ev.push({ t: z * .06, k: 'snowed', i: j }); }); break;
    case 'downh': add(0, 'homing', u ? 7 : 4, 0); break;
    case 'rockc': S.core = (S.core || 0) + (u ? 4 : 2); w.ev.push({ t: 0, k: 'grew', i: S.ball.i, n: S.ball.n, big: 1 }); break;
    case 'burst': case 'v_flake': { const n = Math.min(24, S.ball.n), o = shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b && !covered(S, j))), d = k.id == 'v_flake' || u ? 2 : 1; w.ev.push({ t: 0, k: 'bursts', i: S.ball.i }); for (let z = 0; z < n && o.length; z++) { const j = o[z % o.length]; w.ev.push({ t: .1 + z * .09, k: 'fling', i: S.ball.i, to: j }); add(.9 + z * .09, 'hit', j, d, 'ball', -1); } if (k.id == 'burst' && !has('lb_flake')) S.ball.n = 0; w.ev.push({ t: .15, k: 'grew', i: S.ball.i, n: S.ball.n }); break; }
    case 'roundt': { const L = coast(S), a = L.indexOf(L.slice().sort((a, b) => gap(S.ball.i, a) - gap(S.ball.i, b))[0]), way = [...route(S, S.ball.i, L[a]).slice(0, -1), ...L.slice(a), ...L.slice(0, a)].filter((j, z) => z || j != S.ball.i); add(0, 'trundle', { way, left: 99, thru: 1 }); break; }
    case 'u_flake': { const way = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) way.push(at(y % 2 ? N - 1 - x : x, y)); if (Y(S.ball.i) > N >> 1) way.reverse(); add(0, 'trundle', { way, left: 999, thru: 1 }); break; }
    case 'lc_flake': S.widen = 1; S.core = (S.core || 0) + (u ? 3 : 1); w.ev.push({ t: 0, k: 'grew', i: S.ball.i, n: S.ball.n, big: 1 }); break;
    // the Sneeze
    case 'sneezec': w.ev.push({ t: 0, k: 'sneezes', i }); T.forEach((j, z) => add(.25 + z * .06, 'catch', j, i)); break;
    case 'achoo': w.ev.push({ t: 0, k: 'achoo', i: MID }); add(.25, 'colds', u ? 2 : 1); break;
    case 'cough': case 'fever': case 'runnyn': case 'chills': { const q = { cough: 'c', fever: 'f', runnyn: 'r', chills: 'h' }[k.id]; if (!S.symp) S.symp = { c: 0, f: 0, r: 0, h: 0 }; S.symp = { ...S.symp, [q]: S.symp[q] + (q == 'h' ? 1 : q == 'c' ? (u ? 2 : 1) : q == 'f' ? 1 : u ? 3 : 2) }; if (q == 'h' && u) pullDry(S, 1); w.ev.push({ t: 0, k: 'symptom', i: MID, s: k.id }); break; }
    case 'shakeh': shuffle(S, S.t.map((_, j) => j).filter(j => healthy(S, j))).slice(0, u ? 5 : 3).forEach((j, z) => add(z * .15, 'catch', j)); break;
    case 'sickd': { const n = Math.min(3, Math.floor(sick(S).length / (u ? 5 : 7))); S.wrath += n; w.ev.push({ t: 0, k: 'harvest', n, to: sick(S) }); break; }
    case 'superb': { const o = S.t[i].b ? S.t.map((_, j) => j).filter(j => S.t[j].b == S.t[i].b) : []; o.forEach((j, z) => { add(gap(i, j) * .1, 'catch', j, i); if (u) add(.5 + gap(i, j) * .1, 'hit', j, 1, 'germ', -1); }); break; }
    case 'flu': w.ev.push({ t: 0, k: 'achoo', i: MID, big: 1 }); add(.4, 'colds', 2 + (S.symp ? Object.values(S.symp).filter(Boolean).length * (has('mutat') ? 2 : 1) : 0)); break;
    case 'u_germ': w.ev.push({ t: 0, k: 'achoo', i: MID, big: 1 }); add(.4, 'colds', 3); S.t.forEach((t, j) => t.b && !t.sick && add(3.4 + square(MID, j) * .2, 'catch', j)); break;
    case 'v_germ': S.symp = { c: (S.symp?.c || 0) + 1, f: (S.symp?.f || 0) + 1, r: (S.symp?.r || 0) + 2, h: (S.symp?.h || 0) + 1 }; ['cough', 'fever', 'runnyn', 'chills'].forEach((q, z) => w.ev.push({ t: z * .5, k: 'symptom', i: MID, s: q })); shuffle(S, S.t.map((_, j) => j).filter(j => healthy(S, j))).slice(0, 6).forEach((j, z) => add(1.8 + z * .1, 'catch', j)); break;
    case 'gshot': add(0, 'shoot', i, { add: u ? 1 : 0 }); break;
    case 'gtwo': for (let z = 0; z < (u ? 3 : 2); z++) add(z * .55, 'shoot', i); break;
    case 'gric': add(0, 'shoot', i, { hops: u ? 5 : 3 }); break;
    case 'gfan': { const n = revolver(S).m.length; for (let z = 0; z < n; z++) add(z * .4, 'shoot', -1); if (!n) add(0, 'shoot', -1); break; }
    case 'gload': revolver(S).m = loaded(); w.ev.push({ t: 0, k: 'reload', i: MID }); pullDry(S, u ? 2 : 1); break;
    case 'gspin': { const m = revolver(S).m, n = 1 + Math.floor(rand(S) * (u ? 3 : 6)); S.gun.m = Array.from({ length: n }, (_, z) => m[z] || ''); w.ev.push({ t: 0, k: 'spun', i: MID, n }); pullDry(S, 1); break; }
    case 'gfire': case 'gsilv': case 'gblast': { const q = { gfire: 'f', gsilv: 's', gblast: 'b' }[k.id], m = revolver(S).m; let n = k.id == 'gfire' ? (u ? 4 : 2) : 1; S.gun.m = m.map(x => n > 0 && !x.includes(q) ? (n--, x + q) : x); w.ev.push({ t: 0, k: 'loads', i: MID, q }); break; }
    case 'gnoon': w.ev.push({ t: 0, k: 'noon', i: MID }); dear(S, u ? 12 : 9).forEach((j, z) => add(1.6 + z * .4, 'extra', j, SIXTH(S) + barrel(S), 1)); break;
    case 'lc_gun': w.ev.push({ t: 0, k: 'shot', i, big: 1, gold: 1 }); T.forEach(j => S.t[j].b && add(.15 + (Y(i) - Y(j)) * .12, 'golden', j, 6)); T.slice(1).forEach(j => { if (Y(j) == 0) w.ev.push({ t: .2, k: 'whizz', i: -1, from: at(X(j), Y(i)), gold: 1 }); }); break;
    case 'u_gun': for (let z = 0; z < 18; z++) add(z * .3, 'extra', -1, 2 + barrel(S)); break;
    case 'v_gun': revolver(S).m = loaded(); S.show = 1; w.ev.push({ t: 0, k: 'reload', i: MID }, { t: .5, k: 'noon', i: MID }); break;
    case 'lc_germ': { const o = shuffle(S, S.t.map((_, j) => j).filter(j => healthy(S, j))); w.ev.push({ t: 0, k: 'achoo', i: MID, big: 1 }); o.slice(0, u ? 99 : Math.ceil(o.length / 2)).forEach((j, z) => add(.3 + z * .04, 'catch', j)); break; }
    case 'grit': S.grit = Math.max(S.grit || 0, u ? 3 : 2); w.ev.push({ t: 0, k: 'fume2', i: MID }); break;
    case 'jab': add(0, 'hit', i, u ? 2 : 1, 'blow', -1); pullDry(S, 1); break;
    case 'slash': T.forEach((j, z) => add(z * .08, 'hit', j, 1, 'blow', z ? towards(i, j) : -1)); w.ev.push({ t: 0, k: 'swipe', i }); break;
    case 'temper': w.ev.push({ t: 0, k: 'fume2', i: MID }); add(.2, 'grr', -1, u ? 6 : 4); break;
    case 'scar': S.t.map((_, j) => j).filter(j => S.t[j].b && S.t[j].hp < B[S.t[j].b].hp).forEach((j, z) => add(z * .1, 'hit', j, u ? 2 : 1, 'blow', -1)); break;
    case 'seered': pullDry(S, u ? 5 : 3); w.ev.push({ t: 0, k: 'draw' }); break;
    case 'blind': S.t.forEach((t, j) => t.b && add(square(MID, j) * .3 + rand(S) * .2, 'hit', j, u ? 2 : 1, 'blow', -1)); w.ev.push({ t: 0, k: 'fume2', i: MID }); break;
    case 'wildc': S.wilds = (S.wilds || 0) + (u ? 2 : 1); pullDry(S, 1); w.ev.push({ t: 0, k: 'draw' }); break;
    case 'nightm': { const n = (x || 1) * (u ? 3 : 2), d = 1 + Math.floor((x || 1) / 3); S.t.map((_, j) => j).filter(j => S.t[j].b && safe(S, S.t[j]) != 'alarm').sort((a, b) => B[S.t[b].b].v - B[S.t[a].b].v || a - b).slice(0, n).forEach((j, z) => { w.ev.push({ t: z * .14, k: 'dread', i: j }); add(.3 + z * .14, 'hit', j, d, 'dream', -1); }); break; }
    case 'lulla': T.forEach((j, z) => nod(S, w, j, z * .08)); break;
    case 'lights': S.t.forEach((t, j) => nod(S, w, j, square(MID, j) * .15)); w.ev.push({ t: 0, k: 'dusk' }); break;
    case 'inhale': S.next = (S.next || 0) + (u ? 2 : 1); w.ev.push({ t: 0, k: 'inhale' }); break;
    case 'terror': S.t.forEach((t, j) => t.b && t.zzz && (w.ev.push({ t: j * .02, k: 'dread', i: j }), add(.3 + j * .02, 'hit', j, u ? 2 : 1, 'dream', -1))); break;
    case 'walks': S.t.forEach((t, j) => t.b && t.zzz && NB[j].forEach((m, d) => m >= 0 && S.t[m].b && add(.2 + j * .03 + d * .02, 'hit', m, u ? 2 : 1, 'dream', d))); w.ev.push({ t: 0, k: 'walkies' }); break;
    case 'daydr': pullDry(S, u ? 3 : 2); w.ev.push({ t: 0, k: 'draw' }); break;
    case 'wakeup': S.wrath = Math.min(24, S.wrath * 2); if (u) pullDry(S, 1); w.ev.push({ t: 0, k: 'ringring' }); break;
    case 'tbomb': arm(S, w, i, u ? 5 : 3, 0); break;
    case 'minef': shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b && !covered(S, j))).slice(0, u ? 8 : 5).forEach((j, z) => arm(S, w, j, 2, z * .1)); break;
    case 'tock': S.t.map((_, j) => j).filter(j => S.t[j].tnt).forEach((j, z) => add(z * .3, 'blowup', j, u ? 2 : 0)); w.ev.push({ t: 0, k: 'ticks' }); break;
    case 'ffwd': { for (const f of S.firsts) act(S, w, { id: f.id, u: f.u }, f.i, f.u, f.x, has, off + .3); tickAll(S, w, 1.2); w.ev.push({ t: 0, k: 'ticks' }); break; }
    case 'rewind': S.fallen.forEach(([j, b], z) => { if (!S.t[j].b && !solid(S, j) && !taken(S, j)) { raise(S, j, b); w.ev.push({ t: z * .06, k: 'build', i: j, b, back: 1 }); } }); S.fallen = []; w.ev.push({ t: 0, k: 'ticks' }); break;
    case 'slowm': S.stopped = 1; w.ev.push({ t: 0, k: 'lull' }); break;
    case 'hours': w.ev.push({ t: 0, k: 'ticks' }); T.forEach((j, z) => add(.1 + z * .08, 'hit', j, S.turn + (u ? 1 : 0), 'blow', -1)); break;
    case 'midn': w.ev.push({ t: 0, k: 'midnight' }); S.t.forEach((t, j) => t.b && add(.3 + square(MID, j) * .3, 'hit', j, S.turn + (u ? 1 : 0), 'blow', -1)); break;
    case 'smite': { const n = sins(S, i); w.ev.push({ t: 0, k: 'bless', to: [i], big: n > 1 }); add(.1, 'hit', i, (u ? 3 : 2) + n, 'holy', -1); break; }
    case 'accuse': case 'sinc': { const o = k.id == 'accuse' ? T.filter(j => S.t[j].b && !covered(S, j)) : shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b && !S.t[j].guilt && !covered(S, j))).slice(0, u ? 15 : 9); for (const j of o) S.t[j].guilt = 1; if (o.length) w.ev.push({ t: 0, k: 'guilt', i, to: o }); break; }
    case 'zeal': S.zeal = (S.zeal || 0) + (u ? 2 : 1); w.ev.push({ t: 0, k: 'judge', i: MID }); break;
    case 'judgem': if (!(S.laws || []).length) break; if (u) S.zeal = (S.zeal || 0) + 1; w.ev.push({ t: 0, k: 'judge', i: MID }); add(.3, 'judgement'); break;
    case 'slith': case 'dash': if (S.snake) { T.forEach((j, z) => add(z * .32, 'slither', j, k.id == 'dash' ? (u ? 3 : 2) : 1)); add(T.length * .32 + .25, 'squeeze', CRUSH); } break;
    case 'fangb': T.forEach(j => { w.ev.push({ t: 0, k: 'fang', i: j }); add(.15, 'hit', j, u ? 3 : 2, 'snake', -1); }); break;
    case 'coil': w.ev.push({ t: 0, k: 'coil' }); beside(S).forEach((j, z) => add(.15 + z * .05, 'hit', j, u ? 2 : 1, 'snake', -1)); break;
    case 'moult': if (S.snake) S.snake.len += u ? 5 : 3; w.ev.push({ t: 0, k: 'moult' }); break;
    case 'squee': add(0, 'squeeze', u ? 7 : 4); break;
    case 'venomc': beside(S).forEach((j, z) => { if (S.t[j].b && !covered(S, j)) { S.t[j].hp = 1; S.t[j].rot = 1; } w.ev.push({ t: z * .05, k: 'rot', i: j }); }); break;
    case 'ouro': if (S.snake) { const ring = coast(S), h = ring.reduce((a, j, z) => gap(S.snake.b[0], j) < gap(S.snake.b[0], ring[a]) ? z : a, 0), way = [...ring.slice(h), ...ring.slice(0, h)]; S.snake.len = Math.max(S.snake.len, RING.length); way.forEach((j, z) => add(z * .16, 'slither', j, 1)); S.t.forEach((t, j) => !ring.includes(j) && t.b && add(24 * .16 + .2 + square(MID, j) * .1, 'hit', j, u ? 3 : 2, 'snake', -1)); w.ev.push({ t: 24 * .16, k: 'cut', to: S.t.map((_, j) => j).filter(j => !RING.includes(j)) }); } break;
    case 'bolt': add(0, 'zap', i, u ? 2 : 1); if (S.god == 'storm') add(1, 'hop', i, JUMPS + (has('jump') ? 2 : 0) + (perk(S, 2) ? 2 : 0) - (S.asc ? 2 : 0), [i]); break;
    case 'fork': T.forEach((j, z) => { add(z ? .5 : 0, 'zap', j, 1); if (z) w.ev.push({ t: .5, k: 'arc', i: j, from: i }); }); break;
    case 'statik': T.filter(j => S.t[j].b && !covered(S, j)).forEach((j, z) => { S.t[j].chg = 1; w.ev.push({ t: z * .12, k: 'charge', i: j }); }); break;
    case 'spike': T.forEach((j, z) => add(.2 + z * .1, 'spike', j, u ? 4 : 2)); break;
    case 'bliz': T.forEach((j, z) => add(Math.floor(z / (u ? 5 : 3)) * .35, 'freeze', j, 1)); w.ev.push({ t: 0, k: 'blow', d: S.wind, i }); break;
    case 'glac': T.forEach((j, z) => { w.ev.push({ t: z * .55, k: 'slab', i: j, n: z, d: S.wind, last: z == T.length - 1 }); add(z * .55 + .05, 'hit', j, u ? 4 : 2, 'ice', S.wind); add(z * .55 + .5, 'freeze', j); }); break;
    case 'squall': w.ev.push({ t: 0, k: 'puffs', i }); T.forEach(j => { const d = towards(i, j); add(gap(i, j) == 2 ? 0 : .35, 'hit', j, 1, 'wind', d); }); break;
    case 'updraft': if (S.t[i].b && T[1] != null && !covered(S, i)) add(0, 'throwAt', i, T[1], u ? 2 : 1); else if (S.t[i].b) add(0, 'hit', i, 1, 'wind', S.wind); break;
    case 'hurr': w.ev.push({ t: 0, k: 'eye', i }); T.forEach((j, z) => { const dx = X(j) - X(i), dy = Y(j) - Y(i), d = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 1 : 3) : dy > 0 ? 2 : 0; add(.3 + z * .16, 'hit', j, u ? 2 : 1, 'wind', d); }); break;
    case 'call': T.forEach((j, z) => add(z * .9, 'stomp', j)); break;
    case 'feast': w.feast = 2; for (let z = 0; z < (u ? 5 : 3); z++) add(z * 1.6, 'prowl'); break;
    case 'tail': w.ev.push({ t: 0, k: 'tail', i: S.beast.i }); N8[S.beast.i].forEach((j, z) => add(.2 + z * .08, 'hit', j, u ? 3 : 1, 'beast', towards(S.beast.i, j))); break;
    case 'breath': S.beast.dir = towards(S.beast.i, i); w.ev.push({ t: 0, k: 'breath', i: S.beast.i, to: T, d: S.beast.dir }); T.forEach((j, z) => { add(.3 + z * .3, 'hit', j, u ? 2 : 1, 'fire', S.beast.dir); add(.35 + z * .3, 'fire', j, 1); }); break;
    case 'tug': add(0, 'suck', i, u ? 3 : 2, 1); break;
    case 'dense': { const n = T.filter(j => S.t[j].b).length, d = Math.floor(n / (u ? 3 : 4)); w.ev.push({ t: 0, k: 'dense', i, n: d }); if (d) T.forEach((j, z) => add(.4 + z * .08, 'hit', j, d, 'pull', -1)); break; }
    case 'float': T.forEach((j, z) => { if (S.t[j].b && !covered(S, j) && !(safe(S, S.t[j]) == 'anchor')) S.t[j].flo = u ? 3 : 2; w.ev.push({ t: z * .1, k: 'float', i: j }); }); break;
    case 'sopr': case 'alto': case 'bassv': S.t[i].voc = C[k.id].voice; w.ev.push({ t: 0, k: 'voice', i, v: S.t[i].voc }); add(.35, 'sings', i, 1); break;
    case 'singc': break;
    case 'solo': { const c = singers(S).sort((a, b) => gap(i, a) - gap(i, b))[0]; if (c != null) for (let z = 0; z < (u ? 3 : 2); z++) add(z * .7, 'sings', c, 1); break; }
    case 'tour': { const c = singers(S).sort((a, b) => gap(i, b) - gap(i, a))[0]; if (c == null || c == i || S.t[i].voc) break; S.t[i].voc = S.t[c].voc; S.t[c].voc = 0; w.ev.push({ t: 0, k: 'tours', i: c, to: i }); if (u) pullDry(S, 1); break; }
    case 'duet': { const o = singers(S); let a = -1, b = -1; for (const p of o) for (const q of o) if (p < q && (a < 0 || gap(p, q) > gap(a, b))) { a = p; b = q; } if (a < 0) break; const L = beamTo(a, b); w.ev.push({ t: 0, k: 'duet', i: a, to: b }); L.forEach((j, z) => add(.3 + z * .1, 'hit', j, u ? 3 : 2, 'song', -1)); break; }
    case 'toll': w.ev.push({ t: 0, k: 'sing', i }); T.forEach((j, z) => add(.2 + gap(i, j) * .12, 'hit', j, u ? 2 : 1, 'song', -1)); break;
    case 'refr': { const o = S.t.map((_, j) => j).filter(j => S.t[j].b == S.lastKind); o.forEach((j, z) => { w.ev.push({ t: z * .15, k: 'sing', i: j }); add(.2 + z * .15, 'hit', j, u ? 3 : 2, 'song', -1); }); if (!o.length) w.ev.push({ t: 0, k: 'draw' }); break; }
    case 'shock': w.ev.push({ t: 0, k: 'shock', i, n: u ? 3 : 2 }); T.forEach(j => add(.1 + gap(i, j) * .4, 'hit', j, 1, 'song', gap(i, j) ? towards(i, j) : -1)); break;
    case 'hush': S.mute = 1; if (u) pull(S, 1); w.ev.push({ t: 0, k: 'hush' }); break;
    case 'haunt': S.t.forEach((t, j) => t.gho && add(rand(S) * 1.2, 'haunt', j, u)); w.ev.push({ t: 0, k: 'moan' }); break;
    case 'wake': (u ? S.t.map((_, j) => j) : T).forEach((j, z) => { if (S.t[j].rub && !S.t[j].b && !S.t[j].gho) { S.t[j].gho = 1; w.ev.push({ t: z * .08, k: 'rise', i: j }); } }); break;
    case 'poss': if (S.t[i].b && !covered(S, i)) { const p = S.t[i].hp; w.ev.push({ t: 0, k: 'possess', i }); T.slice(1).forEach((j, z) => add(.6 + z * .12, 'hit', j, p, 'ghost', towards(i, j))); add(1.1, 'die', i); } else add(0, 'hit', i, 1, 'ghost', -1); break;
    case 'erupt': S.t.forEach((t, j) => t.volc && lava(w, j, u ? 3 : 0)); break;
    case 'swarm': case 'dive': { const n = flock(S) + (u && k.id == 'swarm' ? 4 : 0); add(0, 'seek', i, n, { seen: [], mul: k.id == 'dive' ? 3 : 1, from: homeNest(S, i), all: n, again: S.waggle, at0: i }); S.waggle = 0; if (k.id == 'dive') { const d = Math.floor(S.bees / (u ? 8 : 4)); S.bees -= d; w.ev.push({ t: 0, k: 'dive', i, n: d }); } break; }
    case 'nest': if (!solid(S, i) && !covered(S, i)) { S.t[i].nest = (S.t[i].nest || 0) + (u ? 4 : 2); w.ev.push({ t: 0, k: 'nest', i }); } break;
    case 'hatch': { const o = S.t.map((_, j) => j).filter(j => S.t[j].honey).sort((a, b) => (S.t[a].b ? 1 : 0) - (S.t[b].b ? 1 : 0)), per = u ? 3 : 4, n = Math.floor(o.length / per); o.slice(0, n * per).forEach((j, z) => { S.t[j].honey = 0; w.ev.push({ t: z * .1, k: 'lick', i: j }); }); S.bees += n; w.ev.push({ t: n * per * .1 + .3, k: 'hatch', i: homeNest(S, i), n }); break; }
    case 'bill': T.forEach((j, z) => owe(S, w, j, u ? 5 : 3, z * .1)); break;
    case 'loan': owe(S, w, i, u ? 6 : 3, 0); break;
    case 'dun': S.t.map((_, j) => j).filter(j => S.t[j].owe).forEach((j, z) => add(.2 + z * .14, 'pay', j, 1, u)); w.ev.push({ t: 0, k: 'coins' }); break;
    case 'crash': w.crash = u ? 2 : 1; S.t.map((_, j) => j).filter(j => S.t[j].owe).forEach((j, z) => add(.2 + z * .14, 'pay', j, 1)); w.ev.push({ t: 0, k: 'coins' }); break;
    case 'share': { const o = new Set(); S.t.forEach((t, j) => t.owe && t.b && NB[j].forEach(m => m >= 0 && S.t[m].b && o.add(m))); [...o].forEach((j, z) => owe(S, w, j, u ? 2 : 1, z * .06)); break; }
    case 'tax': S.t.forEach((t, j) => owe(S, w, j, u ? 2 : 1, j * .02)); break;
    case 'rate': S.t.forEach((t, j) => t.owe && owe(S, w, j, t.owe, j * .02)); break;
    case 'bailiff': T.forEach((j, z) => add(.1 + z * .12, 'pay', j, u ? 3 : 2)); w.ev.push({ t: 0, k: 'coins' }); break;
    case 'spire': case 'row': T.filter(j => !taken(S, j)).forEach((j, z) => { raise(S, j, 'spire'); w.ev.push({ t: z * .2, k: 'build', i: j, b: 'spire' }); }); break;
    case 'shove': add(0, 'shove', i); if (u) pull(S, 1); break;
    case 'floor': T.forEach((j, z) => { if (S.t[j].b && !high_(S, j)) { S.t[j].tall = 1; w.ev.push({ t: z * .1, k: 'taller', i: j }); } }); break;
    case 'plan': for (let z = 0; z < (u ? 9 : 5); z++) { const o = S.t.map((_, j) => j).filter(j => !S.t[j].b && !solid(S, j) && !covered(S, j) && !taken(S, j) && NB[j].some(m => m >= 0 && high_(S, m))); if (!o.length) break; const j = pick(S, o); raise(S, j, 'spire'); w.ev.push({ t: z * .15, k: 'build', i: j, b: 'spire' }); } break;
    case 'wreckb': w.ev.push({ t: 0, k: 'ball', i }); add(.3, 'hit', i, u ? 5 : 3, 'blow', -1); N8[i].forEach((j, z) => { if (high_(S, j)) add(.5 + z * .08, 'shove', j, towards(i, j)); }); break;
    case 'shaky': S.shaky = u ? 3 : 2; w.ev.push({ t: 0, k: 'draw' }); break;
    case 'domino': S.t.map((_, j) => j).filter(j => S.t[j].b && high_(S, j)).sort((a, b) => high_(S, a) - high_(S, b)).forEach((j, z) => add(z * .5, 'shove', j)); break;
    case 'glint': w.ev.push({ t: off, k: 'ray', i, to: i }); add(.15, 'hit', i, u ? 2 : 1, 'light', -1); break;
    case 'ray': w.ev.push({ t: 0, k: 'ray', i, to: NN - 1 - i }); T.forEach((j, z) => add(.15 + z * .1, 'hit', j, u ? 2 : 1, 'light', -1)); break;
    case 'shard': case 'seven': { const o = S.t.map((_, j) => j).filter(j => S.t[j].b && j != MID && S.t[NN - 1 - j].b == S.t[j].b); w.ev.push({ t: 0, k: k.id == 'seven' ? 'smash' : 'gleam', to: o }); if (k.id == 'seven') S.t.forEach((t, j) => t.b && add(.4 + square(MID, j) * .2, 'hit', j, (u ? 2 : 1) + (o.includes(j) ? 2 : 0), 'light', -1)); else o.forEach((j, z) => add(.2 + z * .1, 'hit', j, u ? 2 : 1, 'light', -1)); break; }
    case 'refl': T.forEach((j, z) => { const m = NN - 1 - j; if (S.t[j].b && m != j && !solid(S, m) && !covered(S, m) && !taken(S, m)) { raise(S, m, S.t[j].b); w.ev.push({ t: z * .12, k: 'build', i: m, from: j, b: S.t[j].b }); } }); break;
    case 'fold': { let a = 0, c = 0; for (let j = 0; j < MID; j++) { a += S.t[j].b ? B[S.t[j].b].v : 0; c += S.t[NN - 1 - j].b ? B[S.t[NN - 1 - j].b].v : 0; } for (let j = 0; j < MID; j++) { const f = a >= c ? j : NN - 1 - j, m = NN - 1 - f; if (S.t[f].b && !solid(S, m) && !covered(S, m) && !taken(S, m) && S.t[m].b != S.t[f].b) { raise(S, m, S.t[f].b); w.ev.push({ t: j * .05, k: 'build', i: m, from: f, b: S.t[f].b }); } } break; }
    case 'kal': S.kal = 1; w.ev.push({ t: 0, k: 'gleam', to: [] }); break;
    case 'burnm': w.ev.push({ t: off, k: 'ray', i, to: i }); add(.1, 'hit', i, u ? 4 : 2, 'fire', -1); T.forEach((j, z) => add(.2 + z * .06, 'fire', j, 1)); break;
    case 'wire': if (u) pull(S, 1); S.t.map((_, j) => j).filter(j => S.t[j].b && B[S.t[j].b].m == 'steel' && !covered(S, j)).forEach((j, z) => { S.t[j].chg = 1; w.ev.push({ t: z * .1, k: 'charge', i: j }); }); break;
    case 'thun': S.t.map((_, j) => j).filter(j => S.t[j].b).sort((a, b) => B[S.t[b].b].v - B[S.t[a].b].v).slice(0, u ? 9 : 6).forEach((j, z) => add(z * .55, 'zap', j, 1)); break;
    case 'pool': w.ev.push({ t: 0, k: 'whirl', i }); T.forEach((j, z) => add(.3 + z * .12, S.t[j].wet ? 'hit' : 'flood', j, u ? 4 : 2, 'water', -1)); break;
    case 'deep': S.t.map((_, j) => j).filter(j => S.t[j].b).sort((a, b) => S.t[a].h - S.t[b].h || (S.t[b].wet ? 1 : 0) - (S.t[a].wet ? 1 : 0) || gap(b, MID) - gap(a, MID)).slice(0, u ? 13 : 8).forEach((j, z) => { add(z * .16, 'flood', j); add(z * .16 + .25, 'hit', j, 2, 'water', -1); }); break;
    case 'seep': { const o = new Set(), d = dear(S, 99).find(j => { const t = S.t[j]; return !t.oil && !t.sea && !t.volc && !covered(S, j); }); if (d != null) { add(0, 'oil', d); NB[d].forEach(m => m >= 0 && !S.t[m].oil && !S.t[m].sea && o.add(m)); } S.t.forEach((t, j) => t.oil && NB[j].forEach(m => m >= 0 && !S.t[m].oil && !S.t[m].sea && o.add(m))); [...o].filter(j => j !== d).forEach((j, z) => add((d != null ? .35 : 0) + z * .06, 'oil', j)); break; }
    case 'kiln': T.forEach((j, z) => { add(z * .1, 'fire', j, 1, 1); if (u) add(z * .1 + .05, 'hit', j, 1, 'fire', -1); }); break;
    case 'nova': w.more = u ? 2 : 1; S.t.forEach((t, j) => t.oil && add(rand(S) * 1.2, 'fire', j, 1, 1)); break;
    case 'deepf': { const o = new Set(); S.t.forEach((t, j) => t.ice && NB[j].forEach(m => m >= 0 && !S.t[m].ice && !S.t[m].volc && o.add(m))); [...o].forEach((j, z) => add(z * .06, 'freeze', j)); break; }
    case 'snap': S.t.forEach((t, j) => t.ice && add(rand(S), 'crack', j, u ? 2 : 1)); break;
    case 'swap': newHand(S, u ? 1 : 0, 'swap'); w.ev.push({ t: 0, k: 'draw' }); break;
    case 'lull': S.gusty = u ? 2 : 1; w.ev.push({ t: 0, k: 'lull' }); break;
    case 'kite': N8[i].filter(j => S.t[j].b && !covered(S, j)).forEach((j, z) => add(z * .45, 'throwAt', j, i, u ? 2 : 1)); break;
    case 'jet': w.ev.push({ t: 0, k: 'blow', d: S.wind, i }); T.forEach((j, z) => add(.2 + Math.floor(z / (u ? 5 : 3)) * .4, 'hit', j, 1, 'wind', S.wind)); break;
    case 'grow': S.eat = (S.eat || 0) + (u ? 12 : 7); w.ev.push({ t: 0, k: 'grow', i: S.beast.i }); break;
    case 'roar': w.ev.push({ t: 0, k: 'roar', i: S.beast.i }); around(S.beast.i, 2).forEach(j => add(.3 + square(S.beast.i, j) * .25, 'hit', j, u ? 2 : 1, 'beast', towards(S.beast.i, j))); break;
    case 'leap': { const q = ashore(S, i); add(0, 'stomp', q, u ? 4 : 2); N8[q].forEach((j, z) => add(.9 + z * .06, 'hit', j, 1, 'beast', towards(q, j))); break; }
    case 'ramp': for (let z = 0; z < (u ? 11 : 8); z++) add(z * 1.1, 'prowl'); break;
    case 'crush': for (let z = 0; z < (u ? 3 : 2); z++) add(z * 2, 'suck', S.hole, 2 + (S.reach || 0), 0); break;
    case 'horizon': S.reach = (S.reach || 0) + 1; w.ev.push({ t: 0, k: 'horizon', i: S.hole }); break;
    case 'flip': S.t.map((_, j) => j).filter(j => S.t[j].b && !covered(S, j) && safe(S, S.t[j]) != 'anchor').forEach((j, z) => { S.t[j].flo = Math.max(S.t[j].flo || 0, u ? 2 : 1); w.ev.push({ t: z * .04, k: 'float', i: j }); }); break;
    case 'moon': T.forEach((j, z) => add(z ? .25 + z * .04 : 0, 'hit', j, z ? 2 : u ? 9 : 6, 'pull', -1)); add(1.2, 'suck', i, 2, 0); break;
    case 'echo': S.echo = 1; w.ev.push({ t: 0, k: 'sing', i: MID }); break;
    case 'high': case 'bass': S.t.map((_, j) => j).filter(j => S.t[j].b && (k.id == 'high' ? B[S.t[j].b].m == 'steel' : S.t[j].hp < B[S.t[j].b].hp)).forEach((j, z) => { w.ev.push({ t: z * .12, k: 'sing', i: j }); add(.2 + z * .12, 'hit', j, k.id == 'high' ? (u ? 3 : 2) : u ? 4 : 2, 'song', -1); }); break;
    case 'split': S.t.map((t, j) => t.gho ? j : -1).filter(j => j >= 0).forEach((j, z) => shuffle(S, N8[j].filter(m => !S.t[m].gho)).slice(0, u ? 2 : 1).forEach(m => { S.t[m].gho = 1; w.ev.push({ t: z * .12, k: 'rise', i: m }); })); break;
    case 'reap': { const n = (u ? 2 : 1) + T.filter(j => S.t[j].gho).length; w.ev.push({ t: 0, k: 'reap', i }); T.forEach((j, z) => add(.3 + z * .07, 'hit', j, n, 'ghost', -1)); break; }
    case 'bane': S.t.map((_, j) => j).filter(j => S.t[j].b && N8[j].some(m => S.t[m].rub && !S.t[m].b)).forEach((j, z) => add(.1 + z * .08, 'hit', j, u ? 2 : 1, 'ghost', -1)); w.ev.push({ t: 0, k: 'moan' }); break;
    case 'army': S.t.forEach((t, j) => { if (t.gho) { add(rand(S) * 1.2, 'haunt', j, 1); add(2.2 + rand(S) * 1.2, 'haunt', j, u); } }); w.ev.push({ t: 0, k: 'moan' }); break;
    case 'fume': S.t.forEach((t, j) => { if (t.volc) { t.volc += u ? 4 : 2; w.ev.push({ t: 0, k: 'fume', i: j }); } }); break;
    case 'heave': add(0, 'heave', i, u ? 4 : 2); break;
    case 'bomb': S.t.forEach((t, v) => t.volc && S.t.map((_, j) => j).filter(j => S.t[j].b).sort((a, b) => gap(v, a) - gap(v, b) || S.t[a].hp - S.t[b].hp).slice(0, u ? 6 : 4).forEach((j, z) => { w.ev.push({ t: z * .3, k: 'rocket', i: j, from: v }); add(.95 + z * .3, 'hit', j, 2, 'lava', -1); add(1 + z * .3, 'fire', j, 1); })); break;
    case 'pyro': { const o = new Set(); S.t.forEach((t, v) => t.volc && around(v, 2).forEach(j => o.add(j))); S.t.forEach((t, j) => t.volc && w.ev.push({ t: 0, k: 'erupt', i: j })); [...o].forEach((j, z) => { add(.3 + z * .06, 'hit', j, u ? 4 : 2, 'lava', -1); add(.35 + z * .06, 'fire', j, 1); }); break; }
    case 'pot': T.forEach((j, z) => { if (!solid(S, j)) { S.t[j].honey = 1; w.ev.push({ t: z * .08, k: 'honey', i: j }); } }); break;
    case 'drone': S.extra = (S.extra || 0) + (u ? 6 : 3); w.ev.push({ t: 0, k: 'drones', i: homeNest(S, i), n: u ? 6 : 3 }); break;
    case 'jelly': S.jelly = 1; w.ev.push({ t: 0, k: 'jelly', i: homeNest(S, i) }); break;
    case 'waggle': S.waggle = 1; w.ev.push({ t: 0, k: 'waggle', i: homeNest(S, i) }); break;
    case 'scat': { const o = S.t.map((_, j) => j).filter(j => S.t[j].b && safe(S, S.t[j]) != 'spray').sort((a, b) => S.t[a].hp - S.t[b].hp || B[S.t[b].b].v - B[S.t[a].b].v).slice(0, flock(S)); w.ev.push({ t: 0, k: 'cloudof', to: o }); o.forEach((j, z) => add(.9 + z * .12, 'hit', j, (u ? 2 : 1) * (S.t[j].honey ? 2 : 1), 'bug', -1)); break; }
    case 'rain': T.forEach((j, z) => add(z * .3, 'flood', j)); break;
    case 'ember': add(0, 'fire', i, 1); break;
    case 'gust': T.forEach((j, z) => add(z, 'hit', j, 1, 'wind', S.wind)); break;
    case 'geyser': { const seen = [i], q = [[i, 0]]; while (q.length) { const [j, d] = q.shift(); add(d * .35, 'spout', j, u ? 2 : 1); if (S.t[j].wet) for (const m of NB[j]) if (m >= 0 && S.t[m].wet && !seen.includes(m)) { seen.push(m); q.push([m, d + 1]); } } break; }
    case 'slide': T.forEach((j, z) => { w.ev.push({ t: z * .7, k: 'roll', i: j, from: z ? T[z - 1] : j, n: z }); add(z * .7 + .1, 'hit', j, 2, 'blow', z ? D4.findIndex(([a, b]) => at(X(T[z - 1]) + a, Y(T[z - 1]) + b) == j) : -1); }); break;
    case 'whale': add(0, 'hit', i, u ? 5 : 3, 'blow', -1); for (const j of N8[i]) add(.2, 'hit', j, 1, 'blow', -1); for (const j of T) add(.6, 'flood', j); break;
    case 'judge': T.forEach((j, z) => add(j == i ? 0 : .3 + z * .05, 'hit', j, x || 1, 'blow', -1)); w.ev.push({ t: 0, k: 'judge', i }); break;
    case 'grem': S.grem = 1; S.turns++; w.ev.push({ t: 0, k: 'grem' }); break;
    case 'rot': T.forEach((j, z) => { if (S.t[j].b && !covered(S, j)) { S.t[j].hp = 1; S.t[j].rot = 1; } w.ev.push({ t: z * .15, k: 'rot', i: j }); }); break;
    case 'vines': T.forEach((j, z) => { if (!S.t[j].volc && !S.t[j].sea && !covered(S, j)) { S.t[j].tree = 1; w.ev.push({ t: z * .25, k: 'vines', i: j }); } }); break;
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
    case 'dry': S.heat = 1; if (S.god == 'furnace') w.ev.push({ t: 0, k: 'hotter', i: MID, lv: hotOf(S) }); if (u) pull(S, 1); w.ev.push({ t: 0, k: 'heat' }); break;
    case 'stars': shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b)).slice(0, u ? 6 : 4).forEach((j, z) => { add(z * .8, 'hit', j, 1, 'blow', -1); add(z * .8 + .1, 'fire', j, 1); }); break;
    case 'omen': S.omen = u ? 9 : 5; w.ev.push({ t: 0, k: 'omen' }); break;
    case 'volcano': if (lit(S, i)) { w.ev.push({ t: 0, k: 'block', i }); break; } S.t[i].volc = u ? 6 : 4; S.t[i].h = 2; S.t[i].wet = S.t[i].ice = S.t[i].sea = 0; if (covered(S, i)) add(0, 'hit', i, SP.glassHp(S, i), 'blow', -1); add(.4, 'hit', i, 9, 'blow', -1); w.ev.push({ t: 0, k: 'volcano', i }); break;
    case 'flare': S.t.forEach((t, j) => t.b && B[t.b].m == 'steel' && add(rand(S) * 2, 'zap', j, u ? 2 : 1)); break;
    case 'bigice': S.t.forEach((t, j) => t.wet && add(0, 'freeze', j)); S.t.forEach((_, j) => add(1.5 + rand(S), 'crack', j, u ? 2 : 1)); break;
  }
}
function nod(S, w, j, t) { const q = S.t[j]; if (!q.b || covered(S, j) || q.zzz) return; if (safe(S, q) == 'alarm') { w.ev.push({ t, k: 'block', i: j }); return; } q.zzz = 1; w.ev.push({ t, k: 'zzz', i: j }); }
function arm(S, w, j, n, t) { const q = S.t[j]; if (q.sea) return; q.tnt = (q.tnt || 0) + n; q.tick = Math.max(q.tick || 0, 2); w.ev.push({ t, k: 'tnt', i: j, n: q.tick }); }
function tickAll(S, w, t0) { let z = 0; S.t.forEach((q, j) => { if (!q.tnt) return; if (--q.tick > 0) w.ev.push({ t: t0 + z * .05, k: 'tnt', i: j, n: q.tick }); else w.q.push({ t: t0 + .2 + z++ * .35, s: w.seq++, f: 'blowup', a: [j, 0] }); }); }
// a ball: where it comes in, how hard it hits, how often, and which way it turns
const hops = (S, u) => (u ? 14 : 10) + (perk(S, 2) && S.god == 'pin' ? 4 : 0);
function shoot(w, add, t, q, o) { const id = w.balls = (w.balls || 0) + 1; w.ev.push({ t, k: 'pball', id, x: q.x, y: q.y, start: 1, big: o.big }); add(t + .25, 'roll', { ...q, ...o, id, hits: 0 }); }
function owe(S, w, j, n, t) { if (!S.t[j].b || covered(S, j)) return; S.t[j].owe = (S.t[j].owe || 0) + n; w.ev.push({ t, k: 'owe', i: j, n: S.t[j].owe }); }
// one thing after the other. A time of 900 means: once everything else is over, without moving the clock on
function settle(w) { let n = 0; while (w.q.length && n++ < 4000) { let b = 0; for (let a = 1; a < w.q.length; a++) { const p = w.q[a], q = w.q[b]; if (p.t < q.t || p.t == q.t && p.s < q.s) b = a; } const e = w.q.splice(b, 1)[0]; if (e.t < 900) w.t = e.t; w.far = e.far || NEAR; DO[e.f](w, ...e.a); } w.far = NEAR; }
// what blessings and an ascended god spill is there for the next fire. If it could catch in the chain that spilled it, one spark would always take the whole island
const spill = (w, j) => (w.slick = w.slick || new Set()).add(j);
function pool(S, w) { let z = 0; for (const j of w.slick || []) { const t = S.t[j]; if (t.wet || t.ice || t.volc || t.sea || t.oil) continue; t.oil = 1; w.ev.push({ t: w.t + .1 + Math.min(.4, z++ * .02), k: 'oil', i: j, few: 1 }); } w.slick = null; }
function close(S, w, k, i) { pool(S, w);
  let gain = w.gain + (S.rel.includes('finale') && w.last ? w.last * 2 : 0); const kinds = Object.keys(w.kinds).length, mix = S.rel.includes('mix') && kinds >= 3; if (mix) gain *= 2; gain = Math.round(gain * (w.dbl || 1)); const rec = S.rel.includes('record') && w.fell && w.chain > (S.top_ || 0); if (rec) gain *= 2; if (w.fell) S.top_ = Math.max(S.top_ || 0, w.chain);
  if (S.rel.includes('greed')) gain = Math.round(gain * 1.3); if (S.altar) gain = Math.round(gain * (1 + S.altar * ALTAR)); if (!w.huge && w.fell > 2) S.power = Math.min(fullOf(S), (S.power || 0) + w.fell); S.score += gain; S.total += gain; S.best = Math.max(S.best, gain); S.bestChain = Math.max(S.bestChain, w.chain); if (w.fell) S.carry = w.chain; if (S.rel.includes('encor') && w.chain >= 20 && !S.bis_) { S.bis_ = 1; S.wrath++; w.ev.push({ t: w.t, k: 'wrath', i: i ?? MID }); }
  return { k: k && k.id, i, ev: w.ev, gain, fell: w.fell, chain: w.chain, from: w.from, mix, rec, kinds, dom: w.dom || 0, dbl: w.dbl >= 2 && w.gain > 0 };
}
const later = (w, dt, f, ...a) => w.q.push({ t: w.t + dt, s: w.seq++, f, a, far: w.far });
/* Nothing sets itself off for ever. Whatever happens in a chain knows how many explosions (b), flying sparks (s) and buildings of brick or steel that only burn because of Cinders or the heat (c) led up to it.
   An explosion sets off the ones next to it, and that's it: the third in a row only burns. What a card sets off by itself always counts from 0 */
const NEAR = { b: 0, s: 0, c: 0 }, BANGS = 2, SPARKS = 1, CINDERS = 1, on_ = (w, k) => (w.far = { ...(w.far || NEAR), [k]: (w.far || NEAR)[k] + 1 });
const say = (w, k, i, o) => { w.ev.push({ t: w.t, k, i, ...o }); const m = w.S.mist; if (m && ['hit', 'zap', 'fire', 'fall', 'boom'].includes(k)) for (const j of [i, ...N8[i]]) m[j] = 0; };
// the glass takes the blow instead
const glass = (w, i, n) => { const S = w.S; if (lit(S, i)) { if (S.t[i].b) say(w, 'block', i, { lit: 1 }); return true; } if (!covered(S, i)) return false; if (n) SP.cracks(w, i, n); return true; };
const burns = (S, j, plain) => { const t = S.t[j]; return !t.wet && !t.ice && safe(S, t) != 'pump' && (t.oil || t.tree || t.b && B[t.b].m == 'wood' || t.b && hotOf(S) > 1 || !plain && S.heat && S.god != 'furnace' && t.b || S.rel.includes('ash') && t.rub); };
const safe = (S, t) => S.mute ? null : t.def;
// everything charged goes off together with the one that was struck. The Storm's hits harder the more there is
const JUMPS = 3, WEB = 5, webN = n => Math.floor(n / WEB), charged = S => S.t.map((_, j) => j).filter(j => S.t[j].chg && S.t[j].b && !covered(S, j));
function letGo(w, i, n, dt, keep) { const S = w.S, L = charged(S).filter(j => j == i || !w.zap.has(j)); n += S.god == 'storm' ? webN(L.length) : 0; for (const t of S.t) if (!t.b) t.chg = 0; for (const j of L) S.t[j].chg = 0; const far = j => i < 0 ? square(MID, j) : square(i, j); if (L.length > 1 || i < 0) say(w, 'letgo', i < 0 ? MID : i, { to: L.filter(j => j != i), n }); for (const j of L) if (j != i) later(w, dt + far(j) * .12, 'zap', j, n, keep ? 2 : 1); return n; }
/* ---- the Furnace: S.hot is how much has burned this turn. From HOT[0] on its fire hits 1 harder, from HOT[1] on 1 harder again, and then it burns through brick and steel too ---- */
const HOT = [10, 20], hotOf = S => S.god != 'furnace' ? 0 : Math.min(2, ((S.hot || 0) >= HOT[1] ? 2 : (S.hot || 0) >= HOT[0] ? 1 : 0) + (S.heat ? 1 : 0)), warm = (S, n) => { const a = hotOf(S); S.hot = Math.min(99, (S.hot || 0) + n); return hotOf(S) > a; };
const homeNest = (S, i) => S.t.map((_, j) => j).filter(j => S.t[j].nest).sort((a, b) => gap(a, i) - gap(b, i))[0] ?? i;
const need_ = (S, j, mul) => SP.glassHp(S, j) > 0 && covered(S, j) ? Math.max(1, Math.ceil(SP.glassHp(S, j) / mul)) : Math.max(1, Math.ceil(S.t[j].hp / (mul * (S.t[j].honey ? 2 : 1) * (S.t[j].ice ? 2 : 1))));
function prey(S, i, seen, first, hp) { const ok = j => (hp ? hp[j] > 0 : S.t[j].b) && !seen.includes(j) && safe(S, S.t[j]) != 'spray' && !lit(S, j); if (first && ok(i)) return i; let b = -1; for (let j = 0; j < NN; j++) if (ok(j) && (b < 0 || gap(i, j) < gap(i, b) || gap(i, j) == gap(i, b) && S.t[j].hp < S.t[b].hp)) b = j; return b; }
// where a swarm would go if nothing else happened on the way: shown while aiming
function flight(S, k, i) { const o = { seen: [], mul: k.id == 'dive' ? 3 : 1 }; let q = [[i, flock(S) + (k.u && k.id == 'swarm' ? 4 : 0)]]; while (q.length) { const next = []; let spare = 0; for (const [a, n] of q) { const g = split(S, a, n + spare, o); spare = 0; if (!g.length) spare = n; for (const [j, , left] of g) if (left) next.push([j, left]); } if (spare && next.length) next[0][1] += spare; q = next; } return o.seen; }
// a swarm divides itself: up to four groups, each to a building of its own within reach. Every group gets what it needs to bring its building down, the rest is shared out and flies on
function split(S, i, n, o) {
  const first = !o.seen.length, far = REACH + (S.rel.includes('scout') ? 2 : 0), g = []; if (n < 1) return g; const c = [], seen = o.seen.slice(); for (;;) { const j = prey(S, i, seen, first); if (j < 0 || c.length > 3 || first && c.length || !first && gap(i, j) > far) break; c.push(j); seen.push(j); }
  for (const j of c) { if (n < 1) break; const k = Math.min(n, need_(S, j, o.mul)); n -= k; g.push([j, k, 0]); o.seen.push(j); } for (let z = 0; n > 0 && g.length; n--) g[z++ % g.length][2]++; return g;
}
// the closest free tile, for whatever needs somewhere to stand
const freeNear = (S, i) => { let b = -1; for (let j = 0; j < NN; j++) if (!S.t[j].b && !solid(S, j) && !covered(S, j) && !taken(S, j) && (b < 0 || gap(i, j) < gap(i, b))) b = j; return b; };
// the Grandmaster: where a piece can go from a tile. gone: buildings that would have fallen by then, free: the tile it started on
const DIAG = [[1, 1], [-1, 1], [-1, -1], [1, -1]], JUMP = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], men = S => S.t.map((_, j) => j).filter(j => S.t[j].man), manHit = S => 3, onAsc = S => S.asc && S.god == 'chess' ? 1 : 0;
function movesOf(S, i, m, gone, free = -1) { if (S.queens || S.asc && S.god == 'chess') m = 'q'; const o = [], ok = j => j >= 0 && !covered(S, j) && (j == free || !solid(S, j)), stands = j => S.t[j].b && !(gone && gone.has(j)); if (m == 'p') { const a = at(X(i), Y(i) - 1); if (ok(a)) o.push(a); for (const d of [-1, 1]) { const j = at(X(i) + d, Y(i) - 1); if (ok(j) && stands(j)) o.push(j); } return o; } if (m == 'n') { for (const [a, b] of JUMP) { const j = at(X(i) + a, Y(i) + b); if (ok(j)) o.push(j); } return o; }
  for (const [a, b] of [...(m == 'b' ? [] : D4), ...(m == 'r' ? [] : DIAG)]) for (let z = 1; z < N; z++) { const j = at(X(i) + a * z, Y(i) + b * z); if (!ok(j)) break; o.push(j); if (stands(j)) break; } return o; }
// the best thing a piece can take from where it is: what falls counts more than what doesn't
const prize = (S, i, m, gone, free) => { let b = -1, bv = 0; for (const j of movesOf(S, i, m, gone, free)) { const t = S.t[j]; if (!t.b || gone && gone.has(j)) continue; const v = (B[t.b].v * sizeOf(t) * (t.gold || 1) + 5) * (t.hp <= manHit(S) ? 1 : .2); if (v > bv) { bv = v; b = j; } } return b; };
function walkOf(S, a, to, n) { const gone = new Set(), m = S.t[a].man, way = []; let j = to, v = 0; for (;;) { way.push(j); const t = S.t[j]; if (t.b && !gone.has(j)) { v += B[t.b].v * (t.hp <= manHit(S) ? 1 : .2) + 5; if (t.hp > manHit(S)) break; gone.add(j); } if (n-- <= 0) break; const k = prize(S, j, m, gone, a); if (k < 0) break; j = k; } return { way, v }; }
const pieceFor = (S, i, n) => { let b = -1, bv = -1; for (const a of men(S)) if (movesOf(S, a, S.t[a].man).includes(i)) { const v = walkOf(S, a, i, n).v; if (v > bv) { bv = v; b = a; } } return b; };
// the Painter: 1 red, 2 blue, 4 yellow. A tile holds any mix of them. How far every tile of a patch is from where it's set off
const mixed = c => (c & 1) + (c >> 1 & 1) + (c >> 2 & 1), force = (S, c) => mixed(c) * 2 + (mixed(c) > 1 && S.rel.includes('glossp') ? 1 : 0), patchOf = (S, i) => { const d = new Map(); if (!S.t[i]?.pnt) return d; d.set(i, 0); const q = [i]; while (q.length) { const a = q.shift(); for (const j of NB[a]) if (j >= 0 && S.t[j].pnt && !d.has(j)) { d.set(j, d.get(a) + 1); q.push(j); } } return d; };
const slant = (i, n) => [i, ...Array.from({ length: n }, (_, z) => DIAG.map(([a, b]) => at(X(i) + a * (z + 1), Y(i) + b * (z + 1)))).flat()].filter(j => j >= 0), bands = (S, i) => [-1, 0, 1].map(o => { const [a] = D4[S.wind], c = a ? at(X(i), Y(i) + o) : at(X(i) + o, Y(i)); return c < 0 ? [] : S.t.map((_, j) => j).filter(j => a ? Y(j) == Y(c) : X(j) == X(c)); });
// the Snowball: how hard it hits
const packed = S => (S.rel.includes('compc') ? 3 : 5) * (S.asc && S.god == 'flake' ? 2 : 1), ballHit = S => Math.min(6, 1 + Math.floor((S.ball?.n || 0) / packed(S))) + (S.core || 0), wideB = S => !!(S.asc && S.god == 'flake' || S.widen), ray_ = (i, d) => { const o = []; let j = i; while ((j = at(X(j) + D4[d][0], Y(j) + D4[d][1])) >= 0) o.push(j); return o; }, toBall = (S, i) => i == S.ball.i ? S.ball.d : towards(S.ball.i, i);
// the Sneeze: how much of a symptom there is, and who catches it next
const symp = (S, k) => (S.symp?.[k] || 0) * (S.rel.includes('mutat') ? 2 : 1), sick = S => S.t.map((_, j) => j).filter(j => S.t[j].b && S.t[j].sick), jumps = S => 1 + symp(S, 'r') + (S.rel.includes('airb') ? 1 : 0), healthy = (S, j) => S.t[j].b && !S.t[j].sick && !covered(S, j);
function nextSick(S) { const ill = sick(S); if (!ill.length) return null; let b = null; for (let j = 0; j < NN; j++) if (healthy(S, j)) { let f = ill[0]; for (const a of ill) if (gap(a, j) < gap(f, j)) f = a; const v = -gap(f, j) * 1000 + B[S.t[j].b].v; if (!b || v > b.v) b = { v, i: j, from: f }; } return b; }
// the Gunslinger. m: the bullets that are left, the next one first. f fire, s silver, b blast. Whoever gets hold of one of his cards finds a loaded revolver with it
const CYL = 6, loaded = () => Array(CYL).fill(''), revolver = S => S.gun || (S.gun = { m: loaded() }), fired = S => S.gun ? CYL - S.gun.m.length : 0, SIXTH = S => S.god == 'gun' && perk(S, 2) ? 9 : 6, barrel = S => S.rel.includes('barrel') ? 1 : 0;
const bulletOf = S => { const m = S.gun ? S.gun.m : loaded(), k = m[0] || '', big = m.length == 1 || !!S.show || !!(S.asc && S.god == 'gun' && m.length == CYL - 2); return { n: ((big ? SIXTH(S) : 2) + barrel(S)) * (k.includes('s') ? 3 : 1), big, f: k.includes('f'), s: k.includes('s'), b: k.includes('b') }; };
const up_ = i => at(X(i), Y(i) - 1), softer = (S, t) => (t.ice ? 2 : 1) * (t.zzz ? 2 : 1) * (t.wet && S.rel.includes('lb_tide') ? 2 : 1), line_ = i => { const o = []; for (let j = i; j >= 0; j = up_(j)) o.push(j); return o; };
// where a bullet gets to: it flies away from you, and on over everything that falls
function flightOf(S, i, n) { const o = []; for (let j = i; j >= 0; j = up_(j)) { o.push(j); const t = S.t[j]; if (!t.b) continue; if (covered(S, j) || lit(S, j)) break; const a = Math.max(1, Math.ceil(t.hp / softer(S, t))); if (n < a) break; n -= a; if (n < 1) break; } return o; }
// the Samurai. How much focus a perfect stroke takes, if the next cut is one, and the tiles a cut goes through. r: how often it's been turned, 45 degrees each
const WAYS = [[1, 0], [1, 1], [0, 1], [1, -1]];
function cutOn(S, i, r, len) { const [a, b] = WAYS[(r || 0) % 4], h = len > 90 ? N : (len - 1 >> 1), o = []; for (let z = -h; z <= h; z++) { const j = at(X(i) + a * z, Y(i) + b * z); if (j >= 0) o.push(j); } return o; }
const hurt_ = (S, j) => S.t[j].b && S.t[j].hp < B[S.t[j].b].hp, across = i => [...new Set([-1, 1].flatMap(o => [...Array(N).keys()].flatMap(z => [at(z, Y(i) + o), at(X(i) + o, z)])))].filter(j => j >= 0);
// what fused blades and guns reach: a cone that gets wider, a ray that bounces, and a bullet that keeps splitting
const coneOf = i => { const o = []; for (let z = 0; z < 4; z++) for (let q = -z; q <= z; q++) { const j = at(X(i) + q, Y(i) - z); if (j >= 0) o.push(j); } return o; }, bounced = (i, n) => { const o = []; let x = X(i), y = Y(i), a = x < N / 2 ? 1 : -1, b = -1, g = 0; while (g++ < 90) { const j = at(x, y); if (!o.includes(j)) o.push(j); let hit = 0; if (x + a < 0 || x + a >= N) { a = -a; hit++; } if (y + b < 0 || y + b >= N) { b = -b; hit++; } if (hit && n-- < 1) break; x += a; y += b; } return o; };
function halvesOf(S, i) { const seen = [], L = []; let c = [i]; for (const n of [1, 2, 4, 8]) { const l = []; for (const a of n == 1 ? [i] : c.flatMap(q => [q, q])) { const j = n == 1 && S.t[i].b ? i : nearest(S, a, q => !seen.includes(q)); if (j < 0) break; seen.push(j); l.push(j); } L.push(l); if (!l.length) break; c = l; } return L; }
// the Idol's laws: what breaks them
const LAW = { lwood: (S, i, t, b) => b.m == 'wood', lbrick: (S, i, t, b) => b.m == 'brick', lsteel: (S, i, t, b) => b.m == 'steel', lcrowd: (S, i) => NB[i].filter(j => j >= 0 && S.t[j].b).length > 2, llone: (S, i) => NB[i].filter(j => j >= 0 && S.t[j].b).length < 2, lshore: (S, i) => NB[i].some(j => j < 0 || S.t[j].sea), ltwin: (S, i, t) => NB[i].some(j => j >= 0 && S.t[j].b == t.b), ltall: (S, i) => !!high_(S, i), lrich: (S, i, t, b) => b.v >= 40, lguard: (S, i, t) => !!t.def }, LAWS = Object.keys(LAW);
const breaks = (S, i, id) => { const t = S.t[i]; return !!t.b && (!!t.guilt || LAW[id](S, i, t, B[t.b])); }, sins = (S, i) => S.t[i].b && S.laws ? S.laws.filter(l => breaks(S, i, l.id)).length : 0, roomFor = S => S.rel.includes('vault') ? 4 : 3;
// the fists of the Fury's huge move: where the most is standing
const busiest = S => { let b = MID, bv = -1; for (let i = 0; i < NN; i++) { let v = 0; for (const j of [i, ...(S.asc && S.god == 'fury' ? around(i, 2) : N8[i])]) if (j >= 0 && S.t[j].b && !covered(S, j)) v += 100 + B[S.t[j].b].v / 10; if (v > bv) { bv = v; b = i; } } return b; };
// the Choir's singers, highest voice first, and the ring that each of them hits
const singers = S => S.t.map((_, j) => j).filter(j => S.t[j].voc).sort((a, b) => S.t[a].voc - S.t[b].voc || a - b), ringOf = (c, v) => Array.from({ length: NN }, (_, j) => j).filter(j => gap(c, j) == v).sort((a, b) => Math.atan2(Y(a) - Y(c), X(a) - X(c)) - Math.atan2(Y(b) - Y(c), X(b) - X(c)));
const high_ = (S, j) => S.t[j].tall || S.t[j].b && B[S.t[j].b].tall || 0;
// which way a tall building does the most when it topples
function bestWay(S, i) { const n = high_(S, i) + (S.god == 'arch' ? 1 : 0) + (S.rel.includes('steep') ? 1 : 0) + (S.rel.includes('heavy') ? 1 : 0); let b = S.wind, bv = -1; D4.forEach(([a, c], d) => { let v = d == S.wind ? .1 : 0; for (let z = 1; z <= n; z++) { const j = at(X(i) + a * z, Y(i) + c * z); if (j >= 0 && S.t[j].b) v += 1 + (high_(S, j) ? 1.5 : 0) + B[S.t[j].b].v / 200; } if (v > bv) { bv = v; b = d; } }); return b; }
const GUARD = { blow: 'brace', gun: 'brace', cut: 'brace', ball: 'brace', train: 'brace', wind: 'brace', ice: 'brace', water: 'brace', beast: 'fence', snake: 'fence' }, SHUT = { dream: 'alarm', debt: 'lawyer', light: 'curtain', song: 'muff', ghost: 'salt', bug: 'spray', pull: 'anchor', root: 'weedk' };
const DO = {
  dryAll(w) { w.S.t.forEach((t, j) => { if (t.wet == 1) { t.wet = 0; w.ev.push({ t: w.t, k: 'steam', i: j }); } }); },
  blowBack(w, d) { const S = w.S; S.t.forEach((t, j) => t.b && later(w, (j % N) * .06, 'hit', j, 1, 'wind', d)); },
  tiltTo(w, d) { const a = w.q.length, e = w.ev.length; slide(w.S, w, d); for (const q of w.q.slice(a)) q.t += w.t; for (const q of w.ev.slice(e)) q.t += w.t; },
  // the ascended Void: the hole itself moves, and what stood there is gone
  holeTo(w, i) { const S = w.S, t = S.t[i], h = t.h, from = S.hole; if (from == null || t.volc || t.sea || t.bmp) return; say(w, 'holego', i, { from }); w.kinds.pull = 1; S.hole = i; if (t.b) fall(w, i, -1, 'pull', 1); S.t[i] = { ...tile(), h }; },
  crush(w, i, n) { w.crushing = 1; DO.hit(w, i, n, 'snake', -1); w.crushing = 0; },
  blowup(w, i, more) { const S = w.S, t = S.t[i], n = (t.tnt || 0) + (more || 0) + (S.rel.includes('wound') ? 1 : 0); if (!t.tnt) return; t.tnt = t.tick = 0; say(w, 'boom', i, { b: 1 }); [i, ...N8[i]].forEach(j => DO.hit(w, j, n, 'blow', j == i ? -1 : towards(i, j))); },
  slither(w, j, n) { const S = w.S, q = S.snake; if (!q) return; const from = q.b[0]; q.b = crawl(q.b, [j], q.len); say(w, 'slither', j, { from, len: q.len }); DO.hit(w, j, n, 'snake', from == j ? -1 : towards(from, j)); },
  squeeze(w, n) { const S = w.S, o = cutOff(S); if (!o.length) return; n += S.rel.includes('tighter') ? 1 : 0; say(w, 'cut', o[0], { to: o }); o.forEach((j, z) => later(w, .3 + z * .05, 'crush', j, n)); },
  hit(w, i, n, kind, dir, push) {            // damage to whatever stands here
    const S = w.S, t = S.t[i], ice = t.ice, through = w.pierce && kind == 'light' && !lit(S, i); if (!through && glass(w, i, n)) return; say(w, 'hit', i, { kind, dir });
    if (kind == 'wind' && t.b && S.god == 'gale') return toss(w, i, dir < 0 ? S.wind : dir, n + (S.gusty || 0) + (S.rel.includes('head') ? 1 : 0));
    if (ice && !['zap', 'fire', 'water', 'pull', 'ghost', 'bug'].includes(kind)) later(w, .1, 'crack', i, 1);
    if (t.tree && ['wind', 'blow', 'beast', 'ball', 'train'].includes(kind)) { t.tree = 0; say(w, 'tree', i); }
    if (!t.b) return; const b = B[t.b]; let d = n; if (kind == 'zap' && b.m == 'steel') d++; if (kind == 'wind') d += (S.gusty || 0) + (S.rel.includes('head') ? 1 : 0); if (kind == 'fire') d += (b.m == 'wood' ? 1 : 0) + hotOf(S); d += w.plus; if (kind == 'germ') d += symp(S, 'f'); if (S.city == 'wall' && NB[i].filter(j => j >= 0 && S.t[j].b).length > 2) d--; d += SO.hook.more(w, i, dir, kind); if (ice) d *= 2; if (t.zzz) d *= 2; if (t.wet && S.rel.includes('lb_tide')) d *= 2; if (t.wet && S.rel.includes('tide')) d++; d += TW.hard(S, i); const pure = kind == 'cut' && w.pure, df = pure || through ? null : safe(S, t); if (df && df == GUARD[kind]) d--; if (d <= 0 || df && df == SHUT[kind]) { say(w, 'block', i); return; } if (pure) d = t.hp; w.cln = kind == 'cut' && (d == t.hp || w.lax && d > t.hp) ? 1 : 0;
    w.kinds[kind] = 1; if (dir >= 0) t.dir = dir;
    if ((kind == 'wind' || push) && (b.tall || t.tall)) d = Math.max(d, t.hp);                                                    // wind knocks tall things straight over
    t.hp -= d; w.psh = push; if (t.hp < 0) TW.spills(w, i, -t.hp, dir); if (t.hp <= 0) fall(w, i, dir, kind); else { say(w, 'crack', i, { hp: t.hp }); if (S.god == 'fury') DO.grr(w, i, S.grit || 1); } w.psh = 0; if (S.soul) SO.hook.hit(w, i, kind);
  },
  // what the fused cards are made of
  best_(w, n, dt, f, ...a) { dear(w.S, n).forEach((j, z) => later(w, z * dt, f, j, ...a)); },
  whirl(w, i, n) { say(w, 'spin', i); DO.hit(w, i, n, 'wind', w.S.wind); later(w, .1, 'fire', i, 1, 1); },
  bare(w) { const S = w.S, o = S.t.map((_, j) => j).filter(j => S.t[j].b && S.t[j].def && !covered(S, j)); for (const j of o) S.t[j].def = null; if (o.length) w.ev.push({ t: w.t, k: 'bare', i: o[0], to: o }); },
  bird(w, i, n, seen, from) { const S = w.S; if (!S.t[i].b) i = nearest(S, i, j => !seen.includes(j)); if (i < 0) return; say(w, 'fu', i, { f: 'bird', from, last: n < 2 }); w.zap.delete(i); later(w, .75, 'zap', i, 1); seen = [...seen, i]; const j = nearest(S, i, j => !seen.includes(j)); if (n > 1 && j >= 0) later(w, .95, 'bird', j, n - 1, seen, i); },
  brittle(w) { w.iced.clear(); },
  spring_(w, i, n) { say(w, 'spout', i); DO.hit(w, i, n, 'blow', -1); for (const j of NB[i]) if (j >= 0) later(w, .15, 'hit', j, 1, 'water', towards(i, j)); },
  mud(w, j, n) { const t = w.S.t[j]; DO.hit(w, j, n, 'water', w.S.wind); if (t.volc || t.sea || covered(w.S, j)) return; if (!t.ice && t.wet < 2) { t.wet = 1; t.age = 0; t.oil = 0; say(w, 'flood', j); } },
  ram(w, j, n) { const t = w.S.t[j]; if (t.b && t.def && !covered(w.S, j)) { t.def = null; say(w, 'bare', j, { to: [j] }); } DO.hit(w, j, n, 'ghost', w.S.wind); },
  flows(w, T, n) { const S = w.S, out = j => NB[j].filter(m => m >= 0 && !T.includes(m) && S.t[m].h <= S.t[j].h && !solid(S, m)), i = T.filter(j => out(j).length).sort((a, b) => out(b).filter(m => S.t[m].b).length - out(a).filter(m => S.t[m].b).length || a - b)[0]; if (i == null) return; const t0 = w.t, a = w.q.length, e = w.ev.length, v = S.t[i].volc; lava(w, i, n - v, T.filter(j => j != i)); for (const q of w.q.slice(a)) q.t += t0; for (const q of w.ev.slice(e)) q.t += t0; },
  scorch(w, i, n) { DO.hit(w, i, n, 'fire', -1); DO.fire(w, i, 1, 1); for (const j of NB[i]) if (j >= 0) later(w, .3, 'fire', j, 1); },
  rocket(w, n, z) { const S = w.S, o = S.t.map((_, j) => j).filter(j => S.t[j].b && !lit(S, j)); if (!o.length) return; const j = pick(S, o); say(w, 'fu', j, { f: 'rocket', c: z % 6 }); later(w, 1.5, 'hit', j, n, 'fire', -1); },
  // a coin out of the slot machine. It left a moment ago, and it only picks what's still standing
  coin(w, n) { const S = w.S, o = S.t.map((_, j) => j).filter(j => S.t[j].b && !lit(S, j) && !covered(S, j)), j = pick(S, o.length ? o : S.t.map((_, j) => j).filter(j => !S.t[j].sea)); w.ev.push({ t: w.t - FLY, k: 'fu', f: 'coin', i: j, fly: FLY }); if (o.length) later(w, 0, 'hit', j, n, 'blow', -1); },
  aster(w, i, n) { say(w, 'fu', i, { f: 'rock' }); later(w, 1.6, 'hit', i, n, 'blow', -1); for (const j of N8[i]) later(w, 1.75, 'hit', j, 1, 'blow', towards(i, j)); },
  hydra(w, i, from) { const S = w.S; w.aimed = w.aimed || new Set(); if (w.heads < 1) return; if (!S.t[i].b) { i = nearest(S, i, j => !w.aimed.has(j)); if (i < 0) return; } w.heads--; say(w, 'fu', i, { f: 'head', from }); later(w, 1, 'chomp', i); },
  chomp(w, i) { const S = w.S, had = S.t[i].b; DO.hit(w, i, 2, 'beast', -1); w.aimed.delete(i); if (!had || S.t[i].b) return; for (let q = 0; q < 2; q++) { const j = nearest(S, i, j => !w.aimed.has(j)); if (j < 0) return; w.aimed.add(j); later(w, .3 + q * .15, 'hydra', j, i); } },
  sips(w) { const n = Math.min(4, Math.floor(w.fell / 3)); if (n) { w.S.wrath = Math.min(24, w.S.wrath + n); w.ev.push({ t: w.t, k: 'inhale', i: MID }); } },
  abduct(w, i) { const S = w.S, t = S.t[i]; if (!t.b || lit(S, i)) return; w.kinds.pull = 1; say(w, 'beamed', i, { b: t.b }); fall(w, i, -1, 'pull', 1); t.rub = 0; },
  leaps(w, i, n, left, seen, from) { const S = w.S; if (!S.t[i].b) i = nearest(S, i, j => !seen.includes(j)); if (i < 0) return; say(w, 'fu', i, { f: 'frog', from, last: left < 2 }); later(w, 1.3, 'hit', i, n, 'beast', -1); seen = [...seen, i]; later(w, 1.6, 'leapOn', i, n + 1, left - 1, seen); },
  leapOn(w, i, n, left, seen) { const j = nearest(w.S, i, j => !seen.includes(j)); if (left > 0 && j >= 0) DO.leaps(w, j, n, left, seen, i); },
  spook(w, i, n) { const S = w.S, j = nearest(S, i, j => S.t[j].hp > (w.pend[j] || 0) && !covered(S, j)); if (j < 0) return; w.pend[j] = (w.pend[j] || 0) + n + w.plus; say(w, 'ghost', i, { to: j, stay: 0 }); later(w, .7, 'hit', j, n, 'ghost', -1); },
  bang(w, n) { const S = w.S; w.ev.push({ t: w.t, k: 'fu', f: 'bang', i: MID }); S.t.forEach((t, j) => t.b && later(w, .3 + square(MID, j) * .18, 'hit', j, n, 'blow', j == MID ? -1 : towards(MID, j))); },
  // the Fury: what survives makes it angry. Its fist is in remade.js, these here are the ones of its huge move
  grr(w, i, n) { const S = w.S; if (S.god != 'fury') return; S.rage = Math.min(99, (S.rage || 0) + n); if (i >= 0) w.ev.push({ t: w.t, k: 'rage', i, n: S.rage }); },
  fist(w, i) { const S = w.S, big = S.asc && S.god == 'fury'; if (i < 0) i = busiest(S); say(w, 'fist', i, { big: big ? 1 : 0 }); later(w, .8, 'punch', i, big); },
  punch(w, i, big) { const S = w.S; say(w, 'punch', i, { big: big ? 1 : 0, x: 0 }); [i, ...(big ? around(i, 2) : N8[i])].forEach(j => DO.hit(w, j, 2, 'blow', j == i ? -1 : towards(i, j))); },
  // the Grandmaster: a piece goes somewhere, hits what's there, and moves in if it falls. Then it may go on
  goes(w, a, to, left) { const S = w.S, m = S.t[a].man; if (!m || to < 0) return; say(w, 'man', a, { to, m }); later(w, 1.1, 'takes', a, to, left); },
  takes(w, a, b, left) { const S = w.S, T = S.t, m = T[a].man; if (!m) return; const had = T[b].b; if (had) DO.hit(w, b, manHit(S), 'blow', towards(a, b));
    if (T[b].b || covered(S, b)) { let c = a; const dx = Math.sign(X(b) - X(a)), dy = Math.sign(Y(b) - Y(a)); if (X(a) == X(b) || Y(a) == Y(b) || Math.abs(X(a) - X(b)) == Math.abs(Y(a) - Y(b))) for (let j = at(X(a) + dx, Y(a) + dy); j != b && j >= 0 && !T[j].b && !solid(S, j) && !taken(S, j); j = at(X(j) + dx, Y(j) + dy)) c = j; T[a].man = 0; T[c].man = m; T[c].tree = 0; say(w, 'manback', b, { to: c, m }); return; }
    if (solid(S, b) && a != b) { say(w, 'manback', b, { to: a, m }); return; } T[a].man = 0; T[b].man = m == 'p' && Y(b) == 0 ? 'q' : m; T[b].tree = 0; if (T[b].man != m) say(w, 'crown', b); if (had) { if (S.rel.includes('endg')) w.chain++; if (S.rel.includes('enpas')) for (const j of NB[b]) if (j >= 0 && T[j].b) later(w, .12, 'hit', j, 1, 'blow', towards(b, j)); }
    if (left > 0) later(w, .35, 'sends', b, left - 1); },
  sends(w, a, left, step) { const S = w.S, m = S.t[a].man; if (!m) return; let j = prize(S, a, m); if (j < 0 && step && m == 'p') j = movesOf(S, a, 'p')[0] ?? -1; if (j >= 0) DO.goes(w, a, j, left); },
  drops(w, i, m, n) { const S = w.S; if (n) DO.hit(w, i, n, 'blow', -1); const c = freeNear(S, i); if (c < 0) return; S.t[c].man = m == 'p' && Y(c) == 0 ? 'q' : m; S.t[c].tree = 0; say(w, 'manset', i, { to: c, m: S.t[c].man }); },
  // the Painter
  paint(w, j, c) { const S = w.S, t = S.t[j]; if (t.sea || t.volc || covered(S, j) || (t.pnt & c) == c) return; t.pnt = (t.pnt || 0) | c; say(w, 'painted', j, { c: t.pnt }); },
  pops(w, i, more, keep) { const S = w.S, d = patchOf(S, i); if (!d.size) return; keep = keep || S.keepP || S.god == 'paint' && (perk(S, 2) && !S.popped || S.asc && !S.pops_); S.keepP = 0; S.popped = S.pops_ = 1; w.chain += Math.floor(d.size / 6); for (const [j, n] of d) later(w, n * .4, 'splash', j, more, keep); },
  splash(w, j, more, keep) { const S = w.S, t = S.t[j], c = t.pnt, had = t.b; if (!c || w.wet_?.has(j)) return; (w.wet_ = w.wet_ || new Set()).add(j); if (!keep) t.pnt = 0; say(w, 'splash', j, { c, keep: keep ? 1 : 0 }); DO.hit(w, j, force(S, c) + more, 'blow', -1); if (S.rel.includes('lb_paint') && had && !t.b) for (const m of NB[j]) if (m >= 0) DO.paint(w, m, c); },
  popall(w, more, keep) { const S = w.S, seen = new Set(); w.wet_ = new Set(); keep = keep || S.keepP; let z = 0; w.chain += Math.floor(S.t.filter(t => t.pnt).length / 6); S.t.forEach((t, i) => { if (!t.pnt || seen.has(i)) return; const d = patchOf(S, i); for (const j of d.keys()) seen.add(j); for (const [j, n] of d) later(w, z * .3 + n * .3, 'splash', j, more, keep); z++; }); S.keepP = 0; },
  runs(w, n) { const S = w.S; for (let z = 0; z < n; z++) { const o = S.t.map((t, j) => [j, t.pnt]).filter(q => q[1]); for (const [j, c] of o) { const m = at(X(j) + D4[S.wind][0], Y(j) + D4[S.wind][1]); if (m >= 0) DO.paint(w, m, c); } } },
  // the Snowball: one tile at a time. o: which way or along which tiles, how far, how much harder, and if it rolls on over what still stands
  trundle(w, o) { const S = w.S, b = S.ball; if (!b) return; const end = () => { if (S.t[b.i].b) { const c = freeNear(S, b.i); if (c >= 0) b.i = c; } say(w, 'thump_', b.i, { n: b.n }); if (o.then) later(w, .4, 'homing', o.then, o.hard); }; if (o.left <= 0) return end(); const j = o.way ? o.way.shift() ?? -1 : at(X(b.i) + D4[o.d][0], Y(b.i) + D4[o.d][1]); if (j < 0) return end(); if (S.t[j].sea || S.t[j].volc || S.t[j].bmp) { if (o.thru) return later(w, .01, 'trundle', o); return end(); } if (j != b.i && gap(b.i, j) == 1) b.d = towards(b.i, j); say(w, 'rolls', j, { from: b.i, n: b.n, w: wideB(S) ? 1 : 0 }); later(w, .42, 'flat', j, o, end); },
  stuckTo(w, L, n, d) { const S = w.S, b = S.ball; let k = 0; for (const j of L) { const had = S.t[j].b; DO.hit(w, j, n, 'ball', d); if (had && !S.t[j].b) k++; } if (k) { b.n += k; w.ev.push({ t: w.t + .05, k: 'grew', i: b.i, n: b.n }); } },
  flat(w, j, o, end) { const S = w.S, b = S.ball, hit = ballHit(S) + (o.hard || 0), side = NB[j].filter((_, d) => d % 2 != b.d % 2).filter(m => m >= 0); if (covered(S, j)) { DO.hit(w, j, hit, 'ball', b.d); return end(); } DO.stuckTo(w, wideB(S) ? [j, ...side] : [j], hit, b.d); if (!wideB(S) && S.rel.includes('snowpl')) DO.stuckTo(w, side, 1, b.d); if (S.t[j].b && !o.thru) return end(); b.i = j; S.t[j].tree = 0; for (const m of wideB(S) ? [j, ...side] : [j]) if (S.t[m].snw) { S.t[m].snw = 0; b.n++; w.ev.push({ t: w.t + .02, k: 'grew', i: j, n: b.n, snow: m }); } o.left--; later(w, .02, 'trundle', o); },
  homing(w, n, hard) { const S = w.S, b = S.ball, j = nearest(S, b.i); if (j < 0 || n < 1) return; DO.trundle(w, { way: route(S, b.i, j), left: 99, hard, then: n - 1 }); },
  flop(w, i, hard) { const S = w.S, b = S.ball; DO.stuckTo(w, [i, ...N8[i]], ballHit(S) + hard, -1); const c = S.t[i].b || S.t[i].volc || S.t[i].sea || S.t[i].bmp || covered(S, i) ? freeNear(S, i) : i; if (c >= 0) { b.i = c; S.t[c].tree = 0; } say(w, 'thump_', b.i, { n: b.n }); },
  // the Sneeze
  // a bullet out of the cylinder. i: where it's aimed, or -1 for any building
  shoot(w, i, o = {}) {
    const S = w.S, g = revolver(S); if (!g.m.length) { say(w, 'click', MID); return; } const q = bulletOf(S), any = () => { const l = S.t.map((_, j) => j).filter(j => S.t[j].b && !lit(S, j)); return l.length ? pick(S, l) : MID; }; if (i < 0) i = any(); g.m = g.m.slice(1); say(w, 'shot', i, { big: q.big, f: q.f, s: q.s, b: q.b, left: g.m.length }); DO.bullet(w, i, q.n + (o.add || 0), { ...q, hops: o.hops, seen: [] }, i);
    if (!g.m.length && S.rel.includes('spurs')) { S.wrath++; w.ev.push({ t: w.t + .3, k: 'wrath', i: MID }); pullDry(S, 1); } if (S.rel.includes('lb_gun')) later(w, .2, 'extra', -1, 2 + barrel(S));
  },
  // a bullet from somewhere else: the other hand, or out of nowhere
  extra(w, i, n, big) { const S = w.S; if (i < 0) { const l = S.t.map((_, j) => j).filter(j => S.t[j].b && !lit(S, j)); if (!l.length) return; i = pick(S, l); } say(w, 'shot', i, { big, off: 1 }); DO.bullet(w, i, n, { seen: [] }, i); },
  bullet(w, i, n, q, from) {
    const S = w.S; let j = i; while (j >= 0 && !S.t[j].b) j = up_(j); if (j != from) say(w, 'whizz', j, { from, s: q.s }); if (j < 0) return; const t = S.t[j]; if (q.s && !covered(S, j)) t.def = null; if (q.f) { DO.fire(w, j, 1); if (!t.b) { later(w, .1, 'bullet', j, n, q, j); return; } }
    if (q.b) { say(w, 'boom', j); for (const m of [j, ...N8[j]]) DO.hit(w, m, n, 'gun', m == j ? 3 : towards(j, m)); return; }
    const a = Math.max(1, Math.ceil(t.hp / softer(S, t)) - w.plus); DO.hit(w, j, n, 'gun', 3); if (q.side) for (const d of [-1, 1]) { const m = at(X(j) + d, Y(j)); if (m >= 0 && S.t[m].b) later(w, .2, 'hit', m, 1, 'blow', d < 0 ? 2 : 0); } if (q.hops) { const seen = [...q.seen, j], m = nearest(S, j, x => !seen.includes(x)); if (m >= 0) later(w, .35, 'hops', m, n, { ...q, hops: q.hops - 1, seen }, j); return; }
    if (!t.b && n - a >= 1) { const m = up_(j); later(w, .1, 'bullet', m, n - a, q, j); }
  },
  hops(w, j, n, q, from) { const S = w.S; if (!S.t[j].b) { j = nearest(S, from, x => !q.seen.includes(x)); if (j < 0) return; } say(w, 'whizz', j, { from, hop: 1 }); if (q.s && !covered(S, j)) S.t[j].def = null; if (q.f) DO.fire(w, j, 1); DO.hit(w, j, n, 'gun', -1); if (q.hops < 1) return; const seen = [...q.seen, j], m = nearest(S, j, x => !seen.includes(x)); if (m >= 0) later(w, .35, 'hops', m, n, { ...q, hops: q.hops - 1, seen }, j); },
  gat(w, x) { const S = w.S; let j = -1; for (let y = N - 1; y >= 0 && j < 0; y--) if (S.t[at(x, y)].b) j = at(x, y); say(w, 'fu', j < 0 ? at(x, 0) : j, { f: 'gat', x, miss: j < 0 }); if (j >= 0) DO.hit(w, j, 1, 'gun', 3); },
  gallery(w, n, left, miss = 0) { const S = w.S, l = S.t.map((_, j) => j).filter(j => S.t[j].b && !lit(S, j)); if (!l.length) return; const j = pick(S, l); say(w, 'fu', j, { f: 'target' }); DO.hit(w, j, n, 'gun', -1); const m = S.t[j].b ? 1 : 0; if (m) say(w, 'fu', j, { f: 'missed', n: miss + 1 }); if (miss + m < 3 && left > 1) later(w, .3, 'gallery', n, left - 1, miss + m); },
  golden(w, j, n) { const t = w.S.t[j]; if (t.b && !covered(w.S, j)) t.def = null; DO.hit(w, j, n, 'gun', 3); },
  catch(w, j, from) { const S = w.S; if (!healthy(S, j)) return; S.t[j].sick = 1; say(w, 'sick', j, { from: from ?? j }); },
  spreads(w, n) { const S = w.S; for (let z = 0; z < n; z++) { const q = nextSick(S); if (!q) return; S.t[q.i].sick = 1; w.ev.push({ t: w.t + z * .3, k: 'sick', i: q.i, from: q.from }); } },
  colds(w, n) { const S = w.S; sick(S).forEach((j, z) => later(w, z * .05, 'hit', j, n, 'germ', -1)); },
  // the Idol: one law after the other. What breaks each of them is looked up when it's its turn
  judgement(w) { const S = w.S, z0 = S.zeal || 0; S.zeal = 0; (S.laws || []).forEach((l, z) => later(w, z * 2.2, 'judged', l.id, (l.u ? 2 : 1) + z0, 1)); },
  judged(w, id, n, all) { const S = w.S, o = S.t.map((_, j) => j).filter(j => breaks(S, j, id) && !covered(S, j)), holy = all && S.rel.includes('halo'); w.ev.push({ t: w.t, k: 'law', i: o[0] ?? MID, id, to: o }); o.forEach((j, z) => later(w, .4 + z * .035, 'hit', j, n + (holy && sins(S, j) > 1 ? 1 : 0), 'holy', -1)); },
  // the Choir: every singer sings, from the highest voice to the lowest
  choirs(w, n) { const S = w.S, o = singers(S), m = {}; for (const c of o) for (const j of ringOf(c, S.t[c].voc)) m[j] = (m[j] || 0) + 1; o.forEach((c, z) => later(w, z * .55, 'sings', c, n, m)); },
  sings(w, c, n, m) { const S = w.S, v = S.t[c].voc; if (!v) return; if (S.asc && S.god == 'choir') w.chain += 2; say(w, 'sings', c, { v, x: S.asc ? w.chain : 0 }); ringOf(c, v).forEach((j, z) => later(w, .18 + v * .06 + z * .012, 'sung', j, n + (m && m[j] > 1 && S.rel.includes('reson') ? 1 : 0), c)); },
  sung(w, j, n, c) { DO.hit(w, j, n, 'song', towards(c, j)); },
  // go: 1 if this one was let go by a charged building, 2 if it may keep its charge
  zap(w, i, n, go_) {
    const S = w.S; if (w.zap.has(i)) return; if (S.t[i].chg && !go_ && !covered(S, i)) { n = letGo(w, i, n, .5); go_ = 1; } w.zap.add(i); if (covered(S, i)) { say(w, 'zap', i); glass(w, i, n); return; } const t = S.t[i], pow = n + (S.rel.includes('double') ? 1 : 0) + (S.asc && S.god == 'storm' ? 1 : 0); say(w, 'zap', i);
    const bent = t.def == 'rod' && S.rel.includes('rods'); if (safe(S, t) == 'rod' && !bent) { say(w, 'block', i); return; } const leads = j => S.t[j].wet || S.t[j].b && B[S.t[j].b].m == 'steel', go = leads(i);
    const dry = !t.wet && !t.ice; DO.hit(w, i, pow + (bent ? 2 : 0), 'zap', -1); if (S.god == 'storm' && t.b && go_ != 1 && !t.chg) { t.chg = 1; say(w, 'charge', i); } if (dry && (t.oil || t.tree)) later(w, .3, 'fire', i, 1);
    if (go) for (const j of NB[i]) if (j >= 0 && !w.zap.has(j) && leads(j)) later(w, .5, 'zap', j, n);
  },
  hop(w, i, n, seen) { const S = w.S, storm = S.god == 'storm'; let b = -1, bd = 99; for (let j = 0; j < NN; j++) if (S.t[j].b && !seen.includes(j) && !(storm && (S.t[j].chg || w.zap.has(j)))) { const d = Math.abs(X(j) - X(i)) + Math.abs(Y(j) - Y(i)); if (d < bd) { bd = d; b = j; } } if (b < 0) return; say(w, 'arc', b, { from: i }); w.zap.delete(b); DO.zap(w, b, 1); if (n > 1) later(w, 1, 'hop', b, n - 1, [...seen, b]); },
  fire(w, i, n, lava) {
    const S = w.S, t = S.t[i]; if (covered(S, i)) { if (!w.fire.has(i)) { w.fire.add(i); say(w, 'fire', i); glass(w, i, 1); } return; } if (safe(S, t) == 'pump' && t.b) { say(w, 'block', i); return; }
    if (t.ice && !lava) { if (t.ice < 2) { t.ice = 0; t.wet = t.sea ? 2 : 1; } say(w, 'melt', i); return; } if (t.wet && !lava) { if (t.wet < 2) t.wet = 0; say(w, 'steam', i); return; }
    if (w.fire.has(i)) return; w.fire.add(i); if (S.god == 'furnace' && (t.b || t.tree || t.oil)) { if (warm(S, 1)) say(w, 'hotter', i, { lv: hotOf(S) }); if (t.b && !(S.burnt || []).includes(i)) S.burnt = [...S.burnt || [], i]; } const oiled = t.oil, fuel = burns(S, i) || lava; say(w, 'fire', i, S.god == 'furnace' ? { hot: S.hot, lv: hotOf(S) } : null);
    if (t.oil) { t.oil = 0; boom(w, i, 1, .4); } if (t.tree) t.tree = 0; if (t.rub && S.rel.includes('ash')) t.rub = 0; const wall = S.god == 'furnace' && !lava && t.b && B[t.b].m != 'wood' && !oiled; DO.hit(w, i, 1, 'fire', -1);
    /* brick and steel only pass it on once they've burned down */ if (fuel && !(wall && t.b)) { const o = S.rel.includes('diag') ? N8[i] : NB[i].filter(j => j >= 0); const go = (j, dt) => { if (!burns(S, j) || w.fire.has(j)) return; const far = w.far; if (!burns(S, j, 1)) { if ((far || NEAR).c >= CINDERS) return; on_(w, 'c'); } later(w, dt, 'fire', j, 1); w.far = far; }; for (const j of o) go(j, .8); const [a, b] = D4[S.wind], f = CITY[S.city].space ? -1 : at(X(i) + 2 * a, Y(i) + 2 * b); if (f >= 0) go(f, 1.2); }
  },
  flood(w, i) { const S = w.S, t = S.t[i]; if (t.volc || covered(S, i)) return; if (t.wet || t.ice) { if (!w.ran) w.ran = new Set(); if (w.ran.has(i)) return; } (w.ran = w.ran || new Set()).add(i); if (!t.ice && t.wet < 2) t.wet = 1; if (t.oil) t.oil = 0; say(w, 'flood', i); if (S.rel.includes('flow')) DO.hit(w, i, 1, 'water', -1); for (const j of NB[i]) if (j >= 0 && S.t[j].h < t.h && !w.ran.has(j)) later(w, .5, 'flood', j); },
  oil(w, i) { const t = w.S.t[i]; if (t.volc || t.sea || covered(w.S, i)) return; t.oil = 1; if (t.wet < 2) t.wet = 0; say(w, 'oil', i); },
  freeze(w, i, hard) {                          // hard: straight from a card, so ice that was already there shatters
    const S = w.S, t = S.t[i]; if (t.volc || covered(S, i) || w.crack.has('f' + i)) return; w.crack.add('f' + i); if (safe(S, t) == 'heat' && t.b) { say(w, 'block', i); return; }
    if (hard && t.ice && !w.iced.has(i)) { DO.crack(w, i, 1); return; } const was = t.wet; w.iced.add(i); t.ice = Math.max(t.ice, was == 2 && !t.sea ? 2 : 1); t.wet = 0; t.oil = 0; say(w, 'freeze', i); if (was) for (const j of NB[i]) if (j >= 0 && S.t[j].wet) later(w, .3, 'freeze', j); },
  crack(w, i, n) {                            // broken ice passes the crack on to all ice touching it
    const S = w.S, t = S.t[i]; if (!t.ice || w.crack.has(i) || w.iced.has(i)) return; w.crack.add(i); say(w, 'shatter', i); const nb = NB[i].filter(j => j >= 0 && S.t[j].ice); if (t.b) { const b = t.hp; DO.hitIce(w, i, n + (S.rel.includes('shatter') ? 1 : 0)); } if (t.ice < 2) { t.ice = 0; if (t.sea) t.wet = 2; } for (const j of nb) later(w, .4, 'crack', j, 1);
  },
  hitIce(w, i, n) { const t = w.S.t[i]; if (!t.b || lit(w.S, i)) return; w.kinds.ice = 1; t.hp -= n * 2; if (t.hp <= 0) fall(w, i, -1, 'ice'); else say(w, 'crack', i, { hp: t.hp }); },
  spike(w, i, n) { const t = w.S.t[i]; if (!t.b || !t.ice || covered(w.S, i)) return; say(w, 'spike', i); w.kinds.ice = 1; t.hp -= n; if (t.hp <= 0) fall(w, i, -1, 'ice'); else say(w, 'crack', i, { hp: t.hp }); },
  bite(w, i) { const t = w.S.t[i]; if (!t.b || lit(w.S, i) || !t.ice || safe(w.S, t) == 'heat') return; say(w, 'bite', i); w.kinds.ice = 1; t.hp -= w.S.rel.includes('bitter') ? 2 : 1; if (t.hp <= 0) fall(w, i, -1, 'ice'); else say(w, 'crack', i, { hp: t.hp }); },
  nap(w, i) { const t = w.S.t[i]; if (!t.b || lit(w.S, i) || !t.zzz) return; say(w, 'dread', i); w.kinds.dream = 1; t.hp -= 1; if (t.hp <= 0) fall(w, i, -1, 'dream'); else say(w, 'crack', i, { hp: t.hp }); },
  soak(w, i) { const t = w.S.t[i]; if (!t.b || lit(w.S, i) || !t.wet) return; say(w, 'soak', i); w.kinds.water = 1; t.hp -= (w.S.rel.includes('brine') ? 2 : 1) * (w.S.rel.includes('lb_tide') ? 2 : 1); if (t.hp <= 0) fall(w, i, -1, 'water'); else say(w, 'crack', i, { hp: t.hp }); },
  die(w, i) { const t = w.S.t[i]; if (t.b && !lit(w.S, i)) { t.hp = 0; fall(w, i, -1, 'ghost'); } },
  // wind that throws: the building flies, and lands on whatever is there
  throwAt(w, i, j, more) { const S = w.S, t = S.t[i]; if (!t.b) return; if (safe(S, t) == 'brace') { say(w, 'block', i); return; } const o = lift(S, i); say(w, 'toss', i, { to: j, b: o.b, far: 1, dt: 1.8 }); later(w, 1.8, 'land', j, { ...o, hp: o.hp + more }, -1, i); },
  land(w, j, o, dir, from) {
    const S = w.S, t = S.t[j]; if (covered(S, j)) { glass(w, j, Math.max(1, o.hp)); put(S, from, o); fall(w, from, -1, 'wind'); return; } w.kinds.wind = 1;
    if (t.b || solid(S, j)) { const old = t.b ? { b: t.b, hp: t.hp, def: t.def, gold: t.gold, rot: t.rot, nest: t.nest } : null; Object.assign(t, { b: o.b, hp: 0, gold: o.gold, def: null }); fall(w, j, -1, 'wind', 1); if (old) { Object.assign(t, old, { rub: 0 }); DO.hit(w, j, Math.max(1, o.hp + (o.more || 0)), 'blow', dir); } }
    else { put(S, j, o); t.hp = o.hp - 1; t.tree = 0; if (t.hp <= 0) fall(w, j, -1, 'wind'); else say(w, 'landed', j, { b: o.b }); }
  },
  // the beast
  stomp(w, i, more) { const S = w.S, q = S.beast; if (!q) return; if (q.i != i) q.dir = towards(q.i, i); const from = q.i; q.i = i; say(w, 'stomp', i, { from, dir: q.dir }); const had = S.t[i].b; DO.hit(w, i, power(S) + (more || 0), 'beast', q.dir); if (had && !S.t[i].b) S.eat = (S.eat || 0) + (w.feast || 1) * (S.rel.includes('apet') ? 2 : 1); if (S.rel.includes('shock_')) NB[i].forEach(j => j >= 0 && later(w, .25, 'hit', j, 1, 'beast', towards(i, j))); if (S.giant) N8[i].forEach(j => later(w, .22, 'hit', j, power(S), 'beast', towards(i, j))); if (S.rel.includes('lb_beast') && (S.steps = (S.steps || 0) + 1) % 4 == 0) { w.ev.push({ t: w.t + .2, k: 'bigring', i }); around(i, 2).forEach(j => later(w, .3 + square(i, j) * .1, 'hit', j, power(S), 'beast', towards(i, j))); } },
  prowl(w) { const S = w.S, q = S.beast; if (!q) return; const j = nearest(S, q.i); if (j < 0) return; const p = j == q.i ? [j] : route(S, q.i, j); w.q.push({ t: w.t, s: w.seq++, f: 'stomp', a: [p[0]] }); },
  // gravity: everything near moves one tile towards c
  suck(w, c, n, card) {
    const S = w.S; say(w, 'suck', c, { n }); if (card && S.t[c].b) later(w, .1, 'hit', c, 2, 'pull', -1);
    for (const j of around(c, n)) later(w, .15 + square(c, j) * .3, 'drag', j, c);
  },
  drag(w, j, c) {
    const S = w.S, t = S.t[j]; if (!t.b || covered(S, j)) return; if (safe(S, t) == 'anchor') { say(w, 'block', j); return; } const d = towards(j, c), k = at(X(j) + D4[d][0], Y(j) + D4[d][1]);
    if (k == c && c === S.hole) { const o = lift(S, j); say(w, 'drag', j, { to: k, b: o.b, gone: 1 }); w.kinds.pull = 1; const old = { ...S.t[k] }; put(S, k, o); S.t[k].hp = 0; if (S.rel.includes('debris')) w.chain += 2; fall(w, k, -1, 'pull', 1); if (old.b) Object.assign(S.t[k], { b: old.b, hp: old.hp, def: old.def, gold: old.gold, rub: 0 }); else S.t[k].rub = solid(S, k) ? 0 : S.t[k].rub; }
    else if (S.t[k].b || solid(S, k)) { const n = S.rel.includes('tidal') ? 2 : 1; say(w, 'bump', j, { to: k }); DO.hit(w, j, n, 'pull', -1); if (S.t[k].b) DO.hit(w, k, n, 'pull', -1); }
    else { const o = lift(S, j); put(S, k, o); S.t[k].tree = 0; say(w, 'drag', j, { to: k, b: o.b }); }
  },
  haunt(w, i, stay) { const S = w.S, t = S.t[i]; if (!t.gho) return; const j = nearest(S, i, j => safe(S, S.t[j]) != 'salt'); if (j < 0) return; if (S.rel.includes('lb_grave') || !stay && S.rel.includes('linger') && rand(S) < .34) stay = 1; if (!stay) t.gho = 0; say(w, 'ghost', i, { to: j, stay }); later(w, .7, 'hit', j, S.rel.includes('rest') ? 2 : 1, 'ghost', -1); },
  // bees: as many as a building needs sting it, the others look for the nearest one that's still standing
  seek(w, i, n, o) {
    const S = w.S; o.out = (o.out || 1) - 1; n += o.spare || 0; o.spare = 0; const g = split(S, i, n, o);
    if (!g.length) { o.spare = n; if (o.out > 0) return;                    // nothing left around here: these join the next group that's still looking
      for (const j of o.seen.slice().reverse()) if (n > 0 && prey(S, j, o.seen) >= 0 && gap(j, prey(S, j, o.seen)) <= REACH) { o.out = 1; later(w, .3, 'seek', j, 0, o); return; }
      { const up = o.seen.filter(j => S.t[j].b); if (n > 0 && up.length && (o.pass = (o.pass || 0) + 1) < 3) { o.seen = o.seen.filter(j => !S.t[j].b); o.out = 1; later(w, .5, 'seek', up[0], 0, o); return; } }          // spare bees go back and finish what a smaller group left standing
      if (o.again) { o.out = 1; o.spare = 0; later(w, .7, 'seek', o.at0, o.all, { ...o, seen: [], again: 0, out: 1, spare: 0, from: null }); } return; }
    let all = n; for (const [j, k, left] of g) { say(w, 'bees', j, { from: o.seen.length == g.length ? o.from ?? i : i, n: k, left, all }); all -= k + left; later(w, .45, 'sting', j, k * o.mul * (S.t[j].honey ? 2 : 1)); o.out++; later(w, .75, 'seek', j, left, o); } },
  sting(w, i, n) { DO.hit(w, i, n, 'bug', -1); },
  spout(w, i, n) { const t = w.S.t[i], was = t.wet; if (t.wet == 1) t.wet = 0; say(w, was ? 'spout' : 'steam', i); DO.hit(w, i, n, 'blow', -1); },
  // one step of a ball. It rolls on over whatever falls, and turns at what's still standing
  roll(w, o) {
    const S = w.S, [a, b] = D4[o.d], x = o.x + a, y = o.y + b, j = at(x, y), ball = (x, y, more) => w.ev.push({ t: w.t, k: 'pball', id: o.id, x, y, ...more });
    if (j < 0) { if (S.rel.includes('extrab') && !S.backs && !o.big) { S.backs = 1; const q = lane(o.d, o.d % 2 ? o.x : o.y); ball(x, y, { off: 1 }); w.ev.push({ t: w.t + .5, k: 'pball', id: o.id, x: q.x, y: q.y, start: 1 }); later(w, .75, 'roll', { ...o, ...q }); return; } ball(x, y, { off: 1 }); return; }
    const t = S.t[j], go = n => { ball(x, y); later(w, n || .28, 'roll', { ...o, x, y }); }; if (!t.b && !t.bmp) return go();
    if (t.bmp) { if (o.big) return go(); o.hits++; w.chain += S.rel.includes('rubberb') ? 5 : 3; ball(o.x + a * .42, o.y + b * .42); w.ev.push({ t: w.t + .04, k: 'bumped', i: j, x: w.chain }); if (S.rel.includes('lb_pin')) NB[j].forEach((m, d) => m >= 0 && S.t[m].b && later(w, .1, 'hit', m, 1, 'ball', d)); if (at(o.x, o.y) < 0) return --o.left > 0 ? go(.32) : ball(x, y, { off: 2 }); }
    else { o.hits++; ball(o.x + a * .42, o.y + b * .42); DO.hit(w, j, o.n + (S.rel.includes('hisc') ? Math.floor(o.hits / 3) : 0), 'ball', o.d); if (!S.t[j].b || o.big || at(o.x, o.y) < 0) return --o.left > 0 ? go(.32) : ball(x, y, { off: 2 }); }          // coming in, it hops over the first one if it has to
    if (--o.left <= 0) return ball(o.x, o.y, { off: 2 }); ball(o.x, o.y); w.ev.at(-1).t += .15; later(w, .36, 'roll', { ...o, d: (o.d + o.spin) % 4 });
  },
  // the pot: three things in it make a dish, which is served to whoever stands nearest
  chopAt(w, i, n) { w.chop = 1; DO.hit(w, i, n, 'blow', -1); w.chop = 0; },
  potted(w, i, m, n) { const S = w.S; if (!S.pot) return; for (let z = 0; z < n; z++) { S.pot.push(m); w.ev.push({ t: w.t + z * .2, k: 'potted', i, m, n: S.pot.length }); if (S.pot.length > (S.asc ? 1 : 2)) { const d = dishOf(S.pot); S.pot = []; w.ev.push({ t: w.t + 1.1, k: 'dish', i, d }); S.dish = d; const twice = S.spice || perk(S, 2) && !S.served; S.spice = 0; S.served = 1; later(w, 1.8, 'serve', i, d, 0); if (twice) later(w, 3, 'serve', i, d, 1); if (S.rel.includes('lb_cook')) later(w, 4.2, 'serve', i, d, 1); } } },
  serve(w, i, d, again) {
    const S = w.S, star = d == 'rest' && S.rel.includes('star3'), n = (d == 'menu' ? 3 : 2) + (S.rel.includes('bigp') ? 1 : 0), T = S.t.map((_, j) => j).filter(j => S.t[j].b && !(d == 'wood' && w.fire.has(j)) && !(d == 'steel' && w.zap.has(j))).sort((a, b) => gap(i, a) - gap(i, b) || a - b).slice(0, n); if (S.rel.includes('sauce') && !w.sauce) { w.sauce = 1; w.chain += 4; }
    if (d == 'rest') pullDry(S, 1); if (d == 'rest' && !star) { say(w, 'served', i, { d, to: [], again }); return; } say(w, 'served', i, { d: star ? 'menu' : d, to: T, again });
    T.forEach((j, z) => d == 'wood' ? later(w, .7 + z * .22, 'fire', j, 1) : d == 'steel' ? later(w, .7 + z * .22, 'zap', j, 1) : later(w, .7 + z * .22, 'hit', j, d == 'brick' ? 2 : 1, 'blow', -1));
  },
  // the train: from one end of the line to the other, and back the next time. Round and round if the ends meet
  depart(w, hard = 0, side = 0, more = 0) {
    const S = w.S, L = S.line, loop = ring_(S), way = S.far && !loop ? L.slice().reverse() : L, n = loop ? S.rel.includes('ringl') ? 4 : 2 : 1, hit = 2 + (S.coal || 0) + hard; side = Math.max(side, S.steam || 0); S.coal = S.steam = 0; w.chain += (S.cars || 0) * (S.rel.includes('lb_rail') ? 3 : 1) + (S.rel.includes('dining') ? 4 : 0);
    say(w, 'depart', way[0], { way, n, cars: S.cars || 0 }); let z = 0; for (let q = 0; q < n; q++) { const been = new Set(L); for (const j of way) { const t = .5 + z * .34, d = z ? towards(way[(z - 1 + way.length) % way.length], j) : -1; later(w, t, 'choo', j, hit, d); if (side) for (const m of NB[j]) if (m >= 0 && !been.has(m)) { been.add(m); later(w, t + .12, 'hit', m, side, 'train', towards(j, m)); } z++; } }
    w.ev.push({ t: w.t + .5 + z * .34, k: 'arrive', i: loop ? way[0] : way.at(-1) }); if (!loop) S.far = S.far ? 0 : 1; if (more) later(w, 1.2 + z * .34, 'depart', 0, side, more - 1);
  },
  choo(w, j, n, d) { say(w, 'choo', j); DO.hit(w, j, n, 'train', d); },
  slab(w, i, n, c = 1) { const S = w.S, t = S.t[i]; if (solid(S, i)) return; say(w, 'stone', i, { c, off: covered(S, i) ? 1 : 0 }); if (!covered(S, i)) { t.slab = t.slab || c; t.tree = 0; } DO.hit(w, i, n, 'blow', -1); },
  lines(w) { const S = w.S, o = gapsOf(S).filter(q => q.gaps.length <= (S.rel.includes('grout') ? 1 : 0)); if (!o.length) return; const T = [...new Set(o.flatMap(q => q.l))]; if (!S.lines && perk(S, 2) && S.god == 'mason') S.wrath += 2; if (S.rel.includes('lb_mason')) [...new Set(T.flatMap(j => NB[j]))].filter(j => j >= 0 && !T.includes(j)).forEach((j, z) => later(w, .7 + z * .03, 'hit', j, 2, 'blow', -1)); S.lines = (S.lines || 0) + o.length; if (S.rel.includes('mark')) S.wrath += o.length; say(w, 'lines', T[0], { to: T, n: o.length }); T.forEach((j, z) => { S.t[j].slab = 0; later(w, .4 + z * .04, 'hit', j, 6, 'blow', -1); }); w.chain += lineUp(S, o.length); },
  pierce(w, i, n) { const S = w.S, t = S.t[i], hp = t.b ? t.hp : 0; DO.hit(w, i, n, 'blow', -1); const rest = n + w.plus - Math.max(1, hp); if (rest - w.plus < 1 || t.b) return; const j = nearest(S, i, j => j != i); if (j >= 0) later(w, .3, 'pierce', j, rest - w.plus); },
  root(w, i) { const S = w.S, t = S.t[i]; if (solid(S, i) || covered(S, i) || t.root) return; if (t.b && safe(S, t) == 'weedk') { say(w, 'block', i); return; } t.root = 1; say(w, 'root', i); },
  under(w) { swallowed(w.S).forEach((j, z) => later(w, .1 + z * .12, 'pulld', j)); },
  pulld(w, i) { if (!w.S.t[i].b) return; say(w, 'under', i); DO.hit(w, i, 12, 'root', -1); if (w.S.rel.includes('lb_root') && !w.S.t[i].b) { spread(w.S, 2).forEach((j, z) => later(w, .15 + z * .1, 'root', j)); later(w, .45, 'under'); } },
  // the Cat: a building is pushed, and pushes whatever stands in front of it. At the edge it falls off
  shoo(w, i, d, n) { const S = w.S, [a, b] = D4[d], on = j => at(X(j) + a, Y(j) + b); if (!S.t[i].b || n < 1) return; if (heavy_(S, i)) { if (safe(S, S.t[i]) == 'brace') say(w, 'block', i); else DO.hit(w, i, 1, 'blow', -1); return; }
    const o = [i]; let j = on(i); while (j >= 0 && S.t[j].b && !heavy_(S, j)) { o.push(j); j = on(j); } if (j >= 0 && !S.t[j].sea && (S.t[j].b || solid(S, j))) { DO.hit(w, o.at(-1), 1, 'blow', -1); if (S.t[j].b) DO.hit(w, j, 1, 'blow', -1); return; }
    for (const m of o.reverse()) { if (!S.t[m].b) continue; const to = on(m); if (to < 0 || S.t[to].sea) { DO.off(w, m, d); continue; } if (S.t[to].b) continue; const q = lift(S, m); put(S, to, q); S.t[to].tree = 0; w.ev.push({ t: w.t, k: 'glide', i: m, to, b: q.b }); if (S.rel.includes('claws')) later(w, .3, 'hit', to, 1, 'blow', -1); } const nx = on(i); if (nx >= 0 && n > 1) later(w, .34, 'shoo', nx, d, n - 1); },
  off(w, i, d) { const S = w.S; say(w, 'offedge', i, { dir: d, b: S.t[i].b }); fall(w, i, -1, 'cat', 1); S.t[i].rub = 0; },
  sweep(w, i, d) { const S = w.S, [a, b] = D4[d], far = j => X(j) * a + Y(j) * b; for (const j of S.t.map((_, j) => j).sort((p, q) => far(q) - far(p))) { if (!S.t[j].b || heavy_(S, j)) continue; const to = at(X(j) + a, Y(j) + b); if (to < 0 || S.t[to].sea) { DO.off(w, j, d); continue; } if (S.t[to].b || solid(S, to)) continue; const q = lift(S, j); put(S, to, q); S.t[to].tree = 0; w.ev.push({ t: w.t, k: 'glide', i: j, to, b: q.b }); if (S.rel.includes('claws')) later(w, .3, 'hit', to, 1, 'blow', -1); } },
  loop(w, i, n, seen) { const S = w.S; say(w, 'glitch', i); DO.hit(w, i, 1, 'blow', -1); seen = [...seen, i]; const j = nearest(S, i, j => !seen.includes(j)); if (j >= 0 && n > 1) later(w, .22, 'loop', j, n - 1, seen); },
  erupts(w, i, n) { const S = w.S, t0 = w.t, a = w.q.length, e = w.ev.length; w.fire = new Set(); lava(w, i, n * 2); for (const q of w.q.slice(a)) q.t += t0; for (const q of w.ev.slice(e)) q.t += t0; },
  owed(w, i, n) { const S = w.S, t = S.t[i]; if (!t.b || covered(S, i)) return; t.owe = (t.owe || 0) + n; say(w, 'owe', i, { n: t.owe }); },
  pay(w, i, mul, keep) { const S = w.S, t = S.t[i], n = (t.owe || 0) * mul; if (!n || !t.b) return; if (safe(S, t) == 'lawyer') { say(w, 'block', i); return; } w.due = [i, t.owe]; t.owe = keep ? Math.floor(t.owe / 2) : 0; say(w, 'pay', i, { n }); DO.hit(w, i, n, 'debt', -1); w.due = null; },
  shove(w, i, d) { const S = w.S, t = S.t[i]; if (!t.b) return; const dir = d ?? bestWay(S, i); say(w, 'shove', i, { dir }); DO.hit(w, i, 1, 'domino', dir, high_(S, i) ? 1 : 0); },
  heave(w, i, n) { const S = w.S, t = S.t[i]; if (glass(w, i, n)) return; if (!t.sea) t.h = 2; say(w, 'heave', i); DO.hit(w, i, n, 'blow', -1); NB[i].forEach((j, d) => { if (j >= 0 && S.t[j].b && high_(S, j)) later(w, .6, 'hit', j, 9, 'blow', d); }); },
  sink(w, i, n) { const S = w.S, t = S.t[i]; if (glass(w, i, n)) return; t.h = 0; t.volc = 0; say(w, 'sink', i); DO.hit(w, i, n, 'blow', -1); NB[i].forEach((j, d) => { if (j < 0) return; if (S.t[j].wet) later(w, .4, 'flood', i); if (S.t[j].b && high_(S, j)) later(w, .8, 'hit', j, 9, 'blow', (d + 2) % 4); }); },
  spin(w, i) { const S = w.S, t = S.t[i]; say(w, 'spin', i); if (!w.load) w.load = t.oil ? 'oil' : t.wet ? 'flood' : t.volc ? 'fire' : ''; DO.hit(w, i, 1, 'wind', S.wind); if (w.fire.size && !w.load) w.load = 'fire'; if (w.load == 'fire') later(w, .1, 'fire', i, 1); else if (w.load) later(w, .1, w.load, i); },
  bugs(w, i, n) { const S = w.S, t = S.t[i]; say(w, 'bugs', i); if (t.tree) { t.tree = 0; say(w, 'tree', i); } if (t.b && B[t.b].m == 'wood') DO.hit(w, i, 2, 'bug', -1); else if (t.b) DO.hit(w, i, 1, 'bug', -1); if (n > 0) { const o = S.t.map((_, j) => j).filter(j => S.t[j].b && B[S.t[j].b].m == 'wood'); if (o.length) { o.sort((a, b) => Math.hypot(X(a) - X(i), Y(a) - Y(i)) - Math.hypot(X(b) - X(i), Y(b) - Y(i))); later(w, .7, 'bugs', o[0], n - 1); } } }
};
const KEEP = ['plt', 'b', 'hp', 'def', 'gold', 'rot', 'owe', 'tall', 'zzz', 'big', 'bal', 'guilt', 'sick', 'air', 'soil', 'fang', 'nose'];
const lift = (S, i) => { const t = S.t[i], o = {}; for (const k of KEEP) o[k] = t[k]; t.b = null; t.hp = 0; t.def = null; t.gold = 0; t.rot = 0; t.flo = 0; t.owe = t.tall = t.zzz = t.big = t.bal = t.guilt = t.sick = t.air = t.soil = t.fang = t.nose = t.plt = 0; return o; }, put = (S, i, o) => { for (const k of KEEP) S.t[i][k] = o[k]; S.t[i].rub = 0; };
// the ascended Gale: which way does it do the most?
function flies(S, i, n) { let b = S.wind, bv = -1; const o = S.t[i]; for (let d = 0; d < 4; d++) { let j = i; do j = at(X(j) + D4[d][0], Y(j) + D4[d][1]); while (j >= 0 && !S.t[j].b && !solid(S, j)); const q = j >= 0 ? S.t[j] : null, v = j < 0 ? B[o.b].v : solid(S, j) ? B[o.b].v : B[o.b].v + (covered(S, j) ? 0 : B[q.b].v * (o.hp + n >= q.hp ? 2 : .5)); if (v > bv || v == bv && d == S.wind) { bv = v; b = d; } } return b; }
function toss(w, i, dir, n) {                    // the Gale: hit by wind, thrown to the next tile
  const S = w.S, t = S.t[i]; if (S.asc && S.god == 'gale') dir = flies(S, i, n); if (safe(S, t) == 'brace') { say(w, 'block', i); w.kinds.wind = 1; t.hp -= n; if (t.hp <= 0) fall(w, i, dir, 'wind'); return; } let j = i; do j = at(X(j) + D4[dir][0], Y(j) + D4[dir][1]); while (j >= 0 && !S.t[j].b && !solid(S, j)); const far = j < 0 ? 0 : gap(i, j); w.kinds.wind = 1; if (t.tree) t.tree = 0;
  if (j < 0) { if (S.rel.includes('stones')) t.gold = Math.max(1, t.gold) * 2; say(w, 'toss', i, { to: -1, dir, b: t.b, dt: 1.3 }); fall(w, i, -1, 'wind', 1); t.rub = 0; return; }
  const o = lift(S, i); if (S.rel.includes('glide')) n += Math.max(0, far - 1); const dt = .8 + far * .2; say(w, 'toss', i, { to: j, dir, b: o.b, dt }); later(w, dt, 'land', j, { ...o, more: n }, dir, i);
}
function boom(w, i, n, dt) { if ((w.far || NEAR).b >= BANGS) return; n += w.more || 0; const S = w.S, big = S.rel.includes('boom'); later(w, dt, 'boomNow', i, n + (big ? 1 : 0), big); }
DO.boomNow = (w, i, n, big) => { const S = w.S; on_(w, 'b'); say(w, 'boom', i); if (big) for (const j of NB[i]) if (j >= 0) spill(w, j); (S.rel.includes('blast') ? N8[i] : NB[i]).forEach((j, d) => { if (j < 0) return; DO.hit(w, j, n, 'blow', S.rel.includes('blast') ? towards(i, j) : d); later(w, .3, 'fire', j, 1); }); };
function fall(w, i, dir, kind, fly) {          // a building comes down
  const S = w.S, t = S.t[i], k = t.b, b = B[k]; if (!k) return; OR.adds(w, i); OR.foiled(w, i); const had = t.def; t.b = null; t.hp = 0; t.rub = t.sea ? 0 : 1; t.def = null; t.flo = t.air = t.chg = 0; const ill = t.sick; t.zzz = t.guilt = t.sick = 0; w.fell++; const more_ = TW.worth(S, i); t.soil = t.fang = t.nose = 0; S.lastKind = k; const gulp = kind == 'pull' && i === S.hole; if (gulp) S.gulp = (S.gulp || 0) + 1; const far_ = w.far; if (kind == 'zap' && S.rel.includes('lb_storm')) S.t.map((_, j) => j).filter(j => j != i && S.t[j].b && !w.zap.has(j)).sort((a, c) => gap(i, a) - gap(i, c) || a - c).slice(0, 2).forEach((j, z) => { w.ev.push({ t: w.t + .45 + z * .1, k: 'arc', i: j, from: i }); later(w, .45 + z * .1, 'zap', j, 1); }); if (kind == 'fire') { if (S.rel.includes('lb_furnace') && (far_ || NEAR).s < SPARKS) on_(w, 's'), S.t.map((_, j) => j).filter(j => j != i && S.t[j].b && !w.fire.has(j) && !covered(S, j) && !S.t[j].wet && !S.t[j].ice).sort((a, c) => gap(i, a) - gap(i, c) || a - c).slice(0, 2).forEach((j, z) => { w.ev.push({ t: w.t + .2 + z * .1, k: 'rocket', i: j, from: i }); later(w, .9 + z * .1, 'fire', j, 1); }); w.far = far_; if (S.asc && S.god == 'furnace') spill(w, i); } if (S.foe && k == S.foe.k && !(k == 'shgen' && S.t.some(q => q.b == 'shgen'))) { S.foe.at = -1; S.foe.was = i; S.foe.lit = null; } if (S.foe && S.foe.k == 'saucer') SP.crashes(w, i); SP.piece(w, i, dir, k); SP.breaks(w, i, k, dir); if (S.god == 'clock') S.fallen.push([i, k]); if (S.snake && kind == 'snake' && ++S.snake.ate % 3 == 0 && S.snake.len < 18) S.snake.len++; if (S.god == 'grave' && kind != 'ghost') t.gho = 1; if (S.god == 'hive' && kind == 'bug') { t.honey = 1; w.ev.push({ t: w.t + .3, k: 'honey', i }); }
  const ice = t.ice, gold = t.gold; t.gold = 0; t.rot = 0; const big = sizeOf(t); t.big = 0; w.chain = Math.max(1, w.chain + ((w.far || NEAR).m ? 0 : Math.max(1, t.frog) + big - 1)); const cl = kind == 'cut' && (w.cln || w.slice) && !w.plain ? 1 : 0; if (cl) { w.cln = 0; if (!w.slice) w.chain += 2; } if (w.slice && S.rel.includes('lb_sam')) { const j = nearest(S, i, j => j != i); if (j >= 0) later(w, .35, 'hit', j, 1, 'blow', towards(i, j)); } if (S.rel.includes('change') && (S.tally = (S.tally || 0) + 1) % 25 == 0) { S.faith++; w.ev.push({ t: w.t, k: 'faith', n: 1, i }); } if (b.tall && S.rel.includes('sky')) w.chain++; if (t.h == 2 && !t.sea && S.rel.includes('hill_')) w.chain++; if (w.chain >= 15 && S.rel.includes('snow')) w.chain++; if (had && S.rel.includes('grudge')) w.chain += 4; let v = k == 'spire' && S.rel.includes('marble') ? 80 : b.v; if (S.soul) v *= SO.hook.value(w, i); if (kind == 'debt' && S.rel.includes('seize')) v *= 2; if (gulp && S.rel.includes('lb_void')) v *= 5; if (kind == 'cat' && S.rel.includes('lb_cat')) w.chain += 2; if (S.asc && S.god == 'cat' && kind != 'cat') v /= 2; if (kind == 'cat') { v *= (S.rel.includes('gravity_') ? 5 : 3) + (S.asc ? 2 : 0); if (S.rel.includes('curious') && (S.offs = (S.offs || 0) + 1) % 4 == 0) { S.wrath++; w.ev.push({ t: w.t, k: 'wrath', i }); } } if (S.god == 'luna' && S.lune == 2 && S.rel.includes('lunar2')) v *= 2; if (S.lune && S.rel.includes('lb_luna')) v *= 2; if (fly && kind == 'wind' && S.rel.includes('lb_gale')) w.chain += 2; if (kind == 'ghost' && S.rel.includes('lb_grave')) v *= 2; if (kind == 'debt' && w.due && S.rel.includes('lb_debt')) v *= Math.min(4, 1 + w.due[1] * .25); if (w.crushing && S.rel.includes('lb_snake')) v *= 3; if (S.rel.includes('lb_mirr')) { if (i != MID && (w.fallen = w.fallen || new Set()).has(NN - 1 - i)) v *= 4; w.fallen = (w.fallen || new Set()).add(i); } if (ice && S.rel.includes('lb_winter')) v *= 2; if (ice && S.rel.includes('lb_winter')) NB[i].forEach(j => j >= 0 && later(w, .15, 'freeze', j)); if (S.rel.includes('homes') && ['hut', 'barn', 'house'].includes(k)) v *= 3; if (S.rel.includes('steel') && b.m == 'steel') v *= 2; v *= more_; if (gold) v *= gold; if (big > 1 && S.rel.includes('lb_kid')) v *= 2; if (big > 1) v *= (1.5 * big - .5) * (big > 2 && S.rel.includes('favt') ? 2 : 1); if (S.rel.includes('lucky7') && w.fell % 7 == 0) v *= 5; if (S.rel.includes('lonely') && !NB[i].some(j => j >= 0 && S.t[j].b)) v *= 3; if (S.rel.includes('coast_') && NB[i].some(j => j < 0 || S.t[j].sea)) v *= 2; if (S.rel.includes('nohide') && S.t.filter(t => t.b).length < 8) v *= 3; if (k == 'bank' && S.rel.includes('bankh')) { S.faith += 2; w.ev.push({ t: w.t, k: 'faith', n: 2, i }); } if (k == 'church' && S.rel.includes('prayed')) { S.wrath++; w.ev.push({ t: w.t, k: 'wrath', i }); } if (w.chain >= 20 && !w.crit && S.rel.includes('crit_')) { w.crit = 1; S.t.map((_, j) => j).filter(j => j != i && S.t[j].b).forEach((j, z) => later(w, .5 + z * .03, 'hit', j, 1, 'blow', -1)); } TW.climbs(w, i, k); const got = v * w.chain; w.gain += got; w.last = got; if (S.rel.includes('rattle') && w.fell % 4 == 0) for (const j of NB[i]) if (j >= 0) later(w, .3, 'hit', j, 1, 'blow', towards(i, j)); say(w, 'fall', i, { big, b: k, dir, x: w.chain, got, sum: w.gain, fly, kind, ...(gold > 1 && { gold }), ...(cl && { cl }) });
  if (ill) { w.chain += symp(S, 'h'); const n = symp(S, 'c'); if (n) { w.ev.push({ t: w.t + .15, k: 'cough', i }); for (const j of NB[i]) if (j >= 0 && S.t[j].b) later(w, .45, 'hit', j, n, 'germ', -1); } if (S.rel.includes('lb_germ')) S.t.map((_, j) => j).filter(j => healthy(S, j)).sort((a, c) => gap(i, a) - gap(i, c) || a - c).slice(0, 1).forEach((j, z) => later(w, .3 + z * .1, 'catch', j, i)); }
  if (S.god == 'cook') later(w, .05, 'potted', i, b.m, (w.chop ? 2 : 1) * (S.spoon ? 2 : 1)); if (kind == 'train' && S.god == 'rail' && (S.ate = (S.ate || 0) + 1) % (perk(S, 2) ? 11 : 15) == 0) { S.cars = (S.cars || 0) + 1; w.ev.push({ t: w.t + .1, k: 'coupled', i, n: S.cars }); }
  { const o = w.due && w.due[0] == i ? w.due[1] : t.owe || 0; t.owe = 0; if (o && w.crash) for (const j of NB[i]) if (j >= 0 && S.t[j].b && !covered(S, j)) { later(w, .3, 'owed', j, Math.max(1, Math.ceil(o / 2)) + w.crash - 1); later(w, .6, 'pay', j, 1); } if (o && S.rel.includes('heirs')) { const j = nearest(S, i); if (j >= 0) later(w, .3, 'owed', j, 2); } }
  if (S.soul) SO.hook.fell(w, i, k, kind); PANR.FELL[S.god]?.(w, i, { gold, b: k, kind });
  if (S.asc && S.god == 'mirr' && i != MID && S.t[NN - 1 - i].b) later(w, .45, 'hit', NN - 1 - i, 1, 'light', -1);
  if (S.rel.includes('match') && !solid(S, NN - 1 - i) && S.t[NN - 1 - i].b == k) later(w, .5, 'hit', NN - 1 - i, 2, 'light', -1);
  if (S.rel.includes('ten') && Math.floor(w.chain / 8) > Math.floor((w.chain - 1) / 8)) { S.wrath++; say(w, 'wrath', i); }
  if (S.rel.includes('spark') && w.fell % 5 == 0) { const o = S.t.map((_, j) => j).filter(j => S.t[j].b && !w.fire.has(j)).sort((a, c) => Math.hypot(X(a) - X(i), Y(a) - Y(i)) - Math.hypot(X(c) - X(i), Y(c) - Y(i))); if (o.length) { say(w, 'rocket', o[0], { from: i }); later(w, 1, 'fire', o[0], 1); } }
  if ((b.tall || t.tall || w.psh && S.rel.includes('lb_arch')) && dir >= 0) { const arch = S.god == 'arch' ? 1 : 0, n = Math.max(b.tall || 0, t.tall || 0) * (CITY[S.city].space ? 2 : 1) + (S.rel.includes('heavy') ? 1 : 0) + arch + (S.rel.includes('steep') ? 1 : 0), hard = 2 + (S.rel.includes('heavy') ? 1 : 0) + (S.shaky || 0); w.dom = (w.dom || 0) + 1; t.tall = 0; let x = X(i), y = Y(i); say(w, 'topple', i, { dir, n }); for (let z = 1; z <= n; z++) { const j = at(x += D4[dir][0], y += D4[dir][1]); if (j < 0) break; later(w, .5 + z * .25, 'hit', j, hard, 'blow', dir, 1); } }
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
// the phantom sword cuts at random, and comes back after every turn
function haunted(S, w, n, add) { shuffle(S, S.t.map((_, j) => j).filter(j => S.t[j].b && !covered(S, j) && !lit(S, j))).slice(0, n).forEach((j, z) => { w.ev.push({ t: z * .5, k: 'fu', f: 'phantom', i: j }); add(.6 + z * .5, 'hit', j, 1, 'cut', -1); }); }
const PANR = PAN.rules({ CITY, get N() { return N; }, get NN() { return NN; }, get MID() { return MID; }, NB: i => NB[i], N8: i => N8[i], X, Y, at, D4, B, C, Q, UNIQ, GOD, later, say, fall, DO, lift, put, pick, shuffle, rand, covered, solid, taken, sizeOf, dear, nearest, gap, square, towards, pullDry, pull, tile, perk, mk, settle, stuck, raise, weigh, cityOf, safe, chainStart, close, GUARD, LOOT, letGo, webN, warm, hotOf, HOT, act: (...a) => act(...a), aim: (...a) => aim(...a), isOpen: (...a) => isOpen(...a), run: (...a) => run(...a), won: (...a) => won(...a), bestFor: (...a) => bestFor(...a) });
{ const G_ = SIGS.rules({ get N() { return N; }, get NN() { return NN; }, get MID() { return MID; }, NB: i => NB[i], N8: i => N8[i], X, Y, at, D4, B, C, UNIQ, later, say, DO, shuffle, rand, covered, solid, dear, nearest, gap, square, towards, act: (...a) => act(...a), aim: (...a) => aim(...a) }); Object.assign(PANR.ACT, G_.ACT); Object.assign(PANR.AIM, G_.AIM); }
Object.assign(WHY, PANR.WHY);
// a stroke of the sword. With an empty mind it goes through anything
function stroke(S, w, clean) { if (clean || S.calm) w.pure = 1; }
function lava(w, i, more, not = []) {             // lava never runs uphill, and goes for buildings first
  const S = w.S; more += S.rel.includes('basalt') ? 2 : 0; const hot = S.god == 'mount' ? 3 : S.pair == 'lavadrake' ? PANR.api.heatOf(S) : 1, side = S.rel.includes('magma'), seen = [i, ...not]; let c = i; if (S.god == 'mount' && !not.length) w.chain += 2; w.ev.push({ t: 0, k: 'erupt', i });
  for (let z = 0; z < S.t[i].volc + more; z++) { const o = NB[c].filter(j => j >= 0 && !seen.includes(j) && S.t[j].h <= S.t[c].h && !solid(S, j)).sort((a, b) => (S.t[b].b ? 1 : 0) - (S.t[a].b ? 1 : 0) || S.t[a].h - S.t[b].h || a - b); if (!o.length) break; const from = c; c = o[0]; seen.push(c); w.q.push({ t: z * .8, s: w.seq++, f: 'fire', a: [c, 1, 1] }); w.q.push({ t: z * .8 + .05, s: w.seq++, f: 'hit', a: [c, hot, 'lava', -1] }); w.ev.push({ t: z * .8, k: 'lava', i: c, from }); if (side) for (const j of NB[c]) if (j >= 0 && j != i && S.t[j].b) w.q.push({ t: z * .8 + .4, s: w.seq++, f: 'hit', a: [j, 1, 'lava', -1] }); }
  if (S.rel.includes('lb_mount') && !not.length && seen.length > 1) lava(w, i, more - (S.rel.includes('basalt') ? 2 : 0), seen.slice(1));
}
const CREEP = 8;
/* ---- the city's turn ---- */
function endTurn(S) {
  S.justUp = 0; const log = { chains: [], built: [], def: [], wind: 0, walk: null }; S.paid = null; if (S.god == 'fate') { S.streak = 0; S.pip = 0; } if (S.soul) SO.hook.keep(S); const keep = S.ecl || S.rel.includes('pat') || S.god == 'sleep'; if (S.rel.includes('rainy')) S.kept = Math.min(2, S.wrath); if (S.god == 'sleep') S.kept = S.wrath + (S.rel.includes('dayoff') && !S.played ? 2 : 0); if (S.rel.includes('tackb')) S.pail = [...S.pail || [], ...S.hand.filter(k => k.wet)]; const rest = GROW_.restless(S); S.hand = S.hand.filter(k => !k.free).map(k => { if (k.zero != 2) return k; k = { ...k }; delete k.zero; return k; }); if (!keep) { S.disc.push(...S.hand); S.hand = []; }
  // cards that couldn't wait
  for (const k of rest) { if (won(S)) break; const i = bestFor(S, k), T = aim(S, k, i); if (GROW_.WAYS.restless.ok(S, k) && foresee(S, k, i)?.dud) continue; const r = run(S, { ...k, free: 1 }, i, 1, 0, GROW_.worth(k)); if (r.ev.length) { r.card = { id: k.id, u: k.u }; r.aim = T; r.rest = 1; log.chains.push(r); } GROW_.felled(S, k, r.fell); }
  for (let i = 0; i < NN; i++) if (S.t[i].volc) { const w = mk(S); w.chain = w.from = chainStart(S); lava(w, i, 0); settle(w); log.chains.push(close(S, w, { id: 'volcano' }, i)); }
  for (const q of S.clouds || []) { const o = shuffle(S, [q.i, ...N8[q.i]].filter(j => S.t[j].b)).slice(0, q.n), w = mk(S); if (!o.length) continue; w.chain = w.from = chainStart(S); o.forEach((j, z) => w.q.push({ t: z * 1.2, s: w.seq++, f: 'zap', a: [j, 1] })); settle(w); log.chains.push(close(S, w, { id: 'cloud' }, q.i)); }
  // what the gods leave behind keeps working: frost bites, floating things drop, ghosts, nests, the black hole
  const after = (id, i, set) => { if (won(S)) return; const w = mk(S); w.chain = w.from = chainStart(S); if (set(w, (t, f, ...a) => w.q.push({ t, s: w.seq++, f, a })) === false) return; settle(w); if (w.ev.length) log.chains.push(close(S, w, { id }, i)); }, all = f => S.t.map((_, i) => i).filter(i => f(S.t[i], i));
  if (S.god == 'clock') for (const f of S.firsts.slice()) { if (won(S)) break; if (S.rel.includes('lb_clock')) S.omen = Math.max(S.omen || 0, 12); const T = aim(S, { id: f.id, u: f.u }, f.i), r = run(S, { id: f.id, u: f.u, n: 0 }, f.i, 1, f.x); if (r.ev.length) { r.card = { id: f.id, u: f.u }; r.aim = T; r.echo = 1; log.chains.push(r); } }
  if (S.t.some(t => t.tnt)) after('bombs', S.t.findIndex(t => t.tnt), w => tickAll(S, w, 0));
  if (S.god == 'snake' && S.snake) after('snake', S.snake.b[0], (w, add) => { let t = 0; if (S.rel.includes('coldb')) { const j = nearest(S, S.snake.b[0], j => !S.snake.b.includes(j)); if (j >= 0) route(S, S.snake.b[0], j).slice(0, 3).forEach((m, z) => { add(z * .32, 'slither', m, 1); t = z * .32 + .5; }); } add(t, 'squeeze', 1); });
  if (S.rel.includes('snorer')) { const o = all(t => t.b && t.zzz); if (o.length) after('snore', o[0], (w, add) => o.forEach((i, z) => add(z * .1, 'nap', i))); }
  if (S.asc && S.god == 'furnace') { const o = all(t => t.oil); if (o.length) after('burnoff', o[0], (w, add) => o.forEach((i, z) => add(z * .08, 'fire', i, 1))); }          // what's left over doesn't soak away, it burns
  { const o = all(t => t.flo); if (o.length) after('float', o[0], (w, add) => o.forEach((i, z) => { const n = S.t[i].flo; w.ev.push({ t: z * .1, k: 'drop', i }); S.t[i].flo = 0; add(.35 + z * .1, 'hit', i, n, 'pull', -1); })); }
  { const o = all(t => t.ice && t.b); if (o.length) after('frost', o[0], (w, add) => o.forEach((i, z) => add(z * .12, 'bite', i))); }
  if (S.rel.includes('after_')) { const o = shuffle(S, all((t, i) => t.b && !covered(S, i))).slice(0, 3); if (o.length) after('shake', o[0], (w, add) => { w.ev.push({ t: 0, k: 'quake', i: o[0] }); o.forEach((i, z) => add(.25 + z * .2, 'hit', i, 1, 'blow', -1)); }); }
  TW.stars(S, after);
  if (S.hole != null) after('hole', S.hole, (w, add) => add(0, 'suck', S.hole, 1 + (S.reach || 0), 0)); if (S.once) { S.once = 0; S.reach--; }
  { const o = all(t => t.gho); if (o.length && S.god == 'grave') after('ghosts', o[0], (w, add) => o.forEach((i, z) => add(z * .22, 'haunt', i, 0))); }
  { const o = all(t => t.nest); if (o.length && S.god == 'hive') after('nests', o[0], (w, add) => o.forEach((i, z) => add(z * .5, 'seek', i, Math.max(2, S.t[i].nest) * (S.jelly ? 2 : 1), { seen: [], mul: 1, from: i }))); S.extra = S.jelly = 0; }
  if (S.wraith) after('wraith', MID, (w, add) => { w.pure = w.spent = 1; haunted(S, w, S.wraith, add); });
  if (S.god == 'chess' && men(S).length) after('chess', MID, (w, add) => men(S).sort((a, b) => a - b).forEach((j, z) => add(z * .8, 'sends', j, (perk(S, 2) ? 1 : 0) + onAsc(S), 1)));
  if (S.god == 'paint' && S.t.some(t => t.pnt)) after('paint', MID, (w, add) => add(0, 'runs', S.rel.includes('runnyp') ? 3 : 2));
  PANR.END[S.god]?.(S, after, all); PANR.ends(S, after); SP.rocks(S, after); OR.pulses(S, after); if (S.soul) { if (!won(S)) { const q = SO.hook.echo(S); if (q) { const T = aim(S, { id: q.id, u: q.u, r: q.r }, q.i), r = run(S, { id: q.id, u: q.u, r: q.r, n: 0 }, q.i, 1, q.x, 2); if (r.ev.length) { r.card = { id: q.id, u: q.u }; r.aim = T; r.echo = 1; log.chains.push(r); } } } SO.hook.end(S, after); }
  if (S.god == 'flake' && S.ball) after('ball', S.ball.i, (w, add) => add(0, 'trundle', { d: S.ball.d, left: 99 }));
  if (S.god == 'germ' && sick(S).length) after('germ', sick(S)[0], (w, add) => add(0, 'colds', 1));
  if ((S.laws || []).length) after('laws', MID, (w, add) => add(0, 'judgement'));
  if (S.rel.includes('canon') && singers(S).length) after('choir', singers(S)[0], (w, add) => add(0, 'choirs', 1));
  if (S.line) for (let z = 0; z <= (S.trips || 0); z++) after('train', S.line[0], (w, add) => add(0, 'depart')); S.trips = 0;
  if (S.god == 'root') after('roots', S.t.findIndex(t => t.root), (w, add) => { const o = spread(S, GROW + (S.rel.includes('mulch') ? 2 : 0) + (perk(S, 2) ? 1 : 0)); o.forEach((j, z) => add(z * .15, 'root', j)); add(o.length * .15 + .2, 'under'); });
  if (S.asc && S.god == 'mason') after('mortar', MID, (w, add) => { const q = gapsOf(S).filter(q => q.gaps.length).sort((a, b) => a.gaps.length - b.gaps.length)[0]; if (!q) return false; q.gaps.slice(0, 3).forEach((j, z) => add(z * .12, 'slab', j, 1)); add(.8, 'lines'); });
  if (won(S)) { if (CITY[S.city].last < 3) { if (S.turn >= S.turns) { S.over = -1; S.phase = 'over'; return log; } S.spent = 1; } win(S); return log; }          // a part of the last island may fall after your last turn on it, and then there's no time left for the rest
  foeActs(S, log); OR.acts(S, log); S.swats = 0;
  S.turn++; if (S.turn > S.turns) { S.over = -1; S.phase = 'over'; return log; }
  // debts grow, water dries, oil soaks away, ice thaws, rubble is rebuilt
  log.soak = all(t => t.oil); for (const i of log.soak) S.t[i].oil = 0;
  if (S.god == 'debt') for (const t of S.t) if (t.owe && t.b && !S.asc) t.owe = Math.min(99, t.owe + (S.rel.includes('usury') ? 2 : 1));
  if (S.god == 'winter') log.creep = creepN(S, (S.asc ? 0 : CREEP) + (S.rel.includes('black') ? 6 : 0));
  if (S.asc && S.god == 'sleep') shuffle(S, all((t, i) => t.b && !t.zzz && !covered(S, i) && t.def != 'alarm')).slice(0, 8).forEach(i => { S.t[i].zzz = 1; });
  for (const t of S.t) { if (t.ice == 1 && S.god != 'winter') { t.ice = 0; t.wet = t.sea ? 2 : 1; t.age = 0; } else if (t.wet == 1 && (S.god != 'tide' || S.asc) && (t.age = (t.age || 0) + 1) > (CITY[S.city].hot ? 0 : 1)) { t.wet = 0; t.age = 0; } t.frog = 0; t.flo = 0; if (t.b && !UNIQ.has(t.b) && !S.rel.includes('norep') && !weary(S) && !t.rot && !t.zzz && !S.stopped && !t.ice && !(t.wet && S.god == 'tide')) t.hp = Math.min(B[t.b].hp, t.hp + 1); }
  { const K = cityOf(S), some = (n, f) => shuffle(S, all((t, i) => !solid(S, i) && !covered(S, i) && f(t))).slice(0, n); if (K.frost) for (const i of some(K.frost, t => !t.ice && t.wet < 2 && t.def != 'heat')) { S.t[i].ice = 1; S.t[i].wet = 0; S.t[i].oil = 0; } if (K.pour) for (const i of some(K.pour, t => !t.wet && !t.ice)) { S.t[i].wet = 1; S.t[i].age = 0; S.t[i].oil = 0; }
    if (K.sink && all(t => !t.sea).length > 22) { log.sunk = shuffle(S, all((t, i) => !solid(S, i) && !t.nest && !(S.beast && S.beast.i == i) && !(S.snake && S.snake.b.includes(i)) && NB[i].some(j => j < 0 || S.t[j].sea))).sort((a, b) => S.t[a].h - S.t[b].h).slice(0, K.sink); for (const i of log.sunk) S.t[i] = { ...tile(), sea: 1, wet: 2, h: 0 }; } }
  const rub = shuffle(S, S.t.map((_, i) => i).filter(i => !S.t[i].b && !solid(S, i) && !S.t[i].tree && !PANR.api.kept_(S, i) && !(S.beast && S.beast.i == i) && !(S.snake && S.snake.b.includes(i)))), full = S.t.filter(t => t.b).length, n = Math.min(rub.length, Math.max(weary(S) ? 2 : 3, Math.round(((22 + Math.min(12, S.stage)) * (NN > 49 ? S.t.filter(t => !t.sea).length / 49 : Math.min(1, S.t.filter(t => !t.sea).length / 46)) - full) * (weary(S) ? .28 : .55)))) * (S.stopped ? 0 : S.rel.includes('salt_') ? .5 : 1); for (const i of rub.slice(0, n)) { raise(S, i, weigh(S, CITY[S.city].pool)); if (S.rel.includes('shoddy')) S.t[i].rot = 1; TW.regrown(S, i); log.built.push(i); }
  if (!(S.rel.includes('slow') && S.turn <= 3) && !S.stopped) { const f = Object.entries(S.fear).filter(([e]) => Object.values(DEF).some(d => d.el == e)).sort((a, b) => b[1] - a[1])[0]; if (f) { const d = Object.keys(DEF).find(k => DEF[k].el == f[0]); for (let z = 0; z < 1 + Math.min(4, Math.floor((S.stage + 1) / 3)) + (S.rel.includes('greed') ? 2 : 0); z++) { const i = protect(S, d); if (i >= 0) log.def.push([i, d]); } } } S.fear = {};
  if (S.rel.includes('tide')) S.t.map((_, i) => i).filter(i => S.t[i].b && !S.t[i].wet && !S.t[i].ice && !covered(S, i)).sort((a, b) => S.t[a].h - S.t[b].h).slice(0, 4).forEach(i => { S.t[i].wet = 1; S.t[i].age = 0; });
  if (CITY[S.city].turn) log.spun = SP.turnTown(S);
  if (S.city == 'walk') { log.walk = S.wind; const [a, b] = D4[S.wind], K = ['b', 'hp', 'def', 'tree', 'rub', 'gold', 'rot', 'owe', 'tall', 'zzz', 'big', 'soil', 'fang', 'nose'], old = S.t.map(t => K.map(k => t[k])); for (let i = 0; i < NN; i++) { if (solid(S, i)) continue; let x = X(i), y = Y(i), g = 0, j; do { x = (x - a + N) % N; y = (y - b + N) % N; j = at(x, y); } while (solid(S, j) && g++ < 8); K.forEach((k, z) => { S.t[i][k] = old[j][z]; }); } }
  const nw = Math.floor(rand(S) * 4); if (nw != S.wind) { S.wind = nw; log.wind = 1; }
  deal(S); return log;
}
const won = S => !S.day && S.score >= S.goal;
// where a card that plays itself would do the most
function bestFor(S, k) { if (C[k.id].t == 'none') return MID; let b = MID, bv = -1; for (let i = 0; i < NN; i++) { if (S.t[i].sea || S.t[i].volc) continue; let v = 0; for (const j of aim(S, k, i) || []) if (S.t[j]?.b && !covered(S, j)) v += B[S.t[j].b].v + 5; if (v > bv) { bv = v; b = i; } } return b; }
function win(S) { if (CITY[S.city].last < 3) { S.phase = 'rise'; S.gift = null; return; } S.phase = 'won'; OR.gains(S); if (CITY[S.city].ark) S.lead = null; const left = S.turns - S.turn, over = S.score / S.goal; S.pay = { base: 4 + Math.floor(S.stage / 2), left: S.rel.includes('salt_') ? 0 : left * 3, over: Math.min(5, Math.floor(Math.log2(over) * 2)), saved: Math.min(5, Math.floor(S.faith / 5)), plate: S.rel.includes('plate') ? 3 : 0, early: S.rel.includes('early') && S.turn == 1 ? 6 : 0, souv: PANR.WON[S.god]?.(S) || 0, big: CITY[S.city].size > 7 ? 5 : 0 }; if (S.god == 'hive') { S.pay.bees = Math.floor(S.t.filter(t => t.honey).length / HONEY); S.bees += S.pay.bees; } if (S.rel.includes('deviln')) S.pay.loan = Math.min(3, S.faith); S.faith += S.pay.base + S.pay.left + S.pay.over + S.pay.saved + S.pay.plate + S.pay.early + S.pay.souv + S.pay.big - (S.pay.loan || 0); const bossy = CITY[S.city].boss || S.city == 'capital' || S.city == 'newcap', part = CITY[S.city].last; if (part) { S.gift = null; if (S.endless || !CITY[S.city].ark) { S.laps = laps(S) + 1; S.gift = rels(S, 3, 2); if (!S.gift.length) S.gift = null; S.offer = cards(S, S.lv > 9 && S.god == 'trick' ? 4 : 3, S.stage); } else { S.over = 1; S.phase = 'over'; } return; } S.stage++; S.gift = bossy ? rels(S, 3, 2) : S.hard || weary(S) ? rels(S, 3) : null; if (S.gift && !S.gift.length) { S.gift = null; if (weary(S)) S.faith += S.pay.extra = 5; } if (S.extra == 'faith') S.faith += S.pay.extra = GIFTS.faith; if (S.extra == 'whet') { const o = S.deck.filter(c => !c.u); if (o.length) { const c = pick(S, o); strengthen(c); S.pay.whet = { id: c.id, u: c.u }; } else S.faith += S.pay.extra = 3; } if (S.comet && S.stage >= S.comet.at) { S.faith += S.pay.comet = S.comet.n; S.comet = null; } S.hard = 0; S.extra = null; S.offer = cards(S, S.lv > 9 && S.god == 'trick' ? 4 : 3, S.stage); }
function goOn(S) { S.endless = 1; S.laps = laps(S) + 1; S.over = 0; S.phase = 'won'; S.gift = rels(S, 3, 2); S.offer = cards(S, S.lv > 9 && S.god == 'trick' ? 4 : 3, S.stage); }          // a finished run can carry on without an end
/* ---- rewards and the temple ---- */
function mine(S) { const g = GOD[S.god], l = g.learn.split(' '), k0 = learnt(S.god, S.lv ?? 6); return Object.keys(C).filter(k => C[k].own == S.god ? !l.includes(k) || k0.includes(k) : g.own.split(' ').includes(k) && isOpen(S, k)); }
function cards(S, n, st) { if (PANR.OFFER[S.god]) return PANR.OFFER[S.god](S, n, st); const o = [], up = () => rand(S) < .06 + st * .03 ? 1 : 0; if (S.god == 'trick') { const l = shuffle(S, LOOT.filter(k => C[k].tier <= (st < 2 ? 1 : st < 4 ? 2 : 3))); for (const id of l.slice(0, n > 3 ? 2 : 1)) o.push({ id, u: S.rel.includes('pock') ? 1 : up(), loot: 1 }); }
  const m0 = mine(S), m = [...shuffle(S, m0.filter(k => C[k].own)), ...shuffle(S, m0.filter(k => !C[k].own))]; if (S.soul) { const l = shuffle(S, SO.lateOf(S)).slice(0, 1); if (l[0] && !m.slice(0, 1).includes(l[0]) && (S.pair || rand(S) < .7)) m.splice(1, 0, l[0]); } for (const id of m.slice(0, 2)) if (o.length < n) o.push({ id, u: up() });          // two of the three are the god's own. The Trickster gets a stolen one and two of its own
  const up_ = upHere(S); while (o.length < n) { const x = rand(S) + st * .02, t = x > .93 ? 3 : x > .58 ? 2 : x > .12 ? 1 : 0, k = pick(S, Object.keys(C).filter(k => C[k].tier == t && !C[k].own && !!C[k].sp == up_ && isOpen(S, k))); if (!o.some(c => c.id == k)) o.push({ id: k, u: up() }); } if (n > 2 && great(S, 0) && st > 2 && !S.deck.some(c => c.id == 'lc_' + S.god) && rand(S) < .4) o[o.length - 1] = { id: 'lc_' + S.god, u: 0 }; return n > 2 ? shuffle(S, o) : o; }
const GIFT = [4, 7, 9], gifts = (g, lv) => Object.keys(Q).filter(k => Q[k].own == g).filter((_, z) => lv >= GIFT[z]), giftAt = k => Q[k].god ? GREAT[0] : GIFT[Object.keys(Q).filter(q => Q[q].own == Q[k].own).indexOf(k)];
// up in space, or still on Earth: the temple belongs to the island you've just destroyed, a strange place says so itself. The halves of a pair only turn up where they come from
const upHere = S => S.phase == 'place' && PLACE[S.place?.k] ? PLACE[S.place.k].both ? spaceAt(S.stage) : !!PLACE[S.place.k].up : !!CITY[S.city]?.space, fromHere = (S, k) => !Q[k].set || (Q[k].set == 'moon') == upHere(S);
function rels(S, n, leg = 0) { const o = leg && great(S, 0) && (S.boss || []).length > 1 && !S.rel.includes('lb_' + S.god) && (leg > 1 || rand(S) < .35) ? ['lb_' + S.god] : [], e = els(S), mine_ = shuffle(S, gifts(S.god, S.lv ?? 6).filter(k => !S.rel.includes(k))); if (mine_.length && rand(S) < .6) o.push(mine_[0]); { const k = TW.pulls(S, o); if (k) o.push(k); } let g = 0; while (o.length < n && g++ < 200) { const x = rand(S) + Math.min(.5, S.stage * .02), t = x > .88 ? 3 : x > .5 ? 2 : 1, k = pick(S, Object.keys(Q).filter(k => Q[k].tier == t && !Q[k].own && Q[k].not != S.god && isOpen(S, k) && fromHere(S, k) && (!Q[k].el || e.has(Q[k].el)))); if (k && !o.includes(k) && !S.rel.includes(k)) o.push(k); }
  if (o.length < n) o.push(...shuffle(S, [...mine_, ...Object.keys(Q).filter(k => Q[k].tier && !Q[k].own && Q[k].not != S.god && isOpen(S, k) && fromHere(S, k) && (!Q[k].el || e.has(Q[k].el)))].filter(k => !o.includes(k) && !S.rel.includes(k))).slice(0, n - o.length));          // hardly any left: whatever there still is
  return shuffle(S, o); }
const RCOST = { 1: 7, 2: 10, 3: 14, 4: 24 }, CCOST = { 0: 3, 1: 4, 2: 6, 3: 9 };
function take(S, c) { if (c && !c.grow) S.newc = (S.newc || 0) + 1; if (c && !PANR.TAKE[S.god]?.(S, c)) S.deck.push({ id: c.id, u: c.u, n: S.id++ }); S.offer = null; stock(S); S.phase = 'shop'; }
// the altar: always there to put spare faith into, and it never runs out. Every step makes everything worth more for the rest of the run
const ALTAR = .05, altarCost = S => Math.max(1, 12 + 8 * (S.altar || 0) + (S.rel.includes('hourg') ? 3 : 0)), priceOf = (S, c) => S.shop.half ? Math.ceil(c / 2) : c;
// taking a blessing in the temple
function bless(S, x) { if (x.sold || S.shop.one && S.shop.had || !pay(S, x.c)) return false; x.sold = 1; S.rel.push(x.k); if (S.shop.one) S.shop.had = 1; return true; }
function pay(S, c) { c = priceOf(S, c); if (S.faith < c) return false; S.faith -= c; S.shop.half = 0; return true; }
function raiseAltar(S) { if (!pay(S, altarCost(S))) return false; S.altar = (S.altar || 0) + 1; return true; }
// one: up in space there's one blessing per visit. had: that one has been taken, and new offers don't change it
function stock(S) { const again = S.shop && S.phase == 'shop', had = again ? S.shop.had : 0, half = again ? S.shop.half : S.rel.includes('haggle') ? 1 : 0; const off = S.rel.includes('hourg') ? -3 : 0; S.shop = { one: upHere(S) ? 1 : 0, had, rel: weary(S) || had ? [] : rels(S, 3, 1).map(k => ({ k, c: RCOST[Q[k].tier] - off })), cards: cards(S, 2, S.stage + 1).map(x => ({ ...x, c: Math.max(1, CCOST[C[x.id].tier] + x.u * 2 - off) })), burn: Math.max(1, 3 - off), up: Math.max(1, 4 - off), roll: Math.max(1, 2 - off), half }; }
// the next part of the last island comes up. It's still the same island: the turns run on, your cards, your wrath and everything you've set up stay
const FRESH = 't heart heart2 fault side prints city phase score goal foe dome domes plot puls mist beast hole snake ball line lay far wind rng id'.split(' '), STAYS = ['mir', 'len', 'pri', 'sol', 'gas', 'mark', 'dug', 'may', 'nest', 'honey', 'root', 'pnt', 'gho', 'snw', 'slab', 'tnt', 'tick'];
function riseOn(S) {
  const was = { ...S }, old = S.t; S.rising = 1; startCity(S, (CITY[S.city].ark ? 'ark' : 'last') + (CITY[S.city].last + 1)); const now = {}; for (const k of FRESH) now[k] = S[k]; for (const k in S) if (!(k in was)) delete S[k]; Object.assign(S, was, now, { rising: 0, spent: 0, justUp: 1 });
  const T = S.t, free = i => !T[i].sea && !UNIQ.has(T[i].b), empty = i => { T[i] = { ...tile(), h: T[i].h }; }, had = f => old.some(f), stand = (k, f) => { if (!had(t => t[k])) return; T.forEach(t => { t[k] = 0; }); old.forEach((t, i) => { if (t[k]) f(t, i); }); };
  old.forEach((t, i) => { if (free(i) && !T[i].volc) for (const k of STAYS) if (t[k]) T[i][k] = T[i][k] || t[k]; });
  if (S.god == 'mount' && had(t => t.volc)) { T.forEach((t, i) => { if (t.volc) empty(i); }); } old.forEach((t, i) => { if (t.volc && free(i)) T[i] = { ...tile(), h: 2, volc: t.volc }; });
  for (const [k, w] of [['beast', was.beast], ['ball', was.ball]]) if (w && S[k]) { if (free(w.i) && !T[w.i].volc) { empty(w.i); S[k] = { ...w }; } else S[k] = { ...w, i: S[k].i }; } if (was.hole != null && S.hole != null && free(was.hole) && !T[was.hole].volc) { empty(was.hole); S.hole = was.hole; } if (S.snake) S.snake = { ...was.snake, b: S.snake.b };
  stand('voc', (t, i) => { const c = free(i) && !T[i].volc ? i : ashore(S, i); T[c].voc = t.voc; }); for (const k of ['man', 'bmp']) stand(k, (t, i) => { let c = freeNear(S, i); if (c < 0) { c = T.map((_, j) => j).filter(j => T[j].b && free(j)).sort((a, b) => gap(i, a) - gap(i, b) || a - b)[0]; if (c == null) return; empty(c); } T[c][k] = t[k]; T[c].tree = 0; });
  if (was.spent) { S.turn++; deal(S); } else if (S.foe) S.foe.calm = 1;          // whoever has moved in needs until the next turn to get going
}
/* ---- strange places between the islands ---- */
const PLACE = {
  ship: { n: 'The Merchant Ship', d: 'The captain has one eye and very good prices. “Strong? Yes. Cursed? Also yes.”' }, lake: { n: 'The Mirror Lake', d: 'The water doesn’t move at all. Your own cards look back at you.' }, oldv: { n: 'The Old Volcano', d: 'It hums. People used to throw things in, and something else came out.' }, giant: { n: 'The Sleeping Giant', d: 'He’s as big as a hill, he lies right across your way, and he snores.' }, wreck: { n: 'The Shipwreck', d: 'Half a ship, stuck in the sand. There’s something in there.' }, shrine: { n: 'The Shrine', d: 'An old stone with a hollow the size of a card.' }, forge: { n: 'The Forge', d: 'Still hot. Two cards go in, and something nobody has ever seen comes out.' },
  // up: these are only up there, between the islands in space
  eclip: { both: 1, n: 'The Long Eclipse', d: 'The Moon stands in front of the Sun, and it isn’t moving on. In this light nobody casts a shadow of their own, and two gods fit into one.' },
  blackh: { up: 1, n: 'The Black Hole', d: 'It’s small, it’s round, and it’s always hungry. Whatever goes in pulls at everything around it.' }, wormh: { up: 1, n: 'The Wormhole', d: 'A hole with another sky in it. It isn’t on your map, and neither is where it goes.' }, cometr: { up: 1, n: 'The Punctual Comet', d: 'It goes round and round, and it’s never late. People have tied things to it. They always came back, and they’d grown.' }, vendo: { up: 1, n: 'The Vending Machine', d: 'It floats all by itself. It isn’t plugged in, but the light is on, and it hums.' },
  barter: { up: 1, n: 'The Trading Post', d: 'They have six arms and no idea what faith is. They swap.' }, statio: { up: 1, n: 'The Empty Station', d: 'Everybody’s gone, but the lights are still on. There’s one of everything left, and you can carry one thing.' }, frozen: { up: 1, n: 'The Frozen Astronaut', d: 'He’s been asleep for 300 years, and he’s smiling. There’s something in his hand.' }, newst: { up: 1, n: 'The Newborn Star', d: 'It’s a few minutes old and no bigger than a house. Everything close to it grows.' }
};
// two of them are a rare find: one on a map at most, never at the start, and not on every map. Every road that can go there does
const RARE = ['forge', 'newst'], LIGHTER = .12, TIED = { 4: 10, 8: 21 }, BACK = 3, atHome = (S, p) => !PLACE[p].both && !!PLACE[p].up == spaceAt(S.stage), SWAPS = S => S.rel.filter(k => !Q[k].own?.startsWith?.('leg') && !k.startsWith('lb_') && Q[k].tier);
// cards of other gods that do something in any deck, for the volcano
const SPIT = [...LOOT.filter(k => C[k].tier > 0), ...'cloud dry swap dice midas heave rot hush row floor plan shaky ltwin stackb copyc tidy rainst oak daydr seered wakeup slowm lights'.split(' '), ...Object.keys(C).filter(k => !C[k].own && C[k].tier > 0)], spat = S => SPIT.filter(k => C[k].own ? C[k].own != S.god : !!C[k].sp == upHere(S));
const CURSED = Object.keys(Q).filter(k => Q[k].own == 'sea'), RISK = [0, .15, .3, .4, .5, .6, .7, .8];
function makePlace(S, k) { const been = (S.been || []).slice(-4); k = k || pick(S, Object.keys(PLACE).filter(p => atHome(S, p) && !been.includes(p) && (p != 'ship' || CURSED.some(q => !S.rel.includes(q))))); S.been = [...been, k]; S.phase = 'place'; const P = S.place = { k, n: 0 }; if (PLACE[k].up) OR.late(S, 2); if (k == 'eclip') { P.souls = SO.souls(S); S.eclipsed = 1; } if (k == 'ship') P.rel = shuffle(S, CURSED.filter(q => !S.rel.includes(q))).slice(0, 2); if (k == 'lake') P.see = shuffle(S, S.deck).slice(0, 3).map(c => c.n);
  if (k == 'wormh') P.ways = shuffle(S, Object.keys(CITY).filter(c => CITY[c].space && !CITY[c].boss && !CITY[c].last && !CITY[c].size && !['moonb', 'newcap', S.city, S.going?.c].includes(c) && !(S.seen || []).includes(c))).slice(0, 2).map((c, z) => ({ c, gift: z ? 'whet' : 'faith' })); if (k == 'barter') offers_(S, P); }
// what they'd like to have, and what they'd give for it: three blessings that are at least as good
function offers_(S, P) { const l = shuffle(S, SWAPS(S).filter(k => k != P.want)); P.want = l[0] || null; P.have = null; if (!P.want) return; const t = Q[P.want].tier, o = []; let g = 0; while (o.length < 3 && g++ < 40) for (const k of rels(S, 3)) if (o.length < 3 && !o.includes(k) && Q[k].tier >= t) o.push(k); P.have = o; if (!o.length) P.want = null; }
// what there is to say about a place besides what it is
function placeNote(S) { const P = S.place; if (!P || P.done) return ''; if (P.k == 'barter') return P.want ? `They point at your “${Q[P.want].n}”: ${Q[P.want].d} For that you can have one of these.` : 'They look you up and down. You have nothing they want.'; if (P.k == 'cometr' && S.comet) return `Your ${S.comet.n} faith are still on it. They come back in ${S.comet.at - S.stage} ${S.comet.at - S.stage == 1 ? 'island' : 'islands'}.`; if (P.k == 'blackh' && P.n) return `The next island needs ${Math.round(P.n * LIGHTER * 100)}% less damage already.`; return ''; }
// what can be done here. pick: a card has to be chosen first ('card' or 'two')
function choices(S) { const P = S.place, o = [], go = (n = 'Go on') => o.push({ id: 'go', n }), pay = c => ({ cost: c, off: S.faith < c }); if (!P) return o; if (P.prize) { for (const k of P.prize) o.push({ id: 'prize:' + k, rel: k }); return o; }
  if (P.grow) { const c = S.deck.find(c => c.n == P.grow); for (const w of P.ways) o.push({ id: 'way:' + w, way: w, card: c }); return o; }
  if (P.spit) { for (const id of P.spit) o.push({ id: 'spit:' + id, card: { id, u: 1 } }); return o; }
  if (P.see2) { for (const n of P.see) { const c = S.deck.find(c => c.n == n); if (c) o.push({ id: 'copy:' + n, card: c }); } return o; } if (P.done) { go(); return o; }
  switch (P.k) {
    case 'ship': for (const k of P.rel) o.push({ id: 'buy:' + k, rel: k, ...pay(4) }); go('Sail on'); break;
    case 'lake': o.push({ id: 'look', n: 'Look into the water', d: 'One of your cards is copied. You don’t get to choose which.' }, { id: 'coin', n: 'Throw in a coin', d: 'Choose which of 3 cards is copied.', ...pay(3) }, { id: 'wait', n: 'Wait', d: 'Do nothing for a while.' }); go('Walk on'); break;
    case 'oldv': o.push({ id: 'throw', n: P.n ? 'Throw in another card' : 'Throw in a card', d: 'Three strengthened cards come back up, from any god. You keep one of them.', pick: 'card', ...(P.n ? pay(4) : {}) }); go(); break;
    case 'giant': o.push({ id: 'sneak', n: 'Sneak past', d: 'You find 3 faith in his pocket.' }, { id: 'wake', n: 'Wake him up', d: 'He gives you 8 faith and a blessing of your choice, but the next island needs 35% more damage.' }); break;
    case 'wreck': o.push({ id: 'dig', n: P.n ? 'Dig deeper' : 'Dig', d: P.n ? `The deck creaks. ${Math.round(RISK[Math.min(7, P.n)] * 100)}% that it gives way, and then you lose half of your faith.` : 'The first layer is safe.' }); go(P.n ? 'Leave with what you have' : 'Walk on'); break;
    case 'shrine': o.push({ id: 'give', n: 'Give it a card', d: 'It’s gone for good. The better the card, the better what you get for it.', pick: 'card' }, { id: 'pray', n: 'Pray', d: 'You get 2 faith.' }); go(); break;
    case 'forge': o.push({ id: 'fuse', n: 'Fuse two cards', d: 'Two cards melt into one, and it’s something entirely new. What comes out depends on what you put in.', pick: 'two' }); go(); break;
    case 'blackh': o.push({ id: 'feed', n: P.n ? 'Throw in another card' : 'Throw in a card', d: `It’s gone for good, and the next island needs ${LIGHTER * 100}% less damage${P.n ? ' again' : ''}. Up to 3 cards.`, pick: 'card' }); go('Fly on'); break;
    case 'wormh': P.ways.forEach((w, z) => o.push({ id: 'through:' + z, n: `Come out at ${CITY[w.c].n}`, d: `${CITY[w.c].d} ${w.gift == 'whet' ? 'It strengthens one of your cards.' : 'It leaves you 5 more faith.'}` })); go('Stay on your way'); break;
    case 'eclip': for (const g of P.souls || []) o.push({ id: 'soul:' + g, god: g, n: GOD[g].n, d: SOULS.SOUL[g].d }); go('Stay as you are'); break;
    case 'cometr': if (!S.comet) for (const n in TIED) o.push({ id: 'tie:' + n, n: `Tie on a ${n > 4 ? 'big' : 'small'} bag`, d: `It comes back after ${BACK} islands and brings ${TIED[n]} faith.`, cost: +n, off: S.faith < +n }); o.push({ id: 'tail', n: 'Grab a bit of its tail', d: 'You get 2 faith.' }); go('Fly on'); break;
    case 'vendo': o.push({ id: 'press', n: P.n ? 'Press another button' : 'Press a button', d: 'Something falls out. Nearly always.', ...pay(3) }); if (!P.kicked) o.push({ id: 'kick', n: 'Kick it', d: 'Half of the time two things fall out. Half of the time it breaks.' }); go('Fly on'); break;
    case 'barter': if (P.want) { for (const k of P.have) o.push({ id: 'swap:' + k, rel: k }); if (!P.n) o.push({ id: 'shake', n: 'Shake your head', d: 'They’ll point at something else, but only once.' }); } go('Fly on'); break;
    case 'statio': o.push({ id: 'take:turn', n: 'The spare battery', d: 'You have 1 more turn on the next island.' }, { id: 'take:wrath', n: 'The pot of soup', d: 'You have 3 more wrath in your first turn on the next island.' }, { id: 'take:cards', n: 'The box of games', d: 'You draw 3 more cards in your first turn on the next island.' }); break;
    case 'frozen': o.push({ id: 'thaw', n: 'Thaw him', d: 'He gives you what he’s holding: a fused card, one that somebody made long ago.', ...pay(6) }, { id: 'pockets', n: 'Go through his pockets', d: 'You find 4 faith. He’s still smiling, but less.' }); go('Let him sleep'); break;
    case 'newst': o.push({ id: 'grow', n: 'Hold a card into the light', d: 'It grows right away, in one of two ways. You choose which.', pick: 'card' }); go('Fly on'); break;
  } return o; }
function choose(S, id, a, b) { const P = S.place, [w, x] = id.split(':'), c = a != null ? S.deck.find(c => c.n == a) : null, copy = c => { const k = { ...c, n: S.id++ }; S.deck.push(k); return k; }; if (!P) return null; const opt = choices(S).find(o => o.id == id); if (!opt || opt.off) return null; if (opt.cost) S.faith -= opt.cost;
  switch (w) {
    case 'go': onward(S); return { leave: 1 };
    case 'soul': if (!SO.fuse(S, x)) return null; P.done = 1; return { fused: x, t: '' };
    case 'feed': { if (!c || S.deck.length < 6 || P.n > 2) return null; S.deck = S.deck.filter(q => q != c); P.n++; S.light = P.n; if (P.n > 2) P.done = 1; return { t: [`${C[c.id].n} gets longer, and thinner, and then it’s gone.`, `${C[c.id].n} goes round twice, and in.`, `${C[c.id].n} goes in without a sound. The hole looks full.`][P.n - 1] }; }
    case 'through': { const q = P.ways[+x]; if (!q || !S.going) return null; const R_ = S.route, z = S.stage - (R_?.from ?? 0), n = R_?.rows[z]?.[R_.path[z]]; if (n && n.c == S.going.c) Object.assign(n, { c: q.c, hard: 0, gift: q.gift }); if (S.seen?.length) S.seen[S.seen.length - 1] = q.c; S.going = { c: q.c, hard: 0, gift: q.gift }; onward(S); return { leave: 1 }; }
    case 'tie': S.comet = { n: TIED[x], at: S.stage + BACK }; P.done = 1; return { t: `Off it goes, with a ${x > 4 ? 'big' : 'small'} bag on its tail. It’ll be back after ${BACK} islands, with ${TIED[x]} faith.` };
    case 'tail': S.faith += 2; P.done = 1; return { t: 'It’s cold, and it glitters.', faith: 2 };
    case 'press': case 'kick': {
      if (w == 'kick') { P.kicked = 1; if (rand(S) < .5) { P.done = 1; return { t: 'It falls over, very slowly. The light goes out.', bad: 1 }; } S.faith += 4; }
      const more = w == 'kick' ? ' And 4 faith roll out after it.' : ''; P.n += w == 'press' ? 1 : 0; if (P.n > 3) P.done = 1; const r = rand(S), o = S.deck.filter(c => !c.u), end = P.done ? ' Sold out, says the display.' : '';
      if (r < .34 || r < .6 && !o.length) { const k = cards(S, 3, S.stage + 2)[0], q = { id: k.id, u: 1, n: S.id++ }; S.deck.push(q); return { t: `Clonk. A card in shiny foil.${more}${end}`, card: q }; } if (r < .6) return { t: `Clonk. A tin of polish. One of your cards is strengthened.${more}${end}`, card: strengthen(pick(S, o)) };
      if (r < .8) { S.faith += 6; return { t: `Clonk, clonk, clonk. 6 faith.${more}${end}`, faith: 6 }; } if (r < .93 && !weary(S)) { const k = rels(S, 1)[0]; if (k) { S.rel.push(k); return { t: `CLONK. Something big.${more}${end}`, rel: k }; } } return w == 'kick' ? { t: `Just the 4 faith that were stuck in it.${end}`, faith: 4 } : { t: `It hums a bit louder. Nothing falls out.${end}`, bad: 1 }; }
    case 'swap': { if (!S.rel.includes(P.want) || !P.have.includes(x)) return null; const was = Q[P.want].n; S.rel = S.rel.map(k => k == P.want ? x : k); P.done = 1; return { t: `They shake all of your hands, and theirs. “${was}” is gone.`, rel: x }; }
    case 'shake': P.n = 1; offers_(S, P); return { t: 'They think about it, with three of their arms folded.' };
    case 'take': S.prep = x; P.done = 1; return { t: { turn: 'It’s heavy, and it’s still warm.', wrath: 'It smells of cabbage. It works.', cards: 'Half of the pieces are missing. You take the rest.' }[x] };
    case 'thaw': { const k = pick(S, Object.keys(C).filter(k => C[k].fam && !S.deck.some(q => q.id == k) && isOpen(S, k))); if (!k) return null; const q = { id: k, u: 0, n: S.id++ }; S.deck.push(q); P.done = 1; return { t: '“Is it Tuesday?” he says. He opens his hand, and then he goes looking for his boots.', card: q }; }
    case 'pockets': S.faith += 4; P.done = 1; return { t: 'Four faith and a very old sandwich.', faith: 4 };
    case 'grow': { if (!c) return null; const l = GROW_.offer(S, c); if (!l.length) return null; P.grow = c.n; P.ways = l; return { t: `${C[c.id].n} starts to glow. What will it turn into?` }; }
    case 'way': { const n = P.grow; P.grow = null; P.done = 1; GROW_.growInto(S, S.deck.find(q => q.n == n), x); return { t: 'It’s still a bit too hot to touch.', card: S.deck.find(q => q.n == n), way: x }; }
    case 'prize': S.rel.push(x); P.prize = null; P.done = 1; return { t: `${Q[x].n} is yours. The giant lies down again, but everyone heard him.`, rel: x };
    case 'copy': P.see2 = 0; P.done = 1; return { t: 'Now there are two.', card: copy(S.deck.find(c => c.n == +x)) };
    case 'buy': S.rel.push(x); P.done = 1; return { t: '“No returns,” says the captain.', rel: x };
    case 'look': P.done = 1; return { t: 'The water moves, and something climbs out.', card: copy(pick(S, S.deck)) };
    case 'coin': P.see2 = 1; return { t: 'Three of them look up. Which one?' };
    case 'wait': P.n++; if (P.n == 3) { S.secret = 'luna'; P.done = 1; return { t: 'The reflection in the water gets up and walks towards you.', secret: 'luna' }; } return { t: P.n == 1 ? 'Nothing happens. It’s getting dark.' : 'Still nothing. The moon in the water looks very big tonight.' };
    case 'throw': { if (!c) return null; P.n++; P.in = c.n; if (spat(S).filter(k => k != c.id && !(P.had || []).includes(k)).length < 3) P.had = []; P.spit = shuffle(S, spat(S).filter(k => k != c.id && !(P.had || []).includes(k))).slice(0, 3); P.had = [...P.had || [], ...P.spit]; return { t: `${C[c.id].n} is gone. Three others come up. Which one do you keep?` }; }
    case 'spit': { const q = S.deck.find(c => c.n == P.in); P.spit = null; if (!q) return null; q.id = x; q.u = 1; delete q.p; return { t: 'It’s still warm.', card: q }; }
    case 'sneak': S.faith += 3; P.done = 1; return { t: 'He turns over in his sleep. You’re past.', faith: 3 };
    case 'wake': S.faith += 8; S.angry = 1; P.prize = rels(S, 3); if (!P.prize.length) { P.prize = null; P.done = 1; } return { t: '“WHO,” says the giant. And then: “Oh. You. Take one.”', faith: 8 };
    case 'dig': { const n = P.n++; if (rand(S) < RISK[Math.min(7, n)]) { const l = Math.ceil(S.faith / 2); S.faith -= l; P.done = 1; return { t: l ? `The deck gives way. You climb out without ${l} of your faith.` : 'The deck gives way. You climb out with nothing.', bad: 1 }; }
      if (n == 3) { S.secret = 'cat'; return { t: 'There’s a box. Something soft in the box looks at you, and pushes the box over.', secret: 'cat' }; } if (n % 3 == 0) { S.faith += 4; return { t: 'Under the planks lie 4 faith.', faith: 4 }; } if (n % 3 == 1) { const o = S.deck.filter(c => !c.u); if (o.length) return { t: `An old whetstone. One of your cards is strengthened.${n == 1 ? ' Something below is purring.' : ''}`, card: strengthen(pick(S, o)) }; S.faith += 4; return { t: 'Under the planks lie 4 faith.', faith: 4 }; }
      const k = cards(S, 3, S.stage + 2)[0], q = { id: k.id, u: 1, n: S.id++ }; S.deck.push(q); return { t: `A dry card in a bottle.${n == 2 ? ' The purring is very close now.' : ''}`, card: q }; }
    case 'give': { if (!c || S.deck.length < 6) return null; S.deck = S.deck.filter(q => q != c); P.done = 1; const v = C[c.id].tier + (c.u ? 1 : 0); if (v >= 2) { const r = rels(S, 1)[0]; if (r) { S.rel.push(r); return { t: 'The hollow closes. A blessing lies on the stone.', rel: r }; } } S.faith += 4 + v * 2; return { t: `The hollow closes. ${4 + v * 2} faith lie on the stone.`, faith: 4 + v * 2 }; }
    case 'pray': S.faith += 2; P.done = 1; return { t: 'It’s quiet here. That helps.', faith: 2 };
    case 'fuse': { const k = fuse(S, a, b); if (!k) return null; P.done = 1; return { t: S.secret == 'glitch' ? 'The same card twice. The forge flickers, and for a moment nothing here looks real.' : `Sparks everywhere. Out comes something nobody has ever seen: ${C[k.id].n}.`, card: k, secret: S.secret == 'glitch' ? 'glitch' : null }; }
  } return null; }
// some gods only show up once they've seen something they like. What that is, nobody says
function signs(r, S) {
  const o = [], f = r.ev.filter(e => e.k == 'fall'), at_ = new Set(f.map(e => e.i)), kinds = new Set(f.map(e => e.b)); if ([0, N - 1, NN - N, NN - 1].every(i => at_.has(i))) o.push('pin'); if (kinds.has('mill') && kinds.has('barn')) o.push('cook');
  let n = 1, was = 0; for (let z = 1; z < f.length; z++) { const a = f[z - 1].i, b = f[z].i, d = gap(a, b) == 1 ? b - a : 0; n = d ? d == was || n == 1 ? n + 1 : 2 : 1; was = d; if (n > 5 && !o.includes('rail')) o.push('rail'); }
  for (let z = 3; z < f.length; z++) if ([0, 1, 2].every(q => { const a = f[z - q].i, b = f[z - q - 1].i, x = Math.abs(X(a) - X(b)), y = Math.abs(Y(a) - Y(b)); return x * y == 2; })) { o.push('chess'); break; }
  if (['wood', 'brick', 'steel'].every(m => f.filter(e => B[e.b].m == m).length > 7)) o.push('paint'); if (S && ['resort', 'shelf'].includes(S.city) && f.length > 17) o.push('flake'); { const l = f.findIndex(e => e.b == 'lab'); if (l >= 0 && f.length - l > 13) o.push('germ'); } return o;
}
/* ---- the map: rows of islands, from the next one to the Capital. Every island leads to one or more in the row after it ---- */
// c: the island, x: where it lies from left to right, to: where it leads. p: a strange place on the way there, hard: needs more and leaves a blessing, gift: something extra
const HARD = 1.35, GIFTS = { faith: 5, whet: 1 };
function chart(S, from) {
  const r = { rng: (S.seed | 0) ^ Math.imul(from + 7, 0x9E3779B1) }, end = (Math.floor(from / RUN) + 1) * RUN - 1, rows = [], used = [...(S.seen || []).slice(-6), S.city], places = [], kiln = rand(r) < .7; let up = spaceAt(from), here = k => !!CITY[k].space == up, bs = shuffle(r, Object.keys(CITY).filter(k => CITY[k].boss && here(k))), hards = 0; bs = [...bs.filter(k => !(S.boss || []).includes(k)), ...bs.filter(k => (S.boss || []).includes(k))];
  const pool = st => { const o = shuffle(r, Object.keys(CITY).filter(k => here(k) && !['hamlet', 'capital', 'moonb', 'newcap', S.city].includes(k) && !CITY[k].boss && !CITY[k].last && !(CITY[k].size && st % RUN < 4) && isOpen(S, k))); return [...o.filter(k => !used.includes(k)), ...o.filter(k => used.includes(k)).sort((a, b) => used.indexOf(a) - used.indexOf(b))]; };
  for (let st = from; st <= end; st++) {
    const boss = bossAt(st), n = lastOf(st) || st == RUN ? 1 : boss ? 2 : rand(r) < .72 ? 3 : 2, row = []; let big = 0;
    for (const k of lastOf(st) ? [up ? 'newcap' : 'capital'] : st == RUN ? ['moonb'] : boss ? bs.splice(0, n) : pool(st)) { if (row.length == n) break; if (CITY[k].size && big++) continue; used.push(k); if (boss && bs.length < 4) bs.push(...shuffle(r, Object.keys(CITY).filter(q => CITY[q].boss && here(q) && !bs.includes(q) && q != k))); row.push({ c: k }); }
    row.forEach((q, z) => { q.x = Math.round((row.length > 2 ? [.17, .5, .83] : row.length > 1 ? [.29, .71] : [.5])[z] * 1000 + (rand(r) - .5) * (row.length > 1 ? 70 : 0)) / 1000;
      if (rand(r) < .42) { const o = Object.keys(PLACE).filter(p => !places.slice(-4).includes(p) && !PLACE[p].both && !!PLACE[p].up == up && !row.some(q => q.p == p) && (!RARE.includes(p) || kiln && st % RUN > 3 && !places.includes(p)) && (p != 'cometr' || st % RUN < RUN - 3) && (p != 'ship' || !weary(S)));          // the rare ones: one on a map at most, never at the start, and not on every map
        q.p = pick(r, o); places.push(q.p); }
      if (!boss && !lastOf(st) && st != RUN) { if (st > 2 && !CITY[q.c].size && !row.some(q => q.hard) && hards < 4 && rand(r) < .3) { q.hard = 1; hards++; } else if (rand(r) < .3) q.gift = pick(r, Object.keys(GIFTS)); } });
    rows.push(row); }
  // the roads between two rows never cross, and nobody is left out
  for (let z = 0; z < rows.length - 1; z++) { const a = rows[z], b = rows[z + 1]; a.forEach(q => { q.to = []; }); let m = 0, k = 0; a[0].to.push(0); while (m < a.length - 1 || k < b.length - 1) { const up = m < a.length - 1, on = k < b.length - 1, near = up && on ? a[m + 1].x - b[k].x < b[k + 1].x - a[m].x : up, q = rand(r); if (up && on && q < .28) { m++; k++; } else if (up && (!on || near)) m++; else k++; a[m].to.push(k); } pave(a, b); }
  return { from, rows, path: [] };
}
// what lies straight ahead can always be reached: every island leads to the nearest one in the next row, and is led to by the nearest one before it. These never cross each other, and a road that would cross them goes.
// The rare places are worth a detour, so every road that can go there does
function pave(a, b) {
  const near = (q, l) => l.reduce((m, p, i) => Math.abs(p.x - q.x) < Math.abs(l[m].x - q.x) ? i : m, 0), L = [], cross = ([m, k]) => L.some(([p, q]) => (p - m) * (q - k) < 0), add = (m, k) => { if (!cross([m, k]) && !L.some(([p, q]) => p == m && q == k)) L.push([m, k]); };
  a.forEach((q, m) => add(m, near(q, b))); b.forEach((q, k) => add(near(q, a), k)); a.forEach((q, m) => (q.to || []).forEach(k => add(m, k))); b.forEach((q, k) => { if (RARE.includes(q.p)) a.forEach((_, m) => add(m, k)); });
  a.forEach((q, m) => { q.to = L.filter(l => l[0] == m).map(l => l[1]).sort((x, y) => x - y); });
}
// the map as it is now. Runs from before there was one get theirs here, and maps of space from before it had places of its own get those
const OVER = { ship: 'barter', lake: 'wormh', oldv: 'blackh', giant: 'statio', wreck: 'vendo', shrine: 'cometr', forge: 'newst' };
// the eclipse: once in every run, somewhere on the way. It could be on the Earth, it could be long after. Every road of that row leads through it, so nobody misses it
function eclipse(S) { if (S.soul || S.day || !S.route) return; const { from, rows } = S.route, now = S.phase == 'play' || S.phase == 'place' || S.going ? S.stage + 1 : S.stage; if (S.eclipsed) return; if (S.eclat == null || S.eclat < now) { const a = Math.max(2, now), b = Math.max(a, S.stage < 2 * RUN ? 2 * RUN - 1 : from + rows.length - 1); S.eclat = a + (seedOf((S.seed | 0) + 77 + S.stage) >>> 0) % (b - a + 1); } const row = rows[S.eclat - from]; if (row) row.forEach(q => { q.p = 'eclip'; }); }
function route_(S) { const o = route0(S); eclipse(S); return o; }
function route0(S) { const st = S.phase == 'play' && !(S.day || CITY[S.city].last) ? S.stage + 1 : S.stage, R_ = S.route; if (!R_ || st >= R_.from + R_.rows.length && !due(S, st) || st < R_.from) S.route = chart(S, Math.max(1, st)); else if (spaceAt(R_.from)) for (const row of R_.rows) for (const q of row) if (q.p && !PLACE[q.p].up) q.p = OVER[q.p]; return S.route; }
const roads = S => { const R_ = route_(S), z = S.stage - R_.from, row = R_.rows[z]; return !row ? [] : z && R_.path[z - 1] != null ? R_.rows[z - 1][R_.path[z - 1]].to : row.map((_, k) => k); };
function next(S) { onward(S); }
function onward(S) { if (S.going) return arrive(S); S.place = null; S.phase = 'map'; if (due(S)) { S.map = [finaleOf(S)]; return; } S.map = roads(S).map(k => S.route.rows[S.stage - S.route.from][k].c); }
// off to one of the islands on S.map. If there's a strange place on the way, that comes first
function travel(S, k) { if (S.phase != 'map' || !S.map[k]) return false; if (CITY[S.map[k]].last) { startCity(S, S.map[k]); return true; } const R_ = route_(S), z = S.stage - R_.from, j = roads(S)[k], q = R_.rows[z][j]; R_.path[z] = j; S.seen = [...(S.seen || []).slice(-6), q.c]; S.going = { c: q.c, hard: q.hard || 0, gift: q.gift || null }; if (q.p && (q.p != 'ship' || !weary(S) && CURSED.some(c => !S.rel.includes(c)))) makePlace(S, q.p); else arrive(S); return true; }
function arrive(S) { const g = S.going; S.going = null; S.place = null; S.hard = g.hard; S.extra = g.gift; startCity(S, g.c); }

/* ---- the daily island: one god, one island and one deck for everyone, made from the number of the day alone ---- */
const DAY1 = Date.UTC(2026, 11, 26), dayOf = (d = new Date()) => Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - DAY1) / 864e5) + 1, dateOf = n => new Date(DAY1 + (n - 1) * 864e5);
// spreads neighbouring days far apart
const seedOf = n => { let h = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return h | 0; };
// goes through all of them before one comes back, in a new order every time
const turnOf = (n, l, salt) => { const b = Math.floor((n - 1) / l.length), o = shuffle({ rng: seedOf(b * 1009 + salt) }, l), z = shuffle({ rng: seedOf((b - 1) * 1009 + salt) }, l).at(-1); if (o[0] == z) o.push(o.shift()); return o[(n - 1) % l.length]; };
const NOTDAY = ['early', 'change', 'plate', 'extra', 'salt_', 'crown', 'deviln', 'slow', 'last1', 'overt', 'snow', 'packb', 'compa', 'haggle', 'half_', 'bankh'];
// made up from the number of the day. The days in days.js are written down already, so that new gods, cards and blessings don't change them
function dayMade(n) {
  const r = { rng: seedOf(n * 7 + 3) }, god = turnOf(n, Object.keys(GOD).filter(g => !GOD[g].secret), 11), city = turnOf(n, Object.keys(CITY).filter(c => !CITY[c].last && !CITY[c].space && !['hamlet', 'capital'].includes(c)), 23), size = GOD[god].deck.split(' ').length + 4;
  const own = shuffle(r, GOD[god].learn.split(' ')).slice(0, 2), all = shuffle(r, Object.keys(C).filter(k => !C[k].own && !C[k].sp && C[k].tier > 0 && !(GOD[god].deck + ' ' + GOD[god].own).split(' ').includes(k))).slice(0, 2), up = shuffle(r, [...Array(size).keys()]).slice(0, 4).sort((a, b) => a - b);
  const rel = [shuffle(r, Object.keys(Q).filter(q => Q[q].own == god && !NOTDAY.includes(q)))[0], ...shuffle(r, Object.keys(Q).filter(q => !Q[q].own && Q[q].not != god && !NOTDAY.includes(q))).slice(0, 2)].filter(Boolean); return [god, city, [...own, ...all].join(','), up.join(','), rel.join(',')].join(' ');
}
function daily(n, row) {
  const [god, city, more, up, rel] = (row || dayMade(n)).split(' ').map(q => q.split(',').map(x => WAS[x] || x).join(',')), S = newRun(seedOf(n), 0, god, null, 0, 1); S.day = n; S.stage = 6; S.mix = S.dealt = 0;
  for (const id of more.split(',')) S.deck.push({ id, u: 0, n: S.id++ }); for (const i of up.split(',')) if (S.deck[i]) S.deck[i].u = 1; S.rel = rel.split(','); startCity(S, city); S.turns = 5; S.secret = null; return S;
}
/* ---- looking ahead: what a card would do if it were played now ---- */
// what's different afterwards: which tiles, what's new on them, and if there's anything at all. Counters that every card moves don't count
const BOOK = new Set('tt soul pair gotc ringT ringR plot plot0 foils caught drunk sips faint given gave beats prints trod spins lastp nextc strokes lines dashes n0 newc kindz idz dear swell ruins first_ shored unbrick bricks pail panel casts six t foe seq_ steps moved tithed rng hand disc draw played cityPlays last fear id power paid rage lastKind best bestChain total wrath faith dome score cast swats tilts hugeUsed dids freed top_ kept far backs served'.split(' '));
// what a card only uses up doesn't count as something it did
const USED = ['creas', 'folds', 'foldt', 'lastf', 'loup', 'shat', 'zoom_', 'heli', 'taut', 'casts', 'calm_', 'role_', 'roles', 'pops', 'meat', 'cran', 'mom'];
function news(S, k, c, t0, r) {
  const w = {}, add = (k, n) => { if (n > 0) w[k] = (w[k] || 0) + n; }, touch = [], moved = []; for (let z = r; z; z = z.more) for (const e of z.ev) if (['glide', 'hopto', 'toss'].includes(e.k)) moved.push(e); let into = '';
  c.t.forEach((b, j) => { const a = t0[j]; let d = 0; for (const q in b) if (a[q] !== b[q] && (a[q] || b[q])) { d = 1; break; } if (!d) return; touch.push(j); const n = q => (b[q] || 0) - (a[q] || 0); for (const q of ['wet', 'ice', 'oil', 'honey', 'slab', 'root', 'chg', 'frog', 'flo', 'gho', 'snw', 'vein', 'clot']) if (b[q] && !a[q]) add(q, 1); if (b.pnt && b.pnt != a.pnt) add('pnt', 1); if (n('nest') > 0) add('nest', n('nest')); if (n('tnt') > 0) add('tnt', 1); if (n('volc') > 0) add('volc', 1); if (n('may') > 0) add('may', 1); if (b.b && n('air') > 0) add('air', 1); if (moved.length || !b.b) return; if (a.b) { for (const q of ['tall', 'zzz', 'rot', 'tree', 'guilt', 'sick', 'fang', 'nose']) if (b[q] && !a[q]) add(q, 1); if (n('gold') > 0) add('gold', 1); add('owe', n('owe')); if (a.b != b.b) { into = b.b; } } else add('built', 1); });
  const cost = costOf(S, k), left = S.hand.length - (k.huge ? 0 : 1); add('wr', c.wrath - S.wrath + cost); add('fa', c.faith - S.faith + (C[k.id].f || 0)); add('bees', (c.bees || 0) - (S.bees || 0)); add('cars', (c.cars || 0) - (S.cars || 0)); if (S.line) add('rail', c.line.length - S.line.length); add('bmp', c.t.filter(t => t.bmp).length - t0.filter(t => t.bmp).length); add('men', c.t.filter(t => t.man).length - t0.filter(t => t.man).length); if (S.ball) add('stuck', c.ball.n - S.ball.n); add('voc', c.t.filter(t => t.voc).length - t0.filter(t => t.voc).length); { let n = 0; for (let z = r; z; z = z.more) n += z.ev.filter(e => e.k == 'fall' && e.cl).length; add('cln', n); } if (S.god == 'sam') { const f = (Z, q) => Z.t.filter((t, j) => t.b && t.cut && (!q || !PANR.api.cutNeeds(Z, j))).length; add('cuts', f(c) - f(S)); add('ready', f(c, 1) - f(S, 1)); } add('hoard', (c.hoard || 0) - (S.hoard || 0)); add('mem', (c.mem || 0) - (S.mem || 0)); if (S.plot && !S.plot.done && c.plot?.done) add('foil', 1); if (['scrap'].includes(k.id)) add('ring', c.ring - S.ring); add('arms', (c.arms || []).length - (S.arms || []).length); add('aboard', (c.hold || []).length - (S.hold || []).length); add('rage', S.god == 'fury' ? c.rage - S.rage : 0); if (moved.length) delete w.built;
  let eff = touch.length || c.score != S.score || SP.glassSum(c) != SP.glassSum(S) || c.faith != S.faith || c.wrath != S.wrath - cost || c.hand.length != left || c.hand.some(q => !S.hand.some(p => p.n == q.n && p.id == q.id && p.u == q.u && p.p == q.p && p.free == q.free)) || S.god == 'fury' && c.rage != S.rage; const spent = C[k.id].gun ? ['gun'] : C[k.id].cut || C[k.id].blade ? ['edge', 'zen'] : ['aboard', 'runaw', 'u_rail'].includes(k.id) ? ['coal', 'steam'] : ['shot'].includes(C[k.id].t) || k.id == 'jackp' ? ['plung'] : C[k.id].q ? [] : USED; if (!eff) for (const q in c) if (!BOOK.has(q) && !spent.includes(q) && JSON.stringify(c[q]) != JSON.stringify(S[q])) { eff = 1; break; }
  const dishes = []; for (let z = r; z; z = z.more) for (const e of z.ev) if (e.k == 'served' && !dishes.includes(e.d)) dishes.push(e.d);
  const path = []; for (let z = r; z; z = z.more) { const by = {}; for (const e of z.ev.filter(e => e.k == 'pball').sort((a, b) => a.t - b.t)) { if (e.start || !by[e.id]) path.push(by[e.id] = []); by[e.id].push([e.x, e.y]); } }
  return { touch, w, into, dishes, path, rep: S.god == 'clock' && (c.firsts || []).length > (S.firsts || []).length, eff: !!eff, block: r.ev.filter(e => e.k == 'block').map(e => e.i) };
}
// Chance stays chance: it tries the card with dice of its own, never the ones the game will roll. Same result each time means it's certain.
function once(S, k, i, z) {
  const c = JSON.parse(JSON.stringify(S)), dice = c.rng = 40503 * (z + 1) | 0; if (c.foe) c.foe.peek = 1; if (c.mist) c.t.forEach((t, j) => { if (c.mist[j]) { t.b = null; t.hp = 0; t.tree = 0; t.def = null; } });          // what's under the mist can't be known
  PANR.HIDE[S.god]?.(c, k); const was = c.t.map(t => t.b && t.hp), t0 = c.t.map(t => ({ ...t })), r = play(c, k.n, i); if (!r) return null; const new_ = news(S, k, c, t0, r); const all_ = []; for (let z = r; z; z = z.more) all_.push(z); const ev = all_.flatMap(z => z.ev), down = [...new Set(ev.filter(e => e.k == 'fall').map(e => e.i))].sort((a, b) => a - b);
  return { ...new_, sheath: S.god == 'sam' && PANR.api.waiting(c) ? PANR.api.sheathGain(c) : null, faint: !!c.faint, stops: !!c.still && !S.still, dice: c.rng != dice, clean: ev.filter(e => e.k == 'fall' && e.cl).map(e => e.i), lab: ev.some(e => e.k == 'lab'), fell: all_.reduce((a, z) => a + z.fell, 0), gain: c.score - S.score, down, hurt: ev.some(e => ['glide', 'hopto'].includes(e.k)) ? new Set(ev.filter(e => e.k == 'crack' && c.t[e.i].b).map(e => e.i)).size : c.t.filter((t, j) => t.b && was[j] && t.hp < was[j]).length, glass: SP.glassSum(S) - SP.glassSum(c), any: ev.some(e => ['hit', 'zap', 'fire', 'boom'].includes(e.k)), joins: ev.filter(e => e.join).length, rows: ev.reduce((a, e) => a + (e.k == 'lines' ? e.n : 0), 0), roots: ev.filter(e => e.k == 'root').length, fists: ev.filter(e => e.k == 'fist').length, slabs: ev.filter(e => e.k == 'stone').length };
}
function foresee(S, k, i) {
  if (!canPlay(S, k)) return null; let o; try { o = [once(S, k, i, 0)]; if (!o[0]) return null; } catch { return null; } const key = r => [r.fell, r.gain, r.hurt, r.down].join(); if (o[0].dice) for (let z = 1; z < (o[0].lab || S.asc ? 30 : 10); z++) o.push(once(S, k, i, z)); const chance = o.some(r => key(r) != key(o[0]));
  const min = f => Math.min(...o.map(f)), max = f => Math.max(...o.map(f)), sure = o[0].down.filter(j => o.every(r => r.down.includes(j))), maybe = [...new Set(o.flatMap(r => r.down))].filter(j => !sure.includes(j));
  return { chance, lo: min(r => r.fell), hi: max(r => r.fell), gain: o.reduce((a, r) => a + r.gain, 0) / o.length, least: min(r => r.gain), most: max(r => r.gain), hurt: max(r => r.hurt), clean: sure.filter(j => o.every(r => r.clean.includes(j))), glass: max(r => r.glass), any: o.some(r => r.any), joins: max(r => r.joins), rows: max(r => r.rows), roots: max(r => r.roots), fists: [min(r => r.fists), max(r => r.fists)], slabs: max(r => r.slabs), path: o[0].path, dishes: [...new Set(o.flatMap(r => r.dishes))], sure, maybe, blind: !!S.mist && S.mist.some(Boolean) || !!PANR.BLIND[k.id]?.(S), sheath: o[0].sheath, faint: o.every(r => r.faint), stops: o.every(r => r.stops), dud: o.every(r => !r.eff), rep: o[0].rep, block: o[0].block.includes(i), touch: o[0].touch.filter(j => o.every(r => r.touch.includes(j))), may: [...new Set(o.flatMap(r => r.touch))], into: o.every(r => r.into == o[0].into) ? o[0].into : '', w: Object.fromEntries([...new Set(o.flatMap(r => Object.keys(r.w)))].map(q => [q, [min(r => r.w[q] || 0), max(r => r.w[q] || 0)]])) };
}
const leads = (S, j) => S.t[j].wet || S.t[j].b && B[S.t[j].b].m == 'steel';
// runs from before the Idol and the Choir were remade: their old cards turn into new ones
const WAS = { proces: 'smite', alms: 'lcrowd', offer: 'accuse', tithe: 'zeal', pilgri: 'lrich', relic: 'judgem', mirac: 'lwood', revel: 'sinc' };
// cards that were fused when that still meant doing both things turn into the new ones
const melt = o => { if (Array.isArray(o)) o.forEach(melt); else if (o && typeof o == 'object') { if (o.f && typeof o.f == 'object' && C[o.id] && C[o.f.id]) { o.id = fusOf(o.id, o.f.id); o.u = o.u && o.f.u ? 1 : 0; delete o.f; delete o.p; } Object.values(o).forEach(melt); } return o; };
// endless runs from before the harbour came back: it's due after the next 12, and the temple has nothing left to sell
const lapped = S => {
  if (S.v < 4) { if (S.endless && S.laps == null) S.laps = Math.floor(S.stage / RUN); if (weary(S)) { if (S.shop) S.shop.rel = []; for (const q of (S.route?.rows || []).flat()) if (q.p == 'ship') delete q.p; } }
  if (S.v < 5 && CITY[S.city]?.last && S.phase == 'play') { S.turns += 10 - (S.city == 'last3' ? 5 : 4); S.turn += 2 * (CITY[S.city].last - 1); }          // the parts of the last island used to have turns of their own
  if (S.v < 6 && S.route) { const { rows, path } = S.route; for (let z = 0; z < rows.length - 1; z++) if (path[z + 1] == null) pave(rows[z], rows[z + 1]); if (S.phase == 'map' && !S.going && S.map?.[0] != 'last1') onward(S); }          // maps from before islands straight ahead could always be reached
  if (S.v < 7 && S.phase == 'play' && S.t) { const n = N; size(Math.round(Math.sqrt(S.t.length))); PANR.api.arrive(S); PANR.api.makeRoom(S); size(n); }          // the Samurai didn't use to stand on the island, and the Breeder's monsters stood in the houses
  if (S.v < 8 && laps(S) && S.route) { const { from, rows, path } = S.route; if (spaceAt(from)) { S.route = null; if (S.phase == 'map' && !S.going && !CITY[S.map?.[0]]?.last) onward(S); } }          // round 2 used to be on Earth
  if (S.v < 9) { if (S.stage >= RUN && S.lead == null && spaceAt(S.stage)) S.lead = 22; if (S.t) for (const t of S.t) t.plt = t.plt || 0; }          // in space you didn't use to be after the Ark
  S.v = 9; return S; };          // (the eclipse finds its own place on maps that are older than it: eclipse())
function renew(S) { if (!S) return S; if (S.v > 2) return lapped(S); if (S.v > 1) return lapped(melt(S)); const go = o => { if (Array.isArray(o)) return o.map(x => typeof x == 'string' && WAS[x] ? WAS[x] : go(x)); if (!o || typeof o != 'object') return o; const r = {}; for (const k in o) r[k] = k == 'id' && WAS[o[k]] ? WAS[o[k]] : go(o[k]); return r; }; S = go(S); S.v = 2; S.laws = S.laws || []; S.rage = 0;
  if (S.god == 'choir') { let n = { toll: ['alto', 'sopr'], refr: ['singc', 'singc'] }; const swap = {}; for (const c of S.deck) if (n[c.id]?.length) swap[c.n] = n[c.id].shift(); for (const l of [S.deck, S.hand, S.draw, S.disc]) for (const c of l || []) if (swap[c.n]) c.id = swap[c.n]; } return lapped(melt(S)); }
// what the ray would do if the turn ended now
function rayGain(S, add = 0) { const c = JSON.parse(JSON.stringify(S)), s0 = c.score; if (c.foe) c.foe.peek = 1; const L = [], w0 = c.t.filter(t => t.b).length; PANR.END.sun(c, (id, i, set) => { const w = mk(c); w.chain = w.from = chainStart(c); set(w); settle(w); L.push(close(c, w, { id }, i)); }); return { fell: L.reduce((a, r) => a + r.fell, 0), gain: c.score - s0, down: L.flatMap(r => r.ev.filter(e => e.k == 'fall').map(e => e.i)) }; }
const SP = SPACE.rules({ get N() { return N; }, get NN() { return NN; }, get MID() { return MID; }, N8: i => N8[i], B, CITY, X, Y, at, D4, NEAR, UNIQ, later, say, fall, DO, lift, put, pick, shuffle, rand, raise, weigh, gap, square, towards, solid, taken, lit, safe, covered, foeUp, boom, seedOf, laps, kept: (S, i) => PANR.api.kept_(S, i), low: S => TW.pw(S, 'lowg'), regrown: (S, i) => TW.regrown(S, i) });
const OR = ORB.rules({ get N() { return N; }, get NN() { return NN; }, get MID() { return MID; }, B, CITY, X, Y, at, D4, UNIQ, later, say, DO, SP, pick, shuffle, rand, raise, weigh, gap, square, towards, solid, taken, lift, covered, dear, nearest, slant, bands, pull, kept: (S, i) => PANR.api.kept_(S, i), regrown: (S, i) => TW.regrown(S, i) }); Object.assign(PANR.ACT, OR.ACT); Object.assign(PANR.AIM, OR.AIM);
const SO = SOULS.rules({ get N() { return N; }, get NN() { return NN; }, get MID() { return MID; }, N8: i => N8[i], GOD, PAIR, pairs: () => PAIR_, CITY, B, C, X, Y, at, D4, UNIQ, LOOT, NEAR, ONCE, later, say, DO, pick, shuffle, rand, raise, gap, square, towards, solid, taken, covered, dear, nearest, pull, edge: edgeDir, kept: (S, i) => PANR.api.kept_(S, i), roofsFrom: (S, a) => PANR.api.roofsFrom(S, a) }), PAIR_ = {}; Object.assign(PANR.ACT, SO.ACT); Object.assign(PANR.AIM, SO.AIM);
const PR = PAIRS.rules({ get N() { return N; }, get NN() { return NN; }, get MID() { return MID; }, N8: i => N8[i], B, C, X, Y, at, D4, UNIQ, later, say, DO, pick, shuffle, rand, gap, square, towards, solid, taken, covered, dear, nearest, pull, edge: edgeDir, so: SO.so, men, prize, lava, route, ashore, homeNest, flock, revolver, shine: PANR.api.shine, heat: S => PANR.api.heatOf(S) }); Object.assign(PAIR_, PR.H); Object.assign(PANR.ACT, PR.ACT); Object.assign(PANR.AIM, PR.AIM);
const TW = TWINS.rules({ get N() { return N; }, get NN() { return NN; }, get NB() { return NB; }, X, Y, NEAR, later, say, DO, shuffle, rand, pick, covered, solid, lit, safe, UNIQ, B, C, Q, ONCE, needsTile, fromHere, upHere });
const GROW_ = require('./grow.js')({ C, shuffle, pullDry, seedOf, ONCE, cost0, isAgain });
const API = { ...PANR.api, SOUL: SOULS.SOUL, PAIR, PAIRUP, godName: SO.nameOf, touchOf: SO.touchOf, pairOf: SO.pairOf, fuseGods: SO.fuse, bring: SO.bring, soulsFor: SO.souls, lateOf: SO.lateOf, nounOf: SO.nounOf, orbOf: OR.ringOf, ringReady: OR.ringReady, plotAt: OR.plotAt, PLOT: ORB.PLOT, MOSTRING: ORB.MOST, AHEAD: ORB.AHEAD, daysOf: OR.days, chaseOf: OR.chase, scheme: OR.scheme, upHere, bless, placeNote, RARE, seedOf, FULL, GOAL2, ARKGOAL, spaceAt, finaleOf, visits, glassHp: SP.glassHp, domed: SP.domed, under: SP.under, inSpace: S => !!CITY[S.city]?.space, WAYS: GROW_.WAYS, GROWAT: GROW_.AT, TWINS: TWINS.Q, twinText: TW.textOf, twinPw: TW.pw, twinMissing: TW.missing, darkOn: TW.darkOn, season: TW.season, SEASONS: TW.SEASONS, lapLeft: TW.lapLeft, twinSettle: TW.settle, grows: GROW_.grows, growsBy: GROW_.soft, growNext: GROW_.next, growOffer: GROW_.offer, sprouting: GROW_.sprouting, growInto: GROW_.growInto, hotOf, charged, isAgain, OLDQ, OLDQ7, OLDQ8, feats: PANR.feats, clears: PANR.clears, rayGain, bulletOf, fired, flightOf, cutOn, laps, due, numberOf, weary, cityOf, about, rocketHp, FAM, FAMS, famOf, fusOf, men, movesOf, pieceFor, walkOf, prize, patchOf, mixed, force, ballHit, wideB, packed, sick, symp, jumps, freeNear, renew, WAS, LAW, LAWS, breaks, sins, roomFor, singers, ringOf, busiest, layAt, layable, turnsOf, pieceOn, LINEUP, lineUp, LESS, LEGQ, GREAT, great, ASC, dear, lures, ringsIn, rung, lit, beamOn, size, sizeUp, get N() { return N; }, get NN() { return NN; }, get MID() { return MID; }, get NB() { return NB; }, get N8() { return N8; }, signs, daily, dayMade, rails, ring_, shotAt, lane, dishOf, taken, dayOf, dateOf, wayOf, dud, scootDir, PLACE, choices, choose, onward, riseOn, fusable, fuse, strengthen, hugeOf, hugeReady, FULLP, foeUp, locked, edgeDir, rowTo, UNIQ, LASTGOAL, HARD, chart, route_, roads, travel, makePlace, spread, swallowed, gapsOf, fits, sideOf, sizeOf, CHEAPER, ashore, route, coast, kindOf, tricks, LOOT, strong, beside, cutOff, crawl, foresee, needs, high_, bestWay, topple, GIFT, gifts, giftAt, MEAL, LEVELS, levelOf, PERKS, PERKAT, learnt, learnAt, flock, flight, BASIC, QUEST, FREEUP, power, solid, nearest, towards, gap, square, around, path, safe, mine, GOD, TRACK, need, NEW, opened, isOpen, covered, RUN, goalAt, bossAt, goOn, burns, leads, D4, X, Y, B, C, Q, DEF, CITY, GOAL, rand, newRun, startCity, play, run, aim, needsTile, canPlay, costOf, endTurn, win, won, take, stock, pay, priceOf, altarCost, raiseAltar, ALTAR, SPIT, spat, fullOf, hugeLeft, next, rels, cards, RCOST, CCOST };
// whatever looks at an island first makes sure the size is right
{ const f = API.feats; API.feats = (r, S) => { sizeUp(S); return f(r, S); }; }
for (const k of 'flightOf cutOn ringsIn rung lit rails ring_ shotAt taken wayOf dud scootDir hugeReady foeUp locked breaks sins singers busiest men movesOf pieceFor walkOf patchOf sick freeNear spread swallowed gapsOf fits sideOf ashore route coast beside cutOff foresee high_ bestWay topple flight nearest safe rayOf raysOf flip heartTo movable pathTo giveUp court veins feedOf lineOf mirrorAt shoreT rayGain covered burns leads play run aim needsTile canPlay costOf endTurn solid flock power won'.split(' ')) { const f = API[k]; API[k] = (S, ...a) => { sizeUp(S); return f(S, ...a); }; }
if (typeof module != 'undefined') module.exports = API;
