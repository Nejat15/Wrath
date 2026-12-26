import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from kit import *
A = {}
def model(f): A[f.__name__] = f; return f
C.update(grassT='#8fc25c', pave='#d9cfbd', pave2='#c3b8a6', road='#5c5a63', brick='#c9694a', brick2='#b3553a', cream='#f4e6c8', glass='#7fc4e8', glass2='#4f9bcb', steel='#aeb9c6', steel2='#8593a3', tar='#1b1822')
def win(m, x, y, z, w, h, side='y', lit=.6, col='win'):   # a window proud of the wall
    m.box(x, y, z, w if side == 'y' else .012, .012 if side == 'y' else w, h, col, 0, emit=lit)
def block(m, h, top='#8fc25c', edge='#7bb04c', soil='#b9834f', soil2='#97663c'):
    m.box(0, 0, -1.2, .97, .97, 1.2 + h - .12, soil2, 0); m.box(0, 0, h - .3, .98, .98, .2, soil, .01); m.box(0, 0, h - .13, .985, .985, .13, top, .035)
HT = [0, .3, .62]
for _h in range(3): A[f'block{_h}'] = (lambda h: lambda m: block(m, 0))(_h)
del A['block1'], A['block2']
@model
def pave(m): m.box(0, 0, 0, .86, .86, .022, 'pave', .008); [m.box(a * .3, -.425, .022, .02, .01, .006, 'pave2', 0) for a in (-1, 0, 1)]
@model
def tree1(m): m.tree(-.2, .16, .21, 'green2', 0); m.tree(.22, .2, .17, 'leaf', 1); m.tree(.05, -.2, .19, 'green2', 0); m.tree(-.3, -.2, .12, 'leaf', 1)
@model
def tree2(m): m.tree(-.14, .1, .22, '#7db648', 1); m.tree(.25, .12, .16, 'green2', 0); m.tree(.18, -.24, .18, '#8fc04e', 1); m.tree(-.27, -.24, .13, 'green2', 0)
@model
def hut(m): m.house(-.04, .06, .02, w=.46, d=.36, h=.24, rh=.24); m.box(.3, -.2, .02, .1, .26, .1, 'green2', .03); m.box(-.32, -.26, .02, .2, .07, .08, 'green3', .025); m.box(-.04, -.24, .02, .08, .2, .008, 'stone', 0)
@model
def hut2(m): m.house(.02, .08, .02, w=.36, d=.42, h=.26, rh=.22, rz=math.pi / 2, roof='#e08a3a', wall='white'); m.house(.24, -.02, .02, w=.2, d=.22, h=.16, rh=.12, roof='#c9752e', chim=0, wall='white'); m.ball(-.3, -.22, .1, .1, 'leaf', 2, jig=.12); m.cyl(-.3, -.22, .02, .02, .06, 'trunk', 5); [m.box(-.34 + k * .11, -.38, .02, .02, .02, .08, 'white', 0) for k in range(7)]; m.box(-.01, -.38, .06, .68, .012, .018, 'white', 0)
@model
def barn(m):
    m.box(-.06, .1, .02, .5, .42, .28, '#c8402f', .008); P = [(-.25, .0), (-.2, .15), (0, .25), (.2, .15), (.25, .0)]
    with m.push(-.06, .1, .29):
        for (a, b), (c, d) in zip(P, P[1:]): L = math.hypot(c - a, d - b) + .025; m.box((a + c) / 2 * .92, 0, (b + d) / 2, L, .5, .03, '#8c8f98', .004, (0, -math.atan2(d - b, (c - a) * .92), 0))
        for y in (-.205, .205):
            bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x * .9, y, z)) for x, z in (P if y < 0 else P[::-1])]); m.add(bm, '#c8402f')
    m.box(-.06, -.115, .02, .2, .015, .21, 'white', 0); m.box(-.06, -.122, .035, .17, .012, .18, '#a83325', 0); [m.box(-.06, -.13, .125, .225, .008, .02, 'white', 0, (0, a * .8, 0)) for a in (-1, 1)]; m.box(-.06, -.12, .33, .09, .015, .08, 'white', 0)
    m.cyl(.31, .2, .02, .095, .48, 'steel', 14); m.ball(.31, .2, .5, .096, 'steel2', 2, (1, 1, .8)); m.cyl(.28, -.2, .02, .1, .13, 'hay', 12, bev=.02); m.cyl(.12, -.3, .1, .08, .14, 'hay', 12, rot=(0, math.pi / 2, .4), bev=.015)
def rows(m, w, d, z0, fl, fh, nx, ny, col='win', y0=0, x0=0, ww=.055, wh=.07, seed=1, gap=0):
    r = random.Random(seed)
    for f in range(fl):
        z = z0 + f * fh + fh * .3
        for i in range(nx): x = x0 + (i - (nx - 1) / 2) * (w / nx); [win(m, x, y0 + s * d / 2, z, ww, wh, 'y', r.choice((.15, .5, .75)), r.choice(('win', 'win', 'glass'))) for s in (-1, 1)]
        for i in range(ny): y = y0 + (i - (ny - 1) / 2) * (d / ny); [win(m, x0 + s * w / 2, y, z, ww, wh, 'x', r.choice((.15, .5, .75)), r.choice(('win', 'win', 'glass'))) for s in (-1, 1)]
@model
def house(m): m.box(0, .06, .02, .56, .44, .44, 'brick', .008); m.box(0, .06, .24, .575, .455, .02, 'cream', 0); m.gable(0, .06, .46, .56, .44, .2, '#5c5668', .03); m.wedge(0, .06, .455, .55, .44, .19, 'brick'); rows(m, .56, .44, .03, 2, .21, 3, 2, y0=.06, seed=3); m.box(0, -.17, .02, .09, .03, .14, 'blue2', .004); m.box(0, -.21, .02, .14, .08, .025, 'stone', .004); [m.box(x, .1, .5, .07, .07, .22, 'brick2', .006) for x in (-.2, .2)]; m.box(-.27, -.28, .02, .16, .1, .08, 'green2', .03); m.box(.27, -.28, .02, .16, .1, .08, 'green2', .03)
@model
def house2(m): [(m.box(x, .06, .02, .27, .42, h, c, .006), m.gable(x, .06, .02 + h, .42, .27, .16, r, .02, rz=math.pi / 2), m.wedge(x, .06, .015 + h, .41, .27, .155, c, rz=math.pi / 2), rows(m, .27, .42, .03, 2, .2, 2, 0, y0=.06, x0=x, seed=int(x * 10) + 9), m.box(x, -.16, .02, .08, .02, .13, 'wood2', .004)) for x, h, c, r in ((-.28, .42, '#e9c46a', '#a8503a'), (0, .5, '#8fb8c9', '#54506a'), (.28, .4, '#e29a8a', '#a8503a'))]
@model
def church(m):
    m.box(.08, .1, .02, .46, .34, .3, 'cream', .01); m.gable(.08, .1, .32, .46, .34, .24, '#4a6fa5', .03); m.wedge(.08, .1, .315, .45, .34, .23, 'cream'); m.box(-.24, .1, .02, .22, .24, .72, 'cream', .01); m.box(-.24, .1, .73, .26, .28, .03, 'stone', .006); m.pyr(-.24, .1, .755, .185, .5, '#4a6fa5', 4); m.box(-.24, .1, 1.24, .018, .018, .12, 'gold', 0, gloss=.8); m.box(-.24, .1, 1.29, .07, .018, .018, 'gold', 0, gloss=.8)
    [m.box(-.24, .1 + s * .12, .5, .1, .015, .15, 'dark', 0) for s in (-1, 1)]; m.box(-.24, -.02, .02, .1, .02, .17, 'wood2', .004); [win(m, x, -.07, .12, .05, .15, 'y', .7, '#ffb765') for x in (-.02, .12, .24)]; m.cyl(-.24, -.025, .36, .05, .02, '#ff9fc0', 14, rot=(math.pi / 2, 0, 0), emit=.6)
@model
def flats(m):
    m.box(0, .04, .02, .52, .46, .98, '#e8b98a', .01); m.box(0, .04, 1.0, .56, .5, .035, 'cream', .006); rows(m, .52, .46, .04, 5, .19, 3, 3, y0=.04, seed=5, ww=.07, wh=.085)
    for f in range(1, 5): [m.box(x, -.215, .04 + f * .19, .13, .07, .015, 'cream', .003) for x in (-.173, .173)]; [m.box(x, -.247, .05 + f * .19, .13, .01, .04, '#c4774f', 0) for x in (-.173, .173)]
    m.box(-.1, .1, 1.03, .16, .14, .1, 'stone', .008); m.cyl(.13, .0, 1.03, .05, .09, 'steel', 10); m.box(0, -.2, .02, .12, .03, .15, 'teal', .004); m.box(0, -.23, .17, .2, .09, .015, 'red', .003)
@model
def flats2(m): m.box(-.1, .06, .02, .34, .5, 1.12, '#9fb7a8', .01); m.box(.2, .06, .02, .26, .42, .78, '#c9d3c0', .01); rows(m, .34, .5, .04, 5, .215, 2, 3, y0=.06, x0=-.1, seed=8, ww=.08, wh=.09); rows(m, .26, .42, .04, 3, .24, 2, 2, y0=.06, x0=.2, seed=12, ww=.07, wh=.09); m.box(-.1, .06, 1.135, .37, .53, .03, 'stone', .006); m.box(.2, .06, .795, .28, .45, .025, 'stone', .006); m.box(.2, .06, .82, .2, .34, .03, 'green3', .01); m.tree(.2, .1, .08, 'leaf', 1) if False else m.ball(.2, .06, .88, .06, 'leaf', 2); m.box(-.1, -.2, .02, .12, .03, .15, 'wood2', .004); m.cyl(-.16, .16, 1.16, .008, .22, 'steel2', 5)
@model
def office(m):
    m.box(0, .02, .02, .6, .56, .1, 'stone', .01); m.box(0, .02, .11, .48, .46, 1.36, 'glass2', .01, gloss=.9); r = random.Random(4)
    for f in range(9): z = .13 + f * .15; m.box(0, .02, z, .492, .472, .022, 'steel', 0, gloss=.5); [win(m, (i - 1.5) * .11, .02 + s * .231, z + .03, .085, .105, 'y', r.choice((.1, .1, .35, .7)), r.choice(('glass', 'glass', 'win'))) for i in range(4) for s in (-1, 1)]; [win(m, s * .241, .02 + (i - 1.5) * .105, z + .03, .08, .105, 'x', r.choice((.1, .1, .35, .7)), r.choice(('glass', 'glass', 'win'))) for i in range(4) for s in (-1, 1)]
    m.box(0, .02, 1.47, .5, .48, .04, 'steel', .008); m.box(0, .02, 1.5, .3, .28, .14, 'steel2', .01); m.cyl(0, .02, 1.63, .012, .28, 'steel', 6); m.ball(0, .02, 1.92, .02, 'red', 1, emit=1); m.box(0, -.22, .02, .14, .02, .1, 'win', 0, emit=.6)
