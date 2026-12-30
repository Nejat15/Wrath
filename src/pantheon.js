// Fifteen more gods: what they are, what their cards do, and what the island remembers for them. Nothing here draws. rules.js hands over its tools (Z)
// and mixes all of this into its own tables, so that every other part of the game sees one list of gods
const G = {};          // one entry for every god
const god = (id, o) => { G[id] = o; };
const T_ = (o, tint, own) => { for (const k in o) Object.assign(o[k], { own, tint: o[k].tint || tint }); return o; };

/* ---- the Sun: mirrors on the roofs, and one ray that runs through all of them after every turn ---- */
god('sun', {
  n: 'The Sun', d: 'After every turn a ray of light runs over the island and hits all in its way for 1. Every mirror turns it and makes it 1 hotter. Tap a mirror to flip it, as often as you like.', fam: 's',
  deck: 'mirro mirro mirro mirro sray sray burng burng lens_ dazzl', learn: 'dawn_ prism solar noonr flarz',
  cards: T_({
    mirro: { n: 'Mirror', c: 0, t: 'tile', el: 'light', q: 1, tier: 0, d: u => `Puts a mirror on a roof.${u ? ' Draw 1.' : ' Tap it later to flip it.'}` },
    sray:  { n: 'Sunbeam', c: 1, t: 'none', el: 'light', tier: 0, d: u => `Your ray runs right now${u ? ', 1 hotter' : ''}.` },
    burng: { n: 'Burning glass', c: 1, t: 'tile', el: 'fire', tier: 0, d: u => `Hits a building for ${u ? 3 : 2} and sets it on fire.` },
    lens_: { n: 'Lens', c: 0, t: 'tile', el: 'light', q: 1, tier: 0, d: u => `Goes on a roof. The ray leaves it ${u ? 3 : 2} hotter.` },
    dazzl: { n: 'Dazzle', c: 1, t: 'none', el: 'light', tier: 0, d: u => `Hits everything next to a mirror for ${u ? 2 : 1}.` },
    dawn_: { n: 'New dawn', c: 0, t: 'tile', el: 'light', q: 1, tier: 1, d: u => `From now on, the ray comes in over the edge closest to this tile. Draw ${u ? 2 : 1}.` },
    prism: { n: 'Prism', c: 1, t: 'tile', el: 'light', q: 1, tier: 1, d: u => `Goes on a roof and splits the ray in three.${u ? ' Costs nothing.' : ''}` },
    solar: { n: 'Solar panel', c: 1, t: 'tile', el: 'light', q: 1, tier: 2, d: u => `When the ray passes here, you get 1 wrath next turn.${u ? ' Costs nothing.' : ''}` },
    noonr: { n: 'Long summer', c: 2, t: 'none', el: 'light', q: 1, tier: 2, d: u => `After this turn, the ray runs ${u ? 3 : 2} more times.` },
    flarz: { n: 'Solar flare', c: 3, t: 'none', el: 'light', tier: 3, d: u => `Every mirror sends a ray in all 4 directions.${u ? ' Costs 2.' : ''}` }
  }, '#f2b632', 'sun'),
  free: 'prism solar', less: 'flarz',
  rel: { polis: { n: 'Polished', tier: 2, d: 'Rays start their chains 2 higher for every mirror they touch.' }, daybr: { n: 'Daybreak', tier: 2, d: 'After your first turn on every island, the ray runs twice.' }, coron: { n: 'Corona', tier: 3, d: 'The ray also hits what’s right beside its way for 1.' } },
  lb: ['Second sun', 'A second ray comes in from the opposite side.'], lc: ['Burning sky', 2, 'none', 'light', u => `The ray runs ${u ? 4 : 3} times in a row.`],
  u: ['Burning focus', 'none', 'All the light on one spot. The priciest building and the 24 tiles around it are hit for 3 and catch fire.'], v: ['Broad daylight', 'A ray runs through every single row, and turns at every mirror.'],
  asc: 'At the edge of the island the ray turns around once, 1 hotter, and runs all the way back.',
  perks: [{ d: 'Every island starts with 2 mirrors in the way of the ray.' }, { d: 'Two Mirrors start strengthened.', up: 'mirro mirro' }, { d: 'Your ray starts 1 hotter.' }],
  quest: { k: 'beam_', n: 8, d: 'As straight as light: with one card, bring down 4 or more buildings that all stand in one line, and nothing else. 8 times.' }
});

/* ---- the Visitor: takes buildings on board, and throws them back down ---- */
god('ufo', {
  n: 'The Visitor', d: 'Takes buildings on board and drops them on others. Wood hits for 2, brick for 3, steel for 4, and the 8 tiles around it for 1. There’s room for 4, and they stay on board from island to island.', fam: 'v',
  deck: 'beamu beamu beamu beamu dropb dropb dropb grabb cowup fuelu', learn: 'abduc cropc unloa clonu mothr',
  cards: T_({
    beamu: { n: 'Beam up', c: 0, t: 'tile', el: 'pull', q: 1, tier: 0, d: u => `Takes a building on board${u ? ', and the best one next to it' : ''}. Draw 1.` },
    dropb: { n: 'Drop', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => u ? 'Drops what came on board last, or a cow. Hits around it for 2.' : 'Drops what came on board last. With nothing on board, it’s a cow.' },
    grabb: { n: 'Tractor beam', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => `A building falls, and hits the ${u ? '8 around' : '4 next to'} it for its weight.` },
    cowup: { n: 'Cow', c: 0, t: 'none', el: '', tier: 0, d: u => `A cow comes on board. She weighs 1 and starts the chain 3 higher. Draw ${u ? 2 : 1}.` },
    fuelu: { n: 'Fuel', c: 0, t: 'none', el: '', tier: 0, d: u => `Burns what came on board last. 1 wrath, or 2 for steel${u ? ' and brick' : ''}.` },
    abduc: { n: 'Group trip', c: 1, t: 'tile', el: 'pull', q: 1, tier: 1, d: u => `Takes up to ${u ? 5 : 3} buildings on board: this one and those next to it.` },
    cropc: { n: 'Crop circle', c: 1, t: 'nine', el: 'hit', tier: 1, d: u => `Hits 8 tiles around here for ${u ? 2 : 1}, and 1 harder for every 3 things on board.` },
    unloa: { n: 'Unload', c: 2, t: 'tile', el: 'hit', tier: 2, d: u => `Drops everything on board: here first, then on whatever’s closest.${u ? ' Costs 1.' : ''}` },
    clonu: { n: 'Copy', c: 1, t: 'none', el: '', tier: 2, d: u => `Doubles what came on board last.${u ? ' Costs nothing.' : ''}` },
    mothr: { n: 'Mothership', c: 3, t: 'none', el: 'hit', tier: 3, d: u => `Takes the ${u ? 8 : 6} cheapest buildings and drops them on the priciest.` }
  }, '#3fbf9a', 'ufo'),
  free: 'clonu', cheap: 'unloa',
  rel: { cargo: { n: 'Cargo bay', tier: 2, d: '3 more things fit on board.' }, bulky: { n: 'Heavy load', tier: 2, d: 'What you drop hits 1 harder for every 2 things still on board.' }, souve: { n: 'Souvenirs', tier: 3, d: 'After every island, you get 1 faith for each thing on board.' } },
  lb: ['The fleet', 'A second saucer drops a copy of everything you drop on a random building.'], lc: ['Invasion', 2, 'none', 'hit', u => `Drops everything on board on random buildings, ${u ? 'three times' : 'twice'}.`],
  u: ['Abduction', 'none', 'The 10 cheapest buildings go on board at once, and come straight back down on the rest.'], v: ['We come in peace', '9 buildings are lifted up and let go, one after the other. Each breaks, and hits the 4 next to it for 1.'],
  asc: 'There’s no end to the room on board, and what you drop hits the tiles around it 1 harder.',
  perks: [{ d: 'Every island starts with 2 cows on board.' }, { d: 'Two Beam ups start strengthened.', up: 'beamu beamu' }, { d: 'What you drop hits 1 harder.' }],
  quest: { k: 'circle', n: 2, d: 'Leave a crop circle: with one card, bring down all 8 buildings around one that stays standing. Twice.' }
});

