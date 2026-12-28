// The sounds of the revolver, worked out sample by sample, since a gunshot is more than one tone and one hiss can do: the crack of the powder, the
// blast behind it, a thump you feel, and the echo that comes back from the hills. Nothing here is a recording
const TAU = Math.PI * 2;
function rng(s) { return () => { s = Math.imul(s ^ s >>> 15, 1 | s); s = s + Math.imul(s ^ s >>> 7, 61 | s) ^ s; return ((s ^ s >>> 14) >>> 0) / 2147483648 - 1; }; }
// a filter whose corner may move while it runs (two poles, stable at any corner)
function filter(sr, q = .7) { let a = 0, b = 0; return (x, f, kind = 0) => { const g = Math.tan(Math.PI * Math.min(f, sr * .45) / sr), k = 1 / q, h = 1 / (1 + g * (g + k)), v = h * (a + g * (x - b)), l = b + g * v; a = 2 * v - a; b = 2 * l - b; return kind == 1 ? v : kind == 2 ? x - k * v - l : l; }; }
// a little piece of steel that's struck: a snap and a few tones that don't belong together
function steel(o, sr, at, v, f, r, d = .012) { const n = sr * d * 7 | 0, a = at * sr | 0, P = [1, 1.62, 2.31, 3.17].map(m => f * m * (1 + r() * .02)); for (let i = 0; i < n && a + i < o.length; i++) { const t = i / sr; let y = r() * Math.exp(-t / .0011) * .9; P.forEach((p, k) => { y += Math.sin(TAU * p * t) * Math.exp(-t / (d / (1 + k * .5))) * [.5, .36, .26, .18][k]; }); o[a + i] += y * v; } }
function shot(sr, seed, big) {
  const D = big ? 2.3 : 1.45, n = sr * D | 0, o = new Float32Array(n), dry = new Float32Array(n), r = rng(seed * 7919 + 13), f1 = filter(sr), f2 = filter(sr, .9), f3 = filter(sr, .8), hp = filter(sr), hq = filter(sr), s = big ? 1.45 : 1; let ph = 0;
  // most of it lies between 400 and 4000 Hz: a phone can't play anything deeper than that loud enough to be felt
  for (let i = 0; i < n; i++) { const t = i / sr; if (t > .8 * s) break; const w = r(), crack = w * Math.exp(-t / .0022) * 1.7 + (t < .0005 ? 1.5 : t < .0012 ? -1.1 : 0), blast = f1(w, 1500 + 10500 * Math.exp(-t / (.017 * s))) * Math.exp(-t / (.03 * s)) * 1.7, body = f2(r(), (big ? 430 : 620) + 900 * Math.exp(-t / .04), 1) * Math.exp(-t / (.07 * s)) * 3.1; ph += TAU * ((big ? 62 : 85) + (big ? 130 : 150) * Math.exp(-t / (.022 * s))) / sr; dry[i] = hp(Math.tanh((crack + blast + body + Math.sin(ph) * Math.exp(-t / (.045 * s)) * (big ? 1.15 : .8)) * (big ? 1.9 : 1.6)), big ? 70 : 95, 2); }
  // the echo: off the houses first, then off the hills, each time duller and more smeared
  const E = big ? [[.055, .34, 4200], [.12, .34, 3300], [.23, .33, 2600], [.41, .3, 2000], [.67, .23, 1500], [1.02, .15, 1150], [1.42, .08, 900]] : [[.043, .26, 4200], [.096, .25, 3300], [.18, .22, 2500], [.31, .17, 1900], [.49, .11, 1400], [.72, .06, 1000]], wet = new Float32Array(n);
  for (const [d, v, f] of E) { const q = filter(sr), a = d * (1 + r() * .06) * sr | 0, m = 1 + d * 1.6; for (let i = a; i < n; i++) { const p = (i - a) / m, j = p | 0, u = p - j; wet[i] += q((dry[j] || 0) * (1 - u) + (dry[j + 1] || 0) * u, f) * v; } }
  for (let i = 0; i < n; i++) { const t = i / sr, air = f3(r(), 480 + 1500 * Math.exp(-t / (.25 * s)), 1) * Math.min(1, t / .03) * Math.exp(-t / (.26 * s)) * (big ? 1.15 : .8); o[i] = dry[i] + hq(wet[i], 240, 2) + air; }
  return finish(o, sr, big ? .98 : .9);
}
function finish(o, sr, peak) { let m = 0; const n = o.length, e = sr * .06 | 0; for (let i = 0; i < n; i++) m = Math.max(m, Math.abs(o[i])); for (let i = 0; i < n; i++) o[i] *= peak / (m || 1) * Math.min(1, (n - i) / e); return o; }
// off stone and away: a ping, and the whine of a bullet that tumbles
function whine(sr, seed) { const D = .75, n = sr * D | 0, o = new Float32Array(n), r = rng(seed * 104729 + 5), f = filter(sr, 7), a = 2500 + r() * 500, w = 27 + r() * 6; let p = 0; steel(o, sr, 0, .8, 2900 + r() * 400, r, .02); for (let i = 0; i < n; i++) { const t = i / sr, hz = 520 + a * Math.exp(-t * 3.4) * (1 + .035 * Math.sin(TAU * w * t)), v = Math.min(1, t / .012) * Math.exp(-t / .19) * (.72 + .28 * Math.sin(TAU * w * t)); p += TAU * hz / sr; o[i] += (Math.sin(p) * .5 + Math.sin(p * 2.01) * .16 + f(r(), hz, 1) * .7) * v; } return finish(o, sr, .5); }
const click = (sr, seed) => { const o = new Float32Array(sr * .22 | 0), r = rng(seed + 77); steel(o, sr, 0, .9, 1900, r, .008); steel(o, sr, .035, .4, 2600, r, .006); return finish(o, sr, .5); };
// the hammer goes back: two clicks
const cock = (sr, seed) => { const o = new Float32Array(sr * .3 | 0), r = rng(seed + 31); steel(o, sr, 0, .55, 2300, r, .006); steel(o, sr, .062, 1, 1500, r, .012); steel(o, sr, .07, .5, 2900, r, .007); return finish(o, sr, .42); };
// six rounds go in, and the cylinder snaps shut
const reload = (sr, seed) => { const o = new Float32Array(sr * .95 | 0), r = rng(seed + 11); for (let k = 0; k < 6; k++) { const t = .02 + k * .082 + r() * .008; steel(o, sr, t, .42, 2700 + k * 90, r, .006); steel(o, sr, t + .021, .3, 1700, r, .008); } steel(o, sr, .6, 1, 900, r, .02); steel(o, sr, .612, .8, 1700, r, .013); return finish(o, sr, .55); };
// the cylinder turns, and slows down
const spin = (sr, seed) => { const o = new Float32Array(sr * 1.1 | 0), r = rng(seed + 19); let t = 0; for (let k = 0; k < 19; k++) { steel(o, sr, t, .5 + .3 * k / 19, 2400 + r() * 160, r, .005); t += .02 + k * k * .00022; } steel(o, sr, Math.min(t, .95), 1, 1300, r, .012); return finish(o, sr, .5); };
export const GUNS = { gun: [3, (sr, q) => shot(sr, q + 1, 0)], gunbig: [2, (sr, q) => shot(sr, q + 1, 1)], ricochet: [3, whine], click: [1, click], cock: [2, cock], reload: [1, reload], spin: [1, spin] };
