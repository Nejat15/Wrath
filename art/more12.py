import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import more11; from more11 import *; from more11 import cloud, star, flame, aura; import more9, more8; from more9 import golden; more2 = more8.more2; body, head, bolt = more8.body, more8.head, more8.bolt
import more; from city import IVO, IVO2, foot
Z = {}
def n(name):
    def d(f): Z[name] = f; return f
    return d
GN, GN2 = '#7fa05a', '#e9e2c4'
def boardtile(m, w=3, s=.32, z=0): [m.box((x - (w - 1) / 2) * s, (y - (w - 1) / 2) * s, z, s, s, .07, GN if (x + y) % 2 else GN2, .008) for x in range(w) for y in range(w)]
def man(m, k, x=0, y=0, z=.07, s=1, r=0): mini(m, A['man_' + k], x, y, z, s, r)
def arrow_(m, x0, z0, x1, z1, y=-.3, c='white', w=.03):
    a = math.atan2(z1 - z0, x1 - x0); m.tube([(x0, y, z0), (x1 - .08 * math.cos(a), y, z1 - .08 * math.sin(a))], w, c, 7, .6); [m.tube([(x1, y, z1), (x1 - .16 * math.cos(a + q), y, z1 - .16 * math.sin(a + q))], w, c, 7, .6) for q in (-.55, .55)]