/* ---- the Angler: casts from the shore, reels buildings in, and now and then something else ---- */
god('fish', {
  n: 'The Angler', d: 'Stands on the near shore. What he hooks is dragged down to the sea, and hits everything in its way for 2. Sometimes he pulls something else out of the water.', fam: 'w',
  deck: 'castl castl castl castl fishi fishi wormb wormb harpo flyfi', learn: 'strol netca feedf trawl leviat',
  cards: T_({
    castl: { n: 'Cast', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => `Hooks a building and reels it into the sea. Hits everything in its way for ${u ? 3 : 2}.` },
    fishi: { n: 'Go fishing', c: 0, t: 'none', el: '', tier: 0, d: u => `${u ? 'Two things' : 'Something'} from the sea ${u ? 'come' : 'comes'} into your hand: free, and gone after this turn.` },
    wormb: { n: 'Fat worm', c: 0, t: 'none', el: '', q: 1, tier: 0, d: u => `The next thing you pull out of the sea is a big one. Draw ${u ? 2 : 1}.` },
    harpo: { n: 'Harpoon', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => `Hits a building for ${u ? 6 : 4}, and the one behind it for 2.` },
    flyfi: { n: 'Fly fishing', c: 1, t: 'none', el: 'hit', tier: 0, d: u => `Pulls the ${u ? 5 : 3} priciest buildings by the water straight into it.` },
    strol: { n: 'Strong line', c: 0, t: 'none', el: '', q: 1, tier: 1, d: u => `Your next cast hits ${u ? 3 : 2} harder.` },
    netca: { n: 'Net', c: 2, t: 'nine', el: 'hit', tier: 1, d: u => `Reels in everything on 9 tiles, and hits what’s in the way for 1.${u ? ' Costs 1.' : ''}` },
    feedf: { n: 'Feeding frenzy', c: 1, t: 'none', el: '', tier: 2, d: u => `${u ? 4 : 3} things from the sea come into your hand.` },
    trawl: { n: 'Trawler', c: 2, t: 'none', el: 'hit', tier: 2, d: u => `Hits everything by the water for ${u ? 3 : 2}.` },
    leviat: { n: 'The big one', c: 3, t: 'none', el: 'hit', tier: 3, d: u => `Reels in the farthest building of every column. Hits only for 1.${u ? ' Costs 2.' : ''}` }
  }, '#2f8fb8', 'fish'),
  // what comes out of the sea. They're in no deck and on no offer
  extra: {
    cboot:  { own: 'catch', n: 'Old boot', c: 0, t: 'tile', el: 'hit', tint: '#2f8fb8', tier: 8, d: u => `Hits a building for ${u ? 4 : 3}.` },
    cpuff:  { own: 'catch', n: 'Pufferfish', c: 0, t: 'nine', el: 'hit', tint: '#2f8fb8', tier: 8, d: u => `Pops. Hits 9 tiles for ${u ? 2 : 1}.` },
    csword: { own: 'catch', n: 'Swordfish', c: 0, t: 'tile', el: 'hit', tint: '#2f8fb8', tier: 8, d: u => `Goes right through a whole row for ${u ? 3 : 2}.` },
    cchest: { own: 'catch', n: 'Treasure chest', c: 0, t: 'none', el: '', tint: '#2f8fb8', tier: 8, d: u => `${u ? 3 : 2} faith and 1 wrath.` },
    cshark: { own: 'catch', n: 'Shark', c: 0, t: 'none', el: 'beast', tint: '#2f8fb8', tier: 8, d: u => `Eats the ${u ? 6 : 4} priciest buildings by the water, however tough they are.` },
    cwhale: { own: 'catch', n: 'Beached whale', c: 0, t: 'nine', el: 'hit', tint: '#2f8fb8', tier: 8, d: u => `Lands on 9 tiles and hits them for ${u ? 5 : 4}.` }
  },
  cheap: 'netca', less: 'leviat',
  rel: { golho: { n: 'Golden hook', tier: 2, d: 'What you reel into the sea is worth twice as much.' }, tackb: { n: 'Tackle box', tier: 2, d: 'What you pull out of the sea stays in your hand until you play it.' }, goods: { n: 'A good spot', tier: 3, d: 'Every 3rd cast also pulls something out of the sea.' } },
  lb: ['Double hook', 'Every cast also hooks the next building behind it.'], lc: ['Catch of the year', 1, 'none', '', u => `Puts ${u ? 3 : 2} of the biggest catches into your hand.`],
  u: ['Full net', 'none', 'The 10 priciest buildings by the water are pulled in, and what stood behind them is hit for 2.'], v: ['Shark season', '9 sharks jump out of the sea. Every one of them eats a building, however tough.'],
  asc: 'Every turn starts with something big from the sea in your hand.',
  perks: [{ d: 'Every island starts with something from the sea in your hand.' }, { d: 'Two Casts start strengthened.', up: 'castl castl' }, { d: 'Your casts hit 1 harder.' }],
  quest: { k: 'coast', n: 2, d: 'Fish the shore empty: leave nothing standing by the water while at least 6 buildings further in still stand. On 2 islands.' }
});

