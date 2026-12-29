# new cards for the Storm and the Furnace, and the bellows that stand beside the island
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from more22 import *
W3 = {}
def n(name):
    def d(f): W3[name] = f; return f
    return d
CL, CL2, BO, BL, LE, WO = '#5b6684', '#7f8bab', '#ffd42e', '#8fe0ff', '#a8432e', '#8a5a34'
def zig(m, P, r, c, e=.7): [m.tube([P[k], P[k + 1]], [r, r], c, 7, e) for k in range(len(P) - 1)]; [m.ball(*p, r * 1.05, c, 1, emit=e) for p in P[1:-1]]
def boltz(m, x, y, z, s, c=BO, ry=0, e=.55):          # a fat flat bolt, pointing down
    m.push(x, y, z, 0, s, PI / 2, 0); m.push(0, 0, 0, ry, 1); m.poly([(.1, .5), (-.22, -.02), (-.03, -.02), (-.13, -.5), (.24, .1), (.04, .1), (.22, .5)], -.05, .1, c, emit=e, gloss=.4, bev=.012); m.pop(); m.pop()
def fl(m, x, y, z, s, a='#ff7a2a', b='#ffd23a'): flame(m, x, y, z, s)
@n('volta')
def _(m):
    m.cyl(0, 0, -.02, .34, .07, '#3a4258', 34, .3, bev=.014); m.cyl(0, 0, .05, .13, .5, '#c98a4a', 24, .12, gloss=.6); [m.ring(0, 0, .09 + k * .048, .135, .022, '#e2a860', 28, 6, gloss=.7) for k in range(9)]; m.ball(0, 0, .72, .21, '#cfd8e6', 4, (1, 1, .82), gloss=.95); m.ring(0, 0, .7, .25, .05, '#aab6cc', 36, 9, gloss=.95)
    for P in ([(-.18, -.12, .8), (-.36, -.16, .92), (-.3, -.16, 1.0), (-.54, -.16, 1.14)], [(.19, -.12, .78), (.36, -.16, .84), (.35, -.16, .94), (.6, -.16, .98)], [(-.2, -.12, .64), (-.4, -.16, .6), (-.4, -.16, .5), (-.62, -.16, .42)], [(.05, -.1, .9), (.1, -.14, 1.04), (.02, -.14, 1.08), (.12, -.14, 1.24)], [(.2, -.12, .66), (.42, -.16, .58), (.4, -.16, .48), (.6, -.16, .36)]): zig(m, P, .018, BL, 1)
@n('induc')
def _(m):
    [m.cyl(x, y, -.05, .29, .05, GR, 30, bev=.012) for x, y in ((-.42, .05), (.42, .05), (0, -.34))]; mini(m, A['house'], -.42, .05, 0, .56, .15); mini(m, A['hut'], .42, .05, 0, .54, -.15); mini(m, A['hut2'], 0, -.34, 0, .5, .1)
    zig(m, [(-.36, -.05, .62), (-.2, -.1, .82), (-.12, -.1, .72), (.06, -.1, .86), (.14, -.1, .76), (.36, -.05, .56)], .024, BL, 1); zig(m, [(-.3, -.2, .5), (-.22, -.4, .5), (-.14, -.4, .42), (-.04, -.42, .46)], .018, BL, 1); [m.ball(x, y, z, .042, BO, 2, emit=1) for x, y, z in ((-.36, -.05, .62), (.36, -.05, .56), (-.03, -.42, .47))]
