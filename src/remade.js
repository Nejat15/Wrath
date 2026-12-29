// Three of the first gods, made over: the Fury with a fist as big as its rage, the Tide with a current that runs out to sea, and the Trickster,
// who swaps what isn't his. pantheon.js hands over its tools (Z) and tables (H); their names, texts and numbers are in rules.js
module.exports = { defs() {}, rules };
function rules(Z, H) {
  const { X, Y, B, UNIQ, later, say, DO, covered, safe, solid, nearest, gap, square, towards, pullDry, lift, put, stuck, shuffle, settle, mk, chainStart, close, sizeOf, perk, NB, N8, D4 } = Z, { all, has, is, crashes, AIM, ACT, START, DEAL, END, WHY, DUD, api } = H;
  const dist = (a, b) => (X(a) - X(b)) ** 2 + (Y(a) - Y(b)) ** 2, open = (S, j) => S.t[j].b && !covered(S, j), worth = t => B[t.b].v * sizeOf(t) * Math.max(1, t.gold || 0);

  // events run about 4 times as fast as a clock: these are how long things take on screen, times 4
  const SLAM = 3, TILE = 1.05;

  /* ---- the Fury ---- */
  // S.rage: one for every hit that something survived. S.count_: the fist waits another turn
  const fistN = S => is(S, 'fury') ? S.asc ? S.rage || 0 : Math.ceil((S.rage || 0) / 2) : 0, fistD = S => 2 + (is(S, 'fury') ? Math.floor((S.rage || 0) / 10) : 0) + (has(S, 'boil') ? 1 : 0), under = (S, i, n) => all(S, (t, j) => open(S, j)).sort((a, b) => dist(i, a) - dist(i, b) || a - b).slice(0, n);
  // where a fist for n buildings has the most right under it, so that it comes down on as small a spot as it can
  function spotFor(S, n) { const L = all(S, (t, j) => open(S, j)); let b = Z.MID, bv = 1e9; for (let i = 0; i < Z.NN; i++) { const d = L.map(j => [dist(i, j), j]).sort((p, q) => p[0] - q[0]).slice(0, n), v = d.reduce((a, [q, j]) => a + q - Math.min(400, worth(S.t[j])) / 2000, 0) + dist(i, Z.MID) * .001; if (v < bv) { bv = v; b = i; } } return b; }
  // the fist comes down on the n closest buildings. All the rage is gone, and what survives makes it angry again
  DO.bigfist = (w, i, n, d) => { const S = w.S; if (i == null) i = spotFor(S, n); const T = under(S, i, n); if (is(S, 'fury')) { if (has(S, 'lb_fury')) { w.chain += (S.rage || 0) >> 1; w.from = w.chain; } S.rage = 0; } say(w, 'bigfist', i, { to: T, n, d }); T.forEach(j => later(w, SLAM + Math.sqrt(dist(i, j)) * .1, 'hit', j, d, 'blow', j == i ? -1 : towards(i, j))); };
  DO.letgo = w => { const S = w.S, n = fistN(S); if (n) DO.bigfist(w, null, n, fistD(S)); };
  AIM.pound = (S, k, i) => under(S, i, Math.max(5, fistN(S))); ACT.pound = (S, w, { i, u, add }) => add(0, 'bigfist', i, Math.max(5, fistN(S)), fistD(S) + (u ? 1 : 0));
  ACT.flurry = (S, w, { u, add }) => { const o = shuffle(S, all(S, (t, j) => t.b)), n = is(S, 'fury') ? Math.max(4, Math.min(u ? 14 : 9, S.rage || 0)) : u ? 8 : 5; for (let z = 0; z < n && o.length; z++) add(z * .3, 'hit', o[z % o.length], 1, 'blow', -1); };
  ACT.wallop = (S, w, { i, u, T, add }) => { const n = is(S, 'fury') ? Math.max(3, Math.min(9, S.rage || 0)) : u ? 5 : 3; w.ev.push({ t: 0, k: 'swipe', i, big: 1 }); T.forEach((j, z) => add(z ? .2 + z * .04 : 0, 'hit', j, z ? u ? 2 : 1 : n, 'blow', z ? towards(i, j) : -1)); };
  ACT.countt = (S, w, { u, add }) => { S.count_ = 1; w.ev.push({ t: 0, k: 'counts', i: Z.MID }); add(.2, 'grr', -1, u ? 7 : 4); };
  START.fury = S => { S.count_ = 0; };
  END.fury = (S, after) => {
    const sore = has(S, 'simmer') ? all(S, (t, j) => t.b && t.hp < B[t.b].hp && !covered(S, j)) : []; if (S.count_) { S.count_ = 0; S.rage = Math.min(99, (S.rage || 0) + sore.length); return; } if (!fistN(S) && !sore.length) return;
    after('fist', spotFor(S, Math.max(1, fistN(S))), w => { sore.forEach((j, z) => w.q.push({ t: z * .05, s: w.seq++, f: 'grr', a: [j, 1] })); w.q.push({ t: sore.length ? .4 + sore.length * .05 : 0, s: w.seq++, f: 'letgo', a: [] }); });
  };
  api.fistOf = S => { const n = fistN(S); if (!n) return { n: 0, d: fistD(S), i: Z.MID, to: [] }; const i = spotFor(S, n); return { n, d: fistD(S), i, to: under(S, i, n) }; };

  /* ---- the Tide ---- */
  // the way out for every tile that has water all the way to the sea: how many tiles it is, and which way to go. Water without a way out stands still
  function rivers(S) {
    const { NN } = Z, wet = j => S.t[j].wet && !S.t[j].ice && !S.t[j].sea && !S.t[j].volc, d = Array(NN).fill(0), way = Array(NN).fill(-1), q = [], sea = m => m < 0 || S.t[m].sea;
    for (let i = 0; i < NN; i++) if (wet(i)) { const nb = NB(i), o = [0, 1, 2, 3].filter(k => sea(nb[k])); if (o.length) { d[i] = 1; way[i] = o.includes(S.wind) ? S.wind : o[0]; q.push(i); } }
    for (const i of q) NB(i).forEach((m, k) => { if (m >= 0 && !d[m] && wet(m)) { d[m] = d[i] + 1; way[m] = (k + 2) % 4; q.push(m); } }); return { d, way };
  }
  const flowN = S => is(S, 'tide') && S.asc ? 99 : 2 + (has(S, 'wreck') ? 1 : 0), held = (S, i) => UNIQ.has(S.t[i].b) || stuck(S, i) || covered(S, i) || safe(S, S.t[i]) == 'anchor';
  // everything in a river moves n tiles along, the ones closest to the sea first. What gets there is gone
  DO.current = (w, n, soak) => {
    const S = w.S, { d, way } = rivers(S), L = all(S, (t, i) => t.b && d[i]).sort((a, b) => d[a] - d[b] || a - b); let z = 0, end = 0;
    for (const i of L) { if (held(S, i)) continue; const p = [i]; let c = i, out = -1; for (let s = 0; s < n; s++) { if (d[c] == 1) { out = way[c]; break; } const m = NB(c)[way[c]]; if (S.t[m].b || solid(S, m)) break; p.push(c = m); } if (out < 0 && p.length < 2) continue;
      const b = S.t[i].b, o = lift(S, i), t = Math.min(z++ * .22, 3); end = Math.max(end, t + p.length * TILE); w.kinds.water = 1; w.ev.push({ t: w.t + t, k: 'drift', i, to: p, out, b }); if (out >= 0) later(w, t + p.length * TILE, 'adrift', c, o); else { put(S, c, o); S.t[c].tree = 0; } }
    if (soak) later(w, end + .3, soak);
  };
  DO.adrift = (w, i, o) => { w.S.sunk = (w.S.sunk || 0) + 1; crashes(w, i, o, 'water'); };
  DO.soaks = w => all(w.S, t => t.wet && t.b).forEach((i, z) => later(w, z * .06, 'soak', i)); DO.lowt = w => { const S = w.S; all(S, t => t.wet && t.b).forEach(i => later(w, square(Z.MID, i) * .1, 'hit', i, 4, 'water', -1)); later(w, 1.2, 'dryAll'); };
  const runs = (S, w, n, t0 = 0) => { w.q.push({ t: t0, s: w.seq++, f: 'current', a: [n, 'soaks'] }); };
  END.tide = (S, after) => { const L = all(S, (t, i) => t.wet && t.b); if (L.length) after('tide', L[0], w => runs(S, w, flowN(S))); };
  // the shortest way to the sea in a straight line. If two are just as short, it takes the one with more in its way
  function toSea(S, i) { let best = null; if (S.t[i].sea || S.t[i].volc) return []; D4.forEach((_, k) => { const p = [i]; let c = i; for (;;) { const m = NB(c)[k]; if (m < 0 || S.t[m].sea) break; if (S.t[m].volc) return; p.push(c = m); } const v = p.length * 100 - p.filter(j => S.t[j].b).length - (k == S.wind ? .5 : 0); if (!best || v < best.v) best = { v, p, k }; }); return best ? best.p : [i]; }
  AIM.river = (S, k, i) => toSea(S, i); ACT.river = (S, w, { u, T, add }) => T.forEach((j, z) => { add(z * .14, 'flood', j); if (u) add(z * .14 + .1, 'hit', j, 1, 'water', T[1] != null ? towards(T[0], T[1]) : -1); });
  AIM.spring = S => all(S, t => t.wet && t.b); ACT.spring = (S, w, { u }) => { w.ev.push({ t: 0, k: 'undertow', i: Z.MID }); runs(S, w, flowN(S) + (u ? 1 : 0), .2); };
  WHY.flots = 'The sea hasn’t taken anything on this island yet.'; DUD.flots = S => S.sunk ? null : WHY.flots;
  ACT.flots = (S, w, { u, add }) => { const o = shuffle(S, all(S, (t, j) => t.b)), n = Math.min(S.sunk || 0, u ? 16 : 10); for (let z = 0; z < n && o.length; z++) { const j = o[z % o.length]; w.ev.push({ t: z * .35, k: 'flotsam', i: j }); add(2.4 + z * .35, 'hit', j, 1, 'blow', -1); } };
  ACT.v_tide = (S, w, { add }) => { w.ev.push({ t: 0, k: 'bigwave', i: Z.MID, dir: (S.wind + 2) % 4 }); add(.8, 'current', 99, 'lowt'); };
  START.tide = S => { S.sunk = 0; };
  // what the current will do after this turn: how many it takes, and how many it brings closer
  api.tideAhead = S => { const { d, way } = rivers(S), n = flowN(S), L = all(S, (t, i) => t.b && d[i] && !held(S, i)); return { d, way, n, gone: L.filter(i => d[i] <= n), near: L.filter(i => d[i] > n) }; };

  /* ---- the Trickster ---- */
  const kinds = S => (S.tricks || []).length + (S.wilds || 0), loose = S => all(S, (t, j) => open(S, j) && !UNIQ.has(t.b) && !stuck(S, j)), weak = (S, L) => L.slice().sort((a, b) => S.t[a].hp - S.t[b].hp || worth(S.t[a]) - worth(S.t[b]) || a - b), partner = (S, i) => weak(S, loose(S).filter(j => j != i))[0] ?? -1;
  // two buildings trade places, and each gets the health the other one had
  function trade(S, w, i, j, t) { const a = lift(S, i), b = lift(S, j); [a.hp, b.hp] = [b.hp, a.hp]; put(S, i, b); put(S, j, a); w.ev.push({ t, k: 'switch_', i, to: j }, { t, k: 'hopto', i, to: j, b: a.b }, { t, k: 'hopto', i: j, to: i, b: b.b }); }
  AIM.swit = (S, k, i) => { const j = S.t[i].b ? partner(S, i) : -1; return j < 0 ? [i] : [i, j]; }; DUD.swit = (S, k, i) => { const t = S.t[i]; return !t.b ? 'There’s no building here.' : UNIQ.has(t.b) ? `${B[t.b].n} can’t be moved or changed.` : stuck(S, i) || covered(S, i) ? 'It can’t be moved.' : partner(S, i) < 0 ? 'There’s nobody left to trade with.' : ''; };
  ACT.swit = (S, w, { i, u, add }) => { const j = partner(S, i); if (S.t[i].b && !UNIQ.has(S.t[i].b) && !stuck(S, i) && !covered(S, i) && j >= 0) { trade(S, w, i, j, 0); add(1.4, 'hit', j, 1, 'blow', -1); add(1.5, 'hit', i, 1, 'blow', -1); } if (u) pullDry(S, 1); };
  const shells = (S, u) => { const n = u ? 5 : 3, L = loose(S), R = L.slice().sort((a, b) => worth(S.t[b]) - worth(S.t[a]) || a - b).slice(0, n), W = weak(S, L.filter(j => !R.includes(j))); return R.map((j, z) => [j, W[z]]).filter(([a, b]) => b != null && S.t[b].hp < S.t[a].hp); };
  AIM.shelg = (S, k, i, u) => shells(S, u).flat(); ACT.shelg = (S, w, { u }) => { w.ev.push({ t: 0, k: 'shells', i: Z.MID }); shells(S, u).forEach(([a, b], z) => trade(S, w, a, b, 3 + z * .35)); }; DUD.shelg = (S, k) => shells(S, k.u).length ? null : 'The priciest ones are the weakest already.';
  const party = (S, i, u) => { const o = [i]; if (u) { const j = loose(S).filter(j => j != i && S.t[j].b != 'works').sort((a, b) => gap(i, a) - gap(i, b) || worth(S.t[a]) - worth(S.t[b]))[0]; if (j != null) o.push(j); } return o; };
  AIM.rigg = (S, k, i, u) => S.t[i].b ? party(S, i, u) : [i]; DUD.rigg = (S, k, i) => { const t = S.t[i]; return !t.b ? 'There’s no building here.' : UNIQ.has(t.b) ? `${B[t.b].n} can’t be moved or changed.` : stuck(S, i) || covered(S, i) ? 'It can’t be changed.' : t.b == 'works' ? 'It’s a fireworks factory already.' : null; };
  ACT.rigg = (S, w, { i, u }) => { if (!S.t[i].b || UNIQ.has(S.t[i].b) || stuck(S, i) || covered(S, i)) return; party(S, i, u).forEach((j, z) => { const t = S.t[j]; t.b = 'works'; t.hp = B.works.hp; t.tall = 0; t.big = 0; w.ev.push({ t: z * .6, k: 'paint', i: j, b: 'works' }, { t: z * .6, k: 'rigged', i: j }); }); };
  ACT.swind = (S, w, { add }) => { const L = loose(S).sort((a, b) => worth(S.t[b]) - worth(S.t[a]) || a - b), hp = L.map(j => S.t[j].hp).sort((a, b) => a - b); w.ev.push({ t: 0, k: 'swindle', i: Z.MID, to: L }); L.forEach((j, z) => { S.t[j].hp = hp[z]; }); all(S, (t, j) => open(S, j)).forEach(j => add(3.4 + square(Z.MID, j) * .25, 'hit', j, 1, 'blow', -1)); };
  const marks = (S, n) => all(S, (t, j) => open(S, j)).sort((a, b) => S.t[a].hp - S.t[b].hp || worth(S.t[b]) - worth(S.t[a]) || a - b).slice(0, n);
  AIM.prankc = S => marks(S, Math.max(1, kinds(S) + (is(S, 'trick') && !(S.tricks || []).includes('trick') ? 1 : 0))); ACT.prankc = (S, w, { u, add }) => { w.ev.push({ t: 0, k: 'prank' }); marks(S, Math.max(1, kinds(S))).forEach((j, z) => { w.ev.push({ t: z * .45, k: 'jackin', i: j }); add(1.1 + z * .45, 'hit', j, u ? 3 : 2, 'blow', -1); }); };

  /* ---- one new card each for the Mirror and the Grave ---- */
  AIM.crackm = (S, k, i, u) => [i, ...(u ? N8(i) : NB(i).filter(j => j >= 0))]; ACT.crackm = (S, w, { i, T, add }) => { w.ev.push({ t: 0, k: 'cracked', i, to: T }); T.forEach((j, z) => add(.12 + z * .05, 'hit', j, 1, 'light', z ? towards(i, j) : -1)); };
  const seen_ = (S, u) => Math.min(u ? 4 : 3, Math.floor(all(S, t => t.gho).length / (u ? 2 : 3))); WHY.seanc = 'There aren’t enough ghosts yet.'; DUD.seanc = (S, k) => seen_(S, k.u) ? null : WHY.seanc;
  ACT.seanc = (S, w, { u }) => { w.ev.push({ t: 0, k: 'seance', i: Z.MID }); pullDry(S, seen_(S, u)); };

  /* ---- the Storm: t.chg is a building that's charged. What lightning does is in rules.js ---- */
  api.HOT = Z.HOT; const live = S => all(S, (t, j) => t.chg && open(S, j)), charge = (S, w, j, t, from) => { S.t[j].chg = 1; if (from != null) w.ev.push({ t, k: 'arc', i: j, from }); w.ev.push({ t: t + .1, k: 'charge', i: j }); };
  ACT.volta = (S, w, { u }) => { S.volt = (S.volt || 0) + (u ? 2 : 1); w.ev.push({ t: 0, k: 'volts', i: Z.MID }); pullDry(S, 1); };
  const passOn = (S, u) => { const on = new Set(live(S)), o = []; for (const i of [...on]) for (let z = 0; z < (u ? 2 : 1); z++) { const j = nearest(S, i, j => !on.has(j) && !covered(S, j)); if (j < 0) break; on.add(j); o.push([i, j]); } return o; };
  WHY.induc = 'Nothing is charged yet.'; AIM.induc = (S, k, i, u) => passOn(S, u).map(q => q[1]); ACT.induc = (S, w, { u }) => passOn(S, u).forEach(([i, j], z) => charge(S, w, j, z * .16, i)); DUD.induc = S => !live(S).length ? WHY.induc : passOn(S).length ? null : 'Everything is charged already.';
  WHY.shortc = WHY.induc; DUD.shortc = S => live(S).length ? null : WHY.shortc; AIM.shortc = S => live(S); ACT.shortc = (S, w, { add }) => add(.2, 'shorts'); DO.shorts = w => { Z.letGo(w, -1, 3, .5, 1); };
  api.webOf = S => { const L = live(S); return { to: L, n: 1 + (is(S, 'storm') ? Z.webN(L.length) : 0) }; };

  /* ---- the Furnace: S.hot is this turn's heat, S.burnt is what has burned in it ---- */
  ACT.stoke = (S, w, { u }) => { const up = is(S, 'furnace') && Z.warm(S, u ? 5 : 3); w.ev.push({ t: 0, k: 'stoked', i: Z.MID, hot: S.hot }); if (up) w.ev.push({ t: .4, k: 'hotter', i: Z.MID, lv: Z.hotOf(S) }); pullDry(S, 1); };
  const again_ = S => (S.burnt || []).filter(j => open(S, j) && !S.t[j].wet && !S.t[j].ice); WHY.bellw = 'Nothing that burned this turn is still standing.'; DUD.bellw = S => again_(S).length ? null : WHY.bellw;
  AIM.bellw = again_; ACT.bellw = (S, w, { add }) => { const L = again_(S); w.ev.push({ t: 0, k: 'bellows', i: Z.MID, to: L }); L.forEach((j, z) => add(1.2 + z * .1, 'fire', j, 1)); };
}