# ---- the Grandmaster
@n('movec')
def _(m): boardtile(m); man(m, 'n', -.26, .0, s=1.15, r=.9); mini(m, A['hut'], .3, -.24, .07, .5, .3); m.tube([(-.2 + .5 * t, -.2, .75 + .5 * math.sin(math.pi * t)) for t in [k / 14 for k in range(13)]], .028, 'gold', 8, .5); m.push(.27, -.2, .82, 0, 1, 0, 0); m.cyl(0, 0, -.06, .0001, .13, 'gold', 14, .075, emit=.4); m.pop()
@n('checkc')
def _(m): boardtile(m); man(m, 'b', -.3, .2, s=1.0); m.box(.06, -.06, .09, .82, .07, .03, '#ff6a4a', .005, (0, 0, -.78), emit=.8); mini(m, A['house'], .3, -.3, .07, .5, .3); m.ring(.3, -.55, .28, .22, .03, '#ff4a3a', 28, 7, (math.pi / 2, 0, 0), emit=.7); [m.box(.3 + math.cos(a) * .24, -.55, .28 + math.sin(a) * .24 - .02, .12 if k % 2 == 0 else .035, .03, .035 if k % 2 == 0 else .12, '#ff4a3a', .004, emit=.7) for k, a in enumerate((0, math.pi / 2, math.pi, -math.pi / 2))]
@n('pawnc')
def _(m): boardtile(m, 2, .4); man(m, 'p', 0, 0, .07, 1.6)
@n('knightc')
def _(m): boardtile(m, 2, .4); man(m, 'n', 0, .02, .07, 1.35, .75)
@n('bishopc')
def _(m): boardtile(m, 2, .4); man(m, 'b', 0, 0, .07, 1.25, -.4)
@n('rookc')
def _(m): boardtile(m, 2, .4); man(m, 'r', 0, 0, .07, 1.35, .3)
@n('queenc')
def _(m): aura(m, .55, .5, .35, 14); boardtile(m, 2, .4); man(m, 'q', 0, 0, .07, 1.2)
@n('tempo')
def _(m): m.box(0, 0, 0, 1.0, .32, .46, '#8a5a38', .05); m.box(0, 0, .44, 1.04, .34, .05, '#a8703f', .02); [(m.cyl(x, -.15, .24, .17, .04, 'gold', 28, rot=(math.pi / 2, 0, 0), gloss=.7), m.cyl(x, -.185, .24, .145, .015, 'cream', 28, rot=(math.pi / 2, 0, 0)), m.tube([(x, -.21, .24), (x + .11 * math.sin(a), -.21, .24 + .11 * math.cos(a))], .014, 'dark', 6)) for x, a in ((-.25, .6), (.25, -.9))]; m.cyl(-.25, 0, .49, .07, .12, 'red', 18, bev=.02); m.cyl(.25, 0, .49, .07, .05, 'red', 18, bev=.02)
@n('gambit')
def _(m): flame(m, 0, .1, .0, 1.5) if False else None; m.cyl(0, 0, 0, .46, .05, 'stone2', 20, .4); m.push(.04, 0, .14, 0, 1.25, 0, 1.15); mini(m, A['man_p'], 0, 0, 0); m.pop(); [star(m, x, z, r, c, -.2, .7) for x, z, r, c in ((-.3, .5, .2, '#ff8a3a'), (.26, .66, .16, '#ffd24a'), (-.02, .82, .13, '#ff6a4a'))]; [m.ball(x, .05, z, r, '#6a5a52', 2, jig=.08) for x, z, r in ((-.42, .14, .1), (.45, .2, .09))]
@n('promo')
def _(m): boardtile(m, 2, .4); man(m, 'p', -.24, .1, .07, .95); man(m, 'q', .24, -.05, .07, 1.0); arrow_(m, -.26, .86, .12, 1.16, -.2, 'gold', .035)
@n('attackc')
def _(m): boardtile(m); man(m, 'r', -.34, .1, s=.95); man(m, 'n', 0, -.1, s=.95, r=.7); man(m, 'b', .34, .1, s=.95); [arrow_(m, x, .95, x, 1.24, -.1, '#ff6a4a', .03) for x in (-.34, .0, .34)]
@n('lc_chess')
def _(m): aura(m, .55, .56); boardtile(m, 3, .3); man(m, 'q', 0, .06, .07, 1.1); man(m, 'p', -.34, -.2, .07, .9); man(m, 'p', .34, -.2, .07, .9); [(m.cyl(x, -.2, .58, .06, .05, 'gold', 14, .085, gloss=.8)) for x in (-.34, .34)]
@n('q_openg')
def _(m): m.push(0, 0, .1, 0, 1, .55); [m.box(a * .28, 0, .0, .56, .74, .07, '#3f6a4a', .02, (0, a * -.1, 0)) for a in (-1, 1)]; [m.box(a * .27, 0, .06, .5, .68, .06, 'cream', .02, (0, a * -.14, 0)) for a in (-1, 1)]; [m.box(-.27 + (x - 1) * .13, (y - 1) * .13, .125, .125, .125, .01, GN if (x + y) % 2 else '#f4ecd0', 0, (0, .14, 0)) for x in range(3) for y in range(3)]; [m.box(.27, .22 - k * .11, .125, .34, .03, .012, '#a89878', 0, (0, -.14, 0)) for k in range(5)]; m.pop(); man(m, 'r', -.28, .12, .3, .8)
@n('q_endg')
def _(m): boardtile(m, 3, .3); man(m, 'q', -.1, .1, .07, 1.05); m.push(.3, -.22, .13, .5, 1.0, 0, 1.45); mini(m, A['man_p'], 0, 0, 0); m.pop(); star(m, .34, .72, .13, G, -.2); star(m, -.42, .86, .09, G, -.2)
@n('q_enpas')
def _(m): boardtile(m, 3, .3); man(m, 'p', 0, 0, .07, 1.35); [m.tube([(x * .34, -.1, .3), (x * .52, -.1, .3)], .03, '#ff8a4a', 7, .6) for x in (-1, 1)]; [m.ball(x * .56, -.1, .3, .07, '#ff8a4a', 2, emit=.6) for x in (-1, 1)]; m.ball(0, -.42, .16, .07, '#ff8a4a', 2, emit=.6)
# ---- the Painter
RE, BL, YE, PU, OG, GE, DK = '#e0443a', '#3f7fe0', '#f7c62f', '#8a4fd0', '#f08a2e', '#4fb04a', '#4a3040'
def blobp(m, c, x=0, y=0, z=0, s=1, h=.05): m.cyl(x, y, z, .3 * s, h, c, 26, .27 * s, bev=.015, gloss=.9); [m.cyl(x + .3 * s * math.cos(a), y + .3 * s * math.sin(a), z, r * s, h * .9, c, 16, r * s * .85, bev=.01, gloss=.9) for a, r in ((.4, .12), (1.5, .09), (2.5, .14), (3.8, .1), (5.0, .13))]
def can(m, c, x=0, y=0, z=0, s=1, tilt=0): m.push(x, y, z, 0, s, 0, tilt); m.cyl(0, 0, 0, .2, .32, 'steel', 26, bev=.01, gloss=.7); m.cyl(0, 0, .07, .204, .16, c, 26); m.ring(0, 0, .32, .2, .016, 'steel2', 28, 6, gloss=.7); m.cyl(0, 0, .3, .18, .015, c, 24, gloss=.9); [m.box(-.12 + k * .1, -.2, .2 - h, .05, .03, h + .1, c, .015, gloss=.8) for k, h in ((0, .06), (1, .12), (2, .03))]; m.pop()
def brushp(m, c, x=0, y=0, z=0, a=.5, s=1): m.push(x, y, z, 0, s, 0, a); m.cyl(0, 0, .3, .035, .55, 'wood', 12, .05, bev=.01); m.cyl(0, 0, .2, .06, .12, 'gold', 14, gloss=.8); m.cyl(0, 0, .02, .02, .19, '#e8d0a0', 14, .06); m.cyl(0, 0, -.02, .012, .1, c, 14, .05, gloss=.8); m.pop()
for k, c in (('redp', RE), ('bluep', BL), ('yellp', YE)): Z[k] = lambda m, c=c: (blobp(m, c, -.1, -.1, 0, 1.25), can(m, c, -.12, .12, .05, 1.15), brushp(m, c, .32, -.1, .08, .38, 1.05))
@n('popc')
def _(m): blobp(m, RE, -.16, 0, 0, 1.1); blobp(m, BL, .2, .06, .01, 1.0); blobp(m, PU, .03, .02, .03, .6); [m.tube([(x * .25, -.05, .1), (x * .6, -.05, .1 + z * .6), (x, -.05, z)], [.05, .045, .02], c, 9, 0, .8) for x, z, c in ((-.44, .5, RE), (-.2, .78, OG), (.06, .92, YE), (.28, .74, GE), (.5, .46, BL))]; [m.ball(x, -.05, z, r, c, 2, gloss=.8) for x, z, r, c in ((-.48, .58, .075, RE), (-.22, .9, .08, OG), (.06, 1.04, .09, YE), (.31, .86, .075, GE), (.55, .54, .07, BL))]
@n('bucket')
def _(m): m.push(.1, 0, .52, 0, 1.35, 0, -1.9); m.cyl(0, 0, -.16, .16, .32, 'steel', 26, .22, bev=.01, gloss=.7); m.cyl(0, 0, .13, .2, .02, GE, 24, gloss=.9); m.ring(0, 0, .16, .22, .018, 'steel2', 28, 6, gloss=.7); m.pop(); m.tube([(-.1, 0, .46), (-.24, 0, .4), (-.32, 0, .22), (-.34, 0, .04)], [.12, .11, .09, .11], GE, 12, 0, .8); blobp(m, GE, -.3, -.04, 0, 1.0)
@n('splatp')
def _(m): [blobp(m, c, x, y, 0, s) for x, y, s, c in ((-.3, .1, .8, RE), (.28, .2, .7, BL), (.1, -.2, .85, YE), (-.36, -.28, .45, GE), (.46, -.12, .4, PU))]; [m.ball(x, -.1, z, r, c, 2, (1, 1, 1.3), gloss=.8) for x, z, r, c in ((-.2, .5, .07, RE), (.1, .72, .08, YE), (.34, .5, .06, BL), (-.36, .8, .05, PU), (.3, .9, .05, GE))]
@n('varnish')
def _(m): can(m, '#f0d9a0', .16, .1, 0, 1.3); m.box(-.24, -.1, .0, .6, .4, .05, '#a8683a', .02); m.box(-.24, -.1, .05, .52, .34, .02, '#ffdf9a', .01, gloss=1, emit=.12); star(m, -.34, .36, .12, 'white', -.3, .9); star(m, -.12, .22, .07, 'white', -.3, .9); brushp(m, '#ffdf9a', -.08, -.1, .1, -.5, .9)
@n('wetp')
def _(m): m.box(0, 0, .02, .07, .07, .62, 'wood', .01); m.box(0, -.05, .4, .82, .06, .5, 'cream', .03, (0, .06, 0)); [m.box(x, -.09, .44, .09, .03, h, c, .03, gloss=.8) for x, h, c in ((-.3, .38, RE), (-.15, .3, YE), (0, .4, BL), (.15, .26, GE), (.3, .36, PU))]; [m.ball(x, -.1, z, .045, c, 2, (1, .6, 1.4), gloss=.8) for x, z, c in ((-.3, .36, RE), (0, .32, BL), (.3, .38, PU))]; blobp(m, RE, 0, -.1, 0, .6)
@n('stripes')
def _(m): m.box(0, 0, 0, 1.0, .9, .08, '#8fc25c', .02); [m.box(0, (k - 1) * -.28, .08, 1.0, .22, .03, c, .02, gloss=.8) for k, c in enumerate((RE, BL, YE))]; m.push(.3, 0, .28, 0, 1); m.cyl(0, -.42, 0, .11, .84, 'cream', 22, rot=(-math.pi / 2, 0, 0)); [m.cyl(0, -.42 + k * .28, 0, .118, .26, c, 22, rot=(-math.pi / 2, 0, 0), gloss=.6) for k, c in enumerate((YE, BL, RE))]; m.tube([(0, .46, 0), (0, .54, 0), (.0, .54, .3), (.0, 0, .3), (.0, 0, .6)], .025, 'steel2', 7, 0, .6); m.pop()
@n('exhib')
def _(m): m.box(0, 0, .12, 1.0, .08, .8, 'gold', .03, gloss=.8); m.box(0, -.04, .19, .86, .05, .66, 'cream', .01); [m.ball(x, -.07, z, r, c, 2, (1, .25, 1), gloss=.6) for x, z, r, c in ((-.24, .62, .15, RE), (.12, .66, .18, YE), (.28, .4, .14, BL), (-.12, .36, .17, GE), (.05, .5, .1, PU), (-.32, .42, .08, OG))]; [m.tube([(a * .12, 0, .92), (0, 0, 1.08)], .014, 'dark', 6) for a in (-1, 1)]; [m.tube([(x * .56, -.05, .55), (x * .68, -.05, .55)], .025, 'gold', 6, .7) for x in (-1, 1)]
@n('monoc')
def _(m): aura(m, .45, .5, .36, 12); [(m.push(x, y, 0, r, s), mini(m, A['house'], 0, 0, 0), m.pop()) for x, y, r, s in ((-.27, .05, .3, .72), (.27, .05, .3, .72))]; [m.ball(x, y, z, .1, c, 2, (1.2, 1, .5), gloss=.8) for x, y, z, c in ((-.34, -.1, .46, RE), (-.2, -.08, .5, BL), (-.27, -.24, .3, YE), (.2, -.1, .46, RE), (.34, -.08, .5, BL), (.27, -.24, .3, YE))]; blobp(m, DK, 0, -.2, 0, .8, .03)
@n('lc_paint')
def _(m): aura(m, .5, .56); cloud(m, 0, .02, .82, .8, 'white'); [m.ball(x, -.05, z, .05, c, 2, (1, 1, 1.6), gloss=.8) for x, z, c in ((-.3, .56, RE), (-.12, .44, YE), (.08, .58, BL), (.26, .46, GE), (-.22, .32, PU), (.14, .32, OG))]; [blobp(m, c, x, y, 0, s) for x, y, s, c in ((-.24, 0, .8, RE), (.24, .04, .8, BL), (0, -.16, .7, YE))]
@n('q_primer')
def _(m): can(m, 'white', -.1, .05, 0, 1.6); brushp(m, 'white', .4, -.12, .1, .3, 1.1); blobp(m, 'white', .1, -.24, 0, .8)
@n('q_glossp')
def _(m): m.ball(0, 0, .42, .4, PU, 4, gloss=1); m.ball(-.16, -.3, .62, .1, 'white', 2, (1.3, .5, 1), rot=(0, .5, 0), emit=.9); [star(m, x, z, r, 'white', -.4, .9) for x, z, r in ((.34, .8, .13), (-.4, .22, .09))]
@n('q_runnyp')
def _(m): m.box(0, .02, .1, .9, .1, .82, '#d8c9a8', .03); [(m.box(x, -.05, z, .12, .05, .92 - z, c, .05, gloss=.8), m.ball(x, -.06, z + .02, .075, c, 2, (1, .7, 1.2), gloss=.8)) for x, z, c in ((-.32, .4, RE), (-.16, .2, OG), (0, .5, YE), (.16, .28, GE), (.32, .12, BL))]
# ---- the Snowball
def ball_(m, x=0, y=0, z=0, s=1): mini(m, A['sball'], x, y, z, s)
def stuck_(m, x, y, z, s, P=((.6, .3, 'hut', .5), (2.4, .5, 'house', .45), (1.3, -.25, 'hut2', .42))):
    ball_(m, x, y, z, s)
    for a, b, k, q in P: m.push(x + .46 * s * math.cos(a) * math.cos(b), y - .46 * s * abs(math.sin(a)) * math.cos(b), z + s * (.5 + .46 * math.sin(b)), 0, q * s, .9 if b < .2 else .5, (math.cos(a)) * .9); mini(m, A[k], 0, 0, 0); m.pop()