@model
def office2(m):
    m.cyl(0, .02, .02, .34, .08, 'stone', 20, bev=.01); r = random.Random(6)
    for f in range(8): z = .1 + f * .165; q = .27 - f * .011; m.cyl(0, .02, z, q, .135, 'glass', 18, q * .99, gloss=.9, emit=.08 if f % 3 else .3); m.cyl(0, .02, z + .133, q * 1.07, .034, 'white', 18)
    m.cyl(0, .02, 1.42, .17, .1, 'steel2', 16, .13); m.cyl(0, .02, 1.5, .02, .34, 'white', 8, .004); m.ball(0, .02, 1.84, .018, 'red', 1, emit=1)
@model
def bank(m):
    m.box(0, .06, .02, .74, .6, .06, 'stone', .01); m.box(0, .06, .075, .68, .54, .04, 'white', .008); m.box(0, .1, .11, .56, .42, .38, 'cream', .01); [m.cyl((i - 2) * .125, -.15, .11, .032, .36, 'white', 10) for i in range(5)]; m.box(0, .06, .47, .66, .54, .06, 'white', .008); m.gable(0, .06, .53, .54, .64, .16, 'teal', .02, rz=math.pi / 2); m.wedge(0, .06, .53, .56, .64, .15, 'white', rz=math.pi / 2)
    m.cyl(0, -.215, .6, .055, .02, 'gold', 16, rot=(math.pi / 2, 0, 0), gloss=1); m.box(0, -.12, .11, .12, .02, .22, 'gold2', .004, gloss=.7); [(m.box(a * .3, -.29, .08, .1, .07, .045, 'gold', .01, gloss=1), m.box(a * .3, -.29, .125, .06, .05, .04, 'gold', .01, gloss=1)) for a in (-1, 1)]
@model
def petrol(m):
    m.box(.08, -.1, .4, .6, .42, .06, 'white', .012); m.box(.08, -.1, .415, .615, .435, .025, 'red', .004); [m.cyl(.08 + a * .2, -.1, .02, .022, .38, 'white', 8) for a in (-1, 1)]; [(m.box(.08 + a * .1, -.1, .02, .08, .12, .03, 'pave2', .006), m.box(.08 + a * .1, -.1, .045, .06, .07, .14, 'red', .01), m.box(.08 + a * .1, -.138, .12, .04, .006, .035, 'win', 0, emit=.8)) for a in (-1, 1)]
    m.box(-.06, .27, .02, .56, .22, .22, 'cream', .01); m.box(-.06, .27, .235, .6, .26, .03, 'red', .006); m.box(-.06, .155, .07, .4, .012, .11, 'win', 0, emit=.6); m.cyl(-.36, -.3, .02, .016, .52, 'steel', 6); m.box(-.36, -.3, .48, .16, .04, .16, 'gold', .015); m.box(-.36, -.324, .53, .08, .01, .07, 'red', .004, emit=.4)
@model
def depot(m):
    for x, y, r, h, c in ((-.2, .18, .19, .36, 'white'), (.22, .2, .17, .3, 'white'), (.2, -.2, .15, .26, '#e0763a')): m.cyl(x, y, .02, r, h, c, 18, bev=.012, gloss=.35); m.ring(x, y, .02 + h * .5, r * 1.005, .014, 'red' if c == 'white' else 'white', 18, 5); m.cyl(x, y, .02 + h, .03, .03, 'steel2', 8)
    m.tube([(-.2, .0, .08), (-.2, -.2, .08), (.05, -.2, .08)], .022, 'steel2', 7, gloss=.5); m.tube([(-.02, .18, .1), (.06, .18, .1)], .022, 'steel2', 7, gloss=.5); m.box(-.28, -.27, .02, .22, .14, .13, 'steel', .01); m.poly([(-.05, 0), (0, -.05), (.05, 0), (0, .05)], 0, .001, 'gold') if False else m.box(-.28, -.345, .06, .06, .008, .06, 'gold', 0, (0, .785, 0), emit=.3); m.box(-.02, -.33, .02, .06, .06, .1, 'tar', .01)
@model
def power(m):
    pr = [(.2, 0), (.175, .12), (.15, .28), (.145, .4), (.165, .54)]
    for x, y, k in ((-.2, .18, 1), (.2, .22, .85)):
        for (r1, z1), (r2, z2) in zip(pr, pr[1:]): m.cyl(x, y, .02 + z1 * k, r1 * k, (z2 - z1) * k, 'white', 18, r2 * k)
        m.ring(x, y, .02 + .33 * k, .15 * k, .012, 'red', 18, 5); m.cyl(x, y, .02 + .53 * k, .145 * k, .012, 'steel2', 18)
    m.box(-.05, -.17, .02, .5, .2, .16, 'steel', .01); m.box(-.05, -.17, .175, .52, .22, .025, 'steel2', .005)
    for x in (-.2, -.05, .1): m.cyl(x, -.17, .2, .035, .1, '#3f4a58', 8); m.ring(x, -.17, .23, .04, .009, 'cyan', 10, 5, emit=.9); m.ball(x, -.17, .32, .03, 'cyan', 2, emit=1)
    m.box(.32, -.18, .02, .07, .07, .4, 'steel2', .006, top=.4); [m.box(.32, -.18, z, .2, .016, .016, 'steel2', 0) for z in (.28, .36)]
@model
def tower(m):
    [m.cyl(a * .17, .04 + b * .17, .02, .022, .5, 'wood2', 6, .02, rot=(-b * .09, a * .09, 0)) for a in (-1, 1) for b in (-1, 1)]; [m.box(0, .04 + b * .15, .25, .34, .014, .02, 'wood', 0) for b in (-1, 1)]; [m.box(a * .15, .04, .25, .014, .34, .02, 'wood', 0) for a in (-1, 1)]; m.cyl(0, .04, .48, .26, .03, 'wood', 14); m.cyl(0, .04, .505, .22, .32, '#b9754a', 14, .23); [m.ring(0, .04, z, .228, .01, 'steel2', 16, 5) for z in (.56, .67, .78)]; m.cyl(0, .04, .82, .27, .17, 'teal', 14, 0); m.cyl(.0, .04, .02, .03, .48, 'steel', 8); m.box(0, -.185, .6, .16, .012, .1, 'white', .003); m.ball(0, -.19, .64, .028, 'blue', 2, (1, .3, 1.2))
@model
def works(m):
    m.box(-.08, .1, .02, .54, .4, .24, '#7a4fa0', .01); [m.gable(-.215 + k * .18 - .045, .1, .26, .4, .18, .1, '#f2c84c' if k % 2 else '#ef6a4c', .01, rz=math.pi / 2) for k in range(3)]; [m.wedge(-.215 + k * .18 - .045, .1, .258, .39, .18, .095, '#7a4fa0', rz=math.pi / 2) for k in range(3)]; m.box(-.12, -.105, .02, .14, .015, .16, 'gold', .004)
    with m.push(.28, .04, .02): m.box(0, 0, 0, .16, .16, .05, 'wood', .008); m.cyl(0, 0, .16, .065, .34, 'red', 12); m.cyl(0, 0, .5, .085, .17, 'gold', 12, 0); m.ring(0, 0, .28, .067, .014, 'white', 12, 6); m.ring(0, 0, .4, .067, .014, 'white', 12, 6); [m.box(.075 * math.cos(a), .075 * math.sin(a), .1, .07, .014, .13, 'blue', .003, (0, 0, a)) for a in (0, 1.57, 3.14, 4.71)]; m.cyl(0, 0, .04, .012, .14, 'wood2', 5)
    for x, y, c in ((-.3, -.27, 'red'), (-.2, -.31, 'blue'), (-.08, -.26, 'gold'), (.05, -.32, 'green')): m.cyl(x, y, .02, .032, .15, c, 8); m.cyl(x, y, .17, .042, .07, 'white', 8, 0)
@model
def freezer(m):
    m.box(-.04, .1, .02, .62, .42, .26, '#bfe3ee', .012); m.box(-.04, .1, .275, .65, .45, .035, 'white', .008); [m.box(-.31 + k * .09, -.113, .23, .045, .02, .05, 'pink' if k % 2 else 'white', 0) for k in range(7)]; m.box(-.18, -.115, .02, .14, .02, .16, 'pink', .004); m.box(.1, -.113, .08, .24, .012, .1, 'win', 0, emit=.6)
    m.cyl(-.05, .12, .31, .012, .3, '#d99a55', 12, .15); [m.ring(-.05, .12, z, r, .006, '#b87b3c', 12, 4) for z, r in ((.42, .062), (.5, .1), (.57, .135))]; m.ball(-.05, .12, .68, .165, '#ff9fc0', 3, (1, 1, .9), .02); m.ball(-.05, .12, .83, .125, 'cream', 3, (1, 1, .9), .02); m.ball(-.05, .12, .96, .085, '#8fd8e8', 3, jig=.02); m.ball(-.05, .12, 1.06, .03, 'red', 2, gloss=.9); m.cyl(.24, .22, .3, .045, .22, 'steel', 10); [m.box(.32, -.27 + k * .11, .02, .08, .08, .08, 'cyan', .008, emit=.2) for k in range(2)]
def elephant(m, x, y, s=1, rz=0, z=0):
    with m.push(x, y, z, rz, s): g = '#9aa3b5'; m.ball(0, 0, .17, .12, g, 3, (1.25, .95, .95)); [m.cyl(a, b, 0, .034, .13, g, 8) for a in (-.08, .08) for b in (-.05, .05)]; m.ball(.15, 0, .23, .085, g, 3); [m.ball(.12, b * .1, .24, .075, '#b4bccb', 2, (.45, .8, 1.1)) for b in (-1, 1)]; m.tube([(.21, 0, .23), (.27, 0, .17), (.28, 0, .1), (.32, 0, .07)], [.032, .026, .021, .017], g, 7); [m.ball(.2, b * .045, .26, .012, 'dark', 1) for b in (-1, 1)]; [m.tube([(.2, b * .04, .19), (.26, b * .05, .15), (.29, b * .05, .17)], [.012, .01, .003], 'white', 5) for b in (-1, 1)]
@model
def zoo(m):
    [m.box(-.38 + k * .095, s, .02, .018, .018, .15, 'wood2', 0) for k in range(9) for s in (.4, -.4)]; [m.box(s, -.38 + k * .095, .02, .018, .018, .15, 'wood2', 0) for k in range(9) for s in (.4, -.4)]; [m.box(0, s, .1, .8, .012, .02, 'wood', 0) for s in (.4, -.4)]; [m.box(s, 0, .1, .012, .8, .02, 'wood', 0) for s in (.4, -.4)]
    m.cyl(-.17, .2, .02, .16, .15, 'white', 12); [m.box(-.17 + .162 * math.cos(a), .2 + .162 * math.sin(a), .02, .05, .01, .15, 'red', 0, (0, 0, a + 1.57)) for a in [k * math.tau / 6 for k in range(6)]]; m.cyl(-.17, .2, .165, .2, .2, 'red', 12, 0); m.flag(-.17, .2, .34, .14, 'gold', .1, .06)
    elephant(m, .17, .14, 1.05, 2.5, .02); elephant(m, .0, -.2, .75, .3, .02); m.cyl(.25, -.22, .015, .11, .012, 'blue', 14, gloss=.8); [m.box(a * .1, -.4, .02, .04, .04, .32, 'gold', .006) for a in (-1, 1)]; m.box(0, -.4, .3, .3, .03, .09, 'teal', .008)
