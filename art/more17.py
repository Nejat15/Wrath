# the Wrecker, the Balloonist, the Jeweller, the Digger, the Folder and the Photographer
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import more16; from more16 import *
Z = {}
def n(name):
    def d(f): Z[name] = f; return f
    return d
FA = more2.more.FA
YE, YE2, ID, ID2 = '#f2b12e', '#c98a1e', '#4a515c', '#6a7380'
# ---- the Wrecker
def wball(m, x=0, z=.3, r=.24, y=0): m.push(x, y, z); m.ball(0, 0, 0, r, ID, 4, gloss=.55); m.ball(-r * .32, -r * .6, r * .42, r * .2, '#8a94a2', 3, (1.2, .5, .8), emit=.1); m.cyl(0, 0, r * .9, r * .28, r * .3, ID2, 16, bev=.01, gloss=.6); m.ring(0, 0, r * 1.36, r * .2, r * .07, ID2, 18, 7, rot=(PI / 2, 0, 0), gloss=.6); m.pop()
def chain_(m, P, r=.035, c=ID2):
    for a, b in zip(P, P[1:]):
        d = Vector(b) - Vector(a); k_ = max(1, int(d.length / (r * 2.1)))
        for q in range(k_): p = Vector(a) + d * ((q + .5) / k_); m.push(p.x, p.y, p.z, 0, 1, 0, math.atan2(d.x, d.z)); m.ring(0, 0, 0, r, r * .32, c, 12, 6, rot=(PI / 2, 0, PI / 2 if q % 2 else 0), gloss=.6); m.pop()
def lattice(m, a, b, w=.08, c=YE, k=7):
    a, b = Vector(a), Vector(b); d = b - a; u = d.normalized(); s = Vector((-u.z, 0, u.x)) * w / 2; [m.tube([tuple(a + s * q + Vector((0, o, 0))), tuple(b + s * q + Vector((0, o, 0)))], .013, c, 6) for q in (-1, 1) for o in (-w / 2, w / 2)]; [m.tube([tuple(a + d * (i / k) + s * (1 if i % 2 else -1) + Vector((0, o, 0))), tuple(a + d * ((i + 1) / k) + s * (-1 if i % 2 else 1) + Vector((0, o, 0)))], .009, c, 5) for i in range(k) for o in (-w / 2, w / 2)]