def speed(m, x, P): [m.box(x, 0, z, w, .025, .035, 'white', .01, emit=.4) for z, w in P]
@n('pushb')
def _(m): stuck_(m, .1, 0, 0, .95); speed(m, -.58, ((.2, .26), (.42, .34), (.64, .26)))
@n('kickb')
def _(m): ball_(m, .22, 0, .12, .72); m.push(-.3, -.05, .1, 0, 1, 0, -.35); m.box(0, 0, 0, .42, .2, .17, '#a8503a', .06); m.box(-.12, 0, .14, .2, .2, .3, '#a8503a', .05); m.box(-.12, 0, .4, .22, .22, .07, 'cream', .02); m.box(0, 0, -.04, .44, .21, .05, 'dark', .015); m.pop(); [star(m, x, z, r, G, -.3) for x, z, r in ((-.02, .56, .1), (.02, .12, .07))]
@n('packs')
def _(m): ball_(m, 0, .05, .02, .9); [hand_(m, a * .46, .46, 1.15, 0 if a < 0 else math.pi, y=-.12) for a in (-1, 1)]
@n('curlb')
def _(m): ball_(m, .26, -.05, .02, .62); m.tube([(-.48, 0, .06), (-.44, 0, .5), (-.3, 0, .74), (-.06, 0, .8), (.16, 0, .74)], [.02, .035, .045, .05, .055], '#8fd0f0', 9, .4); m.push(.24, 0, .7, 0, 1, 0, 2.2); m.cyl(0, 0, -.02, .1, .17, '#8fd0f0', 14, 0, emit=.4); m.pop()
@n('hopb')
def _(m): m.cyl(0, 0, -.02, .56, .06, 'stone2', 22, .5, bev=.015); stuck_(m, 0, .05, .22, .8); [m.box(x, -.3, z, .045, .03, .2, 'white', .01, (0, a, 0), emit=.4) for x, z, a in ((-.52, .16, -.8), (.52, .16, .8), (-.32, .06, -1.2), (.32, .06, 1.2))]; [m.ball(x, -.25, .06, .07, 'white', 2) for x in (-.4, -.2, .22, .42)]
@n('snowf')
def _(m): cloud(m, 0, .05, .82, .95, 'white')
for x, z, r in ((-.32, .5, .1), (.02, .38, .12), (.32, .52, .1), (-.18, .16, .09), (.22, .14, .09)):
    f = Z['snowf']; Z['snowf'] = lambda m, f=f, x=x, z=z, r=r: (f(m), [m.tube([(x - r * math.cos(a), -.1, z - r * math.sin(a)), (x + r * math.cos(a), -.1, z + r * math.sin(a))], .018, 'white', 6, .7) for a in (0, math.pi / 3, 2 * math.pi / 3)])