@model
def elephantRun(m): elephant(m, 0, 0, 1.5)
@model
def rubble1(m):
    r = random.Random(3); m.ball(0, 0, -.03, .33, '#8b7f74', 2, (1.05, 1, .33), .15)
    for i in range(20): a = r.random() * 6.28; d = r.uniform(.03, .36); s = r.uniform(.05, .13); m.box(d * math.cos(a), d * math.sin(a), .06 * (1 - d * 2), s, s * .8, s * .6, r.choice(['brick', 'stone', 'cream', 'stone2', 'wood']), .008, (r.uniform(-.5, .5), r.uniform(-.5, .5), a))
    [m.box(x, y, .04, .025, .025, .3, 'wood2', .004, (rx, ry, 0)) for x, y, rx, ry in ((-.1, .1, .5, .4), (.12, -.05, -.4, .7), (.05, .15, .6, -.5))]
@model
def rubble2(m):
    r = random.Random(11); m.ball(0, 0, -.04, .34, '#7d7a80', 2, (1, 1.05, .33), .15)
    for i in range(18): a = r.random() * 6.28; d = r.uniform(.03, .36); s = r.uniform(.05, .14); m.box(d * math.cos(a), d * math.sin(a), .06 * (1 - d * 2), s, s * .8, s * .55, r.choice(['steel', 'stone', 'steel2', 'stone2', 'glass2']), .008, (r.uniform(-.5, .5), r.uniform(-.5, .5), a))
    [m.tube([(x, y, 0), (x + .04, y, .14), (x + dx, y + .05, .24)], .011, 'steel2', 5) for x, y, dx in ((-.1, .05, .12), (.1, -.08, -.03), (.02, .16, .1))]
@model
def rod(m): m.cyl(0, 0, 0, .014, .62, 'gold', 6, .006, gloss=1); m.ball(0, 0, .3, .03, 'gold', 2, gloss=1); m.ball(0, 0, .63, .02, 'cyan', 2, emit=.9); [m.ring(0, 0, z, .035, .007, 'gold', 10, 5, gloss=1) for z in (.42, .48, .54)]
@model
def pump(m): m.cyl(0, 0, 0, .05, .16, 'red', 10); m.ball(0, 0, .16, .05, 'red', 2); m.cyl(0, 0, .2, .02, .03, 'red', 8); [m.cyl(a * .04, 0, .1, .022, .04, 'red', 8, rot=(0, a * math.pi / 2, 0)) for a in (-1, 1)]; [m.tube([(0, 0, .2), (.09 * math.cos(t), .09 * math.sin(t), .3), (.17 * math.cos(t), .17 * math.sin(t), .2)], [.012, .012, .004], '#a8e4ff', 5, emit=.3) for t in [k * math.tau / 5 for k in range(5)]]
@model
def heat(m): m.cyl(0, 0, 0, .06, .05, 'steel2', 10); m.cyl(0, 0, .05, .02, .2, 'steel2', 8); m.cyl(0, 0, .24, .1, .06, 'steel', 14, .04); m.cyl(0, 0, .225, .085, .02, '#ff7a3a', 14, emit=1)
@model
def brace(m): [m.box(a * .1, 0, 0, .035, .035, .4, 'gold', .005, (0, a * -.42, 0)) for a in (-1, 1)]; m.box(0, 0, .3, .1, .05, .06, 'steel', .008); m.box(0, 0, .12, .16, .03, .03, 'gold', .004)
@model
def pad(m): m.cyl(0, 0, -.9, .92, .9, '#c9b38a', 20, .8); m.cyl(0, 0, 0, .74, .05, 'stone', 24, bev=.01); m.cyl(0, 0, .05, .5, .03, 'stone3', 20); [m.box(.6 * math.cos(a), .6 * math.sin(a), .05, .06, .12, .008, 'gold', 0, (0, 0, a)) for a in [k * math.tau / 10 for k in range(10)]]; [m.box(-.38, y, .05, .03, .03, 1.5, 'red', .004) for y in (-.05, .05)]; [m.box(-.38, 0, .2 + k * .2, .03, .13, .02, 'red', 0, (.6 * (1 if k % 2 else -1), 0, 0)) for k in range(7)]; [m.box(-.28, 0, z, .2, .03, .02, 'steel', 0) for z in (.7, 1.2)]; m.box(.5, -.36, .05, .2, .16, .16, 'white', .01); m.box(.5, -.36, .2, .22, .18, .02, 'blue', .004)
def body(m, k):
    if k >= 0: m.cyl(0, 0, .16, .15, .4, 'white', 18, .17); [m.box(.2 * math.cos(a), .2 * math.sin(a), .1, .16, .03, .26, 'red', .008, (0, 0, a), top=.75) for a in (.785, 2.356, 3.927, 5.498)]; m.cyl(0, 0, .09, .1, .08, 'steel2', 14, .12)
    if k >= 1: m.cyl(0, 0, .56, .17, .32, 'red', 18, .175); m.ring(0, 0, .56, .172, .012, 'steel', 18, 6)
    if k >= 2: m.cyl(0, 0, .88, .175, .34, 'white', 18, .16); m.ring(0, 0, .88, .177, .012, 'steel', 18, 6); m.cyl(0, -.15, 1.03, .065, .03, 'steel2', 16, rot=(math.pi / 2, 0, 0)); m.cyl(0, -.17, 1.03, .05, .02, 'glass', 16, rot=(math.pi / 2, 0, 0), gloss=1, emit=.3)
    if k >= 3: m.cyl(0, 0, 1.22, .16, .2, 'white', 18, .115); m.cyl(0, 0, 1.42, .117, .24, 'red', 18, .015); m.ball(0, 0, 1.67, .02, 'gold', 2, gloss=1)
for _k in range(4): A[f'rocket{_k}'] = (lambda k: lambda m: body(m, k))(_k)
@model
def volcano(m):
    for k, (r, h, c) in enumerate(((.5, .3, '#6b4a42'), (.4, .3, '#5c3d38'), (.28, .24, '#4d322f'))): m.cyl(0, 0, k * .26 - .02, r, h, c, 11, r * .74, rot=(0, 0, k * .5))
    m.cyl(0, 0, .69, .2, .04, '#3a2422', 11, .22); m.cyl(0, 0, .705, .165, .03, 'fire', 11, emit=1)
    for a in (-1.9, -.5, 1.2, 2.7): P = [(.19 * math.cos(a), .19 * math.sin(a), .72), (.27 * math.cos(a + .1), .27 * math.sin(a + .1), .5), (.38 * math.cos(a), .38 * math.sin(a), .26), (.47 * math.cos(a + .15), .47 * math.sin(a + .15), .02)]; m.tube(P, [.03, .036, .03, .045], '#ff6a1e', 6, emit=1)
@model
def frog(m): g = '#5fc04a'; m.ball(0, 0, .055, .07, g, 2, (1, 1.15, .8)); m.ball(0, -.03, .06, .05, '#c9e88a', 2, (.9, .9, .8)); [(m.ball(a * .035, -.045, .115, .026, g, 2), m.ball(a * .037, -.062, .122, .014, 'dark', 1)) for a in (-1, 1)]; [m.ball(a * .065, .03, .03, .035, g, 2, (.7, 1.4, .7)) for a in (-1, 1)]
@model
def boat(m): m.poly([(-.16, -.07), (.12, -.07), (.22, 0), (.12, .07), (-.16, .07)], 0, .07, 'wood', top=1.12); m.cyl(-.0, 0, .06, .01, .32, 'wood2', 5); m.poly([(0, 0), (0, 0.004), (.14, 0.002)], .1, .26, 'white') if False else m.box(.07, 0, .12, .13, .008, .2, 'white', .003, (0, 0, .1), top=.55)
@model
def rock(m): m.ball(0, 0, 0, .3, '#5a4038', 2, jig=.3); [m.ball(x, y, z, .07, '#ff7a2a', 1, jig=.2, emit=1) for x, y, z in ((.2, -.1, .1), (-.15, -.2, -.05), (.05, .1, .26), (-.1, .22, .05))]
@model
def ice(m):
    for x, y, r, h, t, u in ((-.34, -.3, .06, .3, .2, -.25), (.32, -.34, .07, .24, .25, .2), (.36, .28, .06, .34, -.2, .2), (-.32, .32, .07, .26, -.2, -.2), (-.4, .0, .045, .18, 0, -.35), (.02, -.41, .045, .17, .35, 0)): m.cyl(x, y, -.01, r, h, '#cdf0ff', 6, 0, rot=(t, u, 0), gloss=1, emit=.12); m.cyl(x + .06, y + .03, -.01, r * .6, h * .55, '#e8faff', 6, 0, rot=(t, u + .3, 0), gloss=1, emit=.12)
@model
def man(m): m.cyl(0, 0, 0, .022, .06, '#ffffff', 6, .016); m.ball(0, 0, .072, .017, 'skin', 1)
@model
def car(m): m.box(0, 0, .015, .15, .075, .035, '#ffffff', .01, gloss=.5); m.box(-.008, 0, .048, .08, .066, .03, 'glass2', .01, gloss=.9); [m.cyl(a * .045, b * .036, .018, .018, .012, 'tar', 8, rot=(math.pi / 2, 0, 0)) for a in (-1, 1) for b in (-.7, 1.05)]
@model
def cow(m): m.box(0, 0, .05, .13, .07, .07, 'white', .02); m.box(.03, 0, .06, .05, .072, .05, 'dark', .012); m.box(.09, 0, .09, .05, .045, .05, 'white', .012); [m.box(a, b, 0, .02, .02, .06, 'white', 0) for a in (-.045, .045) for b in (-.02, .02)]
# ---- added with the gods ----
@model
def mill(m):
    m.cyl(0, .08, .02, .24, .62, 'white', 12, .15); m.ring(0, .08, .24, .222, .012, 'stone', 12, 5); m.cyl(0, .08, .63, .19, .2, 'roof', 12, 0); m.box(0, -.135, .02, .09, .03, .15, 'wood2', .004); win(m, 0, -.105, .32, .05, .07); m.cyl(0, -.06, .6, .02, .1, 'wood2', 8, rot=(math.pi / 2, 0, 0)); m.ball(0, -.17, .6, .035, 'wood', 2)
    for k in range(4):
        with m.push(0, -.17, .6, 0, 1, 0, k * math.pi / 2 + .3): m.box(0, 0, .02, .02, .016, .42, 'wood', 0); m.box(.045, .002, .1, .09, .008, .32, 'cloth', .002); [m.box(.045, -.004, .12 + q * .08, .09, .01, .008, 'wood', 0) for q in range(4)]
    m.ball(-.3, -.24, .06, .08, 'hay', 2, (1, 1, .8)); m.cyl(.3, -.2, .02, .06, .1, 'wall2', 10); m.cyl(.3, -.2, .11, .065, .02, 'cloth', 10)
