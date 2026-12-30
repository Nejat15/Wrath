# the second eight perfect pairs: figures (npz/g_p_*) and cards (pp_*). python3 more33.py
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from more32 import *
from more14 import katana
from pics import flat, star, cloud, flame
W10 = {}
def q_(name):
    def d(f): W10[name] = f; return f
    return d
GH, GH2 = '#7ff0c0', '#d8ffee'
def tint_(m, f, ramp, dark=.1):          # draws f in other colours: light and dark stay
    n0 = len(m.c); f(); R = [fa.rgb(c) for c in ramp]
    for k in range(n0, len(m.c)):
        c = m.c[k]; l = min(1, (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255 * 1.2); x = l * (len(R) - 1); i = min(len(R) - 2, int(x)); v = R[i] + (R[i + 1] - R[i]) * (x - i); m.c[k] = tuple(int(a) for a in v) + tuple(c[3:])
def moon_(m, x, y, z, r, c='#fff2c0', full=0):
    m.ball(x, y, z, r, c, 4, (1, .55, 1), emit=.45); [m.ball(x + a * r, y - r * .5, z + b * r, r * s, '#e8d48a', 2, (1, .3, 1), emit=.3) for a, b, s in ((-.35, .3, .2), (.3, .42, .13), (.12, -.3, .24), (-.42, -.28, .12))]
def cres_(m, x, y, z, r, c='#fff2c0', a0=.9, w=.24, e=.5): n = 24; m.tube([(x + r * CO(a0 + t * 4.2), y, z + r * SI(a0 + t * 4.2)) for t in [k / n for k in range(n + 1)]], [r * w * (.06 + math.sin(math.pi * k / n)) for k in range(n + 1)], c, 10, e)
def wisp(m, x, y, z, s=1, c=GH): m.ball(x, y, z, .13 * s, c, 3, (1, .8, 1.1), emit=.55); m.tube([(x, y, z - .05 * s), (x - .06 * s, y, z - .2 * s), (x + .04 * s, y, z - .34 * s), (x - .02 * s, y, z - .46 * s)], [.11 * s, .085 * s, .05 * s, .008], c, 10, .5); [m.ball(x + a * .05 * s, y - .115 * s, z + .02 * s, .024 * s, 'dark', 2) for a in (-1, 1)]
def cwind(m, z, r, a0, a1, w, c='#eaf6fa', y=0): m.tube([(r * CO(t), y + r * .75 * SI(t), z + .04 * SI(t * 2)) for t in np.linspace(a0, a1, 22)], [w * (.12 + .88 * math.sin(math.pi * q / 21)) for q in range(22)], c, 8, .3)
def arm3(m, P, r, c='#3f9f8c', c2='#bff0dc'): n = len(P); m.tube(P, [r * (1 - k / (n - 1) * .85) for k in range(n)], c, 14, 0, .3); [m.ball(P[k][0], P[k][1] - r * (1 - k / (n - 1) * .85) * .92, P[k][2], r * .3 * (1 - k / n * .6), c2, 2, (1, .5, 1)) for k in range(1, n - 1)]
# the Ghost Train
@q_('pp_phantom')
def _(m):
    tint_(m, lambda: (mini(m, A['loco'], .2, 0, .34, 1.25, 0, 0, -.16), mini(m, A['wagon'], -.62, .06, .24, .9, 0, 0, -.1)), ['#0c3a2e', '#2a9a78', '#7ff0c0', '#eafff6']); [m.ball(x, .05, z, r, GH2, 2, emit=.5) for x, z, r in ((.42, .98, .1), (.28, 1.1, .13), (.06, 1.18, .1), (-.12, 1.12, .07))]; [m.tube([(-.7 + d, -.2, z), (-.2 + d, -.2, z + .06)], [.004, .022], GH2, 6, .8) for z, d in ((.12, 0), (.02, .2), (.2, .5))]
@q_('pp_haunted')
def _(m):
    [mini(m, A['railS'], 0, y, .0, .8, HP) for y in (0,)]; mini(m, A['railS'], 0, .0, .0, 1.05); wisp(m, -.36, -.14, .62, 1.25); wisp(m, .1, .1, .84, 1.0, GH2); wisp(m, .44, -.12, .56, 1.15)
# the Spring Tide
@q_('pp_heavy')
def _(m):
    moon_(m, .28, .2, .94, .25); m.ball(-.08, 0, .46, .33, WAT, 4, (1.05, .8, 1), gloss=1, emit=.12); mini(m, A['hut'], .06, -.24, -.08, .44, .3); [m.ball(x, -.1, z, r, WAT2, 2, gloss=.9) for x, z, r in ((-.5, .3, .06), (.34, .34, .05), (-.44, .76, .045), (.3, .64, .035), (-.02, .02, .05), (-.26, .06, .035))]; [m.tube([(x, -.2, .0), (x, -.2, z)], [.02, .003], 'white', 6, .6) for x, z in ((-.32, .14), (.16, .12))]
@q_('pp_hightide')
def _(m):
    moon_(m, 0, .2, .84, .3); m.tube([(.42 * CO(a), .1, .84 + .42 * SI(a)) for a in np.linspace(.3, 2.6, 16)], [.02] * 16, '#fff6d8', 7, .8); m.cyl(-.42, .1, .98, .07, .16, '#fff6d8', 10, 0, rot=(0, -2.3, 0), emit=.8); [m.tube([(-.6 + k * .1, -.16 + b * .1, z + .05 * SI(k * 1.6 + b * 2)) for k in range(13)], .1, c, 9, .05, .6) for b, (z, c) in enumerate(((.12, WAT), (.24, '#3ab4c4'), (.34, WAT2)))]
# the Hurricane
@q_('pp_eyewall')
def _(m):
    rn = random.Random(3); [m.ball(.42 * CO(a) + rn.uniform(-.03, .03), .1 + .2 * SI(a), .5 + .34 * SI(a), .15 + rn.uniform(-.02, .03), ('#8fa3bd', '#a9b8cf', '#6d7d9a')[k % 3], 3, jig=.04) for k, a in enumerate(np.linspace(0, TAU_, 15)[:-1])]; [m.tube([((.22 + .1 * k) * CO(a), -.1, .5 + (.18 + .08 * k) * SI(a)) for a in np.linspace(k * 1.3, k * 1.3 + 2.2, 12)], [.004] + [.02] * 10 + [.004], 'white', 6, .5) for k in range(3)]; [bolt_(m, x, z, s, -.3, r) for x, z, s, r in ((-.42, .14, .5, .2), (.44, .12, .5, -.2), (.02, .02, .42, 0))]; mini(m, A['hut'], 0, -.05, .4, .34, .3)
@q_('pp_front')
def _(m):
    [cloud(m, x, y, z, s, c) for x, y, z, s, c in ((-.42, .1, .82, .6, '#59607c'), (0, .05, .88, .72, '#6d7390'), (.42, .1, .82, .6, '#59607c'))]; [bolt_(m, x, .42, .66, -.1, r) for x, r in ((-.4, .1), (.02, -.05), (.42, .12))]; [m.tube([(-.66 + d, -.24, z), (.1 + d, -.24, z + .03), (.5 + d, -.24, z)], [.004, .024, .004], '#e8f4fa', 6, .5) for z, d in ((.08, .0), (.2, .14), (-.04, .2))]
# the Barbecue
@q_('pp_sauce')
def _(m):
    m.push(-.16, 0, .74, 0, 1, 0, 2.2); m.cyl(0, 0, -.1, .15, .36, '#c8321e', 22, bev=.03, gloss=.4); m.cyl(0, 0, .26, .15, .1, '#c8321e', 22, .05); m.cyl(0, 0, .35, .05, .12, '#ffcf3a', 14, .025); m.cyl(0, 0, .02, .155, .16, '#fff0c8', 22); m.ball(0, -.155, .1, .045, '#e8481a', 2, (1, .3, 1.3)); m.pop(); m.tube([(.2, -.02, .42), (.26, -.03, .3), (.24, -.03, .16)], [.03, .045, .06], '#d8381a', 9, .2, .7); mini(m, A['hut'], .22, .02, -.04, .62, .3); m.ball(.23, -.02, .3, .16, '#d8381a', 3, (1.2, 1, .35), gloss=.7, emit=.15); flame(m, -.18, -.14, .0, .5); flame(m, .5, -.16, .0, .55)
@q_('pp_skewer')
def _(m):
    m.push(0, 0, -.06, 0, 1.22); m.push(0, 0, .5, 0, 1, 0, -.32); m.cyl(-.78, 0, 0, .022, 1.5, '#d0d8e0', 10, rot=(0, HP, 0), gloss=.8); m.cyl(.7, 0, 0, .035, .12, '#d0d8e0', 10, 0, rot=(0, HP, 0), gloss=.8); m.ring(-.8, 0, 0, .06, .02, '#d0d8e0', 18, 7, rot=(HP, 0, 0)); mini(m, A['hut'], -.36, -.0, -.14, .5, .3); mini(m, A['tree1'], -.02, 0, -.2, .8); mini(m, A['house'], .36, 0, -.2, .46, -.3); m.pop(); [flame(m, x, -.14, z, s) for x, z, s in ((-.4, -.04, .5), (-.02, -.08, .7), (.36, -.06, .55))]; m.pop()
# the Avalanche
@q_('pp_powder')
def _(m):
    m.ball(0, .06, .02, .52, 'white', 4, (1.1, .8, .5), jig=.03); mini(m, A['house'], -.02, -.02, .16, .66, .3); m.ball(-.02, .02, .55, .25, 'white', 3, (1.2, .95, .42), jig=.03); [m.ball(x, -.26, z, r, 'white', 3) for x, z, r in ((-.42, .14, .13), (.4, .12, .15), (.12, .02, .12), (-.2, .02, .1))]
    for x, z, r in ((-.46, .82, .1), (.44, .9, .12), (.02, 1.06, .09)): [m.box(x, -.1, z - r, r * .22, .02, r * 2, '#e4f6ff', .004, (0, 0, 0), emit=.4) if k == 0 else m.tube([(x - r * CO(k * math.pi / 3 + HP), -.1, z - r * SI(k * math.pi / 3 + HP)), (x + r * CO(k * math.pi / 3 + HP), -.1, z + r * SI(k * math.pi / 3 + HP))], r * .11, '#e4f6ff', 6, .4) for k in range(3)]
@q_('pp_slab')
def _(m):
    rn = random.Random(7); m.push(0, .2, 0); m.cyl(-.1, 0, -.02, .62, .92, '#8fb4d0', 9, .1); m.cyl(-.1, 0, .6, .24, .34, 'white', 9, .06); m.pop(); [m.ball(-.4 + k * .1 + rn.uniform(-.05, .05), -.16 - (k % 3) * .07, .58 - k * .06 + rn.uniform(-.04, .04), .11 + .012 * k, ('white', '#e4f2fc')[k % 2], 3, jig=.05) for k in range(9)]; mini(m, A['hut'], .52, -.3, .02, .42, .3, .2, .6); [m.ball(x, -.36, z, r, 'white', 2) for x, z, r in ((-.4, .02, .12), (-.16, -.02, .14), (.1, .0, .13), (.3, .26, .06), (.44, .42, .045))]
# the Deep One
@q_('pp_bait')
def _(m):
    m.tube([(.0, 0, 1.2), (.0, 0, .66), (.0, 0, .46), (.06, 0, .3), (.2, 0, .24), (.34, 0, .32), (.36, 0, .48)], [.012, .012, .035, .04, .04, .035, .022], '#c8d2dc', 10, 0, .8); m.cyl(.36, 0, .46, .05, .1, '#c8d2dc', 8, 0, gloss=.8); mini(m, A['hut'], .12, -.02, .3, .54, .3, .1, .16); arm3(m, [(-.5, .1, -.06), (-.56, .06, .16), (-.44, .0, .36), (-.24, -.05, .42), (-.12, -.08, .32)], .13); arm3(m, [(.56, .1, -.06), (.64, .06, .1), (.58, .0, .24), (.46, -.05, .2)], .1); [m.ball(x, -.1, z, r, WAT2, 2, gloss=.9) for x, z, r in ((-.2, .1, .04), (-.1, .02, .055), (.22, .06, .035))]
@q_('pp_forest')
def _(m):
    m.cyl(0, .05, -.08, .58, .1, '#14606a', 34, gloss=.6); [arm3(m, [(x, y, -.04), (x + d * .3, y, h * .4), (x + d * .1, y, h * .72), (x + d * 1.0, y - .03, h * .98), (x + d * 1.7, y - .05, h * .86), (x + d * 1.5, y - .05, h * .7)], r) for x, y, h, d, r in ((-.36, .1, .92, -.12, .1), (.0, .16, 1.15, .13, .12), (.38, .08, .86, .12, .1), (-.16, -.12, .66, -.1, .085), (.2, -.14, .6, .1, .08))]; mini(m, A['hut2'], .04, -.3, .02, .34, .3, .1, .3)
# the Blitz
def dial(m, x, y, z, r, a): m.cyl(x, y, z, r, .05, '#fffaf0', 30, rot=(HP, 0, 0)); m.ring(x, y - .05, z, r, r * .1, '#c8a24a', 30, 8, rot=(HP, 0, 0), gloss=.6); [m.ball(x + CO(t) * r * .8, y - .055, z + SI(t) * r * .8, r * .06, 'dark', 1) for t in [k * TAU_ / 12 for k in range(12)]]; m.tube([(x, y - .06, z), (x + SI(a) * r * .72, y - .06, z + CO(a) * r * .72)], [r * .07, r * .03], '#e0372a', 6); m.tube([(x, y - .06, z), (x + SI(a * .3 + 2) * r * .5, y - .06, z + CO(a * .3 + 2) * r * .5)], [r * .08, r * .05], 'dark', 6)
def pawn(m, x, y, z, s=1, c='#fff0d0'): m.push(x, y, z, 0, s); m.cyl(0, 0, 0, .2, .07, c, 24, bev=.02); m.cyl(0, 0, .07, .16, .28, c, 24, .07); m.cyl(0, 0, .34, .11, .04, c, 24, bev=.01); m.ball(0, 0, .46, .12, c, 3); m.pop()
@q_('pp_premove')
def _(m):
    pawn(m, -.32, 0, .0, 1.15); [m.tube([(-.1 + d, -.1, .22 + d * .5), (.06 + d, -.1, .5 + d * .5), (.26 + d, -.1, .56 + d * .4)], [.02, .035, .03], '#5ad06a', 8, .5) for d in (0, .22)]; [m.cyl(.27 + d, -.1, .56 + d * .4, .08, .13, '#5ad06a', 8, 0, rot=(0, HP, 0), emit=.5) for d in (0, .22)]; dial(m, -.36, .02, .92, .2, 1.1)
@q_('pp_flagf')
def _(m):
    m.box(0, 0, .0, 1.06, .3, .1, '#6b4426', .03); m.box(0, .04, .08, .98, .24, .5, '#8a5a34', .06); dial(m, -.24, -.08, .34, .19, 5.9); dial(m, .24, -.08, .34, .19, .5); m.cyl(-.24, 0, .58, .05, .1, GO, 12); m.cyl(.24, 0, .58, .05, .05, GO, 12); m.tube([(.24, -.16, .5), (.36, -.2, .66)], .012, '#c8d2dc', 6); m.poly([(.36, .66), (.62, .6), (.4, .48)], -.24, .02, '#e0372a', emit=.2) if 0 else flat(m, [(.0, .0), (.28, -.08), (.05, -.2)], -.22, .03, '#e0372a', .2, 0, .36, .68)
# the Midnight Blade
@q_('pp_cresc')
def _(m): cres_(m, -.04, 0, .52, .44, '#c8b8ff', -1.9, .3, .7); cres_(m, .02, -.06, .52, .36, 'white', -1.75, .12, 1); mini(m, A['hut'], -.32, .05, .36, .4, .3, .1, -.4); mini(m, A['hut2'], -.3, -.05, .12, .4, .3, .1, .4); [star(m, x, z, r, '#fff2c0', -.1, .9) for x, z, r in ((.42, 1.0, .06), (-.46, .86, .05), (.5, .12, .05))]
@q_('pp_night')
def _(m): moon_(m, .12, .3, .66, .4); m.push(-.42, -.1, .18, 0, .96, 0, .95); more14_kat(m); m.pop(); [m.ball(x, -.2, z, r, '#2a2468', 2, (1.4, .5, .8)) for x, z, r in ((-.42, .06, .05), (-.2, .0, .05), (.06, .06, .05), (.3, .0, .05))]; [star(m, x, z, r, '#fff2c0', -.05, .9) for x, z, r in ((-.42, .96, .07), (.54, .98, .05), (-.56, .6, .045))]
def more14_kat(m): katana(m, 0, 0, 0, 1.0)
# ---- the figures
S_ = lambda c: c.max(1) - c.min(1)
def ghosttrain():
    b = fa.body('rail', ['#06241c', '#1a6a52', '#58c89c', '#b8ffe0', '#ffffff'], .9, lambda P, c, l: np.where((l > .86) & (S_(c) < .12), 0, 1), glo=.5, emi=lambda P, c, l: np.where(l > .25, .22, 0))
    def f(m): wisp(m, -.62, -.1, .84, 1.0); wisp(m, .62, .1, 1.02, .85, GH2); wisp(m, .3, .3, 1.22, .7); [m.ball(x, y, z, r, GH2, 3, emit=.35) for x, y, z, r in ((-.04, .1, 1.08, .1), (.08, .12, 1.22, .13), (-.08, .12, 1.36, .11), (.04, .12, 1.48, .07))]; [m.ball(x, -.2, z, r, GH, 2, emit=.8) for x, z, r in ((-.4, .5, .02), (.46, .34, .025), (-.3, 1.1, .02), (.5, .7, .018), (-.7, .3, .022))]; [m.ball(x, y, -.02, r, GH2, 2, (1.6, 1.2, .4), emit=.3) for x, y, r in ((-.5, -.3, .14), (.0, -.4, .16), (.46, -.26, .14))]
    return b, fa.props(f)
def springtide():
    b = fa.body('tide', ['#0c1040', '#26389a', '#5a78e0', '#b0c8ff', '#ffffff'], .88, lambda P, c, l: np.where((c[:, 0] > c[:, 2] + .12), 0, np.where((l > .86) & (S_(c) < .12), 0, 1)), glo=.4)
    def f(m): cres_(m, .0, .34, .86, .56, '#fff2c0', 1.9, .22, .8); [star(m, x, z, r, '#fff2c0', .2, .9) for x, z, r in ((-.62, .5, .06), (.66, 1.28, .07), (-.5, 1.34, .05), (.72, .84, .045))]; m.cyl(0, 0, -.06, .62, .1, '#3a6ae0', 40, .56, bev=.02, gloss=.8); [m.ball(.58 * CO(a), .5 * SI(a), .02 + .02 * (k % 2), .07 + .02 * (k % 3), '#e8f2ff', 2) for k, a in enumerate(np.linspace(0, TAU_, 19)[:-1])]; [m.ring(0, 0, z, q, .012, '#b8ccff', 44, 6, emit=.3) for z, q in ((.05, .5), (.055, .4))]; [m.ball(x, -.34, z, r, '#e4f0ff', 2) for x, z, r in ((-.72, .14, .035), (.74, .16, .03), (-.5, .26, .025), (.5, .3, .03))]
    return b, fa.props(f)
def hurricane():
    b = fa.body('storm', ['#1a2230', '#4a5c74', '#8aa4c0', '#d0e0ee', '#ffffff'], .85, lambda P, c, l: np.where((c[:, 0] > c[:, 2] + .2), 0, 1))
    def f(m):
        for z, r, a, w, L in ((.04, .62, .2, .09, 3.6), (.17, .7, 2.2, .08, 3.6), (.3, .66, 4.1, .065, 3.2), (.56, .74, -.35, .06, 3.9), (.78, .7, -.2, .05, 3.6), (1.0, .6, .1, .045, 3)): cwind(m, z, r, a, a + L, w, '#c8d6e4' if z % .4 < .2 else '#eaf4fa')
        mini(m, A['hut'], -.66, -.2, .62, .34, .3, .3, .6); mini(m, A['cow'], .7, -.16, .84, 1.6, .5, .3, -.5) if 'cow' in A else None; mini(m, A['tree1'], .62, -.3, .3, .5, .3, .2, .7); [fa.bolt(m, x, -.3, z, s, r) for x, z, s, r in ((-.42, .98, .34, .2), (.48, 1.14, .36, -.2), (.02, 1.36, .3, 0))]
    return b, fa.props(f)
def barbecue():
    b = fa.body('furnace', ['#1c0e0a', '#54241a', '#a8482a', '#e88a4a', '#ffe6b0'], .8, lambda P, c, l: np.where((c[:, 0] > .75) | (P[:, 1] > 1.0), 0, 1))
    def f(m):
        # a chef's hat over the flames, a grill in front, tongs in one hand
        m.push(0, .06, 1.12, 0, 1, -.06, .1); m.cyl(0, 0, 0, .23, .2, 'white', 26, bev=.02); [m.ball(.17 * CO(a), .17 * SI(a), .27, .14, 'white', 3) for a in [k * TAU_ / 7 for k in range(7)]]; m.ball(0, 0, .32, .19, 'white', 3); m.pop()
        m.cyl(0, -.42, .16, .4, .05, '#2a2a32', 30, gloss=.5); [m.cyl(-.34 + k * .085, -.42, .215, .012, .0, '#9aa4b0', 6) if 0 else m.box(-.3 + k * .1, -.42, .21, .02, .62 * math.sqrt(max(.05, 1 - ((-.3 + k * .1) / .38) ** 2)), .02, '#aab4c0', .004, gloss=.7) for k in range(7)]; [m.tube([(x - .09, y, .26), (x, y + .02, .275), (x + .09, y, .26)], [.034, .04, .034], c, 10, 0, .5) for x, y, c in ((-.12, -.5, '#c8542a'), (.14, -.46, '#d8683a'), (.0, -.34, '#b8441e'))]; [fa.flame(m, x, -.42, .1, s) for x, s in ((-.3, .4), (.3, .4))]
        m.push(.56, -.16, .42, 0, 1, 0, .3); [m.tube([(a * .02, 0, 0), (a * .06, 0, .22), (a * .025, 0, .46)], .016, '#c8d2dc', 7, 0, .7) for a in (-1, 1)]; m.pop(); [m.ball(x, -.56, z, r, '#f0ebe4', 2) for x, z, r in ((-.16, .36, .035), (-.2, .43, .045), (.2, .38, .04), (.24, .46, .05))]
    return b, fa.props(f)
def avalanche():
    b = fa.body('winter', ['#3a6a94', '#7ab0d8', '#bfe2f8', '#eef8ff', '#ffffff'], .85, lambda P, c, l: np.where(l < .2, 0, 1), glo=.3)
    def f(m):
        rn = random.Random(5); [m.ball(.5 * CO(a) * (1 + .1 * (k % 2)), .42 * SI(a) - .06, .04 + rn.uniform(-.02, .06), rn.uniform(.13, .21), ('white', '#e6f3fc')[k % 2], 3, jig=.05) for k, a in enumerate(np.linspace(0, TAU_, 15)[:-1])]; [m.ball(x, y, z, r, 'white', 3, jig=.04) for x, y, z, r in ((-.6, -.1, .4, .19), (.62, -.12, .46, .22), (-.5, .1, .66, .13), (.52, .08, .74, .14), (.7, -.2, .82, .1), (-.72, -.2, .74, .09))]
        [(m.push(a * .3, .3, .0, 0, 1, 0, a * .34), m.box(0, 0, 0, .09, .03, 1.4, '#e0372a', .012), m.tube([(0, 0, 1.38), (0, -.04, 1.5), (0, -.1, 1.55)], [.05, .045, .03], '#e0372a', 7), m.pop()) for a in (-1, 1)]
        [(m.ball(a * .11, -.29, .79, .1, '#ffb42e', 3, (1.1, .45, .8), gloss=.9, emit=.1), m.ring(a * .11, -.31, .79, .1, .02, '#c8323a', 22, 7, rot=(HP, 0, 0))) for a in (-1, 1)] if 0 else None; m.tube([(-.24, -.2, .4), (0, -.36, .36), (.24, -.2, .4)], [.07, .08, .07], '#e0372a', 10); m.tube([(.16, -.32, .38), (.24, -.42, .24), (.2, -.44, .08)], [.06, .06, .05], '#c82a22', 8)
    return b, fa.props(f)
def deepone():
    b = fa.body('cult', ['#04181a', '#0c4a4a', '#1f7a72', '#6ac8b0', '#eafff4'], .92, lambda P, c, l: np.where((c[:, 0] > .8) & (c[:, 2] < .75), 0, 1), glo=.35)
    def f(m):
        # one big eye behind them, a lure with a light on it, hooks and bubbles
        m.ball(0, .42, 1.0, .5, '#0c3a40', 4, (1.25, .5, .95)); m.ball(0, .2, 1.04, .27, '#ffe27a', 4, (1.25, .4, .95), emit=.5); m.ball(0, .07, 1.04, .13, 'dark', 3, (.55, .4, 1.5)); m.tube([(0, .3, 1.42), (.1, .1, 1.7), (.32, -.1, 1.72), (.42, -.18, 1.56)], [.04, .03, .02, .014], '#1f7a72', 8); m.ball(.42, -.18, 1.48, .08, '#d8fff0', 3, emit=1)
        arm3(m, [(-.7, .2, -.04), (-.9, .1, .3), (-.8, .0, .62), (-.92, -.05, .84), (-1.02, -.05, .74)], .1); arm3(m, [(.7, .2, -.04), (.9, .1, .26), (.82, .0, .54), (.94, -.05, .74), (1.04, -.05, .62)], .1); [m.ball(x, -.3, z, r, '#c8fff0', 2, gloss=.9, emit=.15) for x, z, r in ((-.5, .9, .04), (-.62, 1.1, .03), (.56, .92, .035), (.66, 1.24, .045), (-.3, 1.5, .03))]; m.tube([(-.52, -.34, .5), (-.52, -.34, .3), (-.46, -.34, .2), (-.36, -.34, .2), (-.33, -.34, .29)], [.012, .02, .02, .018, .006], '#c8d2dc', 7, 0, .8)
    return b, fa.props(f)
def blitz():
    b = fa.body('chess', ['#241404', '#6a4410', '#c09030', '#f0d080', '#ffffff'], .9, lambda P, c, l: np.where((c[:, 2] > c[:, 1] + .06) & (l < .6), 1, 0))
    def f(m):
        dial(m, 0, .3, .8, .52, .8); [m.ball(.52 * CO(a), .3, .8 + .52 * SI(a), .035, GO, 2, gloss=.8) for a in [k * TAU_ / 8 + .39 for k in range(8)]]; m.cyl(-.3, .3, 1.24, .1, .1, GO, 16, .04, rot=(0, -.6, 0), gloss=.7); m.cyl(.3, .3, 1.24, .1, .1, GO, 16, .04, rot=(0, .6, 0), gloss=.7); [m.tube([(x, -.36, z), (x + d * .2, -.36, z + .02)], [.004, .022], 'white', 6, .8) for x, z, d in ((-.92, .3, 1), (-.96, .18, 1), (-.9, .06, 1), (.92, .5, -1), (.96, .38, -1))]; m.tube([(-.13, -.33, .12), (.05, -.35, .3), (-.03, -.35, .3), (.12, -.33, .46)], .02, '#e0372a', 6, .4)
    return b, fa.props(f)
def midnight():
    b = fa.body('sam', ['#08061e', '#2a2470', '#5e50c8', '#b0a4f4', '#ffffff'], .9, lambda P, c, l: np.where((c[:, 0] > c[:, 2] + .1) & (l > .5), 0, np.where((l > .8) & (S_(c) < .14), 0, 1)))
    def f(m): moon_(m, -.02, .5, .86, .56); m.tube([(.42, -.16, .5), (.5, -.1, .86), (.54, -.06, 1.2)], [.05, .035, .01], '#d8ccff', 8, .9); [star(m, x, z, r, '#fff2c0', .3, .9) for x, z, r in ((-.72, 1.24, .06), (.7, 1.36, .07), (-.8, .8, .045), (.78, .24, .05), (-.66, .34, .04))]; cres_(m, -.46, -.34, .3, .24, '#c8b8ff', 1.7, .2, .9); [m.ball(x, -.36, z, .02, '#e8dcff', 1, (1.6, .6, .8), emit=.6) for x, z in ((-.3, .1), (.36, .18), (.1, .06), (-.56, .62))]
    return b, fa.props(f)
if __name__ == '__main__':
    main(W10, [], 'names34.txt')
    if len(sys.argv) < 2 or 'g' in sys.argv[1].split(',')[-1:]:
        for f in (ghosttrain, springtide, hurricane, barbecue, avalanche, deepone, blitz, midnight): L = f(); np.savez(f'{HERE}/npz/g_p_{f.__name__}.npz', P=np.concatenate([q[0] for q in L]).astype(np.float32), N=np.concatenate([q[1] for q in L]).astype(np.float32), K=np.concatenate([q[2] for q in L]).clip(0, 255).astype(np.float32))
