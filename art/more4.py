import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import more3; from more3 import *; from more3 import Z as Z3
Z = {}
def n4(name):
    def d(f): Z[name] = f; return f
    return d
RG, DR, BR, IV, SN, SN2 = '#d8452f', '#7d6cc0', '#c9a064', '#f6e2a0', '#6fb04e', '#8fce6a'
def fist(m, x=0, z=.35, s=1, y=0, ry=0, col='skin', cuff=RG):
    with m.push(x, y, z, 0, s, 0, ry): m.box(0, 0, -.12, .26, .2, .24, col, .07); [m.box(.15, -.0, -.1 + k * .058, .07, .19, .055, col, .025) for k in range(4)]; m.box(.04, -.12, .0, .16, .07, .07, col, .03); m.box(-.2, 0, -.1, .16, .19, .2, cuff, .03)
def zed(m, x, z, s, c='white', y=-.1): m.tube([(x - s, y, z + s), (x + s, y, z + s), (x - s, y, z - s), (x + s, y, z - s)], s * .28, c, 6, .3)
def clock(m, x=0, z=.45, r=.3, y=0, rim='gold', a=.9, b=2.2): m.cyl(x, y, z, r, .07, rim, 34, rot=(math.pi / 2, 0, 0), bev=.015, gloss=.7); m.ball(x, y - .06, z, r * .86, 'cream', 3, (1, .1, 1)); f = y - .06 - r * .086; [m.box(x + r * .66 * math.sin(k * math.tau / 12), f - .004, z + r * .66 * math.cos(k * math.tau / 12) - .012, .022, .02, .026, 'dark', 0) for k in range(12)]; [m.tube([(x, f - .012, z), (x + r * l * math.sin(q), f - .008, z + r * l * math.cos(q))], w, c, 6) for q, l, w, c in ((a, .38, .02, 'dark'), (b, .58, .013, RG))]; m.ball(x, f - .014, z, .028, 'dark', 1)
def bombc(m, x=0, z=0, s=1, y=0): mini(m, A['tbomb'], x, y, z, s * 2.1)
def serp(m, pts, r=.1, head=1, s=1.0, hz=0, y0=0):
    n = len(pts); m.tube(pts, [r * (.35 + .65 * min(1, k / (n * .45))) for k in range(n)], SN, 12)
    for k in range(2, n - 1, 2): m.ball(pts[k][0], pts[k][1] - r * .55, pts[k][2] + r * .45, r * .42, SN2, 1, (1.2, .6, .8))
    if head: x, y, z = pts[-1]; mini(m, A['serpent'], x, y, z, s * 1.35, hz)
