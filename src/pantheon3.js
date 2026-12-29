// The Breeder, the Dragon, the Hermit, the Alchemist, the Mayor and the Actor
module.exports = { defs, rules };
const HERMIT = 'staff_ pebbl lantr trail breah echov mossg owlcl soupc silnc';
function defs(god, T_) {
/* ---- the Breeder: eggs, and monsters that merge ---- */
god('egg', {
  n: 'The Breeder', d: 'Lays eggs. They hatch after the turn, and two monsters of the same size merge into a bigger one. Then each one bites as often as it’s big, for 2, always the closest building. Every size is a different monster with a power of its own. They stay with you for the whole run.', fam: 'n',
  deck: 'eggla eggla eggla fetch fetch fetch treat treat pounc whisl', learn: 'clutc growl rawme molts matri',
  cards: T_({
    eggla: { n: 'Egg', c: 0, t: 'tile', el: 'beast', q: 1, tier: 0, d: u => `Lays an egg on a free tile. It hatches after this turn.${u ? ' Draw 1.' : ''}` },
    fetch: { n: 'Go get it!', c: 1, t: 'tile', el: 'beast', tier: 0, d: u => `Your monsters run here and bite this, then what’s closest.${u ? ' 1 harder.' : ''}` },
    treat: { n: 'Treat', c: 0, t: 'none', el: 'beast', q: 1, tier: 0, d: u => `Your smallest monster grows by one size. Once a turn.${u ? ' Draw 1.' : ''}` },
    pounc: { n: 'Big jump', c: 1, t: 'nine', el: 'beast', tier: 0, d: u => `Your biggest monster hits 9 tiles for half its size, rounded up${u ? ', plus 1' : ''}.` },
    whisl: { n: 'Dog whistle', c: 1, t: 'none', el: 'beast', tier: 0, d: u => `Everyone bites right now, just like after a turn.${u ? ' Costs nothing.' : ''}` },
    clutc: { n: 'Clutch', c: 1, t: 'none', el: 'beast', q: 1, tier: 1, d: u => `${u ? 4 : 3} eggs on free tiles, all over the island.` },
    growl: { n: 'Growl', c: 1, t: 'none', el: 'beast', tier: 1, d: u => `Every building right next to a monster is hit for ${u ? 3 : 2}.` },
    rawme: { n: 'Raw meat', c: 1, t: 'none', el: 'beast', q: 1, tier: 2, d: u => `This turn, and right after it, every monster bites ${u ? 2 : 1} more ${u ? 'times' : 'time'}.` },
    molts: { n: 'Growth spurt', c: 2, t: 'none', el: 'beast', q: 1, tier: 2, d: u => `Your biggest monster${u ? ' and your smallest both grow' : ' grows'} by one size.` },
    matri: { n: 'Matriarch', c: 3, t: 'none', el: 'beast', tier: 3, d: u => `Everyone bites right now, twice as often.${u ? ' Costs 2.' : ''}` }
  }, '#7fb04a', 'egg'),
  free: 'whisl', less: 'matri',
  rel: { incub: { n: 'Incubator', tier: 2, d: 'Eggs hatch right away.' }, packh: { n: 'Pack instinct', tier: 2, d: 'Every monster bites once more.' }, teeth: { n: 'Milk teeth', tier: 3, d: 'Bites hit 1 harder.' } },
  lb: ['Double yolk', 'There are two monsters in every egg.'], lc: ['Golden egg', 1, 'none', 'beast', u => `Hatches a monster, 1 size below your best.${u ? ' Everyone bites.' : ''}`],
  u: ['Everybody out!', 'none', 'All your monsters go wild and bite 3 times as often as usual.'], v: ['Hatching day', '8 eggs hatch at once. Whoever is the same size merges, and then everybody bites.'],
  asc: 'After every turn, your monsters bite twice as often.',
  perks: [{ d: 'Every island starts with 2 eggs.' }, { d: 'Two Eggs start strengthened.', up: 'eggla eggla' }, { d: 'When you send them somewhere, everyone bites once more.' }],
  quest: { k: 'allup', n: 1, d: 'Raise them well: have a deck of at least 12 cards in which every single one is strengthened.' }
});

/* ---- the Dragon: a hoard, and fire that gets hotter with it ---- */
god('drake', {
  n: 'The Dragon', d: 'Carries buildings home to its hoard. The bigger the hoard, the hotter the fire, for the whole run. Every breath burns a cone of 9 tiles, and its chain starts higher the hotter it is.', fam: 'f',
  deck: 'breat breat breat breat plund plund plund talon talon napgo', learn: 'roard flyby tribt molte wyrms',
  cards: T_({
    breat: { n: 'Dragon fire', c: 1, t: 'tile', el: 'fire', tier: 0, d: (u, S) => `Burns a cone of 9 tiles, starting here${S && S.god == 'drake' ? `, for ${heat(S) + (u ? 1 : 0)}` : ` for ${u ? 2 : 1}`}. Wood takes 1 more.` },
    plund: { n: 'Plunder', c: 0, t: 'tile', el: 'pull', q: 1, tier: 0, d: u => `Takes a building home. Wood adds ${u ? '2 to your hoard, brick 3, steel 4' : '1 to your hoard, brick 2, steel 3'}.` },
    talon: { n: 'Talons', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => `Hits a building for ${u ? 6 : 4}. If it falls, your hoard grows by ${u ? 2 : 1}.` },
    napgo: { n: 'Nap on the gold', c: 0, t: 'none', el: '', tier: 0, d: (u, S) => `1 wrath for every 12 in your hoard, up to ${u ? 3 : 2}${S && S.god == 'drake' ? `. Right now that’s ${Math.min(u ? 3 : 2, Math.floor((S.hoard || 0) / 12))}` : ''}. Draw 1.` },
    roard: { n: 'Hot breath', c: 0, t: 'none', el: 'fire', q: 1, tier: 1, d: u => `Your fire is ${u ? 2 : 1} hotter this turn.` },
    flyby: { n: 'Fly-by', c: 2, t: 'tile', el: 'fire', tier: 1, d: u => `Burns this row and the two next to it.${u ? ' Costs 1.' : ''}` },
    tribt: { n: 'Tribute', c: 1, t: 'none', el: 'pull', q: 1, tier: 2, d: u => `The ${u ? 4 : 3} cheapest buildings go into your hoard.` },
    molte: { n: 'Molten gold', c: 1, t: 'nine', el: 'fire', tier: 2, d: u => `Pours 3 of your hoard over 9 tiles. As hot as your fire, and ${u ? 3 : 2} hotter.` },
    wyrms: { n: 'Dragonstorm', c: 3, t: 'none', el: 'fire', tier: 3, d: u => `Breathes fire in from all 4 sides at once.${u ? ' Costs 2.' : ''}` }
  }, '#c8402f', 'drake'),
  cheap: 'flyby', less: 'wyrms',
  rel: { shiny: { n: 'Shiny things', tier: 2, d: 'Everything you carry home adds 1 more to your hoard.' }, embrd: { n: 'Embers', tier: 2, d: 'What your fire doesn’t bring down is left burning.' }, scale: { n: 'Golden scales', tier: 3, d: 'Your hoard grows by 4 after every island.' } },
  lb: ['Two heads', 'After every Dragon fire, the second head breathes on the priciest building.'], lc: ['Raid', 2, 'none', 'pull', u => `Carries home the ${u ? 5 : 3} priciest buildings. Each adds double.`],
  u: ['World on fire', 'none', 'The dragon flies over the island and burns every single row.'], v: ['Shower of gold', 'One coin for every 2 in your hoard, up to 30. Each hits a random building for 2. You get them all back.'],
  asc: 'Your hoard counts double for how hot your fire is.',
  perks: [{ d: 'Every new island adds 2 to your hoard.' }, { d: 'Two Dragon fires start strengthened.', up: 'breat breat' }, { d: 'Your fire is 1 hotter.' }],
  quest: { k: 'prey', n: 6, d: 'Go for the treasure: on 6 islands in one run, make the most valuable building the first one to fall.' }
});

/* ---- the Hermit: five cards, and all the time in the world ---- */
god('hermit', {
  n: 'The Hermit', d: 'Has only 5 cards and plays them over and over. Every 4th time you play a card, it gets a step better, for the whole run. New cards don’t interest him: what he’s offered are his own.', fam: 'e',
  deck: 'staff_ pebbl lantr trail breah', learn: 'echov mossg owlcl soupc silnc',
  cards: T_({
    staff_: { n: 'Walking stick', c: 1, t: 'plus', el: 'hit', tier: 0, d: (u, S, k) => `Hits a building for ${2 + step_(k, S) + (u ? 1 : 0)}, and the 4 next to it for ${1 + (step_(k, S) >> 1) + (u ? 1 : 0)}.` },
    pebbl: { n: 'Pebble', c: 0, t: 'tile', el: 'hit', tier: 0, d: (u, S, k) => `Hits a building for ${1 + step_(k, S) + (u ? 1 : 0)}.` },
    lantr: { n: 'Lantern', c: 1, t: 'nine', el: 'fire', tier: 0, d: (u, S, k) => `Burns 9 tiles for ${1 + (step_(k, S) >> 1) + (u ? 1 : 0)}.` },
    trail: { n: 'Long walk', c: 1, t: 'tile', el: 'hit', tier: 0, d: (u, S, k) => `Walks down this whole row and hits everything for ${1 + (step_(k, S) + 1 >> 1) + (u ? 1 : 0)}.` },
    breah: { n: 'Deep calm', c: 0, t: 'none', el: '', q: 1, tier: 0, d: (u, S, k) => `Your next card hits ${1 + (step_(k, S) >> 1) + (u ? 1 : 0)} harder.` },
    echov: { n: 'Mountain echo', c: 1, t: 'tile', el: 'hit', tier: 1, d: (u, S, k) => `Your last card happens again, here${step_(k, S) + (u ? 1 : 0) ? `, ${step_(k, S) + (u ? 1 : 0)} harder` : ''}.` },
    mossg: { n: 'Moss', c: 1, t: 'none', el: 'root', tier: 1, d: (u, S, k) => `Grows over ${6 + 2 * step_(k, S) + (u ? 3 : 0)} random buildings and hits them for 1.` },
    owlcl: { n: 'Owl', c: 1, t: 'none', el: 'beast', tier: 2, d: (u, S, k) => `Swoops down on the ${2 + step_(k, S) + (u ? 1 : 0)} priciest buildings and hits them for 2.` },
    soupc: { n: 'Cold soup', c: 0, t: 'none', el: '', tier: 2, d: (u, S, k) => `You get ${Math.min(3, 1 + (step_(k, S) + (u ? 1 : 0) >> 1))} wrath.` },
    silnc: { n: 'Silence', c: 3, t: 'none', el: 'hit', tier: 3, d: (u, S, k) => `Not a sound. Then everything on the island is hit for ${1 + (step_(k, S) >> 1) + (u ? 1 : 0)}.` }
  }, '#7d8a5c', 'hermit'),
  rel: { habit: { n: 'Force of habit', tier: 2, d: 'Your cards get better after every 3rd play, not every 4th.' }, simpl: { n: 'The simple life', tier: 2, d: 'With 6 cards or fewer, every chain starts 3 higher.' }, oldfr: { n: 'Old friend', tier: 3, d: 'The first card you play every turn costs nothing.' } },
  lb: ['Wisdom', 'All your cards count as 2 steps better.'], lc: ['Insight', 1, 'none', '', u => `Everything in your hand gets better, as if you had played it ${u ? 4 : 3} more times.`],
  u: ['The mountain moves', 'none', 'Everything on the island is hit for 1, and 1 harder for every 6 steps your cards have made.'], v: ['Rolling stones', '8 boulders come down the mountain. Each rolls over a whole row and hits for 2.'],
  asc: 'Your cards get better twice as fast.',
  perks: [{ d: 'Your cards start one step better.' }, { d: 'Walking stick and Lantern start strengthened.', up: 'staff_ lantr' }, { d: 'The first card you play every turn hits 1 harder.' }],
  quest: { k: 'bare', n: 8, d: 'You need less than you think: destroy 8 islands in one run without taking a single new card.' }
});

/* ---- the Alchemist: everything becomes more valuable, and gold is soft ---- */
god('alch', {
  n: 'The Alchemist', d: 'Turns wood into brick, brick into steel and steel into gold. Gold is worth half as much again, and so soft that a single hit brings it down.', fam: 'e',
  deck: 'trans trans trans trans acids acids acids cauld cauld phial', learn: 'merqu aquar homnc phils magnu',
  cards: T_({
    trans: { n: 'Transmute', c: 0, t: 'tile', el: 'gold', tier: 0, d: u => `Takes a building ${u ? 'two steps' : 'one step'} up: wood, brick, steel, gold.` },
    acids: { n: 'Acid', c: 1, t: 'plus', el: 'hit', tier: 0, d: u => `Hits ${u ? 9 : 5} tiles for 1. Steel takes 1 more.` },
    cauld: { n: 'Cauldron', c: 1, t: 'plus', el: 'gold', q: 1, tier: 0, d: u => `Takes everything on ${u ? 9 : 5} tiles one step up.` },
    phial: { n: 'Vial of gold', c: 0, t: 'none', el: 'gold', q: 1, tier: 0, d: u => `Turns ${u ? '3 random buildings' : 'a random building'} into gold.` },
    merqu: { n: 'Quicksilver', c: 1, t: 'none', el: 'gold', q: 1, tier: 1, d: u => `For this turn, everything goes up two steps at once.${u ? ' Costs nothing.' : ''}` },
    aquar: { n: 'Aqua regia', c: 1, t: 'none', el: 'hit', tier: 1, d: u => `Dissolves gold: all of it falls, wherever it is.${u ? ' Draw 2.' : ''}` },
    homnc: { n: 'Homunculus', c: 1, t: 'tile', el: 'gold', tier: 2, d: u => `Runs from here to the ${u ? 6 : 4} closest buildings, takes each one step up and hits it for 1.` },
    phils: { n: 'Philosopher’s stone', c: 2, t: 'nine', el: 'gold', q: 1, tier: 2, d: u => `Everything on 9 tiles turns to gold.${u ? ' Costs 1.' : ''}` },
    magnu: { n: 'Magnum opus', c: 3, t: 'none', el: 'gold', tier: 3, d: u => `Everything goes one step up. Then all gold falls.${u ? ' Costs 2.' : ''}` }
  }, '#b98a1e', 'alch'),
  free: 'merqu', cheap: 'phils', less: 'magnu',
  rel: { catal: { n: 'Catalyst', tier: 2, d: 'When something turns to gold, a building next to it goes one step up.' }, fumes: { n: 'Fumes', tier: 2, d: 'Gold that falls hits the 4 next to it for 1.' }, leadg: { n: 'Pocket money', tier: 3, d: 'Every 5th golden building that falls gives you 1 faith.' } },
  lb: ['Golden touch', 'When gold falls, the 4 next to it go one step up.'], lc: ['Elixir', 1, 'none', 'gold', u => `Turns ${u ? 5 : 3} random buildings to gold, worth twice as much as other gold.`],
  u: ['The great work', 'none', 'Everything on the island goes up two steps. Then all the gold falls.'], v: ['Universal solvent', 'It rains acid. Everything is hit for 2, and steel for 3.'],
  asc: 'Wood turns straight into steel.',
  perks: [{ d: 'Every island starts with 3 golden buildings.' }, { d: 'Two Transmutes start strengthened.', up: 'trans trans' }, { d: 'Acid hits 1 harder.' }],
  quest: { k: 'golds', n: 4, d: '???' }, secret: 1
});

/* ---- the Mayor: a town of his own ---- */
god('mayor', {
  n: 'The Mayor', d: 'Builds his own town on the free tiles. After every turn it needs more room and pushes against all that stands next to it: for 1, and 1 harder for every 3 of his houses that stand together. The first 2 are already there.', fam: 'k',
  deck: 'cotta cotta cotta cotta opend opend evict evict bulld plann', learn: 'cityh parad annex tollr metro',
  cards: T_({
    cotta: { n: 'New house', c: 0, t: 'tile', el: 'build', q: 1, tier: 0, d: u => `Builds ${u ? '2 of your houses' : 'one of your houses'} on the closest free ${u ? 'tiles' : 'tile'}.` },
    opend: { n: 'Grand opening', c: 1, t: 'none', el: 'build', tier: 0, d: u => `Your town pushes right now${u ? ', 1 harder' : ''}, just like after a turn.` },
    evict: { n: 'Eviction', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => `Hits a building for ${u ? 6 : 4}. If it falls, one of your houses goes up right there.` },
    bulld: { n: 'Bulldozer', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => `Clears a whole row: hits everything for ${u ? 3 : 2}.` },
    plann: { n: 'Town plan', c: 0, t: 'none', el: '', tier: 0, d: u => `Draw ${u ? 3 : 2}.` },
    cityh: { n: 'Town hall', c: 1, t: 'tile', el: 'build', q: 1, tier: 1, d: u => `Builds a town hall here or next to it. It counts as 4 houses.${u ? ' Costs nothing.' : ''}` },
    parad: { n: 'Street party', c: 0, t: 'none', el: 'build', q: 1, tier: 1, d: u => `Until your next turn, your town pushes ${u ? 2 : 1} harder.` },
    annex: { n: 'Annexation', c: 2, t: 'none', el: 'build', q: 1, tier: 2, d: u => `Your town grows onto up to ${u ? 8 : 6} free tiles right next to it.` },
    tollr: { n: 'Ring road', c: 1, t: 'none', el: 'hit', tier: 2, d: u => `Hits everything around your town for ${u ? 4 : 3}.` },
    metro: { n: 'Metropolis', c: 3, t: 'none', el: 'build', tier: 3, d: u => `Your town pushes right now, and all your houses count together.${u ? ' Costs 2.' : ''}` }
  }, '#3f78c9', 'mayor'),
  free: 'cityh', less: 'metro',
  rel: { fstone: { n: 'Founding stone', tier: 2, d: 'Every island starts with 3 more houses.' }, taxes: { n: 'Property tax', tier: 2, d: 'After every island, you get 1 faith for every 6 houses you’ve built, up to 5.' }, zonin: { n: 'Building permit', tier: 3, d: 'The first 2 buildings your town knocks down every turn make room for new houses of yours.' } },
  lb: ['Boom town', 'Your town pushes twice after every turn.'], lc: ['Twin town', 1, 'none', 'build', u => `Builds ${u ? 5 : 4} houses at once, all together, where they touch the most.`],
  u: ['City limits', 'none', 'Your town grows onto up to 10 free tiles. Then it pushes, and all your houses count together.'], v: ['Redevelopment', 'Everything that stands next to your town is torn down, however tough it is. Without a town, it’s the 6 priciest.'],
  asc: 'Your town pushes against everything within 2 tiles.',
  perks: [{ d: 'Every island starts with 4 of your houses, not 2.' }, { d: 'Two Cottages start strengthened.', up: 'cotta cotta' }, { d: 'Your town pushes 1 harder.' }],
  quest: { k: 'spare', n: 20, d: 'Look after the place: reach an island’s goal while at least 20 buildings are still standing.' }
});

/* ---- the Actor: somebody else every turn ---- */
god('actor', {
  n: 'The Actor', d: 'Plays a different god every turn. His Role cards turn into cards of whoever he is right now. For every 3 gods he has played in this run, chains start 1 higher, up to 4.', fam: 'v',
  deck: 'rolec rolec rolec rolec rolec costu costu bowcu promp monlg', learn: 'improv makeu undst dramq final_',
  cards: T_({
    rolec: { n: 'Role', c: 1, t: 'none', el: '', tier: 0, d: u => `Turns into a card of the god you’re playing this turn${u ? ', strengthened' : ''}.` },
    costu: { n: 'Quick change', c: 0, t: 'none', el: '', tier: 0, d: u => `Puts on another mask. The Roles in your hand change with it.${u ? ' Draw 1.' : ''}` },
    bowcu: { n: 'Take a bow', c: 0, t: 'none', el: '', q: 1, tier: 0, d: u => `Your next chain starts 1 higher for every ${u ? 2 : 3} gods you’ve played, up to ${u ? 10 : 6}.` },
    promp: { n: 'Prompter', c: 1, t: 'copy', el: '', tier: 0, d: u => `Plays your last card again, wherever you like.${u ? ' Costs nothing.' : ''}` },
    improv: { n: 'Improvise', c: 0, t: 'none', el: '', tier: 1, d: u => `A card of any other god comes into your hand${u ? ', strengthened' : ''}. It’s free, and gone after this turn.` },
    makeu: { n: 'Make-up', c: 0, t: 'none', el: '', q: 1, tier: 1, d: u => `Every Role in your hand is strengthened for this turn.${u ? ' Draw 1.' : ''}` },
    undst: { n: 'Understudy', c: 1, t: 'none', el: '', tier: 1, d: u => `Copies ${u ? 'the 2 Roles' : 'the Role'} in your hand that ${u ? 'cost' : 'costs'} the most. ${u ? 'The copies are' : 'The copy is'} free.` },
    monlg: { n: 'Monologue', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => `Hits for ${u ? 3 : 2}, and 1 harder for every 5 gods played. The rest hits the next.` },
    dramq: { n: 'Falling scenery', c: 2, t: 'nine', el: 'hit', tier: 2, d: u => `Drops the whole set on 9 tiles and hits them for ${u ? 5 : 4}.` },
    final_: { n: 'Curtain call', c: 3, t: 'none', el: 'hit', tier: 3, d: u => `${u ? 6 : 4} gods come on stage and play a card on a random building each.` }
  }, '#8e4bc4', 'actor'),
  free: 'promp',
  rel: { extra_: { n: 'A wide range', tier: 2, d: 'Chains start 1 higher for every 2 gods you’ve played, up to 8.' }, metho: { n: 'Method acting', tier: 2, d: 'Every 3rd Role you play costs nothing.' }, encor: { n: 'Standing ovation', tier: 3, d: 'A chain of ×20 or more gives you 1 wrath, once every turn.' } },
  lb: ['Double act', 'You play two gods at the same time.'], lc: ['Lead role', 1, 'none', '', u => `${u ? 3 : 2} of the rarest cards of other gods, free, for this turn.`],
  u: ['The whole cast', 'none', '6 different gods come on stage. Each plays one of their cards, strengthened, on one of the 6 priciest buildings.'], v: ['Tragedy', 'The curtain falls on everything: the whole island is hit for 2.'],
  asc: 'All your Roles are strengthened.',
  perks: [{ d: 'You start every run as if you had already played 3 gods.' }, { d: 'Two Roles start strengthened.', up: 'rolec rolec' }, { d: 'The first Role you play every turn hits 1 harder.' }],
  quest: { k: 'gods', n: 25, d: '???' }, secret: 1
});
}
// how hot the fire is with this much in the hoard
const HEAT = [4, 9, 15, 22, 30, 39, 50, 62], heat = S => { const n = (S.hoard || 0) * (S.asc ? 2 : 1); return 1 + HEAT.filter(x => n >= x).length + (S.god == 'drake' && S.lv >= 10 ? 1 : 0) + (S.roar || 0); };
// how many steps better a card of the Hermit's has become. Shown without a run, it's a new one
const step_ = (k, S) => { if (!k) return 0; const per = S && S.rel.includes('habit') ? 3 : 4; return Math.floor((k.g || 0) * (S && S.asc ? 2 : 1) / per) + (S && S.god == 'hermit' ? (S.rel.includes('lb_hermit') ? 2 : 0) + (S.lv >= 5 ? 1 : 0) : 0); };