@model
def dam(m):
    m.box(0, .16, .02, .9, .42, .4, '#4f9fd8', .02, gloss=.9); [m.box(-.36 + k * .12, -.08 - .05 * math.sin((k + .5) / 7 * math.pi), .02, .125, .12, .5, 'stone' if k % 2 else 'white', .01, (.12, 0, 0)) for k in range(7)]; m.box(0, -.07, .5, .92, .14, .035, 'stone2', .006); [m.box(-.3 + k * .3, -.16, .22, .1, .04, .1, 'steel2', .01) for k in range(3)]; [m.tube([(x, -.18, .24), (x, -.27, .2), (x, -.31, .04)], [.035, .035, .05], '#9fdcff', 7, gloss=.8, emit=.15) for x in (-.3, .3)]
    for x in (-.36, .36): m.box(x, -.06, .53, .1, .1, .12, 'wall', .006); m.pyr(x, -.06, .65, .085, .08, 'roof', 4)
    m.box(0, -.34, .015, .8, .16, .02, '#7cc8f0', .006, gloss=.9)
def jet(m, x=0, y=0, z=0, s=1, rz=0, rx=0, ry=0):
    with m.push(x, y, z, rz, s, rx, ry): m.cyl(-.2, 0, 0, .05, .38, 'white', 12, rot=(0, math.pi / 2, 0)); m.ball(.18, 0, 0, .05, 'white', 2, (1.5, 1, 1)); m.cyl(-.36, 0, .01, .018, .17, 'white', 10, .05, rot=(0, math.pi / 2, 0)); m.poly([(-.05, .03), (.08, .03), (-.04, .3), (-.1, .3)], -.02, .015, 'steel'); m.poly([(-.05, -.03), (-.1, -.3), (-.04, -.3), (.08, -.03)], -.02, .015, 'steel'); m.box(-.31, 0, .02, .09, .015, .14, 'red', .004, (0, -.4, 0)); m.box(-.31, 0, .03, .06, .2, .012, 'red', .003); [m.cyl(-.03, a * .13, -.045, .022, .08, 'steel2', 8, rot=(0, math.pi / 2, 0)) for a in (-1, 1)]; m.box(.2, 0, .02, .05, .06, .02, 'glass2', .005, gloss=1); [m.box(-.12 + k * .06, a * .047, .008, .022, .008, .018, 'glass2', 0) for k in range(5) for a in (-1, 1)]
@model
def airport(m):
    m.box(0, -.2, .02, .92, .3, .012, '#5c5a63', .003); [m.box(-.36 + k * .144, -.2, .032, .07, .018, .003, 'white', 0) for k in range(6)]; m.box(.1, .22, .02, .56, .3, .2, 'white', .012); m.box(.1, .065, .07, .5, .012, .11, 'glass2', 0, gloss=.9, emit=.15); m.box(.1, .22, .215, .6, .34, .03, 'steel', .008); m.cyl(-.33, .24, .02, .07, .46, 'white', 12, .055); m.cyl(-.33, .24, .47, .075, .11, 'glass2', 12, .11, gloss=.9, emit=.2); m.cyl(-.33, .24, .575, .12, .03, 'red', 12); m.cyl(-.33, .24, .6, .008, .12, 'steel2', 5); jet(m, .02, -.2, .12, .85, .06)
@model
def plane(m): jet(m, 0, 0, 0, 1.5)
@model
def lab(m):
    m.box(-.1, .14, .02, .54, .34, .26, 'white', .014); m.box(-.1, .14, .275, .57, .37, .03, 'teal', .008); [win(m, -.28 + k * .12, -.03, .1, .08, .1, 'y', .8, c) for k, c in enumerate(('#7dffb0', '#ff9ae0', '#8fe0ff', '#ffe27a'))]; m.ball(-.16, .16, .38, .15, 'glass', 3, (1, 1, .8), gloss=1, emit=.12); m.box(-.16, .16, .44, .02, .02, .16, 'steel2', 0); m.box(-.16, .16, .55, .02, .14, .02, 'steel2', 0, (.7, 0, 0))
    for x, y, c, s in ((.3, .12, '#7dffb0', 1), (.32, -.2, '#ff7ad0', .8)): m.cyl(x, y, .02, .11 * s, .03, 'steel2', 14); m.ball(x, y, .14 * s + .02, .12 * s, c, 3, gloss=1, emit=.45); m.cyl(x, y, .23 * s + .02, .035 * s, .13 * s, 'glass', 10, gloss=1); m.ring(x, y, .36 * s + .02, .037 * s, .01, 'white', 10, 5)
    m.tube([(.3, .12, .37), (.3, .14, .44), (.1, .14, .42), (.1, .14, .3)], .014, 'steel', 6); m.box(-.28, -.24, .02, .14, .1, .1, 'gold', .01); m.box(-.28, -.292, .045, .05, .006, .05, 'tar', 0, (0, .785, 0))
@model
def vines(m):
    r = random.Random(5)
    for k in range(7): a = k * .9; p = [(.42 * math.cos(a), .42 * math.sin(a), .0), (.36 * math.cos(a + .25), .36 * math.sin(a + .25), .14), (.33 * math.cos(a + .5), .33 * math.sin(a + .5), .3 + .1 * (k % 3))]; m.tube(p, [.026, .02, .008], 'green2', 6); [m.ball(q[0] * 1.04, q[1] * 1.04, q[2] + .03, .055, 'leaf' if (k + i) % 2 else 'green3', 1, (1, 1, .5), .2) for i, q in enumerate(p)]
    [m.ball(.4 * math.cos(a), .4 * math.sin(a), .05, .022, 'pink', 1) for a in (.4, 2.1, 3.9, 5.2)]
@model
def whale(m):
    b = '#4d7fb5'; m.ball(0, 0, .3, .32, b, 3, (1.45, 1, .92)); m.ball(.06, 0, .2, .3, '#e4eef5', 3, (1.35, .93, .75)); m.tube([(-.35, 0, .32), (-.55, 0, .42), (-.68, 0, .58)], [.17, .09, .05], b, 10); [m.ball(-.72, a * .13, .63, .1, b, 2, (.7, 1.5, .35), rot=(a * .3, 0, a * -.5)) for a in (-1, 1)]; [m.ball(.08, a * .33, .16, .12, b, 2, (.7, 1.3, .3), rot=(a * -.5, 0, 0)) for a in (-1, 1)]; [(m.ball(.34, a * .22, .33, .03, 'white', 2), m.ball(.36, a * .235, .33, .018, 'dark', 1)) for a in (-1, 1)]; m.tube([(.47, -.12, .22), (.5, 0, .2), (.47, .12, .22)], .01, '#2f5580', 5)
@model
def boulder(m): m.ball(0, 0, 0, .19, 'rock', 2, jig=.16)
@model
def scloud(m): [m.ball(x, y, z, r, '#59607c' if k % 2 else '#6d7596', 2, (1, 1, .75), .03) for k, (x, y, z, r) in enumerate(((0, 0, 0, .42), (-.6, .1, -.03, .34), (.62, -.05, -.02, .36), (.15, .5, 0, .33), (-.2, -.5, .02, .34), (.6, .5, -.06, .26), (-.62, -.42, -.05, .25), (.5, -.52, -.05, .27), (-.5, .55, -.05, .25), (0, .05, .2, .3)))]
@model
def legs(m): [(m.tube([(a * .3, b * .28, .0), (a * .42, b * .4, -.02), (a * .4, b * .4, -.2)], [.05, .045, .04], '#d9a066', 7), m.ball(a * .4, b * .43, -.2, .06, '#6b432a', 2, (.9, 1.3, .7))) for a in (-1, 1) for b in (-1, 1)]
# ---- added with the second set of gods ----
BG, BB, BP = '#3fa58a', '#d8e6a8', '#ff8a3a'
def kaiju(m, jaw=.0):
    m.ball(0, .03, .42, .27, BG, 3, (1, .95, 1.25)); m.ball(0, -.07, .4, .22, BB, 3, (.92, .92, 1.25)); m.ball(0, .02, .74, .19, BG, 3, (1, 1, .9))
    for a in (-1, 1): m.ball(a * .17, .02, .15, .13, BG, 2, (1, 1.1, 1.15)); m.ball(a * .18, -.08, .045, .1, BG, 2, (1, 1.35, .5)); [m.cyl(a * .18 + q * .055, -.2, .03, .022, .05, 'white', 6, 0, rot=(math.pi / 2, 0, 0)) for q in (-1, 0, 1)]; m.tube([(a * .22, -.05, .56), (a * .32, -.17, .5), (a * .29, -.28, .54)], [.06, .05, .035], BG, 8); [m.cyl(a * .29 + q * .03, -.29, .54, .013, .05, 'white', 5, 0, rot=(math.pi / 2, 0, 0)) for q in (-1, 1)]
    m.ball(0, -.07, .98, .2, BG, 3, (1.05, 1.05, .85)); m.ball(0, -.23, .95, .13, BG, 3, (1.1, 1.05, .62)); m.ball(0, -.2, .87 - jaw, .125, BG, 3, (1.05, 1.1, .42)); m.box(0, -.24, .885 - jaw * .4, .17, .15, .02 + jaw * .5, '#7a2030', .006)
    for x in (-.09, -.045, 0, .045, .09): m.cyl(x, -.345 + abs(x) * .5, .925, .018, .055, 'white', 5, 0, rot=(math.pi, 0, 0))
    for x in (-.07, 0, .07): m.cyl(x, -.315 + abs(x) * .4, .885 - jaw, .016, .045, 'white', 5, 0)
    for a in (-1, 1): m.ball(a * .115, -.17, 1.07, .055, '#fff36a', 2, (1, .8, 1), emit=.35); m.ball(a * .118, -.213, 1.07, .026, 'dark', 2); m.box(a * .115, -.2, 1.125, .12, .05, .028, '#2c7a66', .008, (0, a * .38, 0)); m.ball(a * .04, -.36, .985, .014, 'dark', 1); m.cyl(a * .13, .02, 1.1, .045, .14, BP, 6, 0, rot=(-.35, a * .3, 0))
    T = [(0, .2, .3), (.02, .4, .2), (-.03, .58, .14), (.05, .74, .13), (.14, .86, .18)]; m.tube(T, [.19, .14, .095, .06, .02], BG, 10)
    for k, (y, z, s) in enumerate(((.13, 1.05, .1), (.2, .9, .13), (.27, .72, .15), (.31, .52, .14), (.38, .36, .11), (.52, .25, .085), (.68, .2, .06))): m.cyl(0, y, z, s * .62, s * 1.35, BP, 4, 0, rot=(-1.0 + k * .02, 0, 0))
