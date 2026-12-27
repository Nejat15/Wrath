# pictures of the 36 fused cards. Behind each one a ring in the colours of its two families
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import more11, more12; from more11 import *; from more11 import cloud, star, flame; import more9, more8; import fused; F = fused.A
Z = {}
CF = dict(s='#5b8fd6', w='#2f9fc4', f='#e8622e', e='#a3957c', b='#6aa84c', g='#9a78d4', v='#4a50a0', l='#e2608c'); CL = dict(s='#a8c8f4', w='#9adcf0', f='#ffb37a', e='#d8cdb6', b='#b4dc94', g='#d0b8f4', v='#8f95dc', l='#f8b0c8')
def fring(m, a, b, z=.46, r=.54, y=.36):
    c = [CF[a], CF[b] if a != b else CL[a]]
    for q in (0, 1): m.tube([(r * math.cos(t), y, z + r * math.sin(t)) for t in [math.pi * (q + .42) + (math.pi - .22) * k / 26 for k in range(27)]], [.02 + .034 * math.sin(math.pi * k / 26) + .012 for k in range(27)], c[q], 9, .35)
    for q in (0, 1): t = math.pi * (q + .385); m.ball(r * math.cos(t), y, z + r * math.sin(t), .055, '#fff3d6', 2, emit=.8)
def n(name):
    def d(f):
        def g(m): fring(m, name[0], name[1]); f(m)
        Z['fu_' + name] = g; return f
    return d
