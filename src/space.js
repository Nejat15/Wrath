// Round 2: the ones who got away. Everything about space that isn't drawn: the buildings, the islands, and what's different up there.
// First the lists (rules.js takes them into its own), then rules(Z), which gets the tools of rules.js
const B = {
  scott:   { n: 'Bubble cottage', v: 15, hp: 1, m: 'wood', d: 'They took it along, garden and all.' },
  greenh:  { n: 'Greenhouse', v: 25, hp: 1, m: 'wood', d: 'Warm, dry and full of air. Burns fast.' },
  cheese:  { n: 'Cheese mine', v: 45, hp: 1, m: 'wood', d: 'A cheese rolls out, 4 tiles with the wind.' },
  modul:   { n: 'Moon house', v: 35, hp: 2, m: 'brick' },
  crew:    { n: 'Crew tower', v: 60, hp: 2, m: 'brick', tall: 1, d: 'Falls over two tiles up here when it breaks.' },
  telep:   { n: 'Teleporter', v: 80, hp: 2, m: 'brick', d: 'Drops the cheapest building on top of the most valuable one.' },
  hotel:   { n: 'Space hotel', v: 130, hp: 3, m: 'steel', tall: 2, d: 'Falls over four tiles up here when it breaks.' },
  oxy:     { n: 'Air tank', v: 25, hp: 1, m: 'steel', d: 'Explodes.' },
  solar:   { n: 'Solar field', v: 50, hp: 2, m: 'steel', d: 'Lightning jumps from it to the 3 nearest buildings.' },
  shutt:   { n: 'Shuttle', v: 70, hp: 2, m: 'steel', d: 'Takes off without a pilot, and hits everything in its row for 2.' },
  magn:    { n: 'Gravity lab', v: 90, hp: 3, m: 'steel', d: 'Pulls the 4 nearest buildings together. Each takes 2 damage.' },
  react:   { n: 'Reactor', v: 110, hp: 3, m: 'steel', d: 'Explodes, and hits all 8 tiles around it for 3.' },
  junk:    { n: 'Dead satellite', v: 0, hp: 1, m: 'steel', d: 'Worth nothing, but it counts in the chain.' },
  gravi:   { n: 'Gravity engine', v: 450, hp: 7, m: 'steel', d: 'Turns the whole island by a quarter after every card. Destroy it and it stands still.' },
  jammer:  { n: 'Jammer', v: 450, hp: 7, m: 'steel', d: 'Makes a mess of what your cards cost. Destroy it and they cost what they should.' },
  hangar:  { n: 'Drone hangar', v: 450, hp: 7, m: 'brick', d: 'After every card its drones mend everything and build a house. Destroy it and they stop.' },
  shgen:   { n: 'Shield generator', v: 500, hp: 5, m: 'steel', d: 'Nothing can hurt the heart of the Ark while one of these is standing.' },
  arkcore: { n: 'The heart of the Ark', v: 200, hp: 16, m: 'steel', d: 'Never mends. Worth more the longer the chain is when it falls.' }
}, UNIQ = ['gravi', 'jammer', 'hangar', 'shgen', 'arkcore'];
const TURNS_ = 6, S1 = { space: 1, trees: 0 };
const CITY = {
  moonb:   { ...S1, n: 'Moon Base One', d: 'The first ones landed here. They brought their gardens.', k: .65, pool: { scott: 5, modul: 3, greenh: 2, oxy: 1.2, crew: 1, solar: .8 }, hills: 1.4, domes: 2 },
  dustc:   { ...S1, n: 'The Dust Cloud', d: 'Half of it is hidden in dust. Set something off next to it to see what’s there.', dark: .5, k: 0.99, pool: { modul: 3, scott: 2, oxy: 1.6, crew: 1.6, bank: .8, solar: 1, magn: .6 }, hills: 1, domes: 1 },
  belt:    { ...S1, n: 'The Asteroid Belt', d: 'After every turn, 4 rocks come down on buildings. They hit for 2, and it counts as yours.', rocks: 4, k: 0.82, pool: { modul: 3, crew: 1.6, scott: 2.4, hotel: .8, oxy: 1.4, shutt: .8 }, hills: 1.2, domes: 1, map: '##~####,#######,#####~#,#######,~######,####~##,###~~##' },
  comet:   { ...S1, n: 'The Comet', d: 'It freezes over again after every turn. Hit ice and it shatters.', frost: 9, ice0: 13, k: 1.14, pool: { modul: 3, scott: 3, crew: 1.6, hotel: .8, solar: 1.2, freezer: 1, telep: .6 }, hills: 1.6, domes: 1, map: '~~#####,~######,#######,#######,#######,######~,#####~~' },
  cheesem: { ...S1, n: 'The Cheese Moon', d: 'They always said it was. Mind the holes.', k: 0.62, pool: { cheese: 4, scott: 4, modul: 2, greenh: 1, oxy: 1, crew: 1 }, hills: .6, domes: 1, map: '#######,#~###~#,#######,###~###,#######,#~###~#,#######' },
  solarf:  { ...S1, n: 'The Solar Farm', d: 'Row after row of panels. One spark goes a long way.', k: 0.98, pool: { solar: 4, modul: 2.4, scott: 2, power: 1, hotel: .7, crew: 1 }, hills: .3, domes: 1 },
  fuelst:  { ...S1, n: 'The Fuel Stop', d: 'Tanks, oil and shuttles. No smoking.', k: 0.76, pool: { oxy: 3, depot: 1.6, shutt: 2, modul: 2, scott: 2, crew: 1 }, hills: .6, domes: 1 },
  junky:   { ...S1, n: 'The Junkyard', d: 'Every third thing here is a dead satellite. Those are worth nothing, but they count in the chain.', k: 0.78, pool: { junk: 5, magn: 1.6, modul: 2.4, scott: 2, shutt: 1, hotel: .8, oxy: 1 }, hills: 1, domes: 1 },
  twins:   { ...S1, n: 'The Twin Moons', d: 'Two small moons, and one narrow way across.', k: 0.48, pool: { modul: 3, crew: 2, scott: 2.4, telep: 1, oxy: 1.4, solar: 1, bank: .6 }, hills: 1, domes: 2, map: '~###~~~,####~~~,#####~~,~#####~,~~#####,~~~####,~~~###~' },
  ring:    { ...S1, n: 'The Ring', d: 'A space station. It turns by a quarter after every turn.', turn: 1, k: 1.02, pool: { crew: 2.4, modul: 3, solar: 1.4, hotel: 1, shutt: 1, oxy: 1.4, scott: 2 }, hills: 0, domes: 1, map: '~#####~,#######,##~~~##,##~~~##,##~~~##,#######,~#####~' },
  redp:    { ...S1, n: 'The Red Planet', d: 'Things weigh more here. Loose pieces hit for 2.', heavy: 1, k: 0.74, pool: { modul: 4, crew: 2, scott: 2, greenh: 1.6, react: .5, oxy: 1, telep: .6 }, hills: 2.4, domes: 2 },
  skyl:    { ...S1, n: 'The Skyline', d: 'A tiny rock, packed with hotels. They fall a long way up here.', full: 1, k: 0.68, pool: { hotel: 2.6, crew: 4, modul: 1.6, oxy: 1.2, bank: .8 }, hills: .4, map: '~~~~~~~,~~###~~,~#####~,~#####~,~#####~,~~###~~,~~~~~~~' },
  golda:   { ...S1, n: 'The Golden Rock', d: 'Four golden buildings. Each is worth five times as much.', gold: 4, k: 1.3, pool: { scott: 3, modul: 3, crew: 1.6, oxy: 1.2, magn: .8, bank: .6, cheese: .8 }, hills: 1.4, domes: 1, map: '~#####~,#######,#######,#######,#######,######~,~####~~' },
  zerop:   { ...S1, n: 'Zero Park', d: 'No weight at all. Loose pieces keep going, 4 buildings in a row.', loose: 4, k: 0.95, pool: { scott: 3, crew: 2, works: 1.4, modul: 2.4, zoo: 1, magn: 1, shutt: 1, oxy: 1 }, hills: .6, domes: 1 },
  glassc:  { ...S1, n: 'The Glass City', d: 'Dome next to dome. Nobody here throws stones.', k: 1.04, pool: { greenh: 2, hotel: 1, modul: 3, scott: 2.4, bank: 1, telep: .8, crew: 1.4, oxy: 1 }, hills: .4, domes: 5 },
  // big ones
  colony:  { ...S1, n: 'The Colony', size: 9, turns: 5, d: 'Where most of them live now. Streets, gardens and 6 domes.', k: 1.8, pool: { scott: 4, modul: 4, greenh: 2, crew: 2.4, oxy: 1.6, solar: 1.4, hotel: .6, bank: .6 }, hills: 1.6, domes: 6 },
  redv:    { ...S1, n: 'The Red Valley', size: 9, turns: 5, d: 'A canyon without a river, on the Red Planet. Loose pieces hit for 2.', heavy: 1, k: 2.4, pool: { modul: 4, crew: 2.4, scott: 3, react: .5, solar: 1.4, oxy: 1.4, cheese: .8, magn: .6 }, hills: 0, domes: 3, map: '222211000,222110001,221100011,211000112,110001122,100011222,000112222,001122222,011222222' },
  orbitc:  { ...S1, n: 'The Orbital City', size: 9, turns: 5, d: 'A wheel the size of a town. It turns by a quarter after every turn.', turn: 1, k: 1.9, pool: { crew: 3, hotel: 1.4, modul: 4, solar: 1.6, shutt: 1.2, oxy: 1.4, scott: 2, telep: .6 }, hills: 0, domes: 3, map: '~~#####~~,~#######~,###~~~###,##~###~##,##~###~##,##~###~##,###~~~###,~#######~,~~#####~~' },
  // islands that fight back
  carous:  { ...S1, n: 'The Carousel', boss: 1, foe: 'gravi', d: 'The whole island turns by a quarter after every card you play, until you destroy the engine in the middle.', k: 1.7, pool: { modul: 3, crew: 2, scott: 2, oxy: 1.4, solar: 1, hotel: .8, shutt: .8 }, hills: .6, domes: 1 },
  jamm:    { ...S1, n: 'The Jammer', boss: 1, foe: 'jammer', d: 'What your cards cost changes every turn, from 0 to 3. Destroy the jammer and it stops.', k: 1.6, pool: { modul: 3, solar: 1.6, scott: 2, crew: 1.6, oxy: 1.4, telep: .8, hotel: .7 }, hills: 1, domes: 1 },
  drones:  { ...S1, n: 'The Repair Dock', boss: 1, foe: 'hangar', d: 'After every card, drones mend everything that’s damaged and build one more house. Destroy their hangar.', k: 1.6, pool: { modul: 3, scott: 2.6, crew: 2, oxy: 1.4, shutt: 1, magn: .8 }, hills: 1, domes: 1 },
  bigd:    { ...S1, n: 'One Roof', boss: 1, dome: 9, d: 'All of it lies under one thick dome. Break it, and the air rushes out and hits everything for 2.', k: 0.95, pool: { greenh: 2, modul: 3, crew: 2, hotel: .9, scott: 2.4, bank: .8, oxy: 1 }, hills: .6 },
  neigh:   { ...S1, n: 'The Neighbours', boss: 1, foe: 'saucer', d: 'Somebody lived here first. Their saucer takes a good building every turn. Bring that one down first and it crashes.', k: 0.9, pool: { modul: 3, scott: 3, crew: 1.6, greenh: 1.2, telep: .8, hotel: .8, oxy: 1.4 }, hills: 1.4, domes: 1 },
  newcap:  { ...S1, n: 'The New Capital', d: 'They’ve started all over again, and they’re ready for you.', k: 1, pool: { hotel: 2.4, crew: 2.4, bank: 1.4, react: .6, telep: .8, solar: 1.2, oxy: 1.4, magn: .7, shutt: .8, modul: 1.4 }, hills: 1, domes: 3, guard: 4 },
  // the last boss, in three parts
  ark1:    { ...S1, n: 'The Ark', last: 1, ark: 1, turns: TURNS_, turn: 1, d: `Everyone who’s left lives on this ship. It has three parts, and you have ${TURNS_} turns for all of them. It turns by a quarter after every turn.`, pool: { modul: 3, crew: 2, shutt: 1.4, oxy: 1.6, solar: 1.4, scott: 2 }, hills: .4, domes: 2, guard: 2, map: '~#####~,#######,#######,#######,#######,#######,~#####~' },
  ark2:    { ...S1, n: 'The Gardens', last: 2, ark: 1, turns: TURNS_, dome: 10, d: 'Deck two: everything grows here, under one thick dome. Break it, and the air rushes out and hits everything for 2.', pool: { greenh: 3, hotel: 1.2, modul: 2, crew: 2, bank: 1, telep: .8, oxy: 1.2 }, hills: .4, guard: 3 },
  ark3:    { ...S1, n: 'The Heart', last: 3, ark: 1, turns: TURNS_, full: 1, foe: 'shgen', d: 'The engine room. Nothing can hurt the heart until both shield generators are down. It takes 16 damage, never mends, and pays more the longer your chain is.', pool: { react: .8, hotel: 1.4, crew: 2, oxy: 1.8, solar: 1.4, magn: .8, shutt: 1, modul: 1.6 }, hills: 0, guard: 4, map: '~~111~~,~12221~,1222221,1222221,1222221,~12221~,~~111~~' }
};
const DOMEHIT = 2, FAR = 3;
function rules(Z) {
  const { B, X, Y, at, D4, NEAR, later, say, DO, lift, put, pick, shuffle, rand, raise, weigh, UNIQ, gap, square, towards, solid, taken, lit, safe } = Z, N = () => Z.N, NN = () => Z.NN, MID = () => Z.MID, all = (S, f) => S.t.map((_, i) => i).filter(i => f(S.t[i], i)), here = S => Z.CITY[S.city]?.space ? Z.CITY[S.city] : null;
  /* ---- domes: small ones over 2 by 2 tiles. S.domes: how much each can still take, t.dom: which one a tile lies under, from 1 ---- */
  const domed = (S, i) => { const q = S.t[i].dom; return !!q && !!S.domes && S.domes[q - 1] > 0; }, glassHp = (S, i) => domed(S, i) ? S.domes[S.t[i].dom - 1] : S.dome || 0, glassSum = S => (S.dome || 0) + (S.domes || []).reduce((a, b) => a + b, 0), under = (S, q) => all(S, t => t.dom == q), thick = S => 3 + Math.min(4, Math.max(0, S.stage - 12) >> 2);
  function domes(S, n) { S.domes = null; if (!n) return; S.domes = []; const n_ = N(), o = shuffle(S, all(S, (t, i) => X(i) < n_ - 1 && Y(i) < n_ - 1)); const four = i => [i, i + 1, i + n_, i + n_ + 1], ok = i => four(i).every(j => { const t = S.t[j]; return !t.sea && !t.dom && !solid(S, j) && !taken(S, j) && !UNIQ.has(t.b) && !t.nest && !t.voc && t.b != 'spire' && !Z.kept(S, j); }), full = i => four(i).filter(j => S.t[j].b).length;
    for (let z = 0; z < n; z++) { const l = o.filter(ok); if (!l.length) return; const m = Math.max(...l.map(full)), i = pick(S, l.filter(i => full(i) >= Math.min(3, m))); S.domes.push(thick(S)); for (const j of four(i)) S.t[j].dom = S.domes.length; } }
  // one more, over a certain building. Under the thickest glass there is
  function addDome(S, i) { const n_ = N(), four = j => [j, j + 1, j + n_, j + n_ + 1], ok = j => X(j) < n_ - 1 && Y(j) < n_ - 1 && four(j).every(q => { const t = S.t[q]; return t && !t.sea && !solid(S, q) && !taken(S, q) && !UNIQ.has(t.b) && !t.nest && !t.voc && t.b != 'spire' && !Z.kept(S, q) && !domed(S, q); }), o = [i, i - 1, i - n_, i - n_ - 1].filter(j => j >= 0 && four(j).includes(i) && ok(j)); if (!o.length) return []; const full = j => four(j).filter(q => S.t[q].b).length, a = o.sort((p, q) => full(q) - full(p) || p - q)[0]; S.domes = S.domes || []; S.domes.push(thick(S)); for (const q of four(a)) S.t[q].dom = S.domes.length; return four(a); }
  // the glass takes a blow. When it breaks, the air rushes out and takes everything with it. Fire goes up with the air
  function cracks(w, i, n) { const S = w.S, q = domed(S, i) ? S.t[i].dom : 0, left = q ? S.domes[q - 1] = Math.max(0, S.domes[q - 1] - n) : S.dome = Math.max(0, S.dome - n); say(w, 'glass', i, { left, q }); if (left) return; const T = q ? under(S, q) : all(S, (t, j) => square(j, MID()) < 3), c = q ? Math.max(...T) : MID(), hot = w.fire.has(i); say(w, 'domeBreak', i, { q, to: T }); if (!here(S)) return; for (const j of T) if (S.t[j].b) { later(w, .35 + gap(i, j) * .06, 'hit', j, DOMEHIT, 'blow', q ? outward(T, j) : j == c ? S.wind : towards(c, j)); if (hot) later(w, .4 + gap(i, j) * .06, 'fire', j, 1); } }
  // away from the middle of the dome
  const outward = (T, j) => { const mx = T.reduce((a, q) => a + X(q), 0) / T.length, my = T.reduce((a, q) => a + Y(q), 0) / T.length, dx = X(j) - mx, dy = Y(j) - my; return D4.reduce((b, [a, c], d) => a * dx + c * dy > D4[b][0] * dx + D4[b][1] * dy + 1e-6 ? d : b, 0); };
  /* ---- what comes down doesn't stay down ---- */
  // a piece of it floats on, up to 3 tiles, and hits the first building in its way
  function piece(w, i, dir, k) { const S = w.S, low = Z.low(S), space = here(S), K = space || (low ? {} : null); if (!K) return; const far = w.far || NEAR, g = far.g || 0; if (g >= Math.max(K.loose || 1, S.loose_ || 0) || far.m || w.quietp) return; const d = dir >= 0 ? dir : S.wind, [a, b] = D4[d]; let j = i, z = 0; do { j = at(X(j) + a, Y(j) + b); z++; } while (j >= 0 && z < FAR && !S.t[j].b); if (j < 0 || !S.t[j].b) { w.ev.push({ t: w.t + .1, k: 'piece', i, to: -1, d, b: k }); return; } const dt = .35 + z * .22; w.ev.push({ t: w.t + .1, k: 'piece', i, to: j, d, b: k, dt }); const was = w.far; w.far = { ...far, g: g + 1 }; later(w, .1 + dt, 'chunk', j, (K.heavy ? 2 : 1) + low - (space ? 0 : 1), d); w.far = was; }
  DO.chunk = (w, j, n, d) => { const p = w.plus; w.plus = 0; DO.hit(w, j, n, 'blow', d); w.plus = p; };
  // the buildings of space, when they break
  function breaks(w, i, k, dir) { const S = w.S, near = n => all(S, (t, j) => t.b && j != i && !lit(S, j)).sort((a, b) => gap(i, a) - gap(i, b) || a - b).slice(0, n);
    switch (k) {
      case 'oxy': Z.boom(w, i, 2, .3); break;
      case 'solar': near(3).forEach((j, z) => { w.ev.push({ t: w.t + .3 + z * .16, k: 'arc', i: j, from: i }); w.zap.delete(j); later(w, .32 + z * .16, 'zap', j, 1); }); break;
      case 'shutt': { const d = dir >= 0 ? dir : S.wind, [a, b] = D4[d], T = []; let j = i; while ((j = at(X(j) + a, Y(j) + b)) >= 0) T.push(j); say(w, 'shuttle', i, { d, n: T.length }); T.forEach((j, z) => later(w, .9 + z * .2, 'hit', j, 2, 'blow', d)); break; }
      case 'magn': { const T = near(4); say(w, 'gravpull', i, { to: T }); T.forEach((j, z) => later(w, .8 + z * .08, 'hit', j, 2, 'pull', -1)); break; }
      case 'cheese': { const [a, b] = D4[S.wind], T = []; let j = i; while (T.length < 4 && (j = at(X(j) + a, Y(j) + b)) >= 0) T.push(j); say(w, 'cheese', i, { d: S.wind, n: T.length }); T.forEach((j, z) => later(w, .5 + z * .32, 'hit', j, 1, 'ball', S.wind)); break; }
      case 'telep': { const o = all(S, (t, j) => t.b && j != i && !UNIQ.has(t.b) && !lit(S, j) && !Z.covered(S, j)).sort((a, b) => B[S.t[a].b].v - B[S.t[b].b].v || a - b); if (o.length > 1) { const a = o[0], b = all(S, (t, j) => t.b && j != a && !lit(S, j)).sort((p, q) => B[S.t[q].b].v - B[S.t[p].b].v || p - q)[0]; say(w, 'teleport', i, { a, b, c: S.t[a].b }); later(w, .7, 'dropOn', a, b); } break; }
      case 'react': { if ((w.far || NEAR).b >= 2) break; const was = w.far; w.far = { ...(was || NEAR), b: (was || NEAR).b + 1 }; say(w, 'boom', i, { b: 'react', big: 1 }); w.ev.push({ t: w.t + .05, k: 'nuke', i }); Z.N8(i).forEach(j => { if (j >= 0) { later(w, .3, 'hit', j, 3, 'blow', towards(i, j)); later(w, .4, 'fire', j, 1); } }); w.far = was; break; }
    } }
  // one building lands on another
  DO.dropOn = (w, a, b) => { const S = w.S; if (!S.t[a].b || a == b) return; const o = lift(S, a); later(w, .5, 'land', b, { ...o, hp: o.hp + 2 }, -1, a); };
  /* ---- the island turns by a quarter. What's on it goes round, what can't be moved stays ---- */
  const GO = ['plt', 'b', 'hp', 'def', 'gold', 'rot', 'owe', 'tall', 'zzz', 'big', 'bal', 'guilt', 'sick', 'air', 'chg', 'rub', 'flo', 'soil', 'fang', 'nose'];
  function turnTown(S) { const n = N(), seen = new Set(), to = {}; for (let i = 0; i < NN(); i++) { if (seen.has(i)) continue; const o = []; let j = i; do { o.push(j); seen.add(j); j = at(n - 1 - Y(j), X(j)); } while (j != i); const l = o.filter(j => !solid(S, j) && !taken(S, j) && !UNIQ.has(S.t[j].b) && !Z.kept(S, j)); if (l.length < 2) continue; const was = l.map(j => GO.map(k => S.t[j][k])); l.forEach((j, z) => { const a = l[(z + 1) % l.length]; GO.forEach((k, q) => { S.t[a][k] = was[z][q]; }); if (S.t[a].b) { S.t[a].tree = 0; to[j] = a; } }); } return to; }
  /* ---- the ones that fight back ---- */
  const JAM = [0, 1, 1, 2, 2, 3], jammed = (S, k) => !!S.foe && S.foe.k == 'jammer' && !S.foe.calm && !k.huge && Z.foeUp(S), jam = (S, k) => JAM[(Z.seedOf((S.seed | 0) + S.stage * 131 + S.turn * 17 + (k.n || 0) * 7) >>> 8) % 6];
  function turnFoe(S) { const f = S.foe; if (f.k == 'saucer') { const o = all(S, (t, i) => t.b && !UNIQ.has(t.b) && !Z.covered(S, i)).sort((a, b) => B[S.t[b].b].v - B[S.t[a].b].v || a - b).slice(0, 6); f.over = o.length ? pick(S, o) : null; } }
  function afterCard(S, r, k) { const f = S.foe; if (f.k == 'gravi') r.spun = turnTown(S); if (f.k == 'hangar') { r.mended = all(S, t => t.b && !UNIQ.has(t.b) && t.hp < B[t.b].hp); for (const i of r.mended) S.t[i].hp = B[S.t[i].b].hp; const o = all(S, (t, i) => !t.b && !solid(S, i) && !taken(S, i) && !t.tree && !Z.kept(S, i)); if (o.length) { const i = pick(S, o); raise(S, i, weigh(S, Z.CITY[S.city].pool)); Z.regrown(S, i); r.built = [i]; } } }
  function crashes(w, i) { const S = w.S, f = S.foe; if (!f || f.k != 'saucer' || f.over !== i || f.down) return; f.down = 1; f.over = null; f.was = i; say(w, 'saucer', i, { down: 1 }); for (const j of [i, ...Z.N8(i)]) if (j >= 0) { later(w, .75, 'hit', j, 3, 'blow', j == i ? -1 : towards(i, j)); } later(w, .8, 'fire', i, 1); }
  function endFoe(S, log) { const f = S.foe; if (f.k == 'saucer' && f.over != null && S.t[f.over].b) { log.fled = [f.over]; log.beamed = 1; const t = S.t[f.over]; t.b = null; t.hp = 0; t.def = null; t.gold = t.rot = t.owe = t.tall = t.zzz = t.big = t.bal = t.chg = 0; f.over = null; } }
  // after a turn: rocks come down, and stations turn
  DO.rock = (w, j) => { say(w, 'rock', j); later(w, .55, 'hit', j, 2, 'blow', -1); };
  function rocks(S, after) { const n = here(S)?.rocks; if (!n) return; const o = shuffle(S, all(S, (t, i) => t.b)).slice(0, n); if (o.length) after('rocks', o[0], (w, add) => o.forEach((j, z) => add(z * .3, 'rock', j))); }
  // building an island: what space adds at the end
  function settleIn(S, key) { const K = Z.CITY[key]; S.domes = null; if (!K.space) return; domes(S, K.domes); if (K.dome) S.dome = K.dome + Math.min(8, Math.max(0, S.stage - 12) >> 1) + 6 * (Z.laps(S) >> 1); if (K.dark) { S.mist = Array(NN()).fill(0); for (const i of shuffle(S, all(S, () => 1)).slice(0, Math.round(NN() * K.dark))) S.mist[i] = 1; } }
  return { domed, addDome, glassHp, glassSum, cracks, piece, breaks, turnTown, jammed, jam, turnFoe, afterCard, crashes, endFoe, rocks, settleIn, here, under };
}
module.exports = { B, UNIQ, CITY, rules };
