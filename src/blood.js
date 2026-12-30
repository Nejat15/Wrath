// The Vampire, the Pulse and the Cult: what they are, what their cards do, and what the island remembers for them. pantheon.js mixes them in with the others
module.exports = { defs, rules };
const JAR = 20, FEED = 4, ARMS = 8;          // what fits into the jar, how much it takes until another arm comes up, and how many there can be
function defs(god, T_) {
/* ---- the Vampire: a jar of blood instead of wrath, and everyone he bites works for him ---- */
god('vamp', {
  n: 'The Vampire', d: 'He has no wrath, only a jar of blood that pays for his cards. Whatever falls gives 1 back, and every turn gives 5. With 4 or less left, he hits 1 harder. At 0 he faints, and the turn is over. What he bites joins him if it still stands: after every turn it sends a bat that hits for 1 and brings 1 blood home. On the last turn the sun comes up, and they all burst.', fam: 'g',
  deck: 'fangs fangs fangs fangs scrat scrat scrat sipb sipb curta', learn: 'noseb everb invit lastd redra',
  cards: T_({
    fangs: { n: 'Fangs', c: 2, t: 'tile', el: 'beast', tier: 0, d: u => `Bites a building for 1. If it still stands, it joins you.${u ? ' Costs 1.' : ''}` },
    scrat: { n: 'Scratch', c: 1, t: 'tile', el: 'beast', tier: 0, d: u => `Hits a building for ${u ? 3 : 2}. If it was already wounded, you get 2 blood.` },
    sipb:  { n: 'Sip', c: 0, t: 'tile', el: 'beast', tier: 0, d: u => `Hits a building for 1 and gives you ${u ? 4 : 3} blood.` },
    curta: { n: 'Open the curtains', c: 0, t: 'none', el: 'light', tier: 0, d: u => `Everyone who joined you bursts and hits all around for ${u ? 3 : 2}.` },
    noseb: { n: 'Nosebleed', c: 1, t: 'tile', el: 'beast', tier: 1, d: u => `From now on, every card you play costs this building ${u ? 2 : 1} more, and you get the blood.` },
    everb: { n: 'Night flight', c: 2, t: 'none', el: 'beast', tier: 1, d: u => `All your bats fly right now${u ? ', twice' : ''}.` },
    invit: { n: 'Invitation', c: 3, t: 'plus', el: 'beast', tier: 2, d: u => `Bites ${u ? '9 tiles' : 'a building and the 4 next to it'} for 1. Whatever still stands joins you.` },
    lastd: { n: 'Last drop', c: 1, t: 'nine', el: 'beast', tier: 2, d: u => `Spends half your jar. Hits 9 tiles for 1 for every 2 blood${u ? ', and 1 more' : ''}.` },
    redra: { n: 'Red rain', c: 6, t: 'none', el: 'beast', tier: 3, d: u => `Hits everything for 1, and what’s already wounded for ${u ? 4 : 3}. Every wounded one gives 1 blood.` }
  }, '#b8243c', 'vamp'),
  cheap: 'fangs',
  rel: { bigja: { n: 'Bigger jar', tier: 2, d: 'Your jar holds 10 more, and every island starts with 4 more in it.' }, sweet: { n: 'Sweet tooth', tier: 2, d: 'You hit harder from 8 blood down, not from 4.' }, famdi: { n: 'Family dinner', tier: 3, d: 'Your bats hit 1 harder and bring home 2 blood.' } },
  lb: ['Never sated', 'There’s no end to your jar, and for every 10 blood in it, everything hits 1 harder.'], lc: ['Midnight feast', 5, 'none', 'beast', u => `Bites every building for ${u ? 2 : 1}. Whatever still stands joins you.`],
  u: ['Endless night', 'none', 'Your bats fly 3 times in a row. The 4 priciest buildings join you first.'], v: ['Empty the jar', 'Pours all your blood over the island. Everything is hit for 1 for every 4 blood in it, at least for 2. You keep 4.'],
  asc: 'Whatever you wound joins you, whichever card it was.',
  perks: [{ d: 'On every island, 2 buildings have already joined you.' }, { d: 'Two Fangs start strengthened.', up: 'fangs fangs' }, { d: 'Every island starts with 4 more blood in the jar.' }],
  quest: { k: 'lastw', n: 8, d: 'Down to the last drop: destroy 8 islands in one run with the very card that uses up your last wrath.' }
});

/* ---- the Pulse: a heart on the island, and veins that lead away from it ---- */
god('pulse', {
  n: 'The Pulse', d: 'A big heart that beats with every card you play. Each beat hits everything on a vein, and makes the heart 10 faster. From 100 it hits for 2, from 140 for 3, but at 180 it stops for the rest of the turn. Before your first card on an island, tap a tile to put the heart there.', fam: 'b',
  deck: 'veinc veinc veinc veinc thump thump thump sprin sprin exhal', learn: 'artry clotc pacem transp shockc',
  cards: T_({
    veinc: { n: 'Vein', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => `A vein grows from the closest one to this tile, up to ${u ? 6 : 4} tiles.` },
    thump: { n: 'Thump', c: 1, t: 'none', el: 'hit', tier: 0, d: u => `The heart beats once more${u ? ', 1 harder' : ''}.` },
    sprin: { n: 'Sprint', c: 0, t: 'none', el: '', q: 1, tier: 0, d: u => `The heart gets ${u ? 40 : 30} faster. Draw 1.` },
    exhal: { n: 'Breathe out', c: 0, t: 'none', el: '', q: 1, tier: 0, d: u => `The heart gets ${u ? 60 : 40} slower. Draw 1.` },
    artry: { n: 'Artery', c: 2, t: 'tile', el: 'hit', tier: 1, d: u => `A vein through this whole row.${u ? ' Costs 1.' : ''}` },
    clotc: { n: 'Clot', c: 1, t: 'tile', el: 'hit', tier: 1, d: u => `Blocks up here. With the third beat it bursts and hits 9 tiles for ${u ? 6 : 4}.` },
    pacem: { n: 'Pacemaker', c: 1, t: 'none', el: '', q: 1, tier: 2, d: u => `The heart keeps exactly this speed for the whole turn.${u ? ' Costs nothing.' : ''}` },
    transp: { n: 'Transplant', c: 1, t: 'tile', el: 'hit', tier: 2, d: u => `The heart moves here and grows veins to all 4 sides. Hits 9 tiles for ${u ? 3 : 2}.` },
    shockc: { n: 'Clear!', c: 3, t: 'none', el: 'zap', tier: 3, d: u => `Hits everything on a vein for ${u ? 5 : 4}. The heart beats again, even if it had stopped, and starts at 140.` }
  }, '#d8344a', 'pulse'),
  free: 'pacem', cheap: 'artry',
  rel: { athle: { n: 'Athlete’s heart', tier: 2, d: 'Your heart only stops at 220, and from 180 it hits for 4.' }, branc: { n: 'Little branches', tier: 2, d: 'After every turn, 3 more tiles of vein grow by themselves.' }, dbeat: { n: 'Double beat', tier: 3, d: 'Every 4th beat hits twice as hard.' } },
  lb: ['Two hearts', 'A second heart beats on the other side of the island, with veins of its own.'], lc: ['Head over heels', 2, 'none', 'hit', u => `Every tile next to a vein becomes one, too.${u ? ' The heart beats once more.' : ''}`],
  u: ['Heart attack', 'none', 'The heart beats 10 times in a row, as hard as it can right now, and doesn’t get any faster.'], v: ['Broken heart', 'Every vein bursts and hits the 9 tiles around it for 1. Then new ones grow around the heart.'],
  asc: 'Every beat also hits what’s right next to a vein, for 1.',
  perks: [{ d: 'Every island starts with 4 more tiles of vein.' }, { d: 'Two Thumps start strengthened.', up: 'thump thump' }, { d: 'Your heart starts at 110 on every island, not at 80.' }],
  quest: { k: 'heart_', n: 1, d: 'Break a heart: destroy the one that keeps the Ark alive, at the very end of round 2.' }
});

/* ---- the Cult: cards are given up, and something under the island gets fed ---- */
god('cult', {
  n: 'The Cult', d: 'You can give up any card in your hand. It’s gone for this island and feeds what lives below: 1, and 1 more for every wrath it costs. Every 4 bring up another arm. After every turn, each arm pulls a building under and shakes the 4 next to it. At 8 arms, it comes up itself. For every 3 members, each card you give up feeds 1 more.', fam: 'g',
  deck: 'pamph pamph pamph chant chant chant candl candl offr_ offr_', learn: 'goatc proce oldbk shakh thirt',
  cards: T_({
    pamph: { n: 'Pamphlet', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => `Hits a building for ${u ? 3 : 2}. ${u ? 3 : 2} of its people become members.` },
    chant: { n: 'Chant', c: 1, t: 'none', el: 'hit', tier: 0, d: (u, S) => `Every member hits a building for ${u ? 2 : 1}, the priciest first. At least 3${S && S.god == 'cult' ? `, right now ${chants(S)}` : ''}.` },
    candl: { n: 'Candle', c: 0, t: 'tile', el: '', q: 1, tier: 0, d: u => `The next arm comes up right here. Draw ${u ? 2 : 1}.` },
    offr_: { n: 'Offering', c: 0, t: 'none', el: 'pull', tier: 0, d: u => `Feeds it ${u ? 4 : 3}. Draw 1.` },
    goatc: { n: 'Goat', c: 0, t: 'none', el: 'pull', give: 1, tier: 1, d: u => `Can’t be played. Give it up, and it feeds ${u ? 8 : 6}.` },
    proce: { n: 'Procession', c: 2, t: 'tile', el: 'hit', tier: 1, d: u => `They walk through this row. Hits it for 1, and 1 more for every 4 members.${u ? ' Costs 1.' : ''}` },
    oldbk: { n: 'Old book', c: 0, t: 'none', el: '', q: 1, tier: 2, d: u => `The last ${u ? '2 cards' : 'card'} you gave up ${u ? 'come' : 'comes'} back to your hand, free.` },
    shakh: { n: 'Secret handshake', c: 1, t: 'none', el: '', q: 1, tier: 2, d: u => `Every member brings a friend, up to ${u ? 12 : 8}.${u ? ' Draw 1.' : ''}` },
    thirt: { n: 'Thirteen o’clock', c: 3, t: 'none', el: 'pull', tier: 3, d: u => `Every card you gave up on this island happens now, somewhere.${u ? ' Costs 2.' : ''}` }
  }, '#7a3a8c', 'cult'),
  cheap: 'proce', less: 'thirt',
  rel: { membc: { n: 'Membership card', tier: 2, d: 'Every island starts with 3 members.' }, grohu: { n: 'Growing hunger', tier: 2, d: 'Every card you give up feeds 1 more.' }, nothw: { n: 'Nothing is wasted', tier: 3, d: 'The first card you give up every turn still happens, where it does the most.' } },
  lb: ['It never sleeps', 'Two arms are already up when you arrive.'], lc: ['The chosen ones', 1, 'none', 'pull', u => `Gives up your whole hand. Every card feeds ${u ? 3 : 2} times as much.`],
  u: ['It climbs out', 'none', 'All of it, for once. It crawls over the whole island and hits everything for 2, and 1 more for every 2 arms.'], v: ['Everybody jump', 'All members jump at once. Everything is hit for 2, and 1 more for every 5 members.'],
  asc: 'Every arm pulls two buildings under.',
  perks: [{ d: 'Every island starts with 2 members.' }, { d: 'Two Pamphlets start strengthened.', up: 'pamph pamph' }, { d: 'The first card you give up every turn feeds twice as much.' }],
  quest: { k: 'thrown', n: 13, d: '???' }, secret: 1
});
}
const chants = S => Math.min(25, Math.max(3, S.mem || 0));