@model
def beast(m): kaiju(m)
@model
def ghost(m):
    w = '#f0fff6'; m.ball(0, 0, .3, .15, w, 3, emit=.25); m.cyl(0, 0, .1, .17, .2, w, 14, .15, emit=.25); [m.ball(.12 * math.cos(a), .12 * math.sin(a), .1, .052, w, 2, emit=.25) for a in [k * math.tau / 7 for k in range(7)]]; [m.ball(a * .055, -.135, .32, .026, 'dark', 2, (1, .5, 1.4)) for a in (-1, 1)]; m.ball(0, -.145, .245, .024, 'dark', 2, (1, .5, 1.3)); [m.tube([(a * .13, 0, .24), (a * .21, -.06, .28), (a * .24, -.09, .35)], [.042, .035, .02], w, 7, .25) for a in (-1, 1)]
@model
def nest(m):
    c, d = '#e8a93a', '#c98422'; [m.cyl(0, 0, z, r, .085, c if k % 2 else d, 16, r2, bev=.02) for k, (z, r, r2) in enumerate(((0, .2, .24), (.075, .25, .26), (.15, .26, .24), (.225, .23, .19), (.3, .18, .11)))]; m.ball(0, 0, .39, .1, c, 2, (1, 1, .6)); m.ball(0, -.235, .17, .065, 'dark', 2, (1, .4, 1))
    for a, z, r in ((.6, .4, .32), (2.6, .52, .28), (4.3, .3, .36), (5.6, .5, .3)): x, y = r * math.cos(a), r * math.sin(a); m.ball(x, y, z, .034, '#ffd23a', 2, (1.35, 1, 1)); m.ball(x + .018, y, z, .036, 'dark', 1, (.35, 1, 1)); [m.ball(x, y + b * .035, z + .03, .026, 'white', 1, (.8, 1, .35), emit=.2) for b in (-1, 1)]
@model
def fence(m): [m.cyl(x, 0, 0, .018, .34, 'steel2', 6) or m.ball(x, 0, .35, .026, 'red', 1) for x in (-.16, 0, .16)]; [m.tube([(-.16, 0, z), (-.08, 0, z + .025), (0, 0, z), (.08, 0, z + .025), (.16, 0, z)], .011, 'cyan', 5, .8) for z in (.1, .19, .28)]
@model
def anchor(m): m.cyl(0, 0, .06, .024, .32, 'steel2', 8, gloss=.6); m.ring(0, 0, .42, .05, .016, 'steel2', 12, 6, (math.pi / 2, 0, 0), gloss=.6); m.box(0, 0, .32, .2, .03, .03, 'steel2', .006); m.tube([(.17 * math.cos(t), 0, .2 + .17 * math.sin(t)) for t in [math.pi + k * math.pi / 10 for k in range(11)]], .024, 'steel2', 7, gloss=.6); [m.cyl(a * .17, 0, .17, .045, .09, 'steel2', 5, 0) for a in (-1, 1)]
@model
def muff(m): m.ring(0, 0, .18, .13, .02, 'purple', 18, 7, (math.pi / 2, 0, 0), arc=.5) if False else m.tube([(.14 * math.cos(t), 0, .2 + .15 * math.sin(t)) for t in [k * math.pi / 10 for k in range(11)]], .02, 'purple', 7); [m.cyl(a * .14, 0, .17, .075, .06, 'pink', 14, bev=.015, rot=(0, a * math.pi / 2, 0)) for a in (-1, 1)]
@model
def salt(m): m.cyl(0, 0, 0, .085, .2, 'white', 10, .065); m.cyl(0, 0, .2, .07, .05, 'steel', 10, .05, gloss=.7); [m.ball(.022 * math.cos(a), .022 * math.sin(a), .252, .007, 'dark', 1) for a in (0, 2, 4)]; [m.ball(x, y, .012, .014, 'white', 1) for x, y in ((.13, .02), (.15, -.06), (-.13, -.05), (.05, -.14), (-.06, .14))]; m.box(0, -.082, .07, .07, .01, .07, 'blue', .003)
@model
def spray(m): m.cyl(0, 0, 0, .07, .24, 'green', 14, bev=.012); m.cyl(0, 0, .24, .05, .03, 'steel', 12, .03); m.cyl(0, 0, .27, .025, .045, 'red', 8); m.ball(0, -.066, .13, .04, 'dark', 2, (1, .25, 1)); m.box(0, -.08, .125, .1, .008, .012, 'red', 0, (0, .78, 0)); [m.ball(-.08 - k * .05, 0, .3 + k * .02, .02 + k * .013, 'white', 1) for k in range(3)]
@model
def slab(m): m.box(0, 0, -.02, .5, .98, .95, '#bfe8fb', .05, (0, .12, 0), top=.86, emit=.1, gloss=1); m.box(.24, -.2, 0, .28, .5, .5, '#a9def5', .04, (0, .2, .1), emit=.1, gloss=1); m.box(.22, .26, 0, .26, .4, .62, '#d8f3ff', .04, (0, .15, -.1), emit=.1, gloss=1); [m.cyl(x, y, .8, .09, .3, '#e6f8ff', 5, 0, rot=(a, b, 0), emit=.15, gloss=1) for x, y, a, b in ((-.05, -.3, .1, .2), (.05, .05, -.1, .1), (-.05, .34, -.2, .2))]
@model
def note(m): m.ball(-.06, 0, .06, .06, '#ffffff', 2, (1.25, .7, .85), rot=(0, -.35, 0)); m.box(.0, 0, .07, .022, .025, .3, '#ffffff', .004); m.box(.05, 0, .31, .12, .025, .05, '#ffffff', .008, (0, .45, 0))
# ---- added with levels, the new gods and the new islands ----
@model
def spire(m): m.box(0, 0, 0, .5, .5, .08, 'stone2', .02); m.box(0, 0, .08, .34, .34, 1.0, '#e9dcc0', .02, top=.8); [m.box(0, 0, z, .37 - z * .05, .37 - z * .05, .05, '#c9b48a', .01) for z in (.34, .62, .9)]; m.box(0, 0, 1.08, .36, .36, .07, '#c9b48a', .015); m.cyl(0, 0, 1.15, .2, .26, 'teal', 4, 0, rot=(0, 0, math.pi / 4)); m.ball(0, 0, 1.43, .035, 'gold', 1, gloss=.8); [m.box(x, -.165, z, .06, .02, .11, 'dark', .008) for x in (0,) for z in (.18, .46, .74)]; [m.box(.165, y, z, .02, .06, .11, 'dark', .008) for y in (0,) for z in (.46, .74)]
@model
def bee(m): m.ball(0, 0, 0, .075, '#ffd23a', 2, (1, 1.4, 1)); m.ball(0, .02, 0, .077, 'dark', 1, (1, .2, 1)); m.ball(0, -.05, 0, .072, 'dark', 1, (1, .18, 1)); m.ball(0, .1, .01, .05, 'dark', 1); [m.ball(a * .075, -.01, .075, .065, '#eef8ff', 1, (1, .7, .25), emit=.3) for a in (-1, 1)]
@model
def lawyer(m): m.box(0, 0, 0, .24, .1, .17, '#6b432a', .02); m.box(0, -.052, .08, .25, .012, .03, 'gold', .004, gloss=.8); m.tube([(-.05, 0, .17), (-.05, 0, .22), (.05, 0, .22), (.05, 0, .17)], .013, 'dark', 6)
@model
def curtain(m): m.cyl(-.15, 0, .3, .012, .3, 'gold', 8, rot=(0, math.pi / 2, 0), gloss=.8); [m.cyl(-.12 + k * .04, .008 * (k % 2), .02, .028, .28, '#b9432f' if k % 2 else '#d5543f', 8) for k in range(7)]
@model
def turret(m): m.cyl(0, 0, -.1, .3, .95, 'stone', 14, .27); m.cyl(0, 0, .85, .34, .16, 'stone2', 14); [m.box(.29 * math.cos(a), .29 * math.sin(a), 1.0, .12, .1, .1, 'stone', .01, (0, 0, a)) for a in [k * math.tau / 7 for k in range(7)]]; m.cyl(0, 0, 1.0, .02, .45, 'dark', 6); m.box(.13, 0, 1.3, .24, .015, .14, 'red', .004)
# ---- added with the Serpent, the Clock and the Sleeper
@model
def serpent(m): m.ball(0, 0, .02, .2, '#6fb04e', 3, (1, 1.15, .82)); m.ball(0, -.17, -.03, .14, '#7fbf5a', 3, (1.05, 1, .7)); [(m.ball(a * .1, -.1, .15, .062, 'white', 2), m.ball(a * .115, -.145, .165, .032, 'dark', 1), m.ball(a * .05, -.29, .0, .014, 'dark', 1)) for a in (-1, 1)]; m.tube([(0, -.28, -.07), (0, -.38, -.06)], .013, 'red', 5); [m.tube([(0, -.38, -.06), (a * .035, -.45, -.03)], .011, 'red', 5) for a in (-1, 1)]; [m.cyl(0, .02 + k * .1, .17 - k * .03, .035, .09, 'gold', 4, 0) for k in range(2)]
@model
def tbomb(m): m.ball(0, 0, .16, .16, '#3a3444', 3, gloss=.6); m.cyl(0, -.14, .16, .11, .04, 'cream', 22, rot=(math.pi / 2, 0, 0)); m.box(0, -.184, .16, .02, .012, .075, 'dark', 0); m.box(.025, -.184, .15, .06, .012, .02, 'red', 0); [m.ball(a * .09, 0, .31, .05, 'gold', 2, (1, 1, .75), gloss=.8) for a in (-1, 1)]; m.box(0, 0, .3, .02, .02, .06, 'gold', .004); [m.cyl(a * .08, 0, 0, .018, .05, 'gold', 6) for a in (-1, 1)]
@model
def alarm(m): m.cyl(0, 0, .15, .13, .09, 'red', 22, rot=(math.pi / 2, 0, 0), bev=.015); m.cyl(0, -.08, .15, .1, .02, 'cream', 22, rot=(math.pi / 2, 0, 0)); m.box(0, -.104, .15, .018, .012, .065, 'dark', 0); m.box(.022, -.104, .14, .05, .012, .018, 'dark', 0); [m.ball(a * .08, 0, .29, .045, 'gold', 2, (1, 1, .7), gloss=.8) for a in (-1, 1)]; [m.cyl(a * .07, 0, 0, .016, .05, 'gold', 6) for a in (-1, 1)]
# ---- added with the Child, the Mason, the Dealer and the Garden
@model
def ruin(m): m.push(0, 0, 0, 0, 1, .02, .05); m.box(0, .06, 0, .56, .5, .36, '#b7a78f', .015); m.gable(0, .06, .35, .56, .5, .3, '#7b6a60'); m.wedge(0, .06, .35, .54, .48, .28, '#a8977f'); m.pop(); m.ball(.1, -.17, .52, .09, '#2f2830', 2, (1, .5, .8)); m.box(-.06, -.195, .02, .13, .03, .24, '#3a3036', 0); [m.box(-.06, -.215, z, .24, .025, .045, 'wood', .005, (0, a, 0)) for z, a in ((.07, .22), (.16, -.18))]; m.box(.16, -.195, .13, .12, .03, .12, '#3a3036', 0); m.box(.16, -.215, .17, .17, .02, .035, 'wood', .004, (0, .5, 0)); m.cyl(-.3, -.2, 0, .03, .16, 'wood2', 6, .02, rot=(.2, .3, 0)); [m.ball(x, y, .03, .05, '#8f9a5a', 1) for x, y in ((.32, -.2), (-.2, -.32), (.05, -.36))]
@model
def palace(m):
    m.box(0, .02, 0, .88, .74, .1, 'cream', .02); m.box(0, .06, .1, .58, .48, .46, '#fff0cc', .015); m.box(0, .06, .54, .64, .54, .06, 'gold', .015, gloss=.8); m.box(0, .06, .6, .4, .32, .16, '#fff0cc', .015); m.box(0, .06, .75, .46, .38, .05, 'gold', .012, gloss=.8)
    m.cyl(0, .06, .8, .15, .1, 'gold', 7, .19, gloss=.9); [(m.cyl(.17 * math.cos(a), .06 + .17 * math.sin(a), .88, .042, .13, 'gold', 6, 0, gloss=.9), m.ball(.17 * math.cos(a), .06 + .17 * math.sin(a), 1.03, .028, 'red', 1)) for a in [k * math.tau / 7 for k in range(7)]]; m.ball(0, .06, .9, .11, '#7a2436', 2, (1, 1, .8))
    [(m.box(a * .36, b, .08, .19, .19, .5, '#fff0cc', .015), m.box(a * .36, b, .57, .23, .23, .05, 'gold', .01, gloss=.8), m.cyl(a * .36, b, .62, .16, .24, '#3f6cb5', 4, 0, rot=(0, 0, math.pi / 4)), m.cyl(a * .36, b, .84, .008, .14, 'gold2', 5), m.box(a * .36 + .05, b, .92, .09, .012, .055, 'red', 0)) for a in (-1, 1) for b in (-.24, .32)]
    [m.box(-.18 + k * .12, -.19, .26, .055, .03, .14, 'win', .004, emit=.4) for k in range(4)]; m.box(0, -.31, .1, .24, .14, .05, 'cream', .01); m.box(0, -.2, .1, .14, .04, .13, 'red', .015)
