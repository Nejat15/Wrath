// The Chimney Sweep: he stands on a roof, runs over the others, and carries the soot around until it's worth dropping. pantheon.js mixes him in with the others
module.exports = { defs, rules };
const BOMB = [4, 3], SNOW = [10, 8], BLOW = 8;          // how much soot it takes for 1 more damage: the bomb and the black snow (plain, strengthened), and all chimneys at once
function defs(god, T_) {
god('sweep', {
  n: 'The Chimney Sweep', d: 'He stands on a roof and runs over the others. Every roof he crosses is hit for 1 and puts 1 soot into his sack. He can jump over one empty tile, but no more. After every turn he runs to the priciest roof he can get to.', fam: 'f',
  deck: 'dashr dashr dashr dashr broom broom sbomb sbomb laddr laddr', learn: 'luckh downc chimf pals tourg',
  cards: T_({
    dashr: { n: 'Over the rooftops', c: 1, t: 'tile', el: 'hit', tier: 0, d: u => `He runs to this roof, over the others on the way. Hits each for ${u ? 2 : 1}.` },
    broom: { n: 'Big broom', c: 1, t: 'none', el: 'hit', tier: 0, d: u => `Sweeps the roofs around him. Hits each for ${u ? 2 : 1}, for 2 soot each.` },
    sbomb: { n: 'Soot bomb', c: 1, t: 'nine', el: 'hit', tier: 0, d: (u, S) => `Empties the sack over 9 tiles. Hits for 1, and 1 more for every ${BOMB[u ? 1 : 0]} soot${S && S.god == 'sweep' && S.t ? `, right now ${bomb(S, u)}` : ''}.` },
    laddr: { n: 'Ladder', c: 0, t: 'tile', el: 'hit', q: 1, tier: 0, d: u => `He climbs onto this building, wherever it is. Draw ${u ? 2 : 1}.` },
    luckh: { n: 'A sweep brings luck', c: 0, t: 'none', el: 'hit', q: 1, tier: 1, d: u => `Until the end of the turn, every roof he crosses raises the chain by 1 more.${u ? ' Draw 1.' : ''}` },
    downc: { n: 'Down the chimney', c: 1, t: 'tile', el: 'hit', tier: 1, d: u => `He goes down his chimney and comes up out of this one. Hits both for ${u ? 4 : 3}.` },
    chimf: { n: 'Chimney fire', c: 1, t: 'none', el: 'fire', tier: 2, d: u => `Every roof he crossed this turn is hit again, for ${u ? 3 : 2}.` },
    pals:  { n: 'Colleagues', c: 2, t: 'none', el: 'hit', tier: 2, d: u => `Four more sweeps run from the corners to him. They hit for ${u ? 2 : 1} and bring their soot along.` },
    tourg: { n: 'Grand tour', c: 3, t: 'none', el: 'hit', tier: 3, d: u => `He runs over every roof he can get to, one after the other. Hits each for 1.${u ? ' Costs 2.' : ''}` }
  }, '#4c5266', 'sweep'),
  less: 'tourg',
  rel: { lbutt: { n: 'Lucky button', tier: 2, d: 'Every run over 6 or more roofs gives 1 wrath.' }, springh: { n: 'Springy soles', tier: 2, d: 'He can jump over two empty tiles.' }, deeps: { n: 'Bottomless sack', tier: 3, d: 'His soot stays in the sack from one island to the next.' } },
  lb: ['Never looks down', 'From the 4th roof of a run on he hits 1 harder, and from the 8th on 2 harder.'], lc: ['Black snow', 2, 'none', 'hit', (u, S) => `The whole sack goes up and comes down everywhere. Hits everything for 1, and 1 more for every ${SNOW[u ? 1 : 0]} soot${S && S.god == 'sweep' && S.t ? `, right now ${snow(S, u)}` : ''}.`],
  u: ['The big sweep', 'none', 'A brush as big as the island goes over it once. Everything is hit for 2, and all the soot goes into his sack.'], v: ['Every chimney at once', `Every chimney on the island goes off. Everything is hit for 1, and 1 more for every ${BLOW} soot in his sack. The sack stays full.`],
  asc: 'Where a run ends, he stamps his foot: the roofs around it are hit for 2.',
  perks: [{ d: 'Every island starts with 6 soot in the sack.' }, { d: 'Two Over the rooftops start strengthened.', up: 'dashr dashr' }, { d: 'The first Over the rooftops of every turn costs nothing.' }],
  quest: { k: 'burnt', n: 25, d: 'Nobody has swept the chimneys: let 25 buildings burn down with a single card.' }
});
}
const soot = S => S.soot || 0, bomb = (S, u) => 1 + Math.floor(soot(S) / BOMB[u ? 1 : 0]), snow = (S, u) => 1 + Math.floor(soot(S) / SNOW[u ? 1 : 0]);