function rules(Z, H) {
  const { X, Y, at, B, C, UNIQ, later, say, fall, DO, put, pick, shuffle, rand, covered, solid, dear, nearest, gap, square, towards, pullDry, pull, perk, mk, settle, stuck, chainStart, close, NB, N8 } = Z, { all, has, is, rich, open_, AIM, ACT, START, DEAL, END, WHY, COST, FELL, DUD } = H;
  const nine = i => [i, ...N8(i)], four = i => NB(i).filter(j => j >= 0), stands = (S, j) => S.t[j].b && !covered(S, j), rowOf = (S, i) => all(S, (_, j) => Y(j) == Y(i)), land = (S, j) => !S.t[j].sea && !S.t[j].volc;

  /* ---- the Vampire ---- */
  // for him S.wrath is the jar. S.drunk: what's on its way into it. Whoever else plays his cards gets 1 wrath for every 2 blood. t.fang: it has joined him. t.nose: how much it bleeds
  const jarMax = S => has(S, 'lb_vamp') ? 999 : JAR + (has(S, 'bigja') ? 10 : 0), frenzyAt = S => has(S, 'sweet') ? 8 : 4;
  const drink = (w, n, i) => { const S = w.S; if (is(S, 'vamp')) S.drunk = (S.drunk || 0) + n; else { S.sips = (S.sips || 0) + n; while (S.sips > 1) { S.sips -= 2; S.wrath++; } } w.ev.push({ t: w.t, k: 'drank', i, n }); };
  // after a card: what other cards gave as wrath counts twice in blood. w0: what was left in the jar when the card was paid
  const flush = (S, w0 = S.wrath) => { if (!is(S, 'vamp')) return; S.wrath = Math.max(0, Math.min(jarMax(S), w0 + 2 * (S.wrath - w0) + (S.drunk || 0))); S.drunk = 0; };
  const jarDeal = (S, was, more) => { S.faint = 0; const n = Math.min(jarMax(S), Math.max(0, was) + (S.drunk || 0) + 5 + 2 * more); S.drunk = 0; return n; };
  const harder = S => !is(S, 'vamp') ? 0 : (S.paid != null && S.wrath <= frenzyAt(S) ? 1 : 0) + (has(S, 'lb_vamp') ? Math.floor(S.wrath / 10) : 0);
  const joins = (w, i) => { const S = w.S, t = S.t[i]; if (!t.b || t.fang || UNIQ.has(t.b) || covered(S, i)) return false; t.fang = 1; say(w, 'joinedv', i); return true; }, court = S => all(S, (t, j) => t.b && t.fang && !covered(S, j));
  DO.bitten = (w, i, n) => { const S = w.S; say(w, 'fangs', i); DO.hit(w, i, n, 'beast', -1); if (S.t[i].b) joins(w, i); };
  // one bat: from where it lives to the closest building that isn't his yet, and home again. They don't all go for the same one
  DO.batgo = (w, i) => { const S = w.S; if (!S.t[i].b || !S.t[i].fang) return; const p = w.pend_ = w.pend_ || {}, hurt = 1 + (has(S, 'famdi') ? 1 : 0), free = j => !S.t[j].fang && !covered(S, j); let j = nearest(S, i, j => free(j) && S.t[j].hp > (p[j] || 0)); if (j < 0) j = nearest(S, i, free); if (j < 0) return; p[j] = (p[j] || 0) + hurt; say(w, 'batfly', i, { to: j }); later(w, 1.2, 'batbite', j, hurt); };
  DO.batbite = (w, j, n) => { const S = w.S; w.pend_[j] -= n; if (!S.t[j].b) return; DO.hit(w, j, n, 'beast', -1); drink(w, has(S, 'famdi') ? 2 : 1, j); if (S.t[j].b && S.asc && is(S, 'vamp')) joins(w, j); };
  const bats = (S, w, n = 1, t0 = 0) => { const L = court(S); for (let q = 0; q < n; q++) L.forEach((i, z) => w.q.push({ t: t0 + q * (1.5 + L.length * .09) + z * .09, s: w.seq++, f: 'batgo', a: [i] })); return L.length; };
  // the sun comes in: they burst, and hit what's around them
  DO.sunned = (w, i, n) => { const S = w.S, t = S.t[i]; if (!t.b || !t.fang) return; t.fang = 0; say(w, 'sunned', i); N8(i).forEach(j => later(w, .14, 'hit', j, n, 'light', towards(i, j))); DO.hit(w, i, UNIQ.has(t.b) ? 5 : 99, 'light', -1); }; const sunrise = (S, w, n, t0 = 1.6) => { const L = court(S); w.ev.push({ t: 0, k: 'sunrise', i: Z.MID, n: L.length }); L.forEach((i, z) => w.q.push({ t: t0 + z * .09, s: w.seq++, f: 'sunned', a: [i, n] })); };
  ACT.fangs = (S, w, { i, add }) => add(.1, 'bitten', i, 1); ACT.scrat = (S, w, { i, u, add }) => { const t = S.t[i], hurt = t.b && t.hp < B[t.b].hp; w.ev.push({ t: 0, k: 'scratch', i }); add(.2, 'hit', i, u ? 3 : 2, 'beast', -1); if (hurt) add(.25, 'sipped', i, 2); }; DO.sipped = (w, i, n) => drink(w, n, i); ACT.sipb = (S, w, { i, u, add }) => { if (!S.t[i].b) return; w.ev.push({ t: 0, k: 'straw', i }); add(.35, 'hit', i, 1, 'beast', -1); add(.4, 'sipped', i, u ? 4 : 3); };
  ACT.curta = (S, w, { u }) => sunrise(S, w, u ? 3 : 2); WHY.curta = WHY.everb = 'Nobody has joined you yet.'; DUD.curta = DUD.everb = S => court(S).length ? null : WHY.curta;
  ACT.noseb = (S, w, { i, u }) => { const t = S.t[i]; if (!t.b || covered(S, i)) return; t.nose = Math.max(t.nose || 0, u ? 2 : 1); w.ev.push({ t: 0, k: 'nosebl', i }); }; ACT.everb = (S, w, { u }) => { w.ev.push({ t: 0, k: 'flyout', i: Z.MID }); bats(S, w, u ? 2 : 1, .2); };
  AIM.invit = (S, k, i, u) => u ? nine(i) : [i, ...four(i)]; ACT.invit = (S, w, { i, T, add }) => T.forEach(j => S.t[j].b && add(.1 + square(i, j) * .15, 'bitten', j, 1));
  COST.lastd = (S, c) => is(S, 'vamp') ? Math.max(1, Math.ceil(S.wrath / 2)) : c; const spilt = (S, k) => Math.max(1, Math.floor((k.free || k.zero || k.m ? 6 : is(S, 'vamp') ? S.paid || 6 : 6) / 2)); ACT.lastd = (S, w, { k, i, u, T, add }) => { const n = spilt(S, k) + (u ? 1 : 0); w.ev.push({ t: 0, k: 'spilt', i, n }); T.forEach(j => add(.4 + square(i, j) * .12, 'hit', j, n, 'beast', j == i ? -1 : towards(i, j))); };
  AIM.redra = S => all(S, (t, j) => stands(S, j)); ACT.redra = (S, w, { u, T, add }) => { w.ev.push({ t: 0, k: 'redrain', i: Z.MID }); T.forEach(j => { const hurt = S.t[j].hp < B[S.t[j].b].hp, d = .5 + ((X(j) * 3 + Y(j) * 5) % 7) * .07; add(d, 'hit', j, hurt ? u ? 4 : 3 : 1, 'beast', -1); if (hurt) add(d + .02, 'sipped', j, 1); }); };
  AIM.lc_vamp = AIM.redra; ACT.lc_vamp = (S, w, { u, T, add }) => { w.ev.push({ t: 0, k: 'flyout', i: Z.MID }); T.forEach(j => add(.4 + gap(Z.MID, j) * .07, 'bitten', j, u ? 2 : 1)); };
  ACT.u_vamp = (S, w) => { dear(S, 60).filter(j => open_(S, j) && !S.t[j].fang).slice(0, 4).forEach((j, z) => { S.t[j].fang = 1; w.ev.push({ t: z * .12, k: 'joinedv', i: j }); }); bats(S, w, 3, 1.1); }; AIM.v_vamp = AIM.redra;
  ACT.v_vamp = (S, w, { T, add }) => { const n = Math.max(2, Math.floor((is(S, 'vamp') ? S.wrath : 8) / 4)); if (is(S, 'vamp')) S.wrath = Math.min(4, S.wrath); w.ev.push({ t: 0, k: 'pourjar', i: Z.MID, n }); T.forEach(j => add(1 + (X(j) + Y(j)) * .06, 'hit', j, n, 'beast', -1)); };
  FELL.vamp = (w, i) => drink(w, 1, i); START.vamp = (S, h) => { S.wrath = 8 + (has(S, 'bigja') ? 4 : 0) + (h.perk(2) ? 4 : 0); S.drunk = S.faint = 0; if (h.perk(0)) dear(S, 60).filter(j => open_(S, j)).slice(0, 2).forEach(j => { S.t[j].fang = 1; }); };

  /* ---- the Pulse ---- */
  // S.heart: where it stands. S.rate: how fast it beats. S.still: it has stopped. S.pace: it keeps its speed this turn. t.vein, t.clot: how many beats until it bursts, t.clu: how hard
  const veins = S => all(S, t => t.vein), limit = S => has(S, 'athle') ? 220 : 180, forceP = S => S.rate < 100 ? 1 : S.rate < 140 ? 2 : S.rate < 180 ? 3 : 4, lendH = S => { if (S.heart == null) { S.heart = Z.MID; S.rate = 60; S.beats = 0; S.t[Z.MID].vein = 1; } };
  const grow = (S, w, i, t = 0, from = i) => { const q = S.t[i]; if (q.vein || !land(S, i)) return 0; q.vein = 1; if (w) w.ev.push({ t: (w.t || 0) + t, k: 'veined', i, from }); return 1; };
  // the way from the closest vein to a tile, over land. If there's none, only the tile itself
  function pathTo(S, i) { if (S.t[i].vein || !land(S, i)) return []; const from = new Map([[i, -1]]), q = [i]; if (S.heart == null) return [i]; while (q.length) { const a = q.shift(); if (S.t[a].vein) { const o = []; for (let j = from.get(a); j >= 0; j = from.get(j)) o.push(j); return o; } for (const b of four(a).sort((p, r) => gap(p, S.heart) - gap(r, S.heart) || p - r)) if (!from.has(b) && land(S, b)) { from.set(b, a); q.push(b); } } return [i]; }
  const quicken = (S, w, n, t = 0) => { S.rate = Math.max(60, Math.min(limit(S), S.rate + n)); if (S.rate >= limit(S) && !S.still) { S.still = 1; w.ev.push({ t: (w.t || 0) + t, k: 'flatl', i: S.heart }); } };
  DO.beat = (w, o = {}) => { const S = w.S; if (S.heart == null || S.still && !o.hold) return; S.beats = (S.beats || 0) + 1; const n = (o.n || forceP(S) + (o.more || 0)) * (has(S, 'dbeat') && S.beats % 4 == 0 ? 2 : 1), L = veins(S), far = j => Math.min(gap(S.heart, j), S.heart2 != null ? gap(S.heart2, j) : 99); say(w, 'beat', S.heart, { n, r: S.rate, to: L.map(j => [j, far(j)]) }); for (const j of L) if (S.t[j].b) later(w, .15 + far(j) * .11, 'hit', j, n, 'blow', -1); if (S.asc && is(S, 'pulse')) for (const j of new Set(L.flatMap(four))) if (!S.t[j].vein && S.t[j].b) later(w, .22 + far(j) * .11, 'hit', j, 1, 'blow', -1); S.t.forEach((t, j) => { if (t.clot && !--t.clot) later(w, .35, 'clotb', j, t.clu); }); if (!o.hold && !S.pace) quicken(S, w, 10, .3); };
  DO.clotb = (w, i, n) => { w.S.t[i].clu = 0; say(w, 'clotb', i); nine(i).forEach(j => later(w, .06 + square(i, j) * .08, 'hit', j, n, 'blow', j == i ? -1 : towards(i, j))); };
  AIM.veinc = (S, k, i, u) => pathTo(S, i).slice(0, u ? 6 : 4); ACT.veinc = (S, w, { i, T }) => { lendH(S); T.forEach((j, z) => grow(S, w, j, z * .08, z ? T[z - 1] : j)); if (!is(S, 'pulse')) DO.beat(w); }; DUD.veinc = (S, k, i) => S.t[i].vein ? 'There’s already a vein here.' : null; ACT.thump = (S, w, { u }) => { lendH(S); DO.beat(w, { more: u ? 1 : 0 }); }; WHY.stopped = 'The heart has stopped until your next turn.'; DUD.thump = S => S.still ? WHY.stopped : null;
  ACT.sprin = (S, w, { u }) => { lendH(S); w.ev.push({ t: 0, k: 'sped', i: S.heart, n: 1 }); if (!S.pace) quicken(S, w, u ? 40 : 30, .1); pullDry(S, 1); }; ACT.exhal = (S, w, { u }) => { lendH(S); w.ev.push({ t: 0, k: 'sped', i: S.heart, n: -1 }); if (!S.pace) quicken(S, w, u ? -60 : -40); pullDry(S, 1); };
  AIM.artry = (S, k, i) => rowOf(S, i); ACT.artry = (S, w, { i, T }) => { lendH(S); T.forEach(j => grow(S, w, j, Math.abs(X(j) - X(i)) * .06, j)); if (!is(S, 'pulse')) DO.beat(w); }; AIM.clotc = (S, k, i) => nine(i); ACT.clotc = (S, w, { i, u }) => { lendH(S); S.t[i].clot = 3; S.t[i].clu = u ? 6 : 4; w.ev.push({ t: 0, k: 'clotted', i }); }; DUD.clotc = (S, k, i) => S.t[i].clot ? 'It’s already blocked up here.' : '';
  ACT.pacem = (S, w) => { lendH(S); S.pace = 1; w.ev.push({ t: 0, k: 'paced', i: S.heart }); }; DUD.pacem = S => S.pace ? 'It’s already keeping its speed.' : S.still ? WHY.stopped : ''; DUD.sprin = DUD.exhal = S => '';
  const settleH = (S, w, i, t = 0) => { S.heart = i; nine(i).filter(j => j == i || gap(i, j) == 1).forEach(j => grow(S, w, j, t + gap(i, j) * .1, i)); };
  AIM.transp = (S, k, i) => nine(i); ACT.transp = (S, w, { i, u, T, add }) => { const a = S.heart ?? i; lendH(S); w.ev.push({ t: 0, k: 'hmove', i, from: a }); settleH(S, w, i, .5); T.forEach(j => add(.5 + square(i, j) * .1, 'hit', j, u ? 3 : 2, 'blow', j == i ? -1 : towards(i, j))); };
  AIM.shockc = S => veins(S); ACT.shockc = (S, w, { u, add }) => { lendH(S); S.still = 0; S.rate = 140; w.ev.push({ t: 0, k: 'clear_', i: S.heart }); veins(S).forEach(j => S.t[j].b && add(.6 + gap(S.heart, j) * .05, 'hit', j, u ? 5 : 4, 'blow', -1)); };
  ACT.lc_pulse = (S, w, { u }) => { lendH(S); const L = [...new Set(veins(S).flatMap(four))].filter(j => !S.t[j].vein); L.forEach((j, z) => grow(S, w, j, z * .03, four(j).find(m => S.t[m].vein) ?? j)); if (u) DO.beat(w); }; WHY.lc_pulse = 'There’s a vein everywhere already.';
  ACT.u_pulse = (S, w, { add }) => { lendH(S); w.ev.push({ t: 0, k: 'attack_', i: S.heart }); const n = S.still ? 3 : forceP(S); for (let z = 0; z < 10; z++) add(.7 + z * .34, 'beat', { hold: 1, n }); };
  ACT.v_pulse = (S, w, { add }) => { lendH(S); const L = veins(S); w.ev.push({ t: 0, k: 'broken_', i: S.heart }); L.forEach((j, z) => add(.9 + gap(S.heart, j) * .13, 'veinb', j)); L.forEach(j => { S.t[j].vein = 0; }); add(2.6, 'regrow'); }; DO.veinb = (w, i) => { say(w, 'veinb', i); nine(i).forEach(j => later(w, .08, 'hit', j, 1, 'blow', j == i ? -1 : towards(i, j))); }; DO.regrow = w => settleH(w.S, w, w.S.heart);
  // puts the heart on a tile. Only before the first card, until then it can be changed as often as you like
  const setHeart = (S, i) => { S.t.forEach(t => { t.vein = 0; }); settleH(S, null, i); for (let z = 0; z < (perk(S, 0) ? 8 : 4); z++) { const L = [...new Set(veins(S).flatMap(four))].filter(j => !S.t[j].vein && land(S, j)).sort((a, b) => (S.t[b].b ? 1 : 0) - (S.t[a].b ? 1 : 0) || gap(i, a) - gap(i, b) || a - b); if (L[0] != null) S.t[L[0]].vein = 1; } if (has(S, 'lb_pulse')) { const m = Z.NN - 1 - i, j = gap(m, i) > 2 ? m : at(X(i) > 2 ? 1 : Z.N - 2, Y(i) > 2 ? 1 : Z.N - 2), a = land(S, j) ? j : nearest(S, j, q => land(S, q) && gap(q, i) > 1); if (a >= 0) { S.heart2 = a; nine(a).filter(q => gap(a, q) < 2).forEach(q => grow(S, null, q)); } } }, movable = S => is(S, 'pulse') && S.phase == 'play' && S.turn == 1 && !S.played && !S.cityPlays, heartTo = (S, i) => { if (!movable(S) || !land(S, i) || S.heart === i) return false; setHeart(S, i); return true; };
  START.pulse = (S, h) => { S.heart2 = null; S.rate = h.perk(2) ? 110 : 80; S.still = S.pace = S.beats = 0; const v = i => nine(i).filter(j => gap(i, j) < 2).reduce((a, j) => a + (S.t[j].b ? 1 : 0), 0); setHeart(S, all(S, (_, j) => land(S, j)).sort((a, b) => gap(a, Z.MID) - v(a) * .8 - gap(b, Z.MID) + v(b) * .8 || a - b)[0] ?? Z.MID); };
  DEAL.pulse = S => { S.pace = 0; if (S.turn > 1) { S.rate = S.still ? 60 : Math.max(60, S.rate - 20); S.still = 0; } };
  END.pulse = (S, after) => { if (has(S, 'branc')) for (let z = 0; z < 3; z++) { const L = [...new Set(veins(S).flatMap(four))].filter(j => !S.t[j].vein && land(S, j)); if (L.length) after('veinc', S.heart, w => { const j = pick(S, L); grow(S, w, j, 0, four(j).find(m => S.t[m].vein) ?? j); }); } };

  /* ---- the Cult ---- */
  // S.mem: members. S.belly: what's been fed since the last arm. S.arms: where they are. S.cndl: where the next one comes up. S.given: the cards given up on this island
  const feedOf = (S, k) => { const c = C[k.id]; return ((c.give ? k.u ? 8 : 6 : 1 + (c.x ? 3 : c.c) + (k.u ? 1 : 0)) + Math.floor((S.mem || 0) / 3) + (has(S, 'grohu') ? 1 : 0)) * (is(S, 'cult') && perk(S, 2) && !S.gave ? 2 : 1); }, member = (S, w, n, i, t = 0) => { S.mem = Math.min(60, (S.mem || 0) + n); w.ev.push({ t: (w.t || 0) + t, k: 'member', i, n, m: S.mem }); };
  const feeds = (S, w, n, t = 0) => { S.belly = (S.belly || 0) + n; w.ev.push({ t: (w.t || 0) + t, k: 'fed_', i: Z.MID, n }); let z = 0; while (S.belly >= FEED) { S.belly -= FEED; w.q.push({ t: (w.t || 0) + t + .45 + z++ * .5, s: w.seq++, f: 'armup', a: [] }); } };
  // another arm: where the candle stands, or at the priciest building. With all of them up, one that's there strikes again
  DO.armup = w => { const S = w.S, A = S.arms = S.arms || []; const free = j => !S.t[j].sea && !A.includes(j), by = m => all(S, (t, j) => free(j)).sort((a, b) => gap(m, a) - gap(m, b) || a - b)[0]; let i = S.cndl; if (i != null && !free(i)) i = by(i); i = i ?? dear(S, 60).filter(j => !covered(S, j) && free(j))[0] ?? by(Z.MID) ?? Z.MID; S.cndl = null; if (A.length < ARMS && !A.includes(i)) A.push(i); if (A.length >= ARMS && !S.out) S.out = 1; say(w, 'armup', i, { n: A.length }); later(w, .35, 'hit', i, 4, 'pull', -1); N8(i).forEach(j => later(w, .4, 'hit', j, 1, 'pull', towards(i, j))); };
  // with 8 arms up it comes up itself, once per island (S.out: 1 it's about to, 2 it's there). It roars, bites, and from then on it bites after every turn: 9 tiles, wherever the most is standing
  const woke = (S, r) => { if (S.out != 1 || !r) return r; S.out = 2; let z = r; while (z.more) z = z.more; z.more = Z.run(S, { id: 'x_cult', u: 0, n: 0, free: 1 }, Z.MID, 1, 0, 1); z.more.card = { id: 'x_cult', u: 0, n: 0 }; return r; };
  ACT.x_cult = (S, w, { add }) => { w.ev.push({ t: 0, k: 'awake', i: Z.MID }); all(S, (t, j) => stands(S, j)).forEach(j => add(.1 + Y(j) * 1.4 / Z.N + gap(Z.MID, j) * .02, 'hit', j, 1, 'pull', Y(j) < Z.N - 1 ? 1 : 0)); add(2.7, 'bites', 1.5); }; AIM.x_cult = S => all(S, (t, j) => stands(S, j));
  DO.bites = (w, dt) => { const S = w.S, v = j => S.t[j].b && !covered(S, j) ? (UNIQ.has(S.t[j].b) ? .3 : 1) * B[S.t[j].b].v : 0, i = all(S, (t, j) => X(j) > 0 && Y(j) > 0 && X(j) < Z.N - 1 && Y(j) < Z.N - 1).map(j => [j, nine(j).reduce((a, q) => a + v(q), 0)]).sort((a, b) => b[1] - a[1] || gap(Z.MID, a[0]) - gap(Z.MID, b[0]))[0]; if (!i || !i[1]) return; const T = nine(i[0]); say(w, 'bites', i[0], { to: T, dt, eat: T.filter(j => stands(S, j) && !UNIQ.has(S.t[j].b)) }); T.forEach(j => S.t[j].b && later(w, dt + square(i[0], j) * .05, 'hit', j, UNIQ.has(S.t[j].b) ? 4 : 99, 'pull', -1)); };
  // each arm goes for the priciest building within 2 tiles, or for the closest one
  DO.armgrab = (w, a, n) => { const S = w.S, can = j => S.t[j].b && !covered(S, j) && !w.held_?.has(j), L = all(S, (t, j) => can(j) && square(a, j) < 3).sort(rich(S)), j = L[0] ?? nearest(S, a, can); if (j == null || j < 0) return; (w.held_ = w.held_ || new Set()).add(j); say(w, 'armgrab', a, { to: j, b: S.t[j].b }); later(w, 1.1, 'dragged', j); if (n > 1) later(w, 1.5, 'armgrab', a, n - 1); };
  DO.dragged = (w, j) => { const S = w.S; w.held_?.delete(j); if (!S.t[j].b) return; if (UNIQ.has(S.t[j].b) || stuck(S, j)) { DO.hit(w, j, 4, 'pull', -1); return; } say(w, 'dragged', j, { b: S.t[j].b }); fall(w, j, -1, 'pull', 1); four(j).forEach(m => later(w, .1, 'hit', m, 1, 'pull', towards(j, m))); };
  ACT.pamph = (S, w, { i, u, add }) => { if (!S.t[i].b) return; w.ev.push({ t: 0, k: 'pamphl', i }); member(S, w, u ? 3 : 2, i, .3); add(.35, 'hit', i, u ? 3 : 2, 'blow', -1); }; AIM.chant = S => dear(S, 60).filter(j => !covered(S, j)).slice(0, chants(S)); ACT.chant = (S, w, { u, T, add }) => { w.ev.push({ t: 0, k: 'chanted', i: Z.MID, n: T.length }); T.forEach((j, z) => add(.4 + z * .04, 'hit', j, u ? 2 : 1, 'blow', -1)); };
  ACT.candl = (S, w, { i, u }) => { if (S.t[i].sea) return; S.cndl = i; w.ev.push({ t: 0, k: 'lightup', i }); pullDry(S, u ? 2 : 1); }; ACT.offr_ = (S, w, { u }) => { feeds(S, w, u ? 4 : 3); pullDry(S, 1); }; ACT.goatc = () => {};
  AIM.proce = (S, k, i) => rowOf(S, i); ACT.proce = (S, w, { i, T, add }) => { const n = 1 + Math.floor((S.mem || 0) / 4); w.ev.push({ t: 0, k: 'march', i, to: T, n }); T.forEach((j, z) => S.t[j].b && add(.5 + X(j) * .3, 'hit', j, n, 'blow', 0)); };
  ACT.oldbk = (S, w, { u }) => { for (let z = 0; z < (u ? 2 : 1); z++) { const L = S.given || [], q = L.pop(); if (!q) break; if (S.hand.length < 9) S.hand.push({ id: q.id, u: q.u, n: S.id++, free: 1 }); } w.ev.push({ t: 0, k: 'bookop', i: Z.MID }); }; WHY.oldbk = WHY.thirt = 'You haven’t given anything up yet.'; DUD.oldbk = S => (S.given || []).length ? null : WHY.oldbk;
  ACT.shakh = (S, w, { u }) => { const n = Math.min(u ? 12 : 8, S.mem || 0); if (n) member(S, w, n, Z.MID); if (u) pullDry(S, 1); }; WHY.shakh = 'You have no members yet.'; DUD.shakh = S => S.mem ? null : WHY.shakh;
  // everything given up happens, each card on a building of its own
  const LEFT = ['thirt', 'goatc', 'oldbk', 'candl', 'lc_cult', 'dice', 'grem', 'ecl', 'ffwd', 'lag'], again = S => (S.given || []).filter(g => !LEFT.includes(g.id) && C[g.id].t != 'copy' && C[g.id].t != 'side'); ACT.thirt = (S, w) => { w.ev.push({ t: 0, k: 'struck', i: Z.MID }); again(S).slice(-13).forEach((g, z) => { const L = all(S, (t, j) => stands(S, j)), i = L.length ? pick(S, L) : Z.MID; Z.act(S, w, { id: g.id, u: g.u, n: 0, free: 1 }, i, g.u, 3, k => has(S, k), .8 + z * .4); }); }; DUD.thirt = S => again(S).length ? null : WHY.thirt;
  ACT.lc_cult = (S, w, { u }) => { const L = S.hand.slice(); S.hand = []; let n = 0; for (const k of L) { n += feedOf(S, k); S.gave = 1; if (!k.free) (S.given = S.given || []).push({ id: k.id, u: k.u }); } feeds(S, w, n * (u ? 3 : 2)); };
  AIM.u_cult = AIM.v_cult = S => all(S, (t, j) => stands(S, j)); ACT.u_cult = (S, w, { T, add }) => { const n = 2 + ((S.arms || []).length >> 1); w.ev.push({ t: 0, k: 'climbs', i: Z.MID, n }); T.forEach(j => add(1.2 + X(j) * .22 + (Y(j) % 2) * .06, 'hit', j, n, 'pull', 0)); }; ACT.v_cult = (S, w, { T, add }) => { const n = 2 + Math.floor((S.mem || 0) / 5); w.ev.push({ t: 0, k: 'alljump', i: Z.MID, n }); T.forEach(j => add(1.3 + gap(Z.MID, j) * .05, 'hit', j, n, 'blow', -1)); };
  // a card is given up instead of played. It costs nothing, and it's gone until the next island. Gives back what happened, like playing one does
  const canGive = (S, k) => is(S, 'cult') && S.phase == 'play' && !!k && !k.huge;
  function giveUp(S, n) { const h = S.hand.findIndex(c => c.n == n), k = S.hand[h]; if (!canGive(S, k)) return null; const f = feedOf(S, k), first = !S.gave; S.hand.splice(h, 1); S.gave = 1; S.paid = null; if (!k.free) (S.given = S.given || []).push({ id: k.id, u: k.u }); const w = mk(S); w.chain = w.from = chainStart(S); w.ev.push({ t: 0, k: 'givenup', i: Z.MID, id: k.id, n: f }); feeds(S, w, f, .5); settle(w); const r = close(S, w, k, Z.MID); r.given = f; if (first && has(S, 'nothw') && !LEFT.includes(k.id) && !(Z.won(S))) r.more = Z.run(S, { ...k, free: 1 }, Z.bestFor(S, k), 1, 3); return woke(S, r); }
  START.cult = (S, h) => { S.mem = (has(S, 'membc') ? 3 : 0) + (h.perk(0) ? 2 : 0); if (has(S, 'lb_cult')) S.arms = dear(S, 60).filter(j => !covered(S, j)).slice(0, 2); }; DEAL.cult = S => { S.gave = 0; };

  /* ---- for everybody ---- */
  // a new island: nothing of this is left
  const fresh = S => { S.heart = S.heart2 = S.cndl = null; S.arms = []; S.given = []; S.belly = S.mem = S.gave = S.still = S.pace = S.sips = S.faint = S.out = 0; };
  // after every card you play: noses bleed, the heart beats, and whatever the ascended Vampire wounded joins him
  const each = (S, w, k, quiet) => { const nose = all(S, (t, j) => t.nose && stands(S, j)), beat = is(S, 'pulse') && S.heart != null && !S.still; if (S.asc && is(S, 'vamp')) for (const i of new Set(w.ev.filter(e => e.k == 'hit').map(e => e.i))) if (S.t[i].b) joins(w, i); if (!nose.length && !beat) return; if (quiet) w.chain = w.from = has(S, 'three') ? 2 : 0; w.t += .3; nose.forEach((j, z) => later(w, z * .05, 'bleeds', j)); if (beat) later(w, .1, 'beat'); settle(w); };
  DO.bleeds = (w, j) => { const S = w.S, n = S.t[j].nose; if (!n || !S.t[j].b) return; say(w, 'bleeds', j); DO.hit(w, j, n, 'beast', -1); drink(w, n, j); };
  // after a turn: bats, the last sunrise, and the arms. Whoever plays the cards gets this, not only the god they belong to
  const ends = (S, after) => { const L = court(S); if (L.length) { after('everb', L[0], w => { bats(S, w); }); if (S.turn >= S.turns && court(S).length) after('curta', Z.MID, w => { sunrise(S, w, 2); }); } if ((S.arms || []).length) after('arms_', S.arms[0], (w, add) => S.arms.forEach((a, z) => add(z * .45, 'armgrab', a, S.asc && is(S, 'cult') ? 2 : 1))); if (S.out == 2) after('bite_', Z.MID, (w, add) => add(0, 'bites', 3)); };
  const kept0 = H.api.kept_; H.api.kept_ = (S, i) => kept0(S, i) || (S.arms || []).includes(i);          // nobody builds where an arm comes out of the ground
  Object.assign(H.api, { jarMax, frenzyAt, harder, court, veins, limit, forceP, pathTo, heartTo, movable, feedOf, canGive, giveUp, chants, FEED, ARMS, woke, armsNow: S => S.arms || [] }); Object.assign(H, { flush, jarDeal, fresh, each, ends });
}