def bigcrane(m, x=0, z=0, s=1, y=0): m.push(x, y, z, 0, s); m.box(-.3, 0, 0, .42, .42, .1, ID, .03); [m.box(-.3, a * .19, 0, .46, .08, .12, '#2f343d', .03) for a in (-1, 1)]; m.box(-.32, 0, .1, .34, .32, .26, YE, .04); m.box(-.2, -.165, .18, .16, .012, .14, '#bfe9ff', .01, gloss=.9); m.box(-.5, 0, .1, .1, .3, .2, ID2, .02); lattice(m, (-.2, 0, .28), (.32, 0, 1.0)); m.pop()
def swingarc(m, x0, x1, z0, z1, c='white', y=.05): m.tube([(x0 + (x1 - x0) * t, y, z0 + (z1 - z0) * t - .16 * S(PI * t)) for t in [k / 16 for k in range(17)]], [.004 + .024 * k / 16 for k in range(17)], c, 7, .7)
@n('swing')
def _(m): chain_(m, [(-.46, 0, 1.06), (.08, 0, .52)]); m.push(.18, 0, .4, 0, 1, 0, -.8); wball(m, 0, 0, .23); m.pop(); [swingarc(m, -.5, .0, z, z - .2, 'white', .02) for z in (.34, .46)]; mini(m, A['house'], .5, .12, 0, .55, .2, 0, .3); star(m, .38, .5, .12, SU, -.2, .8)
@n('windb')
def _(m): m.cyl(0, .16, .5, .36, .34, YE, 40, rot=(PI / 2, 0, 0), bev=.03) if 0 else None; m.push(0, 0, .5); [m.cyl(0, a * .17 + (.03 if a < 0 else -.03), 0, .4, .05, YE, 44, rot=(PI / 2, 0, 0), bev=.015) for a in (-1, 1)]; [m.ring(0, -.1 + k * .05, 0, .27, .03, ID2, 40, 7, rot=(PI / 2, 0, 0), gloss=.6) for k in range(5)]; m.cyl(0, -.2, 0, .08, .05, ID, 20, rot=(PI / 2, 0, 0)); m.box(.0, -.25, -.03, .06, .05, .36, ID, .015); m.cyl(0, -.24, .33, .05, .16, '#d8452f', 16, rot=(PI / 2, 0, 0), bev=.012); m.pop(); m.tube(arc_(0, .5, .54, .3, 1.5, -.1), [.01 + .026 * k / 18 for k in range(19)], 'white', 8, .7); m.push(.02, -.1, 1.04, 0, 1, 0, -1.6); m.cyl(0, 0, -.02, .075, .14, 'white', 14, 0, emit=.6); m.pop(); m.box(0, .02, 0, .7, .4, .1, ID, .03)
@n('hooki')
def _(m): chain_(m, [(0, 0, 1.16), (0, 0, .84)]); m.box(0, 0, .66, .24, .16, .2, YE, .04); m.tube([(0, 0, .66), (0, 0, .5), (.1, 0, .4), (.2, 0, .46), (.18, 0, .56)], [.05, .05, .05, .04, .012], ID2, 12, 0, .8); wball(m, .03, .14, .2); [m.tube([(x, -.05, .9), (x, -.05, .62)], [.02, .004], 'white', 7, .7) for x in (-.34, .4)]
@n('pendu')
def _(m): [chain_(m, [(0, y, 1.1), (x, y, .42)], .03) for x, y in ((-.4, .12), (.4, -.02))]; wball(m, -.44, .3, .17, .12); wball(m, .44, .3, .2, -.02); m.tube(arc_(0, .92, .74, PI + .72, 2 * PI - .72, -.1), [.01 + .02 * abs(k - 9) / 9 for k in range(19)], 'white', 7, .7); m.box(0, .05, 1.08, .3, .2, .08, YE, .025)
@n('brick_')
def _(m): [m.box(x, y, z, .28, .15, .12, c, .015, (0, r, t)) for x, y, z, r, t, c in ((-.2, 0, 0, 0, .1, '#c8573a'), (.14, .05, 0, 0, -.15, '#b84a30'), (-.05, -.12, .02, .0, .4, '#d2694a'), (-.08, 0, .13, .08, .2, '#c8573a'), (.12, -.02, .14, -.1, -.4, '#d2694a'), (0, 0, .28, .05, .05, '#b84a30'), (-.16, 0, .56, .5, .4, '#c8573a'), (.2, 0, .68, -.4, -.2, '#d2694a'), (.0, 0, .86, .3, .7, '#b84a30'))]; [m.tube([(x, 0, z), (x, 0, z - .16)], [.003, .012], 'white', 6, .6) for x, z in ((-.18, .92), (.2, 1.04), (.02, 1.18))]
@n('roundb')
def _(m): m.box(0, .0, 0, .5, .5, .06, '#8fc25c', .03); mini(m, A['office'], 0, 0, .05, .6, .2); m.push(0, 0, .42, 0, 1, .22); m.tube([(.52 * CO(a), .52 * S(a), 0) for a in [-.6 + k * 5.2 / 40 for k in range(41)]], [.006 + .024 * k / 40 for k in range(41)], 'white', 7, .7); m.pop(); wball(m, .4, .34, .2, -.4)
@n('cable')
def _(m): [m.ring(0, 0, .1 + k * .1, .3, .06, ('#8d99a5', '#a9b4bf')[k % 2], 44, 10, gloss=.75) for k in range(5)]; m.tube([(.3, -.05, .5), (.42, -.1, .72), (.3, -.1, .92), (.06, -.1, .86)], .06, '#a9b4bf', 12, 0, .75); [m.ring(.12 + k * .05, -.1, .9, .062, .01, '#59626f', 14, 5, rot=(0, PI / 2, .2)) for k in range(3)]
@n('elmag')
def _(m): chain_(m, [(0, 0, 1.12), (0, 0, .86)]); m.cyl(0, 0, .62, .4, .16, '#c23a3a', 42, bev=.03); m.cyl(0, 0, .56, .34, .07, ID2, 40, gloss=.6); m.cyl(0, 0, .78, .14, .12, ID, 24, bev=.02); [m.box(x, y, z, .07, .07, .26, HK, .012, (rx, ry, 0), gloss=.8) for x, y, z, rx, ry in ((-.2, -.08, .28, .2, .4), (.18, -.1, .26, -.3, -.3), (0, .06, .24, .1, 0))]; [bolt_(m, x, z, .07) for x, z in ((-.34, .2), (.36, .16))] if 0 else None; [bolt(m, x, z, .42) for x, z in ((-.46, .34), (.46, .36))]; m.box(.0, -.02, 0, .34, .2, .1, HK, .02, gloss=.8)
@n('nshif')
def _(m): bigcrane(m, .08, 0, .95); more6_m = moonm(m, -.36, .92, .16, 2, .2); chain_(m, [(.38, 0, .94), (.38, 0, .56)], .026); wball(m, .38, .42, .12); [star(m, x, z, .045, SU3, .1, .9) for x, z in ((-.1, 1.06), (-.52, .66), (.1, .86))]
@n('condm')
def _(m): mini(m, A['flats2'], 0, .05, 0, 1.05, .3); m.push(0, -.4, .46, 0, 1, 0, .18); [(m.push(0, 0, 0, 0, 1, 0, a), m.box(0, -.03 * (a > 0), -.4, .11, .04, .8, '#e0402e', .015), m.pop()) for a in (PI / 4, -PI / 4)]; m.pop(); wball(m, .5, .82, .16, -.2)
@n('lc_crane')
def _(m): aura(m, .54, .56); chain_(m, [(0, 0, 1.12), (0, 0, .78)], .045, 'gold'); m.push(0, 0, .42); m.ball(0, 0, 0, .3, '#f2b12e', 4, gloss=.95); m.ball(-.1, -.2, .13, .06, 'white', 3, (1.2, .5, .8), emit=.5); m.cyl(0, 0, .27, .08, .08, 'gold', 16, gloss=.9); m.pop(); [m.box(x, y, 0, .14, .1, .08, c, .012, (0, r, t)) for x, y, r, t, c in ((-.36, -.1, .2, .3, '#c8573a'), (.38, -.06, -.2, -.3, '#8d99a5'), (.26, -.2, 0, .5, '#c8573a'), (-.2, -.2, 0, -.2, '#8d99a5'))]
@n('q_longs')
def _(m): m.push(-.1, 0, 0); m.box(-.28, 0, 0, .34, .34, .1, ID, .03); m.box(-.28, 0, .1, .28, .28, .22, YE, .035); lattice(m, (-.2, 0, .26), (.66, 0, .92), .1, YE, 11); m.pop(); chain_(m, [(.56, 0, .9), (.56, 0, .5)], .024); wball(m, .56, .38, .1); arrow_(m, -.4, .62, .2, 1.08, -.1, 'white', .03)
@n('q_flywh')
def _(m): m.push(0, 0, .5); m.ring(0, 0, 0, .4, .075, ID, 48, 12, rot=(PI / 2, 0, 0), gloss=.6); [m.box(0, 0, -.38, .075, .06, .76, ID2, .015, (0, k * PI / 3, 0), gloss=.6) if 0 else (m.push(0, 0, 0, 0, 1, 0, k * PI / 3), m.box(0, 0, -.38, .07, .06, .76, ID2, .015, gloss=.6), m.pop()) for k in range(3)]; m.cyl(0, .09, 0, .11, .18, YE, 24, rot=(PI / 2, 0, 0), bev=.015); m.pop(); [m.box(a * .2, 0, 0, .1, .3, .46, ID, .03, (0, a * -.3, 0)) for a in ()]; m.box(0, .02, 0, .6, .36, .08, ID, .025); m.tube(arc_(0, .5, .55, 2.0, 3.3, -.1), [.008 + .02 * k / 18 for k in range(19)], 'white', 7, .7)
@n('q_grazi')
def _(m): mini(m, A['tower'], -.28, .05, 0, .95, 0); wball(m, .2, .56, .22); chain_(m, [(.3, 0, .84), (.48, 0, 1.14)], .032); [m.tube([(-.16, -.1, z), (-.04, -.1, z + d)], [.022, .004], SU, 7, .8) for z, d in ((.46, -.08), (.6, .02), (.74, .1))]
@n('g_crane')
def _(m):
    body(m, '#e8702e', '#2f343d', w=1.14); [m.box(a * .13, -.3, .0, .075, .05, .34, '#fff0a6', .015, (-.22, 0, a * .1)) for a in (-1, 1)]; m.box(0, -.35, -.02, .5, .05, .055, '#fff0a6', .015)
    head(m, 2, nose=1.3, brow='#3a2418', mouth='smile'); FA.stache(m, '#3a2418', 1.1); m.ball(0, .03, .8, .325, YE, 4, (1, 1, .82)); m.cyl(0, -.02, .78, .36, .045, YE, 40, .34, bev=.015); m.box(0, 0, .9, .09, .5, .12, '#ffd36a', .04) if 0 else m.tube([(0, -.29, .87), (0, -.15, 1.03), (0, .04, 1.08), (0, .22, 1.01)], .04, '#ffd36a', 10); m.cyl(0, -.31, .88, .05, .03, 'white', 18, rot=(1.2, 0, 0))
    m.ball(.47, -.22, .2, .09, '#8a5a34', 3); chain_(m, [(.47, -.24, .3), (.52, -.26, .62), (.56, -.24, .84)], .032); m.ball(-.46, -.22, .12, .09, '#8a5a34', 3); wball(m, .58, 1.02, .16, -.24) if 0 else None; chain_(m, [(.47, -.24, .14), (.47, -.24, .06)], .03); wball(m, .47, -.12, .17, -.26)