@model
def glue(m): m.cyl(0, 0, 0, .13, .2, 'white', 18, bev=.02); m.cyl(0, 0, .2, .13, .08, 'white', 18, .06); m.cyl(0, 0, .27, .05, .12, '#f08a3a', 12, .018); m.cyl(0, 0, .05, .134, .1, '#4aa8e8', 18); m.ball(.13, -.1, .02, .08, 'white', 2, (1.4, 1, .35), gloss=.7)
@model
def weedk(m): m.cyl(0, 0, 0, .12, .24, '#6a9a4a', 16, bev=.02); m.cyl(0, 0, .24, .05, .06, 'dark', 10); m.box(.05, 0, .29, .2, .06, .05, 'red', .01); m.cyl(0, 0, .07, .124, .11, 'cream', 16); [m.box(0, -.125, .115, .14, .015, .025, 'red', 0, (0, a, 0)) for a in (.7, -.7)]
@model
def stoneslab(m): m.box(0, 0, 0, .97, .97, .1, '#b3aa9c', .03); m.box(0, 0, .085, .82, .82, .03, '#c8bfb0', .012); [m.box(x, y, .1, a, b, .02, '#8f877b', 0) for x, y, a, b in ((-.28, -.36, .16, .04), (.3, -.36, .1, .04), (.36, .2, .04, .16), (-.36, .1, .04, .2), (.1, .36, .2, .04))]
@model
def rootmat(m):
    R_ = random.Random(3)
    for k in range(8):
        a = k * math.tau / 8 + .2; r = .52 if k % 2 else .6; m.tube([(r * t * math.cos(a + .5 * math.sin(t * 4 + k)), r * t * math.sin(a + .5 * math.sin(t * 4 + k)), .02 + .055 * math.sin(math.pi * t) + .01 * (k % 3)) for t in [q / 7 for q in range(8)]], [.045 - .03 * q / 7 for q in range(8)], '#7a5a3a' if k % 3 else '#8b6a44', 7)
    for k in range(9): a = R_.random() * math.tau; r = .2 + R_.random() * .26; x, y = r * math.cos(a), r * math.sin(a); m.ball(x, y, .08, .055, '#7fb84a' if k % 2 else '#96cc5c', 1, (1.5, .8, .5), rot=(0, 0, a)); 
# ---- added with the islands that fight back and the last island
@model
def cannon(m): m.cyl(0, 0, 0, .4, .14, 'stone', 16, .37, bev=.02); m.cyl(0, 0, .13, .32, .06, 'stone2', 16); [m.box(a * .17, .03, .18, .07, .34, .2, 'wood', .02) for a in (-1, 1)]; [m.cyl(a * .24, .06, .27, .13, .05, 'wood2', 14, rot=(0, math.pi / 2, 0)) for a in (-1, 1)]; m.push(0, .1, .36, 0, 1, -.42, 0); m.cyl(0, -.28, 0, .11, .56, '#3a3a44', 16, .14, rot=(math.pi / 2, 0, 0), gloss=.6); m.ring(0, -.5, 0, .105, .03, '#4a4a56', 18, 8, (math.pi / 2, 0, 0), gloss=.6); m.ball(0, .08, 0, .14, '#3a3a44', 2, gloss=.6); m.ball(0, .22, 0, .05, '#4a4a56', 2, gloss=.6); m.pop(); [m.ball(x, y, z, .06, '#2f2f38', 2, gloss=.6) for x, y, z in ((.28, -.24, .24), (.36, -.14, .24), (.31, -.18, .33))]; m.flag(-.3, .2, .16, .5, 'red')
@model
def wtower(m): m.cyl(0, 0, 0, .3, .1, 'stone2', 14, .28, bev=.02); m.cyl(0, 0, .08, .22, .62, '#8a80a8', 14, .18); [m.cyl(0, 0, z, .225 - z * .06, .03, '#6f668e', 14) for z in (.2, .42)]; m.cyl(0, 0, .68, .3, .16, '#9a90ba', 12, .3, bev=.015); m.cyl(0, 0, .82, .34, .46, '#5a3f9a', 14, .02); m.push(.05, 0, 1.24, 0, 1, 0, .5); m.cyl(0, 0, 0, .035, .16, '#5a3f9a', 8, .005); m.pop(); [m.box(.3 * math.sin(a), -.3 * math.cos(a), .72, .07, .02, .09, 'win', .004, (0, 0, a), emit=.8) for a in (-.9, 0, .9)]; m.box(0, -.23, .1, .12, .04, .2, 'wood', .02); m.box(.02, -.205, .46, .06, .03, .1, 'win', .004, emit=.8); [m.ball(.36 * math.cos(a), .36 * math.sin(a), .62 + .1 * k, .035, '#ffe27a', 1, emit=.9) for k, a in enumerate((.4, 2.4, 4.3))]
@model
def altar(m): [m.cyl(0, 0, z, r, .09, c, 6, bev=.015) for z, r, c in ((0, .42, 'stone'), (.08, .34, 'stone2'), (.16, .26, 'stone'))]; m.cyl(0, 0, .24, .08, .34, '#5a2436', 6, .14); m.cyl(0, 0, .56, .2, .06, '#7a2f48', 6, .2, bev=.01); m.ball(0, 0, .78, .13, '#ff5a7a', 2, (1, 1, 1.25), emit=.9); [(m.cyl(.32 * math.cos(a), .32 * math.sin(a), .08, .04, .5, 'stone2', 6, .03), m.ball(.32 * math.cos(a), .32 * math.sin(a), .6, .05, '#ff8aa0', 1, emit=.8)) for a in (.8, 2.36, 3.92, 5.5)]
@model
def rocketb(m): m.cyl(0, 0, 0, .42, .08, 'stone2', 20, bev=.02); m.ring(0, 0, .09, .32, .03, 'gold', 28, 8, gloss=.8); m.cyl(0, 0, .14, .17, .74, 'white', 20, .19, gloss=.3); m.cyl(0, 0, .86, .19, .16, 'white', 20, .15, gloss=.3); m.cyl(0, 0, 1.0, .155, .3, 'red', 20, .01, gloss=.3); m.cyl(0, 0, .44, .193, .07, 'red', 20, gloss=.3); m.cyl(0, 0, .08, .12, .08, 'steel2', 16, .16); [m.box(.23 * math.cos(a), .23 * math.sin(a), .08, .16, .035, .34, 'red', .01, (0, 0, a)) for a in [k * math.tau / 4 + .4 for k in range(4)]]; [(m.cyl(.19 * math.cos(a), .19 * math.sin(a), .66, .07, .03, 'gold', 14, rot=(math.pi / 2, 0, a + math.pi / 2), gloss=.8), m.ball(.195 * math.cos(a), .195 * math.sin(a), .66, .05, '#7fd0f0', 2, emit=.4)) for a in (-math.pi / 2, .6, 2.6)]; m.box(.34, .2, .08, .06, .06, .9, 'steel', .01); [m.box(.27, .16, z, .2, .03, .03, 'steel', .005, (0, 0, .5)) for z in (.4, .7, .92)]
@model
def balloon(m): m.ball(0, 0, .72, .3, 'red', 3, (1, 1, 1.12), gloss=.5); [m.ball(0, 0, .72, .303, 'cream', 3, (.34, 1, 1.12), rot=(0, 0, a), gloss=.5) for a in (0, math.pi / 2)]; m.cyl(0, 0, .36, .05, .07, 'gold', 10, .09); [m.tube([(.05 * math.cos(a), .05 * math.sin(a), .38), (.16 * math.cos(a), .16 * math.sin(a), 0)], .01, 'wood2', 5) for a in (.8, 2.4, 3.9, 5.5)]
@model
def paw(m): m.cyl(0, .55, 0, .3, 1.5, '#e08a4a', 18, .24, rot=(-math.pi / 2, 0, 0)) if False else m.tube([(0, 1.7, .95), (0, 1.0, .55), (0, .35, .3), (0, 0, .24)], [.3, .28, .25, .24], '#e08a4a', 18); m.ball(0, -.06, .24, .3, '#f4e3cc', 3, (1.1, 1.05, .8)); [m.ball(-.21 + k * .14, -.33, .2, .1, '#f4e3cc', 2, (1, 1.1, .95)) for k in range(4)]; m.ball(0, -.08, .03, .13, '#e88a9a', 2, (1.2, 1, .4)); [m.ball(-.2 + k * .133, -.34, .1, .05, '#e88a9a', 2, (1, 1, .5)) for k in range(4)]; [m.ring(0, y, z, r, .045, '#c06a30', 24, 8, (math.pi / 2 - .5, 0, 0)) for y, z, r in ((.5, .36, .255), (.85, .49, .27), (1.2, .66, .28))]
@model
def wolf(m): c, c2 = '#6a6a92', '#8a8ab0'; m.ball(0, .04, .3, .15, c, 2, (.8, 1.5, .9)); m.ball(0, -.22, .42, .11, c, 2); m.cyl(0, -.3, .36, .055, .12, c2, 8, .03, rot=(math.pi / 2, 0, 0)); m.ball(0, -.42, .37, .025, 'dark', 1); [m.cyl(a * .06, -.2, .49, .035, .1, c, 4, 0) for a in (-1, 1)]; [m.ball(a * .05, -.31, .45, .016, '#fff3b0', 1, emit=1) for a in (-1, 1)]; [m.cyl(a * .07, y, 0, .032, .24, c, 6) for a in (-1, 1) for y in (-.12, .2)]; m.tube([(0, .24, .34), (0, .4, .36), (0, .5, .46)], [.05, .055, .015], c2, 7)
@model
def catm(m): c, c2, w = '#e08a4a', '#c06a30', '#f4e3cc'; m.ball(0, .06, .3, .15, c, 2, (.85, 1.6, .85)); m.ball(0, -.26, .44, .14, c, 2, (1.1, .95, .95)); [m.cyl(a * .085, -.25, .53, .05, .1, c, 4, 0) for a in (-1, 1)]; m.ball(0, -.38, .4, .05, w, 1, (1.4, .8, .8)); [m.ball(a * .06, -.375, .47, .026, 'dark', 1) for a in (-1, 1)]; [m.cyl(a * .075, y, 0, .035, .24, w, 6) for a in (-1, 1) for y in (-.14, .24)]; m.tube([(0, .28, .36), (0, .44, .42), (0, .46, .66)], [.045, .042, .025], c2, 7); [m.ring(0, y, .3, .132, .022, c2, 14, 5, (math.pi / 2, 0, 0)) for y in (-.02, .12)]
# ---- the last three gods: pinball bumpers, a toy railway, and a pot
@model
def bumper(m): m.cyl(0, 0, 0, .3, .07, 'dark', 26, bev=.02); m.cyl(0, 0, .06, .2, .16, '#f4e3cc', 22); m.ring(0, 0, .2, .3, .055, '#e0466e', 34, 10, emit=.12); m.cyl(0, 0, .22, .27, .09, '#ffd24a', 28, .19, bev=.02, gloss=.5); m.ball(0, 0, .33, .1, 'white', 2, (1, 1, .55), emit=.35); [m.ball(.235 * math.cos(a), .235 * math.sin(a), .285, .028, 'white', 1, emit=.9) for a in [k * math.tau / 8 for k in range(8)]]
@model
def loco(m):
    R_, D_, G_ = '#c9402f', '#2f3440', 'gold'; m.box(0, 0, .09, .74, .3, .07, D_, .02); m.cyl(-.02, 0, .3, .135, .42, R_, 20, rot=(0, math.pi / 2, 0), bev=.01, gloss=.35); m.cyl(.36, 0, .3, .1, .05, D_, 18, rot=(0, math.pi / 2, 0)); m.ring(.4, 0, .3, .135, .02, G_, 22, 7, (0, math.pi / 2, 0), gloss=.8); m.ball(.42, 0, .3, .05, '#fff3b0', 2, emit=1)
    m.box(-.22, 0, .16, .27, .32, .34, R_, .02, gloss=.2); m.box(-.22, 0, .49, .34, .38, .05, D_, .015); [m.box(-.22, a * .163, .31, .13, .012, .12, 'win', 0, emit=.6) for a in (-1, 1)]; m.cyl(.24, 0, .42, .045, .15, D_, 14, .055); m.cyl(.24, 0, .56, .075, .04, G_, 14, .06, gloss=.8); m.ball(.08, 0, .44, .055, G_, 2, gloss=.8); [m.ring(x, 0, .3, .138, .014, G_, 20, 6, (0, math.pi / 2, 0), gloss=.8) for x in (.0, .16)]
    [(m.cyl(x, a * .13 - .02 * (a > 0) + .02 * (a < 0) + a * .035, .075, .075, .04, D_, 16, rot=(math.pi / 2, 0, 0)), m.cyl(x, a * .185 + .012 * a, .075, .03, .02, G_, 10, rot=(math.pi / 2, 0, 0))) for x in (-.24, -.04, .16) for a in (-1, 1)]; flatp = [(.32, -.14), (.5, 0), (.32, .14)]; m.poly(flatp, .04, .06, G_, bev=.01)
