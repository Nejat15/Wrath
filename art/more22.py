# new cards for the Tide, the Trickster, the Fury, the Mirror and the Grave
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from more21 import *
W2 = {}
def n(name):
    def d(f): W2[name] = f; return f
    return d
GR, GR2, WA, WA2, FO, RDD, PUR, YE = '#8fc25c', '#6ea544', '#4aa8e8', '#2f86c8', '#f2fbff', '#d8452f', '#7d6cc0', '#ffd83a'
def heart(m, x, y, z, r, c=RDD): [m.ball(x + a * r * .48, y, z + r * .32, r * .62, c, 3, (1, .62, 1), gloss=.6) for a in (-1, 1)]; m.push(x, y, z + r * .1, 0, 1, 0, 0); m.cyl(0, 0, -r * 1.12, .001, r * 1.2, c, 22, r * .98, gloss=.6); m.pop()
def arc(m, cx, cz, R, a0, a1, r, c, y=0, head=1):          # an arrow bent round a point
    P = [(cx + R * CO(a0 + (a1 - a0) * k / 16), y, cz + R * S(a0 + (a1 - a0) * k / 16)) for k in range(17)]; m.tube(P, r, c, 10)
    if head: s_ = 1 if a1 > a0 else -1; a = a1; m.push(P[-1][0], y, P[-1][2], 0, 1, 0, -a - (0 if s_ > 0 else PI)); m.cyl(0, 0, 0, r * 2.5, r * 4.2, c, 14, 0); m.pop()
@n('river')
def _(m):
    m.box(0, 0, -.16, 1.3, 1.0, .3, GR, .05); m.box(0, 0, -.2, 1.26, .96, .1, '#a87a4c', .04); L = [(-.3 + .16 * S(k * .5), .5 - k * .0625) for k in range(17)]; R_ = [(x + .34 + .05 * S(k * .7), y) for k, (x, y) in enumerate(L)]; [m.box(-.13 + .08 * (S(q * .5) + .34 * S(q * .7)) + .0, .5 - q * .0625 - .01, .1, .34 + .05 * S(q * .7) - .16 * S(q * .5) * 0, .03, .055, WA, 0, gloss=.8) for q in [z / 3.2 for z in range(52)]]; x0, x1 = -.13 + .08 * (S(8) + .34 * S(11.2)) - .17 - .025 * S(11.2), -.13 + .08 * (S(8) + .34 * S(11.2)) + .17 + .025 * S(11.2); m.box((x0 + x1) / 2, -.515, -.2, x1 - x0, .04, .36, WA, .012, gloss=.8); [m.ball(x0 + (x1 - x0) * q, -.54, -.19, .06, FO, 2) for q in (.08, .36, .64, .92)]
    [m.tube([(x, y, .158), (x + .02, y - .06, .163), (x - .01, y - .12, .158)], [.005, .02, .005], FO, 7, .5) for x, y in ((-.1, .4), (.06, .3), (-.04, .08), (.12, -.02), (-.06, -.3), (.08, -.34))]
    mini(m, A['hut'], -.44, .1, .14, .52, .3); mini(m, A['house'], .43, .14, .14, .6, -.2); m.push(.02, -.12, .15, .2, 1, .16, .2); mini(m, A['hut2'], 0, 0, 0, .44); m.pop()
@n('flots')
def _(m):
    m.cyl(0, 0, -.05, .66, .08, WA, 44, bev=.02, gloss=.8); m.ring(0, 0, .035, .52, .016, FO, 48, 6, emit=.3); m.ring(.05, 0, .035, .38, .012, FO, 40, 6, emit=.3)
    for x, y, z, rz, rx, ry, l in ((-.16, -.12, .1, .5, .1, .06, .7), (.14, .04, .13, -.35, -.06, -.12, .66), (.02, -.28, .08, -.1, .05, .05, .5)): m.push(x, y, z, rz, 1, rx, ry); m.box(0, 0, 0, l, .1, .05, '#a8743e', .012); [m.ball(a * l * .4, 0, .055, .016, '#5a3a20', 1) for a in (-1, 1)]; m.pop()
    m.push(-.12, .16, .14, .4, 1, -.3, .32); mini(m, A['hut'], 0, 0, 0, .62); m.pop(); m.push(.3, -.02, .16, .3, 1, .2, -.25); m.box(0, 0, 0, .26, .26, .26, '#c9924e', .015); [m.box(0, -.135, z, .27, .02, .045, '#8a5a2c', .006) for z in (.0, .215)]; [m.box(a * .11, -.137, .02, .045, .02, .22, '#8a5a2c', .006) for a in (-1, 1)]; m.pop()
    [m.ball(x, y, z, r, FO, 2) for x, y, z, r in ((-.5, -.2, .06, .05), (.48, -.26, .05, .06), (.1, -.42, .05, .045), (-.3, -.38, .04, .035))]