# ---- the Balloonist
PI1, PI2, BL, GR, YL = '#ef5d8f', '#c93f70', '#4fa3e0', '#6cc46a', '#ffcf3a'
def ballo(m, x=0, z=.6, r=.2, y=0, c=PI1, s=1.18, str_=None): m.push(x, y, z); m.ball(0, 0, 0, r, c, 4, (1, 1, s), gloss=.75); m.cyl(0, 0, -r * s - r * .13, r * .16, r * .2, c, 14, r * .05); m.ball(-r * .34, -r * .72, r * .5, r * .17, 'white', 3, (.8, .4, 1.3), emit=.6); str_ and m.tube([(0, 0, -r * s - r * .1), (.03, 0, -r * s - str_ * .4), (-.03, 0, -r * s - str_ * .7), (0, 0, -r * s - str_)], .009, '#f2ead8', 6); m.pop()
def popst(m, x, z, r, y=0, c=PI1, c2=SU, k=10): m.push(x, y, z); [m.tube([(r * .32 * CO(a), 0, r * .32 * S(a)), (r * (1 if q % 2 else .72) * CO(a), 0, r * (1 if q % 2 else .72) * S(a))], [r * .15, .005], c if q % 2 else c2, 8, .4) for q, a in enumerate([w * math.tau / (2 * k) for w in range(2 * k)])]; m.ball(0, 0, 0, r * .4, 'white', 3, (1, .5, 1), emit=.7); m.pop()
def handpump(m, x=0, z=0, s=1, y=0): m.push(x, y, z, 0, s); m.box(0, 0, 0, .46, .2, .06, ID, .02); m.cyl(0, 0, .05, .11, .5, PI1, 28, bev=.02, gloss=.4); m.ring(0, 0, .55, .1, .025, '#fff', 24, 7) if 0 else m.cyl(0, 0, .53, .12, .05, 'white', 28, bev=.015); m.cyl(0, 0, .56, .025, .26, HK, 12, gloss=.8); m.tube([(-.17, 0, .82), (.17, 0, .82)], .035, ID, 12); m.tube([(.1, 0, .12), (.26, 0, .08), (.36, 0, .2), (.34, 0, .36)], .022, ID, 9); m.pop()
@n('pumpu')
def _(m): handpump(m, -.24, 0, 1.0); ballo(m, .28, .66, .25)
@n('blowu')
def _(m): m.push(-.2, .05, .44); m.ball(0, 0, 0, .3, '#f3c9a3', 4); [m.ball(.16, a * .15 - .1, .06, .1, '#ff9a8a', 3) for a in ()]; m.ball(.16, -.2, -.08, .11, '#ff9a8a', 3, (1, .6, 1)); m.ball(.29, -.06, -.06, .05, '#d8705a', 3); m.tube([(.06, -.27, .1), (.12, -.27, .13), (.18, -.25, .1)], .016, '#3a2418', 7); m.ball(0, .04, .16, .29, '#8a5a34', 3, (1.02, 1, .72)); m.pop(); [m.tube([(.16, 0, .36 + d), (.36, 0, .4 + d * 2.2), (.62, 0, .4 + d * 3.4)], [.02, .034, .004], '#e8f6ff', 8, .6) for d in (-.07, 0, .07)]
@n('needl')
def _(m): ballo(m, .12, .56, .32); m.push(-.26, -.2, .2, 0, 1, 0, .86); m.cyl(0, 0, -.5, .018, .62, '#d8e2ec', 12, gloss=.95); m.cyl(0, 0, .12, .018, .12, '#d8e2ec', 12, 0, gloss=.95); m.ring(0, 0, -.54, .036, .013, '#d8e2ec', 14, 6, rot=(PI / 2, 0, 0), gloss=.95); m.pop(); star(m, -.13, .32, .1, 'white', -.4, .95); m.tube([(-.62, -.2, .02), (-.7, -.2, .2), (-.58, -.2, .34), (-.68, -.2, .5)], .018, '#d8452f', 7)
@n('heliu')
def _(m): m.cyl(-.16, 0, 0, .21, .62, '#4fa3e0', 34, bev=.05, gloss=.5); m.ball(-.16, 0, .62, .21, '#4fa3e0', 3, (1, 1, .5), gloss=.5); m.cyl(-.16, 0, .7, .06, .1, ID2, 16, gloss=.6); m.box(-.16, 0, .79, .2, .05, .05, '#d8452f', .015); m.cyl(-.16, -.0, .2, .214, .16, 'white', 34); m.tube([(-.08, 0, .75), (.08, 0, .8), (.2, 0, .68), (.24, 0, .52)], .016, ID, 8); ballo(m, .27, .82, .19, 0, PI1); ballo(m, .4, .42, .13, .05, YL)
@n('bunch')
def _(m): [ballo(m, x, z, r, y, c) for x, z, r, y, c in ((-.24, .78, .18, .05, BL), (.24, .8, .18, .05, YL), (0, .98, .19, .1, GR), (0, .7, .2, -.12, PI1), (-.38, .52, .13, -.05, YL), (.38, .54, .13, -.05, PI2))]; [m.tube([(x, y, z), (0, 0, .12)], .008, '#f2ead8', 6) for x, z, y in ((-.24, .55, .05), (.24, .56, .05), (0, .44, -.12), (-.38, .36, -.05), (.38, .38, -.05))]; m.box(0, 0, 0, .14, .14, .14, '#8a5a34', .03)
@n('hotai')
def _(m): m.push(0, 0, .74); m.ball(0, 0, 0, .4, PI1, 4, (1, 1, 1.02), gloss=.3); [m.tube([(.405 * CO(a) * CO(b), .405 * S(a) * CO(b), .41 * S(b)) for b in [-1.2 + k * 2.75 / 18 for k in range(19)]], [.02 + .055 * CO(-1.2 + k * 2.75 / 18) for k in range(19)], ('white', YL)[q % 2], 7) for q, a in enumerate([w * math.tau / 10 for w in range(10)])]; m.cyl(0, 0, -.46, .14, .1, '#8a2a4a', 24, .19); m.pop(); m.box(0, 0, 0, .22, .22, .17, '#b98a58', .035); [m.tube([(a * .09, b * .09, .16), (a * .1, b * .1, .3)], .008, '#5a3520', 5) for a in (-1, 1) for b in (-1, 1)]; flame(m, 0, 0, .18, .22)
@n('lgas')
def _(m): m.push(0, 0, .5); m.ball(0, 0, 0, .36, YL, 4, (1, .85, 1)); [m.tube([(a * .2 + .07 * CO(t), -.3 + .02 * abs(CO(t)), .1 + .06 * S(t)) for t in [k * PI / 8 for k in range(9)]], .02, '#5a3010', 7) for a in (-1, 1)]; m.ball(0, -.24, -.1, .17, '#8a2a1e', 3, (1.15, .6, .75)); m.box(0, -.33, -.06, .22, .03, .05, 'white', .012); [m.ball(a * .33, -.2, .02, .055, '#6ac8f0', 3, (.8, .8, 1.3)) for a in (-1, 1)]; m.pop(); puffs(m, [(-.44, 0, .2, .12), (-.3, -.05, .12, .1), (.4, 0, .18, .13), (.26, -.06, .1, .1), (.46, 0, .86, .08), (-.44, .05, .82, .07)], '#d9f2c8')
@n('airsh')
def _(m): m.push(0, 0, .66, 0, 1, 0, -.12); m.ball(0, 0, 0, .3, PI1, 4, (1.95, .95, .95), gloss=.4); [m.ring(x, 0, 0, r, .02, 'white', 34, 7, rot=(0, PI / 2, 0)) for x, r in ((-.3, .245), (0, .287), (.3, .245))]; [m.poly([(0, 0)], 0, 0, PI2) if 0 else m.box(-.52, y, z, .22, w, h, PI2, .02) for y, z, w, h in ((0, .04, .04, .24), (0, -.28, .04, .24), (.14, -.02, .24, .04), (-.14, -.02, .24, .04))]; m.box(.04, 0, -.42, .38, .16, .13, '#8a5a34', .035); [m.box(-.06 + k * .1, -.083, -.36, .06, .01, .05, '#bfe9ff', .005, gloss=.9) for k in range(3)]; m.pop(); puffs(m, [(-.42, .1, .14, .1), (-.3, .1, .1, .12), (.42, .1, .2, .09), (.32, .1, .16, .1)], 'white')
@n('bigbr')
def _(m): m.push(0, .1, .5); m.ball(0, 0, 0, .4, '#cfe6f8', 4, (1.05, .8, .95)); puffs(m, [(-.3, .1, .22, .2), (.3, .1, .22, .2), (0, .1, .34, .24), (-.38, .05, -.06, .17), (.38, .05, -.06, .17)], '#e4f2fc'); [m.ball(a * .15, -.3, .1, .05, '#3a5a8a', 3, (1, .5, 1.3)) for a in (-1, 1)]; [m.ball(a * .27, -.26, -.06, .09, '#ff9aa8', 3, (1, .5, .8)) for a in (-1, 1)]; m.ring(0, -.36, -.08, .07, .035, '#d8705a', 22, 9, rot=(PI / 2, 0, 0)); m.pop(); [m.tube([(x * .3, -.4, .36), (x, -.42, .16), (x * 1.5, -.42, .0)], [.012, .035, .006], 'white', 8, .7) for x in (-.36, -.12, .12, .36)]
@n('lc_pump')
def _(m): aura(m, .56, .55, .34, 14, '#ffb0d0'); [ballo(m, x, z, r, y, c) for x, z, r, y, c in ((-.26, .7, .19, 0, 'gold'), (.26, .72, .19, 0, 'gold'), (0, .92, .2, .06, 'gold'), (0, .56, .22, -.14, 'gold'))]; [m.box(x, -.2, z, .05, .012, .03, c, .003, (0, r, 0)) for x, z, r, c in ((-.44, .3, .4, PI1), (.42, .28, -.5, BL), (-.3, .14, 1, GR), (.3, .1, .2, YL), (0, .16, .7, PI1), (.5, .5, .3, GR), (-.52, .52, -.4, YL))]
@n('q_thinr')
def _(m): m.push(0, 0, .5, 0, 1.15); m.ball(0, 0, 0, .34, '#f8a6c4', 4, (1, 1, 1.12), gloss=.95, emit=.1); m.ball(-.12, -.27, .17, .06, 'white', 3, (.8, .4, 1.3), emit=.7); m.cyl(0, 0, -.42, .05, .07, '#f8a6c4', 14, .02); m.pop(); mini(m, A['hut'], 0, -.05, .34, .5, .4)
@n('q_festv')
def _(m): m.tube([(-.6, .1, 1.0), (-.3, .1, .84), (0, .1, .8), (.3, .1, .84), (.6, .1, 1.0)], .012, '#f2ead8', 6); [m.push(x, .08, z, 0, 1, 0, 0) and (m.poly([(-.09, 0), (.09, 0), (0, -.2)][::-1], 0, .001, c) if 0 else m.cyl(0, 0, -.2, .001, .2, c, 3, .11), m.pop()) for x, z, c in ((-.45, .92, PI1), (-.22, .82, YL), (0, .8, BL), (.22, .82, GR), (.45, .92, PI1))]; ballo(m, -.32, .4, .17, -.05, BL, str_=.24); ballo(m, .32, .42, .17, -.05, PI1, str_=.26); mini(m, A['house'], 0, 0, 0, .75, .3)
@n('q_confe')
def _(m): m.push(-.2, 0, .16, 0, 1.2, 0, .6); m.cyl(0, 0, -.1, .05, .5, PI1, 26, .2, bev=.01); [m.ring(0, 0, .02 + k * .13, .085 + k * .042, .016, 'white', 26, 6) for k in range(3)]; m.pop(); [m.box(x, -.1 + .1 * (q % 3), z, .075, .015, .045, (PI1, BL, YL, GR, 'white')[q % 5], .004, (.4 * q, .7 * q, .3 * q)) for q, (x, z) in enumerate(((.2, .8), (.36, .62), (.3, 1.02), (.5, .84), (.12, 1.04), (.56, .56), (.46, 1.08), (.02, .9), (.62, .98), (.3, .74), (.44, .42), (-.08, 1.1)))]
@n('g_pump')
def _(m):
    body(m, '#fff3f7', PI1, w=1.12); [m.ball(0, -.31 + (.36 - z) * -.18, z, .045, c, 3) for z, c in ((.24, PI1), (.1, BL))]; m.ring(0, 0, .37, .2, .06, YL, 28, 8)
    hair(m, '#ff8a3a', 0); [m.ball(a * .27, .04, .64 + k * .1, .12, '#ff8a3a', 3) for a in (-1, 1) for k in range(2)]; head(m, 0, nose=.01, brow='#c8602a', mouth='smile'); m.ball(0, -.31, .57, .07, '#e0402e', 3, gloss=.7); [m.ball(a * .17, -.23, .5, .05, '#ff9aa8', 2, (1, .5, .8)) for a in (-1, 1)]
    m.push(0, .02, .84, 0, 1, 0, .14); m.cyl(0, 0, 0, .2, .3, PI1, 30, 0); [m.ball(0, -.0 - .15 * (1 - z / .3) * .93, z, .03, 'white', 2) for z in (.05, .14)]; m.ball(0, 0, .31, .05, YL, 3); m.pop(); m.ball(.46, -.22, .2, .085, 'white', 3); ballo(m, .58, .86, .17, -.2, BL); m.tube([(.58, -.2, .64), (.5, -.22, .4), (.46, -.22, .2)], .009, '#f2ead8', 6); m.ball(-.46, -.22, .16, .085, 'white', 3); ballo(m, -.54, .72, .15, -.2, YL); m.tube([(-.54, -.2, .52), (-.48, -.22, .3), (-.46, -.22, .16)], .009, '#f2ead8', 6)
