import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import more7; from more7 import *
Z = {}
def n8(name):
    def d(f): Z[name] = f; return f
    return d
PB, PB2, CH = '#e0466e', '#ffd24a', '#cfd8e2'
def pball(m, x, z, r=.17, y=0, c=CH): m.ball(x, y, z, r, c, 3, gloss=1); m.ball(x - r * .35, y - r * .85, z + r * .4, r * .16, 'white', 2, emit=.8); m.ring(x, y, z, r * .99, r * .07, PB if c == CH else '#8a94a4', 30, 6, (.5, .5, 0), gloss=.6)
def streak(m, pts, w=.03, c=PB2, e=.6): n = len(pts); m.tube(pts, [w * (.15 + .85 * k / (n - 1)) for k in range(n)], c, 7, e)
def track_(m, x0, x1, z=0, y=0, n=4, col='steel'): [m.box(x0 + (x1 - x0) * (k + .5) / n, y, z, .08, .46, .04, 'wood2', .006) for k in range(n)]; [m.box((x0 + x1) / 2, y + a * .14, z + .04, abs(x1 - x0), .045, .045, col, .008, gloss=.6) for a in (-1, 1)]
def steam(m, P, c='white'): [m.ball(x, y, z, r, c, 2, jig=.03) for x, y, z, r in P]
def plate(m, z=0, r=.48): m.cyl(0, 0, z - .02, r * .6, .04, 'white', 32, r * .85); m.cyl(0, 0, z + .015, r * .85, .035, 'white', 36, r, bev=.01, gloss=.4); m.ring(0, 0, z + .045, r * .8, .012, '#7fb2dc', 40, 6)
def log_(m, x, z, a=0, s=1, y=0, ry=0): m.push(x, y, z, a, s, 0, ry); m.cyl(-.22, 0, 0, .08, .44, '#a8683a', 12, rot=(0, math.pi / 2, 0)); [m.cyl(b * .222 - .005, 0, 0, .066, .012, '#e8c48a', 12, rot=(0, math.pi / 2, 0)) for b in (-1, 1)]; m.pop()
def brk(m, x, z, ry=0, y=0, s=1): m.box(x, y, z, .24 * s, .15 * s, .12 * s, '#c9603f', .015, (0, ry, 0))
def bolt_(m, x, z, r=.09, y=0): m.cyl(x, y, z, r, .08, 'steel', 6, bev=.01, rot=(math.pi / 2, 0, .2), gloss=.8); m.cyl(x, y - .05, z, r * .5, .05, 'steel2', 14, rot=(math.pi / 2, 0, 0), gloss=.8)
# --- the Bouncer
@n8('pinb')
def _(m): [m.tube([(.0 + a - L, .05, .58 + b - L * .9), (.0 + a, .02, .58 + b)], [.004, w], c, 7, .5) for a, b, L, w, c in ((-.14, .16, .34, .035, PB2), (-.05, -.0, .5, .045, 'white'), (.1, -.14, .34, .035, PB2))]; pball(m, .2, .72, .27)
@n8('lspin')
def _(m): pball(m, 0, .44, .25); m.tube([(.42 * math.cos(a), -.05, .44 + .42 * math.sin(a)) for a in [-.4 + k * .19 for k in range(20)]], [.012 + .03 * k / 19 for k in range(20)], PB2, 8, .5); m.cyl(-.42, -.05, .43, .1, .17, PB2, 10, 0, rot=(math.pi, 0, .0), emit=.5)
@n8('bump')
def _(m): mini(m, A['bumper'], 0, 0, .12, 1.45, 0, .35); [m.tube([(a * .5, -.1, .3), (a * .6, -.1, .42)], .02, 'white', 5, .6) for a in (-1, 1)]; [m.tube([(a * .5, -.1, .62), (a * .6, -.1, .56)], .02, 'white', 5, .6) for a in (-1, 1)]
@n8('bowl')
def _(m): m.ball(-.12, 0, .36, .32, '#3a3f5c', 3, gloss=1); [m.ball(x, y, z, .04, 'dark', 1) for x, y, z in ((-.2, -.27, .54), (-.06, -.29, .52), (-.14, -.31, .42))]; [m.push(x, .1, z, 0, .9, 0, a) or m.cyl(0, 0, 0, .06, .16, 'white', 14, .085) and m.ball(0, 0, .2, .085, 'white', 2, (1, 1, 1.2)) and m.pop() for x, z, a in ()]; [(m.push(x, .12, z, 0, 1, 0, a), m.cyl(0, 0, 0, .065, .2, 'white', 14, .09), m.cyl(0, 0, .2, .09, .16, 'white', 14, .035), m.ring(0, 0, .33, .042, .012, RG, 14, 6), m.ball(0, 0, .41, .058, 'white', 2), m.pop()) for x, z, a in ((.3, .04, .5), (.42, .36, 1.1), (.08, .5, -.25))]
@n8('plung')
def _(m): [m.ring(0, 0, .14 + k * .075, .13, .026, 'steel', 22, 7, gloss=.8) for k in range(6)]; m.cyl(0, 0, -.06, .04, .72, 'steel2', 12, gloss=.7); m.ball(0, 0, -.1, .13, RG, 3, gloss=.5); m.cyl(0, 0, .58, .17, .05, 'dark', 20); pball(m, 0, .8, .17)
@n8('tablep')
def _(m): m.push(0, 0, .3, 0, 1, .55); m.box(0, 0, -.1, .8, 1.0, .12, PU, .05); m.box(0, 0, .0, .7, .9, .05, '#4a3f86', .02); [m.box(a * .38, 0, .0, .06, 1.0, .14, G, .02, gloss=.6) for a in (-1, 1)]; [mini(m, A['bumper'], x, y, .04, .5) for x, y in ((-.18, .2), (.2, .24), (0, -.04))]; [m.box(a * .15, -.36, .05, .24, .06, .06, RG, .02, (0, 0, a * .4)) for a in (-1, 1)]; m.ball(.22, -.16, .1, .06, CH, 2, gloss=1); m.pop()
@n8('multib')
def _(m): [([m.tube([(x - .3 - q, y + .05, z - .22 - q + o), (x - .17 + o * .0, y + .02, z - .12 + o)], [.004, .024], PB2, 6, .5) for q, o in ((.05, .06), (.0, -.08))], pball(m, x, z, r, y)) for x, y, z, r in ((-.2, .1, .72, .16), (.3, .05, .62, .17), (.02, -.12, .32, .2))]
@n8('sling')
def _(m): m.tube([(0, 0, -.08), (0, 0, .3)], .06, 'wood', 10); [m.tube([(0, 0, .28), (a * .2, 0, .42), (a * .26, 0, .72)], [.06, .05, .045], 'wood', 10) for a in (-1, 1)]; [m.tube([(a * .26, -.03, .7), (a * .1, -.24, .54)], .022, RG, 7) for a in (-1, 1)]; m.box(0, -.26, .48, .2, .05, .13, 'dark', .02); pball(m, 0, .56, .11, -.32)
@n8('jackp')
def _(m): m.box(0, 0, .02, .84, .4, .74, RG, .06); m.box(0, -.19, .3, .68, .04, .28, 'white', .02); [m.tube([(x - .06, -.225, .52), (x + .06, -.225, .52), (x, -.225, .36)], .022, RG, 6) for x in (-.22, 0, .22)]; m.box(0, -.16, .06, .6, .14, .12, 'dark', .02); [coin(m, x, .1 + abs(x) * .1, .08, -.26 - abs(x) * .1, x) for x in (-.24, -.04, .18)]; m.cyl(.44, 0, .4, .028, .3, 'steel', 8, gloss=.7); m.ball(.44, 0, .74, .07, PB2, 2, gloss=.6); m.cyl(0, 0, .75, .16, .1, PB2, 18, .1, emit=.5)
# --- the Cook
@n8('chop')
def _(m): m.box(0, .05, -.04, .95, .5, .09, 'wood', .03); m.push(.0, -.02, .12, 0, .95, 0, -.45); mini(m, A['cleaver'], -.08, 0, .1, 1.15); m.pop(); mini(m, A['hut'], -.22, .02, .04, .5, 0, 0, -.12); mini(m, A['hut2'], .3, .06, .04, .4, 0, 0, .2)
@n8('fpan')
def _(m): m.push(-.14, 0, .26, 0, .82, .75, .0); mini(m, A['frypan'], 0, 0, 0, .95, -.5); m.pop(); [mini(m, A[k], x, -.05, z, .32, 0, rx, a) for k, x, z, rx, a in (('hut', -.3, .56, .2, .5), ('house', .0, .7, .1, -.4), ('hut2', .22, .52, .2, .8))]
@n8('taste')
def _(m): m.push(0, 0, .44, 0, 1, 0, -.7); m.ball(0, 0, -.3, .21, 'steel', 3, (.85, .55, 1.15), gloss=.9); m.ball(0, -.07, -.3, .165, '#e08a3c', 3, (.85, .5, 1.1), gloss=.6); m.cyl(0, 0, -.1, .035, .6, 'steel', 10, .05, gloss=.9); m.pop(); steam(m, ((-.34, -.1, .62, .06), (-.26, -.1, .76, .045), (-.36, -.1, .86, .03)))
@n8('soup')
def _(m): m.cyl(0, 0, .08, .24, .26, '#7fb2dc', 34, .44, bev=.02, gloss=.4); m.cyl(0, 0, .02, .17, .07, '#7fb2dc', 26, .2); m.cyl(0, 0, .325, .4, .02, '#e8742c', 32, gloss=.9, emit=.15); [m.ball(x, y, .35, r, c, 2, (1, 1, .6)) for x, y, r, c in ((-.16, -.08, .07, '#ffb04a'), (.12, -.16, .06, '#6fae4a'), (.18, .06, .08, '#ffb04a'), (-.04, .1, .05, '#6fae4a'))]; [m.tube([(x, 0, .46), (x + .05, 0, .58), (x - .03, 0, .7), (x + .03, 0, .84)], [.03, .035, .03, .006], 'white', 7, .25) for x in (-.2, .02, .22)]
@n8('tipp')
def _(m): m.push(-.12, .05, .42, 0, .85, 0, .95); mini(m, A['cauldron'], 0, 0, -.3, .95); m.pop(); m.tube([(.2, -.05, .52), (.36, -.1, .4), (.4, -.12, .1)], [.1, .11, .14], '#e8742c', 10, .15); m.ball(.38, -.12, .02, .24, '#e8742c', 3, (1.2, 1, .3), emit=.15)
@n8('spicy')
def _(m): m.tube([(-.3, 0, .1), (-.12, -.03, .16), (.1, -.03, .34), (.2, 0, .58)], [.015, .09, .14, .12], '#e0321e', 14, .08, .7); m.cyl(.2, 0, .6, .13, .06, '#5fae3f', 12, .09); m.tube([(.2, 0, .64), (.24, 0, .74), (.34, 0, .8)], [.035, .03, .02], '#5fae3f', 7); flame(m, -.36, -.06, .02, .55)
@n8('spoon')
def _(m): m.push(0, 0, .44, 0, 1.1, 0, .6); m.ball(0, 0, .3, .2, 'wood', 3, (.95, .5, 1.25)); m.ball(0, -.075, .31, .15, '#8a5a34', 3, (.95, .35, 1.2)); m.tube([(0, 0, .1), (0, 0, -.5)], [.04, .055], 'wood', 10); m.pop(); [star(m, x, z, r, G, -.1) for x, z, r in ((-.3, .72, .09), (.44, .3, .07))]
@n8('takea')
def _(m): m.poly([(-.26, -.2), (.26, -.2), (.26, .2), (-.26, .2)], .04, .42, 'white', top=1.3); m.box(0, -.235, .16, .3, .02, .16, RG, .01, (.12, 0, 0)); m.tube([(-.32, 0, .46), (-.2, 0, .74), (.2, 0, .74), (.32, 0, .46)], .014, 'steel2', 6); [m.tube([(x, 0, .44), (x + .16, .0, .92)], [.022, .014], 'wood', 6) for x in (-.02, .08)]; [m.ball(x, y, .48, .07, c, 2) for x, y, c in ((-.18, 0, '#ffb04a'), (-.05, .06, '#6fae4a'), (.18, -.03, '#ffb04a'))]
@n8('bakeo')
def _(m): m.ball(0, .08, .14, .5, '#c9603f', 3, (1, .85, 1.05), .02); m.box(0, .08, -.1, 1.04, .86, .24, '#b9b0a0', .03); m.ball(0, -.3, .26, .24, '#2a1a14', 3, (1, .55, .9)); flame(m, -.06, -.36, .12, .45); flame(m, .1, -.36, .12, .34); m.cyl(.16, .1, .58, .09, .26, '#9a4a30', 14)
@n8('banq')
def _(m): m.box(0, 0, -.06, 1.1, .5, .08, 'white', .03); m.box(0, -.26, -.2, 1.08, .02, .18, 'white', .01); m.cyl(0, 0, .02, .33, .04, 'gold', 32, gloss=.9); m.ball(0, 0, .06, .3, 'steel', 3, (1, 1, .95), gloss=1); m.ball(0, 0, .37, .05, 'gold', 2, gloss=.9); [(m.cyl(a * .44, 0, .02, .07, .05, 'gold', 14, .03, gloss=.8), m.cyl(a * .44, 0, .06, .03, .3, 'cream', 12), flame(m, a * .44, 0, .36, .26)) for a in (-1, 1)]
# --- the Conductor
@n8('track')
def _(m): m.push(0, 0, .2, .5, 1, .5); track_(m, -.6, .6, 0, 0, 6); m.pop(); m.push(.3, -.3, .5, 0, .8, 0, .6); m.box(0, 0, .16, .3, .13, .14, 'steel', .02, gloss=.6); m.cyl(0, 0, -.3, .028, .48, 'wood', 9); m.pop()
@n8('aboard')
def _(m): m.push(0, 0, .02, -.6, 1.12); mini(m, A['loco'], 0, 0, .02); m.pop(); steam(m, ((.0, .1, .82, .11), (-.16, .12, .92, .09), (-.3, .14, .98, .06)))
@n8('derail')
def _(m): m.push(.04, 0, .34, .5, 1.15, .25, -.55); mini(m, A['wagon'], 0, 0, 0); m.pop(); track_(m, -.6, .1, -.04, .1, 4); [m.ball(x, -.1, z, .06, c, 1, jig=.02) for x, z, c in ((.4, .74, '#b8743a'), (.5, .5, '#8f9aa6'), (.26, .9, '#c96a4a'))]
@n8('coal')
def _(m): [m.ball(x, y, z, r, '#26242e', 1, jig=.05, gloss=.5) for x, y, z, r in ((-.2, 0, .06, .16), (.02, -.1, .08, .15), (.2, .02, .06, .17), (-.06, .04, .24, .15), (.12, 0, .26, .13), (.02, 0, .4, .11))]; m.push(.3, -.1, .5, 0, .9, 0, .7); m.box(0, 0, -.42, .24, .05, .26, 'steel', .03, gloss=.6); m.cyl(0, 0, -.18, .025, .56, 'wood', 9); m.pop(); flame(m, -.3, -.05, .26, .5)
@n8('whist')
def _(m): m.push(0, 0, .42, 0, 1, 0, -.25); m.cyl(-.08, 0, 0, .2, .2, 'gold', 26, rot=(math.pi / 2, 0, 0), gloss=.9); m.box(.2, -.1, .06, .4, .18, .13, 'gold', .02, gloss=.9); m.ball(-.08, -.2, 0, .07, 'dark', 2, (1, .4, 1)); m.pop(); m.ring(-.34, -.1, .5, .07, .018, 'steel', 18, 6, (math.pi / 2, 0, 0)); [m.tube([(.1 + k * .13, -.1, .72 + k * .02), (.18 + k * .13, -.1, .9 + k * .02)], .018, 'white', 5, .6) for k in range(3)]
@n8('goods')
def _(m): [mini(m, A['wagon'], x, y, z, .74, -.6) for x, y, z in ((-.3, .28, .3), (.24, -.12, .02))]; m.push(.0, .08, .22, -.6); m.box(0, 0, .0, .2, .05, .05, 'dark', .01); m.pop(); arrow(m, .4, .72, 0, .8, G)
@n8('steamc')
def _(m): m.cyl(0, 0, -.02, .16, .4, '#2f3440', 22, .2, bev=.02); m.cyl(0, 0, .36, .26, .1, 'gold', 24, .22, gloss=.8); steam(m, ((0, 0, .58, .16), (-.2, 0, .68, .17), (.2, .02, .7, .17), (0, .05, .86, .18), (-.36, 0, .56, .09), (.38, 0, .58, .09)))
@n8('tunnelc')
def _(m): m.ball(0, .12, .0, .54, 'green2', 3, (1.05, .8, 1.1)); m.ring(0, -.26, .1, .25, .07, 'stone', 26, 8, (math.pi / 2, 0, 0)); m.ball(0, -.26, .1, .24, '#1a1620', 3, (1, .4, 1)); m.box(0, -.3, -.3, 1.2, .3, .24, 'grassT', .02); m.push(0, -.46, -.05, math.pi / 2, .8); track_(m, -.24, .2, 0, 0, 3); m.pop(); m.tree(.42, -.05, .2, 'green2', 0)
@n8('express')
def _(m): m.push(.06, 0, .06, -.35, 1.05); mini(m, A['loco'], 0, 0, .02); m.pop(); [m.tube([(-.62, -.1, z), (-.3, -.12, z)], [.004, .026], c, 6, .5) for z, c in ((.14, G), (.3, 'white'), (.46, G))]; clock(m, .36, .74, .19, -.1, RG, 0, 1)
@n8('runaw')
def _(m): m.push(0, 0, .22, -.55, 1.15, 0, .3); mini(m, A['loco'], 0, 0, .02); m.pop(); [flame(m, x, y, z, s) for x, y, z, s in ((-.42, .1, .0, .5), (-.2, -.1, -.04, .36), (-.5, .15, .26, .36))]; [star(m, x, z, r, G, -.3) for x, z, r in ((.5, .2, .1), (.46, .74, .07))]
# ---------------- blessings
@n8('q_extrab')
def _(m): pball(m, -.12, .42, .24); m.box(.3, -.05, .62, .09, .06, .34, G, .015, emit=.3); m.box(.3, -.05, .745, .34, .06, .09, G, .015, emit=.3)
@n8('q_rubberb')
def _(m): mini(m, A['bumper'], 0, 0, -.02, 1.2); [m.tube([(a * .3, 0, .5), (a * .42, 0, .6), (a * .36, 0, .7), (a * .48, 0, .8)], .022, 'white', 6, .6) for a in (-1, 1)]; pball(m, 0, .78, .13)
@n8('q_hisc')
def _(m): m.box(0, .05, .12, .96, .14, .62, '#2f2550', .04); m.box(0, -.03, .2, .82, .02, .46, '#4a3f86', .01); [m.box(-.24 + k * .24, -.06, .28, .13, .02, .3, G, .01, emit=.8) or m.box(-.24 + k * .24, -.075, .34, .06, .02, .07, '#4a3f86', 0) or m.box(-.24 + k * .24, -.075, .45, .06, .02, .07, '#4a3f86', 0) for k in range(3)] if False else [m.tube([(x + .06 * math.cos(t), -.06, .43 + .13 * math.sin(t)) for t in [k * math.tau / 16 for k in range(17)]], .024, G, 6, .8) for x in (-.02, .24)]; m.tube([(-.3, -.06, .5), (-.24, -.06, .56), (-.24, -.06, .3)], .024, G, 6, .8); star(m, 0, .86, .12, G, .0, .6)
@n8('q_sauce')
def _(m): m.cyl(0, 0, -.04, .19, .5, '#a82a22', 22, bev=.03, gloss=.8); m.cyl(0, 0, .46, .19, .14, '#a82a22', 22, .07, gloss=.8); m.cyl(0, 0, .6, .07, .14, '#a82a22', 16, gloss=.8); m.cyl(0, 0, .72, .085, .1, 'wood', 14); m.box(0, -.185, .08, .27, .02, .26, 'cream', .01); m.tube([(-.05, -.2, .27), (0, -.2, .31), (.05, -.2, .26), (0, -.2, .2), (0, -.2, .17)], .017, 'dark', 6); m.ball(0, -.2, .125, .02, 'dark', 1)
@n8('q_bigp')
def _(m): plate(m, .0, .54); m.ball(0, 0, .22, .27, '#b8643a', 3, (1.25, 1, .8), .02); [m.ball(x, y, .09, .09, '#6fae4a', 2, jig=.03) for x, y in ((-.36, -.12), (.36, -.1), (.24, -.26))]; [m.ball(x, y, .09, .075, '#ffb04a', 2) for x, y in ((-.22, -.28), (.0, -.34))]; m.tube([(.3, 0, .34), (.44, 0, .5)], .035, '#f4e3cc', 8); [m.ball(.46 + a, 0, .53 + a * .5, .05, '#f4e3cc', 2) for a in (-.03, .03)]
@n8('q_star3')
def _(m): m.cyl(0, 0, -.02, .26, .2, 'white', 28, bev=.02); m.ball(0, 0, .36, .3, 'white', 3, (1.1, 1, .7)); [m.ball(.2 * math.cos(a), .2 * math.sin(a), .4, .16, 'white', 2) for a in (.3, 1.8, 3.3, 4.8)]; [star(m, x, z, .1, G, -.3, .6) for x, z in ((-.24, .74), (0, .84), (.24, .74))]
@n8('q_sleeprs')
def _(m): m.push(0, 0, .02, .25, 1); [m.box(0, -.0 + (k % 3 - 1) * .2, .0 + k // 3 * .13, .84 if k // 3 % 2 == 0 else .84, .15, .11, 'wood' if k % 2 else 'wood2', .015) for k in range(9)]; m.pop(); [m.ball(x, -.1, z, r, 'white', 1, emit=.4) for x, z, r in ()]; m.box(0, 0, .42, 1.0, .05, .05, 'steel', .01, (0, 0, .25), gloss=.7)
@n8('q_dining')
def _(m): m.box(0, 0, .06, .96, .4, .42, '#2f5f8a', .05); m.box(0, 0, .46, 1.0, .44, .08, 'cream', .03); [m.box(x, -.205, .22, .2, .02, .18, '#fff3b0', .01, emit=.7) for x in (-.3, 0, .3)]; [m.cyl(x, -.2, .04, .08, .05, 'dark', 16, rot=(math.pi / 2, 0, 0)) for x in (-.32, -.12, .12, .32)]; m.box(0, -.21, .1, .9, .02, .04, 'gold', .003, gloss=.8); m.cyl(0, 0, .56, .16, .02, 'white', 24); m.ball(0, 0, .57, .13, 'steel', 3, (1, 1, .85), gloss=.9); m.ball(0, 0, .7, .025, 'gold', 1)
@n8('q_ringl')
def _(m):
    m.push(0, 0, .3, 0, 1, .55); [m.ring(0, 0, .05, r, .025, 'steel', 48, 7, gloss=.6) for r in (.34, .5)]; [m.box(.42 * math.cos(a), .42 * math.sin(a), 0, .26, .07, .04, 'wood2', .006, (0, 0, a)) for a in [k * math.tau / 14 for k in range(14)]]; m.push(.0, -.42, .05, 0, .5); mini(m, A['loco'], 0, 0, .02); m.pop(); m.push(-.36, -.24, .05, 2.6, .5); mini(m, A['wagon'], 0, 0, .02); m.pop(); m.pop()
# ---------------- what comes out of the pot
@n8('d_wood')
def _(m):
    plate(m, 0, .54)
    for y, z in ((-.12, .2), (.12, -.2)):
        with m.push(0, y, .16, z, .95): m.tube([(-.46, 0, 0), (.46, 0, 0)], .018, 'wood', 6); [m.ball(-.28 + k * .19, 0, 0, .1, c, 2, (.8, 1, 1)) for k, c in enumerate(('#b8643a', '#6fae4a', '#b8643a', '#e0321e'))]
    flame(m, .0, .1, .28, .6)
@n8('d_brick')
def _(m): m.cyl(0, 0, .04, .26, .28, '#8f877b', 34, .46, bev=.02); m.cyl(0, 0, .305, .42, .02, '#b89a6a', 32, gloss=.8); [m.ball(x, y, .34, r, '#9a948a', 1, jig=.05) for x, y, r in ((-.16, -.1, .1), (.12, -.14, .09), (.16, .1, .11), (-.06, .12, .08))]; [m.tube([(x, 0, .46), (x + .05, 0, .58), (x - .03, 0, .72)], [.03, .035, .006], 'white', 7, .25) for x in (-.18, .16)]
@n8('d_steel')
def _(m): plate(m, 0, .54); [m.tube([(.3 * math.cos(a) * r, .24 * math.sin(a) * r, .1 + .05 * math.sin(a * 3) + z) for a in [k * math.tau / 20 for k in range(21)]], .028, c, 7, .1, .6) for r, z, c in ((1, 0, '#e0a83a'), (.8, .06, '#c9402f'), (.6, .12, '#e0a83a'), (.35, .16, '#4a86c8'))]; bolt(m, .0, .32, .55, -.05); bolt_(m, -.3, .16, .08, -.2)
@n8('d_menu')
def _(m): m.cyl(0, 0, 0, .5, .04, 'gold', 38, gloss=.9); m.ball(0, 0, .06, .4, 'steel', 3, (1, 1, .92), gloss=1); m.cyl(0, 0, .04, .43, .05, 'steel2', 36, gloss=.8); m.ball(0, 0, .46, .06, 'gold', 2, gloss=.9); [star(m, x, z, r, G, -.2, .7) for x, z, r in ((-.42, .56, .08), (.44, .5, .1), (.28, .74, .06))]
@n8('d_rest')
def _(m): m.box(0, 0, .0, .66, .46, .28, '#8fc8e8', .05, gloss=.6); m.box(0, 0, .26, .72, .52, .08, '#4a86c8', .03); m.box(0, -.24, .08, .34, .015, .12, 'cream', .01); [m.tube([(x, 0, .42), (x + .05, 0, .54), (x - .02, 0, .66)], [.02, .025, .005], '#b8d08a', 6, .2) for x in (-.16, .1)]
# ---------------- the gods
more2.SK += ['#f0a8b8', '#e8b48a', '#c98f68']; more2.more.NC.update({30: '#e08a9c', 31: '#d29a6e', 32: '#b07a54'}); exec(more2.more.src, more2.more.FA.__dict__); head = more2.more.FA.head
@n8('g_pin')
def _(m): body(m, '#4a3f86', PB); m.ball(0, 0, .62, .3, CH, 3, gloss=1); [(m.ball(a * .12, -.25, .68, .065, 'white', 2, (1, .5, 1.15)), m.ball(a * .115, -.285, .675, .036, 'dark', 2, (1, .5, 1.2))) for a in (-1, 1)]; m.tube([(-.12, -.27, .52), (-.05, -.29, .48), (.05, -.29, .48), (.12, -.27, .52)], .018, 'dark', 6); m.ball(0, -.3, .6, .045, PB, 2, gloss=.6); mini(m, A['bumper'], 0, .0, .84, .74); [m.box(a * .47, -.2, .16 + (.08 if a > 0 else 0), .34, .1, .1, PB2, .04, (0, a * -.5, 0)) for a in (-1, 1)]; [m.ball(x, -.26, z, r, CH, 2, gloss=1) for x, z, r in ((.54, .5, .07), (-.52, .62, .055))]; [m.ball(x, -.3, z, .03, PB2, 1, emit=.8) for x, z in ((-.1, .24), (0, .2), (.1, .24))]
@n8('g_cook')
def _(m): body(m, 'white', RG, w=1.18); head(m, 31, eyes='#3a2a20', nose=1.5, brow='#5a3a26', mouth=None); more2.stache(m, '#5a3a26', 1.25); m.ball(0, -.25, .47, .03, '#8a3f38', 1); m.cyl(0, .02, .82, .24, .16, 'white', 26, bev=.02); m.ball(0, .02, 1.06, .27, 'white', 3, (1.12, 1.05, .72)); [m.ball(.2 * math.cos(a), .02 + .18 * math.sin(a), 1.08, .15, 'white', 2) for a in (.4, 1.9, 3.5, 5.1)]; [m.ball(a * .08, -.36 + .01, z, .03, RG, 1, gloss=.5) for a in (-1, 1) for z in (.1, .22)]; m.push(.48, -.22, .34, 0, 1, 0, .2); m.ball(0, 0, .3, .1, 'steel', 2, (.95, .5, 1.2), gloss=.9); m.cyl(0, 0, -.2, .022, .44, 'steel', 8, gloss=.8); m.pop(); m.ball(.45, -.22, .24, .085, more2.SK[31], 2); m.push(-.5, -.12, -.04, 0, .5); mini(m, A['cauldron'], 0, 0, 0); m.pop(); m.cyl(-.5, -.12, .265, .15, .01, '#e8742c', 20, emit=.2)
@n8('g_rail')
def _(m): body(m, '#2a4a6a', 'gold', w=1.05); head(m, 32, eyes='#2a4a6a', nose=1.1, brow='white', mouth='smile'); m.ball(0, -.12, .5, .2, 'white', 2, (1.02, .7, .95), .04) if False else [m.ball(a * .2, -.14, .5, .08, 'white', 2, (.7, .8, 1.5)) for a in (-1, 1)]; m.cyl(0, .02, .8, .28, .16, '#2a4a6a', 26, .3, bev=.02); m.cyl(0, .02, .95, .3, .03, '#2a4a6a', 26); m.ring(0, .02, .82, .285, .025, 'gold', 30, 7, gloss=.8); m.box(0, -.26, .8, .4, .2, .03, '#1a1a26', .03, (.25, 0, 0), gloss=.5); m.ball(0, -.3, .9, .045, 'gold', 2, (1, .5, 1), gloss=.9); [m.ball(x, -.33, z, .026, 'gold', 1, gloss=.8) for x in (-.08, .08) for z in (.06, .18, .3)]; m.push(.5, -.2, .28, 0, 1, 0, .15); m.cyl(0, 0, -.2, .02, .4, 'wood', 8); m.box(.1, 0, .16, .24, .02, .2, '#5fae3f', .005); m.pop(); m.ball(.49, -.2, .2, .08, more2.SK[32], 2); m.push(-.54, -.1, -.04, -1.1, .5); mini(m, A['loco'], 0, 0, 0); m.pop()
if __name__ == '__main__':
    bad = []
    for k, f in Z.items():
        try: m = Model(k); f(m); P, N, K = finish(m, 32, .3, False, .62); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e: bad.append(f'{k}: {type(e).__name__} {e}')
    print('BAD', bad); open(HERE + '/names9.txt', 'w').write(','.join(Z)); print(len(Z))
