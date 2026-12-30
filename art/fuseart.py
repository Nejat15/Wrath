# concept figures: a god's body in the colours of another, and wearing something of his. python3 fuseart.py -> npz/fg_*.npz
import sys, math, random, os, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from kit import Model, finish
import fused
PI2 = math.pi / 2; TAU = math.pi * 2
def rgb(c): c = c.lstrip('#'); return np.array([int(c[i:i + 2], 16) for i in (0, 2, 4)], float)
# the body: light and dark stay, the colours are new. keep: how much of the old colour is left, by a rule
def body(k, ramp, mix=.85, only=None, emi=None, glo=None):
    d = np.load(f'{HERE}/npz/g_{k}.npz'); P, N, K = d['P'].copy(), d['N'].copy(), d['K'].astype(float).copy(); c = K[:, :3]; l = (c @ np.array([.3, .59, .11])) / 255; xs = np.linspace(0, 1, len(ramp)); R = np.stack([np.interp(l, xs, [rgb(q)[i] for q in ramp]) for i in range(3)], 1)
    w = np.full(len(P), mix); 
    if only is not None: w = w * only(P, c / 255, l)
    K[:, :3] = c * (1 - w[:, None]) + R * w[:, None]
    if emi: K[:, 3] = np.maximum(K[:, 3], emi(P, c / 255, l) * 255)
    if glo: K[:, 4] = np.maximum(K[:, 4], glo * 255)
    return P, N, K
def props(f): m = Model('p'); f(m); P, N, K = finish(m, 24, .12, False, .62); return np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K.astype(float)
def save(k, *L): np.savez(f'{HERE}/npz/fg_{k}.npz', P=np.concatenate([q[0] for q in L]).astype(np.float32), N=np.concatenate([q[1] for q in L]).astype(np.float32), K=np.concatenate([q[2] for q in L]).clip(0, 255).astype(np.float32))
sat = lambda c: c.max(1) - c.min(1)
def flame(m, x, y, z, s, e=1): m.cyl(x, y, z, .1 * s, .34 * s, '#ff5a1e', 12, .004, emit=e * .8); m.ball(x, y, z, .1 * s, '#ff5a1e', 2, emit=e * .8); m.cyl(x + .05 * s, y - .02 * s, z, .06 * s, .24 * s, '#ff9a2a', 10, .003, rot=(0, .3, 0), emit=e); m.cyl(x - .06 * s, y - .02 * s, z, .055 * s, .2 * s, '#ff8a1e', 10, .003, rot=(0, -.35, 0), emit=e); m.ball(x, y - .06 * s, z, .06 * s, '#ffe27a', 2, (1, .7, 1.3), emit=e)
def bolt(m, x, y, z, s, rz=0, c='#ffd83a', e=.9): m.push(x, y, z, 0, s, PI2, rz); m.poly([(.06, .5), (-.16, .08), (-.02, .08), (-.1, -.42), (.18, .16), (.03, .16), (.2, .5)], -.035, .07, c, emit=e); m.pop()
def ice(m, x, y, z, s, rx=0, ry=0, c='#cfeeff'): m.push(x, y, z, 0, s, rx, ry); m.cyl(0, 0, 0, .075, .22, c, 6, .05, gloss=.7); m.cyl(0, 0, .22, .05, .16, '#eefaff', 6, .002, gloss=.7); m.pop()
def coin(m, x, y, z, s=1, a=0, b=0): m.cyl(x, y, z, .07 * s, .022 * s, '#ffcf3a', 22, bev=.004, rot=(PI2 + a, 0, b), gloss=.8, emit=.15); m.cyl(x, y - .004, z, .045 * s, .026 * s, '#f0a81e', 18, rot=(PI2 + a, 0, b), gloss=.8)
# 1. the Hive and the Furnace
def hive():
    b = body('hive', ['#1c1016', '#5a1e14', '#e8481a', '#ff8a2a', '#ffe0a0'], .92, lambda P, c, l: np.where((l > .8) & (sat(c) < .12) & (abs(P[:, 0]) < .3) & (P[:, 1] > .55), 0, 1), lambda P, c, l: np.where((abs(P[:, 0]) > .33) & (P[:, 1] < .95), .75, 0))
    def f(m):
        flame(m, 0, .04, 1.0, 1.25); flame(m, -.17, .06, .95, .8); flame(m, .17, .06, .95, .8); [flame(m, x, y, z, s) for x, y, z, s in ((-.66, .1, .62, .62), (.66, .1, .62, .62), (-.5, .12, .72, .45), (.5, .12, .72, .45))]
        for x, y, z, s in ((-.62, -.3, .12, 1), (.6, -.34, .3, .8), (.5, -.3, -.12, .7)): m.ball(x, y, z, .07 * s, '#ffb42e', 2, (1.3, 1, 1), emit=.6); m.ball(x + .03, y, z, .072 * s, '#2a1612', 2, (.35, 1, 1)); [m.ball(x - .01, y + a * .05, z + .07 * s, .045 * s, '#ff7a2a', 1, (.8, .4, 1.1), emit=.8) for a in (-1, 1)]; m.cyl(x + .1 * s, y, z, .03 * s, .12 * s, '#ff5a1e', 8, .002, rot=(0, PI2, 0), emit=1)
    save('hive', b, props(f))