# ---- the Jeweller
GEMC = ['#e8425a', '#3a8ee8', '#3fc070', '#ffc42e', '#eafaff']
def gem_(m, x=0, z=.5, r=.22, y=0, c=GEMC[1], ry=0, rz=0): m.push(x, y, z, rz, 1, .12, ry); lt = mix(c, '#ffffff', .35) if 1 else c; m.cyl(0, 0, .0, r, r * .5, c, 8, r * .6, gloss=1, emit=.08); m.cyl(0, 0, -r * .95, 0.001, r * .96, mix(c, '#101830', .16), 8, r, gloss=1, emit=.05); m.cyl(0, 0, r * .49, r * .59, r * .02, lt, 8, gloss=1, emit=.25); m.pop()
def cutg(m, x=0, z=.5, r=.2, y=0, c=GEMC[0]): m.push(x, y, z); m.cyl(0, .5 * r, 0, r, r * .7, c, 6, r * .7, rot=(PI / 2, 0, 0), gloss=1, emit=.08); m.cyl(0, -.2 * r, 0, r * .71, r * .03, mix(c, '#ffffff', .4), 6, rot=(PI / 2, 0, 0), gloss=1, emit=.3); m.pop()
@n('swapg')
def _(m): gem_(m, -.27, .5, .24, 0, GEMC[0]); gem_(m, .27, .5, .24, 0, GEMC[1]); m.tube(arc_(0, .52, .34, PI - .5, .5, -.1), [.012 + .024 * k / 18 for k in range(19)], 'white', 8, .6); m.push(.3, -.1, .68, 0, 1, 0, 2.5); m.cyl(0, 0, -.02, .075, .13, 'white', 14, 0, emit=.6); m.pop(); m.tube(arc_(0, .46, .34, -.5, -PI + .5, -.1), [.012 + .024 * k / 18 for k in range(19)], 'white', 8, .6); m.push(-.3, -.1, .3, 0, 1, 0, -.64); m.cyl(0, 0, -.02, .075, .13, 'white', 14, 0, emit=.6); m.pop()
@n('polig')
def _(m): gem_(m, -.08, .54, .32, 0, GEMC[2]); m.push(.26, -.26, .3, 0, 1, 0, -.5); m.ball(0, 0, 0, .17, YL, 3, (1.4, .5, .75), jig=.06); m.ball(.1, .02, -.08, .13, '#ffe08a', 3, (1.3, .5, .8), jig=.05); m.pop(); [star(m, x, z, r, 'white', -.35, .95) for x, z, r in ((-.3, .82, .12), (.2, .86, .07), (-.42, .4, .06))]
@n('cutge')
def _(m): gem_(m, .12, .32, .27, .02, GEMC[0]); m.push(-.12, -.05, .62, 0, 1, 0, -.6); m.box(0, 0, -.12, .09, .06, .3, HK, .012, gloss=.9); m.cyl(0, 0, .17, .055, .34, WO, 18, .065, bev=.02); m.pop(); m.push(-.36, .0, 1.0, 0, .9, 0, -1.1); m.pop(); [m.tube([(.05, -.2, .5), (.05 + .22 * CO(a), -.2, .5 + .22 * S(a))], [.018, .003], SU3, 6, .9) for a in (.3, .9, 1.5, 2.2)]; [cutg(m, x, z, .05, -.1, GEMC[0]) for x, z in ((.44, .62), (.5, .44), (-.24, .16))]
@n('shufg')
def _(m): m.box(0, .04, 0, .9, .5, .32, '#6a3a5a', .03); m.box(0, .04, .3, .8, .4, .03, '#3a1e32', .01); [m.box(x, .04, -.004, .06, .515, .33, 'gold', .01, gloss=.8) for x in (-.36, .36)]; [gem_(m, x, z, r, y, c, t) for x, z, r, y, c, t in ((-.24, .56, .14, 0, GEMC[0], .4), (.05, .72, .16, 0, GEMC[1], -.3), (.28, .5, .14, 0, GEMC[3], .5), (-.05, .44, .12, -.1, GEMC[2], -.6), (-.36, .9, .1, 0, GEMC[3], .2), (.34, .96, .11, 0, GEMC[2], -.4))]; [m.tube([(a * .54, -.1, .1), (a * .6, -.1, .22), (a * .54, -.1, .34)], [.004, .018, .004], 'white', 7, .7) for a in (-1, 1)]
@n('settg')
def _(m): [m.tube([(0, .08, .5), (.62 * CO(a), .08, .5 + .58 * S(a))], [.09, .006], SU3, 9, .85) for a in (0, PI / 2, PI, 3 * PI / 2)]; [m.tube([(0, .1, .5), (.4 * CO(a), .1, .5 + .4 * S(a))], [.06, .005], SU, 8, .7) for a in [PI / 4 + k * PI / 2 for k in range(4)]]; m.push(0, -.05, .5); [m.cyl(0, 0, 0, .27, .12, GEMC[3], 8, .17, rot=(PI / 2, 0, 0), gloss=1, emit=.12), m.cyl(0, -.12, 0, .175, .012, '#ffe9a0', 8, rot=(PI / 2, 0, 0), gloss=1, emit=.4)]; m.pop()
@n('diamo')
def _(m): gem_(m, 0, .5, .4, 0, '#cdeeff'); [star(m, x, z, r, 'white', -.42, .95) for x, z, r in ((-.2, .84, .15), (.34, .62, .09), (.1, .24, .08), (-.46, .36, .06))]
@n('appra')
def _(m): [m.cyl(.0 + .02 * S(k * 2), .02 * CO(k * 3), k * .06, .2, .05, 'gold', 30, bev=.01, gloss=.9) for k in range(6)] if 0 else [m.cyl(-.26 + .015 * S(k * 2), .015 * CO(k * 3), k * .06, .18, .05, 'gold', 30, bev=.01, gloss=.9) for k in range(6)]; m.push(.2, 0, .5); m.ring(0, 0, 0, .25, .04, ID, 36, 9, rot=(PI / 2, 0, 0), gloss=.6); m.ball(0, 0, 0, .23, '#d8f0ff', 3, (1, .1, 1), emit=.2, gloss=1); m.tube([(.18, 0, -.18), (.36, 0, -.38)], .04, '#8a5a34', 10); m.pop(); gem_(m, .19, .5, .12, -.12, GEMC[0]); star(m, -.26, .6, .1, 'white', -.15, .9)
@n('onecl')
def _(m): [gem_(m, x, z, r, y, GEMC[1], t) for x, z, r, y, t in ((0, .56, .27, -.08, 0), (-.34, .4, .17, 0, .3), (.34, .4, .17, 0, -.3), (-.26, .82, .15, .06, .2), (.26, .82, .15, .06, -.2), (0, .2, .15, -.1, 0))]
@n('loupe')
def _(m): m.push(-.04, 0, .5, 0, 1.1, 0, .0); m.cyl(0, .14, 0, .3, .28, ID, 40, .22, rot=(PI / 2, 0, 0), bev=.03, gloss=.5); m.ring(0, -.15, 0, .23, .035, 'gold', 40, 9, rot=(PI / 2, 0, 0), gloss=.85); m.ball(0, -.14, 0, .2, '#bfe9ff', 3, (1, .3, 1), emit=.25, gloss=1); m.ball(-.07, -.2, .08, .04, 'white', 2, emit=.7); m.pop(); m.tube([(.24, 0, .34), (.42, 0, .16), (.5, 0, .02)], .02, '#8a5a34', 8) if 0 else None; gem_(m, .42, .2, .13, -.1, GEMC[2]); star(m, .36, .88, .1, 'white', -.1, .9)
@n('crowj')
def _(m): m.cyl(0, 0, .1, .4, .2, 'gold', 44, .43, bev=.02, gloss=.9); m.cyl(0, 0, .02, .42, .1, 'white', 44, bev=.04); [m.ball(.42 * CO(a), .42 * S(a), .07, .022, '#2a2028', 2) for a in [k * math.tau / 16 for k in range(16)]]; [(m.push(.42 * CO(a), .42 * S(a), .28), m.cyl(0, 0, 0, .1, .28, 'gold', 4, .02, gloss=.9), m.ball(0, 0, .3, .05, 'gold', 3, gloss=.9), m.pop()) for a in [k * math.tau / 8 + PI / 8 for k in range(8)]]; [cutg(m, .43 * CO(a), .2, .085, .43 * S(a) - .0, c) for a, c in ((-PI / 2, GEMC[0]), (-PI / 2 - .75, GEMC[1]), (-PI / 2 + .75, GEMC[2]))]; m.ball(0, 0, .28, .33, '#a83246', 3, (1, 1, .8)); star(m, -.3, .92, .12, 'white', -.4, .95)
@n('lc_gem')
def _(m): [m.tube([(r * CO(a), .1, .22 + r * S(a)) for a in [k * PI / 24 for k in range(25)]], .036, c, 9, .35) for r, c in zip((.62, .555, .49, .425), (GEMC[0], GEMC[3], GEMC[2], GEMC[1]))]; [gem_(m, x, .16, .12, -.1, c) for x, c in ((-.38, GEMC[0]), (-.13, GEMC[3]), (.13, GEMC[2]), (.38, GEMC[1]))]; gem_(m, 0, .48, .16, -.12, '#dff4ff'); star(m, .12, .66, .07, 'white', -.3, .95)
@n('q_facet')
def _(m): m.push(0, 0, .48); m.cyl(0, .06, 0, .42, .2, GEMC[1], 8, .26, rot=(PI / 2, 0, 0), gloss=1, emit=.1); m.cyl(0, -.142, 0, .27, .01, '#a8d6ff', 8, rot=(PI / 2, 0, 0), gloss=1, emit=.35); [m.tube([(.265 * CO(a), -.146, .265 * S(a)), (.415 * CO(a), .055, .415 * S(a))], .008, '#dff0ff', 5, .6) for a in [k * math.tau / 8 for k in range(8)]]; [m.tube([(.265 * CO(a), -.15, .265 * S(a)), (.265 * CO(a + math.tau / 8), -.15, .265 * S(a + math.tau / 8))], .008, '#dff0ff', 5, .6) for a in [k * math.tau / 8 for k in range(8)]]; m.pop(); star(m, .3, .84, .1, 'white', -.2, .95)
@n('q_brilc')
def _(m): m.ring(0, 0, .3, .28, .05, 'gold', 44, 11, rot=(PI / 2, 0, 0), gloss=.9); [m.tube([(a * .07, 0, .55), (a * .13, -.0, .68)], .02, 'gold', 7, 0, .9) for a in (-1, 1)]; gem_(m, 0, .78, .2, 0, '#dff4ff'); [star(m, x, z, r, 'white', -.24, .95) for x, z, r in ((-.24, .98, .1), (.26, .92, .07), (.22, .6, .05))]
@n('q_geode')
def _(m): m.push(0, 0, .44); m.ball(0, .1, 0, .46, '#8d7f78', 3, (1.1, .75, .92), jig=.05); m.ball(0, -.2, 0, .33, '#5a2f7a', 3, (1.12, .35, .9)); [(m.push(.26 * CO(a) * r, -.3, .22 * S(a) * r, 0, 1, PI / 2 - .3 * S(a), .3 * CO(a) * 0), m.cyl(0, 0, -.02, .055, .13, ('#c48af0', '#e4c4ff', '#a86ae0')[k % 3], 6, .0, gloss=1, emit=.2), m.pop()) for k, (a, r) in enumerate([(q * math.tau / 9, 1) for q in range(9)] + [(q * math.tau / 5 + .3, .5) for q in range(5)] + [(0, 0)])]; m.pop(); star(m, .3, .8, .1, 'white', -.4, .95)
@n('g_gem')
def _(m):
    body(m, '#3d2a5a', 'gold', w=1.06); [cutg(m, x, z, .05, -.31 - (.36 - z) * .15, c) for x, z, c in ((0, .27, GEMC[0]), (-.1, .16, GEMC[1]), (.1, .16, GEMC[2]), (0, .06, GEMC[3]))]; hair(m, '#e8e2f0', 1); head(m, 4, nose=.9, brow='#b8aec8', mouth='smile'); [m.ball(a * .27, .02, .74, .13, '#e8e2f0', 3) for a in (-1, 1)]; m.ball(0, .08, .92, .15, '#e8e2f0', 3)
    m.push(.115, -.27, .655); m.ring(0, 0, 0, .085, .02, 'gold', 26, 8, rot=(PI / 2, 0, 0), gloss=.9); m.cyl(0, 0, 0, .08, .1, ID, 24, .06, rot=(PI / 2, 0, 0), gloss=.5); m.ball(0, -.1, 0, .055, '#bfe9ff', 2, (1, .4, 1), emit=.35, gloss=1); m.pop(); m.tube([(.2, -.24, .65), (.3, .0, .66)], .01, 'gold', 6, 0, .9); [m.ball(a * .285, -.05, .44, .035, GEMC[0], 2, gloss=1) for a in (-1, 1)]
    m.ball(.47, -.24, .2, .085, more2.SK[4], 2); gem_(m, .5, .42, .15, -.27, GEMC[1]); star(m, .6, .56, .06, 'white', -.45, .95); m.ball(-.46, -.22, .12, .085, more2.SK[4], 2); m.push(-.5, -.26, .2, 0, .8, 0, .3); m.box(0, 0, -.08, .05, .03, .22, HK, .008, gloss=.9); m.box(0, 0, .12, .05, .03, .1, HK, .008, (0, .3, 0), gloss=.9); m.pop()