@model
def wagon(m): D_ = '#2f3440'; m.box(0, 0, .09, .62, .28, .06, D_, .02); m.box(0, 0, .14, .56, .32, .2, '#3f8f7a', .02); m.box(0, 0, .3, .5, .26, .05, '#241c18', .01); [m.ball(x, y, .34, .075, c, 1, jig=.02) for x, y, c in ((-.16, .04, '#b8743a'), (.02, -.05, '#8f9aa6'), (.17, .05, '#c96a4a'), (-.05, .06, '#b8743a'), (.12, -.06, '#c96a4a'))]; [m.box(x, a * .165, .15, .03, .012, .18, 'gold', 0, gloss=.7) for x in (-.18, .18) for a in (-1, 1)]; [m.cyl(x, a * .16 + .02 * (1 if a < 0 else 0), .07, .07, .035, D_, 16, rot=(math.pi / 2, 0, 0)) for x in (-.17, .17) for a in (-1, 1)]
@model
def railS(m): [m.box(-.375 + k * .25, 0, .005, .1, .56, .035, 'wood2', .006) for k in range(4)]; [m.box(0, a * .15, .038, 1.0, .045, .04, 'steel', .008, gloss=.6) for a in (-1, 1)]
@model
def railC(m):          # joins the side at -x with the side at -y
    P = [(-.5 + .5 * math.cos(a), -.5 + .5 * math.sin(a), a) for a in [k * math.pi / 24 for k in range(13)]]; [m.box(-.5 + .5 * math.cos(a), -.5 + .5 * math.sin(a), .005, .56, .1, .035, 'wood2', .006, (0, 0, a)) for a in (.2, .59, .98, 1.37)]
    for r in (.35, .65): m.tube([(-.5 + r * math.cos(a), -.5 + r * math.sin(a), .056) for _, _, a in P], .026, 'steel', 6, gloss=.6)
@model
def halt(m): m.box(0, 0, 0, .5, .2, .09, 'stone2', .015); m.box(0, .02, .32, .56, .24, .05, '#c9402f', .015); [m.cyl(x, .02, .08, .022, .26, 'wood', 8) for x in (-.2, .2)]; m.box(0, -.09, .22, .26, .02, .08, 'cream', .005)
@model
def cauldron(m): m.ball(0, 0, .34, .4, '#33333f', 3, (1, 1, .82), gloss=.35); m.cyl(0, 0, .56, .36, .07, '#4a4a58', 30, .39, bev=.015, gloss=.4); m.cyl(0, 0, .6, .33, .035, '#1e1e26', 28); [m.cyl(.24 * math.cos(a), .24 * math.sin(a), -.02, .045, .14, '#33333f', 8) for a in (.5, 2.6, 4.7)]; [m.ring(a * .42, 0, .5, .09, .025, '#4a4a58', 18, 7, (math.pi / 2, 0, 0), gloss=.4) for a in (-1, 1)]; [m.cyl(.2 * math.cos(a), .2 * math.sin(a), -.08, .045, .42, 'wood', 8, rot=(1.35, 0, a + 1.57)) for a in (.2, 1.5, 2.8, 4.2, 5.4)]
@model
def cleaver(m): m.box(.0, 0, .0, .62, .05, .42, 'steel', .02, gloss=.8); m.box(0, 0, -.03, .62, .02, .06, 'white', .004, gloss=.9); m.cyl(.3, 0, .32, .05, .4, 'wood2', 12, rot=(0, math.pi / 2, 0)); m.cyl(.22, -.03, .33, .035, .06, 'dark', 12, rot=(math.pi / 2, 0, 0))
@model
def frypan(m): m.cyl(0, 0, 0, .62, .1, '#33333f', 36, .7, bev=.02, gloss=.4); m.cyl(0, 0, .07, .6, .02, '#4a4a58', 34, gloss=.5); m.cyl(.64, 0, .07, .055, .8, 'wood2', 12, rot=(0, math.pi / 2 - .12, 0))
# ---- four more islands that fight back: a lighthouse, a bell tower, a thieves' den and a robot
@model
def lamp(m): m.cyl(0, 0, 0, .4, .1, 'stone', 18, .36, bev=.02); [m.ball(.36 * math.cos(a), .36 * math.sin(a), .05, .09, 'stone2', 1, (1.1, 1, .8), jig=.2) for a in (.4, 1.7, 2.9, 4.1, 5.4)]; [m.cyl(0, 0, .09 + k * .16, .24 - k * .024, .162, 'white' if k % 2 else '#d5432f', 22, .24 - (k + 1) * .024) for k in range(5)]; m.box(0, -.225, .1, .12, .05, .19, 'wood', .015); [m.box(0, -.2 + k * .024, .42 + k * .32, .06, .04, .08, 'win', .004, emit=.7) for k in range(2)]; m.cyl(0, 0, .88, .2, .05, '#3a3a44', 20, .22, bev=.01); [m.cyl(.19 * math.cos(a), .19 * math.sin(a), .92, .012, .1, '#3a3a44', 6) for a in [k * math.tau / 8 for k in range(8)]]; m.ring(0, 0, 1.02, .19, .012, '#3a3a44', 22, 6); m.cyl(0, 0, .92, .11, .2, '#ffe88a', 16, emit=1); [m.box(.112 * math.cos(a), .112 * math.sin(a), .92, .02, .02, .2, '#3a3a44', 0) for a in [k * math.tau / 6 for k in range(6)]]; m.cyl(0, 0, 1.12, .17, .16, '#d5432f', 18, .02); m.ball(0, 0, 1.3, .035, 'gold', 2, gloss=.7)
@model
def bell(m): m.box(0, 0, 0, .62, .62, .1, 'stone2', .02); m.box(0, 0, .09, .46, .46, .52, '#c98a5a', .015); [m.box(a * .22, b * .22, .09, .09, .09, .54, '#e6cfa6', .01) for a in (-1, 1) for b in (-1, 1)]; m.box(0, -.235, .1, .15, .04, .24, 'wood', .02); m.box(0, 0, .61, .56, .56, .06, '#e6cfa6', .015); [m.box(a * .2, b * .2, .66, .075, .075, .42, '#e6cfa6', .008) for a in (-1, 1) for b in (-1, 1)]; m.box(0, 0, 1.0, .08, .46, .05, 'wood2', .008); m.cyl(0, 0, .74, .165, .06, 'gold', 24, .14, gloss=.8); m.cyl(0, 0, .8, .14, .14, 'gold', 24, .07, gloss=.8); m.ball(0, 0, .94, .07, 'gold', 2, gloss=.8); m.ball(0, 0, .73, .045, '#8a5a2a', 2); m.box(0, 0, 1.06, .58, .58, .05, '#e6cfa6', .012); m.pyr(0, 0, 1.1, .44, .3, 'roof2'); m.ball(0, 0, 1.41, .035, 'gold', 2, gloss=.7); [m.box(0, -.237, .42, .08, .02, .1, 'win', .004, emit=.6)]
@model
def den(m): m.cyl(0, .08, 0, .44, .24, '#7d766c', 11, .42, bev=.03); m.cyl(0, .09, .22, .42, .18, '#7d766c', 11, .33, bev=.03); m.cyl(0, .1, .39, .33, .13, '#877f74', 10, .16, bev=.03); m.cyl(.3, .22, 0, .2, .26, '#8f877b', 8, .13, bev=.03); m.cyl(-.31, .2, 0, .21, .34, '#8f877b', 8, .12, bev=.03); m.box(0, -.33, 0, .3, .14, .36, '#1e1620', .05); [m.box(a * .18, -.38, 0, .07, .1, .42, 'wood', .012, (0, a * -.06, 0)) for a in (-1, 1)]; m.box(0, -.38, .4, .5, .12, .08, 'wood2', .012, (0, .05, 0)); [m.ball(a * .055, -.405, .2, .022, '#ffe27a', 1, emit=1) for a in (-1, 1)]; m.tube([(-.1, .1, .5), (-.1, .1, .78)], .018, 'wood2', 6); m.flag(-.1, .1, .5, .42, '#5a3f7a', .26, .16); m.box(.33, -.3, 0, .2, .15, .12, 'wood', .015); m.box(.33, -.24, .1, .2, .05, .13, 'wood2', .012, (-.5, 0, 0)); [m.box(.28 + k * .05, -.31, .08, .035, .012, .15, c, .004, (0, (k - 1) * .3, .1), emit=.15) for k, c in enumerate(('cream', '#ffd98a', 'cream'))]; m.ball(-.34, -.3, .08, .1, '#c9a26a', 2, (1, 1, .95)); m.cyl(-.34, -.3, .16, .035, .06, '#a8824a', 8, .05); [m.ball(x, y, .025, .03, 'gold', 1, (1, 1, .6), gloss=.8) for x, y in ((-.22, -.38), (-.27, -.42), (-.4, -.42))]
@model
def robot(m):
    B_, D_, L_ = '#5f8fb8', '#2f3440', '#dfe7ee'; [(m.box(a * .2, 0, .02, .15, .52, .16, D_, .05), [m.cyl(a * .2 - .08, y, .1, .06, .16, '#8a96a8', 14, rot=(0, math.pi / 2, 0)) for y in (-.17, 0, .17)]) for a in (-1, 1)]; m.box(0, 0, .16, .34, .36, .07, D_, .02); m.box(0, 0, .22, .52, .4, .4, B_, .05, gloss=.35); m.box(0, -.205, .3, .34, .03, .22, L_, .015); [m.ball(-.09 + k * .09, -.225, .44, .028, c, 1, emit=.9) for k, c in enumerate(('#ff6a5a', '#ffd24a', '#7fe08a'))]; m.box(0, -.222, .34, .22, .01, .05, D_, 0)
    m.cyl(0, 0, .61, .1, .05, D_, 14); m.ball(0, 0, .78, .2, B_, 3, (1.15, 1, .85), gloss=.35); m.box(0, -.13, .73, .34, .14, .11, D_, .04); [m.ball(a * .075, -.2, .785, .035, '#8ff0ff', 2, emit=1) for a in (-1, 1)]; m.cyl(0, 0, .93, .012, .14, D_, 6); m.ball(0, 0, 1.09, .045, '#ff5a4a', 2, emit=.9)
    [m.tube([(a * .26, 0, .52), (a * .37, -.03, .46), (a * .37, -.18, .38)], [.055, .05, .045], '#8a96a8', 10) for a in (-1, 1)]; m.ball(-.37, -.22, .37, .065, D_, 2); m.push(.37, -.25, .38, 0, 1, math.pi / 2, 0); m.cyl(0, 0, 0, .19, .04, 'gold', 22, .17, bev=.01, gloss=.6); m.ball(0, 0, .04, .06, L_, 2, (1, 1, .5)); m.pop()

