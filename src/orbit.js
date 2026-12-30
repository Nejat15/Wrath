// What only space has: the ring of pieces that collects around an island, buildings that are up to something, the days the Ark is ahead,
// and disasters that couldn't happen on Earth. First the lists (rules.js takes them into its own), then rules(Z), which gets the tools of rules.js
const MOST = 24, KEPT = 10, FOIL = 5, AHEAD = 40, NEARER = .02;
// [name, cost, what it's aimed at, element, tier, family, text]
const C = {
  sflare:  ['Sunburn', 2, 'tile', 'fire', 2, 'f', u => `Burns along a whole row. Hits for ${u ? 2 : 1} and sets everything on fire.`],
  mshow:   ['Meteor shower', 1, 'none', 'hit', 1, 'v', u => `Rocks fall on ${u ? 6 : 4} random buildings. Each hits for 2.`],
  airl:    ['Airlock', 1, 'nine', 'hit', 1, 's', u => `Opens here. Hits the 8 buildings around it for ${u ? 2 : 1} and blows them a tile away.`],
  scrap:   ['Scrap metal', 0, 'none', '', 1, 'e', u => `${u ? 10 : 6} more pieces for the ring. Draw 1.`],
  satfall: ['Falling satellite', 1, 'tile', 'hit', 1, 'v', u => `Hits a building for ${u ? 5 : 3}, and the 2 tiles on each side of it for 1.`],
  comtail: ['Passing comet', 2, 'tile', 'ice', 2, 'w', u => `Flies up a whole column. Hits for ${u ? 2 : 1} and leaves everything frozen.`],
  gflip:   ['Falling up', 2, 'nine', 'pull', 2, 'v', u => `9 tiles fall up, and come down again. Hits for ${u ? 3 : 2}, and tall ones for ${u ? 8 : 5}.`],
  wormc:   ['Shortcut', 1, 'tile', 'pull', 1, 'v', u => `The ${u ? 4 : 2} cheapest buildings come out above this tile, one after the other.`],
  mstorm:  ['Radio silence', 1, 'none', 'zap', 1, 's', u => `Strikes the ${u ? 6 : 3} toughest buildings, and stops whatever they’re up to this turn.`],
  cosmic:  ['Cosmic rays', 1, 'tile', 'light', 1, 'v', u => `Hit a whole column for ${u ? 2 : 1}, right through glass and protection.`],
  vacuum:  ['Cold of space', 2, 'tile', 'ice', 2, 'w', u => `Freezes everything within ${u ? 3 : 2} tiles. What was frozen already shatters.`],
  reentry: ['Re-entry', 1, 'tile', 'hit', 2, 'e', u => `${u ? 'All' : 'Half'} of the ring comes down on this row, and stays up there too.`],
  slaser:  ['Stolen laser', 1, 'tile', 'light', 1, 's', u => `Burns along both diagonals through this tile. Hits for ${u ? 2 : 1}.`],
  mquake:  ['Every other step', 2, 'tile', 'hit', 2, 'e', u => `Every second column shakes, starting with this one. Hits for ${u ? 2 : 1}.`],
  snova:   ['Exploding star', 3, 'tile', 'fire', 3, 'f', u => `Hits this tile for 4, and 1 less for every step further away.${u ? ' Costs 2.' : ''}`],
  pulsar:  ['Pulsar', 2, 'tile', 'zap', 2, 's', u => `Stays above this tile. After every turn it hits the whole row and column for 1.${u ? ' Costs 1.' : ''}`],
  mhole:   ['Small black hole', 2, 'tile', 'pull', 2, 'v', u => `Swallows any building whole, however tough. It’s worth ${u ? 5 : 3} times as much.`],
  rogue:   ['Rogue planet', 3, 'tile', 'hit', 3, 'v', u => `Grazes the island: 3 whole rows are hit for ${u ? 3 : 2}.`],
  litter:  ['Littering', 0, 'none', '', 1, 'l', u => `This turn, everything that falls adds ${u ? 4 : 3} pieces to the ring instead of 1.`],
  nograv:  ['Zero gravity', 1, 'none', '', 2, 'v', u => `This turn, loose pieces keep going and hit ${u ? 4 : 3} buildings in a row.`],
  parking: ['Bad parking', 1, 'tile', 'hit', 1, 'l', u => `A shuttle comes in along this row, and rams the first ${u ? 4 : 3} buildings for 2.`]
};
// what a building can be up to, and how often. n: on the button, d: what it means, o: once it has happened
const PLOT = {
  launch: { w: 3, n: '3 take off', d: 'After this turn, this building and the 2 most valuable ones take off and get away.', o: '3 buildings get away.' },
  glass:  { w: 2, n: 'A new dome', d: 'After this turn, a new dome goes up over this building.', o: 'A new dome goes up.' },
  mend:   { w: 2, n: 'Repairs', d: 'After this turn, everything is mended and 3 new houses go up.', o: 'They mend everything and build 3 houses.' },
  aim:    { w: 1.4, n: 'Aiming at you', d: 'After this turn it fires at you: you’ll have 1 wrath less next turn.', o: 'You’ve been hit: 1 wrath less this turn.' },
  jam:    { w: 1.4, n: 'Jamming', d: 'After this turn it jams you: you’ll draw 2 fewer cards next turn.', o: 'You’ve been jammed: 2 fewer cards this turn.' },
  sweep:  { w: 1, n: 'Clearing the ring', d: 'After this turn, half of your ring is cleared away.', o: 'They clear away half of your ring.' }
};
function rules(Z) {
  const { B, CITY, X, Y, at, D4, UNIQ, later, say, DO, SP, pick, shuffle, rand, raise, weigh, gap, square, towards, solid, taken, lift, covered, dear, nearest, slant, bands, kept, regrown, protect_ } = Z, N = () => Z.N, NN = () => Z.NN, all = (S, f) => S.t.map((_, i) => i).filter(i => f(S.t[i], i)), here = S => !!CITY[S.city]?.space, sp = (w, f, i, o = {}, t = 0) => w.ev.push({ t, k: 'sp', f, i, ...o }), within = (S, i, n) => all(S, (t, j) => square(i, j) <= n).sort((a, b) => square(i, a) - square(i, b) || a - b), row = (S, i) => all(S, (t, j) => Y(j) == Y(i)), col = (S, i) => all(S, (t, j) => X(j) == X(i)).reverse();
  /* ---- the ring ---- */
  const adds = (w, i) => { const S = w.S; if (!here(S)) return; const n = Math.min(MOST - (S.ring || 0), S.litter || 1); if (n > 0) { S.ring = (S.ring || 0) + n; w.ev.push({ t: w.t + .05, k: 'toring', i, n, all: S.ring }); } }, lineAt = (S, i, r) => r ? all(S, (t, j) => X(j) == X(i)) : row(S, i);
  const ringOf = S => ({ id: 'ringd', u: 0, n: -2, r: S.ringR || 0, ring: 1 }), ringReady = S => S.phase == 'play' && here(S) && (S.ring || 0) > 0 && !S.ringT;
  // the pieces come down one after the other, always on what's still standing. Under glass they hit the glass
  DO.debris = (w, T, z) => { const S = w.S, o = T.filter(j => S.t[j].b), j = o.length ? o[z % o.length] : T[z % T.length]; say(w, 'fleck', j, { z }); if (!o.length) return; const p = w.plus; w.plus = 0; DO.hit(w, j, 1, 'blow', -1); w.plus = p; };
  const rain = (w, add, T, n) => { const dt = Math.min(.09, 1.6 / Math.max(1, n)); sp(w, 'ringfall', T[T.length >> 1], { to: T, n }); for (let z = 0; z < n; z++) add(.75 + z * dt, 'debris', T, z); };
  /* ---- somebody is up to something ---- */
  const plotAt = S => S.plot && !S.plot.done ? S.t.findIndex(t => t.plt && t.b) : -1;
  function scheme(S) { S.plot = null; for (const t of S.t) t.plt = 0; const K = CITY[S.city]; if (!K.space || K.boss || K.foe || S.turn >= S.turns || S.goal && S.score >= S.goal) return; const o = all(S, (t, i) => t.b && !UNIQ.has(t.b) && t.b != 'junk' && !covered(S, i) && !kept(S, i) && !S.mist?.[i]); if (o.length < 8) return; const l = o.sort((a, b) => S.t[b].hp - S.t[a].hp || B[S.t[b].b].v - B[S.t[a].b].v || a - b).slice(0, Math.max(4, o.length >> 1)), i = l[Math.floor(rand(S) * l.length)], ks = Object.keys(PLOT).filter(k => k != S.plot0 && (k != 'sweep' || (S.ring || 0) > 7)); let x = rand(S) * ks.reduce((a, k) => a + PLOT[k].w, 0), k = ks[0]; for (const q of ks) { x -= PLOT[q].w; if (x < 0) { k = q; break; } } S.t[i].plt = 1; S.plot = { k }; S.plot0 = k; }
  // it came down in time
  function foiled(w, i) { const S = w.S, t = S.t[i]; if (!t.plt) return; t.plt = 0; if (!S.plot || S.plot.done) return; S.plot.done = 1; S.ring = Math.min(MOST, (S.ring || 0) + FOIL); S.foils = (S.foils || 0) + 1; w.ev.push({ t: w.t + .1, k: 'foiled', i, p: S.plot.k, n: FOIL, all: S.ring }); }
  // the end of a turn: it wasn't stopped
  function acts(S, log) { const i = plotAt(S); if (i < 0) return; const k = S.plot.k, o = log.plot = { k, i, to: [] }; S.plot.done = 1; S.t[i].plt = 0;
    if (k == 'launch') { o.to = [i, ...all(S, (t, j) => t.b && j != i && !UNIQ.has(t.b) && !covered(S, j) && !kept(S, j)).sort((a, b) => B[S.t[b].b].v - B[S.t[a].b].v || a - b).slice(0, 2)]; for (const j of o.to) { lift(S, j); S.t[j].rub = 1; } S.lead = Math.min(60, days(S) + 1); }
    if (k == 'glass') o.to = SP.addDome(S, i);
    if (k == 'mend') { o.to = all(S, t => t.b && !UNIQ.has(t.b) && t.hp < B[t.b].hp); for (const j of o.to) S.t[j].hp = B[S.t[j].b].hp; o.built = shuffle(S, all(S, (t, j) => !t.b && !solid(S, j) && !taken(S, j) && !t.tree && !kept(S, j))).slice(0, 3); for (const j of o.built) { raise(S, j, weigh(S, CITY[S.city].pool)); regrown(S, j); } }
    if (k == 'aim') S.next = (S.next || 0) - 1; if (k == 'jam') S.fewer = 2; if (k == 'sweep') S.ring = (S.ring || 0) >> 1; }
  /* ---- the chase: how many days the Ark is ahead ---- */
  const days = S => S.lead ?? AHEAD, chase = S => .8 + NEARER * days(S);
  function gains(S) { const K = CITY[S.city]; if (!K.space || K.ark) return 0; const a = days(S), n = Math.max(0, S.turns - S.turn) + (S.hard ? 2 : 0); S.lead = Math.max(0, a - n); return S.caught = a - S.lead; }
  const late = (S, n) => { S.lead = Math.min(60, days(S) + n); };
  // a new island: what's still up there comes along, but not all of it
  function settle(S) { S.puls = []; S.plot = null; S.litter = S.loose_ = S.ringT = S.fewer = 0; S.ring = here(S) ? Math.min(KEPT, S.ring || 0) : 0; if (here(S)) S.lead ??= AHEAD; }
  function fresh(S) { S.litter = S.loose_ = S.ringT = 0; }
  function pulses(S, after) { for (const q of S.puls || []) after('pulsar', q.i, (w, add) => { const T = [...new Set([...row(S, q.i), ...col(S, q.i)])]; w.ev.push({ t: 0, k: 'sp', f: 'pulse', i: q.i, to: T }); T.forEach(j => S.t[j].b && add(.35 + gap(q.i, j) * .07, 'hit', j, 1, 'zap', -1)); }); }
  /* ---- the disasters ---- */
  // the first buildings a shuttle meets, coming in with the wind
  const way = (S, i) => { const [a, b] = D4[S.wind]; let j = i, k; while ((k = at(X(j) - a, Y(j) - b)) >= 0) j = k; const o = []; while (j >= 0) { o.push(j); j = at(X(j) + a, Y(j) + b); } return o; }, rams = (S, i, n) => { const L = way(S, i), o = []; for (const j of L) { if (S.t[j].b) o.push(j); if (o.length == n) break; } return o; };
  const AIM = {
    ringd: (S, k, i) => lineAt(S, i, k.r), sflare: (S, k, i) => row(S, i), airl: (S, k, i) => within(S, i, 1), satfall: (S, k, i) => [0, 1, -1, 2, -2].map(d => at(X(i) + d, Y(i))).filter(j => j >= 0), comtail: (S, k, i) => col(S, i), gflip: (S, k, i) => within(S, i, 1), cosmic: (S, k, i) => col(S, i), vacuum: (S, k, i, u) => within(S, i, u ? 3 : 2), reentry: (S, k, i) => row(S, i), slaser: (S, k, i) => slant(i, N()),
    mquake: (S, k, i) => all(S, (t, j) => (X(j) - X(i)) % 2 == 0), snova: (S, k, i) => all(S, (t, j) => gap(i, j) < 4).sort((a, b) => gap(i, a) - gap(i, b) || a - b), pulsar: (S, k, i) => [...new Set([i, ...row(S, i), ...col(S, i)])], rogue: (S, k, i) => bands(S, i).flat(), parking: (S, k, i, u) => { const o = rams(S, i, u ? 4 : 3); return o.length ? o : way(S, i); }
  };
  const hits = (S, add, T, n, kind, t = () => 0, dir = () => -1) => T.forEach((j, z) => { if (S.t[j].b || S.t[j].ice || S.t[j].tree) add(t(j, z), 'hit', j, n, kind, dir(j, z)); });
  DO.flips = (w, j, n, tall) => { const S = w.S, t = S.t[j]; if (t.b) DO.hit(w, j, B[t.b].tall || t.tall ? tall : n, 'pull', -1); };
  DO.gulped = (w, j, m) => { const S = w.S, t = S.t[j]; if (!t.b) return; if (covered(S, j)) return DO.hit(w, j, 6, 'pull', -1); if (UNIQ.has(t.b)) return DO.hit(w, j, 6, 'pull', -1); t.gold = Math.max(1, t.gold || 0) * m; t.def = null; DO.hit(w, j, 99, 'pull', -1); };
  const ACT = {
    ringd: (S, w, { add, T }) => { rain(w, add, T, w.pieces || 0); },
    sflare: (S, w, { i, u, add, T }) => { sp(w, 'flare', i, { to: T }); T.forEach((j, z) => { if (S.t[j].b) add(.8 + z * .09, 'hit', j, u ? 2 : 1, 'fire', 0); add(.85 + z * .09, 'fire', j, 1); }); },
    mshow: (S, w, { u, add }) => { shuffle(S, all(S, t => t.b)).slice(0, u ? 6 : 4).forEach((j, z) => add(z * .26, 'rock', j)); },
    airl: (S, w, { i, u, add, T }) => { sp(w, 'airlock', i, { to: T }); T.filter(j => j != i && S.t[j].b).forEach((j, z) => { add(.6 + z * .02, 'hit', j, u ? 2 : 1, 'blow', towards(i, j)); add(.75 + z * .02, 'shoo', j, towards(i, j), 1); }); },
    scrap: (S, w, { u }) => { const n = Math.min(MOST - (S.ring || 0), u ? 10 : 6); S.ring = (S.ring || 0) + n; w.ev.push({ t: 0, k: 'sp', f: 'scrap', i: Z.MID, n, all: S.ring }); Z.pull(S, 1); },
    satfall: (S, w, { i, u, add, T }) => { sp(w, 'satfall', i, { to: T }); add(.75, 'hit', i, u ? 5 : 3, 'blow', -1); hits(S, add, T.slice(1), 1, 'blow', j => .85 + gap(i, j) * .08, j => towards(i, j)); },
    comtail: (S, w, { i, u, add, T }) => { sp(w, 'comet', i, { to: T }); T.forEach((j, z) => { if (S.t[j].b) add(.5 + z * .11, 'hit', j, u ? 2 : 1, 'blow', 3); add(.7 + z * .11, 'freeze', j); }); },
    gflip: (S, w, { i, u, add, T }) => { sp(w, 'flip', i, { to: T }); T.forEach((j, z) => add(1.3 + z * .05, 'flips', j, u ? 3 : 2, u ? 8 : 5)); },
    wormc: (S, w, { i, u, add }) => { const o = all(S, (t, j) => t.b && j != i && !UNIQ.has(t.b) && !covered(S, j) && !kept(S, j)).sort((a, b) => B[S.t[a].b].v - B[S.t[b].b].v || gap(i, a) - gap(i, b) || a - b).slice(0, u ? 4 : 2); sp(w, 'hole', i, { to: o, d: .7 + o.length * .55 }); o.forEach((j, z) => add(.5 + z * .55, 'dropOn', j, i)); },
    mstorm: (S, w, { u, add }) => { const o = all(S, (t, j) => t.b && !covered(S, j)).sort((a, b) => S.t[b].hp - S.t[a].hp || B[S.t[b].b].v - B[S.t[a].b].v || a - b).slice(0, u ? 6 : 3); sp(w, 'mstorm', Z.MID, { to: o }); if (plotAt(S) >= 0) { w.ev.push({ t: .5, k: 'quieted', i: plotAt(S) }); S.plot.done = 1; for (const t of S.t) t.plt = 0; } o.forEach((j, z) => add(.6 + z * .22, 'zap', j, 1)); },
    cosmic: (S, w, { i, u, add, T }) => { w.pierce = 1; sp(w, 'rays', i, { to: T }); hits(S, add, T, u ? 2 : 1, 'light', (j, z) => .55 + z * .07); },
    vacuum: (S, w, { i, add, T }) => { sp(w, 'cold', i, { to: T }); T.forEach(j => add(.35 + square(i, j) * .22, 'freeze', j, 1)); },
    reentry: (S, w, { u, add, T }) => { rain(w, add, T, Math.ceil((S.ring || 0) / (u ? 1 : 2))); },
    slaser: (S, w, { i, u, add, T }) => { sp(w, 'laser', i, { to: T }); hits(S, add, T, u ? 2 : 1, 'light', j => .45 + gap(i, j) * .06, j => j == i ? -1 : towards(i, j)); },
    mquake: (S, w, { i, u, add, T }) => { sp(w, 'mquake', i, { to: T }); hits(S, add, T, u ? 2 : 1, 'blow', j => .4 + Math.abs(X(j) - X(i)) * .16 + Y(j) * .02); },
    snova: (S, w, { i, add, T }) => { sp(w, 'nova', i, { to: T }); T.forEach(j => S.t[j].b && add(1.2 + gap(i, j) * .13, 'hit', j, 4 - gap(i, j), 'fire', j == i ? -1 : towards(i, j))); },
    pulsar: (S, w, { i }) => { S.puls = [...(S.puls || []).filter(q => q.i != i), { i }]; sp(w, 'pulsar', i); },
    mhole: (S, w, { i, u, add }) => { sp(w, 'gulp', i); add(.95, 'gulped', i, u ? 5 : 3); },
    rogue: (S, w, { i, u, add, T }) => { const [a, b] = D4[S.wind], q = j => (X(j) * a + Y(j) * b + N()) % N() + (a + b < 0 ? 1 : 0); sp(w, 'rogue', i, { d: S.wind, to: T }); const m = Math.min(...T.map(j => X(j) * a + Y(j) * b)); hits(S, add, T, u ? 3 : 2, 'ball', j => .9 + (X(j) * a + Y(j) * b - m) * .14, () => S.wind); },
    litter: (S, w, { u }) => { S.litter = Math.max(S.litter || 0, u ? 4 : 3); sp(w, 'litter', Z.MID); },
    nograv: (S, w, { u }) => { S.loose_ = Math.max(S.loose_ || 0, u ? 4 : 3); sp(w, 'nograv', Z.MID); },
    parking: (S, w, { i, u, add }) => { const T = rams(S, i, u ? 4 : 3), L = way(S, i); sp(w, 'parking', i, { to: T, from: L[0], end: T.at(-1) ?? L.at(-1), d: S.wind }); T.forEach(j => add(.7 + L.indexOf(j) * .12, 'hit', j, 2, 'blow', S.wind)); }
  };
  return { ACT, AIM, adds, ringOf, ringReady, plotAt, scheme, foiled, acts, days, chase, gains, late, settle, fresh, pulses, PLOT, MOST, AHEAD };
}
module.exports = { C, PLOT, MOST, AHEAD, rules };