@n('countt')
def _(m):
    m.ball(0, 0, .3, .31, RDD, 3, (1.08, 1, 1)); [m.ball(a * .24, -.17, .23, .095, '#ec6a52', 3) for a in (-1, 1)]; [(m.tube([(a * .12 + .065 * CO(t), -.302, .37 - .045 * S(t)) for t in [q * PI / 8 for q in range(9)]], .015, 'dark', 6), m.box(a * .13, -.285, .43, .15, .05, .035, 'dark', .008, (0, a * -.22, 0))) for a in (-1, 1)]; m.ball(0, -.32, .2, .03, 'dark', 2, (1.3, .5, .8))
    m.ball(.04, .02, .87, .27, 'white', 4, (1.32, .42, 1)); [m.ball(x, .0, z, r, 'white', 3) for x, z, r in ((-.2, .6, .05), (-.24, .52, .03))]; m.box(-.09, -.115, .74, .055, .03, .26, '#3a2620', .012); m.box(-.125, -.115, .92, .06, .03, .05, '#3a2620', .01, (0, -.6, 0)); m.ring(.13, -.115, .87, .092, .03, '#3a2620', 30, 10, rot=(PI / 2, 0, 0))
@n('swit')
def _(m):
    [m.cyl(x, 0, -.04, .3, .05, GR, 32, bev=.012) for x in (-.36, .36)]; mini(m, A['bank'], -.36, 0, .01, .62, .12); mini(m, A['hut'], .36, 0, .01, .62, -.1); arc(m, 0, .46, .44, PI * .86, PI * .16, .036, PUR, -.08); arc(m, 0, .22, .44, -PI * .14, -PI * .84, .036, YE, -.36)
@n('shelg')
def _(m):
    m.cyl(0, 0, -.06, .74, .06, '#3f7a4e', 44, bev=.02); m.ring(0, 0, .0, .7, .02, 'gold', 48, 6, gloss=.7)
    for x, z, r in ((-.42, .0, 0), (.42, .0, 0), (0, .3, .22)): m.push(x, -.02, z, 0, 1, 0, r); m.cyl(0, 0, 0, .205, .36, PUR, 30, .14, bev=.012, gloss=.5); m.ring(0, 0, .035, .203, .022, YE, 34, 7, gloss=.6); m.ring(0, 0, .3, .152, .014, YE, 34, 6, gloss=.6); m.pop()
    m.push(0, -.04, 0, 0, 1); mini(m, A['bank'], 0, 0, 0, .42, .15); m.pop(); [m.tube([(a * .15, -.1, .36), (a * .24, -.1, .44)], .012, 'white', 6, .7) for a in (-1, 1)]
@n('rigg')
def _(m):
    mini(m, A['house'], 0, .04, 0, .92, .12); m.box(0, -.26, .0, .09, .04, .46, YE, .008); m.box(0, -.0, .19, .74, .58, .07, YE, .01)
    for a in (-1, 1): m.push(a * .1, -.33, .27, 0, 1, 0, a * .5); m.ball(0, 0, 0, .1, YE, 3, (1.15, .5, .72)); m.pop()
    m.ball(0, -.36, .26, .045, '#e8b41e', 2)
    for x, y, z, ry, c in ((-.24, .0, .66, -.42, RDD), (.02, .05, .78, .05, WA), (.27, .0, .66, .5, '#6fb04e')): m.push(x, y, z, 0, 1, 0, ry); m.cyl(0, 0, 0, .06, .24, c, 18, bev=.008); m.cyl(0, 0, .24, .078, .13, 'white', 18, 0); m.cyl(0, 0, -.2, .012, .22, '#a8743e', 8); m.ring(0, 0, .08, .062, .012, 'white', 20, 6); m.pop()
    [m.ball(x, -.1, z, r, c, 2, emit=1) for x, z, r, c in ((-.44, 1.02, .032, YE), (.1, 1.26, .034, YE), (.5, 1.0, .03, YE), (-.18, 1.2, .024, '#ff9ab8'), (.36, 1.2, .024, '#8fd8ff'))]
@n('swind')
def _(m):
    [m.cyl(x, 0, -.04, .33, .05, GR, 32, bev=.012) for x in (-.37, .37)]; mini(m, A['bank'], -.37, 0, .01, .68, .12); mini(m, A['hut'], .37, 0, .01, .6, -.1); heart(m, -.37, -.05, .78, .075, '#e88a7a'); [heart(m, .37 + x, -.05, z, .115) for x, z in ((-.17, .72), (.17, .72), (0, .95))]; arc(m, 0, .72, .3, PI * .9, PI * .3, .024, PUR, -.02)
@n('crackm')
def _(m):
    m.ball(0, 0, .5, .44, 'gold', 4, (.84, .16, 1.08), gloss=.8); m.ball(0, -.045, .5, .37, '#cfeaf6', 4, (.84, .12, 1.08), gloss=1); m.cyl(0, .02, -.02, .06, .12, 'gold', 16, .045, gloss=.8); m.cyl(0, .02, -.06, .2, .05, 'gold', 28, .16, bev=.01, gloss=.8); m.ball(0, -.0, 1.0, .06, 'gold', 3, gloss=.8)
    c = (.05, -.105, .56); [m.tube([c, (c[0] + dx * .45, -.105, c[2] + dz * .4), (c[0] + dx * .6 + e, -.1, c[2] + dz * .7), (c[0] + dx, -.075, c[2] + dz)], [.016, .012, .009, .003], '#4a6a86', 6) for dx, dz, e in ((.2, .2, -.04), (-.2, .24, .05), (-.3, -.06, .0), (.22, -.16, .05), (-.1, -.38, .06), (.1, -.36, -.05), (.02, .32, .04))]; m.ball(c[0], -.105, c[2], .032, 'white', 2, (1, .5, 1), emit=.6); m.tube([(-.2, -.1, .72), (-.24, -.1, .62)], .014, 'white', 6, .7)
