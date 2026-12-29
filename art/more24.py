# the ten ways a card can grow
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from more23 import *
W4 = {}
def n(name):
    def d(f): W4[name] = f; return f
    return d
LEAF, LEAF2, STEM = '#6fb63c', '#8fd052', '#5a8a34'
def leaf(m, x, y, z, s, a, c=LEAF, ry=0): m.push(x, y, z, 0, s, PI / 2, 0); m.push(0, 0, 0, a, 1); m.poly([(.0, 0), (.15, .13), (.2, .3), (.13, .46), (0, .6), (-.13, .46), (-.2, .3), (-.15, .13)], -.03, .06, c, bev=.018, gloss=.35); m.box(0, .27, .035, .018, .44, .012, STEM, .004); m.pop(); m.pop()
def coin(m, x, y, z, r, rot=None, c='gold'): m.push(x, y, z); m.cyl(0, 0, -.045, r, .09, c, 36, bev=.018, rot=rot, gloss=.9); m.ring(0, 0, .045, r * .78, r * .07, '#ffe9a0', 30, 6, gloss=.9) if not rot else None; m.pop()
@n('w_quick')
def _(m):          # a card that takes wing
    m.push(.02, 0, .52, 0, 1, 0, .22); m.box(0, 0, -.36, .5, .07, .72, '#fff4dc', .03, gloss=.3); m.box(0, -.042, -.06, .4, .02, .34, '#5aa9e6', .012); m.box(0, -.042, -.27, .36, .02, .04, '#cbb48e', .006); m.box(0, -.042, -.2, .28, .02, .04, '#cbb48e', .006); m.pop()
    for a in (-1, 1): [(m.push(a * .3, .04, .62 - k * .1, 0, 1, 0, a * (1.12 - k * .3)), m.ball(0, 0, .2 - k * .03, .085, 'white', 3, (.95, .4, 2.7 - k * .4), gloss=.3), m.pop()) for k in range(3)]
@n('w_cheap')
def _(m):          # a gold coin, cut in half
    for sg, dx, dz, tilt in ((-1, -.13, -.02, .1), (1, .15, .06, -.2)):
        m.push(dx, 0, .5 + dz, 0, 1, PI / 2, 0); m.push(0, 0, 0, tilt, 1); H = [(sg * abs(.43 * CO(t)), .43 * S(t)) for t in [-PI / 2 + PI * q / 22 for q in range(23)]]; m.poly(H if sg > 0 else H[::-1], -.07, .14, 'gold', bev=.02, gloss=.9); H = [(sg * (.05 + abs(.3 * CO(t))), .3 * S(t)) for t in [-PI / 2 + PI * q / 18 for q in range(19)]]; m.poly(H if sg > 0 else H[::-1], .06, .035, '#ffe48a', bev=.01, gloss=.95); m.pop(); m.pop()
    [(m.push(x, -.04, z, 0, 1, 0, a), m.box(0, 0, -s / 2, s, s, s, 'gold', .01, gloss=.8), m.pop()) for x, z, s, a in ((.05, 1.0, .07, .4), (.14, 1.1, .05, .9), (-.05, 1.08, .045, .2))]
@n('w_fierce')
def _(m):          # three claw marks through stone
    m.box(0, .06, .04, .92, .2, .9, '#8f96a8', .07); [m.box(x, -.055, z, .22, .03, .1, '#a7aebe', .02) for x, z in ((-.32, .16), (.3, .2), (-.3, .8), (.32, .78))]
    for k in (-1, 0, 1): m.push(k * .25, -.07, .49, 0, 1, PI / 2, 0); m.push(0, 0, 0, -.28, 1); m.poly([(0, .46 - abs(k) * .05), (.075, .1), (.05, -.2), (0, -.48 + abs(k) * .06), (-.05, -.2), (-.055, .1)], -.02, .06, '#d8331f', bev=.012, emit=.25, gloss=.4); m.pop(); m.pop()
@n('w_golden')
def _(m):          # three bars of gold
    for x, y, z in ((-.25, .0, .0), (.25, .0, .0), (0, -.02, .23)): m.box(x, y, z, .44, .62, .21, 'gold', .05, gloss=.95); m.box(x, y, z + .205, .3, .46, .012, '#ffe48a', .006, gloss=.95)
    [(m.push(x, -.36, z, 0, s, PI / 2, 0), m.poly([(.0, .16), (.035, .035), (.16, 0), (.035, -.035), (0, -.16), (-.035, -.035), (-.16, 0), (-.035, .035)], -.01, .03, 'white', emit=.9), m.pop()) for x, z, s in ((.34, .52, 1.1), (-.4, .4, .7), (-.1, .64, .6))]
@n('w_rolling')
def _(m):          # a boulder on its way downhill
    m.push(0, 0, 0, 0, 1, 0, 0); m.push(.0, .06, 0, 0, 1, PI / 2, 0); m.poly([(-.6, 0), (.6, 0), (.6, .1), (-.6, .56)], -.2, .4, GR, bev=.02); m.pop(); m.ball(.1, .02, .62, .3, '#9a8a78', 2, jig=.07); [m.ball(.1 + x, -.22, .62 + z, r, '#7d6e5e', 1, (1, .3, 1)) for x, z, r in ((-.1, .08, .06), (.1, -.06, .05), (.04, .16, .035))]
    [m.tube([(-.24 - d, .0, .78 + z), (-.4 - d, .0, .85 + z), (-.56 - d, .0, .91 + z)], [.022, .016, .004], 'white', 7, .6) for d, z in ((0, .14), (.03, .0), (.1, -.13))]; m.pop()
