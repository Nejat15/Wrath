// The Wrecker, the Balloonist, the Jeweller, the Digger, the Folder and the Photographer
module.exports = { defs, rules };
function defs(god, T_) {
/* ---- the Wrecker: one iron ball that swings from tile to tile in straight lines ---- */
god('crane', {
  n: 'The Wrecker', d: 'A wrecking ball hangs over the island. It swings in a straight line to any tile and hits all in its way for 3. Every swing adds 1 force until the turn ends: the next one hits 1 harder, and its chain starts 1 higher. A building that’s still standing after the hit stops it, and all that force is gone.', fam: 'k',
  deck: 'swing swing swing swing windb windb hooki hooki pendu brick_', learn: 'roundb cable elmag nshif condm',
  cards: T_({
    swing: { n: 'Swing', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => `The ball swings to this tile and hits everything on the way for ${u ? 4 : 3}.` },
    windb: { n: 'Wind up', c: 0, t: 'none', el: '', q: 1, tier: 0, d: u => `${u ? 2 : 1} more force. Draw 1.` },
    hooki: { n: 'Hook', c: 0, t: 'tile', el: 'hit', tier: 0, d: u => `Lifts the ball over to here and lets it down for ${u ? 4 : 3}. The force stays.` },
    pendu: { n: 'Pendulum', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => `Swings to this tile and right back again${u ? ', 1 harder' : ''}.` },
    brick_: { n: 'Load of bricks', c: 1, t: 'plus', el: 'hit', tier: 0, d: u => `Hits a building for ${u ? 4 : 3} and the 4 next to it for 1. Your force counts too.` },
    roundb: { n: 'Full circle', c: 2, t: 'nine', el: 'hit', tier: 1, d: u => `Swings over to this tile and once around it, over all 8 tiles.${u ? ' Costs 1.' : ''}` },
    cable: { n: 'Steel cable', c: 1, t: 'none', el: '', q: 1, tier: 1, d: u => `Nothing stops the ball this turn.${u ? ' Costs nothing.' : ''}` },
    elmag: { n: 'Electromagnet', c: 1, t: 'none', el: 'hit', tier: 2, d: u => `Tears at everything made of steel: hits it all for ${u ? 3 : 2}.` },
    nshif: { n: 'Night shift', c: 1, t: 'none', el: '', q: 1, tier: 2, d: u => `The force stays for your next turn, and you get 1 more.${u ? ' Costs nothing.' : ''}` },
    condm: { n: 'Condemned', c: 3, t: 'none', el: 'hit', tier: 3, d: u => `Swings to the ${u ? 5 : 4} priciest buildings, one after the other.` }
  }, '#d98324', 'crane'),
  free: 'cable nshif', cheap: 'roundb',
  rel: { longs: { n: 'Long boom', tier: 2, d: 'Swings of 4 tiles or more hit 1 harder, and their chain starts 3 higher.' }, flywh: { n: 'Flywheel', tier: 2, d: 'The force never drops below 2.' }, grazi: { n: 'Near miss', tier: 3, d: 'The ball also hits what’s right beside its way for 1.' } },
  lb: ['Still swinging', 'After every swing, the ball swings on to the closest building by itself.'], lc: ['Demolition day', 2, 'none', 'hit', u => `Swings to ${u ? 6 : 4} random buildings in a row. Nothing stops it.`],
  u: ['Wrecking spree', 'none', 'The ball swings to the 5 priciest buildings, harder every time. Nothing can stop it.'], v: ['Merry-go-round', 'The ball flies round and round over the island, from the inside out, and hits everything for 2.'],
  asc: 'Nothing ever stops the ball, and half of its force stays from turn to turn.',
  perks: [{ d: 'Every island starts with 2 force.' }, { d: 'Two Swings start strengthened.', up: 'swing swing' }, { d: 'The ball hits 1 harder.' }],
  quest: { k: 'swell', n: 4, d: 'Pick up speed: play 4 cards in one turn that each bring down more than the one before.' }
});

/* ---- the Balloonist: pumps buildings up until they pop ---- */
god('pump', {
  n: 'The Balloonist', d: 'Pumps buildings up. At the third pump a building pops, however tough it is, and that pumps up the 8 around it. The air stays in from turn to turn, and 4 buildings already have some.', fam: 'w',
  deck: 'pumpu pumpu pumpu pumpu blowu blowu blowu needl needl heliu', learn: 'bunch hotai lgas airsh bigbr',
  cards: T_({
    pumpu: { n: 'Pump', c: 0, t: 'tile', el: 'air', tier: 0, d: u => `Pumps a building up ${u ? '3 times. It pops right away' : 'twice'}.` },
    blowu: { n: 'Deep breath', c: 1, t: 'nine', el: 'air', tier: 0, d: u => `Pumps up 9 tiles${u ? ', and this one twice more' : ''}.` },
    needl: { n: 'Needle', c: 1, t: 'tile', el: 'air', tier: 0, d: u => `Pops any building right away, with or without air in it.${u ? ' Costs nothing.' : ''}` },
    heliu: { n: 'Helium', c: 0, t: 'none', el: 'air', q: 1, tier: 0, d: u => `Your next card pumps ${u ? 2 : 1} more. Draw 1.` },
    bunch: { n: 'Bunch of balloons', c: 1, t: 'none', el: 'air', tier: 1, d: u => `Pumps up ${u ? 11 : 8} random buildings.` },
    hotai: { n: 'Hot air', c: 2, t: 'tile', el: 'air', tier: 1, d: u => `Pumps up everything in this row and this column.${u ? ' Costs 1.' : ''}` },
    lgas: { n: 'Laughing gas', c: 1, t: 'none', el: 'air', q: 1, tier: 2, d: u => `This turn, what pops pumps up all around it twice.${u ? ' Costs nothing.' : ''}` },
    airsh: { n: 'Airship', c: 2, t: 'tile', el: 'air', tier: 2, d: u => `Flies along this row and pumps everything up ${u ? 'three times' : 'twice'}.` },
    bigbr: { n: 'The big breath', c: 3, t: 'none', el: 'air', tier: 3, d: u => `Pumps up everything on the island.${u ? ' Costs 2.' : ''}` }
  }, '#ef5d8f', 'pump'),
  free: 'needl', cheap: 'hotai', less: 'bigbr',
  rel: { thinr: { n: 'Thin rubber', tier: 2, d: 'Wooden buildings pop at the second pump already.' }, festv: { n: 'Festive', tier: 2, d: 'Every island starts with air in 6 more buildings.' }, confe: { n: 'Confetti', tier: 3, d: 'Every 6th building that pops in a turn gives you 1 wrath.' } },
  lb: ['Loud bang', 'What pops also hits everything around it for 1.'], lc: ['Carnival', 2, 'none', 'air', u => `Pumps up ${u ? 10 : 7} random buildings twice.`],
  u: ['Everything pops', 'none', 'Everything with air in it pops, all at once. Then the 10 priciest buildings left are pumped up twice.'], v: ['Up, up and away', 'The 9 priciest buildings float off into the sky, and everything next to them is pumped up.'],
  asc: 'After every turn, everything with air in it is pumped up once more.',
  perks: [{ d: 'Every island starts with air in 8 buildings, not 4.' }, { d: 'Two Pumps start strengthened.', up: 'pumpu pumpu' }, { d: 'The first building that pops every turn pumps up everything around it twice.' }],
  quest: { k: 'booms', n: 22, d: '???' }, secret: 1
});

/* ---- the Jeweller: a gem on every tile. Three in a row shatter ---- */
god('gem', {
  n: 'The Jeweller', d: 'A gem lies on every tile. 3 of a colour in a row shatter and hit what’s below them for 2. Then the gems above slide down, and whatever shatters after that hits 1 harder each time.', fam: 'k',
  deck: 'swapg swapg swapg swapg polig polig cutge cutge shufg settg', learn: 'diamo appra onecl loupe crowj',
  cards: T_({
    swapg: { n: 'Swap', c: 0, t: 'tile', el: 'gem', tier: 0, d: u => `Swaps this gem with the one next to it that does the most.${u ? ' Draw 1.' : ''}` },
    polig: { n: 'Polish', c: 0, t: 'tile', el: 'gem', tier: 0, d: u => `Gives this gem ${u ? 'and the best one next to it ' : ''}the colour that does the most.` },
    cutge: { n: 'Chisel', c: 1, t: 'tile', el: 'gem', tier: 0, d: u => `Shatters this gem and all of its colour that touch it. Hits for ${u ? 3 : 2}.` },
    shufg: { n: 'Shake the box', c: 1, t: 'none', el: 'gem', tier: 0, d: u => `Mixes all gems until at least ${u ? 4 : 2} rows shatter.` },
    settg: { n: 'Star cut', c: 1, t: 'tile', el: 'gem', tier: 0, d: u => `This gem shatters${u ? ' for 3' : ''} together with everything in its row and column.` },
    diamo: { n: 'Diamond', c: 1, t: 'tile', el: 'gem', tier: 1, d: u => `This gem becomes a diamond. It counts as every colour.${u ? ' Costs nothing.' : ''}` },
    appra: { n: 'Appraisal', c: 0, t: 'none', el: '', tier: 1, d: u => `1 faith for every 10 gems that have shattered this turn, up to ${u ? 3 : 2}. Draw 1.` },
    onecl: { n: 'One colour', c: 2, t: 'tile', el: 'gem', tier: 2, d: u => `Every gem of this colour shatters, wherever it is.${u ? ' Costs 1.' : ''}` },
    loupe: { n: 'Loupe', c: 0, t: 'none', el: '', q: 1, tier: 2, d: u => `The next gems that shatter hit ${u ? 3 : 2} harder.` },
    crowj: { n: 'Crown jewels', c: 3, t: 'nine', el: 'gem', tier: 3, d: u => `9 diamonds shatter here and hit for 4.${u ? ' Costs 2.' : ''}` }
  }, '#3a9fd6', 'gem'),
  free: 'diamo', cheap: 'onecl', less: 'crowj',
  rel: { facet: { n: 'Facets', tier: 2, d: 'Whatever shatters after the first row hits 2 harder each time, not 1.' }, brilc: { n: 'Brilliant cut', tier: 2, d: '4 or more in a row also hit everything next to them for 1.' }, geode: { n: 'Geode', tier: 3, d: 'Every island starts with 4 diamonds.' } },
  lb: ['A good eye', '3 in a row also count diagonally.'], lc: ['Rainbow', 2, 'none', 'gem', u => `Every gem of ${u ? 'the 2 most common colours' : 'the most common colour'} shatters and hits ${u ? 'for 2' : 'for 3'}.`],
  u: ['The big sparkle', 'none', 'Every gem on the island shatters and hits for 2. New ones rain down and keep going.'], v: ['Two colours', 'Only two colours are left on the whole island. Whatever forms a row shatters, again and again.'],
  asc: 'After every turn, the two best swaps are made for you.',
  perks: [{ d: 'Every island starts with a diamond.' }, { d: 'Two Swaps start strengthened.', up: 'swapg swapg' }, { d: 'What shatters first hits 1 harder.' }],
  quest: { k: 'alike', n: 8, d: 'A matching set: with one card, bring down 3 or more buildings of the same kind, and nothing else. 8 times.' }
});

/* ---- the Digger: gas under the island, and numbers that tell where it is ---- */
god('dig', {
  n: 'The Digger', d: 'There’s gas hidden under the island. Dig, and a number tells you how many pockets are around that tile. Then drop a match where the gas is: it hits 9 tiles for 4, and sets off any pocket next to it, 1 harder each time. 3 pockets are marked already.', fam: 'e',
  deck: 'shovl shovl shovl shovl matcx matcx matcx dowse dowse drilx', learn: 'canar seepa fusex cavei quarr',
  cards: T_({
    shovl: { n: 'Dig', c: 0, t: 'tile', el: 'dig', tier: 0, d: u => `Digs up a tile${u ? ' and hits what’s there for 2' : ''}. If there’s gas, it just leaks away.` },
    matcx: { n: 'Match', c: 1, t: 'nine', el: 'fire', tier: 0, d: u => `If there’s gas here, it goes off: 9 tiles for ${u ? 5 : 4}. If not, it hits this tile for 3.` },
    dowse: { n: 'Dowsing rod', c: 0, t: 'tile', el: 'dig', q: 1, tier: 0, d: u => `Shows the closest ${u ? '2 pockets' : 'pocket'} of gas. Put a Match there. Draw 1.` },
    drilx: { n: 'Drill', c: 1, t: 'tile', el: 'dig', tier: 0, d: u => `Hits a building for ${u ? 5 : 3} and digs up 9 tiles. Gas gets marked and stays.` },
    canar: { n: 'Canary', c: 0, t: 'tile', el: 'dig', q: 1, tier: 1, d: u => `Shows all gas within ${u ? 3 : 2} tiles.` },
    seepa: { n: 'Seepage', c: 1, t: 'nine', el: 'dig', q: 1, tier: 1, d: u => `${u ? 4 : 3} new pockets form on these 9 tiles, already marked.` },
    fusex: { n: 'Long fuse', c: 2, t: 'none', el: 'fire', tier: 2, d: u => `Sets off every pocket you’ve marked.${u ? ' Costs 1.' : ''}` },
    cavei: { n: 'Cave-in', c: 2, t: 'none', el: 'dig', tier: 2, d: u => `The ground gives way: everything on tiles you’ve dug up is hit for ${u ? 3 : 2}.` },
    quarr: { n: 'Quarry', c: 3, t: 'none', el: 'dig', tier: 3, d: u => `Digs up the whole island and marks all gas. Everything is hit for ${u ? 2 : 1}.` }
  }, '#8d6b4f', 'dig'),
  cheap: 'fusex',
  rel: { nosey: { n: 'A good nose', tier: 2, d: 'Every island starts with 6 tiles dug up.' }, gassy: { n: 'Gassy ground', tier: 2, d: 'There are 4 more pockets under every island.' }, fired: { n: 'Firedamp', tier: 3, d: 'Gas hits 1 harder, and sets what’s left standing on fire.' } },
  lb: ['Bottomless', 'When a pocket goes off, a new one forms somewhere else.'], lc: ['Blasting plan', 2, 'none', 'fire', u => `Sets off the ${u ? 4 : 3} pockets with the most around them, known or not.`],
  u: ['Fire in the hole', 'none', 'Every pocket under the island goes off, one after the other.'], v: ['Sinkhole', 'The ground opens under the priciest building. The 25 tiles there drop: 5 in the middle, 3 at the edge.'],
  asc: 'You see every pocket, and one more forms after every turn.',
  perks: [{ d: 'Every island starts with 6 pockets marked, not 3.' }, { d: 'Two Digs start strengthened.', up: 'shovl shovl' }, { d: 'Gas hits 1 harder.' }],
  quest: { k: 'places', n: 7, d: 'Leave no stone unturned: visit every kind of place there is between the islands.' }
});

/* ---- the Folder: the island is a sheet of paper ---- */
god('fold', {
  n: 'The Folder', d: 'Folds the island like paper. The edge closest to the tile you pick is folded over up to there. A building that lands on another one is hit for 3. Everything else there is hit for 1.', fam: 'e',
  deck: 'foldc foldc foldc foldc creas creas dogea dogea planp papcu', learn: 'origc unfol accor scrun boxup',
  cards: T_({
    foldc: { n: 'Fold', c: 1, t: 'tile', el: 'fold', tier: 0, d: u => `Folds the closest edge over up to this tile.${u ? ' Hits 1 harder.' : ''}` },
    creas: { n: 'Crease', c: 0, t: 'none', el: 'fold', q: 1, tier: 0, d: u => `Your next fold hits ${u ? 2 : 1} harder. Draw 1.` },
    dogea: { n: 'Dog-ear', c: 1, t: 'tile', el: 'fold', tier: 0, d: u => `Folds the closest corner over up to this tile.${u ? ' Hits 1 harder.' : ''}` },
    planp: { n: 'Paper plane', c: 1, t: 'tile', el: 'fold', tier: 0, d: u => `Hits a building for ${u ? 4 : 3}, then flies on to the ${u ? 3 : 2} closest for 1.` },
    papcu: { n: 'Paper cut', c: 1, t: 'tile', el: 'fold', tier: 0, d: u => `Cuts through a whole row for ${u ? 2 : 1}. Wood and brick take 1 more.` },
    origc: { n: 'Paper crane', c: 1, t: 'none', el: 'fold', tier: 1, d: u => `${u ? 5 : 3} paper birds. Each picks a building and hits it for 2.` },
    unfol: { n: 'The other way', c: 1, t: 'none', el: 'fold', tier: 1, d: u => `Makes your last fold again, from the opposite side.${u ? ' Costs nothing.' : ''}` },
    accor: { n: 'Accordion', c: 2, t: 'none', el: 'fold', tier: 2, d: u => `Folds the whole island into pleats, every two rows onto each other.${u ? ' Hits 1 harder.' : ''}` },
    scrun: { n: 'Scrunch', c: 2, t: 'nine', el: 'fold', tier: 2, d: u => `Crumples up 9 tiles and hits them for ${u ? 4 : 3}.` },
    boxup: { n: 'Paper box', c: 3, t: 'none', el: 'fold', tier: 3, d: u => `All 4 edges are folded over, 2 tiles deep, one after the other.${u ? ' Costs 2.' : ''}` }
  }, '#4aa3a2', 'fold'),
  free: 'unfol', less: 'boxup',
  rel: { stiff: { n: 'Stiff card', tier: 2, d: 'Buildings that land on nothing are hit for 1 more.' }, sharc: { n: 'Sharp crease', tier: 2, d: 'Folds of 3 rows or more hit 1 harder.' }, thinp: { n: 'Thin paper', tier: 3, d: 'Your first Fold every turn costs nothing.' } },
  lb: ['Printed on both sides', 'Every Fold is followed by the same one from the opposite side.'], lc: ['Paper ball', 3, 'none', 'fold', u => `Crumples up the whole island. Everything is hit for ${u ? 3 : 2}.`],
  u: ['Folded in half', 'none', 'The island is folded in half one way, then in half the other way, 1 harder.'], v: ['A thousand cranes', '24 paper birds. Each picks a building and hits it for 2.'],
  asc: 'Every Fold closes twice. The second time it hits for 1.',
  perks: [{ d: 'Your first fold on every island hits 1 harder.' }, { d: 'Two Folds start strengthened.', up: 'foldc foldc' }, { d: 'Where two buildings meet, they’re hit 1 harder.' }],
  quest: { k: 'halfs', n: 12, d: '???' }, secret: 1
});

/* ---- the Photographer: what has fallen is on the photo, and what's on the photo falls ---- */
god('photo', {
  n: 'The Photographer', d: 'Takes a photo of 9 tiles, with everything that has fallen there. Put it somewhere else, and the same tiles fall there too, however tough they are. Every island starts with a photo of 3 fallen tiles.', fam: 'v',
  deck: 'snapp snapp snapp stick stick stick flasb flasb flasb tripo', learn: 'filmr zooml albup panoc front',
  cards: T_({
    snapp: { n: 'Photo', c: 0, t: 'nine', el: 'light', q: 1, tier: 0, d: u => `Takes a photo of 9 tiles, in place of the one you have. Draw ${u ? 2 : 1}.` },
    stick: { n: 'Print', c: 1, t: 'nine', el: 'light', tier: 0, d: u => `What has fallen on your photo falls here too.${u ? ' The other tiles are hit for 1.' : ''}` },
    flasb: { n: 'Flash', c: 1, t: 'plus', el: 'light', tier: 0, d: u => `Hits 5 tiles for ${u ? 3 : 2}.` },
    tripo: { n: 'Tripod', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => `Hits a building for ${u ? 5 : 4}, and takes a photo of the 9 tiles there.` },
    filmr: { n: 'Roll of film', c: 0, t: 'none', el: 'light', q: 1, tier: 1, d: u => `Takes a photo of the best spot on the island. Draw ${u ? 2 : 1}.` },
    zooml: { n: 'Zoom', c: 0, t: 'none', el: 'light', q: 1, tier: 1, d: u => `Your next Print also hits everything next to it for ${u ? 3 : 2}.` },
    albup: { n: 'Collage', c: 1, t: 'nine', el: 'light', q: 1, tier: 2, d: u => `Takes a photo of 9 tiles and adds it to the one you have.${u ? ' Costs nothing.' : ''}` },
    panoc: { n: 'Panorama', c: 2, t: 'tile', el: 'light', tier: 2, d: u => `Prints your photo here, and once more on the left and the right.${u ? ' Costs 1.' : ''}` },
    front: { n: 'Front page', c: 3, t: 'none', el: 'light', tier: 3, d: u => `Prints your photo on the ${u ? 5 : 4} best spots of the island.` }
  }, '#5a6b8c', 'photo'),
  free: 'albup', cheap: 'panoc',
  rel: { darkr: { n: 'Darkroom', tier: 2, d: 'Your last photo comes along to the next island.' }, redey: { n: 'Red eye', tier: 2, d: 'Taking a photo hits everything on it for 1.' }, glosy: { n: 'Glossy paper', tier: 3, d: 'Chains start 1 higher for every fallen tile on the photo you print.' } },
  lb: ['Negative', 'What’s next to a fallen building on your photo counts as fallen too, once you print it.'], lc: ['Contact sheet', 2, 'none', 'light', u => `Prints your photo on the best ${u ? 'spot 4 times' : 'spot 3 times'}, a new one each time.`],
  u: ['Wall to wall', 'none', 'Your photo is printed all over the island, side by side. Without one, it’s a cross of 5.'], v: ['Red carpet', '9 flashes go off at the priciest buildings. Each hits 5 tiles for 3.'],
  asc: 'A photo with 5 or more fallen tiles counts as full: all 9 fall.',
  perks: [{ d: 'The photo you start every island with shows 5 fallen tiles, not 3.' }, { d: 'Two Flashes start strengthened.', up: 'flasb flasb' }, { d: 'Your Flash hits 1 harder.' }],
  quest: { k: 'full3', n: 2, d: '???' }, secret: 1
});
}