const PARTS = [require('./pantheon2.js'), require('./pantheon3.js'), require('./samurai.js'), require('./remade.js'), require('./blood.js')]; for (const p of PARTS) p.defs(god, T_);

/* ---- what every god wants before it joins you. It says something about who they are, and it takes some doing ---- */
const QUESTS = {
  grave: { k: 'grave_', n: 7, d: 'Dig the same grave 7 times: on one island, bring something down on the very same spot 7 times.' },
  choir: { k: 'uni', n: 4, d: 'Sing in unison: play the same card 4 times in one turn.' },
  gale:  { k: 'windf', n: 100, d: 'Blow down 100 buildings with wind.' },
  trick: { k: 'mixk', n: 5, d: 'Play 5 different kinds of cards in one turn, like fire, ice, lightning, water and a blow.' },
  hive:  { k: 'small', n: 10, d: 'Tiny stings: destroy 10 islands in one run on which no card cost you more than 1.' },
  beast: { k: 'zoo', n: 25, d: 'Break open 25 zoos. The Festival city and the Jungle have them.' },
  mount: { k: 'hill', n: 500, d: 'Bring down 500 buildings that stand on a hill.' },
  void:  { k: 'swept', n: 5, d: 'Leave nothing at all standing on 5 islands in one run.' },
  debt:  { k: 'faith', n: 75, d: 'Save up 75 faith. Not spending it is the hard part.' },
  arch:  { k: 'dom', n: 15, d: 'Topple 15 tall buildings in one chain.' },
  mirr:  { k: 'refl', n: 3, d: 'Make a perfect reflection: with one card, bring down 4 or more buildings that mirror each other exactly. A straight line doesn’t count. 3 times.' },
  fury:  { k: 'cards', n: 10, d: 'Play 10 cards in one turn.' },
  idol:  { k: 'rels', n: 14, d: 'Carry 14 blessings at once.' },
  sleep: { k: 'dream', n: 10, d: 'Win in your sleep: destroy 10 islands that only fall apart after you’ve ended your turn.' },
  clock: { k: 'lastt', n: 5, d: 'Destroy 5 islands in one run in the very last turn, just before the rocket goes.' },
  snake: { k: 'chain', n: 120, d: 'Reach a ×120 chain, as long as a serpent.' },
  mason: { k: 'bricks', n: 12, d: 'Brick by brick: on one island, bring down 12 brick buildings before anything of wood or steel falls.' },
  kid:   { k: 'lvl', n: 6, d: 'Help somebody grow up: get a god to level 6.' },
  root:  { k: 'green', n: 5, d: 'Destroy 5 islands without harming a single tree on them.' },
  fate:  { k: 'sevens', n: 7, d: 'Bring down exactly 7 buildings with a card, 7 times in one run.' },
  gun:   { k: 'six', n: 18, d: 'Empty three whole cylinders: 18 cards in a row that bring something down. One that doesn’t starts you over.' },
  sam:   { k: 'duels', n: 3, d: 'One stroke is enough: destroy 3 boss islands with a single card each.' }
};