def fu(m, k, x=0, y=0, z=0, s=1, rz=-.5, rx=0, ry=0): mini(m, F[k], x, y, z, s, rz, rx, ry)
def isl(m, w=.86, d=.6, z=0, c='grassT'): m.box(0, 0, z - .12, w, d, .12, '#b9834f', .03); m.box(0, 0, z - .01, w, d, .04, c, .02)
def zig(m, x0, z0, x1, z1, y=-.1, c='#ffe27a', w=.03, k=5): P = [(x0 + (x1 - x0) * t / k + (.06 if t % 2 else -.06) * (0 < t < k), y, z0 + (z1 - z0) * t / k + (.05 if t % 2 else -.05) * (0 < t < k)) for t in range(k + 1)]; m.tube(P, w, c, 6, .9)
@n('ss')
def _(m): cloud(m, 0, .05, .72, 1.05, '#4b5378', 3); cloud(m, -.22, -.1, .62, .6, '#6a7294', 5); [bolt(m, x, z, s, y) for x, z, s, y in ((-.24, .26, .8, -.05), (.05, .2, 1.05, -.15), (.3, .28, .75, -.02))]; swirl(m, '#dfe8f4', .5, .3, .02, .16, 1.2, .03)
@n('sw')
def _(m): m.cyl(0, 0, -.06, .56, .1, '#2f86c4', 30, gloss=.8); m.cyl(0, 0, .035, .5, .02, '#7fd0ee', 30, gloss=.9); mini(m, A['house'], -.18, -.05, .02, .46, .3); cloud(m, .08, .1, .8, .9, '#59607c', 2); bolt(m, .22, .2, .95, -.1); [zig(m, 0, .06, .44 * math.cos(a), .06 + .0, -.36 * abs(math.sin(a)) - .02, '#fff3b0', .016, 4) for a in (.4, 1.6, 2.7)]
@n('sf')
def _(m): [m.ring(.05 * math.sin(k * 1.1), 0, .06 + k * .1, .06 + k * .045, .042 + k * .004, ['#ff8a2e', '#ffc04a', '#e8542a'][k % 3], 22, 9, (.12, .1 * math.sin(k), 0), emit=.45) for k in range(9)]; [flame(m, x, y, z, s) for x, y, z, s in ((-.34, -.1, .0, .55), (.32, -.1, .0, .6), (.44, 0, .5, .4))]; m.box(-.42, -.1, .6, .16, .05, .05, 'wood', .01, (.4, .6, .3))
@n('se')
def _(m): [m.ball(x, y, z, r, c, 3, (1.1, .7, 1)) for x, y, z, r, c in ((-.3, .1, .3, .3, '#d9b06a'), (.05, .1, .46, .36, '#e2be7c'), (.36, .1, .26, .26, '#d0a45c'), (-.05, .05, .16, .3, '#d9b06a'))]; mini(m, A['office'], .12, -.24, -.04, .42, .4, 0, .16); m.tube([(-.6 + 1.2 * t, -.3, .1 + .06 * math.sin(t * 7)) for t in [k / 16 for k in range(17)]], [.05 * math.sin(math.pi * k / 16) + .01 for k in range(17)], '#f0d49a', 8); [m.ball(x, -.36, z, r, '#b98a4a', 1) for x, z, r in ((-.4, .5, .04), (.44, .56, .035), (-.2, .74, .03), (.4, .1, .04))]
@n('sb')
def _(m): fu(m, 'tbird', -.06, 0, .3, .82, -.75, 0, -.12); bolt(m, -.32, .02, .55, -.2); bolt(m, .3, .0, .6, -.15)
@n('sg')
def _(m): [m.tube([(-.5 + 1.0 * t, -.02 * k, .3 + k * .14 + .1 * math.sin(t * 6 + k)) for t in [q / 24 for q in range(25)]], [.05 * math.sin(math.pi * q / 24) + .008 for q in range(25)], c, 8, .75) for k, c in enumerate(('#5fe0b0', '#7fd0ff', '#b48cf4', '#ff9ad0'))]; [m.cyl(x, -.1, -.06, .1 * s, .3 * s, 'green', 7, 0) for x, s in ((-.4, 1), (-.24, .7), (.34, 1.1), (.48, .7))]; m.cyl(0, 0, -.1, .54, .06, 'white', 26); star(m, .02, .98, .07, '#fff6c0', -.05, .9)
@n('sv')
def _(m): m.ring(0, 0, .5, .26, .1, '#d8452f', 24, 10, (math.pi / 2, 0, 0), arc=.5); [m.cyl(a * .26, 0, .22, .1, .28, '#d8452f', 18) for a in (-1, 1)]; [m.cyl(a * .26, 0, .1, .102, .13, 'steel', 18, gloss=.8) for a in (-1, 1)]; zig(m, -.26, .06, .26, .06, 0, '#ffe27a', .028, 5); [zig(m, a * .3, .1, a * .5, -.04, -.1, '#bfe8ff', .018, 3) for a in (-1, 1)]; [mini(m, A['hut'], x, -.2, -.1, .3, .4, 0, r) for x, r in ((-.02, .2),)]
@n('sl')
def _(m): [m.ring(0, .02 * k, .06, .54 - k * .062, .036, c, 30, 8, (math.pi / 2, 0, 0), emit=.3, arc=.5) for k, c in enumerate(('#ef4a4a', '#ff8a3a', '#ffd83a', '#5fc46a', '#4aa8e8', '#5a6ad8', '#9a5fd0'))]; [cloud(m, x, -.1, .06, .5, 'white', k) for k, x in enumerate((-.38, .38))]; star(m, 0, .12, .13, '#ffd83a', -.15, .6)
@n('ww')
def _(m): m.cyl(0, 0, -.1, .58, .1, '#2f86c4', 30, gloss=.8); fu(m, 'berg', 0, 0, .02, .72, .3); [m.ball(x, -.34, .02, .05, 'white', 2, (1.6, 1, .6)) for x in (-.36, .02, .4)]; mini(m, A['boat'], .42, -.3, .02, .5, .8, 0, .35)
@n('wf')
def _(m): m.cyl(0, 0, -.1, .56, .12, 'stone2', 22, .5); m.cyl(0, 0, .02, .4, .025, '#4ab8d8', 26, gloss=.9); m.tube([(0, 0, .02), (0, 0, .62)], [.13, .07], '#bdeaf8', 14, .1, .6); [m.ball(x, y, z, r, '#eefaff', 3) for x, y, z, r in ((0, 0, .74, .17), (-.18, 0, .64, .12), (.18, .02, .66, .13), (-.06, -.06, .88, .1), (.14, 0, .84, .09))]; [m.tube([(x + .03 * math.sin(k), -.2, .2 + k * .06) for k in range(5)], .018, 'white', 6, .3) for x in (-.36, .38)]; [m.ball(x, -.3, .04, .07, 'stone', 1, jig=.2) for x in (-.34, -.1, .2, .4)]
@n('we')
def _(m): M1, M2 = '#7a4f2e', '#9a6a3e'; [m.ball(x, y, z, r, c, 3, (1.25, .9, .8)) for x, y, z, r, c in ((-.36, .1, .46, .24, M1), (-.12, .05, .38, .25, M2), (.12, 0, .24, .24, M1), (.36, -.05, .1, .2, M2), (-.38, .1, .2, .28, M2), (-.05, .08, .12, .26, M1))]; mini(m, A['house2'], .1, -.16, .4, .42, .3, 0, .5); m.tube([(-.2, -.24, .22), (.3, -.26, -.02)], .035, 'wood', 7); m.cyl(-.36, -.02, .62, .04, .2, 'trunk', 7, rot=(0, .8, 0)); m.ball(-.2, -.02, .8, .1, 'green', 2)
@n('wb')
def _(m): m.cyl(0, 0, -.12, .6, .12, '#2f86c4', 30, gloss=.8); fu(m, 'arm', -.2, 0, .02, .72, 0); m.push(.4, .1, .02, math.pi, .55); F['arm'](m); m.pop(); fu(m, 'arm', .05, -.26, -.04, .4, .4); mini(m, A['hut'], .2, -.02, .6, .4, .2, 0, .5); [m.ball(x, -.3, .02, .05, 'white', 2, (1.6, 1, .6)) for x in (-.4, .4)]
@n('wg')
def _(m): m.tube([(-.6 + 1.2 * t, -.16, .0 + .03 * math.sin(t * 14)) for t in [k / 20 for k in range(21)]], [.02 + .07 * math.sin(math.pi * k / 20) for k in range(21)], '#8fb8d8', 8); fu(m, 'gship', -.05, 0, .02, .56, -.5, 0, -.05); [m.ball(x, -.26, z, r, '#dfe8f6', 3, (1.5, .8, .6)) for x, z, r in ((-.34, .02, .1), (.36, .0, .12), (.0, -.02, .1))]
@n('wv')
def _(m): m.cyl(0, 0, -.08, .56, .1, 'white', 30, gloss=.6, bev=.03); m.cyl(0, 0, .03, .46, .02, '#1b3a58', 28); swirl(m, '#5ab8e8', .44, .1, .05, .06, 2.4, .045); m.cyl(0, 0, .03, .12, .03, '#0b1424', 20); m.cyl(.3, -.1, .5, .13, .12, '#4a4a5a', 20, .1, bev=.02); m.ring(.3, -.1, .66, .06, .018, 'steel', 18, 6, (math.pi / 2, 0, 0), gloss=.8); m.tube([(.3, -.1, .7), (.2, -.06, .84), (.02, 0, .8), (-.14, .06, .92)], .016, 'steel', 6, gloss=.8); mini(m, A['hut'], -.24, -.1, .06, .32, .3, .3, -.3)
@n('wl')
def _(m): m.cyl(0, 0, -.1, .58, .1, '#4ab8d8', 30, gloss=.8); fu(m, 'duck', -.04, 0, .0, .72, -.6); mini(m, A['hut'], .48, -.22, .0, .32, .3, 0, .5); [m.ball(x, y, .0, .045, 'white', 2, (1.6, 1, .6)) for x, y in ((-.36, -.32), (.2, -.42), (.1, -.36))]
@n('ff')
def _(m): isl(m, .96, .6, 0, '#4a3a36'); [mini(m, A[k], x, y, .02, s, .2) for k, x, y, s in (('hut', -.3, .08, .44), ('office', .02, .1, .46), ('house2', .32, .06, .42))]; [flame(m, x, y, z, s) for x, y, z, s in ((-.42, -.12, .0, .7), (-.14, -.16, .02, .85), (.16, -.16, 0, .75), (.42, -.12, .02, .7), (-.28, .0, .36, .6), (.04, .02, .6, .7), (.34, 0, .36, .55))]
@n('fe')
def _(m): m.cyl(0, 0, -.1, .56, .16, '#4a3a36', 20, .5); m.cyl(0, 0, .055, .44, .02, '#ff7a2a', 24, emit=.9); [m.ball(x, y, .07, r, '#3a2c2a', 1, (1.3, 1, .35), jig=.2) for x, y, r in ((-.2, .1, .13), (.16, -.12, .12), (.22, .14, .1), (-.1, -.2, .09))]; m.tube([(.3, -.3, .06), (.4, -.4, -.05), (.44, -.42, -.2)], [.09, .08, .05], '#ff8a2e', 9, .9); mini(m, A['house'], -.06, .02, .02, .44, .3, .25, .3); [m.ball(x, 0, z, r, '#ffb04a', 2, emit=.9) for x, z, r in ((-.3, .4, .05), (.3, .5, .06), (.12, .76, .04), (-.16, .7, .035))]
@n('fb')
def _(m): fu(m, 'dragon', -.08, .02, .24, .74, -.45, 0, -.1); [m.ball(x, y, z, r, c, 2, emit=.9) for x, y, z, r, c in ((.46, -.42, .62, .07, '#ffe27a'), (.52, -.48, .5, .1, '#ffb03a'), (.52, -.5, .32, .13, '#ff7a2a'))]; mini(m, A['hut'], .42, -.3, -.12, .36, .3)
@n('fg')
def _(m): isl(m, .9, .5, 0, '#3f5a4a'); [(m.tube([(x, y, z - r * .2), (x + r * .1, y, z + r * .9), (x - r * .45, y, z + r * 1.9), (x + r * .25, y, z + r * 2.9)], [r * 1.0, r * .92, r * .5, .004], '#4fe0b4', 12, .75), m.ball(x, y, z, r * 1.04, '#4fe0b4', 3, emit=.75), m.ball(x, y - r * .5, z - r * .05, r * .68, '#eafff4', 3, emit=1), [m.ball(x + q * r * .3, y - r * 1.12, z + r * .1, r * .14, '#1f4a44', 1) for q in (-1, 1)]) for x, y, z, r in ((-.32, -.05, .28, .1), (0, -.12, .44, .15), (.32, -.02, .32, .11), (-.2, .05, .72, .075), (.26, .05, .7, .075))]; mini(m, A['hut'], .14, .1, .02, .36, .2); mini(m, A['hut2'], -.24, .1, .02, .3, .2)
@n('fv')
def _(m): m.ball(0, 0, .46, .26, '#fff3b0', 3, emit=1); m.ball(0, .03, .46, .33, '#ffb03a', 3, (1, .7, 1), emit=.7); [m.tube([(math.cos(a) * .3, 0, .46 + math.sin(a) * .3), (math.cos(a) * r, -.02, .46 + math.sin(a) * r)], [.07, .006], c, 7, .8) for a, r, c in [(k * math.tau / 12, .62 if k % 2 else .5, '#ff7a2a' if k % 2 else '#ffd83a') for k in range(12)]]; m.ring(0, -.05, .46, .44, .022, '#ff6a8a', 34, 7, (1.15, .3, 0), emit=.7); [m.ball(x, -.2, z, .03, 'white', 1, emit=1) for x, z in ((-.46, .84), (.48, .16), (.42, .9))]
@n('fl')
def _(m): [([m.tube([(x + math.cos(a) * r * .25, y, z + math.sin(a) * r * .25), (x + math.cos(a) * r, y, z + math.sin(a) * r)], [.012, .024], c, 6, .9) for a in [k * math.tau / 10 for k in range(10)]], [m.ball(x + math.cos(a) * r * 1.1, y, z + math.sin(a) * r * 1.1, .026, c, 1, emit=1) for a in [k * math.tau / 10 for k in range(10)]]) for x, y, z, r, c in ((-.22, 0, .7, .24, '#ff6a8a'), (.26, -.04, .78, .2, '#7fe0ff'), (.08, -.1, .42, .17, '#ffd83a'))]; [(m.cyl(x, -.1, -.08, .055, .24, c, 12, rot=(0, r, 0)), m.cyl(x + .24 * math.sin(r), -.1, -.08 + .24 * math.cos(r), .075, .1, 'cream', 12, 0, rot=(0, r, 0))) for x, r, c in ((-.3, -.3, '#d8452f'), (0, 0, '#3f6cb5'), (.28, .3, '#5f9a43'))]
@n('ee')
def _(m): [(m.push(a * .3, 0, .0, 0, 1, 0, a * .22), m.box(0, 0, -.14, .54, .6, .2, '#a8703f', .03), m.box(0, 0, .05, .54, .6, .04, 'grassT', .02), m.pop()) for a in (-1, 1)]; mini(m, A['office'], -.28, 0, .1, .5, .2, 0, -.38); mini(m, A['flats'], .3, .02, .1, .44, .2, 0, .42); [m.ball(x, -.2, z, r, '#7a5236', 1, jig=.2) for x, z, r in ((0, .16, .07), (-.08, .36, .045), (.08, .5, .05), (.0, .7, .035))]; [m.tube([(a * .52, -.3, z), (a * .6, -.3, z + .06), (a * .52, -.3, z + .12)], .016, 'cream', 6) for a in (-1, 1) for z in (-.1, .1)]
@n('eb')
def _(m): isl(m, .96, .62, 0); fu(m, 'worm', -.02, .1, .06, .56, -1.25); mini(m, A['house'], .36, -.24, .06, .36, .3, 0, .5); [m.ball(x, -.26, .06, .07, '#8a5a38', 1, jig=.2) for x in (-.4, -.24, .08)]
@n('eg')
def _(m): isl(m, .98, .7, 0); [fu(m, 'menhir', x, y, .02, s, r) for x, y, s, r in ((-.36, .14, .5, .3), (-.12, .24, .56, 0), (.16, .24, .54, 0), (.38, .12, .5, -.3), (-.36, -.16, .4, .5), (.36, -.18, .4, -.5))]; m.box(.02, .24, .58, .46, .2, .11, 'stone', .03); m.cyl(0, -.04, .03, .13, .02, '#c8a8ff', 20, emit=.9); [m.ball(x, -.05, z, .03, '#e0ccff', 1, emit=1) for x, z in ((0, .2), (.07, .34), (-.06, .3))]
@n('ev')
def _(m): [(m.ball(x, y, z, r, c, 2, jig=.16), [m.ball(x + dx * r, y - r * .8, z + dz * r, r * .2, '#3a3234', 1, (1, .4, 1)) for dx, dz in ((-.3, .2), (.3, -.25), (.15, .5))]) for x, y, z, r, c in ((-.2, 0, .62, .25, '#7a6a60'), (.3, -.05, .36, .19, '#8a7868'), (-.32, -.1, .16, .13, '#6a5c56'), (.28, .05, .84, .12, '#8a7868'))]; [m.tube([(x, .05, z), (x + .22, .1, z + .26)], [w, .006], '#ffb04a', 8, .7) for x, z, w in ((-.02, .8, .13), (.4, .5, .1), (-.24, .26, .07))]
@n('el')
def _(m): fu(m, 'die', -.2, 0, .28, .72, .35); m.push(.24, -.12, .62, .8, .6, .5, .4); F['die'](m); m.pop(); [m.ball(x, -.1, z, r, '#c9bda6', 2) for x, z, r in ((-.48, .02, .08), (.06, .0, .09), (.3, .02, .07))]; mini(m, A['hut'], .42, -.16, -.06, .3, .3, 0, .4)
@n('bb')
def _(m): fu(m, 'hydrah', -.3, .12, .16, .6, -.9); fu(m, 'hydrah', .02, .1, .3, .72, -.6); fu(m, 'hydrah', .3, 0, .14, .56, -.2); m.ball(.0, .1, .06, .26, '#3f9a5a', 3, (1.4, .8, .7)); mini(m, A['hut'], .1, -.3, -.08, .32, .3)
@n('bg')
def _(m): m.ball(.12, .16, .62, .3, '#f4e6b0', 3, (1, .4, 1), emit=.5); fu(m, 'bat', -.1, -.1, .32, .95, -1.0, .1); fu(m, 'bat', .32, 0, .66, .6, -1.5, -.2); fu(m, 'bat', -.38, 0, .74, .55, -.8, .25); [m.ball(x, -.22, z, .035, '#e0384a', 2, (.8, .8, 1.2), gloss=.6) for x, z in ((.02, .2), (.16, .08))]
@n('bv')
def _(m): m.cyl(0, 0, -.04, .4, .6, '#c8ffd8', 24, .18, emit=.55); fu(m, 'saucer', 0, 0, .56, .72, -1.2, .12); mini(m, A['cow'], .0, -.3, .24, 1.7, .5, .3, .4); m.cyl(0, 0, -.1, .46, .05, 'grassT', 24); mini(m, A['hut'], -.16, -.3, .06, .26, .3, 0, -.3)
@n('bl')
def _(m): [m.tube([(x0 + (x1 - x0) * t, -.1, z0 + h * math.sin(math.pi * t)) for t in [k / 14 for k in range(15)]], .014, 'white', 6, .4) for x0, x1, z0, h in ((-.56, -.24, .06, .26), (-.24, .14, .06, .42))]; mini(m, A['frog'], .2, -.1, .42, 2.5, -.6, 0, -.25); mini(m, A['hut'], -.24, .08, -.06, .32, .2, 0, .2); mini(m, A['house'], .3, .08, -.1, .38, .2); [m.ball(x, -.1, .0, .06, '#e8dcc4', 2) for x in (-.56, -.12)]
@n('gg')
def _(m): m.cyl(0, 0, .1, .42, .06, '#7a4a30', 28, bev=.02); m.cyl(0, 0, -.12, .07, .24, '#6b3f28', 12); [(m.cyl(x, y, .16, .032, h, 'cream', 10), m.cyl(x, y, .16 + h, .022, .08, '#ffb03a', 8, 0, emit=1)) for x, y, h in ((-.3, -.05, .16), (.3, -.05, .2), (-.14, .22, .13))]; m.ball(0, -.08, .29, .13, '#c8a8ff', 3, gloss=1, emit=.45); [mini(m, A['ghost'], x, y, z, s) for x, y, z, s in ((-.26, .1, .52, .72), (.24, .1, .6, .78), (0, .14, .78, .62))]
@n('gv')
def _(m): isl(m, .98, .66, 0); [flat(m, [(-.5 + 1.0 * k / 8, .0 + (.05 if k % 2 else -.05) + .12) for k in range(9)][::1] + [(.5 - 1.0 * k / 8, -.0 + (.05 if k % 2 else -.05) + .02) for k in range(9)], -.3, .02, '#ff7ad8', .9) for _ in range(0)]; [m.tube([(a * (-.44 + .88 * t), -.3 + .58 * t, .05) for t in [k / 10 for k in range(11)]], [.012 + .05 * math.sin(math.pi * k / 10) for k in range(11)], '#ff8af0', 7, 1) for a in (-1, 1)]; m.ball(0, -.02, .5, .2, '#2a1f5a', 3, (.62, .4, 1.5), emit=.1); m.ring(0, -.03, .5, .21, .04, '#ff8af0', 28, 8, (math.pi / 2, 0, 0), emit=1); [star(m, x, z, .035, '#fff6c0', -.13, 1) for x, z in ((-.04, .6), (.05, .44), (0, .3))]; mini(m, A['hut'], .36, .1, .06, .3, .2, 0, .4); mini(m, A['hut2'], -.36, .1, .06, .3, .2, 0, -.4)
@n('gl')
def _(m): fu(m, 'doll', 0, 0, .0, .88, -1.25); [m.ball(x, -.1, z, .03, '#c8a8ff', 1, emit=1) for x, z in ((-.44, .3), (.46, .74), (-.4, .86))]
@n('vv')
def _(m): m.ball(0, 0, .46, .13, 'white', 3, emit=1); [m.tube([(math.cos(a) * .14, -.02, .46 + math.sin(a) * .14), (math.cos(a + .35) * .5, -.02, .46 + math.sin(a + .35) * .5)], [.05, .004], c, 7, .9) for a, c in [(k * math.tau / 9, ['#ffd83a', '#ff6ad0', '#7fe0ff'][k % 3]) for k in range(9)]]; [mini(m, A[k], x, -.1, z, .34, .4, .5, r) for k, x, z, r in (('hut', -.42, .66, .8), ('house2', .38, .68, -.7), ('hut2', .36, .08, .9), ('office', -.42, .04, -.6))]
@n('vl')
def _(m): m.cyl(0, .02, .44, .36, .1, 'gold', 32, rot=(math.pi / 2, 0, 0), gloss=.8, bev=.02); m.cyl(0, -.09, .44, .3, .02, 'cream', 32, rot=(math.pi / 2, 0, 0)); [m.box(.24 * math.cos(a), -.12, .44 + .24 * math.sin(a) - .02, .03, .02, .04, 'dark', 0) for a in [k * math.tau / 12 for k in range(12)]]; m.tube([(0, -.13, .44), (0, -.13, .62)], .02, 'dark', 6); m.tube([(0, -.13, .44), (.13, -.13, .5)], .024, 'dark', 6); m.ball(0, -.13, .44, .035, '#d8452f', 2); m.cyl(0, 0, .8, .05, .08, 'gold', 14, gloss=.8); m.ring(0, 0, .93, .07, .02, 'gold', 20, 6, (math.pi / 2, 0, 0), gloss=.8); [m.box(.36 + (0 if k else 0), -.2, .1, a, .06, b, '#5fc46a', .02, emit=.4) for k, (a, b) in enumerate(((.26, .08),))]; m.box(.36, -.2, .01, .08, .06, .26, '#5fc46a', .02, emit=.4)
@n('ll')
def _(m): m.box(0, .04, -.08, .84, .34, .86, '#d8452f', .07); m.box(0, .02, .74, .74, .3, .14, 'gold', .05, gloss=.7); m.box(0, -.14, .26, .7, .03, .32, 'cream', .02); [(m.box((k - 1) * .22, -.16, .28, .19, .02, .28, 'white', .01), star(m, (k - 1) * .22, .42, .085, '#ffc93f', -.18, .5)) for k in range(3)]; m.box(0, -.16, .06, .6, .08, .1, '#8a2a1e', .02); [m.cyl(x, -.24, .08 + z, .07, .03, 'gold', 16, gloss=.9, rot=(1.2, 0, r)) for x, z, r in ((-.16, 0, .2), (.02, .02, -.3), (.18, 0, .1), (.08, -.1, .5), (-.08, -.12, .1))]; m.tube([(.44, .04, .3), (.54, .04, .36), (.54, .04, .66)], .025, 'steel', 7, gloss=.8); m.ball(.54, .04, .7, .06, '#ffd83a', 2, gloss=.6)
if __name__ == '__main__':
    import numpy as np; bad = []
    for k, f in Z.items():
        try: m = Model(k); f(m); A_, N, K = finish(m, 32, .3, False, .62); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([A_[:, 0], A_[:, 2], -A_[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e: bad.append(f'{k}: {type(e).__name__} {e}')
    print('BAD', bad); open(HERE + '/names14.txt', 'w').write(','.join(Z)); print(len(Z))