@n('seanc')
def _(m):
    def gho(x, z, s, l=0, c='#eef2ff'):
        m.push(x, 0, z, 0, s, 0, l); m.ball(0, 0, .5, .25, c, 4, (1, .9, 1.05)); m.cyl(0, 0, .16, .25, .34, c, 26, .25); [m.ball(.17 * CO(q), .16 * S(q), .16, .085, c, 2) for q in [k * math.tau / 7 + .2 for k in range(7)]]; [m.ball(a * .085 + .02, -.215, .54, .036, '#3a3450', 2, (1, .6, 1.3)) for a in (-1, 1)]; m.ball(.02, -.225, .42, .034, '#3a3450', 2, (1, .6, 1.2)); m.pop()
    gho(-.3, 0, 1.02, .14); gho(.4, .02, .62, -.12, '#d8dcff'); m.tube([(-.12, -.14, .36), (.02, -.2, .42), (.08, -.2, .5)], [.06, .05, .04], '#eef2ff', 10); [m.tube([(.14 + r * CO(t), -.16, .52 + r * S(t)) for t in [-.7 + q * .2 for q in range(8)]], [.004 + .012 * S(PI * q / 7) for q in range(8)], PUR, 7, .4) for r in (.07, .13, .19)]
    m.box(.3, -.05, .76, .26, .03, .34, '#fff8e6', .03, (0, .24, 0)); m.ball(.34, -.085, .95, .06, PUR, 2, (1, .4, 1))
# what they put on the island
@fused.a('jackz')
def _(m): m.box(0, 0, 0, .46, .46, .34, PUR, .03); m.box(0, .27, .3, .48, .05, .34, '#f07aa8', .02, (-.35, 0, 0)); [m.box(a * .0, -.235, .06, .26, .02, .22, YE, .01) for a in (0,)]; m.tube([(.07 * S(k * 1.5), .07 * CO(k * 1.5), .3 + k * .035) for k in range(17)], .026, 'steel2', 7, gloss=.7); m.ball(0, 0, 1.02, .19, YE, 3); [m.ball(a * .07, -.165, 1.07, .03, 'dark', 2) for a in (-1, 1)]; m.tube([(.1 * CO(t), -.17 - .012 * S(t - PI), .98 + .06 * S(t)) for t in [PI + .25 + q * (PI - .5) / 8 for q in range(9)]], .017, 'dark', 6); m.ball(0, -.2, 1.03, .035, RDD, 2); [m.cyl(a * .13, 0, 1.14, .075, .24, RDD if a < 0 else WA, 12, 0, rot=(0, a * .7, 0)) for a in (-1, 1)]; [m.ball(a * .285, 0, 1.325, .035, 'gold', 2, gloss=.7) for a in (-1, 1)]
@fused.a('cupz')
def _(m): m.cyl(0, 0, 0, .52, .95, PUR, 34, .36, bev=.03, gloss=.5); m.ring(0, 0, .08, .515, .055, YE, 40, 8, gloss=.6); m.ring(0, 0, .8, .39, .035, YE, 40, 8, gloss=.6); [m.ball(.47 * CO(a), .47 * S(a), .44, .075, YE, 2, (1, 1, 1), gloss=.6) for a in [q * math.tau / 6 for q in range(6)]]
@fused.a('cratez')
def _(m): m.box(0, 0, 0, .4, .4, .4, '#c9924e', .02); [m.box(0, a * .205, z, .42, .025, .07, '#8a5a2c', .008) for a in (-1, 1) for z in (.0, .33)]; [m.box(a * .205, 0, z, .025, .42, .07, '#8a5a2c', .008) for a in (-1, 1) for z in (.0, .33)]
@fused.a('plankz')
def _(m): m.box(0, 0, 0, .74, .14, .07, '#a8743e', .015); [m.ball(a * .3, 0, .075, .02, '#5a3a20', 1) for a in (-1, 1)]
MODELS = 'jackz cupz cratez plankz'
for k_ in range(1, 7): W2[f'mo_{k_}'] = lambda m, k=k_: monster(m, k)
for k_ in range(7, 13): W2[f'mo_{k_}'] = lambda m, k=k_: big(m, k)
for k_ in range(13, 17): W2[f'mo_{k_}'] = lambda m, k=k_: big2(m, k)
NEW2 = 'river,flots,countt,swit,shelg,rigg,swind,crackm,seanc,' + ','.join(f'mo_{k}' for k in range(1, 17))
if __name__ == '__main__': main(W2, NEW, 'names24.txt'); open(HERE + '/names24.txt', 'w').write(NEW2)