@n('downh')
def _(m): m.poly([(-.56, 0), (.56, 0), (.56, .1), (-.56, .6)], 0, .5, 'white') if False else (m.push(0, .2, 0, 0, 1, math.pi / 2), m.poly([(-.58, 0), (.58, 0), (.58, .08), (-.58, .62)], 0, .46, '#eaf4fb'), m.pop()); ball_(m, -.05, 0, .36, .5); speed(m, -.42, ((.9, .2), (.76, .16))); mini(m, A['hut'], .46, -.06, .1, .42, .2)
@n('rockc')
def _(m): m.ball(0, .05, .46, .46, '#f6fbff', 4, jig=.012); m.ball(-.02, -.22, .48, .3, '#c4d8e8', 3, (1, .7, 1)); m.ball(0, -.34, .48, .22, '#8a8078', 1, (1, .8, 1), jig=.12); [m.ball(x, -.44, z, .05, '#a89c90', 1, jig=.2) for x, z in ((-.08, .56), (.1, .44))]
@n('burst')
def _(m): [m.ball(.12 * math.cos(a), 0, .46 + .12 * math.sin(a), .16, '#f6fbff', 2, jig=.06) for a in (0, 1.2, 2.5, 3.7, 5)]; [(m.push(x, -.1, z, 0, s, 0, r), mini(m, A[k], 0, 0, -.1), m.pop()) for x, z, k, s, r in ((-.44, .72, 'hut', .42, -.8), (.44, .74, 'house', .4, .7), (0, .98, 'hut2', .4, .1), (-.46, .2, 'house', .34, -2), (.46, .2, 'hut', .38, 2))]; [m.tube([(.2 * math.cos(a), -.05, .46 + .2 * math.sin(a)), (.36 * math.cos(a), -.05, .46 + .36 * math.sin(a))], .02, 'white', 6, .6) for a in (.65, 1.57, 2.5, -.55, -2.6)]
@n('roundt')
def _(m): m.cyl(0, 0, 0, .38, .12, '#ecd6a4', 32, .36, bev=.02); m.cyl(0, 0, .1, .3, .06, '#8fc25c', 30, .28, bev=.02); mini(m, A['house'], -.04, .04, .15, .5, .3); m.ring(0, 0, .1, .52, .03, '#8fd0f0', 44, 7, emit=.4); ball_(m, .34, -.42, .02, .4)
@n('lc_flake')
def _(m): aura(m, .56, .56); ball_(m, 0, 0, 0, .62); ball_(m, 0, 0, .52, .42); m.cyl(0, 0, .9, .2, .04, 'dark', 22); m.cyl(0, 0, .93, .13, .2, 'dark', 20); m.cyl(0, -.2, .72, .035, .2, '#f08a2e', 10, 0, rot=(math.pi / 2, 0, 0)); [m.ball(a * .075, -.19, .8, .025, 'dark', 1) for a in (-1, 1)]; [m.ball(0, -.31, z, .032, 'dark', 1) for z in (.2, .34, .46)]; [m.tube([(a * .28, 0, .38), (a * .5, -.05, .56), (a * .6, -.05, .7)], .02, 'wood', 6) for a in (-1, 1)]
@n('q_fresh_')
def _(m): m.box(0, 0, 0, .9, .8, .12, '#b9834f', .03); m.box(0, 0, .11, .92, .82, .1, 'white', .04); mini(m, A['tree1'], .05, .1, .2, 1.1); [m.ball(x, y, z, r, 'white', 2, (1.2, 1, .7)) for x, y, z, r in ((-.17, .16, .52, .13), (.27, .22, .5, .12), (.1, -.05, .44, .13))]
@n('q_snowpl')
def _(m): m.box(.1, 0, .14, .62, .4, .24, 'red', .05); m.box(.24, 0, .36, .32, .38, .24, 'red', .04); m.box(.1, 0, .4, .02, .3, .15, 'glass2', .005, gloss=.9); [m.cyl(x, y, .12, .12, .08, 'dark', 20, rot=(math.pi / 2, 0, 0)) for x in (-.08, .3) for y in (-.18, .26)]; m.push(-.36, 0, 0, 0, 1, 0, -.15); m.box(0, 0, 0, .07, .62, .4, '#f0c04a', .02, gloss=.5); m.pop(); [m.ball(-.5, y, .08 + z, r, 'white', 2) for y, z, r in ((-.2, 0, .13), (.02, .02, .15), (.2, 0, .12), (-.06, .14, .1))]
@n('q_compc')
def _(m): m.ball(0, 0, .42, .4, '#a9def5', 1, gloss=1, emit=.08); [m.box(x, y, z, .16, .16, .3, '#d8f2ff', .03, (a, b, 0), gloss=1, emit=.1) for x, y, z, a, b in ((-.3, -.1, .6, 0, -.7), (.3, -.1, .6, 0, .7), (0, -.1, .72, .2, 0))]; star(m, .36, .3, .1, 'white', -.4, .9)
# ---- the Sneeze
SG, SG2 = '#a8cf5a', '#7fae3a'
def mug(m, x=0, z=.46, s=1, mouth='sad', col='#f0c29a'):          # a round face with a cold
    m.ball(x, 0, z, .4 * s, col, 4, (1, .85, .98)); [m.ball(x + a * .4 * s, .02, z, .08 * s, col, 2, (.6, .8, 1)) for a in (-1, 1)]; m.ball(x, .05, z + .22 * s, .37 * s, '#7a4a2a', 3, (1.02, .85, .62)); [m.ball(x + a * .24 * s, -.27 * s, z - .08 * s, .07 * s, '#f09a86', 2, (1, .4, .7)) for a in (-1, 1)]
    [m.tube([(x + a * .2 * s, -.31 * s, z + .1 * s), (x + a * .13 * s, -.35 * s, z + .06 * s), (x + a * .06 * s, -.34 * s, z + .1 * s)], .02 * s, 'dark', 6) for a in (-1, 1)]; m.ball(x, -.38 * s, z - .03 * s, .085 * s, '#e0503a', 3)
    if mouth == 'open': m.ball(x + .03, -.31 * s, z - .2 * s, .1 * s, '#8a2f2a', 2, (1, .5, .95))
    else: m.tube([(x - .09 * s, -.33 * s, z - .24 * s), (x, -.35 * s, z - .19 * s), (x + .09 * s, -.33 * s, z - .24 * s)], .018 * s, 'dark', 6)