function rules(Z, H) {
  const { X, Y, at, D4, B, C, UNIQ, GOD, later, say, fall, DO, lift, put, pick, shuffle, rand, covered, solid, taken, sizeOf, dear, nearest, gap, square, towards, pullDry, tile, perk, stuck, raise, safe, NB, N8 } = Z, { all, has, is, rich, open_, crashes, AIM, ACT, START, DEAL, END, WHY, WON, COST, FELL, OFFER, TAKE, KEEPS, DUD } = H;
  const nine = i => [i, ...N8(i)], four = i => NB(i).filter(j => j >= 0), stands = (S, j) => S.t[j].b && !covered(S, j), rowOf = (S, i) => all(S, (_, j) => Y(j) == Y(i));

  /* ---- the Breeder ---- */
  // S.pets: { i: where, lv: size, n: number }. S.eggs: tiles with an egg on them
  // what they grow into, one form for each size
  const PETN = 'Pip,Nibble,Grumble,Smudge,Flitter,The Duke,Both of Them,The Landlord,Moonwing,Hugs,Cinder,Grandmother,Orchard,Winterback,Rumble,The First One'.split(','), form = lv => Math.min(16, Math.max(1, lv));
  // and what only this one can do
  const PETP = ['So small that nothing protects against it.', 'Bites the weakest building, not the closest.', 'Bites 1 harder.', 'What it brings down counts twice in the chain.', 'Flies straight to the priciest building.', 'What he brings down is worth half as much again.', 'Two heads: every bite also hits a building next to it for 1.', 'Nothing new is built within 2 tiles of him.', 'What it bites falls asleep. Sleeping buildings take double damage.', 'The first building it hugs falls, however tough it is.', 'What it bites catches fire.', 'Lays an egg after every turn.', 'Feeds the others: they all bite once more.', 'What it bites freezes. Ice doubles damage.', 'Bites like lightning, and runs on through steel and water.', 'Every bite hits all 9 tiles.'];
  const pets = S => S.pets = S.pets || [], biteN = (S, p) => 2 + (has(S, 'teeth') ? 1 : 0) + (p && p.lv == 3 ? 1 : 0), bitesOf = (S, p) => p.lv + (has(S, 'packh') ? 1 : 0) + (S.meat || 0) + (S.pets.some(q => q !== p && q.lv == 13) ? 1 : 0);
  // an egg and a monster each need a tile of their own: no building, no other egg, no other monster. Without one they squeeze in where it's closest
  const roomy = (S, j, me) => { const t = S.t[j]; return !t.b && !t.sea && !t.volc && !solid(S, j) && !(S.eggs || []).includes(j) && !pets(S).some(p => p !== me && p.i === j); };
  const nestAt = (S, i, me) => roomy(S, i, me) ? i : all(S, (_, j) => roomy(S, j, me)).sort((a, b) => gap(i, a) - gap(i, b) || a - b)[0] ?? i, nests = (S, n, look) => { const L = all(S, (_, j) => roomy(S, j)); return (look ? L : shuffle(S, L)).slice(0, n); };
  const resting = S => { for (const p of pets(S)) p.i = nestAt(S, p.i, p); }; DO.petrest = w => resting(w.S);
  const newPet = (S, i, lv = 1) => { const p = { i, lv, n: S.id++ }; pets(S).push(p); return p; };
  // two of the same size become one, until nobody has a double any more
  function merges(S, w, t = 0) { for (let g = 0; g < 40; g++) { const L = pets(S); let a = -1, b = -1; for (let x = 0; x < L.length && a < 0; x++) for (let y = x + 1; y < L.length; y++) if (L[x].lv == L[y].lv) { a = x; b = y; break; } if (a < 0) return t; const A = L[a], E = L[b]; L.splice(b, 1); A.lv++; if (w) { w.ev.push({ t: (w.t || 0) + t, k: 'merged', i: A.i, from: E.i, n: A.n, o: E.n, lv: A.lv }); t += .5; } } return t; }
  const hatch = (S, w, L) => { L.forEach((i, z) => { for (let q = 0; q < (has(S, 'lb_egg') ? 2 : 1); q++) { const p = newPet(S, i); if (w) w.ev.push({ t: (w.t || 0) + z * .15 + q * .2, k: 'hatched', i, n: p.n }); } }); const t = L.length ? L.length * .15 + .6 : 0; return merges(S, w, t); };
  // one monster after the other. n: how often it bites, to: where it starts, seen: what it leaves for others
  DO.petgo = (w, id, n, to, hard, first) => { const S = w.S, p = pets(S).find(p => p.n == id); if (!p || n < 1) return; const a = p.i, f = form(p.lv), free = j => !covered(S, j) && S.t[j].hp > (w.pend_?.[j] || 0), pickOf = v => all(S, (t, j) => t.b && free(j)).sort((x, y) => v(x) - v(y) || gap(a, x) - gap(a, y) || x - y)[0] ?? -1; let j = to != null && stands(S, to) ? to : f == 2 ? pickOf(j => S.t[j].hp) : f == 5 ? pickOf(j => -B[S.t[j].b].v * Math.max(1, S.t[j].gold || 0)) : nearest(S, to ?? a, free); if (j < 0) j = nearest(S, to ?? a, j => !covered(S, j)); if (j < 0) return; const t = S.t[j], d = f == 10 && first && !UNIQ.has(t.b) ? Math.max(biteN(S, p) + hard, t.hp + 2) : biteN(S, p) + hard; (w.pend_ = w.pend_ || {})[j] = (w.pend_[j] || 0) + d; p.i = j; say(w, 'petrun', j, { from: a, n: id, lv: p.lv }); later(w, .34, 'petbite', id, j, d, n, hard, p.lv); };
  DO.petbite = (w, id, j, d, n, hard, lv) => {
    const S = w.S, t = S.t[j], f = form(lv), had = t.b, def = t.def, g = t.gold || 0; w.pend_[j] -= d; if (f > 6 && had && lv != 8 && lv < 12 || f > 13) say(w, 'petpow', j, { f });
    if (f == 1) t.def = null; if (f == 6 && had) t.gold = Math.max(1, g) * 1.5; if (f == 15) { w.zap.delete(j); DO.zap(w, j, d); } else DO.hit(w, j, d, 'beast', -1);
    if (t.b) { if (f == 1) t.def = def; if (f == 6) t.gold = g; if (f == 9 && safe(S, t) != 'alarm' && !t.zzz && !covered(S, j)) { t.zzz = 1; say(w, 'zzz', j); } if (f == 14) later(w, .05, 'freeze', j); } else if (had && f == 4) w.chain++;
    if (f == 7 && had) { const m = NB(j).filter(m => m >= 0 && stands(S, m)).sort((a, b) => S.t[a].hp - S.t[b].hp || a - b)[0]; if (m != null) later(w, .1, 'hit', m, 1, 'beast', towards(j, m)); } if (f == 11) later(w, .08, 'fire', j, 1); if (f == 16) N8(j).forEach(m => later(w, .08, 'hit', m, d, 'beast', towards(j, m)));
    if (n > 1) later(w, .12, 'petgo', id, n - 1, null, hard);
  };
  const everyone = (S, w, mul, to, hard = 0, t0 = 0) => pets(S).slice().sort((a, b) => b.lv - a.lv).forEach((p, z) => w.q.push({ t: t0 + z * .12, s: w.seq++, f: 'petgo', a: [p.n, bitesOf(S, p) * mul + (to != null && is(S, 'egg') && perk(S, 2) ? 1 : 0), to, hard, 1] })) || w.q.push({ t: 900, s: w.seq++, f: 'petrest', a: [] });
  const layAt = (S, w, i, t = 0) => { w.ev.push({ t, k: 'egglaid', i }); if (has(S, 'incub')) { hatch(S, w, [i]); } else (S.eggs = S.eggs || []).push(i); };
  DUD.eggla = (S, k, i) => { const t = S.t[i]; return (S.eggs || []).includes(i) ? 'There’s already an egg here.' : pets(S).some(p => p.i === i) ? 'One of your monsters is sitting here.' : roomy(S, i) ? '' : t.b ? 'An egg needs a free tile, and there’s a building here.' : 'An egg can’t lie here.'; };
  WHY.clutc = 'There’s no free tile for an egg.'; DUD.clutc = S => nests(S, 1, 1).length ? null : WHY.clutc;
  ACT.eggla = (S, w, { i, u }) => { layAt(S, w, nestAt(S, i)); if (u) pullDry(S, 1); }; ACT.clutc = (S, w, { u }) => nests(S, u ? 4 : 3).forEach((j, z) => layAt(S, w, j, z * .15)); ACT.fetch = (S, w, { i, u }) => everyone(S, w, 1, i, u ? 1 : 0); ACT.whisl = (S, w) => { w.ev.push({ t: 0, k: 'whistl', i: Z.MID }); everyone(S, w, S.asc ? 2 : 1, null, 0, .4); };
  const grow = (S, w, p) => { if (!p) return; p.lv++; w.ev.push({ t: 0, k: 'petgrow', i: p.i, n: p.n, lv: p.lv }); merges(S, w, .5); }, bySize = S => pets(S).slice().sort((a, b) => a.lv - b.lv); DUD.treat = S => S.fed ? WHY.fed : null; ACT.treat = (S, w, { u }) => { if (S.fed) return; S.fed = 1; grow(S, w, bySize(S)[0]); if (u) pullDry(S, 1); }; ACT.molts = (S, w, { u }) => { const L = bySize(S), a = L.at(-1), b = L[0]; grow(S, w, a); if (u && b != a && pets(S).includes(b)) grow(S, w, b); };
  ACT.pounc = (S, w, { i, u, T, add }) => { const p = bySize(S).at(-1); if (!p) return; const n = Math.ceil(p.lv / 2) + (u ? 1 : 0) + (has(S, 'teeth') ? 1 : 0); w.ev.push({ t: 0, k: 'petjump', i, from: p.i, n: p.n, lv: p.lv }); p.i = i; add(900, 'petrest'); T.forEach(j => add(.75, 'hit', j, n, 'beast', j == i ? -1 : towards(i, j))); };
  AIM.growl = S => [...new Set(pets(S).flatMap(p => nine(p.i)))]; ACT.growl = (S, w, { u, T, add }) => { pets(S).forEach(p => w.ev.push({ t: 0, k: 'petroar', i: p.i, n: p.n })); T.forEach((j, z) => S.t[j].b && add(.3 + z * .02, 'hit', j, u ? 3 : 2, 'beast', -1)); }; ACT.rawme = (S, w, { u }) => { S.meat = (S.meat || 0) + (u ? 2 : 1); w.ev.push({ t: 0, k: 'meat', i: Z.MID }); }; ACT.matri = (S, w) => { w.ev.push({ t: 0, k: 'whistl', i: Z.MID, big: 1 }); everyone(S, w, 2, null, 0, .5); };
  ACT.lc_egg = (S, w, { u }) => { const b = bySize(S).at(-1), p = newPet(S, nestAt(S, b ? b.i : Z.MID), b ? Math.max(1, b.lv - 1) : 2); w.ev.push({ t: 0, k: 'hatched', i: p.i, n: p.n, gold: 1, lv: p.lv }); const t = merges(S, w, .8); if (u) everyone(S, w, 1, null, 0, t + .2); };
  ACT.u_egg = (S, w) => { w.ev.push({ t: 0, k: 'whistl', i: Z.MID, big: 1 }); if (!pets(S).length) newPet(S, nestAt(S, Z.MID), 3); everyone(S, w, 3, null, 0, .8); }; ACT.v_egg = (S, w) => { const L = nests(S, 8); L.forEach((j, z) => w.ev.push({ t: z * .08, k: 'egglaid', i: j })); w.t = 1; const t = hatch(S, w, L); w.t = 0; everyone(S, w, 2, null, 0, 1.4 + t); };
  START.egg = (S, h) => { S.eggs = []; S.meat = 0; if (!S.pets || !S.pets.length) S.pets = [{ i: Z.MID, lv: 2, n: S.id++ }]; const L = S.pets; S.pets = []; const Q = nests(S, L.length + 2); S.pets = L; L.forEach((p, z) => { p.i = Q[z] ?? Z.MID; }); if (h.perk(0)) S.eggs.push(...Q.slice(L.length)); };
  DEAL.egg = S => { S.fed = 0; resting(S); };
  END.egg = (S, after) => { const e = S.eggs || []; S.eggs = []; if (!e.length && !pets(S).length) return; after('fetch', e[0] ?? pets(S)[0].i, w => { const t = e.length ? hatch(S, w, e) : 0; everyone(S, w, S.asc ? 2 : 1, null, 0, t + .1); }); S.meat = 0; for (const p of pets(S)) if (p.lv == 12) { const j = nests(S, 1)[0]; if (j != null) S.eggs.push(j); } };
  H.api.kept_ = (S, i) => is(S, 'egg') && pets(S).some(p => p.lv == 8 && square(p.i, i) <= 2); WHY.fed = 'They’ve had their treat for this turn.'; WHY.treat = WHY.fetch = WHY.pounc = WHY.growl = WHY.whisl = 'You have no monsters yet.';

  /* ---- the Dragon ---- */
  const cone = i => { const o = [i]; for (let z = 1; z < 3; z++) for (let a = -z; a <= z; a++) { const j = at(X(i) + a, Y(i) - z); if (j >= 0) o.push(j); } return o; }, coneD = (i, d) => { const [a, b] = D4[d], o = [i]; for (let z = 1; z < 3; z++) for (let q = -z; q <= z; q++) { const j = at(X(i) + a * z + b * q, Y(i) + b * z + a * q); if (j >= 0) o.push(j); } return o; };
  const worthH = (S, i, u) => ({ wood: 1, brick: 2, steel: 3 })[B[S.t[i].b].m] + (u ? 1 : 0) + (has(S, 'shiny') ? 1 : 0), hoards = (S, w, n, i, t = 0) => { S.hoard = Math.max(0, (S.hoard || 0) + n); w.ev.push({ t: w.t + t, k: 'hoard', i, n: S.hoard, d: n }); };
  DO.flame_ = (w, j, n, d) => { const S = w.S; DO.hit(w, j, n, 'fire', d); if (has(S, 'embrd') && S.t[j].b) DO.fire(w, j, 1, 1); }; const burnCone = (S, w, i, d, more, t = 0) => { const T = d == 3 ? cone(i) : coneD(i, d), n = heat(S) + more; if (!w.hot_) { w.hot_ = 1; w.chain += heat(S) - 1; w.from = Math.max(w.from, w.chain); } w.q.push({ t, s: w.seq++, f: 'breathe', a: [i, d, n] }); T.forEach(j => w.q.push({ t: t + .45 + Math.max(Math.abs(X(j) - X(i)), Math.abs(Y(j) - Y(i))) * .14, s: w.seq++, f: 'flame_', a: [j, n, d] })); };
  DO.breathe = (w, i, d, n) => say(w, 'breath_', i, { d, n }); AIM.breat = (S, k, i) => cone(i); ACT.breat = (S, w, { i, u, add }) => { burnCone(S, w, i, 3, u ? 1 : 0); if (has(S, 'lb_drake')) add(1, 'head2'); }; DO.head2 = w => { const S = w.S, j = dear(S, 9).filter(j => !covered(S, j))[0]; if (j != null) { const q = w.q.length; burnCone(S, w, j, 3, 0, w.t); } };
  // taken home, however tough it is
  const carry = (S, w, i, u, t = 0, mul = 1) => { if (!S.t[i].b) return 0; if (UNIQ.has(S.t[i].b) || stuck(S, i)) { w.ev.push({ t, k: 'block', i }); return 0; } const n = worthH(S, i, u) * mul; w.kinds.pull = 1; w.q.push({ t, s: w.seq++, f: 'carried_', a: [i, n] }); return n; }; DO.carried_ = (w, i, n) => { const S = w.S; if (!S.t[i].b) return; say(w, 'carried', i, { b: S.t[i].b }); fall(w, i, -1, 'pull', 1); S.t[i].rub = 0; hoards(S, w, n, i, .5); }; ACT.plund = (S, w, { i, u }) => { carry(S, w, i, u); }; ACT.talon = (S, w, { i, u, add }) => { w.ev.push({ t: 0, k: 'clawed', i }); add(.35, 'claws', i, u); }; DO.claws = (w, i, u) => { const S = w.S, had = S.t[i].b; DO.hit(w, i, u ? 6 : 4, 'blow', 3); if (had && !S.t[i].b) hoards(S, w, u ? 2 : 1, i); };
  ACT.napgo = (S, w, { u }) => { const n = Math.min(u ? 3 : 2, Math.floor((S.hoard || 0) / 12)); S.wrath += n; w.ev.push({ t: 0, k: 'napped', i: Z.MID, n, h: S.hoard || 0 }); pullDry(S, 1); }; ACT.roard = (S, w, { u }) => { S.roar = (S.roar || 0) + (u ? 2 : 1); w.ev.push({ t: 0, k: 'roar_', i: Z.MID }); };
  AIM.flyby = (S, k, i) => all(S, (_, j) => Math.abs(Y(j) - Y(i)) < 2); const burnRow = (S, w, T, n, t) => T.forEach(j => w.q.push({ t: t + X(j) * .11, s: w.seq++, f: 'flame_', a: [j, n, 0] })); ACT.flyby = (S, w, { i, T }) => { w.ev.push({ t: 0, k: 'flown', i, to: T }); burnRow(S, w, T, heat(S), .5); }; ACT.tribt = (S, w, { u }) => all(S, (t, j) => open_(S, j) && !stuck(S, j)).sort((a, b) => -rich(S)(a, b)).slice(0, u ? 4 : 3).forEach((j, z) => carry(S, w, j, 0, z * .2));
  ACT.molte = (S, w, { i, u, T, add }) => { const n = heat(S) + (u ? 3 : 2); hoards(S, w, -3, i); w.ev.push({ t: 0, k: 'molten', i }); T.forEach(j => add(.6 + square(i, j) * .12, 'flame_', j, n, j == i ? -1 : towards(i, j))); }; AIM.wyrms = S => { const m = Z.N >> 1; return [...new Set([[at(m, Z.N - 1), 3], [at(0, m), 0], [at(m, 0), 1], [at(Z.N - 1, m), 2]].flatMap(([i, d]) => coneD(i, d)))]; }; ACT.wyrms = (S, w) => { const m = Z.N >> 1; [[at(m, Z.N - 1), 3], [at(0, m), 0], [at(m, 0), 1], [at(Z.N - 1, m), 2]].forEach(([i, d], z) => burnCone(S, w, i, d, 0, z * .3)); };
  ACT.lc_drake = (S, w, { u }) => dear(S, 30).filter(j => open_(S, j) && !stuck(S, j)).slice(0, u ? 5 : 3).forEach((j, z) => carry(S, w, j, 0, z * .25, 2)); ACT.u_drake = (S, w) => { for (let y = Z.N - 1; y >= 0; y--) { const T = all(S, (_, j) => Y(j) == y); w.ev.push({ t: (Z.N - 1 - y) * .35, k: 'flown', i: T[0], to: T, back: (Z.N - y) % 2 }); burnRow(S, w, T, heat(S), .4 + (Z.N - 1 - y) * .35); } };
  ACT.v_drake = (S, w, { add }) => { const n = Math.min(30, Math.max(8, (S.hoard || 0) >> 1)); for (let z = 0; z < n; z++) add(1.2 + z * .09, 'coin', 2); }; START.drake = (S, h) => { if (S.hoard == null) S.hoard = 6; if (h.perk(0)) S.hoard += 2; S.roar = 0; }; END.drake = S => { S.roar = 0; }; WON.drake = S => { if (has(S, 'scale')) S.hoard += 4; return 0; }; WHY.napgo = 'It takes at least 12 in your hoard.';

  /* ---- the Hermit ---- */
  const HC = HERMIT.split(' '), stepOf = (S, k) => step_(S.deck.find(c => c.n == k.n) || k, S), learns = (S, k, n = 1) => { for (const L of [S.deck, S.hand, S.disc, S.draw]) for (const c of L) if (c.n == k.n && c !== k) c.g = (k.g || 0) + n; k.g = (k.g || 0) + n; };
  // his own cards: count how often they're played, and add what Deep calm and the first card of the turn give
  const wise = (id, f) => { ACT[id] = (S, w, o) => { const { k, u } = o, was = stepOf(S, k), g = was + 0, first = is(S, 'hermit') && perk(S, 2) && S.played == 1 ? 1 : 0, more = (u ? 1 : 0) + (C[id].q || id == 'soupc' ? 0 : (S.calm_ || 0) + first); if (!C[id].q && id != 'soupc') S.calm_ = 0; if (has(S, 'simpl') && S.deck.length < 7 && C[id].el) { w.chain += 3; w.from = w.chain; } f(S, w, { ...o, g, more }); if (k.n && is(S, 'hermit')) { learns(S, k); if (stepOf(S, k) > was) w.ev.push({ t: .1, k: 'better', i: o.i, id, n: stepOf(S, k) }); } }; COST[id] = (S, c) => has(S, 'oldfr') && !S.played ? 0 : c; };
  wise('staff_', (S, w, { i, g, more, T, add }) => { w.ev.push({ t: 0, k: 'staff', i }); T.forEach(j => add(.35, 'hit', j, (j == i ? 2 + g : 1 + (g >> 1)) + more, 'blow', j == i ? -1 : towards(i, j))); }); wise('pebbl', (S, w, { i, g, more, add }) => { w.ev.push({ t: 0, k: 'pebble', i }); add(.45, 'hit', i, 1 + g + more, 'blow', -1); }); wise('lantr', (S, w, { i, g, more, T, add }) => { w.ev.push({ t: 0, k: 'lantern', i }); T.forEach(j => add(.3 + square(i, j) * .15, 'hit', j, 1 + (g >> 1) + more, 'fire', j == i ? -1 : towards(i, j))); });
  AIM.trail = (S, k, i) => rowOf(S, i); wise('trail', (S, w, { i, g, more, T, add }) => { w.ev.push({ t: 0, k: 'walked', i, to: T }); T.forEach((j, z) => S.t[j].b && add(.2 + z * .12, 'hit', j, 1 + (g + 1 >> 1) + more, 'blow', 0)); }); wise('breah', (S, w, { g, more }) => { S.calm_ = (S.calm_ || 0) + 1 + (g >> 1) + more; w.ev.push({ t: 0, k: 'calm_', i: Z.MID, n: S.calm_ }); });
  AIM.echov = (S, k, i) => S.last && C[S.last.id].own == 'hermit' && S.last.id != 'echov' ? AIM[S.last.id] ? AIM[S.last.id](S, S.last, i, S.last.u) : C[S.last.id].t == 'nine' ? nine(i) : C[S.last.id].t == 'plus' ? [i, ...four(i)] : [i] : [i];
  wise('echov', (S, w, { i, g, more, add }) => { const L = S.last, id = L && L.id != 'echov' && C[L.id].own == 'hermit' ? L.id : 'pebbl', d = S.deck.find(c => c.id == id) || { id, g: 0 }; w.ev.push({ t: 0, k: 'echo_', i }); S.calm_ = g + more; ACT[id](S, w, { k: { id, u: d.u, g: d.g }, i, u: d.u, add: (t, f, ...a) => add(t + .3, f, ...a), T: AIM[id] ? AIM[id](S, d, i, d.u) : C[id].t == 'nine' ? nine(i) : C[id].t == 'plus' ? [i, ...four(i)] : [i] }); });
  wise('mossg', (S, w, { g, u, more, add }) => shuffle(S, all(S, (t, j) => stands(S, j))).slice(0, 6 + 2 * g + (u ? 3 : 0)).forEach((j, z) => { w.ev.push({ t: z * .07, k: 'mossy', i: j }); add(.3 + z * .07, 'hit', j, 1 + more - (u ? 1 : 0), 'blow', -1); })); AIM.owlcl = (S, k, i, u) => dear(S, 60).filter(j => !covered(S, j)).slice(0, 2 + stepOf(S, k) + (u ? 1 : 0)); wise('owlcl', (S, w, { u, more, T, add }) => T.forEach((j, z) => { w.ev.push({ t: z * .3, k: 'owl', i: j, from: T[z - 1] }); add(.4 + z * .3, 'hit', j, 2 + more - (u ? 1 : 0), 'beast', -1); }));
  wise('soupc', (S, w, { g, u }) => { S.wrath += Math.min(3, 1 + (g + (u ? 1 : 0) >> 1)); w.ev.push({ t: 0, k: 'wrath', i: Z.MID }); }); AIM.silnc = S => all(S, t => t.b); wise('silnc', (S, w, { g, more, T, add }) => { w.ev.push({ t: 0, k: 'silence', i: Z.MID }); T.forEach(j => add(.9 + square(Z.MID, j) * .06, 'hit', j, 1 + (g >> 1) + more, 'blow', -1)); });
  ACT.lc_hermit = (S, w, { k, u }) => { S.hand.filter(c => HC.includes(c.id) && c.n != k.n).forEach(c => learns(S, c, u ? 4 : 3)); w.ev.push({ t: 0, k: 'calm_', i: Z.MID, n: 0 }); }; const steps = S => S.deck.filter(c => HC.includes(c.id)).reduce((a, c) => a + step_(c, S), 0); ACT.u_hermit = (S, w, { add }) => { const n = 1 + Math.floor(steps(S) / 6); w.ev.push({ t: 0, k: 'quake', i: Z.MID }); all(S, t => t.b).forEach(j => add(.8 + Y(j) * .12, 'hit', j, n, 'blow', 1)); };
  ACT.v_hermit = (S, w, { add }) => { for (let z = 0; z < 8; z++) add(.3 + z * .45, 'boulder', z); }; DO.boulder = (w, z) => { const S = w.S, { N } = Z; let b = 0, bv = -1; for (let q = 0; q < N * 2; q++) { const L = all(S, (_, j) => (q < N ? X(j) : Y(j)) == q % N), v = L.reduce((a, j) => a + (stands(S, j) ? 2 / S.t[j].hp + B[S.t[j].b].v / 900 : 0), 0) * (w.roll_?.has(q) ? .3 : 1); if (v > bv) { bv = v; b = q; } } (w.roll_ = w.roll_ || new Set()).add(b); const L = all(S, (_, j) => (b < N ? X(j) : Y(j)) == b % N); say(w, 'bouldr', L[0], { to: L }); L.forEach((j, q) => later(w, .15 + q * .09, 'hit', j, 2, 'blow', b < N ? 1 : 0)); };
  // what he's offered are his own cards: a new one, or one he has gets a step better
  OFFER.hermit = (S, n) => { const L = shuffle(S, HC.filter(id => Z.isOpen(S, id))), have = id => S.deck.some(c => c.id == id); return L.sort((a, b) => (S.deck.length > 6 ? have(b) - have(a) : 0)).slice(0, n).map(id => ({ id, u: 0, grow: have(id) ? 1 : 0, g: S.deck.find(c => c.id == id)?.g || 0 })); }; TAKE.hermit = (S, c) => { const d = S.deck.find(q => q.id == c.id); if (!d) return false; d.g = (d.g || 0) + (has(S, 'habit') ? 3 : 4); return true; }; START.hermit = S => { S.calm_ = 0; }; END.hermit = S => { S.calm_ = 0; }; WHY.echov = 'You haven’t played anything he could repeat.';

  /* ---- the Alchemist ---- */
  const UP = { wood: 'house', brick: 'office' }, isGold = t => t.gold > 1;
  DO.step_ = (w, j, n = 1, worth = 1.5) => { const S = w.S, t = S.t[j]; if (!t.b || isGold(t)) return; if (UNIQ.has(t.b) || covered(S, j)) { say(w, 'block', j); return; } for (let z = 0; z < n && !isGold(t); z++) { let m = B[t.b].m; if (m == 'steel') { t.gold = worth; t.hp = 1; t.def = null; } else { let b = UP[m]; if (m == 'wood' && S.asc && is(S, 'alch')) b = 'office'; if (B[t.b].tall && b == 'house') b = 'flats'; const a = t.air; t.b = b; t.hp = B[b].hp; t.def = null; t.big = 0; t.air = a; } } say(w, 'alchem', j, { b: t.b, gold: isGold(t) ? 1 : 0 }); if (isGold(t) && has(S, 'catal')) { const m = four(j).filter(m => S.t[m].b && !isGold(S.t[m]) && !UNIQ.has(S.t[m].b) && !covered(S, m)).sort(rich(S))[0]; if (m != null && (w.cat_ = (w.cat_ || 0) + 1) < 25) later(w, .2, 'step_', m, 1); } };
  const goldNow = (S, j) => ({ wood: S.asc ? 2 : 3, brick: 2, steel: 1 })[B[S.t[j].b].m], twice = S => S.merc ? 2 : 1, ups = (S, w, L, n, dt = .05, t0 = .15) => L.forEach((j, z) => w.q.push({ t: t0 + z * dt, s: w.seq++, f: 'step_', a: [j, n] }));
  ACT.trans = (S, w, { i, u }) => ups(S, w, [i], (u ? 2 : 1) * twice(S)); AIM.cauld = (S, k, i, u) => u ? nine(i) : [i, ...four(i)]; ACT.cauld = (S, w, { i, T }) => { w.ev.push({ t: 0, k: 'cauldron', i }); ups(S, w, T.filter(j => S.t[j].b), twice(S), .06, .4); }; ACT.phial = (S, w, { u }) => ups(S, w, shuffle(S, all(S, (t, j) => open_(S, j) && !isGold(t))).slice(0, u ? 3 : 1), 3, .2);
  const acidN = (S, j, n) => n + (S.t[j].b && B[S.t[j].b].m == 'steel' && !isGold(S.t[j]) ? 1 : 0); AIM.acids = (S, k, i, u) => u ? nine(i) : [i, ...four(i)]; ACT.acids = (S, w, { i, T, add }) => { w.ev.push({ t: 0, k: 'acid', i }); T.forEach(j => S.t[j].b && add(.4 + square(i, j) * .1, 'hit', j, acidN(S, j, 1 + (is(S, 'alch') && perk(S, 2) ? 1 : 0)), 'blow', -1)); }; ACT.merqu = (S, w) => { S.merc = 1; w.ev.push({ t: 0, k: 'quicks', i: Z.MID }); };
  const golds = S => all(S, (t, j) => t.b && isGold(t) && !covered(S, j)); AIM.aquar = S => golds(S); DO.melts = w => { golds(w.S).forEach((j, z) => later(w, z * .09, 'dissolve', j)); }; DO.dissolve = (w, j) => { const S = w.S; if (!S.t[j].b || !isGold(S.t[j])) return; say(w, 'dissolved', j); if (UNIQ.has(S.t[j].b)) DO.hit(w, j, 4, 'blow', -1); else fall(w, j, -1, 'blow'); }; ACT.aquar = (S, w, { u, add }) => { add(.3, 'melts'); if (u) pullDry(S, 2); };
  ACT.homnc = (S, w, { i, u, add }) => { const L = all(S, (t, j) => stands(S, j)).sort((a, b) => gap(i, a) - gap(i, b) || rich(S)(a, b)).slice(0, u ? 6 : 4); L.forEach((j, z) => { w.ev.push({ t: z * .35, k: 'homrun', i: j, from: z ? L[z - 1] : i }); add(.3 + z * .35, 'step_', j, twice(S)); add(.4 + z * .35, 'hit', j, 1, 'blow', -1); }); }; ACT.phils = (S, w, { i, T }) => { w.ev.push({ t: 0, k: 'cauldron', i, big: 1 }); ups(S, w, T.filter(j => S.t[j].b), 3, .07, .5); };
  ACT.magnu = (S, w, { add }) => { const L = all(S, t => t.b).sort((a, b) => square(Z.MID, a) - square(Z.MID, b)); w.ev.push({ t: 0, k: 'cauldron', i: Z.MID, big: 1 }); ups(S, w, L, twice(S), .03, .5); add(1.4 + L.length * .03, 'melts'); }; ACT.lc_alch = (S, w, { u }) => shuffle(S, all(S, (t, j) => open_(S, j) && !isGold(t))).slice(0, u ? 5 : 3).forEach((j, z) => w.q.push({ t: .2 + z * .15, s: w.seq++, f: 'step_', a: [j, 3, 3] }));
  ACT.u_alch = (S, w, { add }) => { const L = all(S, t => t.b).sort((a, b) => square(Z.MID, a) - square(Z.MID, b)); ups(S, w, L, 2, .03, .8); add(2 + L.length * .03, 'melts'); }; ACT.v_alch = (S, w, { add }) => all(S, t => t.b).forEach((j, z) => add(.8 + (z * 7 % 13) * .08, 'hit', j, acidN(S, j, 2), 'blow', -1));
  FELL.alch = (w, i, o) => { const S = w.S; if (!(o.gold > 1)) return; if (has(S, 'fumes')) for (const j of four(i)) if (S.t[j].b) later(w, .3, 'hit', j, 1, 'blow', towards(i, j)); if (has(S, 'lb_alch')) for (const j of four(i)) if (S.t[j].b) later(w, .2, 'step_', j, 1); if (has(S, 'leadg') && (S.auri = (S.auri || 0) + 1) % 5 == 0) { S.faith++; w.ev.push({ t: w.t, k: 'faith', n: 1, i }); } };
  START.alch = (S, h) => { S.merc = 0; if (h.perk(0)) shuffle(S, all(S, (t, j) => open_(S, j))).slice(0, 3).forEach(j => { const t = S.t[j]; if (B[t.b].m == 'wood') t.b = 'office'; else if (B[t.b].m == 'brick') t.b = 'office'; t.gold = 1.5; t.hp = 1; t.def = null; }); }; END.alch = S => { S.merc = 0; }; WHY.aquar = 'There’s no gold on this island.'; WHY.trans = 'This is as good as it gets.';

  /* ---- the Mayor ---- */
  // t.may: 1 is one of his houses, 4 a town hall
  const lot = (S, i) => { let b = -1; for (let j = 0; j < Z.NN; j++) if (!S.t[j].b && !solid(S, j) && !covered(S, j) && !taken(S, j) && (b < 0 || gap(i, j) < gap(i, b))) b = j; return b; }, houses = S => all(S, t => t.may), builds = (S, w, i, v = 1, t = 0) => { const j = lot(S, i); if (j < 0) return -1; S.t[j].may = v; S.t[j].tree = 0; S.built_ = (S.built_ || 0) + 1; w && w.ev.push({ t: (w.t || 0) + t, k: 'housed', i: j, v }); return j; };
  const quarters = S => { const seen = new Set(), o = []; for (const i of houses(S)) { if (seen.has(i)) continue; const L = [i]; seen.add(i); for (const j of L) for (const m of four(j)) if (S.t[m].may && !seen.has(m)) { seen.add(m); L.push(m); } o.push(L); } return o; }, sizeQ = (S, L) => L.reduce((a, j) => a + S.t[j].may, 0), rimOf = (S, L) => [...new Set(L.flatMap(j => S.asc && is(S, 'mayor') ? all(S, (_, m) => gap(j, m) <= 2 && m != j) : four(j)))].filter(j => !S.t[j].may), pushN = (S, n) => 1 + Math.floor(n / 3) + (is(S, 'mayor') && perk(S, 2) ? 1 : 0) + (S.party || 0);
  DO.pushes = (w, more = 0, whole = 0, permit = 0) => { const S = w.S, Q_ = quarters(S), sum = sizeQ(S, houses(S)); const best = {}; for (const L of Q_) { const n = pushN(S, whole ? sum : sizeQ(S, L)) + more; say(w, 'pushed', L[0], { to: L, n }); for (const j of rimOf(S, L)) if (S.t[j].b) best[j] = Math.max(best[j] || 0, n); } Object.entries(best).forEach(([j, n]) => later(w, .3, 'shoved', +j, n)); };
  DO.shoved = (w, j, n) => { const S = w.S, had = S.t[j].b, from = houses(S).sort((a, b) => gap(a, j) - gap(b, j))[0]; DO.hit(w, j, n, 'blow', from != null ? towards(from, j) : -1); if (had && !S.t[j].b && has(S, 'zonin') && (S.permit || 0) < 2) { S.permit = (S.permit || 0) + 1; later(w, .25, 'movein', j); } }; DO.movein = (w, j) => { const S = w.S; if (S.t[j].b || solid(S, j)) return; S.t[j].may = 1; S.t[j].tree = 0; S.built_ = (S.built_ || 0) + 1; say(w, 'housed', j, { v: 1 }); };
  AIM.cotta = AIM.cityh = (S, k, i) => { const j = lot(S, i); return j < 0 ? [] : [j]; }; ACT.cotta = (S, w, { i, u }) => { builds(S, w, i); if (u) builds(S, w, i, 1, .2); }; ACT.cityh = (S, w, { i }) => { builds(S, w, i, 4); }; AIM.opend = AIM.metro = AIM.tollr = S => quarters(S).flatMap(L => rimOf(S, L)); ACT.opend = (S, w, { u, add }) => add(0, 'pushes', u ? 1 : 0); ACT.metro = (S, w, { add }) => add(0, 'pushes', 0, 1);
  ACT.evict = (S, w, { i, u, add }) => { w.ev.push({ t: 0, k: 'evict', i }); add(.4, 'evicted', i, u ? 6 : 4); }; DO.evicted = (w, i, n) => { const S = w.S, had = S.t[i].b; DO.hit(w, i, n, 'blow', -1); if (had && !S.t[i].b) later(w, .4, 'movein', i); }; AIM.bulld = (S, k, i) => rowOf(S, i); ACT.bulld = (S, w, { i, u, T, add }) => { w.ev.push({ t: 0, k: 'dozer', i, to: T }); T.forEach((j, z) => S.t[j].b && add(.25 + z * .16, 'hit', j, u ? 3 : 2, 'blow', 0)); };
  ACT.plann = (S, w, { u }) => pullDry(S, u ? 3 : 2); ACT.parad = (S, w, { u }) => { S.party = (S.party || 0) + (u ? 2 : 1); w.ev.push({ t: 0, k: 'party', i: Z.MID }); }; const spread = (S, w, n) => { for (let z = 0; z < n; z++) { const L = [...new Set(houses(S).flatMap(four))].filter(j => !S.t[j].b && !solid(S, j) && !covered(S, j) && !taken(S, j)); if (!L.length) return; const j = L.sort((a, b) => four(b).filter(m => S.t[m].b || S.t[m].may).length - four(a).filter(m => S.t[m].b || S.t[m].may).length || a - b)[0]; S.t[j].may = 1; S.t[j].tree = 0; S.built_ = (S.built_ || 0) + 1; w.ev.push({ t: z * .12, k: 'housed', i: j, v: 1 }); } };
  ACT.annex = (S, w, { u }) => spread(S, w, u ? 8 : 6); ACT.tollr = (S, w, { u, T, add }) => { w.ev.push({ t: 0, k: 'ringroad', i: T[0] ?? Z.MID, to: T }); T.forEach((j, z) => S.t[j].b && add(.2 + z * .07, 'hit', j, u ? 4 : 3, 'blow', -1)); }; const spotM = S => all(S, (t, j) => !t.b && !solid(S, j) && !covered(S, j) && !taken(S, j)).sort((a, b) => N8(b).filter(m => S.t[m].b).length - N8(a).filter(m => S.t[m].b).length || a - b)[0];
  ACT.lc_mayor = (S, w, { u }) => { const c = spotM(S); if (c == null) return; for (let z = 0; z < (u ? 5 : 4); z++) builds(S, w, c, 1, z * .15); }; ACT.u_mayor = (S, w, { add }) => { if (!houses(S).length) { const c = spotM(S); if (c != null) builds(S, w, c); } spread(S, w, 10); add(1.8, 'pushes', 0, 1); }; ACT.v_mayor = (S, w, { add }) => { let L = quarters(S).flatMap(L => rimOf(S, L)).filter(j => S.t[j].b); if (!L.length) L = dear(S, 6); [...new Set(L)].forEach((j, z) => add(.6 + z * .1, 'torn', j)); }; DO.torn = (w, j) => { const S = w.S; if (!S.t[j].b) return; if (covered(S, j) || UNIQ.has(S.t[j].b)) return DO.hit(w, j, 4, 'blow', -1); say(w, 'torndown', j); fall(w, j, -1, 'blow'); };
  START.mayor = (S, h) => { S.t.forEach(t => { t.may = 0; }); S.party = S.permit = S.built_ = 0; const n = (h.perk(0) ? 4 : 2) + (has(S, 'fstone') ? 3 : 0), c = spotM(S); if (n && c != null) for (let z = 0; z < n; z++) builds(S, null, c); S.built_ = 0; }; DEAL.mayor = S => { S.permit = 0; }; END.mayor = (S, after) => { if (houses(S).length) for (let z = 0; z < (has(S, 'lb_mayor') ? 2 : 1); z++) after('opend', houses(S)[0] ?? Z.MID, (w, add) => add(0, 'pushes')); S.party = 0; }; WON.mayor = S => has(S, 'taxes') ? Math.min(5, Math.floor((S.built_ || 0) / 6)) : 0;
  WHY.opend = WHY.metro = WHY.tollr = 'You haven’t built any houses yet.'; WHY.annex = 'There’s no town that could grow.'; WHY.cotta = WHY.cityh = 'There’s no free tile left.';

  /* ---- the Actor ---- */
  // whom he can play, and which of their cards work without the rest of their god
  const CAST = {}; for (const id of Z.LOOT) if (C[id] && C[id].own && C[id].own != 'catch' && C[id].tier < 3) (CAST[C[id].own] = CAST[C[id].own] || []).push(id); for (const g in CAST) if (CAST[g].length < 2 || !GOD[g]) delete CAST[g]; const cast = Object.keys(CAST);
  const mask = S => { const o = cast.filter(g => !(S.mask || []).includes(g)), fresh = o.filter(g => !(S.worn || []).includes(g)), m = [pick(S, fresh.length ? fresh : o)]; if (has(S, 'lb_actor')) { const q = o.filter(g => g != m[0]), f = q.filter(g => !(S.worn || []).includes(g)); m.push(pick(S, f.length ? f : q)); } S.mask = m; S.worn = [...new Set([...S.worn || [], ...m])]; return m; };
  const role = (S, c) => { const L = (S.mask || []).flatMap(g => CAST[g]), have = S.hand.map(k => k.id), o = L.filter(id => !have.includes(id)); return { ...c, id: pick(S, o.length ? o : L), role: 1, u: S.asc && is(S, 'actor') ? 1 : c.u }; }, wornN = S => (S.worn || []).length + (perk(S, 0) ? 3 : 0), stageN = S => has(S, 'extra_') ? Math.min(8, wornN(S) >> 1) : Math.min(4, Math.floor(wornN(S) / 3));
  const other_ = S => { const g = pick(S, cast.filter(g => !(S.mask || []).includes(g))); return pick(S, CAST[g]); }, gift = (S, id, u) => { if (S.hand.length < 9) S.hand.push({ id, u: u ? 1 : 0, n: S.id++, free: 1 }); };
  ACT.costu = (S, w, { u }) => { const m = mask(S); w.ev.push({ t: 0, k: 'masked', i: Z.MID, m: m.slice() }); const old = S.hand; S.hand = []; for (const c of old) S.hand.push(c.role && !c.free ? role(S, c) : c); if (u) pullDry(S, 1); }; ACT.bowcu = (S, w, { u }) => { S.omen = Math.max(S.omen || 0, Math.min(u ? 10 : 6, Math.floor(wornN(S) / (u ? 2 : 3)))); w.ev.push({ t: 0, k: 'bows', i: Z.MID }); }; ACT.improv = (S, w, { u }) => { gift(S, other_(S), u); w.ev.push({ t: 0, k: 'masked', i: Z.MID, m: [] }); };
  ACT.makeu = (S, w, { u }) => { S.hand = S.hand.map(k => k.role && !k.u ? { ...k, u: 1, lent: 1 } : k); w.ev.push({ t: 0, k: 'masked', i: Z.MID, m: [] }); if (u) pullDry(S, 1); }; ACT.undst = (S, w, { u }) => { S.hand.filter(k => k.role && !k.free).sort((a, b) => C[b.id].c - C[a.id].c).slice(0, u ? 2 : 1).forEach(k => gift(S, k.id, k.u)); };
  DO.speech = (w, i, n) => { const S = w.S; if (i < 0 || !S.t[i].b || n < 1) return; const h = S.t[i].hp; say(w, 'speech', i, { n }); DO.hit(w, i, n, 'song', -1); const left = n - h; if (left > 0 && !S.t[i].b) { const j = nearest(S, i, j => !covered(S, j)); later(w, .3, 'speech', j, left); } }; ACT.monlg = (S, w, { i, u, add }) => add(0, 'speech', i, (u ? 3 : 2) + Math.floor(wornN(S) / 5)); ACT.dramq = (S, w, { i, u, T, add }) => { w.ev.push({ t: 0, k: 'scenery', i }); T.forEach(j => add(.7, 'hit', j, u ? 5 : 4, 'blow', -1)); };
  DO.cameo = (w, g, i, u) => { const S = w.S, L = CAST[g].filter(id => !['copy'].includes(C[id].t)), id = pick(S, L), a = w.q.length, e = w.ev.length; if (i == null || !S.t[i].b) i = shuffle(S, all(S, (t, j) => stands(S, j)))[0] ?? Z.MID; say(w, 'cameo', i, { g, id }); Z.act(S, w, { id, u }, i, u, 0, r => S.rel.includes(r)); for (const q of w.q.slice(a)) q.t += w.t + .4; for (const q of w.ev.slice(e + 1)) q.t += w.t + .4; };
  ACT.final_ = (S, w, { u, add }) => shuffle(S, cast.slice()).slice(0, u ? 6 : 4).forEach((g, z) => add(z * 1.1, 'cameo', g, null, 0)); ACT.u_actor = (S, w, { add }) => { const L = dear(S, 6); shuffle(S, cast.slice()).slice(0, 6).forEach((g, z) => add(.6 + z * 1, 'cameo', g, L[z] ?? null, 1)); }; ACT.v_actor = (S, w, { add }) => all(S, t => t.b).forEach(j => add(1.4, 'hit', j, 2, 'blow', -1)); ACT.lc_actor = (S, w, { u }) => { const L = shuffle(S, Z.LOOT.filter(id => C[id].tier > 1 && C[id].own != 'catch')); for (let z = 0; z < (u ? 3 : 2); z++) gift(S, L[z], 0); w.ev.push({ t: 0, k: 'masked', i: Z.MID, m: [] }); };
  // a new mask before the hand is dealt, so that every Role that's drawn knows who it is
  H.PREDEAL = { actor: S => { S.role_ = S.bis_ = 0; mask(S); } }; H.DRAWN = (S, c) => c.id == 'rolec' || c.role && !c.free ? S.mask && S.mask.length ? role(S, c.lent ? { ...c, u: 0, lent: 0 } : c) : c : c; START.actor = S => { S.mask = S.mask || []; S.worn = S.worn || []; }; WHY.promp = 'There’s nothing to repeat yet.'; WHY.undst = WHY.makeu = 'You have no Roles in your hand.'; WHY.rolec = 'This one only becomes a card once you’re playing somebody.';
  Object.assign(H.api, { heatOf: heat, HEATS: HEAT, stepOf, step_, stepsOf: steps, HERMIT: HC, petsOf: pets, makeRoom: S => is(S, 'egg') && resting(S), bitesOf, PETN, PETP, petSays: lv => PETP[form(lv) - 1], petName: lv => PETN[Math.min(PETN.length, Math.max(1, lv)) - 1], coneOf: cone, houses, quarters, sizeQ, pushN, lot, isGold, CAST, wornN, stageN });
}
