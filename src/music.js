// Wrath: the music. Three pieces, written out as notes and played by a few small synths. No recordings.
// A bar has eight places: a note like e5, "-" to hold the one before, "." for silence. Chords are named the usual way.
const NOTE = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, midi = s => { const m = /^([a-g])([#b]?)(\d)$/.exec(s); return NOTE[m[1]] + (m[2] == '#' ? 1 : m[2] == 'b' ? -1 : 0) + 12 * (+m[3] + 1); };
const KIND = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10] };
const chord = s => { const m = /^([A-G])([#b]?)(.*)$/.exec(s), r = NOTE[m[1].toLowerCase()] + (m[2] == '#' ? 1 : m[2] == 'b' ? -1 : 0), t = KIND[m[3]].map(i => (r + i) % 12); return { root: r, fifth: (r + 7) % 12, tones: t.map(p => { let n = 60 + p; while (n > 67) n -= 12; return n; }).sort((a, b) => a - b) }; };
const bar = (c, s) => { const o = []; s.trim().split(/\s+/).forEach((x, i) => { if (x == '-') o.length && o.at(-1).l++; else if (x != '.') o.push({ i, l: 1, n: midi(x) }); }); return { c: chord(c), mel: o }; };
const part = s => s.trim().split('\n').map(l => { const [c, m] = l.split('|'); return bar(c.trim(), m); });
const ISLE = {
  V: part(`C |. . . . . . . .
    F |. . . . . . . .
    C |. . . . . . . .
    G7|. . . . . . . .`),
  A: part(`C |e5 . g5 . c6 . b5 g5
    Am|a5 - - . e5 . a5 .
    F |a5 . f5 . c5 . f5 a5
    G |g5 - - . d5 . . .
    C |e5 . g5 . c6 . d6 c6
    Am|a5 - . c6 b5 . a5 .
    F |f5 . a5 . g5 f5 e5 d5
    G7|d5 . g5 . b4 . d5 .`),
  B: part(`F |c6 - a5 . f5 . a5 c6
    G |b5 - g5 . d5 . . .
    Em|b5 - g5 . e5 . g5 b5
    Am|a5 - - . . . c6 .
    F |c6 - a5 . f5 . g5 a5
    Fm|g#5 - f5 . c5 . f5 g#5
    C |g5 - - . e5 . g5 .
    G7|d5 - f5 . b4 . . .`),
  C: part(`Am|a5 - - - - - e5 -
    Em|g5 - - - . . . .
    F |f5 - - - - - c5 -
    C |e5 - - - . . . .
    Dm|d5 - - - f5 - a5 -
    Am|e5 - - - . . . .
    F |f5 - g5 - a5 - c6 -
    G |b5 - - - g5 . . .`)
}, BOSS = {
  V: part(`Am|. . . . . . . .
    Am|. . . . . . g#4 .
    Am|. . . . . . . .
    E |. . . . e5 . . .`),
  A: part(`Am|a4 . c5 . e5 . d5 c5
    Am|a4 - - . . . g#4 .
    F |a4 . c5 . f5 . e5 d5
    E |e5 - - . g#4 . b4 .
    Am|a4 . c5 . e5 . a5 g5
    Dm|f5 - d5 . a4 . d5 f5
    F |e5 . f5 . d5 . c5 a4
    E |g#4 - b4 . e5 . . .`),
  B: part(`Dm|d5 - f5 . a5 . g5 f5
    Am|e5 - - . c5 . a4 .
    Bb|d5 - f5 . bb5 . a5 f5
    E |g#5 - - . e5 . . .
    Dm|f5 . e5 . d5 . f5 .
    Am|e5 . d5 . c5 . e5 .
    E |d5 . c5 . b4 . g#4 .
    Am|a4 - - . . . . .`)
}, REST = {
  A: part(`Fmaj7|a5 - - - c6 - - -
    G |b5 - - - g5 - - -
    Em7|g5 - - - b5 - a5 -
    Am|e5 - - - - - - -
    Fmaj7|a5 - - - c6 - d6 -
    G |b5 - - - d6 - - -
    C |c6 - - - g5 - - -
    C |e5 - - - - - - -`),
  B: part(`Dm7|f5 - - - a5 - - -
    G |g5 - - - d5 - - -
    C |e5 - - - g5 - f5 -
    Am|e5 - - - - - . .
    Dm7|f5 - - - a5 - c6 -
    Fm|c6 - - - g#5 - - -
    C |g5 - - - e5 - - -
    G |d5 - - - - - - -`),
  V: part(`Fmaj7|. . . . . . . .
    G |. . . . . . . .
    Am|. . . . . . . .
    G |. . . . . . . .`)
};
// the last island: heavier, with a horn on top. It climbs a step with every part of the island
const LAST = {
  V: part(`Dm|. . . . . . . .
    Dm|. . . . . . a4 .
    Bb|. . . . . . . .
    A |. . . . c#5 - e5 -`),
  A: part(`Dm|d5 - - a4 d5 - f5 -
    Bb|f5 - - d5 bb4 - d5 -
    C |e5 - - c5 e5 - g5 -
    A |c#5 - e5 - a5 - - -
    Dm|d5 . a5 . a5 g5 f5 e5
    Gm|g5 - - bb5 a5 - g5 -
    A |a5 - g5 f5 e5 - c#5 -
    Dm|d5 - - - - - . .`),
  B: part(`F |a5 - c6 - f5 - a5 -
    C |g5 - - - e5 - c5 -
    Gm|bb5 - a5 - g5 - d5 -
    Dm|f5 - - - a5 - - -
    Bb|bb5 - a5 g5 f5 - d5 -
    F |a5 - - - c6 - a5 -
    Gm|bb5 - - a5 g5 - e5 -
    A |e5 - c#5 - a4 - . .`)
};
// round 2: weightless. Long chords, small bells, and a tune that takes its time
const SPACE = {
  V: part(`Cmaj7|. . . . . . . .
    D |. . . . . . . .
    Em7|. . . . . . . .
    Em7|. . . . . . b4 d5`),
  A: part(`Cmaj7|e5 - - . g5 - b5 -
    D |a5 - - . f#5 - d5 -
    Em7|g5 - - - - . e5 .
    Bm|d5 - f#5 - b5 - - -
    Cmaj7|c6 - - . b5 - g5 -
    G |d5 - - . g5 - b5 -
    D |a5 - - - f#5 - a5 -
    Em7|b5 - - - - - . .`),
  B: part(`Am|e5 . a5 . c6 . b5 a5
    Em|g5 - - . b5 - - .
    F |a5 . c6 . e6 . d6 c6
    C |g5 - - - e5 - - -
    Am|c6 . b5 . a5 . e5 .
    Bm|d5 . f#5 . a5 . b5 .
    Cmaj7|g5 - - b5 e6 - - -
    D |d6 - - - a5 - f#5 -`),
  C: part(`Em7|b5 - - - - - - -
    Cmaj7|g5 - - - e5 - - -
    G |d5 - - - b4 - - -
    D |a4 - - - d5 - f#5 -`)
};
// which part comes when, what plays the tune, how full it is (0 to 2), and whether bells join an octave up
const PIECES = {
  isle: { bpm: 102, swing: .13, set: ISLE, order: [['V', 0, 1], ['A', 1, 1], ['B', 1, 2], ['A', 2, 2], ['C', 3, 0], ['V', 0, 1], ['B', 2, 2], ['A', 1, 2, 1]] },
  boss: { bpm: 118, swing: 0, set: BOSS, order: [['V', 1, 1], ['A', 1, 2], ['A', 2, 2], ['B', 1, 2, 1], ['V', 0, 1], ['A', 3, 2], ['B', 2, 2]] },
  rest: { bpm: 74, swing: 0, set: REST, order: [['V', 0, 0], ['A', 1, 0], ['B', 2, 0], ['A', 1, 0, 1], ['V', 0, 0], ['B', 3, 0]] },
  last: { bpm: 126, swing: 0, set: LAST, order: [['V', 1, 1], ['A', 1, 2], ['B', 3, 2, 1], ['A', 1, 2, 1], ['V', 0, 1], ['B', 1, 2], ['A', 2, 2]] },
  space: { bpm: 94, swing: .06, set: SPACE, order: [['V', 0, 0], ['A', 3, 1, 1], ['B', 1, 2], ['A', 2, 2, 1], ['C', 3, 0], ['V', 0, 1], ['B', 3, 2, 1], ['A', 1, 2]] },
  end: { bpm: 80, swing: .08, set: ISLE, order: [['V', 0, 0], ['A', 3, 0], ['B', 3, 1, 1], ['A', 1, 1, 1], ['C', 3, 0]] }
};
for (const p of Object.values(PIECES)) p.bars = p.order.flatMap(([k, lead, full, bell]) => p.set[k].map(b => ({ ...b, lead, full, bell })));
const LEADS = [null, 'marimba', 'pluck', 'flute'], hz = n => 440 * 2 ** ((n - 69) / 12);

export class Music {
  constructor(ac, dest) {
    this.ac = ac; this.vol = ac.createGain(); this.dip = ac.createGain(); this.vol.gain.value = 0; this.dip.connect(this.vol); this.vol.connect(dest); this.now = null; this.shift = 0; this.tight = 0; this.timer = null; this.ahead = .4; this.bin = [];
    this.noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = this.noise.getChannelData(0); let r = 9; for (let i = 0; i < d.length; i++) { r = r * 16807 % 2147483647; d[i] = r / 1073741824 - 1; }
    const len = ac.sampleRate * 1.7 | 0, ir = ac.createBuffer(2, len, ac.sampleRate); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); for (let i = 0; i < len; i++) { r = r * 16807 % 2147483647; q[i] = (r / 1073741824 - 1) * Math.exp(-i / ac.sampleRate * 4.2) * Math.min(1, i / 300); } } this.room = ac.createConvolver(); this.room.buffer = ir; const g = ac.createGain(); g.gain.value = .32; this.room.connect(g).connect(this.dip);
  }
  volume(v) { this.on = v > 0; const g = this.vol.gain, t = this.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(v * v, t, .06); this.wake(); }
  duck(q) { const g = this.dip.gain, t = this.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(q ? .32 : 1, t, q ? .12 : .7); }          // chains come first
  tense(q) { this.tight = q ? 1 : 0; }                                                        // the last turn before launch: a clock joins in
  play(k, shift = 0, lead = 0) {
    if (this.now && this.now.k == k && this.shift == shift) return; const ac = this.ac, t = ac.currentTime; if (this.now) { const g = this.now.g; g.gain.setTargetAtTime(0, t, .35); setTimeout(() => g.disconnect(), 2600); }
    const g = ac.createGain(); g.connect(this.dip); g.gain.value = 0; g.gain.setTargetAtTime(1, t + .25, .3); this.now = { k, g, p: PIECES[k], n: 0, t: t + .45, lead }; this.shift = shift; this.wake();
  }
  wake() { if (this.timer || !this.on || !this.now) return; this.timer = setInterval(() => this.tick(), 90); }
  tick() { if (!this.on) { clearInterval(this.timer); this.timer = null; return; } const s = this.now; if (!s || this.ac.state != 'running') return; if (s.t < this.ac.currentTime - .1) s.t = this.ac.currentTime + .1; while (s.t < this.ac.currentTime + this.ahead) this.step(s); }
  // one eighth note. What has finished sounding is taken out of the graph, or an hour of play would slow the page down
  keep(end, ...n) { this.bin.push({ end, n }); }
  sweep() { const t = this.ac.currentTime; if (this.bin.length && this.bin[0].end < t) this.bin = this.bin.filter(b => b.end > t || b.n.forEach(n => n.disconnect())); }
  step(s) {
    this.sweep();
    const { p } = s, e = 60 / p.bpm / 2, i = s.n % 8, b = p.bars[(s.n >> 3) % p.bars.length], nx = p.bars[((s.n >> 3) + 1) % p.bars.length], t = s.t + (i % 2 ? e * p.swing : 0), up = this.shift, v = () => .9 + Math.random() * .2;
    const low = n => { let q = 36 + (n + up + 120) % 12; return q < 40 ? q + 12 : q; };
    for (const m of b.mel) if (m.i == i && b.lead) { const L = LEADS[(b.lead - 1 + s.lead) % 3 + 1], d = m.l * e; this[s.k == 'last' && b.lead == 1 ? 'horn' : L](m.n + up, t, d, .2 * v()); if (b.bell) this.bell(m.n + up + 12, t, .05); }
    if (s.k == 'isle') {
      if (i == 0) this.bass(low(b.c.root), t, e * 1.7, .3); if (i == 4) this.bass(low(b.c.fifth), t, e * 1.5, .24); if (i == 7 && b.full > 1 && nx.c.root != b.c.root) this.bass(low(nx.c.root) + (s.n % 16 > 8 ? 2 : -1), t, e * .8, .15);
      if (i == 2 || i == 6 || b.full > 1 && i == 5) b.c.tones.forEach((n, z) => this.pluck(n + up, t + z * .012, .3, (i == 5 ? .045 : .075) * v())); if (!b.full && i % 2 == 0) this.kalimba(b.c.tones[[0, 1, 2, 1][i / 2] % b.c.tones.length] + 12 + up, t, .8, .06 * v());
      if (b.full && i % 2) this.shake(t, .035 * v()); if (b.full && i == 0 || b.full > 1 && i == 5) this.kick(t, .22); if (b.full > 1 && i == 4) this.wood(t, 620, .07);
    } else if (s.k == 'space') {
      if (i == 0) this.pad(b.c.tones.map(n => n + up), t, e * 8.6, .04); if (i == 0) this.bass(low(b.c.root), t, e * 2.6, .27); if (i == 5) this.bass(low(b.c.fifth), t, e * 1.6, .19); const k = [0, 2, 1, 3, 2, 0, 3, 1][i] % b.c.tones.length; this.kalimba(b.c.tones[k] + 12 + up + (i == 3 || i == 6 ? 12 : 0), t, 1.3, (i % 2 ? .04 : .055) * v());
      if (b.full > 1 && (i == 2 || i == 6)) b.c.tones.forEach((n, z) => this.pluck(n + up, t + z * .02, .4, .05 * v())); if (b.full && (i == 0 || b.full > 1 && i == 5)) this.kick(t, .2); if (b.full && i % 2) this.shake(t, .026 * v()); if (b.full > 1 && i == 4) this.wood(t, 740, .06); if (i == 0 && (s.n >> 3) % 4 == 0) this.bell(b.c.tones.at(-1) + 24 + up, t, .035);
    } else if (s.k == 'boss' || s.k == 'last') {
      this.bass(low([b.c.root, b.c.root, b.c.fifth, b.c.root, b.c.root, b.c.root, b.c.fifth, b.c.root][i]) + (i == 3 ? 12 : 0), t, e * .75, i % 4 ? .19 : .27); if (i == 2 || i == 5) b.c.tones.forEach((n, z) => this.pluck(n + up, t + z * .008, .22, .075 * v()));
      if (i == 0 || i == 3) this.kick(t, .3); if (b.full > 1 && (i == 6 || i == 7)) this.tom(t, i == 6 ? 150 : 118, .13); if (i % 2) this.shake(t, .04 * v()); if (i == 4) this.clap(t, .08); if (i == 0 && (s.n >> 3) % 2 == 0) this.pad(b.c.tones.map(n => n + up - 12), t, e * 15, .028); if (s.k == 'last') { if (i == 0) this.kick(t, .34); if (i == 6) this.kick(t, .22); if (i == 2 || i == 6) this.clap(t, .05); if (i == 0 && b.full > 1) this.bell(b.c.tones[0] + 24 + up, t, .03); }
    } else {
      if (i == 0) { this.pad(b.c.tones.map(n => n + up), t, e * 8.4, .034); this.bass(low(b.c.root), t, e * 3.4, .16); } const k = [0, 1, 2, 3, 2, 1, 2, 1][i] % b.c.tones.length; this.kalimba(b.c.tones[k] + 12 + up, t, 1.1, (i ? .045 : .06) * v()); if (s.k == 'end' && b.full) { if (i == 0 || i == 4) this.kick(t, .16); if (i % 2) this.shake(t, .02 * v()); }
    }
    if (this.tight && s.k != 'rest' && s.k != 'end') { if (i % 2 == 0) this.wood(t, i % 4 ? 980 : 1240, .1); }
    s.t += e; s.n++;
  }
  env(t, a, v, d) { const g = this.ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0002, t + a + d); g.connect(this.now.g); this.keep(t + a + d + .3, g); return g; }
  osc(type, f, t, end, to, det = 0) { const o = this.ac.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; o.connect(to); o.start(t); o.stop(end); this.keep(end + .1, o); return o; }
  marimba(n, t, d, v) { const f = hz(n), l = .55 * Math.min(1.4, 500 / f + .35), g = this.env(t, .003, v, l), h = this.env(t, .002, v * .28, .09); g.connect(this.room); this.osc('sine', f, t, t + l + .05, g); this.osc('sine', f * 3.98, t, t + .15, h); }
  pluck(n, t, d, v) { const f = hz(n), l = .3, g = this.env(t, .003, v, l), q = this.ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.setValueAtTime(3200, t); q.frequency.exponentialRampToValueAtTime(500, t + .16); q.connect(g); this.keep(t + l + .3, q); g.connect(this.room); this.osc('triangle', f, t, t + l + .05, q); this.osc('sawtooth', f, t, t + l + .05, q, 4); }
  kalimba(n, t, d, v) { const f = hz(n), g = this.env(t, .003, v, d), h = this.env(t, .002, v * .16, .12); g.connect(this.room); this.osc('sine', f, t, t + d + .05, g); this.osc('sine', f * 5.02, t, t + .2, h); }
  bell(n, t, v) { const f = hz(n), g = this.env(t, .002, v, 1.1); g.connect(this.room); this.osc('sine', f, t, t + 1.2, g); }
  flute(n, t, d, v) { const f = hz(n), g = this.ac.createGain(), q = this.ac.createBiquadFilter(), l = Math.max(.18, d * .92); v *= .55; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .05); g.gain.setValueAtTime(v, t + l - .02); g.gain.linearRampToValueAtTime(0, t + l + .12); g.connect(this.now.g); g.connect(this.room); q.type = 'lowpass'; q.frequency.value = f * 3; q.connect(g); this.keep(t + l + .4, g, q); const o = this.osc('triangle', f, t, t + l + .15, q), w = this.ac.createOscillator(), wg = this.ac.createGain(); w.frequency.value = 5.2; wg.gain.setValueAtTime(0, t); wg.gain.linearRampToValueAtTime(d > .5 ? f * .006 : 0, t + .4); w.connect(wg).connect(o.frequency); w.start(t); w.stop(t + l + .15); this.keep(t + l + .3, w, wg); }
  horn(n, t, d, v) { const f = hz(n), l = Math.max(.2, d * .95), g = this.ac.createGain(), q = this.ac.createBiquadFilter(); v *= .42; q.type = 'lowpass'; q.Q.value = 1.5; q.frequency.setValueAtTime(f * 1.2, t); q.frequency.linearRampToValueAtTime(f * 4.5, t + .09); q.frequency.linearRampToValueAtTime(f * 2.4, t + l); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .035); g.gain.linearRampToValueAtTime(v * .75, t + l); g.gain.linearRampToValueAtTime(0, t + l + .12); q.connect(g); g.connect(this.now.g); g.connect(this.room); this.keep(t + l + .4, g, q); for (const c of [-7, 6]) this.osc('sawtooth', f, t, t + l + .15, q, c); this.osc('triangle', f / 2, t, t + l + .15, q); }
  bass(n, t, d, v) { const f = hz(n), g = this.env(t, .006, v, Math.max(.2, d)), q = this.ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = 520; q.connect(g); this.keep(t + d + .6, q); this.osc('triangle', f, t, t + d + .3, q); this.osc('sine', f * 2, t, t + d + .3, q); }
  pad(T, t, d, v) { const g = this.ac.createGain(), q = this.ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = 900; q.connect(g); g.connect(this.now.g); g.connect(this.room); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .3); g.gain.setValueAtTime(v, t + d * .7); g.gain.linearRampToValueAtTime(0, t + d * 1.12); this.keep(t + d * 1.12 + .3, g, q); for (const n of T) for (const c of [-6, 6]) this.osc('sawtooth', hz(n), t, t + d * 1.13, q, c); }
  hiss(t, type, f, l, v) { const s = this.ac.createBufferSource(), q = this.ac.createBiquadFilter(), g = this.env(t, .002, v, l); s.buffer = this.noise; q.type = type; q.frequency.value = f; s.connect(q).connect(g); s.start(t, Math.random() * .8, l + .05); this.keep(t + l + .3, s, q); }
  shake(t, v) { this.hiss(t, 'highpass', 6500, .045, v); }
  clap(t, v) { this.hiss(t, 'bandpass', 1500, .11, v * 2); }
  kick(t, v) { const g = this.env(t, .002, v, .16), o = this.osc('sine', 120, t, t + .22, g); o.frequency.exponentialRampToValueAtTime(46, t + .11); }
  tom(t, f, v) { const g = this.env(t, .002, v, .2), o = this.osc('sine', f, t, t + .26, g); o.frequency.exponentialRampToValueAtTime(f * .7, t + .18); g.connect(this.room); }
  wood(t, f, v) { const g = this.env(t, .001, v, .05); this.osc('sine', f, t, t + .08, g); this.osc('sine', f * 1.51, t, t + .08, g); }
}
export { PIECES };