NEW = ['crane', 'pump', 'gem']
# ---- on the island
@isl('wball')
def _(m): m.ball(0, 0, .3, .27, ID, 3, gloss=.55); m.cyl(0, 0, .55, .07, .08, ID2, 12, gloss=.6); m.ring(0, 0, .67, .055, .02, ID2, 14, 6, rot=(PI / 2, 0, 0), gloss=.6)
@isl('cmast')
def _(m): m.box(0, 0, 0, .5, .5, .12, ID, .03); m.box(0, 0, .12, .34, .34, .24, YE, .03); m.box(0, -.175, .2, .2, .01, .12, '#bfe9ff', .008, gloss=.9); [m.box(a * .1, b * .1, .3, .035, .035, 1.5, YE, .004) for a in (-1, 1) for b in (-1, 1)]; [m.tube([(-.1 if k % 2 else .1, b * .1, .36 + k * .2), (.1 if k % 2 else -.1, b * .1, .56 + k * .2)], .012, YE2, 5) for k in range(7) for b in (-1, 1)]; [m.tube([(b * .1, -.1 if k % 2 else .1, .36 + k * .2), (b * .1, .1 if k % 2 else -.1, .56 + k * .2)], .012, YE2, 5) for k in range(7) for b in (-1, 1)]; m.box(0, 0, 1.78, .28, .28, .12, ID, .02)
@isl('zepp')
def _(m): m.push(0, 0, .3); m.ball(0, 0, 0, .3, PI1, 3, (1.95, .95, .95), gloss=.4); [m.ring(x, 0, 0, r, .02, 'white', 26, 6, rot=(0, PI / 2, 0)) for x, r in ((-.3, .245), (0, .287), (.3, .245))]; [m.box(-.52, y, z, .2, w, h, PI2, .015) for y, z, w, h in ((0, .04, .035, .22), (0, -.26, .035, .22), (.14, -.02, .22, .035), (-.14, -.02, .22, .035))]; m.box(.04, 0, -.4, .36, .15, .12, '#8a5a34', .03); m.pop()
@isl('hotb')
def _(m): m.push(0, 0, .64); m.ball(0, 0, 0, .36, 'white', 3); [m.tube([(.365 * CO(a) * CO(b), .365 * S(a) * CO(b), .365 * S(b)) for b in [-1.2 + k * 2.7 / 9 for k in range(10)]], [.02 + .07 * CO(-1.2 + k * 2.7 / 9) for k in range(10)], PI1, 5) for a in [w * math.tau / 6 for w in range(6)]]; m.pop(); m.box(0, 0, 0, .18, .18, .14, '#b98a58', .025); [m.tube([(a * .07, b * .07, .13), (a * .12, b * .12, .34)], .007, '#5a3520', 4) for a in (-1, 1) for b in (-1, 1)]
MODELS = 'wball cmast zepp hotb'
if __name__ == '__main__': main(Z, NEW, 'names18.txt')