module.exports = { G, QUESTS, rules };
function rules(Z) {
  const { X, Y, at, D4, B, C, UNIQ, later, say, fall, DO, lift, put, pick, shuffle, rand, covered, solid, sizeOf, dear, nearest, gap, square, towards, pullDry, tile, perk, mk, settle, stuck, NB, N8, run } = Z;
  const all = (S, f) => S.t.map((_, j) => j).filter(j => f(S.t[j], j)), has = (S, k) => S.rel.includes(k), is = (S, g) => S.god == g, shoreT = (S, j) => !S.t[j].sea && NB(j).some(m => m < 0 || S.t[m].sea), rich = S => (a, b) => B[S.t[b].b].v * sizeOf(S.t[b]) - B[S.t[a].b].v * sizeOf(S.t[a]) || a - b, open_ = (S, j) => S.t[j].b && !covered(S, j) && !UNIQ.has(S.t[j].b);
  const AIM = {}, ACT = {}, START = {}, DEAL = {}, END = {}, WHY = {}, WON = {}, COST = {}, HIDE = {}, FELL = {}, LEAVE = {}, OFFER = {}, TAKE = {}, KEEPS = [], DUD = {}, BLIND = {}, api = {};
  // something that has already left its tile falls somewhere: it still counts, and is worth what it was worth
  function crashes(w, i, o, kind = 'blow') { const S = w.S, was = S.t[i]; S.t[i] = { ...tile(), h: was.h, sea: 0 }; put(S, i, o); fall(w, i, -1, kind, 1); S.t[i] = was; }

  const H = { all, has, is, shoreT, rich, open_, crashes, AIM, ACT, START, DEAL, END, WHY, WON, COST, HIDE, FELL, LEAVE, OFFER, TAKE, KEEPS, DUD, BLIND, api }; for (const p of PARTS) p.rules(Z, H);

  /* ---- the Sun ---- */
  // t.mir: 1 is /, 2 is \. t.len: how much hotter the ray leaves it, t.pri: a prism, t.sol: a panel. S.ray: where it comes in and which way it goes
  const TURNS = { 1: d => [3, 2, 1, 0][d], 2: d => [1, 0, 3, 2][d] }, heat0 = S => 1 + (is(S, 'sun') && perk(S, 2) ? 1 : 0);
  const facing = (S, r) => { const { N } = Z; return { i: [N - 1 - X(r.i) + Y(r.i) * N, X(r.i) + (N - 1 - Y(r.i)) * N][r.d % 2], d: (r.d + 2) % 4 }; };
  // the way of the light: every tile it passes, how hot it is there, and when. It can cross itself, but never runs in circles
  function rayOf(S, r = S.ray, add = 0) {
    if (!r) return []; const o = [], seen = new Set(), q = [{ x: X(r.i), y: Y(r.i), d: r.d, h: heat0(S) + add, t: 0, m: 0, back: S.asc && is(S, 'sun') ? 1 : 0 }];
    while (q.length && o.length < 240) { const b = q.shift(); for (let g = 0; g < 80; g++) { const j = at(b.x, b.y); if (j < 0) { if (!b.back) break; b.back = 0; b.h++; b.d = (b.d + 2) % 4; b.x += D4[b.d][0]; b.y += D4[b.d][1]; continue; }
      const key = j * 8 + b.d + (b.back ? 4 : 0); if (seen.has(key)) break; seen.add(key); const t = S.t[j], from = b.d; o.push({ j, h: b.h, d: from, t: b.t, m: b.m }); b.t++; if (t.len) b.h += t.len; if (t.mir) { b.d = TURNS[t.mir](b.d); b.h++; b.m++; o.at(-1).turn = 1; } if (t.pri) { for (const s of [1, 3]) { const d = (b.d + s) % 4; q.push({ ...b, d, x: b.x + D4[d][0], y: b.y + D4[d][1] }); } o.at(-1).turn = 1; } o.at(-1).to = b.d; b.x += D4[b.d][0]; b.y += D4[b.d][1]; } }
    return o;
  }
  const raysOf = (S, add) => [S.ray, ...(has(S, 'lb_sun') && S.ray ? [facing(S, S.ray)] : [])].filter(Boolean).map(r => rayOf(S, r, add));
  const worthR = (S, add) => raysOf(S, add).reduce((a, L) => { const hp = {}; for (const p of L) { const t = S.t[p.j]; if (!t.b || covered(S, p.j)) continue; hp[p.j] = (hp[p.j] ?? t.hp) - p.h; a += hp[p.j] <= 0 && hp[p.j] + p.h > 0 ? 3 + B[t.b].v / 40 : hp[p.j] > 0 ? .4 : 0; } return a + L.length * .05; }, 0);
  // a mirror is put up the way it does the most. Whoever wants it otherwise taps it
  function mirrorAt(S, i) { const t = S.t[i], was = t.mir; let b = 1, bv = -1; for (const m of [1, 2]) { t.mir = m; const v = worthR(S); if (v > bv) { bv = v; b = m; } } t.mir = was; return b; }
  function flip(S, i) { const t = S.t[i]; if (S.phase != 'play' || !t || !t.mir) return false; t.mir = 3 - t.mir; return true; }
  const clearTop = t => { t.mir = t.len = t.pri = t.sol = 0; };
  function shine(S, w, t0, add = 0, rays) { const L = rays || raysOf(S, add); L.forEach((P, z) => { if (!P.length) return; w.ev.push({ t: t0, k: 'sunray', i: P[0].j, to: P.map(p => [p.j, p.d, p.h, p.t, p.to ?? p.d]), n: z }); if (has(S, 'polis')) { const m = Math.max(...P.map(p => p.m)); w.chain += 2 * m; w.from = w.chain; } const once = new Set();
    for (const p of P) { w.q.push({ t: t0 + .35 + p.t * .11, s: w.seq++, f: 'sunh', a: [p.j, p.h, p.d] }); if (has(S, 'coron')) for (const s of [1, 3]) { const [a, b] = D4[(p.d + s) % 4], j = at(X(p.j) + a, Y(p.j) + b); if (j >= 0 && !once.has(j) && !P.some(q => q.j == j)) { once.add(j); w.q.push({ t: t0 + .45 + p.t * .11, s: w.seq++, f: 'hit', a: [j, 1, 'light', -1] }); } } } }); return Math.max(0, ...L.map(P => P.length * .11)) + .6; }
  DO.sunh = (w, j, n, d) => { const S = w.S, t = S.t[j]; if (t.sol && (S.panel || 0) < 6) { S.panel = (S.panel || 0) + 1; S.next = (S.next || 0) + 1; say(w, 'panel', j); } if (t.b) DO.hit(w, j, n, 'light', d); };
  START.sun = (S, h) => { const { N } = Z, d = Math.floor(rand(S) * 4), side = Array.from({ length: N }, (_, q) => [at(0, q), at(q, 0), at(N - 1, q), at(q, N - 1)][d]).filter(j => !S.t[j].sea && !S.t[j].volc), i = side.length ? side.sort((a, b) => Math.abs(gap(a, Z.MID)) - Math.abs(gap(b, Z.MID)) || a - b)[Math.floor(rand(S) * Math.min(3, side.length))] : Z.MID; S.ray = { i, d }; S.rays = S.panel = 0; if (h.perk(0)) for (let z = 0; z < 2; z++) { const P = rayOf(S).filter(p => !S.t[p.j].mir && !solid(S, p.j)); const best = P.map(p => { const m = mirrorAt(S, p.j); S.t[p.j].mir = m; const v = worthR(S); S.t[p.j].mir = 0; return { j: p.j, m, v }; }).sort((a, b) => b.v - a.v)[0]; if (best) S.t[best.j].mir = best.m; } };
  END.sun = (S, after) => { const n = 1 + (S.rays || 0) + (has(S, 'daybr') && S.turn == 1 ? 1 : 0); S.rays = 0; S.panel = 0; for (let z = 0; z < n; z++) after('sray', S.ray.i, w => { shine(S, w, 0); }); };
  const place = (S, w, i, f, v) => { const t = S.t[i]; if (t.sea || t.volc) return; clearTop(t); t[f] = v; w.ev.push({ t: 0, k: 'putup', i, f, v }); };
  ACT.mirro = (S, w, { i, u }) => { place(S, w, i, 'mir', 1); S.t[i].mir = mirrorAt(S, i); if (u) pullDry(S, 1); }; ACT.lens_ = (S, w, { i, u }) => place(S, w, i, 'len', u ? 3 : 2); ACT.prism = (S, w, { i }) => place(S, w, i, 'pri', 1); ACT.solar = (S, w, { i }) => place(S, w, i, 'sol', 1);
  // for a god without a ray of its own, one comes in from the left through the middle
  const lend = S => { if (!S.ray) S.ray = { i: at(0, Z.N >> 1), d: 0 }; };
  ACT.sray = (S, w, { u }) => { lend(S); shine(S, w, 0, u ? 1 : 0); }; ACT.burng = (S, w, { i, u, add }) => { w.ev.push({ t: 0, k: 'burng', i }); add(.35, 'fire', i, 1, 1); add(.4, 'hit', i, u ? 3 : 2, 'light', -1); };
  AIM.dazzl = S => [...new Set(all(S, t => t.mir).flatMap(j => N8(j)))]; ACT.dazzl = (S, w, { u, add }) => { const M = all(S, t => t.mir); M.forEach(j => w.ev.push({ t: 0, k: 'dazzle', i: j })); AIM.dazzl(S).forEach((j, z) => S.t[j].b && add(.25 + z * .02, 'hit', j, u ? 2 : 1, 'light', -1)); };
  const edgeAt = (S, i) => { const { N } = Z, o = [[X(i), 0], [Y(i), 1], [N - 1 - X(i), 2], [N - 1 - Y(i), 3]].sort((a, b) => a[0] - b[0] || (a[1] == S.wind) - (b[1] == S.wind))[0][1]; return { i: [at(0, Y(i)), at(X(i), 0), at(N - 1, Y(i)), at(X(i), N - 1)][o], d: o }; };
  ACT.dawn_ = (S, w, { i, u }) => { S.ray = edgeAt(S, i); w.ev.push({ t: 0, k: 'dawn', i: S.ray.i, d: S.ray.d }); pullDry(S, u ? 2 : 1); }; ACT.noonr = (S, w, { u }) => { S.rays = (S.rays || 0) + (u ? 3 : 2); w.ev.push({ t: 0, k: 'summer', i: Z.MID, n: S.rays }); };
  const burst4 = (S, w, L, h, t0 = 0) => L.forEach((j, z) => { const T = D4.map((_, d) => { const P = []; let [a, b] = D4[d], m = at(X(j) + a, Y(j) + b), t = 1; while (m >= 0) { P.push({ j: m, h, d, t: t++, m: 0 }); m = at(X(m) + a, Y(m) + b); } return P; }); shine(S, w, t0 + z * .5, 0, T); });
  AIM.flarz = S => [...new Set(all(S, t => t.mir).flatMap(j => all(S, (_, m) => m != j && (X(m) == X(j) || Y(m) == Y(j)))))]; ACT.flarz = (S, w) => burst4(S, w, all(S, t => t.mir), 1);
  ACT.lc_sun = (S, w, { u }) => { lend(S); let t = 0; for (let z = 0; z < (u ? 4 : 3); z++) t += shine(S, w, t) * .8; };
  AIM.u_sun = S => { const c = dear(S, 1)[0] ?? Z.MID; return all(S, (_, j) => square(c, j) < 3); }; ACT.u_sun = (S, w, { add, T }) => { const c = dear(S, 1)[0] ?? Z.MID; w.ev.push({ t: 0, k: 'burng', i: c, big: 1 }); T.forEach(j => { if (!S.t[j].b) return; add(.6 + square(c, j) * .3, 'hit', j, 3, 'light', -1); add(.7 + square(c, j) * .3, 'fire', j, 1, 1); }); };
  ACT.v_sun = (S, w) => { const { N } = Z; for (let y = 0; y < N; y++) shine(S, w, y * .35, 0, [rayOf(S, { i: at(0, y), d: 0 })]); };
  WHY.dazzl = WHY.flarz = 'You have no mirrors.'; WHY.beamu = WHY.abduc = WHY.cowup = 'There’s no room left on board.';

  /* ---- the Visitor ---- */
  // S.hold: what's on board, the last thing last. cow: 1 for a cow
  const COW = { b: null, cow: 1 }, room = S => S.asc && is(S, 'ufo') ? 40 : 4 + (has(S, 'cargo') ? 3 : 0), hold = S => S.hold = S.hold || [], heavy = o => o.cow ? 1 : { wood: 2, brick: 3, steel: 4 }[B[o.b].m];
  const loads = (S, w, i, t) => { const t_ = S.t[i]; if (hold(S).length >= room(S)) return false; if (UNIQ.has(t_.b) || !t_.b || stuck(S, i)) { w.ev.push({ t, k: 'block', i }); return false; } const o = lift(S, i); S.hold.push(o); w.ev.push({ t, k: 'beamup', i, b: o.b, n: S.hold.length }); return true; };
  const near4 = (S, i, eight) => (eight ? N8(i) : NB(i).filter(j => j >= 0)), ringN = (S, u) => 1 + (u ? 1 : 0) + (S.asc && is(S, 'ufo') ? 1 : 0);
  // left: how much is still on board then. It hits what's below, breaks, and hits what's next to it
  DO.drops_ = (w, i, o, u, left = 0, more = 1) => { const S = w.S, n = heavy(o) + (is(S, 'ufo') && perk(S, 2) ? 1 : 0) + (has(S, 'bulky') ? left >> 1 : 0); say(w, 'dropped', i, { b: o.b, cow: o.cow }); if (o.cow && !o.copy) w.chain += 3; later(w, .42, 'lands', i, o, n, u); if (more && has(S, 'lb_ufo')) { const l = all(S, (t, j) => t.b && j != i && !covered(S, j)); if (l.length) later(w, .7, 'drops_', pick(S, l), { ...o, copy: 1 }, 0, 0, 0); } };
  DO.lands = (w, i, o, n, u) => { const S = w.S; say(w, 'thudded', i, { b: o.b, cow: o.cow, n }); if (S.t[i].b) DO.hit(w, i, n, 'blow', -1); for (const j of N8(i)) later(w, .12, 'hit', j, ringN(S, u), 'blow', towards(i, j)); if (o.b) crashes(w, i, o); };
  const lastOn = S => hold(S).pop() || COW;
  ACT.beamu = (S, w, { i, u }) => { loads(S, w, i, 0); if (u) { const j = N8(i).filter(j => open_(S, j)).sort(rich(S))[0]; if (j != null) loads(S, w, j, .25); } pullDry(S, 1); }; ACT.dropb = (S, w, { i, u, add }) => { const o = lastOn(S); add(0, 'drops_', i, o, u, S.hold.length); };
  AIM.dropb = (S, k, i) => [i, ...N8(i)]; AIM.grabb = (S, k, i, u) => [i, ...near4(S, i, u)];
  ACT.grabb = (S, w, { i, u, add }) => { const t = S.t[i]; if (UNIQ.has(t.b) || !t.b || stuck(S, i) || covered(S, i)) { add(0, 'hit', i, 2, 'blow', -1); return; } const o = lift(S, i), n = heavy(o); w.ev.push({ t: 0, k: 'yank', i, b: o.b }); add(.6, 'yanked', i, o, n, u); }; DO.yanked = (w, i, o, n, u) => { const S = w.S; say(w, 'thudded', i, { b: o.b, n }); crashes(w, i, o); for (const j of near4(S, i, u)) later(w, .1, 'hit', j, n, 'blow', towards(i, j)); };
  const cow = (S, w, t = 0) => { if (hold(S).length < room(S)) { S.hold.push({ ...COW }); w.ev.push({ t, k: 'beamup', i: -1, cow: 1, n: S.hold.length }); } }; ACT.cowup = (S, w, { u }) => { cow(S, w); pullDry(S, u ? 2 : 1); };
  ACT.fuelu = (S, w, { u }) => { const o = hold(S).pop(); if (!o) return; const n = !o.cow && (B[o.b].m == 'steel' || u && B[o.b].m == 'brick') ? 2 : 1; S.wrath += n; w.ev.push({ t: 0, k: 'fuelled', i: Z.MID, b: o.b, n }); }; WHY.fuelu = WHY.clonu = WHY.lc_ufo = 'There’s nothing on board.';
  AIM.abduc = (S, k, i, u) => [i, ...N8(i).filter(j => open_(S, j)).sort((a, b) => gap(i, a) - gap(i, b) || rich(S)(a, b)).slice(0, u ? 4 : 2)]; ACT.abduc = (S, w, { T }) => T.forEach((j, z) => loads(S, w, j, z * .18));
  AIM.cropc = (S, k, i) => N8(i); ACT.cropc = (S, w, { i, u, T, add }) => { const n = (u ? 2 : 1) + Math.floor(hold(S).length / 3); w.ev.push({ t: 0, k: 'crop', i }); T.forEach((j, z) => add(.3 + z * .05, 'hit', j, n, 'light', towards(i, j))); };
  ACT.unloa = (S, w, { i, u, add }) => { const L = hold(S).splice(0).reverse(); if (!L.length) L.push(COW); const to = [i, ...all(S, (t, j) => t.b && j != i && !covered(S, j)).sort((a, b) => gap(i, a) - gap(i, b) || a - b)]; L.forEach((o, z) => add(z * .45, 'drops_', to[z % to.length], o, 0, L.length - 1 - z)); };
  ACT.clonu = (S, w) => { const o = hold(S).at(-1); if (!o || S.hold.length >= room(S)) return; S.hold.push({ ...o }); w.ev.push({ t: 0, k: 'beamup', i: -1, b: o.b, cow: o.cow, n: S.hold.length }); };
  ACT.mothr = (S, w, { u, add }) => { const n = u ? 8 : 6, L = all(S, (t, j) => open_(S, j) && !stuck(S, j)).sort((a, b) => -rich(S)(a, b)).slice(0, n), o = L.map((j, z) => { w.ev.push({ t: z * .1, k: 'yank', i: j, b: S.t[j].b, up: 1 }); return lift(S, j); }); o.forEach((q, z) => add(1.3 + z * .4, 'topdrop', q, z)); }; DO.topdrop = (w, o, z) => { const S = w.S, L = dear(S, 9).filter(j => !covered(S, j)); DO.drops_(w, L.length ? L[Math.min(L.length - 1, z % 4)] : Z.MID, o, 0, 0); };
  ACT.lc_ufo = (S, w, { u, add }) => { const L = hold(S).splice(0); let z = 0; for (let q = 0; q < (u ? 3 : 2); q++) for (const o of L) add(z++ * .3, 'anydrop', { ...o, copy: q }); }; DO.anydrop = (w, o) => { const S = w.S, L = all(S, (t, j) => t.b && !covered(S, j)); DO.drops_(w, L.length ? pick(S, L) : Z.MID, o, 0, 0); };
  ACT.u_ufo = (S, w, { add }) => { const L = all(S, (t, j) => open_(S, j) && !stuck(S, j)).sort((a, b) => -rich(S)(a, b)).slice(0, 10), o = L.map((j, z) => { w.ev.push({ t: z * .06, k: 'yank', i: j, b: S.t[j].b, up: 1 }); return lift(S, j); }); if (!o.length) o.push(COW, COW, COW); o.forEach((q, z) => add(1.5 + z * .3, 'anydrop', q)); };
  ACT.v_ufo = (S, w, { add }) => { const L = shuffle(S, all(S, (t, j) => open_(S, j) && !stuck(S, j) && (X(j) + Y(j)) % 2 == 0)).slice(0, 9); L.forEach((j, z) => add(z * .16, 'yankup', j)); }; DO.yankup = (w, i) => { const S = w.S; if (!S.t[i].b || stuck(S, i)) return; const b = S.t[i].b, o = lift(S, i); say(w, 'yank', i, { b }); later(w, .6, 'yanked', i, o, 1, 0); };
  START.ufo = (S, h) => { hold(S); S.hold = S.hold.slice(-room(S)); if (h.perk(0)) while (S.hold.length < room(S) && S.hold.filter(o => o.cow).length < 2) S.hold.unshift({ ...COW }); }; WON.ufo = S => has(S, 'souve') ? hold(S).length : 0;

  /* ---- the Angler ---- */
  const isCatch = id => C[id] && C[id].own == 'catch', NETS = [[['cboot', 34], ['cpuff', 26], ['csword', 20], ['cchest', 12], ['cshark', 8]], [['csword', 26], ['cchest', 18], ['cshark', 30], ['cwhale', 26]]];
  function catches(S, w, big, u = 0, t = 0) { if (S.bait) { big = 1; S.bait--; } const L = NETS[big ? 1 : 0], sum = L.reduce((a, q) => a + q[1], 0); let r = rand(S) * sum, id = L[0][0]; for (const [k, n] of L) if ((r -= n) <= 0) { id = k; break; } if (S.hand.length < 9) S.hand.push({ id, u, n: S.id++, free: 1, wet: 1 }); if (w) w.ev.push({ t, k: 'caught', i: Z.MID, id }); return id; }
  const lineOf = (S, i) => { const o = []; for (let y = Y(i); y < Z.N; y++) { const j = at(X(i), y); if (S.t[j].sea && y > Y(i)) break; o.push(j); } return o; }, castN = (S, u) => 2 + (u ? 1 : 0) + (is(S, 'fish') && perk(S, 2) ? 1 : 0);
  AIM.castl = (S, k, i) => { const o = lineOf(S, i), j = has(S, 'lb_fish') ? behind(S, i) : -1; return j >= 0 ? [...o, ...lineOf(S, j).filter(m => !o.includes(m))] : o; }; const behind = (S, i) => { for (let y = Y(i) - 1; y >= 0; y--) { const j = at(X(i), y); if (S.t[j].b) return j; } return -1; };
  // i: what's on the hook. It's dragged over everything between it and the water, and always ends up in there
  DO.reel = (w, i, n) => { const S = w.S, L = lineOf(S, i), t = S.t[i]; say(w, 'cast', i, { to: L.at(-1) }); if (!t.b) return; if (UNIQ.has(t.b) || stuck(S, i) || (S.dome > 0 || S.domes) && covered(S, i)) { later(w, .3, 'hit', i, n + 1, 'blow', 1); return; } later(w, .45, 'reeled', i, n); };
  DO.reeled = (w, i, n) => { const S = w.S, L = lineOf(S, i); if (!S.t[i].b) return; const b = S.t[i].b, o = lift(S, i); say(w, 'reel', i, { b, to: L.at(-1), n: L.length }); w.kinds.blow = 1; L.slice(1).forEach((j, z) => later(w, .1 + z * .13, 'hit', j, n, 'blow', 1)); later(w, .2 + L.length * .13, 'splash_', L.at(-1), o); };
  DO.splash_ = (w, i, o) => { const S = w.S; if (has(S, 'golho')) o.gold = Math.max(1, o.gold || 0) * 2; say(w, 'plop', i, { b: o.b }); crashes(w, i, o); };
  const cast = (S, w, i, n, t = 0) => { w.q.push({ t, s: w.seq++, f: 'reel', a: [i, n] }); if (has(S, 'lb_fish')) { const j = behind(S, i); if (j >= 0) w.q.push({ t: t + .5, s: w.seq++, f: 'reel', a: [j, n] }); } };
  ACT.castl = (S, w, { i, u }) => { const n = castN(S, u) + (S.taut || 0); S.taut = 0; cast(S, w, i, n); S.casts = (S.casts || 0) + 1; if (has(S, 'goods') && S.casts % 3 == 0) catches(S, w, 0, 0, 1); };
  ACT.fishi = (S, w, { u }) => { for (let z = 0; z < (u ? 2 : 1); z++) catches(S, w, 0, 0, z * .5); }; ACT.wormb = (S, w, { u }) => { S.bait = (S.bait || 0) + 1; w.ev.push({ t: 0, k: 'worm', i: Z.MID }); pullDry(S, u ? 2 : 1); }; ACT.strol = (S, w, { u }) => { S.taut = (S.taut || 0) + (u ? 3 : 2); w.ev.push({ t: 0, k: 'taut', i: Z.MID, n: S.taut }); };
  AIM.harpo = (S, k, i) => { const j = behind(S, i); return j >= 0 ? [i, j] : [i]; }; ACT.harpo = (S, w, { i, u, T, add }) => { w.ev.push({ t: 0, k: 'harpoon', i, to: T.at(-1) }); add(.35, 'hit', i, u ? 6 : 4, 'blow', 3); if (T[1] != null) add(.5, 'hit', T[1], 2, 'blow', 3); };
  const byWater = (S, n) => all(S, (t, j) => t.b && shoreT(S, j) && !covered(S, j)).sort(rich(S)).slice(0, n); DO.tugged = (w, i) => { const S = w.S; if (!S.t[i].b) return; if (UNIQ.has(S.t[i].b) || stuck(S, i)) return DO.hit(w, i, 3, 'blow', -1); const b = S.t[i].b, o = lift(S, i); let d = 0; NB(i).forEach((m, q) => { if (m < 0 || S.t[m].sea) d = q; }); say(w, 'tugged', i, { b, d }); if (has(S, 'golho')) o.gold = Math.max(1, o.gold || 0) * 2; crashes(w, i, o); };
  AIM.flyfi = (S, k, i, u) => byWater(S, u ? 5 : 3); ACT.flyfi = (S, w, { T, add }) => T.forEach((j, z) => add(.2 + z * .35, 'tugged', j)); AIM.netca = (S, k, i) => [i, ...N8(i)];
  ACT.netca = (S, w, { T, add }) => { w.ev.push({ t: 0, k: 'net', i: T[0] }); T.filter(j => S.t[j].b).sort((a, b) => Y(b) - Y(a) || a - b).forEach((j, z) => add(.2 + z * .16, 'reeled', j, 1)); }; ACT.feedf = (S, w, { u }) => { for (let z = 0; z < (u ? 4 : 3); z++) catches(S, w, 0, 0, z * .35); };
  AIM.trawl = S => all(S, (t, j) => shoreT(S, j)); ACT.trawl = (S, w, { u, T, add }) => { const m = Z.MID, a = j => Math.atan2(Y(j) - Y(m), X(j) - X(m)), L = T.slice().sort((p, q) => a(p) - a(q)); w.ev.push({ t: 0, k: 'trawl', i: L[0] ?? m, to: L }); L.forEach((j, z) => S.t[j].b && add(.4 + z * .09, 'hit', j, u ? 3 : 2, 'blow', -1)); };
  AIM.leviat = S => Array.from({ length: Z.N }, (_, x) => { for (let y = 0; y < Z.N; y++) if (S.t[at(x, y)].b) return at(x, y); return -1; }).filter(j => j >= 0); ACT.leviat = (S, w, { T, add }) => T.forEach((j, z) => add(z * .3, 'reel', j, 1));
  ACT.lc_fish = (S, w, { u }) => { for (let z = 0; z < (u ? 3 : 2); z++) catches(S, w, 1, 0, z * .5); };
  ACT.u_fish = (S, w, { add }) => { const L = byWater(S, 10), next = [...new Set(L.flatMap(j => NB(j)))].filter(j => j >= 0 && !L.includes(j)); w.ev.push({ t: 0, k: 'net', i: Z.MID, big: 1 }); L.forEach((j, z) => add(.5 + z * .16, 'tugged', j)); next.forEach((j, z) => S.t[j].b && add(1 + L.length * .16 + z * .05, 'hit', j, 2, 'blow', -1)); };
  ACT.v_fish = (S, w, { add }) => shuffle(S, all(S, (t, j) => t.b && !covered(S, j))).slice(0, 9).forEach((j, z) => add(.3 + z * .4, 'eaten_', j)); DO.eaten_ = (w, j) => { if (!w.S.t[j].b) return; say(w, 'shark', j); later(w, .3, 'hit', j, 99, 'beast', -1); };
  ACT.cboot = (S, w, { i, u, add }) => { w.ev.push({ t: 0, k: 'flung', i, f: 'boot' }); add(.4, 'hit', i, u ? 4 : 3, 'blow', -1); }; AIM.cpuff = AIM.cwhale = (S, k, i) => [i, ...N8(i)]; ACT.cpuff = (S, w, { i, u, T, add }) => { w.ev.push({ t: 0, k: 'flung', i, f: 'puffer' }); T.forEach(j => add(.5, 'hit', j, u ? 2 : 1, 'blow', j == i ? -1 : towards(i, j))); }; ACT.cwhale = (S, w, { i, u, T, add }) => { w.ev.push({ t: 0, k: 'flung', i, f: 'whale' }); T.forEach(j => add(.6 + square(i, j) * .1, 'hit', j, u ? 5 : 4, 'blow', j == i ? -1 : towards(i, j))); };
  AIM.csword = (S, k, i) => all(S, (_, j) => Y(j) == Y(i)); ACT.csword = (S, w, { i, u, T, add }) => { w.ev.push({ t: 0, k: 'swordf', i, to: T }); T.forEach(j => S.t[j].b && add(.3 + X(j) * .1, 'hit', j, u ? 3 : 2, 'blow', 0)); }; ACT.cchest = (S, w, { u }) => { S.faith += u ? 3 : 2; S.wrath++; w.ev.push({ t: 0, k: 'chest', i: Z.MID, n: u ? 3 : 2 }); };
  AIM.cshark = (S, k, i, u) => byWater(S, u ? 6 : 4); ACT.cshark = (S, w, { T, add }) => T.forEach((j, z) => add(z * .45, 'eaten_', j)); WHY.cshark = WHY.flyfi = 'Nothing stands by the water.';
  START.fish = (S, h) => { S.bait = S.taut = 0; S.casts = 0; S.gift_ = h.perk(0) ? 1 : 0; }; DEAL.fish = S => { if (S.gift_) { S.gift_ = 0; catches(S, null, 0); } if (S.asc) catches(S, null, 1); if (S.pail && S.pail.length) { S.hand.push(...S.pail.slice(0, Math.max(0, 9 - S.hand.length))); S.pail = []; } }; END.fish = S => { };

  /* ---- what counts for the gods' wishes ---- */
  // most: the best so far counts. sum: it adds up over all your runs. run: it adds up within a run
  function feats(r, S) {
    const f = r.ev.filter(e => e.k == 'fall' && B[e.b]), most = {}, sum = {}, run = {}, by = (o, k) => { o[k] = (o[k] || 0) + 1; }, X_ = {}, Y_ = {}, at_ = new Set(), { N, NN } = Z; for (const e of f) { by(X_, X(e.i)); by(Y_, Y(e.i)); at_.add(e.i); }
    most.dom = r.dom || 0; most.booms = r.ev.filter(e => e.k == 'boom').length;
    sum.windf = f.filter(e => e.kind == 'wind').length; sum.hill = f.filter(e => S.t[e.i].h == 2).length; sum.zoo = f.filter(e => e.b == 'zoo').length; if (f.length == 7) run.sevens = 1;
    if (f.length) { const h = N >> 1, full = g => S.t.reduce((a, t, j) => a + (t.b && g(j) ? 1 : 0), 0), q = [j => X(j) < h, j => X(j) >= N - h, j => Y(j) < h, j => Y(j) >= N - h].map(full); most.halfs = Math.max(0, ...[[0, 1], [1, 0], [2, 3], [3, 2]].map(([a, b]) => q[a] ? 0 : q[b])); const used = new Set(); let n = 0; for (let i = 0; i < NN; i++) { if (!X(i) || !Y(i) || X(i) == N - 1 || Y(i) == N - 1) continue; const c = [i, ...N8(i)]; if (c.every(j => at_.has(j) && !used.has(j))) { n++; c.forEach(j => used.add(j)); } } most.full3 = n; }
    most.golds = f.filter(e => e.gold > 1).length;
    // what's different from one island to the next, remembered on the state: how often something fell on a tile, and what fell first
    if (f.length) {
      const N_ = Z.N, wet = i => NB(i).some(m => m < 0 || S.t[m].sea), was = S.ruins = S.ruins || {}; for (const e of f) { was[e.i] = (was[e.i] || 0) + 1; most.grave_ = Math.max(most.grave_ || 0, was[e.i]); }
      if (!S.first_) { S.first_ = 1; const v = e => B[e.b].v * (e.gold || 1), top_ = Math.max(...f.map(v), ...S.t.map(t => t.b ? B[t.b].v * (t.gold || 1) : 0)); if (v(f[0]) >= top_) run.prey = 1; }
      if (!S.unbrick) for (const e of f) { if (B[e.b].m != 'brick') { S.unbrick = 1; break; } S.bricks = (S.bricks || 0) + 1; } most.bricks = S.bricks || 0;
      let c = 0; for (const i of S.t.keys()) if (S.t[i].b && X(i) && Y(i) && X(i) < N_ - 1 && Y(i) < N_ - 1 && N8(i).every(j => at_.has(j))) c++; sum.circle = c;
      if (f.length > 2 && f.every(e => e.b == f[0].b)) sum.alike = 1;
      const line = Object.keys(X_).length == 1 || Object.keys(Y_).length == 1; if (at_.size > 3 && line) sum.beam_ = 1;
      if (at_.size > 3 && !line && [j => Z.NN - 1 - j, j => j + N_ - 1 - 2 * X(j), j => j + (N_ - 1 - 2 * Y(j)) * N_].some(g => [...at_].every(j => at_.has(g(j))))) sum.refl = 1;
      { let w = 0, l = 0; S.t.forEach((t, i) => { if (t.b) wet(i) ? w++ : l++; }); if (!w && l > 5 && !S.shored) { S.shored = 1; sum.coast = 1; } }
    }
    most.swell = S.swell ? S.swell[1] : 0; if (S.evenHit) { sum.steady = 1; S.evenHit = 0; } most.uni = Math.max(0, ...Object.values((S.idz || []).reduce((o, k) => (by(o, k), o), {}))); return { most, sum, run };
  }
  // what's only known once an island is won. asleep: it was won after the turn had ended
  function clears(S, asleep) { return { most: { allup: S.deck.length > 11 && S.deck.every(k => k.u) ? 1 : 0 }, sum: { dream: asleep ? 1 : 0 }, run: { lastw: !asleep && !S.wrath && S.paid > 0 ? 1 : 0, small: (S.dear || 0) < 2 ? 1 : 0, swept: S.t.some(t => t.b) ? 0 : 1 } }; }
  return { AIM, ACT, START, DEAL, END, WHY, WON, feats, clears, COST, HIDE, FELL, LEAVE, OFFER, TAKE, KEEPS, DUD, BLIND, PREDEAL: H.PREDEAL, DRAWN: H.DRAWN, flush: H.flush, jarDeal: H.jarDeal, fresh: H.fresh, each: H.each, ends: H.ends, api: { ...api, rayOf, raysOf, flip, room, heavy, isCatch, lineOf, mirrorAt, shoreT } };
}
