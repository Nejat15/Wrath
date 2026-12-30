// Blessings of the Earth, and blessings of space. Each kind only turns up where it's from. Every one has a twin on the other side, and whoever has both gets twice as much out of each.
// d: what one does. dd: what it does with its twin. rules.js hands over its tools
const Q = {
  fault:  { set: 'earth', twin: 'fars', n: 'Fault line', tier: 1, d: 'A crack runs across every island. What stands on it takes 1 more damage.', dd: 'A crack runs across every island. What stands on it takes 2 more damage.' },
  seasn:  { set: 'earth', twin: 'lday', n: 'Four seasons', tier: 2, d: 'Every turn is a season. Spring: 1 more card. Summer: 1 more wrath. Autumn: all is worth half more. Winter: 6 buildings freeze.', dd: 'Every turn is a season. Spring: 2 more cards. Summer: 2 more wrath. Autumn: all is worth double. Winter: 12 buildings freeze.' },
  goesup: { set: 'earth', twin: 'lowg', n: 'What goes up', tier: 2, d: 'For every 10 a chain climbs, something falls back down on the toughest building, for 3.', dd: 'For every 10 a chain climbs, something falls back down on the toughest building, for 6.' },
  soil_:  { set: 'earth', twin: 'prints', n: 'Good soil', tier: 1, d: 'What the island rebuilds is worth twice as much.', dd: 'What the island rebuilds is worth 3 times as much.' },
  orbit:  { set: 'earth', twin: 'borrow', n: 'Once around the sun', tier: 3, d: 'Every 6th card you play happens twice.', dd: 'Every 3rd card you play happens twice.' },
  shstar: { set: 'earth', twin: 'crater', n: 'Shooting star', tier: 2, d: 'After every turn a star falls on a random building, for 4. If it comes down, you draw 1 more card next turn.', dd: 'After every turn 2 stars fall on random buildings, for 4. For each one that comes down, you draw 1 more card next turn.' },
  fars:   { set: 'moon', twin: 'fault', n: 'The far side', tier: 3, d: 'Half of the island lies in the dark, and what falls there is worth twice as much. After every turn it’s the other half.', dd: 'Half of the island lies in the dark, and what falls there is worth 3 times as much. After every turn it’s the other half.' },
  lday:   { set: 'moon', twin: 'seasn', n: 'Long day', tier: 2, d: 'Your first turn on every island is longer: 1 more wrath and 2 more cards.', dd: 'Your first turn on every island is longer: 2 more wrath and 4 more cards.' },
  lowg:   { set: 'moon', twin: 'goesup', n: 'Low gravity', tier: 3, d: 'Pieces of what breaks float on and hit the next building for 1, on Earth too. In space they hit 1 harder.', dd: 'Pieces of what breaks float on and hit the next building for 2, on Earth too. In space they hit 2 harder.' },
  prints: { set: 'moon', twin: 'soil_', n: 'Footprints', tier: 1, d: 'They never fade up there. Play a card on a tile where you’ve already played one on this island, and its chain starts 4 higher.', dd: 'They never fade up there. Play a card on a tile where you’ve already played one on this island, and its chain starts 8 higher.' },
  borrow: { set: 'moon', twin: 'orbit', n: 'Borrowed light', tier: 3, d: 'The last card you play in a turn comes back in the next one, free. It only comes back once.', dd: 'The last 2 cards you play in a turn come back in the next one, free. They only come back once.' },
  crater: { set: 'moon', twin: 'shstar', n: 'Craters', tier: 2, d: 'If a hit is harder than it has to be, up to 2 of what’s left goes on into the building next to it.', dd: 'If a hit is harder than it has to be, up to 4 of what’s left goes on into the building next to it.' }
};
const LAP = 6, STAR = 4, BACK = 3, TROD = 4, SEASONS = ['spring', 'summer', 'autumn', 'winter'], PULL = .35, PULLUP = .5, FIRST = .18;
function rules(Z) {
  const { X, Y, NEAR, later, say, DO, shuffle, rand, pick, covered, solid, lit, safe, UNIQ, B, C, ONCE } = Z, N = () => Z.N, NN = () => Z.NN;
  // 0: don't have it, 1: have it, 2: have its twin, too
  const pw = (S, k) => S.rel.includes(k) ? S.rel.includes(Q[k].twin) ? 2 : 1 : 0, textOf = (S, k) => S && Q[k].dd && pw(S, k) > 1 ? Q[k].dd : Z.Q[k].d, all = (S, f) => S.t.map((_, i) => i).filter(i => f(S.t[i], i));
  // the crack wanders from one shore to the other
  function crack(S) { const n = N(), o = [], up = rand(S) < .5, add = (a, b) => { const i = up ? a * n + b : b * n + a; if (!o.includes(i)) o.push(i); }; let b = 1 + Math.floor(rand(S) * (n - 2)); for (let a = 0; a < n; a++) { add(a, b); if (a < n - 1 && rand(S) < .5) { const c = b + (rand(S) < .5 ? -1 : 1); if (c >= 0 && c < n) add(a, b = c); } } return o; }
  function settle(S) { S.prints = []; S.nextc = 0; S.lastp = []; S.trod = 0; S.fault = pw(S, 'fault') ? crack(S) : null; S.side = pw(S, 'fars') ? Math.floor(rand(S) * 4) : null; }
  // the dark half: which of the four sides, and it goes back and forth
  const darkOn = (S, i) => { if (S.side == null) return false; const m = N() >> 1; return [X(i) <= m, X(i) >= m, Y(i) <= m, Y(i) >= m][S.side ^ (S.turn - 1 & 1)]; };
  const season = S => pw(S, 'seasn') ? (S.turn - 1) % 4 : -1;
  // more wrath and more cards when a turn begins
  const wrath = S => (season(S) == 1 ? pw(S, 'seasn') : 0) + (S.turn == 1 && !S.rising ? pw(S, 'lday') : 0), draws = S => { const n = S.nextc || 0; S.nextc = 0; return n + (season(S) == 0 ? pw(S, 'seasn') : 0) + (S.turn == 1 && !S.rising ? 2 * pw(S, 'lday') : 0); };
  const chill = S => season(S) == 3 ? 6 * pw(S, 'seasn') : 0;
  // how much harder a tile is hit, and how much more what falls there is worth
  const hard = (S, i) => S.fault && S.fault.includes(i) ? pw(S, 'fault') : 0, worth = (S, i) => { let v = 1; if (S.side != null && darkOn(S, i)) v *= 1 + pw(S, 'fars'); if (season(S) == 2) v *= 1 + pw(S, 'seasn') / 2; if (S.t[i].soil) v *= 1 + pw(S, 'soil_'); return v; };
  // what's left of a hit goes on into the building next to it, and that's it: what goes on doesn't go on again
  function spills(w, i, over, dir) { const S = w.S, p = pw(S, 'crater'), far = w.far || NEAR; if (!p || far.o || over < 1) return; const ok = j => j >= 0 && S.t[j].b && !covered(S, j) && !lit(S, j), T = Z.NB[i]; const j = dir >= 0 && ok(T[dir]) ? T[dir] : T.filter(ok).sort((a, b) => S.t[b].hp - S.t[a].hp || a - b)[0]; if (j == null) return; const n = Math.min(over, 2 * p), d = T.indexOf(j); w.ev.push({ t: w.t + .06, k: 'crater', i, to: j, n }); w.far = { ...far, o: 1 }; later(w, .26, 'chunk', j, n, d); w.far = far; }
  // every 10 a chain climbs, something comes back down
  function climbs(w, i, b) { const S = w.S, p = pw(S, 'goesup'); if (!p) return; const was = Math.floor((w.ups ?? w.from) / 10), now = Math.floor(w.chain / 10); w.ups = w.chain; if (now > was) later(w, .45, 'comeback', i, b, BACK * p); }
  DO.comeback = (w, i, b, n) => { const S = w.S, j = all(S, (t, j) => t.b && !covered(S, j) && !lit(S, j)).sort((p, q) => S.t[q].hp - S.t[p].hp || B[S.t[q].b].v - B[S.t[p].b].v || p - q)[0]; if (j == null) return; say(w, 'comeback', j, { from: i, b }); later(w, .85, 'chunk', j, n, -1); };
  // stars
  DO.shstar = (w, j) => { say(w, 'shstar', j); later(w, .9, 'starhit', j); };
  DO.starhit = (w, j) => { const S = w.S, b = S.t[j].b; DO.chunk(w, j, STAR, -1); if (b && !S.t[j].b) { S.nextc = (S.nextc || 0) + 1; w.ev.push({ t: w.t + .2, k: 'wish', i: j, n: S.nextc }); } };
  function stars(S, after) { const n = pw(S, 'shstar'); if (!n) return; const o = shuffle(S, all(S, (t, i) => t.b && !covered(S, i) && !lit(S, i))).slice(0, n); if (o.length) after('stars', o[0], (w, add) => o.forEach((j, z) => add(z * .7, 'shstar', j))); }
  // cards: footprints, the lap around the sun, borrowed light
  const aimed = (S, k) => !k.huge && Z.needsTile(S, k) && !['side', 'shot'].includes(C[k.id].t);
  const lap = S => LAP / pw(S, 'orbit'), lapLeft = S => pw(S, 'orbit') ? lap(S) - (S.spins || 0) % lap(S) : 0;
  function before(S, k, i) { S.trod = 0; const p = pw(S, 'prints'); if (p && aimed(S, k)) { if ((S.prints || []).includes(i)) S.trod = TROD * p; else S.prints = [...S.prints || [], i]; } if (pw(S, 'borrow') && !k.free && !C[k.id].fam && !C[k.id].x) S.lastp = [...S.lastp || [], { id: k.id, u: k.u, ...(k.wa && { wa: k.wa }) }].slice(-2); }
  // counts the cards, and says if this one happens twice. Cards that can't aren't counted
  function again(S, k) { const p = pw(S, 'orbit'); if (!p || ONCE.includes(k.id)) return 0; S.spins = (S.spins || 0) + 1; return S.spins % lap(S) == 0 ? 1 : 0; }
  function comesBack(S) { const p = pw(S, 'borrow'), L = p ? (S.lastp || []).slice(-p) : []; S.lastp = []; for (const c of L) { if (S.hand.length > 9) break; const k = { ...c, n: S.id++, free: 1, lent: 1 }; if (S.god == 'fate') k.p = 1 + Math.floor(rand(S) * (S.asc ? 4 : 6)); S.hand.push(k); } }
  const regrown = (S, i) => { if (S.t[i].b) S.t[i].soil = 1; };
  // the other half of something you already have turns up more often
  const missing = S => Object.keys(Q).filter(k => !S.rel.includes(k) && S.rel.includes(Q[k].twin)), pulls = (S, o) => { const L = missing(S).filter(k => !o.includes(k) && Z.fromHere(S, k)); if (L.length) return rand(S) < (Z.upHere(S) ? PULLUP : PULL) ? pick(S, L) : null; const F = Object.keys(Q).filter(k => Z.fromHere(S, k) && !S.rel.includes(k) && !o.includes(k)); return F.length && rand(S) < FIRST ? pick(S, F) : null; };          // and a first half turns up now and then, so that there's something to go with
  return { pw, textOf, settle, crack, darkOn, season, SEASONS, wrath, draws, chill, hard, worth, spills, climbs, stars, before, again, comesBack, regrown, lapLeft, missing, pulls };
}
module.exports = { Q, rules };