def drops_(m, P, c=SG): [m.ball(x, -.1, z, r, c, 2, (1, .8, 1), gloss=.7) for x, z, r in P]
def illhouse(m, k='house', x=0, y=0, z=0, s=1, r=.25): mini(m, A[k], x, y, z, s, r); [m.ball(x + a * .12 * s, y - .3 * s, z + .4 * s, .055 * s, 'white', 2, (1, .5, 1)) for a in (-1, 1)]; [m.ball(x + a * .115 * s, y - .33 * s, z + .385 * s, .026 * s, 'dark', 1) for a in (-1, 1)]; m.ball(x, y - .33 * s, z + .28 * s, .06 * s, '#e0503a', 2)
@n('sneezec')
def _(m): mug(m, -.24, .46, .95, 'open'); [m.tube([(.0, -.36, .27), (x, -.3, z)], [.035, .012], '#dff0b0', 6, .3) for x, z in ((.42, .5), (.54, .28), (.42, .08))]; drops_(m, ((.46, .58, .07), (.62, .32, .09), (.48, .06, .07), (.28, .46, .045), (.34, .16, .05), (.64, .54, .045), (.64, .12, .045)))
@n('achoo')
def _(m): illhouse(m, 'house', -.16, .1, 0, 1.0); m.tube([(.12, -.2, .3), (.3, -.2, .34)], .03, SG, 7, .3); star(m, .38, .36, .24, SG, -.25, .3); star(m, .38, .36, .15, '#e4f4b4', -.3, .5); drops_(m, ((.6, .6, .05), (.62, .2, .06), (.2, .62, .045)))
@n('cough')
def _(m): illhouse(m, 'house', -.22, .1, 0, .95); [m.ball(x, -.15, z, r, '#e8efcf', 2, jig=.04) for x, z, r in ((.14, .28, .09), (.28, .34, .13), (.44, .3, .15), (.36, .46, .1), (.52, .44, .1))]
@n('fever')
def _(m): m.push(0, 0, .5, 0, 1, 0, .5); m.cyl(0, 0, -.32, .075, .72, 'white', 18, bev=.02, gloss=.7); m.ball(0, 0, .4, .078, 'white', 2, gloss=.7); m.cyl(0, 0, -.42, .06, .14, 'steel', 16, .075, gloss=.8); m.ball(0, 0, -.42, .075, '#e0402e', 2, gloss=.7); m.box(0, -.07, -.28, .035, .02, .56, '#e0402e', .008, emit=.4); [m.box(.03, -.075, -.2 + k * .1, .05, .012, .014, 'dark', 0) for k in range(6)]; m.pop(); flame(m, -.34, .0, .1, .55); flame(m, .38, .05, .16, .42)
@n('runnyn')
def _(m): mug(m, 0, .56, 1.15); [m.tube([(a * .055, -.45, .47), (a * .065, -.47, .32), (a * .06, -.47, h)], [.032, .036, .045], SG, 9, .1, .8) for a, h in ((-1, .16), (1, .08))]; [m.ball(a * .06, -.47, h, .055, SG, 2, (1, 1, 1.2), gloss=.8) for a, h in ((-1, .14), (1, .06))]
@n('shakeh')
def _(m): hand_(m, -.3, .45, 1.25, 0); hand_(m, .3, .42, 1.25, math.pi, '#c98f68'); drops_(m, ((0, .78, .06), (-.16, .7, .045), (.16, .72, .05), (0, .14, .05), (.12, .2, .035)))
@n('sickd')
def _(m): m.box(0, 0, .08, 1.0, .6, .14, 'wood', .03); [m.box(x, y, 0, .07, .07, .12, 'wood2', .01) for x in (-.44, .44) for y in (-.24, .24)]; m.box(-.47, 0, .1, .06, .62, .5, 'wood2', .03); m.box(0, 0, .2, .94, .56, .12, 'white', .05); mini(m, A['hut'], -.26, .02, .28, .52, 1.4); m.box(.16, 0, .26, .62, .58, .16, '#5f9fd8', .06); [m.box(.02 + k * .2, 0, .27, .05, .59, .165, '#f4e3cc', .04) for k in range(3)]; [more11.more4.zed(m, x, z, s) for x, z, s in ((-.1, .78, .05), (.06, .92, .065))] if False else None
@n('chills')
def _(m): illhouse(m, 'house', 0, .06, 0, 1.05); [m.tube([(a * (.46 + .05 * (k % 2)), -.1, .1 + k * .1) for k in range(7)], .02, '#8fd0f0', 6, .5) for a in (-1, 1)]; m.box(0, -.1, .1, .62, .34, .1, '#5f9fd8', .04); m.box(.16, -.3, -.02, .1, .05, .2, '#5f9fd8', .02); [m.box(.02 + a * .16, -.275, .1, .05, .02, .1, 'white', .004) for a in (-1, 0, 1)]
@n('superb')
def _(m): illhouse(m, 'hut', -.27, .06, 0, .85, .2); illhouse(m, 'hut', .27, .06, 0, .85, -.1); m.push(0, -.2, .86, 0, 1.1); [m.ball(a * .07, 0, 0, .1, '#ff7a8a', 2, (1, .7, 1)) for a in (-1, 1)]; m.cyl(0, 0, -.2, .001, .19, '#ff7a8a', 16, .15); m.pop(); drops_(m, ((-.1, .6, .04), (.14, .62, .05)))
@n('flu')
def _(m): aura(m, .48, .5, .36, 12, SG); m.ball(0, 0, .46, .33, SG, 3, jig=.02, gloss=.4); [(m.tube([(.3 * math.cos(a), -.05, .46 + .3 * math.sin(a)), (.44 * math.cos(a), -.05, .46 + .44 * math.sin(a))], .035, SG2, 7), m.ball(.47 * math.cos(a), -.05, .46 + .47 * math.sin(a), .065, SG2, 2)) for a in [k * math.tau / 9 + .2 for k in range(9)]]; [(m.ball(a * .12, -.3, .52, .075, 'white', 2, (1, .5, 1)), m.ball(a * .11, -.335, .51, .036, 'dark', 1), m.box(a * .13, -.33, .6, .15, .04, .035, '#4a6a1a', .01, (0, a * -.4, 0))) for a in (-1, 1)]; m.tube([(-.13, -.31, .33), (-.05, -.33, .37), (.05, -.33, .37), (.13, -.31, .33)], .02, '#4a6a1a', 6)
@n('lc_germ')
def _(m): aura(m, .5, .58, .36, 14, SG); illhouse(m, 'house', 0, .14, 0, .8); illhouse(m, 'hut', -.36, -.12, 0, .6, .4); illhouse(m, 'hut', .36, -.12, 0, .6, -.2); drops_(m, ((-.2, .8, .06), (.1, .92, .07), (.3, .74, .05), (-.4, .6, .05), (.46, .56, .045)))
@n('q_kinderg')
def _(m): [m.box(x, y, z, .26, .26, .26, c, .03, (0, 0, r)) for x, y, z, c, r in ((-.2, 0, 0, RE, .2), (.16, .02, 0, BL, -.15), (-.02, 0, .27, YE, .4))]; m.ball(.42, -.16, .12, .12, SG, 2); [m.ball(.42 + a * .04, -.27, .14, .016, 'dark', 1) for a in (-1, 1)]; drops_(m, ((-.4, .5, .05), (.3, .62, .055), (.44, .46, .035)))
@n('q_airb')
def _(m): m.box(0, .04, .02, .72, .1, .86, 'cream', .03); m.box(0, 0, .1, .56, .08, .7, '#8fd0f0', .01, gloss=.7); m.box(0, -.04, .1, .04, .05, .7, 'cream', .005); m.box(0, -.04, .42, .56, .05, .04, 'cream', .005); [m.tube([(-.62 + k * .1, -.2, z + .035 * math.sin(k * 1.1)) for k in range(13)], .022, 'white', 6, .5) for z in (.28, .5, .7)]; drops_(m, ((-.3, .6, .055), (.2, .4, .06), (.46, .62, .05)))
@n('q_mutat')
def _(m): m.box(0, 0, .02, .6, .3, .32, '#f0c04a', .04); m.box(0, 0, .3, .62, .32, .04, '#c99a2a', .015); [m.box(x, .04, .3, .2, .06, .3 + h, 'white', .03, (0, a, 0)) for x, h, a in ((-.14, .1, -.2), (.06, .16, .05), (.2, .06, .3))]; m.ball(0, -.17, .18, .1, SG, 2, (1, .5, 1)); drops_(m, ((-.4, .6, .05), (.42, .66, .055)))
# ---- the gods
more2.SK += ['#cfe08a', '#f3cba6', '#dcecf8', '#f0c8a8']; more2.more.NC.update({33: '#e0503a', 34: '#e8a882', 35: '#f08a2e', 36: '#e09a7a'}); exec(more2.more.src, more2.more.FA.__dict__); head = more2.more.FA.head
@n('g_chess')
def _(m): body(m, IVO, 'gold', w=1.05); [m.box((x - 1.5) * .12, -.345 + abs(x - 1.5) * .02, .04 + y * .1, .115, .03, .095, '#3a3040' if (x + y) % 2 else '#f2e6cc', .004) for x in range(4) for y in range(3)]; head(m, 34, eyes='#4a3a2a', nose=1.1, brow='#d8d0c0', mouth=None); m.ball(0, -.2, .43, .11, '#e8e0d0', 2, (1.1, .6, 1.3)); m.cyl(0, .02, .8, .24, .08, 'gold', 26, .26, bev=.015, gloss=.8); [m.box(.23 * math.cos(a), .02 + .23 * math.sin(a), .86, .09, .06, .13, 'gold', .015, (0, 0, a + math.pi / 2), gloss=.8) for a in [k * math.tau / 7 for k in range(7)]]; m.ball(0, .02, .88, .19, '#8a3040', 2, (1, 1, .7)); mini(m, A['man_n'], .5, -.2, .1, .62, .7); m.ball(.48, -.22, .1, .08, more2.SK[34], 2); mini(m, A['man_r'], -.52, -.16, .1, .55); m.ball(-.5, -.2, .1, .08, more2.SK[34], 2)
@n('g_paint')
def _(m): body(m, 'white', RE, w=1.1); [m.ball(x, -.36 + abs(x) * .3, z, r, c, 2, (1, .3, 1), gloss=.7) for x, z, r, c in ((-.12, .22, .07, RE), (.1, .12, .08, BL), (.2, .3, .05, YE), (-.22, .06, .05, GE), (0, .34, .045, PU))]; head(m, 36, eyes='#3a2a20', nose=1.2, brow='#4a2f20', mouth='smile'); more2.stache(m, '#4a2f20', .9) if False else None; m.ball(.05, .03, .86, .3, '#8a3a6a', 3, (1.15, 1.05, .42)); m.cyl(.05, .03, .95, .018, .1, '#8a3a6a', 8); m.push(-.5, -.16, .2, 0, 1, .4, .1); m.cyl(0, 0, 0, .24, .04, '#a8683a', 28, bev=.01); [m.ball(.14 * math.cos(a), .14 * math.sin(a), .05, .055, c, 2, (1, 1, .6), gloss=.8) for a, c in ((.4, RE), (1.5, YE), (2.6, BL), (3.8, GE), (5.2, PU))]; m.pop(); brushp(m, BL, .5, -.2, .36, .2, .85); m.ball(.53, -.2, .5, .08, more2.SK[36], 2)
@n('g_flake')
def _(m): m.ball(0, 0, .14, .42, '#f6fbff', 4, (1, 1, .95), jig=.01); m.ball(0, -.02, .62, .3, '#f6fbff', 4, jig=.01); [m.ball(a * .11, -.29, .69, .036, 'dark', 2) for a in (-1, 1)]; m.cyl(0, -.28, .6, .055, .3, '#f08a2e', 14, .008, rot=(math.pi / 2, 0, 0)); [m.ball(-.12 + k * .06, -.285 - (.012 if 0 < k < 4 else 0), .5 - (.03 if 0 < k < 4 else 0), .018, 'dark', 1) for k in range(5)]; m.ring(0, -.01, .38, .26, .06, RE, 34, 9); m.box(.2, -.27, .12, .11, .05, .26, RE, .03, (0, .15, 0)); m.cyl(0, 0, .86, .3, .04, '#3a3040', 28, bev=.01); m.cyl(0, 0, .89, .19, .26, '#3a3040', 26, .2, bev=.01); m.cyl(0, 0, .9, .196, .06, RE, 26); [m.tube([(a * .36, -.02, .22), (a * .54, -.1, .4), (a * .6, -.12, .52)], .025, 'wood2', 7) for a in (-1, 1)]; [m.tube([(a * .58, -.11, .47), (a * .68, -.12, .5)], .016, 'wood2', 6) for a in (-1, 1)]; [m.ball(0, -.41 + abs(z - .14) * .1, z, .035, 'dark', 1) for z in (.0, .14, .27)]
@n('g_germ')
def _(m): body(m, '#6f9fd0', 'white', w=1.12); head(m, 33, eyes='#4a6a1a', nose=2.0, brow='#5a7a2a', mouth=None); m.tube([(-.1, -.26, .44), (0, -.28, .47), (.1, -.26, .44)], .018, '#4a6a1a', 6); [m.ball(a * .2, -.2, .56, .05, '#f0a48a', 1, (1, .4, .7)) for a in (-1, 1)]; m.ball(.035, -.38, .5, .035, SG, 2, (1, 1, 1.6), gloss=.8); m.ring(0, -.01, .4, .24, .07, YE, 32, 9); m.box(-.16, -.28, .14, .12, .06, .26, YE, .03, (0, -.1, 0)); m.cyl(0, .02, .78, .27, .14, '#d8e4f0', 24, .22, bev=.03, gloss=.5); m.cyl(0, .02, .9, .06, .05, '#e0402e', 14); m.push(.5, -.2, .26, 0, 1, 0, .25); m.box(0, 0, 0, .26, .03, .26, 'white', .02); m.pop(); m.ball(.44, -.2, .22, .08, more2.SK[33], 2); m.push(-.5, -.18, .28, 0, .55, 0, -.4); m.cyl(0, 0, -.2, .06, .55, 'white', 14, bev=.02, gloss=.6); m.box(0, -.06, -.12, .03, .02, .4, '#e0402e', .005, emit=.4); m.ball(0, 0, -.2, .08, '#e0402e', 2); m.pop(); m.ball(-.47, -.18, .22, .08, more2.SK[33], 2)
if __name__ == '__main__':
    bad = []
    for k, f in Z.items():
        try: m = Model(k); f(m); A_, N, K = finish(m, 32, .3, False, .62); np.savez(HERE + f'/npz/{k}.npz', P=np.stack([A_[:, 0], A_[:, 2], -A_[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e: bad.append(f'{k}: {type(e).__name__} {e}')
    NEW = ['chess', 'paint', 'flake', 'germ']
    for k in NEW:
        try: golden(k)
        except Exception as e: bad.append(f'gold {k}: {type(e).__name__} {e}')
    print('BAD', bad); open(HERE + '/names13.txt', 'w').write(','.join(list(Z) + ['q_lb_' + k for k in NEW])); print(len(Z))