function rules(Z, H) {
  const { X, Y, at, D4, B, C, UNIQ, later, say, fall, DO, pick, shuffle, rand, covered, solid, sizeOf, dear, nearest, gap, square, towards, pullDry, perk, stuck, NB, N8 } = Z, { all, has, is, rich, open_, AIM, ACT, START, DEAL, END, WHY, COST, HIDE, KEEPS, DUD, BLIND } = H;
  const nine = i => [i, ...N8(i)], four = i => NB(i).filter(j => j >= 0), dry_ = (S, j) => !S.t[j].sea && !S.t[j].volc;

  /* ---- the Wrecker ---- */
  // the tiles between two others, in a straight line
  const wayOf = (a, b) => { const o = [], dx = X(b) - X(a), dy = Y(b) - Y(a), n = Math.max(Math.abs(dx), Math.abs(dy)) * 2, seen = new Set([a]); for (let z = 1; z <= n; z++) { const j = at(Math.round(X(a) + dx * z / n + 1e-6), Math.round(Y(a) + dy * z / n + 1e-6)); if (j >= 0 && !seen.has(j)) { seen.add(j); o.push(j); } } if (o.at(-1) != b && a != b) o.push(b); return o; };
  const forceMin = S => has(S, 'flywh') ? 2 : 0, ballN = (S, w) => 3 + (S.mom || 0) + (is(S, 'crane') && perk(S, 2) ? 1 : 0), hang = S => S.cran ?? (S.cran = Z.MID);
  const never = (S, w) => S.cable || w.cable || S.asc && is(S, 'crane');
  // o: how much harder, where to after that, and if it's already on its way there by itself
  DO.swing_ = (w, to, o = {}) => { const S = w.S, a = hang(S), L = a == to ? [to] : wayOf(a, to); w.kinds.blow = 1; if (!w.mom_) { w.mom_ = 1; w.chain += S.mom || 0; } say(w, 'swing', a, { to: L, n: S.mom || 0 }); later(w, .3, 'ballat', L, 0, { ...o, more: (o.more || 0) + (L.length > 3 && has(S, 'longs') ? 1 : 0) }, a); if (L.length > 3 && has(S, 'longs') && !o.own) w.chain += 3; };
  DO.ballat = (w, L, z, o, a) => { const S = w.S, j = L[z], had = S.t[j].b, d = towards(a == j ? j : z ? L[z - 1] : a, j); S.cran = j; DO.hit(w, j, ballN(S) + (o.more || 0), 'blow', d); if (has(S, 'grazi')) for (const m of four(j)) if (!L.includes(m) && S.t[m].b && !(o.near = o.near || {})[m]) { o.near[m] = 1; later(w, .1, 'hit', m, 1, 'blow', towards(j, m)); }
    if (had && S.t[j].b && !never(S, w)) { S.mom = forceMin(S); say(w, 'clang', j, { n: S.mom }); return; } if (z < L.length - 1) return later(w, .12, 'ballat', L, z + 1, o, a); S.mom = Math.min(12, (S.mom || 0) + 1); say(w, 'swung', j, { n: S.mom }); const go = o.then && o.then.length ? o.then : null; if (go) { const n = go[0]; later(w, .25, 'swing_', n < 0 ? (S.t[j].b ? j : nearest(S, j, q => !covered(S, q))) < 0 ? j : nearest(S, j, q => !covered(S, q)) : n, { ...o, near: null, then: go.slice(1) }); } else if (has(S, 'lb_crane') && !o.own) { const n = nearest(S, j, q => !covered(S, q)); if (n >= 0) later(w, .25, 'swing_', n, { own: 1 }); } };
  AIM.swing = AIM.pendu = (S, k, i) => { const a = hang(S); return a == i ? [i] : wayOf(a, i); }; ACT.swing = (S, w, { i, u, add }) => add(0, 'swing_', i, { more: u ? 1 : 0 }); ACT.pendu = (S, w, { i, u, add }) => add(0, 'swing_', i, { more: u ? 1 : 0, then: [hang(S)] });
  ACT.windb = (S, w, { u }) => { S.mom = Math.min(12, (S.mom || 0) + (u ? 2 : 1)); w.ev.push({ t: 0, k: 'windup', i: hang(S), n: S.mom }); pullDry(S, 1); }; ACT.hooki = (S, w, { i, u, add }) => { w.ev.push({ t: 0, k: 'hooked', i: hang(S), to: i }); S.cran = i; add(.8, 'hit', i, u ? 4 : 3, 'blow', -1); };
  ACT.brick_ = (S, w, { i, u, T, add }) => { w.ev.push({ t: 0, k: 'bricks', i }); T.forEach(j => add(.6 + (j == i ? 0 : .12), 'hit', j, (j == i ? u ? 4 : 3 : 1) + (S.mom || 0), 'blow', j == i ? -1 : towards(i, j))); };
  const roundOf = i => N8(i).slice().sort((a, b) => Math.atan2(Y(a) - Y(i), X(a) - X(i)) - Math.atan2(Y(b) - Y(i), X(b) - X(i))); AIM.roundb = (S, k, i) => { const r = roundOf(i); return [...new Set([...wayOf(hang(S), r[0]), ...r])]; }; ACT.roundb = (S, w, { i, add }) => { const r = roundOf(i), L = [...(hang(S) == r[0] ? [r[0]] : wayOf(hang(S), r[0])), ...r.slice(1)]; w.kinds.blow = 1; w.chain += S.mom || 0; w.ev.push({ t: 0, k: 'swing', i: S.cran, to: L, n: S.mom || 0, c: i }); add(.3, 'ballat', L, 0, {}, S.cran); };
  ACT.cable = (S, w) => { S.cable = 1; w.ev.push({ t: 0, k: 'windup', i: hang(S), n: S.mom || 0 }); }; AIM.elmag = S => all(S, t => t.b && B[t.b].m == 'steel'); ACT.elmag = (S, w, { u, T, add }) => { w.ev.push({ t: 0, k: 'magnet', i: hang(S) }); T.forEach((j, z) => add(.3 + z * .06, 'hit', j, u ? 3 : 2, 'pull', towards(j, hang(S)))); };
  ACT.nshif = (S, w) => { S.night_ = 1; S.mom = (S.mom || 0) + 1; w.ev.push({ t: 0, k: 'windup', i: hang(S), n: S.mom }); }; AIM.condm = (S, k, i, u) => dear(S, u ? 5 : 4).filter(j => !covered(S, j)); const tour = (S, L) => { let a = hang(S); const o = [], r = L.slice(); while (r.length) { r.sort((p, q) => gap(a, p) - gap(a, q) || p - q); a = r.shift(); o.push(a); } return o; };
  ACT.condm = (S, w, { T, add }) => { const L = tour(S, T); if (L.length) add(0, 'swing_', L[0], { then: L.slice(1) }); }; ACT.lc_crane = (S, w, { u, add }) => { w.cable = 1; const L = shuffle(S, all(S, (t, j) => t.b && !covered(S, j))).slice(0, u ? 6 : 4); if (L.length) add(0, 'swing_', L[0], { then: L.slice(1) }); };
  ACT.u_crane = (S, w, { add }) => { w.cable = 1; const L = tour(S, dear(S, 5).filter(j => !covered(S, j))); if (L.length) add(.4, 'swing_', L[0], { then: L.slice(1) }); };
  ACT.v_crane = (S, w, { add }) => { const c = Z.MID, L = all(S, () => 1).sort((a, b) => square(c, a) - square(c, b) || Math.atan2(Y(a) - Y(c), X(a) - X(c)) - Math.atan2(Y(b) - Y(c), X(b) - X(c))); w.ev.push({ t: 0, k: 'swing', i: hang(S), to: L, n: 0, spin: 1 }); L.forEach((j, z) => S.t[j].b && add(.6 + z * .07, 'hit', j, 2, 'blow', towards(c, j))); S.cran = L.at(-1); };
  START.crane = (S, h) => { const L = all(S, (t, j) => dry_(S, j)).sort((a, b) => (S.t[a].b ? 1 : 0) - (S.t[b].b ? 1 : 0) || square(Z.MID, a) - square(Z.MID, b) || a - b); S.cran = L[0] ?? Z.MID; S.mom = Math.max(forceMin(S), h.perk(0) ? 2 : 0); S.cable = S.night_ = 0; };
  END.crane = S => { S.cable = 0; if (S.night_) S.night_ = 0; else S.mom = Math.max(forceMin(S), S.asc ? S.mom >> 1 : 0); }; WHY.elmag = 'There’s no steel here.';

  /* ---- the Balloonist ---- */
  // t.air: how often it has been pumped. At 3 it pops
  const full_ = (S, t) => has(S, 'thinr') && t.b && B[t.b].m == 'wood' ? 2 : 3;
  DO.puff = (w, j, n = 1) => { const S = w.S, t = S.t[j]; if (!t.b) return; if (covered(S, j)) { DO.hit(w, j, 1, 'blow', -1); return; } w.kinds.wind = 1; t.air = (t.air || 0) + n; say(w, 'puff', j, { n: t.air }); if (t.air >= full_(S, t)) later(w, .18, 'pop_', j); };
  DO.pop_ = (w, j) => { const S = w.S, t = S.t[j]; if (!t.b || !t.air || (w.popd = w.popd || new Set()).has(j)) return; w.popd.add(j); const first = is(S, 'pump') && perk(S, 2) && !S.pops; S.pops = (S.pops || 0) + 1; t.air = 0; say(w, 'popped', j); if (has(S, 'confe') && S.pops % 6 == 0) { S.wrath++; say(w, 'wrath', j); }
    if (UNIQ.has(t.b)) DO.hit(w, j, 4, 'blow', -1); else fall(w, j, -1, 'air'); for (const m of N8(j)) { later(w, .3, 'puff', m, S.gasL || first ? 2 : 1); if (has(S, 'lb_pump')) later(w, .22, 'hit', m, 1, 'blow', towards(j, m)); } };
  const pumpN = S => { const n = S.heli || 0; S.heli = 0; return n; }, puffs = (S, w, L, n, dt = .05, t0 = .1) => L.forEach((j, z) => w.q.push({ t: t0 + z * dt, s: w.seq++, f: 'puff', a: [j, n] }));
  ACT.pumpu = (S, w, { i, u }) => puffs(S, w, [i], (u ? 3 : 2) + pumpN(S)); ACT.blowu = (S, w, { i, u, T }) => { w.ev.push({ t: 0, k: 'puffb', i }); if (u) puffs(S, w, [i], 2); puffs(S, w, T, 1 + pumpN(S)); }; ACT.needl = (S, w, { i, u, add }) => { w.ev.push({ t: 0, k: 'needle', i }); if (S.t[i].b && !covered(S, i)) { S.t[i].air = S.t[i].air || 1; add(.35, 'pop_', i); } else add(.35, 'hit', i, 3, 'blow', -1); };
  ACT.heliu = (S, w, { u }) => { S.heli = (S.heli || 0) + (u ? 2 : 1); w.ev.push({ t: 0, k: 'gascan', i: Z.MID }); pullDry(S, 1); }; ACT.bunch = (S, w, { u }) => puffs(S, w, shuffle(S, all(S, (t, j) => t.b && !covered(S, j))).slice(0, u ? 11 : 8), 1 + pumpN(S), .12, .2); const cross_ = (S, i) => all(S, (_, j) => X(j) == X(i) || Y(j) == Y(i)).sort((a, b) => gap(i, a) - gap(i, b));
  AIM.hotai = (S, k, i) => cross_(S, i); ACT.hotai = (S, w, { i, T }) => { w.ev.push({ t: 0, k: 'puffb', i }); puffs(S, w, T, 1 + pumpN(S)); }; ACT.lgas = (S, w) => { S.gasL = 1; w.ev.push({ t: 0, k: 'gascan', i: Z.MID, laugh: 1 }); }; AIM.airsh = (S, k, i) => all(S, (_, j) => Y(j) == Y(i)); ACT.airsh = (S, w, { i, u, T }) => { w.ev.push({ t: 0, k: 'airship', i, to: T }); puffs(S, w, T, (u ? 3 : 2) + pumpN(S), .22, .5); };
  AIM.bigbr = S => all(S, t => t.b); ACT.bigbr = (S, w, { T }) => { w.ev.push({ t: 0, k: 'puffb', i: Z.MID, big: 1 }); puffs(S, w, T.slice().sort((a, b) => square(Z.MID, a) - square(Z.MID, b)), 1 + pumpN(S), .02, .3); }; ACT.lc_pump = (S, w, { u }) => puffs(S, w, shuffle(S, all(S, (t, j) => t.b && !covered(S, j))).slice(0, u ? 10 : 7), 2 + pumpN(S), .14, .2);
  ACT.u_pump = (S, w, { add }) => { const L = all(S, (t, j) => t.b && t.air && !covered(S, j)).sort((a, b) => a - b); L.forEach((j, z) => add(.8 + z * .06, 'pop_', j)); add(1.6 + L.length * .06, 'puffbest', 10, 2); }; DO.puffbest = (w, n, a) => dear(w.S, n).forEach((j, z) => later(w, z * .08, 'puff', j, a));
  ACT.v_pump = (S, w, { add }) => dear(S, 9).filter(j => !covered(S, j)).forEach((j, z) => add(.5 + z * .25, 'floats_', j)); DO.floats_ = (w, j) => { const S = w.S, t = S.t[j]; if (!t.b) return; if (UNIQ.has(t.b)) return DO.hit(w, j, 4, 'blow', -1); say(w, 'floated', j, { b: t.b }); fall(w, j, -1, 'pull', 1); t.rub = 0; for (const m of four(j)) later(w, .3, 'puff', m, 1); };
  START.pump = (S, h) => { S.heli = S.gasL = S.pops = 0; shuffle(S, all(S, (t, j) => t.b && !UNIQ.has(t.b) && !covered(S, j))).slice(0, 4 + (h.perk(0) ? 4 : 0) + (has(S, 'festv') ? 6 : 0)).forEach((j, z) => { S.t[j].air = 1; }); }; DEAL.pump = S => { S.pops = S.gasL = 0; };
  END.pump = (S, after) => { S.gasL = 0; if (S.asc && S.t.some(t => t.b && t.air)) after('pumpu', Z.MID, w => puffs(S, w, all(S, t => t.b && t.air), 1)); };

  /* ---- the Jeweller ---- */
  // S.gems: 1 to 4 for the colours, 5 is a diamond, 0 nothing (water and lava)
  const colour = S => 1 + Math.floor(rand(S) * (S.two_ ? 2 : 4)), lineUps = S => { const { N } = Z, g = S.gems, D = has(S, 'lb_gem') ? [[1, 0], [0, 1], [1, 1], [1, -1]] : [[1, 0], [0, 1]], runs = []; for (const [dx, dy] of D) for (let i = 0; i < Z.NN; i++) { if (!g[i]) continue; const p = at(X(i) - dx, Y(i) - dy); let L = [i], c = g[i] == 5 ? 0 : g[i], j = at(X(i) + dx, Y(i) + dy); while (j >= 0 && g[j] && (g[j] == 5 || !c || g[j] == c)) { if (g[j] != 5) c = g[j]; L.push(j); j = at(X(j) + dx, Y(j) + dy); } if (L.length > 2 && !(p >= 0 && g[p] && (g[p] == 5 || !c || g[p] == c))) runs.push(L); } return runs; };
  const gemWorth = S => { const s = new Set(lineUps(S).flat()); let v = 0; for (const j of s) { const t = S.t[j]; v += t.b && !covered(S, j) ? 1 + 2 * Math.min(1, 2 / t.hp) + B[t.b].v / 400 : .1; } return v; };
  // the gems that shatter leave holes, what's above slides down, and new ones come in at the top
  const refill = S => { const { N } = Z, g = S.gems; for (let x = 0; x < N; x++) { const col = []; for (let y = N - 1; y >= 0; y--) { const j = at(x, y); if (dry_(S, j)) col.push(j); } const left = col.map(j => g[j]).filter(Boolean); col.forEach((j, z) => { g[j] = left[z] || colour(S); }); } };
  DO.gems_ = (w, z = 0, more = 0) => { const S = w.S, R = lineUps(S); if (!R.length || z > 9) { S.two_ = 0; return; } DO.shatter(w, [...new Set(R.flat())], z, more + (z == 0 && is(S, 'gem') && perk(S, 2) ? 1 : 0), R.filter(L => L.length > 3)); };
  // z: how many times something has shattered before in this chain. The first time, a Loupe counts
  DO.shatter = (w, L, z = 0, more = 0, big = [], base = 2) => { const S = w.S, g = S.gems; L = L.filter(j => g[j]); if (!L.length) return; const n = base + more + (z ? z * (has(S, 'facet') ? 2 : 1) : 0) + (S.loup || 0); S.loup = 0; S.shat = (S.shat || 0) + L.length; w.kinds.blow = 1; w.ev.push({ t: w.t, k: 'gemhit', i: L[0], to: L.map(j => [j, g[j]]), z, n }); const near = new Set(); if (has(S, 'brilc')) for (const R of big) for (const j of R) for (const m of four(j)) if (!L.includes(m)) near.add(m); L.forEach((j, q) => { g[j] = 0; S.t[j].b && later(w, .3 + q * .015, 'hit', j, n, 'blow', -1); }); for (const m of near) S.t[m].b && later(w, .4, 'hit', m, 1, 'blow', -1); later(w, .55, 'gemfall', z + 1); };
  DO.gemfall = (w, z) => { const S = w.S; refill(S); w.ev.push({ t: w.t, k: 'gemfall', i: Z.MID, g: S.gems.slice() }); later(w, .5, 'gems_', z); };
  const swapAt = (S, i, best = 1) => { const g = S.gems; let b = -1, bv = -1; if (!g[i]) return -1; for (const j of four(i)) { if (!g[j]) continue; [g[i], g[j]] = [g[j], g[i]]; const v = gemWorth(S); [g[i], g[j]] = [g[j], g[i]]; if (v > bv) { bv = v; b = j; } } return bv > 0 ? b : -1; }, tint_ = (S, i) => { const g = S.gems, was = g[i]; let b = was, bv = 0; for (let c = 1; c < 5; c++) { g[i] = c; const v = gemWorth(S); if (v > bv) { bv = v; b = c; } } g[i] = was; return [b, bv]; };
  const gemsOf = S => { if (!S.gems || S.gems.length != Z.NN) newGems(S); return S.gems; }, newGems = S => { S.gems = Array.from({ length: Z.NN }, (_, j) => dry_(S, j) ? colour(S) : 0); for (let q = 0; q < 60; q++) { const R = lineUps(S); if (!R.length) break; for (const L of R) S.gems[L[1]] = colour(S); } };
  ACT.swapg = (S, w, { i, u, add }) => { const g = gemsOf(S), j = swapAt(S, i); if (u) pullDry(S, 1); if (j < 0) return; [g[i], g[j]] = [g[j], g[i]]; w.ev.push({ t: 0, k: 'gemswap', i, to: j }); add(.4, 'gems_', 0); }; ACT.polig = (S, w, { i, u, add }) => { const g = gemsOf(S), go = j => { const [c] = tint_(S, j); if (g[j] && c != g[j]) { g[j] = c; w.ev.push({ t: 0, k: 'gemset', i: j, c }); } }; if (!g[i]) return; go(i); if (u) { const j = four(i).filter(m => g[m]).map(m => [m, tint_(S, m)[1]]).sort((a, b) => b[1] - a[1])[0]; if (j) go(j[0]); } add(.4, 'gems_', 0); };
  const blob = (S, i) => { const g = gemsOf(S), c = g[i], o = c ? [i] : []; for (const j of o) for (const m of four(j)) if (g[m] == c && !o.includes(m)) o.push(m); return o; }, gemAt = (S, i) => gemsOf(S)[i];
  AIM.cutge = (S, k, i) => { const o = blob(S, i); return o.length ? o : [i]; }; ACT.cutge = (S, w, { i, u, add }) => { const L = blob(S, i); add(.1, 'shatter', L, 0, 0, [], u ? 3 : 2); }; AIM.settg = (S, k, i) => cross_(S, i); ACT.settg = (S, w, { i, u, T, add }) => { gemsOf(S); w.ev.push({ t: 0, k: 'star_', i }); add(.35, 'shatter', T, 0, 0, [], u ? 3 : 2); };
  ACT.shufg = (S, w, { u, add }) => { gemsOf(S); for (let q = 0; q < 200; q++) { const d = all(S, (t, j) => S.gems[j]), v = shuffle(S, d.map(j => S.gems[j])); d.forEach((j, z) => { S.gems[j] = v[z]; }); if (lineUps(S).length >= (u ? 4 : 2)) break; } w.ev.push({ t: 0, k: 'gemmix', i: Z.MID, g: S.gems.slice() }); add(.8, 'gems_', 0); };
  ACT.diamo = (S, w, { i, add }) => { if (!gemAt(S, i)) return; S.gems[i] = 5; w.ev.push({ t: 0, k: 'gemset', i, c: 5 }); add(.4, 'gems_', 0); }; ACT.appra = (S, w, { u }) => { const n = Math.min(u ? 3 : 2, Math.floor((S.shat || 0) / 10)); S.faith += n; S.shat = 0; if (n) w.ev.push({ t: 0, k: 'faith', n, i: Z.MID }); pullDry(S, 1); }; ACT.loupe = (S, w, { u }) => { S.loup = (S.loup || 0) + (u ? 3 : 2); w.ev.push({ t: 0, k: 'loupe', i: Z.MID }); };
  AIM.onecl = (S, k, i) => { const c = gemAt(S, i); return c ? all(S, (_, j) => S.gems[j] == c) : [i]; }; ACT.onecl = (S, w, { i, T, add }) => { if (gemAt(S, i)) add(.2, 'shatter', T, 0, 0); }; ACT.crowj = (S, w, { T, add }) => { gemsOf(S); T.forEach(j => { if (S.gems[j]) S.gems[j] = 5; }); w.ev.push({ t: 0, k: 'gemmix', i: T[0], g: S.gems.slice(), crown: 1 }); add(.5, 'shatter', T, 0, 0, [], 4); };
  ACT.lc_gem = (S, w, { u, add }) => { gemsOf(S); const n = [1, 2, 3, 4].map(c => [c, S.gems.filter(g => g == c).length]).sort((a, b) => b[1] - a[1]).slice(0, u ? 2 : 1).map(q => q[0]); add(.3, 'shatter', all(S, (_, j) => n.includes(S.gems[j])), 0, 0, [], u ? 2 : 3); };
  ACT.u_gem = (S, w, { add }) => { gemsOf(S); add(1, 'shatter', all(S, (_, j) => S.gems[j]), 0, 0); }; ACT.v_gem = (S, w, { add }) => { gemsOf(S); S.two_ = 1; S.gems = S.gems.map(g => g == 5 ? 5 : g ? 1 + g % 2 : 0); w.ev.push({ t: 0, k: 'gemmix', i: Z.MID, g: S.gems.slice() }); add(1, 'gems_', 0); };
  START.gem = (S, h) => { S.loup = S.shat = S.two_ = 0; newGems(S); const L = shuffle(S, all(S, (t, j) => S.gems[j] && t.b)); let n = (h.perk(0) ? 1 : 0) + (has(S, 'geode') ? 4 : 0); for (const j of L) { if (n < 1) break; const c = S.gems[j]; S.gems[j] = 5; if (lineUps(S).length) S.gems[j] = c; else n--; } }; DEAL.gem = S => { S.shat = 0; };
  END.gem = (S, after) => { S.loup = 0; if (S.asc) for (let z = 0; z < 2; z++) { let b = null, bv = 0; for (let i = 0; i < Z.NN; i++) { const j = swapAt(S, i); if (j < 0) continue; const g = S.gems; [g[i], g[j]] = [g[j], g[i]]; const v = gemWorth(S); [g[i], g[j]] = [g[j], g[i]]; if (v > bv) { bv = v; b = [i, j]; } } if (b) after('swapg', b[0], (w, add) => { const g = S.gems; [g[b[0]], g[b[1]]] = [g[b[1]], g[b[0]]]; w.ev.push({ t: 0, k: 'gemswap', i: b[0], to: b[1] }); add(.4, 'gems_', 0); }); } };
  WHY.swapg = 'No swap here makes 3 in a row.'; WHY.polig = 'No colour makes 3 in a row here.'; WHY.appra = 'Not enough gems have shattered this turn.';

  /* ---- the Digger ---- */
  // t.gas: a pocket, t.mark: you know about it, t.dug: the ground is open and shows a number
  const canDig = (S, j) => dry_(S, j), gasN = (S, i) => N8(i).filter(j => S.t[j].gas).length, gasHit = S => 4 + (is(S, 'dig') && perk(S, 2) ? 1 : 0) + (has(S, 'fired') ? 1 : 0);
  const newGas = (S, n, ok = () => 1, mark = 0) => { const L = shuffle(S, all(S, (t, j) => canDig(S, j) && !t.gas && !t.dug && ok(j))).slice(0, n); L.forEach(j => { S.t[j].gas = 1; if (mark) S.t[j].mark = 1; }); return L; };
  // digging. Where there's nothing around at all, everything next to it opens up by itself
  function digs(S, w, L, keep) { const o = [], leak = [], q = L.slice(); while (q.length) { const j = q.shift(), t = S.t[j]; if (!canDig(S, j) || t.dug) continue; if (t.gas) { if (keep) { t.mark = 1; continue; } t.gas = t.mark = 0; leak.push(j); } t.dug = 1; o.push(j); if (!S.peek_ && !gasN(S, j) && !leak.includes(j)) q.push(...N8(j).filter(m => !S.t[m].dug && !S.t[m].gas && !q.includes(m))); } if (w) { w.ev.push({ t: w.t || 0, k: 'dug', i: L[0], to: o, leak }); } return o; }
  DO.gasoff = (w, i, more = 0) => { const S = w.S, t = S.t[i]; if (!t.gas) return; t.gas = t.mark = 0; t.dug = 1; w.kinds.fire = 1; say(w, 'gasbang', i); say(w, 'boom', i, { b: 1 }); nine(i).forEach(j => { DO.hit(w, j, gasHit(S) + more, 'blow', j == i ? -1 : towards(i, j)); if (has(S, 'fired') && S.t[j].b) later(w, .1, 'fire', j, 1); if (S.t[j].gas) later(w, .35, 'gasoff', j, more + 1); }); if (has(S, 'lb_dig') && (w.again_ = (w.again_ || 0) + 1) < 7) newGas(S, 1, j => square(i, j) > 1 && !S.t[j].dug); };
  ACT.shovl = (S, w, { i, u, add }) => { digs(S, w, [i]); if (u) add(.3, 'hit', i, 2, 'blow', -1); }; ACT.matcx = (S, w, { i, u, add }) => { w.ev.push({ t: 0, k: 'lit_', i }); if (S.t[i].gas) add(.5, 'gasoff', i, u ? 1 : 0); else add(.5, 'hit', i, 3, 'fire', -1); };
  const closest = (S, i, n) => all(S, t => t.gas && !t.mark).sort((a, b) => gap(i, a) - gap(i, b) || a - b).slice(0, n), marks = (S, w, L) => { L.forEach(j => { S.t[j].mark = 1; }); w.ev.push({ t: 0, k: 'marked', i: L[0] ?? Z.MID, to: L }); }; ACT.dowse = (S, w, { i, u }) => { marks(S, w, closest(S, i, u ? 2 : 1)); pullDry(S, 1); };
  ACT.drilx = (S, w, { i, u, add }) => { w.ev.push({ t: 0, k: 'drill', i }); digs(S, w, nine(i), 1); add(.5, 'hit', i, u ? 5 : 3, 'blow', -1); }; AIM.canar = (S, k, i, u) => all(S, (_, j) => square(i, j) <= (u ? 3 : 2)); ACT.canar = (S, w, { T }) => marks(S, w, T.filter(j => S.t[j].gas));
  ACT.seepa = (S, w, { i, u }) => { const L = shuffle(S, nine(i).filter(j => canDig(S, j) && !S.t[j].gas)).slice(0, u ? 4 : 3); L.forEach(j => { S.t[j].gas = S.t[j].mark = 1; }); w.ev.push({ t: 0, k: 'marked', i, to: L, seep: 1 }); }; AIM.fusex = S => [...new Set(all(S, t => t.gas && t.mark).flatMap(nine))]; ACT.fusex = (S, w, { add }) => { const L = all(S, t => t.gas && t.mark); w.ev.push({ t: 0, k: 'fuse', i: L[0] ?? Z.MID, to: L }); L.forEach((j, z) => add(.5 + z * .3, 'gasoff', j)); };
  AIM.cavei = S => all(S, t => t.dug && t.b); ACT.cavei = (S, w, { u, T, add }) => { w.ev.push({ t: 0, k: 'quake', i: T[0] ?? Z.MID }); T.forEach((j, z) => add(.3 + z * .04, 'hit', j, u ? 3 : 2, 'pull', -1)); }; AIM.quarr = S => all(S, t => t.b); ACT.quarr = (S, w, { u, T, add }) => { digs(S, w, all(S, () => 1), 1); T.forEach((j, z) => add(.6 + z * .03, 'hit', j, u ? 2 : 1, 'blow', -1)); };
  ACT.lc_dig = (S, w, { u, add }) => { const L = all(S, t => t.gas).sort((a, b) => nine(b).filter(j => S.t[j].b).length - nine(a).filter(j => S.t[j].b).length || a - b).slice(0, u ? 4 : 3); w.ev.push({ t: 0, k: 'fuse', i: L[0] ?? Z.MID, to: L }); L.forEach((j, z) => add(.5 + z * .4, 'gasoff', j)); }; ACT.u_dig = (S, w, { add }) => { const L = all(S, t => t.gas).sort((a, b) => a - b); if (!L.length) L.push(...newGas(S, 5)); L.forEach((j, z) => add(1 + z * .4, 'gasoff', j, 0)); };
  ACT.v_dig = (S, w, { add }) => { const c = dear(S, 1)[0] ?? Z.MID; w.ev.push({ t: 0, k: 'sink_', i: c }); all(S, (_, j) => square(c, j) < 3).forEach(j => { S.t[j].b && add(.8 + square(c, j) * .25, 'hit', j, 5 - square(c, j), 'pull', towards(j, c)); }); };
  START.dig = (S, h) => { S.t.forEach(t => { t.gas = t.mark = t.dug = 0; }); newGas(S, Math.round(Z.NN / 5) + (has(S, 'gassy') ? 4 : 0)); shuffle(S, all(S, t => t.gas)).slice(0, h.perk(0) ? 6 : 3).forEach(j => { S.t[j].mark = 1; }); if (has(S, 'nosey')) { let n = 6; for (const j of shuffle(S, all(S, (t, j) => canDig(S, j) && !t.gas && gasN(S, j)))) { if (n-- < 1) break; S.t[j].dug = 1; } } }; END.dig = (S, after) => { if (S.asc) newGas(S, 1); };
  HIDE.dig = S => { S.peek_ = 1; if (!S.asc) S.t.forEach(t => { if (t.gas && !t.mark) t.gas = 0; }); }; const secretG = S => S.asc ? 0 : S.t.filter(t => t.gas && !t.mark).length; DUD.dowse = DUD.canar = S => secretG(S) ? '' : WHY.dowse; DUD.shovl = (S, k, i) => S.t[i].dug && !(k.u && S.t[i].b) ? WHY.shovl : S.t[i].gas && (S.t[i].mark || S.asc) ? 'You know there’s gas here. It would only leak away.' : !canDig(S, i) ? 'You can’t dig here.' : ''; DUD.quarr = DUD.lc_dig = () => ''; for (const id of ['matcx', 'fusex', 'lc_dig', 'drilx']) BLIND[id] = S => secretG(S) > 0; WHY.dowse = WHY.canar = 'There’s no gas left that you don’t know about.'; WHY.fusex = 'You haven’t marked any gas.'; WHY.cavei = 'Nothing stands on tiles you’ve dug up.'; WHY.shovl = 'You’ve already dug here.';

  /* ---- the Folder ---- */
  // a fold: which edge (0 from the left, 1 from the back, 2 from the right, 3 from the front) and how many rows
  const inner = (i, d) => { const { N } = Z; return [X(i), Y(i), N - 1 - X(i), N - 1 - Y(i)][d]; }, spot = (d, a, b) => { const { N } = Z; return [at(a, b), at(b, a), at(N - 1 - a, b), at(b, N - 1 - a)][d]; }, foldAt = (S, i) => { let d = 0; for (let q = 1; q < 4; q++) if (inner(i, q) < inner(i, d)) d = q; return { d, n: inner(i, d) + 1 }; };
  const pairsOf = f => { const { N } = Z, o = []; if (f.c != null) { const c = f.c, m = f.n, cx = c & 1 ? N - 1 : 0, cy = c & 2 ? N - 1 : 0, P = (a, b) => at(cx ? N - 1 - a : a, cy ? N - 1 - b : b); for (let a = 0; a <= m; a++) for (let b = 0; a + b <= m; b++) { const A = P(a, b), E = a + b == m ? -1 : P(m - b, m - a); if (A >= 0) o.push([A, E]); } return o; } for (let a = 0; a < f.n; a++) for (let b = 0; b < N; b++) { const e = 2 * f.n - 1 - a; o.push([spot(f.d, a, b), e < N ? spot(f.d, e, b) : -1]); } return o; };
  // the corner closest to a tile, and how far it's folded in
  const earAt = i => { const { N } = Z, x = X(i), y = Y(i), c = (x > (N - 1) / 2 ? 1 : 0) + (y > (N - 1) / 2 ? 2 : 0), n = (c & 1 ? N - 1 - x : x) + (c & 2 ? N - 1 - y : y); return { c, n: Math.max(1, n) }; }, both = [2, 3, 0, 1], flipOf = f => f.c != null ? { c: 3 - f.c, n: f.n } : { d: both[f.d], n: f.n };
  const foldN = S => { const n = (S.creas || 0) + (is(S, 'fold') && perk(S, 0) && !S.folds ? 1 : 0); S.creas = 0; S.folds = (S.folds || 0) + 1; return n; };
  // h: how long the page takes to come down. Then everything between the two pages is hit, and it opens again
  const SHUT = 2.5, FULL = 4.7; DO.flat_ = w => say(w, 'unfolded', Z.MID);
  DO.folds_ = (w, f, more = 0, light = 0, h = light ? 1.2 : SHUT) => { const S = w.S, P = pairsOf(f), n = 3 + more + (is(S, 'fold') && perk(S, 2) ? 1 : 0) + (has(S, 'sharc') && f.c == null && f.n > 2 ? 1 : 0), one = 1 + (has(S, 'stiff') ? 1 : 0); w.kinds.blow = 1; say(w, 'folded', P[0][0], { ...f, P, h }); later(w, h + 1.9, 'flat_'); for (const [a, b] of P) { const A = S.t[a].b, E = b >= 0 && S.t[b].b, m = light || (A && E ? n : one); if (A) later(w, h, 'hit', a, m, 'blow', -1); if (E) later(w, h, 'hit', b, A && !light ? m - 2 : m, 'blow', -1); } };
  const aimFold = f => [...new Set(pairsOf(f).flat())].filter(j => j >= 0), foldGo = (S, w, f, n, t = 0) => { S.lastf = f; w.q.push({ t, s: w.seq++, f: 'folds_', a: [f, n] }); let q = t + FULL; if (S.asc && is(S, 'fold') && f.c == null) { w.q.push({ t: t + SHUT + 1.1, s: w.seq++, f: 'folds_', a: [f, 0, 1] }); q += 2.3; } if (has(S, 'lb_fold') && f.c == null) w.q.push({ t: q, s: w.seq++, f: 'folds_', a: [flipOf(f), n] }); };
  AIM.foldc = (S, k, i) => aimFold(foldAt(S, i)); ACT.foldc = (S, w, { i, u }) => { S.foldt = 1; foldGo(S, w, foldAt(S, i), (u ? 1 : 0) + foldN(S)); }; AIM.dogea = (S, k, i) => aimFold(earAt(i)); ACT.dogea = (S, w, { i, u }) => foldGo(S, w, earAt(i), (u ? 1 : 0) + foldN(S)); ACT.creas = (S, w, { u }) => { S.creas = (S.creas || 0) + (u ? 2 : 1); w.ev.push({ t: 0, k: 'crease', i: Z.MID }); pullDry(S, 1); };
  DO.plane_ = (w, i, n, left, from, seen = []) => { const S = w.S; say(w, 'papplane', i, { from }); later(w, .5, 'hit', i, n, 'blow', from == null ? -1 : towards(from, i)); seen = [...seen, i]; if (left > 0) later(w, .55, 'planeOn', i, left - 1, seen); }; DO.planeOn = (w, i, left, seen) => { const j = nearest(w.S, i, j => !seen.includes(j)); if (j >= 0) DO.plane_(w, j, 1, left, i, seen); }; ACT.planp = (S, w, { i, u, add }) => add(0, 'plane_', i, u ? 4 : 3, u ? 3 : 2);
  AIM.papcu = (S, k, i) => all(S, (_, j) => Y(j) == Y(i)); ACT.papcu = (S, w, { i, u, T, add }) => { w.ev.push({ t: 0, k: 'papercut', i, to: T }); T.forEach((j, z) => S.t[j].b && add(.3 + z * .05, 'hit', j, (u ? 2 : 1) + (B[S.t[j].b].m == 'steel' ? 0 : 1), 'blow', 0)); };
  DO.crane_ = (w, n, z) => { const S = w.S, L = all(S, (t, j) => t.b && !covered(S, j)); if (!L.length) return; const j = pick(S, L); say(w, 'papbird', j, { z }); later(w, .7, 'hit', j, n, 'blow', -1); }; ACT.origc = (S, w, { u, add }) => { for (let z = 0; z < (u ? 5 : 3); z++) add(z * .15, 'crane_', 2, z); }; ACT.unfol = (S, w) => { if (S.lastf) foldGo(S, w, flipOf(S.lastf), foldN(S)); };
  ACT.accor = (S, w, { u, add }) => { const { N } = Z, more = (u ? 1 : 0) + foldN(S); const P = []; for (let x = 0; x < N - (N % 2); x += 2) for (let y = 0; y < N; y++) P.push([at(x, y), at(x + 1, y)]); w.ev.push({ t: 0, k: 'folded', i: 0, acc: 1, P, h: 2.6 }); add(4.6, 'flat_'); for (const [a, b] of P) { const A = S.t[a].b, E = S.t[b].b, n = A && E ? 3 + more - 1 + (is(S, 'fold') && perk(S, 2) ? 1 : 0) : 1 + (has(S, 'stiff') ? 1 : 0); if (A) add(2.6 + X(a) * .03, 'hit', a, n, 'blow', 0); if (E) add(2.6 + X(a) * .03, 'hit', b, n, 'blow', 2); } };
  const crumple = (S, w, L, n, big) => { w.ev.push({ t: 0, k: 'crumple', i: L[0], to: L, big, h: 2.2 }); w.q.push({ t: 4.4, s: w.seq++, f: 'flat_', a: [] }); L.forEach((j, z) => S.t[j].b && w.q.push({ t: 2.2 + (z % 5) * .05, s: w.seq++, f: 'hit', a: [j, n, 'blow', -1] })); }; ACT.scrun = (S, w, { u, T }) => crumple(S, w, T, u ? 4 : 3); ACT.boxup = (S, w) => { const n = foldN(S); [0, 1, 2, 3].forEach((d, z) => w.q.push({ t: z * 3.7, s: w.seq++, f: 'folds_', a: [{ d, n: 2 }, n, 0, 1.6] })); S.lastf = { d: 3, n: 2 }; }; ACT.lc_fold = (S, w, { u }) => crumple(S, w, all(S, () => 1), u ? 3 : 2, 1);
  ACT.u_fold = (S, w) => { const n = Math.ceil(Z.N / 2), m = foldN(S); w.q.push({ t: .5, s: w.seq++, f: 'folds_', a: [{ d: 0, n: n - (Z.N % 2) }, m + 1] }, { t: 5.3, s: w.seq++, f: 'folds_', a: [{ d: 1, n: n - (Z.N % 2) }, m + 2] }); S.lastf = { d: 1, n: n - 1 }; }; ACT.v_fold = (S, w, { add }) => { for (let z = 0; z < 24; z++) add(.4 + z * .12, 'crane_', 2, z); };
  START.fold = S => { S.creas = S.folds = S.foldt = 0; S.lastf = null; }; DEAL.fold = S => { S.foldt = 0; }; COST.foldc = (S, c) => has(S, 'thinp') && !S.foldt ? 0 : c; WHY.unfol = 'You haven’t folded anything on this island yet.';

  /* ---- the Photographer ---- */
  // S.photo: 9 numbers, row by row. 1 means something has fallen there
  const grid = i => [-1, 0, 1].flatMap(b => [-1, 0, 1].map(a => at(X(i) + a, Y(i) + b))), shot = (S, i) => grid(i).map(j => j >= 0 && S.t[j].rub && !S.t[j].b ? 1 : 0), count = p => p ? p.reduce((a, b) => a + b, 0) : 0;
  const fullP = S => { let p = S.photo; if (!p) return null; if (S.asc && is(S, 'photo') && count(p) > 4) p = p.map(() => 1); if (has(S, 'lb_photo')) p = p.map((v, z) => v || [[z - 1, z % 3 > 0], [z + 1, z % 3 < 2], [z - 3, z > 2], [z + 3, z < 6]].some(([q, ok]) => ok && p[q]) ? 1 : 0); return p; };
  const snaps = (S, w, i, addTo) => { const p = shot(S, i); S.photo = addTo && S.photo ? p.map((v, z) => v || S.photo[z]) : p; w.ev.push({ t: w.t || 0, k: 'photo', i, p: S.photo.slice() }); if (has(S, 'redey')) grid(i).forEach(j => j >= 0 && S.t[j].b && later(w, .4, 'hit', j, 1, 'light', -1)); };
  // however tough it is, what's on the photo falls. Only what's one of a kind just takes a hit
  DO.gone_ = (w, j) => { const S = w.S, t = S.t[j]; if (!t.b) return; if (covered(S, j) || UNIQ.has(t.b)) return DO.hit(w, j, 4, 'light', -1); w.kinds.light = 1; say(w, 'hit', j, { kind: 'light' }); fall(w, j, -1, 'light'); }; DO.snap_ = (w, i) => { snaps(w.S, w, i); };
  DO.print_ = (w, i, o = {}) => { const S = w.S, p = o.p || fullP(S); if (!p) return; const G_ = grid(i); say(w, 'print', i, { p }); if (has(S, 'glosy') && !w.gls) { w.gls = 1; w.chain += count(p); } G_.forEach((j, z) => { if (j < 0) return; if (p[z]) later(w, .8 + z * .05, 'gone_', j); else if (o.u) later(w, .9, 'hit', j, 1, 'light', -1); }); if (o.zoom) for (const j of all(S, (_, j) => square(i, j) == 2)) S.t[j].b && later(w, 1.05, 'hit', j, o.zoom, 'light', towards(i, j)); };
  const bestSpot = (S, p, busy) => { let b = Z.MID, bv = -1; for (let i = 0; i < Z.NN; i++) { let v = 0; grid(i).forEach((j, z) => { const t = j >= 0 && S.t[j]; if (t && p[z] && t.b && !covered(S, j) && !(busy && busy.has(j))) v += 100 + B[t.b].v; }); if (v > bv) { bv = v; b = i; } } return b; }; AIM.snapp = AIM.albup = (S, k, i) => grid(i).filter(j => j >= 0); ACT.snapp = (S, w, { i, u }) => { snaps(S, w, i); pullDry(S, u ? 2 : 1); }; ACT.albup = (S, w, { i }) => snaps(S, w, i, 1);
  AIM.stick = (S, k, i, u) => { const p = fullP(S); return p ? grid(i).filter((j, z) => j >= 0 && (p[z] || u)) : [i]; }; ACT.stick = (S, w, { i, u, add }) => { const z = S.zoom_ || 0; S.zoom_ = 0; add(0, 'print_', i, { u, zoom: z }); }; ACT.flasb = (S, w, { i, u, T, add }) => { w.ev.push({ t: 0, k: 'flash_', i }); T.forEach(j => add(.25, 'hit', j, (u ? 3 : 2) + (is(S, 'photo') && perk(S, 2) ? 1 : 0), 'light', j == i ? -1 : towards(i, j))); };
  ACT.tripo = (S, w, { i, u, add }) => { w.ev.push({ t: 0, k: 'tripod', i }); add(.4, 'hit', i, u ? 5 : 4, 'blow', -1); add(.9, 'snap_', i); }; const bestShot = S => { let b = Z.MID, bv = -1; for (let i = 0; i < Z.NN; i++) { const v = count(shot(S, i)); if (v > bv) { bv = v; b = i; } } return b; }; ACT.filmr = (S, w, { u }) => { snaps(S, w, bestShot(S)); pullDry(S, u ? 2 : 1); }; ACT.zooml = (S, w, { u }) => { S.zoom_ = (S.zoom_ || 0) + (u ? 3 : 2); w.ev.push({ t: 0, k: 'loupe', i: Z.MID }); };
  const sides = i => [-3, 0, 3].map(a => at(X(i) + a, Y(i))).filter(j => j >= 0); AIM.panoc = (S, k, i) => { const p = fullP(S); return p ? sides(i).flatMap(c => grid(c).filter((j, z) => j >= 0 && p[z])) : [i]; }; ACT.panoc = (S, w, { i, add }) => sides(i).forEach((c, z) => add(z * .35, 'print_', c)); DO.printbest = (w, o = {}) => { const S = w.S; if (o.new_) snaps(S, w, bestShot(S)); const p = fullP(S); if (p) later(w, o.new_ ? .5 : 0, 'print_', bestSpot(S, p)); };
  ACT.front = (S, w, { u, add }) => { for (let z = 0; z < (u ? 5 : 4); z++) add(z * .7, 'printbest'); }; ACT.lc_photo = (S, w, { u, add }) => { for (let z = 0; z < (u ? 4 : 3); z++) add(z * 1.3, 'printbest', { new_: 1 }); };
  ACT.u_photo = (S, w, { add }) => { const p = count(fullP(S)) > 4 ? fullP(S) : [0, 1, 0, 1, 1, 1, 0, 1, 0], { N } = Z; let z = 0; for (let y = 1; y < N + 1; y += 3) for (let x = 1; x < N + 1; x += 3) { const i = at(Math.min(x, N - 1), Math.min(y, N - 1)); add(.8 + z++ * .3, 'print_', i, { p }); } }; ACT.v_photo = (S, w, { add }) => dear(S, 9).forEach((j, z) => { add(.5 + z * .3, 'flashat', j); }); DO.flashat = (w, i) => { say(w, 'flash_', i); [i, ...four(i)].forEach(j => later(w, .2, 'hit', j, 3, 'light', j == i ? -1 : towards(i, j))); };
  START.photo = (S, h) => { S.zoom_ = 0; if (!(has(S, 'darkr') && S.photo && count(S.photo))) S.photo = h.perk(0) ? [0, 1, 0, 1, 1, 1, 0, 1, 0] : [0, 0, 0, 1, 1, 0, 0, 1, 0]; }; WHY.stick = WHY.panoc = WHY.front = 'You need a photo with something fallen on it.'; WHY.snapp = WHY.albup = WHY.filmr = 'Nothing has fallen there yet.';

  KEEPS.push('air'); Object.assign(H.api, { ballN, wayOf, gasN, canDig, pairsOf, foldAt, earAt, fullP, swapAt, gemWorth, bestSpot, bestShot, shotOf: shot, countP: count, blob, lineUps, full_ });
}
