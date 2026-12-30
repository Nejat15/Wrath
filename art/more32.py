# the perfect pairs: eight figures of two gods in one (npz/g_p_*), and the two cards each of them brings (pp_*). python3 more32.py
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from more28 import *
from more2 import bee, rings
import fuseart as fa, shutil, numpy as np
W9 = {}
def p_(name):
    def d(f): W9[name] = f; return f
    return d
LAVA, LAVA2, ICE, ICE2, WAT, WAT2 = '#ff5a1e', '#ffb42e', '#bfe6fa', '#eefaff', '#2a9ab4', '#7ae0dc'
def gold_(m, f):
    n0 = len(m.c); f()
    for k in range(n0, len(m.c)): q = sum(m.c[k][:3]) / 3; m.c[k] = tuple([int(min(255, 165 + q * .55)), int(min(225, 104 + q * .56)), int(12 + q * .22)]) + tuple(m.c[k][3:])
def icy_(m, f):
    n0 = len(m.c); f()
    for k in range(n0, len(m.c)): c = m.c[k]; q = (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; t = min(1, q * 1.35); m.c[k] = c if q < .16 else tuple([int(30 + 205 * t), int(110 + 140 * t), int(175 + 80 * t)]) + tuple(c[3:])
def bolt_(m, x, z, s=1, y=-.1, r=0): m.push(x, y, z, 0, s, 0, r); bolt(m, 0, 0, 1, 0); m.pop()
def coin_(m, x, y, z, s=1, a=0): m.cyl(x, y, z, .085 * s, .03 * s, GO, 22, bev=.005, rot=(HP + a, 0, .2), gloss=.8, emit=.15); m.cyl(x, y - .012 * s, z, .055 * s, .032 * s, '#f0a81e', 18, rot=(HP + a, 0, .2), gloss=.8)
def noteup(m, x, y, z, s=1, c='#fff2c0'): m.ball(x, y, z, .055 * s, c, 2, (1.25, .7, .9), emit=.4); m.cyl(x + .055 * s, y, z, .012 * s, .24 * s, c, 6, emit=.4); m.tube([(x + .055 * s, y, z + .24 * s), (x + .13 * s, y, z + .2 * s), (x + .14 * s, y, z + .12 * s)], [.018 * s, .016 * s, .005 * s], c, 6, .4)
def wave_(m, x, y, z, s=1, c=WAT, c2=WAT2):
    W = [(-.62, 0), (.62, 0), (.62, .1), (.4, .1), (.26, .17), (.2, .28), (.24, .4), (.34, .47), (.46, .47), (.52, .4), (.5, .55), (.4, .66), (.22, .71), (.02, .67), (-.16, .54), (-.32, .34), (-.46, .2), (-.62, .12)]
    m.push(x, y, z, 0, s); m.poly(W[::-1], 0, .01, c) if 0 else None; m.push(0, .16, 0, 0, 1, HP); [m.poly(Q, d, e, k, bev=.012, gloss=.6) for Q, k, d, e in (([(-.62, 0), (.3, 0), (.2, .28), (.02, .67), (-.16, .54), (-.32, .34), (-.46, .2)], c, 0, .3), ([(-.16, .5), (.1, .36), (.26, .45), (.44, .47), (.51, .55), (.4, .66), (.22, .71), (.02, .67)], '#4cc0cc', .01, .3), ([(.2, 0), (.62, 0), (.6, .09), (.26, .15)], c, .0, .28))]; m.pop(); m.tube([(-.6, -.18, .14), (-.44, -.18, .22), (-.3, -.18, .37), (-.14, -.18, .57), (.03, -.18, .7), (.22, -.18, .74), (.4, -.18, .69), (.52, -.18, .57), (.54, -.18, .4), (.46, -.18, .45), (.35, -.18, .45)], [.02, .03, .04, .05, .055, .055, .05, .045, .03, .02, .008], '#eaffff', 9, .15); [m.ball(a, -.2, b, r, '#ffffff', 2) for a, b, r in ((.6, .34, .04), (.56, .2, .03), (.64, .5, .03), (.42, .82, .035), (.3, .86, .025))]; m.pop()
def rockl(m, x, y, z, r): m.ball(x, y, z, r, '#3a2a2c', 2, jig=.16); [m.tube([(x + r * a * .98, y - r * .62, z + r * b), (x + r * (a + c) * .8, y - r * .95, z + r * (b + d)), (x + r * (a + c * 1.8), y - r * .6, z + r * (b + d * 1.7))], [r * .05, r * .09, r * .03], LAVA2, 6, 1) for a, b, c, d in ((-.7, .3, .35, -.1), (-.1, .7, .1, -.4), (.1, -.2, .3, -.2), (-.4, -.4, .2, -.15))]
# the Fireswarm
@p_('pp_wax')
def _(m):
    m.push(-.12, .02, .5, 0, 1, 0, .85); m.cyl(0, 0, -.1, .23, .36, '#d8843a', 24, .19, bev=.03, gloss=.4); m.cyl(0, 0, .24, .24, .06, '#f2c078', 24, bev=.02); m.cyl(0, 0, .27, .18, .05, LAVA2, 22, emit=.9); m.pop()
    m.tube([(.14, -.02, .66), (.27, -.04, .54), (.3, -.04, .3), (.29, -.04, .1)], [.11, .085, .06, .08], '#ff9a1e', 14, .7); m.ball(.28, -.02, .02, .32, '#ff8a1e', 3, (1.2, .8, .2), emit=.7); [flame(m, x, y, z, s) for x, y, z, s in ((.08, -.14, .02, .55), (.42, -.16, .02, .7), (.32, .1, .02, .8), (.56, .02, .0, .45))]; bee(m, -.4, -.1, .24, .8, .4)
@p_('pp_spark')
def _(m):
    mini(m, A['house'], .22, .1, -.02, .7, .25); flame(m, .3, -.08, .34, .55)
    for x, z, s in ((-.34, .84, 1.15), (-.02, .66, 1.3), (-.42, .36, 1)): bee(m, x, -.16, z, s, -.5); [m.tube([(x - .16 * s, -.1, z + .02 + d), (x - .3 * s, -.08, z + .12 + d * 2), (x - .44 * s, -.08, z + .2 + d * 3)], [.05 * s, .035 * s, .005], c, 7, .9) for d, c in ((0, LAVA), (.03, LAVA2))]
# the Frostbite
@p_('pp_slide')
def _(m):
    m.box(0, .0, -.02, 1.2, .5, .1, ICE, .03, gloss=1, emit=.12); [m.tube([(-.56, -.2 + k * .16, .09), (.1, -.2 + k * .16, .09), (.2, -.2 + k * .16, .09)], [.004, .02, .004], 'white', 6, .6) for k in range(3)]; icy_(m, lambda: mini(m, A['beast'], .14, .0, .08, 1.0, HP * .9, 0, .12)); [m.ball(-.2 - k * .1, -.18 + (k % 2) * .16, .12 + k * .05, .05 - k * .006, 'white', 2) for k in range(5)]; mini(m, A['hut'], .56, -.1, .22, .42, .3, .2, .7)
@p_('pp_dinner')
def _(m):
    m.cyl(0, 0, -.02, .5, .05, 'white', 34, .46, bev=.015); m.cyl(0, 0, .02, .34, .02, '#dfeaf2', 30); icy_(m, lambda: mini(m, A['house'], 0, .0, .03, .86, .3)); [m.cyl(x, y, .03, r, h, ICE if k % 2 else ICE2, 6, r * .35, gloss=1, emit=.12, rot=(0, t, 0)) for k, (x, y, r, h, t) in enumerate(((-.3, -.1, .1, .42, -.3), (-.2, -.24, .09, .28, -.15), (.02, -.28, .1, .22, 0), (.2, -.22, .09, .34, .15), (.32, -.06, .1, .46, .3), (-.34, .12, .08, .5, -.25)))]; [m.ball(x, -.1, z, .035, 'white', 1) for x, z in ((-.4, .8), (.42, .84), (.3, .98), (-.24, .96))]
    m.push(-.62, -.1, .1, 0, 1); m.cyl(0, 0, 0, .025, .4, 'steel', 8, gloss=.8); m.box(0, 0, .38, .14, .03, .04, 'steel', .01, gloss=.8); [m.box(k * .05, 0, .4, .02, .02, .16, 'steel', .004, gloss=.8) for k in (-1, 0, 1)]; m.pop(); m.push(.62, -.1, .1, 0, 1); m.cyl(0, 0, 0, .025, .3, 'steel', 8, gloss=.8); m.box(.01, 0, .28, .08, .02, .34, 'steel', .01, gloss=.8); m.pop()
# the Live Wire
@p_('pp_cable')
def _(m):
    P = [(-.58 + k * 1.16 / 40, .0, .42 + .2 * SI(k * .42)) for k in range(41)]; m.tube(P, [.05 + .05 * min(1, k / 7, (40 - k) / 5) for k in range(41)], '#5a70d8', 14, 0, .3); [m.tube([P[k], P[k + 1]], [.106] * 2, '#a8b8ff', 14) for k in range(5, 36, 4)]; x, y, z = P[-1]; m.ball(x, y - .02, z + .02, .15, '#6a80e8', 3, (1.15, 1, .9)); [(m.ball(x + .03, y - .13, z + .1 + a * .001, .05, 'white', 2), m.ball(x + .045, y - .175, z + .1, .025, 'dark', 2)) for a in (1,)]
    [bolt_(m, a, b, s, -.2, r) for a, b, s, r in ((-.4, .86, .62, .2), (.02, .92, .7, -.1), (.36, .96, .5, .1), (-.2, .06, .5, 2.9), (.24, .02, .55, 3.3))]
@p_('pp_dart')
def _(m):
    m.tube([(-.62, .1, .1), (-.4, .08, .34), (-.1, .02, .4), (.14, -.04, .5)], [.06, .1, .14, .16], '#5a70d8', 14, 0, .3); m.ball(.28, -.08, .56, .25, '#6a80e8', 3, (1.2, 1, .85), gloss=.3); [(m.ball(.26 + a * .02, -.08 - .15, .7 + a * 0, .075, 'white', 2), m.ball(.29, -.3, .71, .035, 'dark', 2)) for a in (1,)]; m.ball(.42, -.2, .5, .12, '#8a9cf4', 3, (1.2, .8, .6)); m.tube([(.52, -.26, .46), (.66, -.28, .48), (.74, -.28, .55)], [.02, .018, .008], 'red', 6); m.tube([(.66, -.28, .48), (.76, -.28, .42)], [.016, .006], 'red', 6)
    [m.tube([(-.66, -.1, z), (-.3 + d, -.1, z + .02)], [.004, .022], 'white', 6, .7) for z, d in ((.66, 0), (.8, .1), (.54, -.14))]; [bolt_(m, a, b, s, -.2, r) for a, b, s, r in ((.12, .96, .5, .1), (.62, .9, .55, -.3), (.6, .12, .5, 2.7))]
# the Blood Sun
@p_('pp_dusk')
def _(m):
    m.ball(0, .1, .42, .34, '#d8243a', 4, emit=.45); [m.cyl(CO(a) * .4, .12, .42 + SI(a) * .4, .07, .22, '#ff6a4a', 8, 0, rot=(0, HP - a, 0), emit=.5) for a in [k * math.pi / 8 for k in range(9)]]; m.box(0, -.12, .0, 1.2, .5, .3, '#5a1a34', .04); [m.tube([(-.4 + k * .1, -.38, .1 + k * .07), (.0, -.385, .11 + k * .07), (.4 - k * .1, -.38, .1 + k * .07)], [.004, .02, .004], '#ff8a78', 6, .7) for k in range(3)]; batty(m, -.42, -.16, .86, .7, .1, 1); batty(m, .46, -.16, .72, .55, -.2, 1)
@p_('pp_shade')
def _(m):
    m.ball(-.38, .3, .72, .2, '#e0384a', 3, emit=.6); [m.cyl(-.38 + CO(a) * .25, .32, .72 + SI(a) * .25, .04, .11, '#ff7a5a', 7, 0, rot=(0, HP - a, 0), emit=.6) for a in [k * TAU_ / 9 for k in range(9)]]
    m.cyl(0, 0, -.06, .62, .05, '#d8b0a0', 34); mini(m, A['flats'], -.22, .1, -.01, .62, .2); m.push(0, 0, -.005); m.poly([(-.06, .08), (-.24, -.12), (.4, -.42), (.56, -.2)], 0, .012, '#2a0e1c'); m.pop(); m.push(.42, -.36, .03, -.55, .5, -HP); batty(m, 0, 0, 0, 1.2, 0, 1); m.pop(); mini(m, A['hut'], .38, .0, -.01, .42, -.3)
# the Golden Paw
@p_('pp_beckon')
def _(m):
    GF, GF2 = '#ffcf4a', '#fff0b8'; m.tube([(.02, .02, -.05), (.0, .0, .3), (-.04, -.06, .62)], [.19, .17, .17], GF, 18); m.ball(-.06, -.12, .72, .25, GF, 4, (1, .85, .9)); m.ball(-.06, -.32, .66, .1, '#ff9aa8', 3, (1.25, .5, .85)); [m.ball(-.06 + a, -.33, .8 - abs(a) * .5, .045, '#ff9aa8', 2, (1, .5, 1.1)) for a in (-.14, 0, .14)]; m.ring(.0, .0, .2, .19, .04, '#c81e34', 30, 9); m.ball(.0, -.22, .17, .07, GO, 2, gloss=.9, emit=.1)
    [coin_(m, x, y, z, s, a) for x, y, z, s, a in ((.42, -.1, .8, 1.5, .2), (.52, -.05, .44, 1.2, -.3), (-.5, -.1, .4, 1.3, .3), (-.46, -.04, .84, 1, -.2), (.36, -.2, .12, 1.1, .4))]; [m.tube([(.24 + d, -.3, .98 - d), (.32 + d, -.3, .9 - d)], .014, 'white', 6, .7) for d in (0, .08)]
@p_('pp_gilt')
def _(m):
    gold_(m, lambda: (mini(m, A['house'], .0, .1, .06, .82, .3), mini(m, A['rubble2'], 0, 0, .0, .9))); [star(m, x, z, r, 'white', -.3, 1) for x, z, r in ((-.4, .78, .1), (.42, .9, .13), (.46, .3, .07))]; m.push(-.42, -.24, .3, 0, 1, 0, .9); m.cyl(0, 0, -.36, .08, .36, '#ffcf4a', 16); m.ball(0, 0, .02, .12, '#ffcf4a', 3); m.ball(0, -.07, .04, .05, '#ff9aa8', 2); [m.ball(a, -.08, .11 - abs(a) * .4, .024, '#ff9aa8', 2) for a in (-.06, 0, .06)]; m.pop()
# the Sirens
@p_('pp_swell')
def _(m): wave_(m, -.02, .05, .0, 1.25); [noteup(m, x, -.24, z, s, c) for x, z, s, c in ((-.44, .62, 1.15, '#ffe27a'), (-.16, .88, 1.0, '#ff9ab8'), (.5, .84, .9, '#ffe27a'))]; mini(m, A['hut'], .36, -.12, .0, .42, .3, .2, .6)
@p_('pp_lure')
def _(m):
    m.cyl(0, 0, -.06, .6, .1, WAT, 36, gloss=.8); [m.ring(x, y, .045, r, .012, '#dffaff', 30, 6) for x, y, r in ((-.2, -.1, .2), (.26, .05, .16), (.24, .05, .26))]; mini(m, A['house'], -.2, -.06, -.02, .56, .35, 0, -.12); mini(m, A['hut2'], .26, .06, -.06, .5, -.4, 0, .16)
    m.ball(.02, .18, .74, .16, '#bfe9e6', 3); m.ball(.02, .24, .78, .19, '#1f7a94', 3, (1.05, .9, 1.1)); [m.tube([(.02 + a * .14, .16, .8), (.02 + a * .22, .12, .6), (.02 + a * .17, .1, .42)], [.07, .06, .015], '#2a9ab4', 9) for a in (-1, 1)]; [m.ball(.02 + a * .06, .035, .77, .022, 'dark', 1) for a in (-1, 1)]; m.ball(.02, .02, .68, .035, '#b8283c', 2, (1, .5, 1.3)); noteup(m, -.42, -.1, .7, 1.05); noteup(m, .42, -.1, .78, .9, '#ff9ab8')
# the Lava Dragon
@p_('pp_rockz')
def _(m): rockl(m, .1, 0, .34, .34); [m.tube([(.3 + d, .1, .62 + d), (.44 + d * .7, .1, .82 + d), (.56 + d * .4, .1, 1.02 + d * .5)], [.1 - abs(d) * .5, .06, .004], c, 8, .9) for d, c in ((-.12, LAVA), (.02, LAVA2), (.12, LAVA))]; [m.ball(x, -.1, z, r, LAVA2, 2, emit=1) for x, z, r in ((-.36, .2, .04), (-.44, .42, .03), (-.3, .62, .035), (.5, .2, .03), (-.12, .8, .03))]; thump(m, .06, .0, .3, -.25, '#ffe27a')
@p_('pp_melt')
def _(m):
    m.push(0, .1, 0); m.cyl(-.3, .1, -.02, .34, .5, '#4a3a3c', 12, .15); m.cyl(-.3, .1, .47, .13, .02, LAVA2, 14, emit=1); m.pop(); m.tube([(-.3, .02, .5), (-.24, -.16, .32), (-.08, -.26, .1), (.2, -.2, .03), (.44, -.3, .02), (.66, -.22, .02)], [.07, .09, .12, .14, .13, .1], LAVA, 14, .85); m.tube([(-.27, -.09, .46), (-.2, -.25, .3), (-.04, -.37, .14), (.2, -.32, .13), (.44, -.4, .11)], [.014, .03, .036, .034, .01], '#ffe27a', 8, 1); mini(m, A['hut'], .3, -.2, .1, .5, .3, .1, -.3); [m.ball(x, .1, z, r, '#7a7280', 2, jig=.08) for x, z, r in ((-.3, .72, .1), (-.2, .86, .12), (-.32, .98, .09))]
# the Drifter
@p_('pp_tumble')
def _(m):
    rn = random.Random(5)
    for k in range(26): m.ring(.08, 0, .42, .34 + rn.uniform(-.03, .03), .016, ('#b8843f', '#8f6230', '#d8a860')[k % 3], 26, 5, rot=(rn.uniform(0, 3.1), rn.uniform(0, 3.1), rn.uniform(0, 3.1)))
    [m.tube([(-.64 + d, -.1, z), (-.36 + d, -.1, z + .03)], [.004, .022], 'white', 6, .6) for z, d in ((.66, .0), (.46, -.06), (.26, .02))]; m.ball(.08, .1, .0, .4, '#e2c690', 2, (1.1, .5, .12)); [m.ball(x, -.1, z, r, '#ead6aa', 2, jig=.1) for x, z, r in ((-.36, .06, .07), (-.48, .1, .05), (.46, .05, .06))]
@p_('pp_dusty')
def _(m):
    [m.ring(.04 * SI(k * 1.3), 0, .02 + k * .12, .1 + k * .055, .045 + k * .003, '#e2c690' if k % 2 else '#c8a468', 26, 9, (.14, .1 * SI(k), 0)) for k in range(8)]
    for x, z, a in ((-.42, .62, .9), (.44, .78, -.7), (-.36, .24, .5), (.42, .34, -1.1)): m.push(x, -.2, z, 0, 1, 0, a); m.cyl(0, 0, -.1, .045, .16, GO, 14, gloss=.8); m.cyl(0, 0, .06, .045, .1, '#c8703a', 14, .008, gloss=.6); m.pop()
    m.cyl(0, -.02, 1.02, .3, .03, '#6b4426', 26); m.cyl(0, -.02, 1.03, .16, .16, '#6b4426', 22, .13, bev=.02); m.ring(0, -.02, 1.07, .16, .018, '#c8463a', 24, 7)
# ---- the figures
def lavadrake():
    d = np.load(f'{HERE}/npz/g_drake.npz'); P, N, K = d['P'].copy(), d['N'].copy(), d['K'].astype(float).copy(); c = K[:, :3] / 255; l = c @ np.array([.3, .59, .11]); xs = lambda r: np.linspace(0, 1, len(r))
    ramp = lambda r: np.stack([np.interp(l, xs(r), [fa.rgb(q)[i] for q in r]) for i in range(3)], 1)
    red = (c[:, 0] > c[:, 1] + .22) & (c[:, 1] < .45); gold = (c[:, 0] > .45) & (c[:, 1] > .3) & (c[:, 2] < c[:, 1] - .16) & (P[:, 1] < .5); K[red, :3] = ramp(['#1a1216', '#3a282c', '#6a4c48', '#a88070', '#ffe0b0'])[red]; K[gold, :3] = ramp(['#6a0e06', '#d8321a', '#ff6a1e', '#ffb42e', '#fff0a0'])[gold]; K[gold, 3] = 170; wing = (abs(P[:, 0]) > .3) & red; K[wing, :3] = ramp(['#8a1a0a', '#e8481a', '#ff8a2a', '#ffd86a', '#ffffff'])[wing]; K[wing, 3] = 110
    def f(m):
        for a in (-1, 1): [m.tube(p, r, LAVA2, 7, 1) for p, r in (([(a * .2, -.24, .62), (a * .15, -.3, .5), (a * .21, -.33, .38)], [.008, .02, .006]), ([(a * .07, -.27, .52), (a * .1, -.33, .4), (a * .04, -.36, .33)], [.006, .018, .006]))]
        m.push(0, .12, 1.0, 0, 1, -.12); m.cyl(0, 0, 0, .24, .2, '#4a3436', 14, .14); m.cyl(0, 0, .19, .125, .02, LAVA2, 16, emit=1); [m.tube([(CO(t) * .13, SI(t) * .13, .2), (CO(t) * .19, SI(t) * .19, .1), (CO(t + .1) * .24, SI(t + .1) * .24, .01)], [.03, .024, .01], LAVA, 7, 1) for t in (-2.2, -1.4, -.5, .8, 2.4)]; [m.ball(x, y, z, r, c, 2, jig=.06) for x, y, z, r, c in ((.02, .02, .3, .09, '#5a4c54'), (.1, .04, .42, .1, '#75666e'), (-.02, .02, .52, .08, '#948690'))]; m.pop()
        rn = random.Random(8); [m.ball(rn.uniform(-.7, .7), rn.uniform(-.5, .1), rn.uniform(.1, 1.3), rn.uniform(.012, .026), LAVA2, 1, emit=1) for _ in range(24)]; [fa.flame(m, x, y, z, s) for x, y, z, s in ((-.5, -.2, .02, .5), (.52, -.2, .02, .45), (.62, .1, .05, .5), (-.62, .08, .05, .55))]
    return (P, N, K), fa.props(f)
def drifter():
    b = fa.body('gun', ['#1c2836', '#3a5870', '#6a92a8', '#bcd8e2', '#ffffff'], .88, lambda P, c, l: np.where((P[:, 1] < .5) & (P[:, 0] < .42) & (c[:, 0] > c[:, 2] + .06), 1, np.where((P[:, 1] > .74) & (c[:, 0] < .62), .75, 0)))
    def f(m):
        # a scarf that never hangs down, the wind around it, bullets in the wind
        m.tube([(-.1, -.02, .52), (-.34, .1, .56), (-.56, .14, .68), (-.8, .16, .64), (-1.0, .18, .78)], [.07, .075, .07, .06, .015], '#c8463a', 9); m.tube([(-.1, .06, .5), (-.34, .16, .46), (-.58, .2, .52), (-.82, .22, .46)], [.05, .06, .05, .012], '#a8342c', 9)
        for k, (r, z, a0, a1, w) in enumerate(((.52, .1, 2.6, 7.2, .03), (.62, .28, 3.4, 7.6, .026), (.56, .5, 2.9, 6.4, .02))): m.tube([(r * CO(t), r * SI(t) * .8, z + .05 * SI(t * 2)) for t in np.linspace(a0, a1, 22)], [w * (.12 + .88 * math.sin(math.pi * q / 21)) for q in range(22)], '#eaf6fa' if k % 2 else '#cfe6ee', 7, .35)
        for t, z in ((3.5, .16), (4.4, .3), (5.3, .22), (6.2, .42)): x, y = .66 * CO(t), .52 * SI(t); m.push(x, y, z, 0, .75, 0, HP); m.cyl(0, 0, -.1, .045, .16, GO, 12, gloss=.8); m.cyl(0, 0, .06, .045, .1, '#c8703a', 12, .008); m.pop()
        rn = random.Random(2); [m.ball(rn.uniform(-.7, .7), rn.uniform(-.5, .4), rn.uniform(-.02, .12), rn.uniform(.04, .1), '#e2cfa0', 2, jig=.1) for _ in range(14)]
    return b, fa.props(f)
if __name__ == '__main__':
    main(W9, [], 'names33.txt')
    for f in (fa.hive, fa.beast, fa.snake, fa.sun, fa.cat, fa.choir): f()
    save = lambda k, L: np.savez(f'{HERE}/npz/g_p_{k}.npz', P=np.concatenate([q[0] for q in L]).astype(np.float32), N=np.concatenate([q[1] for q in L]).astype(np.float32), K=np.concatenate([q[2] for q in L]).clip(0, 255).astype(np.float32))
    for a, k in (('hive', 'fireswarm'), ('beast', 'frostbite'), ('snake', 'livewire'), ('sun', 'bloodsun'), ('cat', 'goldpaw'), ('choir', 'sirens')): shutil.copy(f'{HERE}/npz/fg_{a}.npz', f'{HERE}/npz/g_p_{k}.npz')
    save('lavadrake', lavadrake()); save('drifter', drifter())
