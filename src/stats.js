// What's counted while you play, and the page that shows it. main.js hands over what it needs from the page (x)
export function makeStats(x) {
  const { R, RUN, el, pic, button, sheet, money, wake, snd, godPic, face, meta, save, stay, shut } = x, { GOD, C, B } = R, KEEP = 30, sum = o => Object.values(o || {}).reduce((a, b) => a + b, 0), most = (o, n, T) => Object.entries(o || {}).filter(([k]) => T[k]).sort((a, b) => b[1] - a[1]).slice(0, n);          // T: a card may have left the game since
  const all = () => meta().st = meta().st || { on: Date.now(), g: {}, log: [] }, of = g => all().g[g] = all().g[g] || { r: 0, w: 0, i: 0, b: 0, c: 0, m: 0, t: 0, h: 0, s: 0, k: {}, d: {} };
  let last = 0;
  // the time you play: from one move to the next, but a break isn't playing
  const tick = g => { const n = Date.now(), d = (n - last) / 1000; last = n; if (d > 0 && d < 90) of(g).s += d; };
  const count = {
    run(S) { of(S.god).r++; last = Date.now(); },
    card(S, k) { const s = of(S.god); tick(S.god); if (k.huge) s.h++; else s.k[k.id] = (s.k[k.id] || 0) + 1; },
    turn(S) { tick(S.god); },
    chain(S, r) { const s = of(S.god); s.b += r.fell; s.t += Math.max(0, r.gain); if (!S.day) { s.c = Math.max(s.c, r.chain); s.m = Math.max(s.m, r.gain); } for (const e of r.ev) if (e.k == 'fall' && B[e.b]) s.d[e.b] = (s.d[e.b] || 0) + 1; },
    island(S) { of(S.god).i++; },
    // how: 0 it got away, 1 won, 2 given up
    end(S, how) { const L = all().log; if (how == 1) of(S.god).w++; if (!S.stage && how == 2) return; L.unshift({ g: S.god, n: S.endless ? S.stage + R.laps(S) : Math.min(S.stage, RUN), e: S.endless ? 1 : 0, w: how, t: Math.round(S.total || 0), c: S.bestChain || 0, d: Date.now(), h: S.level || 0 }); L.length = Math.min(L.length, KEEP); }
  };
  // two copies of the game become one: whichever is further along counts
  function join(b) { if (!b || typeof b != 'object' || !b.g) return; const a = all(), num = v => Number.isFinite(v) && v > 0 ? v : 0; if (num(b.on)) a.on = Math.min(a.on, b.on); for (const g in b.g) { if (!GOD[g]) continue; const s = of(g), q = b.g[g] || {}; for (const k of ['r', 'w', 'i', 'b', 'c', 'm', 't', 'h', 's']) s[k] = Math.max(s[k], num(q[k])); for (const [f, ok] of [['k', C], ['d', B]]) for (const k in q[f] || {}) if (ok[k]) s[f][k] = Math.max(s[f][k] || 0, num(q[f][k])); } const have = new Set(a.log.map(l => l.d)); for (const l of Array.isArray(b.log) ? b.log : []) if (l && GOD[l.g] && !have.has(l.d) && [l.n, l.t, l.c, l.d].every(Number.isFinite)) a.log.push({ g: l.g, n: l.n, e: l.e ? 1 : 0, w: [0, 1, 2].includes(l.w) ? l.w : 0, t: l.t, c: l.c, d: l.d, h: num(l.h) }); a.log.sort((p, q) => q.d - p.d); a.log.length = Math.min(a.log.length, KEEP); }

  /* ---- the page ---- */
  const big = n => n < 1e4 ? String(Math.round(n)).replace(/(\d)(?=\d{3}$)/, '$1,') : n < 1e6 ? (n / 1e3).toFixed(n < 1e5 ? 1 : 0).replace(/\.0$/, '') + 'k' : (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M', time = s => s < 60 ? 'under a minute' : s < 3600 ? `${Math.round(s / 60)} min` : `${Math.floor(s / 3600)} h ${Math.round(s % 3600 / 60)} min`, day = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  const tiles = L => { const w = el('div', 'tiles'); for (const [n, t] of L.filter(Boolean)) { const b = el('div', 'tile'); b.append(el('b', '', n), el('span', '', t)); w.append(b); } return w; };
  const rows = (L, max) => { const w = el('div', 'ranks'); for (const { p, n, v, t, f } of L) { const b = el(f ? 'button' : 'div', 'rank'), d = el('div'), bar = el('div', 'bar'), i = el('i'); i.style.width = Math.max(4, v / max * 100) + '%'; bar.append(i); d.append(el('h3', '', n), bar); b.append(p, d, el('b', '', t)); if (f) b.onclick = f; w.append(b); } return w; };
  const cardRows = (k, n) => { const L = most(k, n, C); return L.length ? rows(L.map(([id, v]) => ({ p: pic(id), n: C[id].n, v, t: `${big(v)}×` })), L[0][1]) : null; }, townRows = (d, n) => { const L = most(d, n, B); return L.length ? rows(L.map(([id, v]) => ({ p: pic('b_' + id), n: B[id].n, v, t: big(v) })), L[0][1]) : null; };
  const runs = L => { const w = el('div', 'past'); for (const l of L.filter(l => GOD[l.g])) { const b = el('div', 'ran' + (l.w == 1 ? ' won' : '')), d = el('div'); d.append(el('h3', '', l.w == 1 ? 'Won' : l.e ? `${l.n} ${l.n == 1 ? 'island' : 'islands'}` : `${l.n} of ${RUN} islands`), el('span', '', `${GOD[l.g].n}${l.e ? ', endless' : ''}${l.h ? `, +${l.h * 30}%` : ''}${l.w == 2 ? ', given up' : ''}. Best chain ×${l.c}`)); const e = el('div', 'when'); e.append(el('b', '', money(l.t)), el('span', '', day(l.d))); b.append(godPic(l.g, 'face'), d, e); w.append(b); } return w; };
  const add = (c, t, n) => { if (n) c.append(el('h3', '', t), n); }, since = () => `Wins, records and fallen buildings go back to your first run. Everything else is counted since ${new Date(all().on).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}.`;
  function page(back) {
    const m = meta(), a = all(), G = Object.entries(a.g), tot = k => G.reduce((s, [, g]) => s + g[k], 0), mix = f => { const o = {}; for (const [, g] of G) for (const k in g[f]) o[k] = (o[k] || 0) + g[f][k]; return o; }, won = Object.values(m.gods).filter(g => g.wins).length, here = () => page(back);
    sheet(c => { c.className = 'stats'; c.append(el('h2', '', 'Your stats'), tiles([[big(m.wins || 0), 'wins'], [big(m.down || 0), 'buildings brought down'], [`×${m.chain || 0}`, 'longest chain'], [money(m.top), 'biggest hit'], [`${won} of ${Object.keys(GOD).length}`, 'gods you’ve won with'], [big(tot('i')), 'islands destroyed'], [big(tot('r')), 'runs'], [time(tot('s')), 'played']]));
      const known = Object.keys(m.gods).filter(g => GOD[g] && (m.gods[g].far || m.gods[g].wins || m.gods[g].end)), seen = [...new Set([...G.filter(([, g]) => g.r || sum(g.k)).map(([g]) => g), ...known])], v = g => a.g[g]?.i || 0, score = g => v(g) * 100 + (m.gods[g]?.wins || 0) * 10 + (m.gods[g]?.far || 0), L = seen.sort((p, q) => score(q) - score(p));
      if (L.length) { const w = el('div', 'faces'); for (const g of L) { const b = el('button', 'cell'), q = m.gods[g] || {}; b.append(face(g), el('span', '', GOD[g].n), el('small', '', q.wins ? `${q.wins} ${q.wins == 1 ? 'win' : 'wins'}` : `${q.far || 0} of ${RUN}`)); b.setAttribute('aria-label', `Stats for ${GOD[g].n}`); b.onclick = () => { wake(); snd('card'); const y = document.getElementById('card').scrollTop; one(g, () => stay(here, y)); }; w.append(b); } c.append(el('h3', '', 'Your gods'), el('p', 'note', 'Tap one for its own numbers.'), w); }
      add(c, 'Cards you play the most', cardRows(mix('k'), 5)); add(c, 'What falls the most', townRows(mix('d'), 5)); if (a.log.length) add(c, 'Your last runs', runs(a.log.slice(0, 10)));
      c.append(el('p', 'note', since()), button('Back', back || shut, 'go')); });
  }
  function one(g, back) {
    const m = meta().gods[g] || {}, s = all().g[g] || of(g), L = all().log.filter(l => l.g == g);
    sheet(c => { c.className = 'stats'; const h = el('div', 'who'), d = el('div'); d.append(el('h2', '', GOD[g].n), el('small', '', m.wins ? `Won ${m.wins} ${m.wins == 1 ? 'time' : 'times'}${m.hard > 1 ? `, up to +${(m.hard - 1) * 30}%` : ''}` : `Best run: ${m.far || 0} of ${RUN} islands`)); h.append(face(g), d); c.append(h, tiles([[big(m.wins || 0), 'wins'], [big(s.r), 'runs'], [m.wins ? 'All' : `${m.far || 0} of ${RUN}`, 'furthest'], m.end ? [big(m.end), 'islands in endless'] : null, [big(s.i), 'islands destroyed'], [big(s.b), 'buildings brought down'], [`×${s.c}`, 'longest chain'], [money(s.m), 'biggest hit'], [money(s.t), 'damage in total'], [big(s.h), 'huge moves'], [time(s.s), 'played']]));
      add(c, 'Cards you play the most', cardRows(s.k, 8)); add(c, 'What falls the most', townRows(s.d, 5)); if (L.length) add(c, 'Last runs', runs(L.slice(0, 6))); if (!sum(s.k)) c.append(el('p', 'note', 'Its cards and islands are counted from your next run on.')); c.append(el('p', 'note', since()), button('Back', back, 'go')); });
  }
  return { count, page, one, join, has: () => !!(meta().down || meta().wins) };
}