@n('shortc')
def _(m):
    m.box(0, .04, .0, .92, .3, .56, '#d8452f', .05, gloss=.35); m.box(0, .04, .5, .86, .26, .06, '#3a4258', .02); [(m.cyl(a * .27, .02, .56, .075, .11, c, 20, bev=.01, gloss=.8)) for a, c in ((-1, '#cfd8e6'), (1, BO))]; m.box(0, -.125, .1, .56, .03, .34, '#fff4dc', .02); boltz(m, 0, -.16, .27, .3, '#3a4258', 0, 0)
    zig(m, [(-.27, 0, .7), (-.2, -.04, .92), (-.08, -.04, .84), (.0, -.04, 1.06), (.1, -.04, .88), (.2, -.04, .96), (.27, 0, .7)], .03, BL, 1); [zig(m, P, .014, 'white', 1) for P in ([(-.08, -.05, .86), (-.22, -.08, 1.04), (-.18, -.08, 1.14)], [(.1, -.05, .9), (.26, -.08, 1.06), (.24, -.08, 1.18)], [(0, -.05, 1.04), (.02, -.08, 1.22)])]
@n('stoke')
def _(m):
    [m.ball(x, y, z, r, '#2e2830', 2, jig=.09) for x, y, z, r in ((-.3, 0, .1, .15), (.0, -.06, .1, .16), (.28, .02, .1, .14), (-.14, .14, .14, .15), (.16, .16, .14, .15), (-.02, .06, .24, .14))]; [m.ball(x, y, z, .075, '#ff6a1a', 2, jig=.05, emit=1) for x, y, z in ((-.17, -.1, .14), (.15, -.09, .15), (-.02, -.09, .27), (.3, -.1, .06))]; [flame(m, x, y, z, s) for x, y, z, s in ((-.14, .02, .26, .62), (.14, .04, .24, .74), (.0, -.05, .32, .5))]
    m.push(.38, -.26, .36, 0, 1, 0, -.78); m.cyl(0, 0, -.42, .026, .98, '#5a6274', 12, gloss=.8); m.box(0, 0, -.6, .05, .05, .2, '#5a6274', .012, gloss=.8); m.cyl(0, 0, .5, .05, .2, WO, 16, bev=.012); m.pop()
def bellows(m, op=.42):
    m.push(0, 0, 0, 0, 1, 0, 0); [(m.push(-.1, 0, .3 + a * op * .36, 0, 1, 0, a * op * .55), m.poly([(.46 * CO(t) * (1.18 if CO(t) > 0 else 1), .3 * S(t) * (1 if CO(t) < .25 else max(.32, 1.18 - CO(t)))) for t in [q * math.tau / 26 for q in range(26)]], -.03, .06, WO, bev=.012), m.box(-.58, 0, -.025, .34, .1, .05, WO, .02), m.pop()) for a in (-1, 1)]
    m.push(-.12, 0, .3); [m.cyl(0, 0, z - .02, r, .045, LE if k % 2 else '#c65a3e', 28, r) for k, (z, r) in enumerate([(-.11 + q * .044, .27 + .035 * (q % 2)) for q in range(6)])]; m.pop(); m.cyl(.34, 0, .3, .06, .4, 'gold', 18, .035, rot=(0, PI / 2, 0), gloss=.8); m.cyl(.32, 0, .3, .085, .1, '#5a3a20', 18, .07, rot=(0, PI / 2, 0)); [m.ball(-.12 + .3 * CO(t), .27 * S(t), .3 + a * .19, .02, 'gold', 1, gloss=.8) for t in [q * math.tau / 10 for q in range(10)] for a in (-1, 1)]; m.pop()
@n('bellw')
def _(m): m.push(-.2, .02, .3, .3, 1.0, 0, .24); bellows(m); m.pop(); [flame(m, x, -.1, z, s) for x, z, s in ((.44, .02, .74), (.3, -.03, .48), (.58, -.02, .54))]; [m.tube([(.36, -.16, z), (.46, -.18, z + .02), (.54, -.18, z - .01)], [.004, .013, .003], 'white', 6, .7) for z in (.36, .44, .28)]
@fused.a('bellz')
def _(m): bellows(m)
MODELS = 'bellz'
NEW3 = 'volta,induc,shortc,stoke,bellw'
if __name__ == '__main__': main(W3, NEW, 'names25.txt'); open(HERE + '/names25.txt', 'w').write(NEW3)
