// The Samurai: cut now, fall later. He runs from where he stands to the tile you tap, and cuts everything on the way. Nothing falls until he
// sheathes his sword, and then all of it comes down at once, in one single chain. pantheon.js hands over its tools (Z) and tables (H)
module.exports = { defs() {}, rules };
function rules(Z, H) {
  const { X, Y, at, B, C, UNIQ, later, say, DO, covered, safe, dear, nearest, gap, square, towards, pullDry, perk, mk, settle, chainStart, close, N8, GUARD } = Z, { all, has, is, AIM, ACT, START, DEAL, END, WHY, COST, FELL, DUD, api } = H;
  // S.ronin: where he stands, S.home: where he stood when the turn began. t.cut: how often a building has been cut, t.cx: by how many cards, t.sure: all the way through
  // S.strokes: how many cuts he's made since, each one starts the chain 2 higher. S.lines: what's drawn, [from, to, how wide]. A circle has -1 for its width, a single building 0
  const here = (S, i) => S.ronin ? S.ronin.i : at(X(i), Z.N - 1), dry = (S, j) => j >= 0 && !S.t[j].sea && !S.t[j].volc;
  function way(a, b) { const dx = X(b) - X(a), dy = Y(b) - Y(a), n = Math.max(Math.abs(dx), Math.abs(dy)), o = []; for (let s = 1; s <= n; s++) o.push(at(Math.round(X(a) + dx * s / n), Math.round(Y(a) + dy * s / n))); return o; }
  // where he ends up: the tile that was tapped, or the last one before it that he can stand on
  function landing(S, i, from = here(S, i)) { const P = way(from, i); while (P.length && !dry(S, P.at(-1))) P.pop(); return P; }
  // on and on in the same direction, all the way to the shore
  function onward(a, b) { const dx = X(b) - X(a), dy = Y(b) - Y(a), n = Math.max(Math.abs(dx), Math.abs(dy)), o = []; if (n) for (let s = n + 1; s < 40; s++) { const j = at(Math.round(X(a) + dx * s / n), Math.round(Y(a) + dy * s / n)); if (j < 0) break; o.push(j); } return o; }
  const wider = (P, a, b) => { const flat = Math.abs(X(b) - X(a)) >= Math.abs(Y(b) - Y(a)), o = new Set(P); for (const j of P) for (const s of [-1, 1]) { const m = flat ? at(X(j), Y(j) + s) : at(X(j) + s, Y(j)); if (m >= 0) o.add(m); } return [...o]; };
  function path(S, i, wide, from = here(S, i)) { const L = landing(S, i, from), to = L.at(-1); if (to == null) return []; const P = [...L, ...(has(S, 'steadyh') && is(S, 'sam') ? onward(from, to) : [])]; return wide ? wider(P, from, to) : P; }
  const dirOf = (a, b) => { const dx = X(b) - X(a), dy = Y(b) - Y(a); return Math.abs(dx) >= Math.abs(dy) ? dx < 0 ? 2 : 0 : dy < 0 ? 3 : 1; };
  // does it fall when he sheathes his sword? How many more cuts it needs
  const extra = (S, t) => safe(S, t) == GUARD.cut ? 1 : 0, sure = (S, t) => !!t.sure || !!(S.calm && t.cut) || has(S, 'bloss') && (t.cx || 0) > 1;
  function needs(S, j) { const t = S.t[j]; return !t.b || covered(S, j) ? 99 : sure(S, t) ? 0 : Math.max(0, t.hp + extra(S, t) - (t.cut || 0)); }
  // one card's cuts. For any other god there's no waiting: what's cut is hit right away
  function cuts(S, w, T, n, dir, t0) {
    if (S.edge) { n *= 2; S.edge = 0; } if (!is(S, 'sam')) { T.forEach((j, z) => S.t[j].b && w.q.push({ t: t0 + .3 + z * .06, s: w.seq++, f: 'hit', a: [j, n, 'cut', dir] })); return; }
    let any = 0; for (const j of T) { const t = S.t[j]; if (!t.b || covered(S, j)) continue; any = 1; t.cut = (t.cut || 0) + n; t.cx = (t.cx || 0) + 1; t.cdir = dir; } S.strokes = (S.strokes || 0) + any;
  }
  const draw = (S, ...L) => { if (is(S, 'sam')) S.lines = [...S.lines || [], ...L]; };
  function dash(S, w, i, n, t0 = 0, wide = 0) {
    const from = here(S, i), P = path(S, i, wide, from), to = landing(S, i, from).at(-1); if (to == null) return; const end = P.length && !wide ? P.at(-1) : has(S, 'steadyh') && is(S, 'sam') ? onward(from, to).at(-1) ?? to : to;
    w.ev.push({ t: t0, k: 'dash', i: to, from, end, to: P, n: S.edge ? n * 2 : n, wide }); draw(S, [from, end, wide ? 3 : 1]); cuts(S, w, P, n, dirOf(from, to), t0); if (S.ronin) S.ronin = { i: to };
  }
  // where a dash would do the most, for the ones he makes by himself
  function best(S, seen = []) { const a = S.ronin.i; let b = -1, v = .1; for (let i = 0; i < Z.NN; i++) { if (i == a || !dry(S, i) || seen.includes(i)) continue; let q = 0; for (const j of path(S, i)) { const n = needs(S, j); if (n > 90) continue; q += n && n < 3 ? 3 + B[S.t[j].b].v / 100 : n ? 1 : .05; } if (q > v) { v = q; b = i; } } return b; }
  const auto = (S, w, t0, seen) => { const i = best(S, seen); if (i >= 0) dash(S, w, i, 2, t0); return i; };
  // the sword goes back in, and everything that was cut notices it
  function sheathe(S, w, t0) {
    if (S.asc && !w.still) { auto(S, w, t0); t0 += 1.4; } const T = all(S, t => t.b && t.cut), o = S.lines || [], first = j => { const z = o.findIndex(([a, b, q]) => q < 0 ? square(a, j) < 2 : q == 0 ? a == j : way(a, b).includes(j)); return z < 0 ? 99 : z; };
    T.sort((a, b) => first(a) - first(b) || gap(o[first(a)]?.[0] ?? a, a) - gap(o[first(b)]?.[0] ?? b, b) || a - b); w.ev.push({ t: t0, k: 'sheath', i: S.ronin ? S.ronin.i : Z.MID, to: T, go: T.filter(j => !needs(S, j)), lines: o }); w.sheath = 1; w.chain += 2 * (S.strokes || 0); w.from = w.chain; S.strokes = 0;
    const st = Math.min(.07, 1.6 / Math.max(1, T.length)); T.forEach((j, z) => w.q.push({ t: t0 + 2.1 + z * st, s: w.seq++, f: 'sliced', a: [j] })); S.lines = []; return t0 + 2.3 + T.length * st;
  }
  DO.sliced = (w, j) => { const S = w.S, t = S.t[j], n = t.cut || 0, p = sure(S, t), d = t.cdir ?? -1; t.cut = t.cx = t.sure = 0; if (!t.b || !n) return; w.slice = 1; w.pure = p ? 1 : 0; DO.hit(w, j, n, 'cut', d); w.pure = w.slice = 0; };
  DO.clicked = (w, u) => { const S = w.S; if (u != null) { const n = Math.min(4, Math.floor(w.fell / (u ? 3 : 4))); if (n) pullDry(S, n); } if (w.fell > 9 && is(S, 'sam') && perk(S, 2)) S.next = (S.next || 0) + 1; };
  const waiting = S => is(S, 'sam') && S.t.some(t => t.b && t.cut);
  // by hand, before the turn is over. It's a chain of its own, but not a card
  api.sheathe = S => { if (S.phase != 'play' || !waiting(S)) return null; const w = mk(S); w.chain = w.from = chainStart(S); const t = sheathe(S, w, 0); w.q.push({ t: t + 1.2, s: w.seq++, f: 'clicked', a: [null] }); settle(w); return close(S, w, { id: 'sheath' }, S.ronin.i); };
  // what would come down if he did it now
  api.sheathGain = S => { if (S.phase != 'play' || !waiting(S)) return { fell: 0, gain: 0, down: [] }; const c = JSON.parse(JSON.stringify(S)), s0 = c.score; if (c.foe) c.foe.peek = 1; const r = api.sheathe(c); return { fell: r.fell, gain: c.score - s0, down: r.ev.filter(e => e.k == 'fall').map(e => e.i) }; };
  Object.assign(api, { cutNeeds: needs, waiting, wayTo: path });
  END.sam = (S, after) => { if (waiting(S) || S.asc) after('sheath', S.ronin.i, w => { if (!waiting(S) && best(S) < 0) return false; const t = sheathe(S, w, 0); w.q.push({ t: t + 1.2, s: w.seq++, f: 'clicked', a: [null] }); }); S.calm = 0; S.edge = 0; };
  START.sam = (S, h) => { const { N, NN } = Z, f = [at(N >> 1, N - 1), at((N >> 1) - 1, N - 1), at((N >> 1) + 1, N - 1), at(N >> 1, N - 2)].filter(j => dry(S, j)); S.ronin = { i: f[0] ?? all(S, (_, j) => dry(S, j)).pop() }; h.clear(S.ronin.i); S.home = S.ronin.i; S.lines = []; S.dashes = S.strokes = 0;
    if (h.perk(0)) { const a = at(0, 0), b = at(N - 1, N - 1), T = [a, ...way(a, b)]; for (const j of T) { const t = S.t[j]; if (t.b) { t.cut = (t.cut || 0) + 2; t.cx = 1; t.cdir = 0; } } S.lines = [[a, b, 1]]; } };
  // an island begun before he walked on it himself
  api.arrive = S => { if (!is(S, 'sam') || S.ronin) return; const { N, NN } = Z, L = all(S, (t, j) => dry(S, j)), m = at(N >> 1, N - 1), f = L.filter(j => !S.t[j].b).sort((a, b) => gap(a, m) - gap(b, m))[0]; S.ronin = { i: f ?? L.pop() ?? Z.MID }; S.home = S.ronin.i; S.lines = []; S.dashes = S.strokes = 0; };
  DEAL.sam = S => { S.home = S.ronin.i; S.dashes = 0; };
  COST.scut = COST.sheavy = (S, c) => has(S, 'calmm') && is(S, 'sam') && !S.dashes ? 0 : c;
  FELL.sam = (w, i) => { const t = w.S.t[i]; t.cut = t.cx = t.sure = 0; };
  const aimDash = (S, k, i) => path(S, i), nothing = (S, T) => T.some(j => S.t[j].b && !covered(S, j)) ? null : 'There’s nothing to cut on the way.';
  AIM.scut = aimDash; ACT.scut = (S, w, { i, u }) => { S.dashes = (S.dashes || 0) + 1; dash(S, w, i, u ? 3 : 2); }; DUD.scut = (S, k, i) => nothing(S, path(S, i));
  AIM.sheavy = (S, k, i) => path(S, i, 1); ACT.sheavy = (S, w, { i }) => { S.dashes = (S.dashes || 0) + 1; dash(S, w, i, 2, 0, 1); }; DUD.sheavy = (S, k, i) => nothing(S, path(S, i, 1));
  AIM.sbreath = (S, k, i) => dry(S, i) ? [i] : []; ACT.sbreath = (S, w, { i, u }) => { if (S.ronin && dry(S, i)) { w.ev.push({ t: 0, k: 'leap', i, from: S.ronin.i }); S.ronin = { i }; } pullDry(S, u ? 2 : 1); }; DUD.sbreath = (S, k, i) => dry(S, i) ? '' : 'He can’t stand there.';
  AIM.shome = S => S.ronin && S.home != S.ronin.i ? path(S, S.home) : []; ACT.shome = (S, w, { u }) => { if (S.ronin && S.home != S.ronin.i) dash(S, w, S.home, 2); if (u) pullDry(S, 1); }; DUD.shome = (S, k) => !S.ronin || S.home == S.ronin.i ? 'He’s still where the turn began.' : null;
  AIM.sround = (S, k, i) => { const c = S.ronin ? S.ronin.i : Z.MID; return [c, ...N8(c)]; }; ACT.sround = (S, w, { T }) => { w.ev.push({ t: 0, k: 'spin_', i: T[0], to: T }); draw(S, [T[0], T[0], -1]); cuts(S, w, T, 2, -1, 0); }; DUD.sround = S => nothing(S, AIM.sround(S));
  ACT.siaido = (S, w, { i }) => { const t = S.t[i]; if (!is(S, 'sam')) { w.pure = 1; w.ev.push({ t: 0, k: 'slash', i, r: 3, c: 'siaido', to: [i], pure: 1 }); w.q.push({ t: 1.4, s: w.seq++, f: 'hit', a: [i, 1, 'cut', -1] }); return; } w.ev.push({ t: 0, k: 'oncut', i, from: S.ronin.i }); if (!t.b || covered(S, i)) return; draw(S, [i, i, 0]); t.sure = 1; t.cut = (t.cut || 0) + 1; t.cx = (t.cx || 0) + 1; t.cdir = -1; S.strokes = (S.strokes || 0) + 1; };
  AIM.swounds = S => all(S, t => t.b && t.cut); ACT.swounds = (S, w, { u, T }) => { w.ev.push({ t: 0, k: 'deeper', i: T[0] ?? Z.MID, to: T, n: u ? 3 : 2 }); if (is(S, 'sam')) for (const j of T) S.t[j].cut += (u ? 3 : 2) * (S.edge ? 2 : 1); S.edge = 0; if (T.length) S.strokes = (S.strokes || 0) + 1; }; WHY.swounds = 'Nothing has been cut yet.'; DUD.swounds = S => AIM.swounds(S).length ? null : WHY.swounds;
  const star = c => { const o = []; for (const [a, b] of [[1, 0], [1, 1], [0, 1], [1, -1]]) for (const s of [1, -1]) for (let z = 1; z < Z.N; z++) { const j = at(X(c) + a * z * s, Y(c) + b * z * s); if (j < 0) break; o.push(j); } return o; };
  AIM.snine = S => { const c = S.ronin ? S.ronin.i : Z.MID; return [c, ...star(c)]; }; ACT.snine = (S, w, { T }) => { const c = T[0], end = (a, b) => { let j = c; for (let z = 1; z < Z.N; z++) { const m = at(X(c) + a * z, Y(c) + b * z); if (m < 0) break; j = m; } return j; }, L = [[1, 0], [1, 1], [0, 1], [1, -1]].map(([a, b]) => [end(-a, -b), end(a, b), 1]); w.ev.push({ t: 0, k: 'winds8', i: c, to: T, lines: L }); draw(S, ...L); cuts(S, w, T, 2, -1, 0); }; DUD.snine = S => nothing(S, AIM.snine(S));
  ACT.sdeep = (S, w, { u }) => { if (!waiting(S)) return; const t = sheathe(S, w, 0); w.q.push({ t: t + 1.2, s: w.seq++, f: 'clicked', a: [u ? 1 : 0] }); }; AIM.sdeep = S => all(S, t => t.b && t.cut); WHY.sdeep = 'Nothing has been cut yet.'; DUD.sdeep = S => waiting(S) ? null : WHY.sdeep;
  ACT.sharpn = (S, w, { u }) => { S.edge = 1; w.ev.push({ t: 0, k: 'sharp', i: Z.MID, n: 1 }); if (u) pullDry(S, 1); }; DUD.sharpn = (S, k) => S.edge && !k.u ? 'It can’t get any sharper.' : null;
  AIM.lc_sam = () => []; ACT.lc_sam = (S, w, { u }) => { if (!S.ronin) return; const seen = []; for (let z = 0; z < (u ? 7 : 5); z++) { const i = auto(S, w, z * 1.1, seen); if (i < 0) break; seen.push(i); } };
  AIM.u_sam = S => all(S, t => t.b); ACT.u_sam = (S, w) => { const T = S.t.map((_, j) => j); for (let q = 0; q < 2; q++) w.ev.push({ t: q * 2.4, k: 'slash', i: Z.MID, r: q, c: 'u_sam', to: T, pure: 1 }); for (const t of S.t) if (t.b) { t.cut = (t.cut || 0) + 2; t.cx = (t.cx || 0) + 2; t.cdir ??= -1; } w.still = 1; const t = sheathe(S, w, 3.4); w.q.push({ t: t + 1.2, s: w.seq++, f: 'clicked', a: [null] }); };
  ACT.v_sam = (S, w) => { S.calm = 1; w.ev.push({ t: 0, k: 'zen', i: Z.MID, full: 1 }); pullDry(S, 2); };
}