function rules(Z, H) {
  const { X, Y, at, D4, B, UNIQ, later, say, DO, covered, sizeOf, nearest, gap, towards, pullDry, perk, N8 } = Z, { all, has, is, AIM, ACT, START, END, COST, WHY, DUD } = H;
  // S.swp: the roof he's on. S.soot: what's in the sack. S.trip: the roofs he has crossed this turn. S.luckt, S.rant: the turn he was lucky in, and the last one he ran in
  const roof = (S, j) => j >= 0 && !!S.t[j].b && !covered(S, j), gaps = S => has(S, 'springh') ? 2 : 1, trip = S => S.trip && S.trip.t == S.turn ? S.trip.o : [];
  // where he is. If his roof is gone, he has sailed over to the nearest one
  const upOn = S => { const a = S.swp ?? Z.MID; if (S.swp != null && S.t[a]?.b) return a; const j = nearest(S, a, q => roof(S, q)); return j >= 0 ? j : a; };
  // over the roofs: one step to the next one, or a jump over empty tiles. Rather a step than a jump, and rather over something dear
  function ways(S, a) { const d = { [a]: 0 }, from = {}, open = [a], done = new Set(), g = gaps(S); while (open.length) { let b = 0; for (let z = 1; z < open.length; z++) if (d[open[z]] < d[open[b]]) b = z; const i = open.splice(b, 1)[0]; if (done.has(i)) continue; done.add(i);
      for (const [x, y] of D4) for (let n = 1; n <= g + 1; n++) { const j = at(X(i) + x * n, Y(i) + y * n); if (j < 0) break; if (!S.t[j].b) continue; if (!roof(S, j)) break; const c = d[i] + n + (n - 1) * .3 - Math.min(.2, B[S.t[j].b].v / 5000); if (d[j] == null || c < d[j] - 1e-9) { d[j] = c; from[j] = i; open.push(j); } break; } }
    return { d, to: j => { if (d[j] == null) return null; const o = []; for (let q = j; q != a; q = from[q]) o.push(q); return o.reverse(); }, all: Object.keys(d).map(Number).filter(j => j != a) }; }
  const fills = (S, w, n, i) => { S.soot = Math.min(400, soot(S) + n); w.ev.push({ t: w.t, k: 'soot', i, n, all: S.soot }); };
  // somebody runs: P is the way without the roof he starts on. who: 0 is him, the others are his colleagues
  function goes(S, w, a, P, n, t0 = 0, who = 0, dt = .24) { if (!P.length) return 0; w.ev.push({ t: t0, k: 'swrun', i: a, to: P, who, dt }); P.forEach((j, z) => w.q.push({ t: t0 + .3 + z * dt, s: w.seq++, f: 'crossed', a: [j, n, z, P.length, who] })); if (!who) { S.swp = P.at(-1); S.trip = { t: S.turn, o: [...new Set([...trip(S), ...P])] }; } return .3 + P.length * dt; }
  DO.crossed = (w, j, n, z, len, who) => { const S = w.S, last = z == len - 1 && !who; if (S.t[j].b) { fills(S, w, 1, j); if (S.luckt == S.turn && !who) w.chain += 1; DO.hit(w, j, n + (has(S, 'lb_sweep') && !who ? z > 6 ? 2 : z > 2 ? 1 : 0 : 0), 'blow', -1); } if (last && has(S, 'lbutt') && len > 5) { S.wrath++; say(w, 'wrath', j); }
    if (last && S.asc && is(S, 'sweep')) { say(w, 'stamped', j); N8(j).forEach(m => S.t[m].b && later(w, .18, 'hit', m, 2, 'blow', towards(j, m))); } };
  const runTo = (S, i) => { const a = upOn(S); return a == i ? null : ways(S, a).to(i); };

  AIM.dashr = (S, k, i) => runTo(S, i) || [i]; ACT.dashr = (S, w, { i, u }) => { const a = upOn(S), P = runTo(S, i); S.rant = S.turn; if (P) goes(S, w, a, P, u ? 2 : 1); };
  const noRoof = (S, i) => !S.t[i].b ? 'He only runs over roofs.' : i == upOn(S) ? 'He’s already up there.' : covered(S, i) ? 'He can’t get under the glass.' : null;
  DUD.dashr = (S, k, i) => noRoof(S, i) || (runTo(S, i) ? null : 'No roofs lead there. He can only jump over ' + (gaps(S) > 1 ? 'two empty tiles.' : 'one empty tile.'));
  COST.dashr = (S, c) => is(S, 'sweep') && perk(S, 2) && S.rant != S.turn ? 0 : c;
  AIM.broom = S => N8(upOn(S)); ACT.broom = (S, w, { u, T, add }) => { S.swp = upOn(S); w.ev.push({ t: 0, k: 'broomed', i: S.swp }); T.forEach((j, z) => S.t[j].b && add(.25 + z * .05, 'swept', j, u ? 2 : 1, S.swp)); }; DUD.broom = S => N8(upOn(S)).some(j => roof(S, j)) ? null : 'There are no roofs around him.';
  DO.swept = (w, j, n, a) => { if (!w.S.t[j].b) return; if (!covered(w.S, j)) fills(w.S, w, 2, j); DO.hit(w, j, n, 'blow', towards(a, j)); };
  ACT.sbomb = (S, w, { i, u, T, add }) => { const n = bomb(S, u); S.swp = upOn(S); w.ev.push({ t: 0, k: 'sootb', i, from: S.swp, n: soot(S) }); S.soot = 0; T.forEach(j => S.t[j].b && add(.55 + (j == i ? 0 : .07), 'hit', j, n, 'blow', j == i ? -1 : towards(i, j))); };
  ACT.laddr = (S, w, { i, u }) => { if (!S.t[i].b) return; const a = upOn(S); S.swp = i; w.ev.push({ t: 0, k: 'climbs_', i, from: a }); pullDry(S, u ? 2 : 1); }; DUD.laddr = (S, k, i) => !S.t[i].b ? 'There’s no building to climb.' : i == upOn(S) ? 'He’s already up there.' : null;
  ACT.luckh = (S, w, { u }) => { S.luckt = S.turn; w.ev.push({ t: 0, k: 'luck_', i: upOn(S) }); if (u) pullDry(S, 1); };
  AIM.downc = (S, k, i) => { const a = upOn(S); return a == i ? [i] : [i, a]; }; ACT.downc = (S, w, { i, u, add }) => { const a = upOn(S); if (a == i || !S.t[i].b) return; S.swp = i; w.ev.push({ t: 0, k: 'flue', i: a, to: i }); add(.3, 'hit', a, u ? 4 : 3, 'blow', -1); add(.95, 'hit', i, u ? 4 : 3, 'blow', -1); }; DUD.downc = (S, k, i) => !S.t[i].b ? 'There’s no chimney there.' : i == upOn(S) ? 'He’s already up there.' : null;
  AIM.chimf = S => trip(S).filter(j => S.t[j].b); ACT.chimf = (S, w, { u, T, add }) => T.forEach((j, z) => { w.ev.push({ t: z * .1, k: 'flare', i: j }); add(.25 + z * .1, 'hit', j, u ? 3 : 2, 'fire', -1); }); DUD.chimf = S => AIM.chimf(S).length ? null : trip(S).length ? 'Nothing he crossed this turn is still standing.' : 'He hasn’t crossed any roofs yet this turn.';
  // the four of them start on the roof closest to their corner from which there's a way to him
  const mates = S => { const a = upOn(S), W = ways(S, a), seen = new Set([a]); return [0, Z.N - 1, Z.NN - 1, Z.NN - Z.N].map(c => { const j = W.all.filter(q => !seen.has(q)).sort((p, q) => gap(c, p) - gap(c, q) || p - q)[0]; if (j == null) return null; seen.add(j); return [j, ...W.to(j).reverse().slice(1)]; }).filter(Boolean); };
  AIM.pals = S => [...new Set(mates(S).flat())]; ACT.pals = (S, w, { u }) => { S.swp = upOn(S); mates(S).forEach((P, z) => goes(S, w, P[0], P, u ? 2 : 1, z * .12, z + 1)); }; DUD.pals = DUD.tourg = S => ways(S, upOn(S)).all.length ? null : 'No roofs lead away from here.';
  // the whole round: always on to the nearest one he hasn't been to
  const round = S => { let i = upOn(S); const L = new Set(ways(S, i).all), o = []; while (L.size) { const j = [...L].sort((p, q) => gap(i, p) - gap(i, q) || B[S.t[q].b].v - B[S.t[p].b].v || p - q)[0]; L.delete(j); o.push(j); i = j; } return o; };
  AIM.tourg = S => round(S); ACT.tourg = (S, w, { T }) => goes(S, w, upOn(S), T, 1, 0, 0, .15);
  const everyB = S => all(S, (t, j) => t.b && !covered(S, j));
  AIM.lc_sweep = AIM.u_sweep = AIM.v_sweep = everyB; ACT.lc_sweep = (S, w, { u, T, add }) => { const n = snow(S, u); w.ev.push({ t: 0, k: 'snowb', i: upOn(S), n: soot(S) }); S.soot = 0; T.forEach(j => add(.8 + ((X(j) * 7 + Y(j) * 3) % 9) * .06, 'hit', j, n, 'blow', -1)); };
  ACT.u_sweep = (S, w, { T, add }) => { w.ev.push({ t: 0, k: 'bigbr', i: Z.MID }); T.forEach(j => add(.3 + X(j) * .3 + (Y(j) % 2) * .05, 'bigsw', j)); }; DO.bigsw = (w, j) => { if (!w.S.t[j].b) return; fills(w.S, w, 1, j); DO.hit(w, j, 2, 'blow', 0); };
  ACT.v_sweep = (S, w, { T, add }) => { const n = 1 + Math.floor(soot(S) / BLOW); w.ev.push({ t: 0, k: 'allch', i: Z.MID, n }); T.forEach(j => add(.5 + gap(Z.MID, j) * .16, 'hit', j, n, 'fire', -1)); };

  START.sweep = (S, h) => { if (h.perk(0)) S.soot = soot(S) + 6; const L = everyB(S).filter(j => roof(S, j)); S.swp = L.sort((a, b) => gap(a, Z.MID) - gap(b, Z.MID) || a - b)[0] ?? Z.MID; };
  // when the day is over he goes for the priciest roof he can get to
  const home = S => { const a = upOn(S), W = ways(S, a), v = j => B[S.t[j].b].v * sizeOf(S.t[j]); return W.all.sort((p, q) => v(q) - v(p) || W.d[q] - W.d[p] || p - q)[0]; };
  END.sweep = (S, after) => { const i = home(S); if (i != null) after('evrun', i, w => { goes(S, w, upOn(S), runTo(S, i), 1); }); };
  const fresh0 = H.fresh; H.fresh = S => { fresh0?.(S); S.swp = null; S.trip = null; S.luckt = S.rant = 0; S.soot = has(S, 'deeps') ? soot(S) : 0; };
  Object.assign(H.api, { sootIn: soot, bombOf: bomb, snowOf: snow, sweepAt: S => S.swp == null ? null : upOn(S), sweepWay: runTo, sweepHome: home, roofsFrom: (S, a) => ways(S, a) });
}