# 2. the Beast and Old Winter
def beast():
    b = body('beast', ['#12304a', '#2f7fb4', '#7cc4ea', '#c8ecfa', '#ffffff'], .9, lambda P, c, l: np.where((c[:, 0] > c[:, 1] + .18), .15, 1), glo=.45)
    def f(m):
        for k in range(9): y = -.12 + k * .17; z = .98 - k * .1 - max(0, k - 5) * .07; ice(m, 0, y + .12, z - .1, .9 - k * .045, -.55 - k * .04); ice(m, -.13, y + .18, z - .2, .55, -.6, -.45); ice(m, .13, y + .18, z - .2, .55, -.6, .45)
        [ice(m, x, -.5, .52, .35, math.pi, 0) for x in (-.12, -.04, .05, .13)]; [ice(m, a * .33, -.12, .2 , .8, 0, a * 1.0) for a in (-1, 1)]; [ice(m, a * .26, -.05, .32, .6, 0, a * .7) for a in (-1, 1)]
        rn = random.Random(4); [m.ball(rn.uniform(-.7, .7), rn.uniform(-.6, .1), rn.uniform(-.7, 1.1), rn.uniform(.018, .035), '#ffffff', 1, emit=.4) for _ in range(22)]
    save('beast', b, props(f))
# 3. the Serpent and the Storm
def snake():
    b = body('snake', ['#0c1030', '#2b3a8a', '#5a70d8', '#a8b8ff', '#ffffff'], .92, lambda P, c, l: np.where((c[:, 0] > c[:, 1] + .2), 0, 1))
    def f(m):
        rn = random.Random(2); [m.ball(x + rn.uniform(-.03, .03), y, z, r, c, 3, jig=.02) for x, y, z, r, c in ((-.36, .1, 1.12, .15, '#e6ecff'), (-.18, .02, 1.22, .17, '#ffffff'), (.03, 0, 1.26, .19, '#f2f5ff'), (.24, .03, 1.2, .16, '#ffffff'), (.4, .12, 1.1, .13, '#dfe6ff'), (0, .16, 1.2, .2, '#d5ddfa'))]
        bolt(m, -.5, -.25, .68, .62, .25); bolt(m, .54, -.25, .72, .7, -.2); bolt(m, .02, -.12, 1.5, .5, .1); [bolt(m, x, y, z, .26, r) for x, y, z, r in ((-.3, -.62, .3, .5), (.26, -.66, .16, -.4), (.4, -.5, .4, .3))]
        m.tube([(-.42, -.3, .3), (-.3, -.62, .22), (-.05, -.8, .3), (.2, -.72, .22), (.42, -.3, .3)], .014, '#fff0a0', 6, .0) if False else None
    save('snake', b, props(f))
# 4. the Sun and the Vampire
def sun():
    b = body('sun', ['#16060c', '#3c0c18', '#8c1226', '#c81e34', '#ff8a78'], .9, lambda P, c, l: np.where((l > .82) & (sat(c) < .15), 0, 1), lambda P, c, l: np.where((np.hypot(P[:, 0], P[:, 1] - .72) > .33) & (P[:, 1] > .35), .45, 0))
    def f(m):
        for a in (-1, 1):
            m.push(0, .2, .55, 0, 1); pts = [(0, .18), (a * .32, .5), (a * .62, .56), (a * .95, .36), (a * .86, .12), (a * .72, .2), (a * .6, -.04), (a * .44, .1), (a * .3, -.12), (0, -.05)]; m.push(0, 0, 0, 0, 1, PI2); m.poly(pts if a > 0 else pts[::-1], -.02, .04, '#1a1022'); m.pop(); [m.tube([(0, -.03, .1), (a * x * .5, -.04, z * .5 + .16), (a * x, -.03, z)], [.025, .02, .008], '#3a2046', 6) for x, z in ((.95, .36), (.6, .0), (.32, .5))]; m.pop()
            m.cyl(a * .07, -.43, .5, .026, .09, '#fffdf2', 10, .002, rot=(math.pi, 0, 0))
        m.ring(0, .1, .72, .47, .02, '#ffdf9a', 60, 8, rot=(PI2, 0, 0), emit=1); m.ring(0, .12, .72, .52, .012, '#ff9a5a', 60, 8, rot=(PI2, 0, 0), emit=1); [m.ball(x, -.3, z, r, '#e0243c', 2, (1, 1, 1.35), gloss=.7) for x, z, r in ((-.5, .12, .05), (-.4, -.02, .035), (.46, .02, .04))]
    save('sun', b, props(f))
