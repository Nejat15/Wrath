// Cards that grow. Every card remembers what it has brought down (k.fe). At 30, and once more at 110, you choose one of two ways it changes (k.wa).
// Cards that never bring anything down by themselves grow by being played. rules.js hands over its tools
module.exports = Z => {
  const { C, shuffle, pullDry, seedOf, ONCE } = Z, AT = [30, 90], PLAY = 4;
  const WAYS = {
    quick: { n: 'Quick', d: 'Draws 1 card when you play it.' },
    cheap: { n: 'Cheap', d: 'Costs 1 less.', ok: (S, k) => Z.cost0(S, k, 1) > 0 && !C[k.id].x },
    fierce: { n: 'Fierce', d: 'Hits 1 harder.', hit: 1 },
    golden: { n: 'Golden', d: 'Whatever it brings down is worth half as much again.', hit: 1 },
    rolling: { n: 'Rolling', d: 'Starts its chains 4 higher.', hit: 1 },
    loyal: { n: 'Loyal', d: 'Always in your first hand on an island.' },
    stubborn: { n: 'Stubborn', d: 'Comes straight back to your hand, once a turn.', ok: (S, k) => Z.cost0(S, k, 1) > 0 },
    pious: { n: 'Pious', d: 'Gives 1 faith for every 6 buildings it brings down.', hit: 1 },
    double: { n: 'Double', d: 'Every 3rd time you play it, it happens twice.', hit: 1, ok: (S, k) => !ONCE.includes(k.id) && !Z.isAgain(k) },
    restless: { n: 'Restless', d: 'If it’s still in your hand when your turn ends, it plays itself.', hit: 1, ok: (S, k) => !ONCE.includes(k.id) && !C[k.id].x && !C[k.id].gun && !Z.isAgain(k) && Z.cost0(S, k) < 3 && !['line', 'copy', 'side'].includes(C[k.id].t) }
  };
  // a card that learns something is a new card everywhere it lies: trying a move out on a copy of the game never touches the real one
  const set = (S, n, o) => { for (const l of ['deck', 'hand', 'draw', 'disc']) if (S[l]) S[l] = S[l].map(k => k.n == n ? { ...k, ...o } : k); }, of = (S, k) => S.deck.find(c => c.n == k.n), has = (k, w) => !!k && !!k.wa && k.wa.includes(w);
  const grows = (S, k) => !S.day && !k.huge && !k.free && k.n > 0 && C[k.id] && !C[k.id].fam && !!of(S, k), next = k => AT[(k.wa || []).length] || 0, ready = (S, k) => next(k) && (k.fe || 0) >= next(k);
  // after a card was played: n is what fell
  function felled(S, k, n) {
    if (!grows(S, k)) return; const c = of(S, k), was = ready(S, c), had = c.fe || 0, more = n || (soft(k.id) ? PLAY : 0), fe = had + more, fh = (c.fh || 0) + n; if (more) set(S, k.n, { fe, fh });
    if (has(c, 'pious') && n) { const g = Math.floor(fe / 6) - Math.floor(had / 6); if (g) { S.faith += g; S.blest = (S.blest || 0) + g; } }
    if (!was && ready(S, { ...c, fe })) S.sprout = [...S.sprout || [], k.n];
  }
  const soft = id => !!C[id].q || !C[id].el || C[id].el == 'oil' || C[id].el == 'wet';
  // the two ways a card can go. They're the same if you look twice
  function offer(S, k) { const r = { rng: seedOf((S.seed ^ Math.imul(k.n + 5, 7919)) + (k.wa || []).length * 101) }, hit = (k.fh || 0) >= 10, L = Object.keys(WAYS).filter(w => !has(k, w) && (!WAYS[w].hit || hit) && (!WAYS[w].ok || WAYS[w].ok(S, k))); return shuffle(r, L).slice(0, 2); }
  // the next card that's waiting to grow, if there is one
  function sprouting(S) { while (S.sprout?.length) { const k = S.deck.find(c => c.n == S.sprout[0]); if (k && ready(S, k) && offer(S, k).length) return k; S.sprout = S.sprout.slice(1); } return null; }
  function growInto(S, k, w) { if (!WAYS[w]) return; const wa = [...k.wa || [], w]; set(S, k.n, { wa }); S.sprout = (S.sprout || []).filter(n => n != k.n); if (ready(S, of(S, k))) S.sprout.push(k.n); }
  // what the ways do. before: how much harder a card hits, how much higher it starts, how much more it's worth
  const plus = k => has(k, 'fierce') ? 1 : 0, up = k => has(k, 'rolling') ? 4 : 0, worth = k => has(k, 'golden') ? 1.5 : 1;
  // counts the plays, and says if this one happens twice
  function twice(S, k) { if (!has(k, 'double')) return 0; const n = (k.pl || 0) + 1; set(S, k.n, { pl: n }); return n % 3 == 0 ? 1 : 0; }
  function played(S, k, r) { let n = 0; for (let z = r; z; z = z.more) n += z.fell || 0; felled(S, k, n); if (S.phase != 'play' || k.free) return; if (has(k, 'quick')) pullDry(S, 1); if (has(k, 'stubborn') && !(S.backs_ || []).includes(k.n)) { const z = S.disc.findIndex(c => c.n == k.n); if (z >= 0 && S.hand.length < 9) { S.backs_ = [...S.backs_ || [], k.n]; S.hand.push(S.disc.splice(z, 1)[0]); r.back_ = 1; } } }
  // loyal cards lie on top of the pile at the start of an island, five at the most
  function first(S) { const L = S.draw.filter(k => has(k, 'loyal')).slice(0, 5); if (L.length) S.draw = [...S.draw.filter(k => !L.includes(k)), ...L]; }
  const restless = S => S.day ? [] : S.hand.filter(k => has(k, 'restless') && !k.free && WAYS.restless.ok(S, k));
  return { WAYS, AT, soft, grows, next, ready, felled, offer, sprouting, growInto, plus, up, worth, twice, played, first, restless, has };
};