# the Choir's singers, each on a cloud of their own: a soprano, an alto and a bass
def cloudlet(m, s=1): [m.ball(x * s, y * s, z * s, r * s, 'white', 2, (1, 1, .72)) for x, y, z, r in ((0, 0, 0, .19), (-.17, .02, -.02, .13), (.17, .01, -.02, .14), (.05, -.12, -.01, .12), (-.08, .12, 0, .13))]
def singer(m, h, w, robe, trim, hair, beard=0):
    cloudlet(m); m.cyl(0, 0, .06, w, h, robe, 16, w * .52, bev=.015); m.cyl(0, 0, .06 + h * .1, w * 1.0, .03, trim, 16, w * .97); m.cyl(0, 0, h + .02, w * .6, .05, trim, 14, w * .5)
    z = h + .17; m.ball(0, 0, z, .135, 'skin', 3); m.ball(0, .025, z + .035, .14, hair, 2, (1.04, 1, .92)); m.ball(0, -.128, z - .035, .042, '#8a2f2a', 2, (.85, .5, 1.25)); [m.ball(a * .055, -.118, z + .03, .017, 'dark', 1) for a in (-1, 1)]; [m.ball(a * .085, -.095, z - .015, .026, '#f0a48a', 1, (1, .5, .8)) for a in (-1, 1)]
    if beard: m.ball(0, -.075, z - .095, .1, hair, 2, (1.05, .75, .85)); m.ball(0, -.15, z - .045, .035, '#8a2f2a', 2, (.95, .5, 1.1))
    m.box(0, -w * .78 - .05, .06 + h * .52, .2, .02, .13, 'red', .004, (-.5, 0, 0)); m.box(0, -w * .78 - .062, .07 + h * .52, .17, .012, .105, 'cream', 0, (-.5, 0, 0)); [m.tube([(a * w * .6, 0, .02 + h * .86), (a * w * .95, -w * .5, h * .62), (a * .075, -w * .78 - .03, h * .62)], [.05, .042, .035], robe, 8) for a in (-1, 1)]
@model
def singer1(m): singer(m, .32, .15, '#ef8aa8', 'white', '#f0c04a'); [m.ball(a * .12, .06, .47, .06, '#f0c04a', 2) for a in (-1, 1)]
@model
def singer2(m): singer(m, .37, .19, '#e8b23a', 'white', '#7a4526'); m.ball(0, .06, .68, .075, '#7a4526', 2)
@model
def singer3(m): singer(m, .42, .25, '#5f7fd0', 'white', '#4a3a3a', 1)
# the Fury's fist, knuckles down, and a law
@model
def fist(m):
    R_, K = '#e0503a', '#c43e2c'; m.box(0, 0, .02, .92, .74, .66, R_, .16); [m.box(-.345 + k * .23, -.3, 0, .21, .3, .46, R_, .08) for k in range(4)]; m.box(.02, -.44, .3, .6, .2, .2, K, .08, (0, -.2, 0)); m.cyl(0, .02, .6, .3, .3, R_, 18, .28); m.cyl(0, .02, .82, .4, .2, 'gold', 22, .42, bev=.03, gloss=.7); m.cyl(0, .02, .98, .36, .6, 'white', 20, .42, bev=.03)
@model
def tablet(m):
    m.box(0, 0, 0, 1.0, .16, .8, 'stone', .03); m.cyl(0, .08, .78, .5, .16, 'stone', 30, rot=(math.pi / 2, 0, 0), bev=.02); m.box(0, -.075, .1, .82, .03, .7, 'stone2', .01); [m.box(x, -.095, z, w, .02, .055, 'gold', .006, emit=.35, gloss=.6) for x, z, w in ((0, .92, .4), (0, .74, .62), (-.08, .56, .46), (0, .38, .62), (-.1, .2, .42))]

# the Grandmaster's pieces, and the Snowball
IVO, IVO2 = '#54447c', '#7a68a8'
def foot(m, r=.23): m.cyl(0, 0, 0, r, .07, IVO, 26, r * .94, bev=.015); m.ring(0, 0, .075, r * .86, .022, 'gold', 28, 7, gloss=.8); m.cyl(0, 0, .07, r * .82, .08, IVO, 24, r * .52, bev=.01)
@model
def man_p(m): foot(m, .19); m.cyl(0, 0, .13, .1, .2, IVO, 20, .065); m.cyl(0, 0, .31, .12, .035, IVO2, 22, .1, bev=.008); m.ball(0, 0, .43, .115, IVO, 3)
@model
def man_r(m): foot(m, .24); m.cyl(0, 0, .13, .15, .34, IVO, 22, .125); m.cyl(0, 0, .45, .16, .05, IVO2, 24, .19, bev=.01); m.cyl(0, 0, .49, .19, .12, IVO, 24, bev=.01); [m.box(.15 * math.cos(a), .15 * math.sin(a), .59, .085, .085, .09, IVO, .012, (0, 0, a)) for a in [k * math.tau / 6 for k in range(6)]]
@model
def man_b(m): foot(m, .22); m.cyl(0, 0, .13, .13, .34, IVO, 22, .07); m.cyl(0, 0, .45, .135, .04, IVO2, 24, .11, bev=.01); m.ball(0, 0, .6, .125, IVO, 3, (1, 1, 1.3)); m.box(.06, 0, .6, .03, .3, .16, IVO2, .004, (0, .55, 0)); m.ball(0, 0, .79, .035, 'gold', 2, gloss=.8)
@model
def man_n(m): foot(m, .24); m.tube([(0, .06, .13), (0, .1, .32), (0, .05, .5), (0, -.02, .6)], [.15, .13, .125, .11], IVO, 14); m.push(0, -.1, .58, 0, 1, .5); m.box(0, -.04, -.08, .17, .34, .17, IVO, .05); m.box(0, -.2, -.07, .15, .1, .13, IVO2, .035); m.pop(); [m.box(a * .055, .03, .66, .045, .04, .11, IVO, .012, (-.2, a * .15, 0)) for a in (-1, 1)]; [m.ball(a * .085, -.1, .61, .022, 'dark', 1) for a in (-1, 1)]; [m.box(0, .17 - k * .025, .26 + k * .1, .05, .07, .1, 'gold', .015, (.2, 0, 0), gloss=.6) for k in range(4)]
@model
def man_q(m): foot(m, .26); m.cyl(0, 0, .13, .15, .44, IVO, 24, .085); m.cyl(0, 0, .55, .16, .045, IVO2, 26, .13, bev=.01); m.cyl(0, 0, .59, .1, .18, IVO, 24, .18, bev=.01); [m.ball(.165 * math.cos(a), .165 * math.sin(a), .8, .042, 'gold', 2, gloss=.8) for a in [k * math.tau / 8 for k in range(8)]]; m.ball(0, 0, .8, .1, IVO, 2, (1, 1, .8)); m.ball(0, 0, .91, .045, 'gold', 2, gloss=.8)
@model
def sball(m): m.ball(0, 0, .5, .5, '#f6fbff', 4, jig=.012); r = random.Random(4); [m.ball(.5 + 0 - .5 + .47 * math.cos(a) * math.cos(b), .47 * math.sin(a) * math.cos(b), .5 + .47 * math.sin(b), .1, '#dcecf8', 2, (1, 1, 1)) for a, b in ((.4, .3), (2.2, -.4), (4.0, .5), (5.2, -.2), (3.0, .9))]