@n('w_loyal')
def _(m):          # a dog bowl of a badge: a round collar tag with a paw, on a red collar
    m.ring(0, .06, .84, .3, .07, '#d8402c', 40, 10, rot=(PI / 2 - .25, 0, 0)); [m.ball(.3 * CO(t), .0, .84 + .3 * S(t), .03, 'gold', 1, gloss=.9) for t in (.5, 1.2, 1.94, 2.64)]; m.ring(0, -.02, .56, .06, .018, '#cfd8e6', 20, 6, rot=(PI / 2, 0, 0), gloss=.9)
    m.cyl(0, .02, .27, .3, .08, 'gold', 40, bev=.02, rot=(PI / 2, 0, 0), gloss=.85); m.ball(0, -.07, .2, .11, '#8a4a1e', 3, (1.15, .4, .95)); [m.ball(x, -.07, z, .05, '#8a4a1e', 2, (.9, .5, 1.15)) for x, z in ((-.15, .31), (-.055, .385), (.055, .385), (.15, .31))]
@n('w_stubborn')
def _(m):          # a boomerang, on its way back
    for sg in (-1, 1):
        m.push(.0, 0, .78, 0, 1, 0, sg * 2.36); m.ball(0, 0, .3, .1, '#c9782e', 4, (1.15, .5, 3.5), gloss=.5); [m.ball(0, 0, z, .1 * r, c, 3, (1.15, .56, .42), gloss=.4) for z, r, c in ((.45, .97, '#fff0cc'), (.53, .86, '#d8402c'))]; m.pop()
    m.ball(0, 0, .74, .125, '#c9782e', 4, (1, .42, .9), gloss=.5)
    P = [(.5 * CO(t), .06, .52 + .46 * S(t)) for t in [-2.5 + q * .2 for q in range(11)]]; m.tube(P, [.006 + .0022 * q for q in range(11)], 'white', 7, .6); x, y, z = P[-1]; m.push(x, y, z, 0, 1, 0, -.35); m.cyl(0, 0, 0, .085, .17, 'white', 14, .0, emit=.6); m.pop()
@n('w_pious')
def _(m):          # a candle with a halo
    m.cyl(0, 0, -.02, .32, .07, 'gold', 34, .28, bev=.014, gloss=.85); m.cyl(0, 0, .05, .15, .5, '#fff4dc', 28, bev=.02); [m.cyl(.15 * CO(t), .15 * S(t), .55 - h, .032, h, '#fff9ea', 12, .02) for t, h in ((-1.9, .2), (-1.0, .3), (-.3, .14), (3.0, .24))]; m.cyl(0, 0, .55, .014, .07, '#3a2620', 8); flame(m, 0, -.02, .58, .5); m.ring(0, 0, 1.12, .27, .036, 'gold', 40, 9, gloss=.95, emit=.45)
@n('w_double')
def _(m):          # two cherries on one stalk
    [(m.ball(a * .26, 0, .24, .225, '#d8262f', 4, (1, 1, .95), gloss=.85), m.ball(a * .26 - .09, -.16, .34, .045, 'white', 2, (1, .6, 1.2)), m.tube([(a * .26, 0, .43), (a * .2, 0, .66), (.04, .02, .98)], [.018, .016, .022], STEM, 8)) for a in (-1, 1)]; leaf(m, .06, -.02, .97, .72, -1.25, LEAF); leaf(m, .02, .03, .97, .5, 1.1, LEAF2)
@n('w_restless')
def _(m):          # a box that opens by itself
    m.box(0, .04, 0, .6, .5, .4, '#3f8fd0', .04, gloss=.3); m.box(0, -.21, .12, .34, .02, .16, '#ffd42e', .01); m.box(0, .33, .36, .62, .06, .48, '#d8402c', .03); m.tube([(.13 * CO(t), .04 + .13 * S(t), .36 + t * .019) for t in [q * .45 for q in range(42)]], [.026] * 42, '#cfd8e6', 7, gloss=.9); m.ball(0, .04, .88, .19, '#ffd42e', 4, gloss=.5); [m.ball(x, -.13, .92, .03, '#3a2620', 2) for x in (-.07, .07)]; m.tube([(-.08, -.135, .83), (0, -.155, .79), (.08, -.135, .83)], [.014] * 3, '#3a2620', 7); [m.cyl(a * .1, .04, 1.03, .06, .22, c, 14, .0, rot=(0, a * .5, 0)) for a, c in ((-1, '#d8402c'), (1, '#3f8fd0'))]
@n('sprout')
def _(m):          # a card with two leaves growing out of it
    m.push(0, .05, .0); m.box(0, 0, .0, .62, .08, .62, '#fff4dc', .04, gloss=.3); m.box(0, -.048, .2, .5, .02, .34, '#f0a53a', .014); m.box(0, -.048, .1, .4, .02, .045, '#cbb48e', .006); m.pop(); m.tube([(0, .04, .6), (.01, .03, .74), (0, .02, .86)], [.035, .03, .026], STEM, 9); leaf(m, .0, 0, .84, .82, -.95, LEAF); leaf(m, 0, .02, .84, .82, .95, LEAF2)
NEW4 = 'w_quick,w_cheap,w_fierce,w_golden,w_rolling,w_loyal,w_stubborn,w_pious,w_double,w_restless,sprout'
if __name__ == '__main__': main(W4, NEW, 'names26.txt'); open(HERE + '/names26.txt', 'w').write(NEW4)