def ztrail(m, x, z): [zed(m, x + k * .13, z + k * .14, .035 + k * .014) for k in range(3)]
def halo(m, x, z, r, y=0): m.ring(x, y, z, r, r * .13, '#ffe9a0', 32, 8, (.35, 0, 0), emit=.7, gloss=.6)
def sleepy(m, f, x=0, y=0, z=0, s=.8): mini(m, f, x, y, z, s); ztrail(m, x + .22 * s, z + .72 * s)
# --- the Fury
@n4('jab')
def _(m): fist(m, .02, .45, 1.35); [m.box(-.52, 0, z, .24, .02, .035, 'white', .008) for z in (.32, .45, .58)]
@n4('slash')
def _(m): m.tube([(.42 * math.cos(a), -.05, .45 + .42 * math.sin(a)) for a in [-.6 + k * .24 for k in range(12)]], [.01 + .07 * math.sin(math.pi * k / 11) for k in range(12)], '#ffb39a', 8, .5); fist(m, -.02, .42, 1.0, -.1, -.5)
@n4('temper')
def _(m): m.ball(0, 0, .4, .3, RG, 3); [(m.ball(a * .11, -.25, .45, .06, 'white', 2), m.ball(a * .1, -.3, .445, .03, 'dark', 1), m.box(a * .12, -.29, .5, .17, .05, .04, 'dark', .008, (0, a * -.5, 0))) for a in (-1, 1)]; m.tube([(-.1, -.28, .26), (0, -.3, .3), (.1, -.28, .26)], .016, 'dark', 5); [m.ball(a * (.3 + k * .09), 0, .66 + k * .1, .07 + k * .02, 'white', 2) for a in (-1, 1) for k in range(3)]
@n4('flurry')
def _(m): [fist(m, x, z, s, y, r) for x, z, s, y, r in ((-.3, .7, .62, .1, .3), (.3, .74, .62, .1, -.2), (-.32, .2, .66, 0, -.2), (.3, .22, .66, 0, .3), (0, .46, .86, -.2, 0))]
@n4('scar')
def _(m): mini(m, A['house'], 0, .05, 0, .95, .1, 0, .06); [m.box(0, -.3, .3, .34, .02, .1, '#f2c9a0', .02, (0, a, 0)) for a in (.7, -.7)]; m.box(0, -.32, .31, .08, .01, .07, '#e0ab7c', .01)
@n4('seered')
def _(m): [(m.ball(a * .22, 0, .45, .18, 'white', 3, (1, .6, .8)), m.ball(a * .22, -.09, .45, .1, RG, 3, (1, .5, 1), emit=.5), m.ball(a * .22, -.145, .45, .045, 'dark', 2, (1, .4, 1)), m.box(a * .22, -.08, .6, .36, .08, .07, 'dark', .02, (0, a * .35, 0))) for a in (-1, 1)]
@n4('wallop')
def _(m): mini(m, A['rubble1'], 0, 0, -.02, 1.2); fist(m, 0, .48, 1.3, 0, 1.57); star(m, -.36, .3, .12, G, -.2); star(m, .38, .34, .15, G, -.2)
@n4('blind')
def _(m): m.ball(0, 0, .42, .32, RG, 3, jig=.02, emit=.2); m.box(0, -.12, .42, .7, .5, .14, 'dark', .04); [m.tube([(.33, -.1, .5), (.5, -.1, .55 + a * .1), (.6, -.1, .5 + a * .16)], .03, 'dark', 6) for a in (-1, 1)]; m.tube([(-.12, -.3, .22), (0, -.32, .26), (.12, -.3, .22)], .018, 'dark', 5); [flame(m, x, .05, .68, s) for x, s in ((-.16, .4), (.04, .55), (.2, .38))]
# --- the Sleeper
@n4('nightm')
def _(m): m.ball(0, .05, .42, .34, '#3a2f66', 3, (1, .8, 1), .05); [m.ball(x, .05, .16, .1, '#3a2f66', 2) for x in (-.2, 0, .2)]; [(m.ball(a * .13, -.23, .5, .075, '#fff0a0', 2, (1, .4, .8), emit=1), m.ball(a * .12, -.27, .5, .025, 'dark', 1)) for a in (-1, 1)]; m.tube([(-.16, -.26, .32), (-.06, -.28, .27), (.06, -.28, .32), (.16, -.26, .27)], .02, '#fff0a0', 5, 1); [m.cyl(a * .2, .05, .7, .06, .2, '#3a2f66', 6, 0, rot=(0, a * .4, 0)) for a in (-1, 1)]
@n4('lulla')
def _(m): m.tube([(.3 * math.cos(a), 0, .52 + .3 * math.sin(a)) for a in [.9 + k * .22 for k in range(21)]], [.015 + .09 * math.sin(math.pi * k / 20) for k in range(21)], '#ffe27a', 10, .5); [(m.ball(x, -.1, z, .06, 'white', 2, (1.2, .7, .85)), m.box(x + .05, -.1, z, .018, .02, .2, 'white', .004)) for x, z in ((.08, .4), (.3, .6))]; star(m, .34, .24, .07, 'white', -.1)
@n4('inhale')
def _(m): m.ball(-.05, .05, .42, .28, '#cbbdf0', 3); [m.tube([(a * .12 - .12, -.22, .5), (a * .12 - .05, -.25, .47), (a * .12 + .02, -.22, .5)], .016, 'dark', 5) for a in (-1, 1)]; m.ball(-.02, -.26, .32, .05, 'dark', 2, (1, .5, 1)); [m.tube([(.62 - k * .02, -.1, z), (.42, -.14, z + .05), (.2, -.2, .33)], [.03, .024, .006], 'white', 6) for k, z in enumerate((.16, .4, .62))]
@n4('terror')
def _(m): m.box(0, .05, .04, .8, .5, .14, 'wood', .03); m.box(0, .03, .17, .76, .46, .12, 'white', .05); m.box(-.4, .05, .1, .06, .5, .42, 'wood2', .03); m.box(.1, .0, .26, .54, .48, .07, DR, .03); [m.ball(x, -.22, .02, .035, '#fff0a0', 2, emit=1) for x in (-.05, .06, .22, .32)]; m.ball(0, .3, .72, .22, '#3a2f66', 3, (1.2, .6, 1), .06); [m.ball(a * .09, .16, .75, .035, '#fff0a0', 1, emit=1) for a in (-1, 1)]
@n4('walks')
def _(m): mini(m, A['house'], -.05, 0, .22, .72, .1, 0, .12); [m.tube([(x, -.05, .24), (x + dx, -.1, .12), (x + dx + .02, -.14, 0)], [.05, .045, .05], '#cbbdf0', 8) for x, dx in ((-.18, -.06), (.1, .1))]; ztrail(m, .28, .68)
@n4('daydr')
def _(m): cloud(m, .1, 0, .62, .85, 'white'); [m.ball(-.25 - k * .1, -.05, .32 - k * .12, .07 - k * .018, 'white', 2) for k in range(3)]; mini(m, A['volcano'], .1, -.32, .5, .3); m.ball(.12, -.36, .78, .035, '#ff8a2e', 1, emit=1)
@n4('lights')
def _(m): m.ball(0, 0, .52, .24, '#8d8aa8', 3, gloss=.8); m.cyl(0, 0, .16, .13, .16, 'steel2', 16, .15, gloss=.7); [m.ring(0, 0, z, .135, .018, 'steel', 18, 6) for z in (.2, .26)]; m.tube([(-.07, -.1, .34), (-.05, -.12, .5), (.05, -.12, .5), (.07, -.1, .34)], .012, 'dark', 5); ztrail(m, .28, .62)
@n4('wakeup')
def _(m): mini(m, A['alarm'], 0, 0, .02, 2.5); [m.tube([(a * (.42 + k * .09), 0, .5), (a * (.48 + k * .09), 0, .66), (a * (.42 + k * .09), 0, .82)], .02, G, 5, .4) for a in (-1, 1) for k in range(2)]
# --- the Clock
@n4('tbomb')
def _(m): bombc(m, 0, 0, 1.12)
@n4('tock')
def _(m): [bombc(m, x, z, s, y) for x, z, s, y in ((-.28, .02, .6, .1), (.28, .02, .6, .1), (0, -.02, .72, -.15))]; [star(m, x, z, .1, G, -.2) for x, z in ((-.4, .72), (.4, .74), (0, .86))]
@n4('rewind')
def _(m): m.ring(.03, 0, .45, .34, .045, BR, 40, 8, (math.pi / 2, 0, 0), arc=.8); m.cyl(-.17, 0, .79, .11, .18, BR, 4, 0, rot=(0, -1.2, 0)); mini(m, A['hut'], .02, 0, .22, .55)
@n4('hours')
def _(m): m.box(0, .05, 0, .34, .3, .72, 'brick', .02); m.cyl(0, .05, .72, .27, .24, 'blue', 4, 0, rot=(0, 0, math.pi / 4)); clock(m, 0, .5, .15, -.1, 'gold', 0, 1.57); [m.ring(0, -.12, .5, r, .012, G, 30, 6, (math.pi / 2, 0, 0), emit=.5) for r in (.3, .4)]
@n4('slowm')
def _(m): m.ball(.06, .05, .28, .22, '#d9a066', 3, (1, .7, 1)); m.tube([(.06 + .15 * (1 - t) * math.cos(t * 11), -.13, .28 + .15 * (1 - t) * math.sin(t * 11)) for t in [k / 16 for k in range(17)]], .022, '#a9744a', 6); m.ball(-.05, 0, .05, .16, '#e8d2a0', 3, (2.3, .8, .4)); m.ball(-.36, 0, .14, .1, '#e8d2a0', 3); [(m.tube([(-.38 + a * .04, 0, .2), (-.42 + a * .07, 0, .36)], .016, '#e8d2a0', 6), m.ball(-.42 + a * .07, 0, .37, .035, 'dark', 1)) for a in (-1, 1)]
@n4('ffwd')
def _(m): [m.poly([(-.42 + k * .3, -.05), (-.42 + k * .3, .05), (-.4 + k * .3, .05), (-.4 + k * .3, -.05)], .1, .01, BR) for k in range(0)]; [flat(m, [(-.45 + k * .32, .12), (-.45 + k * .32, .78), (-.08 + k * .32, .45)], -.03 * k, .12, BR if k % 2 else '#e8c088', .1, .4) for k in range(3)]
@n4('minef')
def _(m): m.cyl(0, 0, -.04, .56, .1, 'grassT', 26); [bombc(m, x, .05, .36, y) for x, y in ((-.32, .12), (.02, .22), (.34, .1), (-.16, -.2), (.2, -.22))]
@n4('midn')
def _(m): clock(m, 0, .46, .4, 0, 'dark', 0, .06); [star(m, x, z, r, 'white', -.2) for x, z, r in ((-.46, .86, .06), (.46, .84, .07), (.48, .12, .05))]
# --- the Idol
@n4('proces')
def _(m): [(mini(m, A['man'], -.42 + k * .28, 0, .02, 3.6), m.cyl(-.42 + k * .28 + .1, -.1, .02, .014, .62, 'wood2', 6), m.ball(-.42 + k * .28 + .1, -.1, .68, .055, '#ffe27a', 2, emit=1)) for k in range(4)]
@n4('alms')
def _(m): m.cyl(0, 0, .06, .22, .22, 'wood', 24, .36, bev=.02); m.cyl(0, 0, .26, .33, .02, 'dark', 24); [coin(m, x, z, .1, y, t) for x, y, z, t in ((-.1, 0, .34, .3), (.12, -.05, .36, -.4), (0, .08, .4, .1), (.02, -.05, .72, .5))]
@n4('offer')
def _(m): m.box(0, 0, 0, .7, .42, .14, 'stone', .03); m.box(0, 0, .14, .5, .32, .16, 'stone2', .03); flame(m, 0, 0, .3, .75); [coin(m, x, .19, .07, -.24) for x in (-.24, .24)]
@n4('tithe')
def _(m): mini(m, A['house'], -.2, .05, 0, .6); [coin(m, x, z, .1, -.1, t) for x, z, t in ((.24, .14, .2), (.36, .42, -.3), (.2, .66, .5))]; m.tube([(.0, -.1, .3), (.1, -.1, .5), (.16, -.1, .62)], .014, IV, 5, .5)
@n4('pilgri')
def _(m): m.tube([(-.5, -.1, .05), (-.2, .05, .12), (.1, -.08, .22), (.34, .05, .34)], .05, '#e8d2a0', 8); mini(m, A['church'], .34, .1, .3, .55); [mini(m, A['man'], x, y, z, 2.6) for x, y, z in ((-.46, -.15, .08), (-.2, -.02, .15), (.06, -.14, .24))]
@n4('relic')
def _(m): m.box(0, 0, 0, .36, .3, .1, 'wood', .02); m.cyl(0, 0, .1, .09, .1, 'gold', 14, .05, gloss=.8); m.ball(0, 0, .42, .2, '#ffe9a0', 3, emit=.6, gloss=1); [m.cyl(.28 * math.cos(a), 0, .42 + .28 * math.sin(a), .035, .16, 'gold', 4, 0, rot=(0, math.pi / 2 - a, 0), gloss=.9) for a in [k * math.tau / 10 for k in range(10)]]
@n4('mirac')
def _(m): cloud(m, 0, .1, .78, .7, 'white'); m.cyl(0, .05, .0, .34, .68, '#ffe9a0', 26, .12, emit=.6); m.box(0, -.25, .12, .3, .03, .4, '#fff8e6', .03, (0, .15, 0)); star(m, .0, .33, .1, G, -.28)
@n4('revel')
def _(m): m.ball(0, .05, .5, .22, '#ffe9a0', 3, emit=.8); [m.cyl(.36 * math.cos(a), .05, .5 + .36 * math.sin(a), .05, .26 if k % 2 else .18, G, 4, 0, rot=(0, math.pi / 2 - a, 0), emit=.6) for k, a in enumerate([k * math.tau / 12 for k in range(12)])]; m.ball(0, -.12, .5, .11, 'white', 3, (1.5, .5, .85)); m.ball(0, -.17, .5, .05, 'dark', 2, (1, .5, 1))
# --- the Serpent
def wave(x0, x1, z, a, n=18, y=0, f=2.2): return [(x0 + (x1 - x0) * k / (n - 1), y + a * math.sin(f * math.tau * k / (n - 1)) * .6, z + a * .3 * math.sin(f * math.tau * k / (n - 1))) for k in range(n)]
@n4('slith')
def _(m): serp(m, wave(-.55, .3, .18, .22), .1, 1, 1.05, 1.2)
@n4('fangb')
def _(m): m.ball(0, .1, .62, .32, SN, 3, (1.1, .9, .7)); m.ball(0, .08, .2, .28, SN, 3, (1.05, .85, .45)); m.ball(0, .02, .42, .25, '#7a2230', 3, (1, .8, .75)); [m.cyl(a * .16, -.2, .28, .05, .24, 'white', 8, 0, rot=(math.pi, 0, 0)) if False else m.tube([(a * .16, -.2, .56), (a * .155, -.24, .42), (a * .14, -.22, .3)], [.05, .035, .004], 'white', 8) for a in (-1, 1)]; [(m.ball(a * .2, -.14, .78, .07, 'white', 2), m.ball(a * .21, -.2, .78, .032, 'dark', 1)) for a in (-1, 1)]; m.tube([(0, -.15, .3), (0, -.38, .26), (.04, -.5, .2)], [.04, .03, .008], 'red', 6)
@n4('coil')
def _(m): serp(m, [((.4 - t * .24) * math.cos(t * 15), (.4 - t * .24) * math.sin(t * 15) * .75, .08 + t * .42) for t in [k / 30 for k in range(31)]], .1, 1, 1.0, .3)
@n4('moult')
def _(m): serp(m, wave(-.5, .34, .5, .2), .085, 1, .9, 1.2); m.tube(wave(-.5, .5, .12, .16), [.03 + .05 * min(1, k / 9) for k in range(18)], '#e8edd8', 10, gloss=.6)
@n4('squee')
def _(m): mini(m, A['office2'], 0, 0, 0, .62); serp(m, [(.2 * math.cos(t * 13), .2 * math.sin(t * 13), .14 + t * .5) for t in [k / 28 for k in range(29)]], .07, 1, .85, .2)
@n4('venomc')
def _(m): m.cyl(0, 0, .02, .2, .36, '#cfe8d0', 18, .16, gloss=1); m.cyl(0, 0, .04, .17, .22, '#8fd34a', 18, .15, gloss=1, emit=.35); m.cyl(0, 0, .38, .08, .12, '#cfe8d0', 14, gloss=1); m.cyl(0, 0, .5, .09, .06, 'wood', 14); m.ball(0, -.19, .22, .08, 'white', 2, (1, .4, 1)); [m.ball(a * .028, -.225, .23, .02, 'dark', 1) for a in (-1, 1)]; [drop(m, x, -.1, z, 1.8, '#8fd34a') for x, z in ((-.34, .5), (.34, .62), (.3, .26))]
@n4('dash')
def _(m): serp(m, [(-.6, .1, .1), (-.42, .06, .16), (-.24, .02, .28), (-.06, -.02, .42), (.12, -.06, .56), (.28, -.1, .66)], .1, 1, 1.1, 1.0); [m.box(-.3 + k * .12, .2, .62 + k * .1, .26, .02, .03, 'white', .006, (0, -.6, 0)) for k in range(3)]
@n4('ouro')
def _(m): serp(m, [(.36 * math.cos(a), 0, .45 + .36 * math.sin(a)) for a in [1.25 + k * .245 for k in range(25)]], .085, 1, .95, 1.3); mini(m, A['hut'], 0, 0, .3, .5)
# --- the Trickster's own
@n4('wildc')
def _(m): m.box(0, 0, .08, .46, .035, .7, '#fff8e6', .04); [flat(m, [(0, .42), (.17 * math.sin(a), .42 + .24 * math.cos(a)), (.17 * math.sin(a + math.tau / 6), .42 + .24 * math.cos(a + math.tau / 6))], -.035, .02, c, .2) for a, c in [(k * math.tau / 6, (RG, G, '#4aa8e8', PU, SN2, PK)[k]) for k in range(6)]]
@n4('prankc')
def _(m): m.box(0, .05, 0, .4, .34, .3, PU, .03); m.box(.0, .24, .34, .42, .05, .3, PK, .02, (-.4, 0, 0)); m.tube([(.05 * math.sin(k * 1.6), .02, .3 + k * .045) for k in range(11)], .022, 'steel2', 6, gloss=.7); m.ball(0, 0, .84, .14, '#ffd83a', 3); [m.ball(a * .05, -.12, .87, .022, 'dark', 1) for a in (-1, 1)]; m.tube([(-.06, -.125, .8), (0, -.135, .775), (.06, -.125, .8)], .012, 'dark', 5); [m.cyl(a * .1, 0, .93, .05, .14, RG if a < 0 else '#4aa8e8', 8, 0, rot=(0, a * .6, 0)) for a in (-1, 1)]
# ---------------- blessings
@n4('q_boil')
def _(m): m.ball(0, 0, .28, .3, 'dark', 3, (1, 1, .85), gloss=.5); m.cyl(0, 0, .46, .24, .05, '#4a4552', 24); [m.ball(x, y, .54, r, RG, 2, emit=.5) for x, y, r in ((-.1, 0, .08), (.08, -.05, .06), (.02, .1, .07))]; [flame(m, x, -.12, -.06, .4) for x in (-.2, .05, .25)]; m.tube([(-.2, 0, .8), (-.14, 0, .9), (-.2, 0, 1.0)], .016, 'white', 5)
@n4('q_simmer')
def _(m): m.cyl(0, 0, .1, .3, .3, 'steel', 26, .32, gloss=.7); m.cyl(0, 0, .4, .33, .04, 'steel2', 26, gloss=.7); m.ball(0, 0, .48, .045, RG, 2); [m.box(a * .38, 0, .3, .12, .06, .04, 'dark', .015) for a in (-1, 1)]; [m.tube([(x + .03 * math.sin(k), 0, .56 + k * .06) for k in range(6)], .018, 'white', 5) for x in (-.14, .14)]; [m.ball(x, -.2, .05, .04, '#ff8a2e', 1, emit=1) for x in (-.15, 0, .15)]
@n4('q_fuse')
def _(m): m.cyl(0, 0, .05, .11, .5, RG, 16, bev=.015); m.tube([(0, 0, .55), (.02, 0, .64), (.12, 0, .7), (.2, 0, .66)], .02, 'wood2', 6); star(m, .24, .66, .13, '#ffb02e', -.02, 1)
@n4('q_eider')
def _(m): m.box(0, .0, .12, .72, .5, .2, 'white', .1); m.box(0, .0, .3, .6, .42, .14, '#cbbdf0', .07); [m.tube([(x, -.1, .6 + dz), (x + .1, -.1, .7 + dz), (x + .22, -.1, .72 + dz)], [.03, .05, .006], 'white', 8) for x, dz in ((-.3, .0), (.08, .14))]
@n4('q_dayoff')
def _(m): m.tube([(-.5, 0, .7), (-.25, -.05, .4), (0, -.08, .3), (.25, -.05, .4), (.5, 0, .7)], [.02, .16, .2, .16, .02], PK, 12); [m.cyl(a * .52, 0, 0, .04, .85, 'wood2', 8, rot=(0, a * .1, 0)) for a in (-1, 1)]; m.ball(-.02, -.1, .48, .1, 'skin', 2); m.cyl(-.02, -.12, .52, .16, .03, '#e8d2a0', 18); ztrail(m, .16, .68)
@n4('q_snorer')
def _(m): zed(m, -.26, .2, .12, '#cbbdf0'); zed(m, .02, .46, .17, '#e0d6fa'); zed(m, .3, .78, .12, 'white')
@n4('q_wound')
def _(m): m.cyl(0, 0, .02, .05, .36, 'gold', 12, gloss=.8); [m.ring(a * .17, 0, .58, .14, .045, 'gold', 24, 8, (math.pi / 2, 0, 0), gloss=.8) for a in (-1, 1)]; m.box(0, 0, .36, .14, .08, .14, 'gold', .03, gloss=.8); m.box(0, 0, -.02, .16, .08, .06, 'gold2', .01, gloss=.8)
@n4('q_cuckoo')
def _(m): m.box(0, .05, .14, .44, .24, .42, 'wood', .02); m.gable(0, .05, .56, .6, .34, .22, 'wood2') if False else m.cyl(0, .05, .55, .42, .26, 'wood2', 4, 0, rot=(0, 0, math.pi / 4)); clock(m, 0, .3, .13, -.09, 'gold', .5, 2.6); m.ball(0, -.2, .56, .07, '#4aa8e8', 2); m.cyl(0, -.27, .55, .025, .07, 'gold', 6, 0, rot=(math.pi / 2, 0, 0)); [(m.tube([(x, 0, .14), (x, 0, -.06)], .008, 'dark', 4), m.cyl(x, 0, -.14, .03, .1, 'wood2', 8, .045)) for x in (-.1, .1)]
@n4('q_dejavu')
def _(m): [(m.ball(a * .25 + .04 * a, .05 * a, .45, .15, 'white', 3, (1, .5, .7)), m.ball(a * .29, -.04 + .05 * a, .45, .07, '#4aa8e8', 2, (1, .5, 1)), m.ball(a * .29, -.08 + .05 * a, .45, .032, 'dark', 1)) for a in (-1, 1)]; [m.ring(.0, .1, .45, r, .014, BR, 40, 6, (math.pi / 2, 0, 0), emit=.3) for r in (.46, .54)]
@n4('q_halo')
def _(m): halo(m, 0, .55, .34); [star(m, x, z, r, 'white', -.1) for x, z, r in ((-.36, .24, .06), (.34, .22, .07), (.0, .22, .05))]
@n4('q_vault')
def _(m): m.box(0, 0, .04, .5, .36, .42, 'wood', .03); m.box(0, 0, .46, .54, .4, .05, 'gold', .015, gloss=.8); m.box(0, 0, .505, .2, .04, .012, 'dark', 0); coin(m, 0, .62, .11, 0, .5); m.box(0, -.19, .2, .1, .02, .14, 'gold', .01, gloss=.8)
@n4('q_grace')
def _(m): [m.ball(a * .02, 0, .3, .02, 'white', 1) for a in (0,)]; m.ball(0, 0, .42, .17, 'white', 3, (1.35, .85, .85)); m.ball(-.2, -.02, .58, .1, 'white', 3); m.cyl(-.3, -.03, .57, .025, .09, 'gold', 6, 0, rot=(0, -math.pi / 2, 0)); m.ball(-.235, -.1, .61, .018, 'dark', 1); [m.tube([(.0, a * .1, .5), (.12, a * .25, .74), (.34, a * .3, .8)], [.09, .1, .01], 'white', 8) for a in (-1, 1)]; m.tube([(.2, 0, .42), (.42, 0, .36)], [.09, .02], 'white', 8); m.tube([(-.3, -.05, .5), (-.42, -.05, .42), (-.52, -.05, .44)], .014, 'green2', 5); [m.ball(-.4 - k * .06, -.05, .45, .028, 'green', 1, (1.5, .5, .8)) for k in range(3)]
@n4('q_longer')
def _(m): serp(m, [(-.5 + .28 * t, 0, .15 + .28 * (t % 2 > 1 and 2 - t % 2 or t % 2)) for t in [k * .125 for k in range(27)]], .06, 1, .8, 1.2)
@n4('q_tighter')
def _(m): mini(m, A['church'], 0, .0, .0, .6); m.ring(0, 0, .2, .3, .07, SN, 34, 10); m.ring(0, 0, .34, .28, .07, SN2, 34, 10); [arrow(m, a * .56, .3, -a * math.pi / 2, .6) for a in (-1, 1)]
@n4('q_coldb')
def _(m): serp(m, wave(-.5, .22, .14, .2), .09, 1, .95, 1.2); m.tube([(.3 * math.cos(a) + .1, .1, .68 + .2 * math.sin(a)) for a in [.9 + k * .22 for k in range(21)]], [.01 + .05 * math.sin(math.pi * k / 20) for k in range(21)], '#ffe27a', 8, .5)
# ---------------- the gods
more2.SK += ['#d8503a', '#cbbdf0', '#d9b27c', '#f2dc9a']; more2.more.NC.update({19: '#b83a28', 20: '#a996dc', 21: '#c0935a', 22: '#dcbc68'}); exec(more2.more.src, more2.more.FA.__dict__); head = more2.more.FA.head
@n4('g_fury')
def _(m): body(m, '#5a1f1c', G, w=1.12); head(m, 19, brow='#3a1512', mouth='mad', nose=1.1); [m.cyl(a * .17, .02, .82, .07, .24, 'cream', 8, 0, rot=(0, a * .45, 0)) for a in (-1, 1)]; [flame(m, x, .1, .84, s) for x, s in ((-.08, .42), (.08, .5), (0, .62))]; [fist(m, a * .46, .26, .72, -.16, 0 if a > 0 else math.pi, SK[19], 'dark') for a in (-1, 1)]; [m.ball(a * (.36 + k * .07), 0, .68 + k * .07, .05 + k * .012, 'white', 2) for a in (-1, 1) for k in range(2)]
@n4('g_sleep')
def _(m): body(m, '#4a3f80', '#cbbdf0', w=1.05); head(m, 20, mouth=None, nose=1.1, lid=1); [m.ball(a * .112, -.235, .605, .075, SK[20], 3, (1, .62, .8)) for a in (-1, 1)]; [m.tube([(a * .112 - .06, -.29, .6), (a * .112, -.305, .585), (a * .112 + .06, -.29, .6)], .012, 'dark', 5) for a in (-1, 1)]; m.ball(0, -.285, .46, .035, 'dark', 2, (1, .5, .8)); m.tube([(0, .02, .86), (.1, .04, 1.02), (.28, .04, 1.0), (.4, .0, .84)], [.27, .2, .12, .05], DR, 14); m.ring(0, .02, .8, .28, .06, 'white', 28, 8); m.ball(.41, -.01, .78, .075, 'white', 2); ztrail(m, -.52, .72)
@n4('g_clock')
def _(m): body(m, '#7a5230', 'gold'); m.cyl(0, .02, .6, .34, .16, 'wood2', 34, rot=(math.pi / 2, 0, 0), bev=.03); m.ball(0, -.12, .6, .3, 'cream', 4, (1, .16, 1)); [m.box(.235 * math.sin(k * math.tau / 12), -.165, .6 + .235 * math.cos(k * math.tau / 12) - .014, .024, .03, .028, 'dark', 0) for k in range(12)]; [(m.ball(a * .095, -.17, .65, .052, 'white', 2, (1, .5, 1.2)), m.ball(a * .095, -.195, .645, .027, 'dark', 1)) for a in (-1, 1)]; [m.tube([(0, -.19, .53), (a * .07, -.19, .5), (a * .15, -.18, .54)], [.03, .026, .005], 'dark', 7) for a in (-1, 1)]; m.ball(0, -.19, .58, .03, RG, 2); [m.ball(a * .2, .02, .95, .1, 'gold', 3, (1, 1, .75), gloss=.8) for a in (-1, 1)]; m.box(0, .02, .92, .05, .05, .12, 'gold', .01, gloss=.8); bombc(m, .5, -.02, .5, -.12); m.tube([(-.34, -.1, .3), (-.48, -.16, .2), (-.46, -.2, .0)], .012, 'gold', 5); m.cyl(-.46, -.2, -.02, .07, .03, 'gold', 16, rot=(math.pi / 2, 0, 0), gloss=.8)
@n4('g_idol')
def _(m): m.box(0, 0, -.06, .6, .44, .14, 'stone2', .03); m.box(0, 0, .08, .46, .36, .26, 'gold', .05, gloss=.8); m.box(0, 0, .34, .52, .4, .46, 'gold', .08, gloss=.8); [(m.ball(a * .12, -.2, .62, .065, 'white', 2, (1, .5, .8)), m.ball(a * .12, -.235, .62, .03, 'dark', 1), m.box(a * .12, -.21, .7, .15, .05, .035, 'gold2', .01, (0, a * -.15, 0), gloss=.8)) for a in (-1, 1)]; m.box(0, -.22, .52, .08, .08, .14, 'gold2', .02, gloss=.8); m.box(0, -.21, .41, .2, .03, .05, 'dark', .01); [m.box(-.06 + k * .06, -.225, .43, .035, .02, .03, 'white', .004) for k in range(3)]; [m.box(a * .29, 0, .42, .07, .16, .2, 'gold2', .03, gloss=.8) for a in (-1, 1)]; m.box(0, 0, .8, .4, .3, .08, 'red', .02); [m.cyl(x, 0, .88, .05, h, G if k % 2 else RG, 4, 0) for k, (x, h) in enumerate(((-.15, .14), (-.05, .2), (.05, .2), (.15, .14)))]; halo(m, 0, 1.14, .24)
@n4('g_snake')
def _(m): m.tube([((.42 - t * .2) * math.cos(t * 16), .04 + (.36 - t * .18) * math.sin(t * 16), .02 + t * .34) for t in [k / 34 for k in range(35)]] + [(0, 0, .5), (0, -.02, .64)], [.05 + .09 * min(1, k / 12) for k in range(37)], SN, 14); mini(m, A['serpent'], 0, -.04, .74, 2.0); m.ring(0, .0, .52, .16, .035, 'gold', 24, 8, gloss=.8); [m.ball(.3 * math.cos(a), .04 - .28 * abs(math.sin(a)), .1 + .02 * k, .05, SN2, 2, (1.2, .6, .8)) for k, a in enumerate((.3, .9, 1.57, 2.2, 2.8))]
if __name__ == '__main__':
    bad = []
    for k, f in Z.items():
        try: m = Model(k); f(m); P, N, K = finish(m, 32, .3, False, .62); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e: bad.append(f'{k}: {type(e).__name__} {e}')
    print('BAD', bad); print(','.join(Z))