# 5. the Cat and the Alchemist
def cat():
    b = body('cat', ['#6a3c08', '#c0780e', '#f2b02a', '#ffd860', '#fff6c8'], .93, lambda P, c, l: np.where((l < .22), 0, np.where((c[:, 1] > c[:, 0]), .2, 1)), glo=.75)
    def f(m):
        [coin(m, x, y, z, s, a, r) for x, y, z, s, a, r in ((.5, -.34, -.2, 1.1, .3, .3), (.38, -.42, -.24, 1.1, .1, -.2), (.6, -.28, -.05, .9, .5, .5), (-.48, -.4, -.22, 1.1, .2, .1), (-.6, -.3, -.12, .9, .4, -.4), (.62, -.3, .9, .8, .2, .4), (-.64, -.25, .85, .7, -.2, -.3))]
        m.push(0, .02, .93, 0, .82, -.12, .16); m.cyl(0, 0, 0, .36, .035, '#6a40b0', 32, bev=.01); m.cyl(0, 0, .03, .2, .5, '#7a50c4', 24, .012); m.cyl(0, 0, .04, .205, .05, '#ffcf3a', 24, gloss=.6); [m.ball(x, y, z, .03, '#ffd84a', 1, emit=.4) for x, y, z in ((-.06, -.16, .2), (.08, -.12, .28), (0, -.09, .38))]; m.pop()
        rn = random.Random(6); [m.ball(rn.uniform(-.7, .7), rn.uniform(-.5, 0), rn.uniform(-.1, 1.2), rn.uniform(.012, .024), '#fff6c0', 1, emit=1) for _ in range(20)]
    save('cat', b, props(f))
# 6. the Choir and the Tide
def choir():
    b = body('choir', ['#0c2a3c', '#14607c', '#2aa4b4', '#7ae0dc', '#f0ffff'], .9, lambda P, c, l: np.where((l > .85) & (sat(c) < .12), 0, np.where((l < .2), .2, 1)), glo=.35)
    def f(m):
        for x, z in ((-.45, .78), (-.3, .95), (-.1, 1.1), (.1, 1.1), (.3, .95), (.45, .78)):
            m.cyl(x, .2, z, .035, .16, '#bff2ff', 12, .05, gloss=.8, emit=.15); m.ball(x, .2, z + .17, .06, '#e8fdff', 2, (1.2, 1.2, .8), gloss=.6, emit=.2); [m.tube([(x, .2, z + .17), (x + math.cos(t) * .09, .2 + math.sin(t) * .09, z + .2), (x + math.cos(t) * .15, .2 + math.sin(t) * .15, z + .07)], [.028, .024, .008], '#9fe6f6', 7, .1, .7) for t in (.4, 1.9, 3.4, 5)]
        [m.tube([(x, -.1, .02), (x + .03, -.18, .14), (x - .02, -.2, .28), (x + .03, -.19, .4)], [.028, .026, .02, .006], c, 7) for x, c in ((-.3, '#3f9a5a'), (.28, '#4aa864'), (-.2, '#58b86a'))]; m.push(.36, -.34, .0, .4, .8); m.ball(0, 0, .07, .11, '#ff8a5a', 3, (1.2, 1, .8)); [m.ball(a * .05, -.09, .13, .025, '#1c1a22', 1) for a in (-1, 1)]; [m.tube([(a * .1, -.03, .07), (a * .2, -.08, .12), (a * .19, -.14, .17)], [.028, .026, .04], '#ff7a4a', 7) for a in (-1, 1)]; m.pop()
        [m.ball(x, -.35, z, r, '#c8f6ff', 2, gloss=.9, emit=.1) for x, z, r in ((-.5, .5, .045), (-.42, .62, .03), (.52, .44, .04), (.44, .6, .028), (-.56, .3, .025))]
    save('choir', b, props(f))
if __name__ == '__main__':
    for f in (hive, beast, snake, sun, cat, choir): f()
