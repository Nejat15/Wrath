import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import more; from more import *; from city import kaiju, BG, BB, BP
head = more.head; body, hair, beard, stache = more.body, more.hair, more.beard, more.stache; SK = more.SK
Z = {}
def new2(name):
    def d(f): Z[name] = f; return f
    return d
def rings(m, x, z, rr, c='#ffd83a', y=0, e=.5, w=.018): [m.ring(x, y, z, r, w, c, 32, 6, (math.pi / 2, 0, 0), emit=e) for r in rr]
def flake(m, x, y, z, r, c='white'): [m.box(x, y, z - r, r * .28, r * .28, r * 2, c, 0, (0, k * math.pi / 3, 0), emit=.3) if False else m.tube([(x - r * math.cos(k * math.pi / 3), y, z - r * math.sin(k * math.pi / 3)), (x + r * math.cos(k * math.pi / 3), y, z + r * math.sin(k * math.pi / 3))], r * .14, c, 5, .3) for k in range(3)]
def hole(m, x, z, r, y=0): m.ball(x, y, z, r, 'tar', 3, gloss=1); [m.ring(x, y, z, r * q, r * .09, c, 40, 7, (.42, .22, 0), emit=e) for q, c, e in ((1.35, '#b98be0', .7), (1.62, '#ff9ad0', .6), (1.92, '#6a4fc0', .5))]
@new2('statik')
def _(m): mini(m, A['house'], 0, .05, 0, .82); [bolt(m, x, z, s, -.22) for x, z, s in ((-.42, .42, .3), (.42, .5, .3), (-.24, .82, .26), (.22, .88, .26))]; [m.ball(x, -.3, z, .03, 'cyan', 1, emit=1) for x, z in ((-.3, .2), (.3, .25), (0, .72), (-.14, .5), (.16, .1))]
@new2('fork')
def _(m): cloud(m, 0, .05, .86, .95, '#59607c'); y = '#ffc81e'; [m.tube(p, [q * 1.35 for q in r], y, 6, .45) for p, r in (([(0, -.1, .68), (-.06, -.1, .52), (.04, -.1, .42)], [.045, .04, .035]), ([(.04, -.1, .42), (-.12, -.1, .28), (-.08, -.1, .2), (-.3, -.1, .0)], [.035, .03, .026, .008]), ([(.04, -.1, .42), (.02, -.1, .22), (.1, -.1, .14), (.04, -.1, -.06)], [.035, .03, .026, .008]), ([(.04, -.1, .42), (.2, -.1, .3), (.18, -.1, .2), (.38, -.1, .04)], [.035, .03, .026, .008]))]
@new2('spike')
def _(m): mini(m, A['hut'], 0, .05, -.1, .8); m.ball(0, .0, .27, .2, '#dff3ff', 2, (1.3, 1, .4), gloss=1, emit=.1); [m.cyl(x, y, z, r, h, '#bfe8ff', 6, 0, rot=(math.pi, .06 * k, 0), gloss=1, emit=.25) for k, (x, y, z, r, h) in enumerate(((-.36, -.1, .9, .07, .5), (-.12, -.15, 1.02, .09, .62), (.14, -.12, .92, .075, .5), (.38, -.08, 1.0, .07, .55)))]
@new2('bliz')
def _(m): [m.tube([(-.55 + t * 1.1, .05 * math.sin(t * 7), z + .06 * math.sin(t * 6 + z * 9)) for t in [k / 18 for k in range(19)]], [.012 + .04 * math.sin(math.pi * k / 18) for k in range(19)], '#dff0fb', 8, .1) for z in (.14, .34, .54, .74)]; [flake(m, x, -.16, z, r) for x, z, r in ((-.34, .62, .12), (.02, .4, .15), (.32, .68, .1), (-.2, .16, .1), (.36, .2, .12), (.08, .82, .08))]
@new2('glac')
def _(m): mini(m, A['slab'], -.2, 0, 0, .95); mini(m, A['hut'], .42, -.08, .06, .5, .3, .2, .7); m.poly([(-.6, -.5), (.65, -.5), (.65, .5), (-.6, .5)], -.06, .06, '#cfe8f7', bev=.01); [m.box(x, -.3, z, .07, .05, .05, c, .008, (x, z * 3, 0)) for x, z, c in ((.3, .02, 'roof'), (.5, .4, 'wood'), (.22, .3, 'wall'))]
@new2('squall')
def _(m):
    for a in range(4):
        with m.push(0, 0, .45, 0, 1, 0, a * math.pi / 2 + math.pi / 4): m.tube([(0, 0, .1), (.03, 0, .22), (-.02, 0, .34)], [.03, .045, .04], 'white', 8); m.cyl(-.02, 0, .32, .11, .2, '#cfe2f2', 14, 0)
    swirl(m.push(0, 0, .45, 0, 1, math.pi / 2), '#9fc0dc', .02, .16, 0, 0.01, 1.8, .03); m.pop()
@new2('updraft')
def _(m): mini(m, A['house'], .03, 0, .5, .62, .3, .15, .28); [m.ring(.02 * math.sin(k * 2), 0, .02 + k * .1, .1 + k * .05, .03, '#dfe9f3' if k % 2 else '#a9bed4', 24, 7, (.1, .08, 0)) for k in range(5)]; [m.box(x, -.1, z, .06, .04, .05, c, .008, (z, x, 0)) for x, z, c in ((-.36, .55, 'wood'), (.4, .42, 'roof'), (-.32, .3, 'stone'))]
@new2('hurr')
def _(m):
    m.push(0, 0, .45, 0, 1, .95)
    for q in range(3): m.tube([((.1 + .42 * t) * math.cos(q * math.tau / 3 + t * 4.4), (.1 + .42 * t) * math.sin(q * math.tau / 3 + t * 4.4), .1 * (1 - t)) for t in [k / 22 for k in range(23)]], [.085 * (1 - .8 * k / 22) + .012 for k in range(23)], ('white', '#dbe7f2', '#bcd0e2')[q], 9)
    m.ring(0, 0, .1, .1, .05, '#eef5fb', 22, 8); m.pop()
@new2('call')
def _(m): m.ball(-.05, 0, .42, .3, '#a8452e', 3, (1.15, .55, .95)); m.ball(-.05, -.1, .42, .27, '#d9705a', 3, (1.12, .45, .92)); m.ball(-.02, -.2, .42, .075, 'white', 2, (1, .5, 1)); m.cyl(.24, 0, .47, .045, .34, 'white', 10, rot=(0, 1.2, 0)); [m.ball(.58, 0, .59 + a * .055, .065, 'white', 2) for a in (-1, 1)]; [m.tube([(x, -.05, .78), (x + .04, -.05, .88), (x - .03, -.05, .97), (x + .02, -.05, 1.06)], .014, '#c9b8a4', 5) for x in (-.24, -.02, .16)]
@new2('feast')
def _(m): mini(m, lambda q: kaiju(q, .12), 0, 0, -.35, 1.05); mini(m, A['hut'], .0, -.5, .5, .32, .3, .3, .3)
@new2('tail')
def _(m): m.tube([(-.55, .1, .1), (-.3, .05, .2), (.0, 0, .3), (.22, -.05, .45), (.3, -.05, .66)], [.24, .2, .15, .09, .02], BG, 12); [m.cyl(x, .08, z, s * .6, s * 1.4, BP, 4, 0, rot=(-.4, -.4, 0)) for x, z, s in ((-.42, .32, .15), (-.18, .36, .13), (.04, .42, .1))]; mini(m, A['office'], .42, .1, 0, .42, .2, 0, .4); star(m, .3, .62, .13, '#ffd83a', -.22); star(m, .5, .4, .08, 'white', -.24)
@new2('breath')
def _(m): m.push(-.35, .0, .02, math.pi / 2, .8); kaiju(m, .1); m.pop(); [m.ball(-.02 + k * .11, 0, .72 - k * .05, .06 + k * .025, c, 2, (1.2, 1, 1), .1, emit=.75) for k, c in enumerate(('#fff1a8', '#ffd24a', '#ffb02e', '#ff8a2e', '#ff5a1e'))]; [m.ball(x, -.1, z, r, '#ff5a1e', 2, emit=.6) for x, z, r in ((.38, .66, .07), (.52, .4, .06), (.3, .36, .05))]
@new2('tug')
def _(m): hole(m, 0, .45, .17); [mini(m, A[k], x, -.12, z, .34, .3, rx, ry) for k, x, z, rx, ry in (('hut', -.52, .62, .3, .7), ('hut2', .4, .72, -.2, -.8), ('house', .3, .0, .2, .5), ('barn', -.42, .06, -.3, -.5))]
@new2('dense')
def _(m): m.ball(0, 0, .45, .25, '#2f2550', 3, jig=.04); [m.box(.25 * math.cos(a) * math.cos(b), -.25 * abs(math.sin(a)) * math.cos(b), .45 + .25 * math.sin(b), .09, .09, .13, c, .01, (b, a, a)) for a, b, c in ((.3, .4, 'roof'), (1.2, -.2, 'glass2'), (2.2, .5, 'cream'), (2.9, -.3, 'brick'), (.9, .9, 'steel'), (1.8, -.8, 'gold'), (.2, -.6, 'teal'))]; [m.cyl(.62 * math.cos(a), 0, .45 + .62 * math.sin(a), .06, .15, '#b98be0', 4, 0, rot=(0, -math.pi / 2 - a, 0), emit=.5) for a in [k * math.tau / 6 for k in range(6)]]
@new2('float')
def _(m): mini(m, A['hut'], 0, 0, .42, .85, .2, .1, .12); [m.ball(x, y, z, r, '#97663c', 2, jig=.2) for x, y, z, r in ((0, 0, .36, .22), (-.18, .02, .36, .12), (.2, 0, .37, .13), (.02, 0, .2, .1), (.05, 0, .06, .05))]; [m.cyl(x, -.05, z, .055, .11, '#b98be0', 4, 0, emit=.5) for x, z in ((-.46, .2), (.46, .28), (-.42, .52), (.5, .62))]
@new2('toll')
def _(m): m.cyl(0, 0, .12, .3, .1, 'gold', 22, .24, gloss=.8); m.cyl(0, 0, .21, .24, .28, 'gold', 22, .15, gloss=.8); m.ball(0, 0, .48, .15, 'gold', 3, gloss=.8); m.ball(0, 0, .1, .07, 'gold2', 2); m.ring(0, 0, .66, .05, .02, 'gold2', 14, 6, (math.pi / 2, 0, 0)); [m.tube([(a * (r * math.cos(t)), -.02, .35 + r * math.sin(t)) for t in [-.6 + k * .12 for k in range(11)]], .02, '#ffd83a', 6, .6) for a in (-1, 1) for r in (.42, .54)]
@new2('refr')
def _(m): c = '#ef6a8a'; [m.ball(x, 0, .18, .13, c, 3, (1.2, .7, .85), rot=(0, -.35, 0)) for x in (-.24, .2)]; [m.box(x, 0, .2, .04, .05, .56, c, .008) for x in (-.13, .31)]; m.box(.09, 0, .7, .48, .05, .11, c, .012); m.box(.09, 0, .55, .48, .05, .06, c, .012); m.tube([(.52 * math.cos(t), .1, .45 + .52 * math.sin(t)) for t in [.9 + k * .18 for k in range(15)]], .022, '#ffd83a', 6, .5)
@new2('shock')
def _(m): m.push(0, 0, .3, 0, 1, .5); [m.ring(0, 0, 0, r, w, c, 44, 8, emit=e) for r, w, c, e in ((.16, .05, '#fff0a0', .8), (.32, .04, '#ffb0c4', .5), (.47, .032, '#ef6a8a', .4), (.6, .024, '#b98be0', .4))]; m.pop(); m.cyl(0, -.0, .3, .06, .18, 'gold', 14, .16, gloss=.9)
@new2('hush')
def _(m): c = '#8a5fb5'; m.cyl(-.2, 0, .3, .13, .3, c, 14, .13, rot=(0, -math.pi / 2, 0)) if False else None; m.box(-.34, 0, .33, .2, .2, .24, c, .03); m.cyl(-.26, 0, .45, .1, .26, c, 16, .3, rot=(0, math.pi / 2, 0)); m.ring(0, 0, .45, .3, .025, '#6a4390', 26, 7, (0, math.pi / 2, 0)); r = '#e2453a'; m.ring(.02, -.36, .45, .44, .05, r, 36, 8, (math.pi / 2, 0, 0)); m.box(.02, -.36, .02, .09, .07, .86, r, .02, (0, 0, 0)) if False else m.tube([(-.28, -.36, .76), (.32, -.36, .14)], .05, r, 9)
@new2('haunt')
def _(m): mini(m, A['ghost'], 0, -.1, .0, 1.7); mini(m, A['ghost'], -.42, .2, .35, 1.05, .3); mini(m, A['ghost'], .42, .2, .42, .95, -.3)
@new2('wake')
def _(m): m.ball(0, 0, -.02, .5, '#6b5a48', 3, (1, .7, .28)); m.box(-.2, .12, .05, .34, .1, .44, 'stone', .02); m.cyl(-.2, .17, .49, .17, .1, 'stone', 20, rot=(math.pi / 2, 0, 0)); [m.box(-.2, .06, z, .18, .012, .03, 'stone3', 0) for z in (.42, .34, .26)]; g = '#9fd8a8'; m.cyl(.24, -.12, .05, .06, .26, g, 10, .05); m.box(.24, -.12, .28, .14, .07, .12, g, .03); [m.tube([(.24 + x, -.12, .38), (.24 + x * 1.25, -.13, .48), (.24 + x * 1.2, -.18, .54)], [.022, .02, .014], g, 6) for x in (-.05, -.015, .02, .055)]; m.tube([(.31, -.12, .32), (.38, -.13, .38), (.38, -.16, .44)], [.022, .02, .014], g, 6)
@new2('poss')
def _(m): mini(m, A['house'], 0, .05, 0, .95); [m.ball(a * .14, -.24, .36, .075, '#8df0b0', 2, (1, .4, 1.2), emit=1) for a in (-1, 1)]; [m.ball(a * .13, -.275, .35, .03, 'dark', 1) for a in (-1, 1)]; m.box(0, -.25, .1, .3, .05, .13, 'dark', .02); [m.cyl(-.11 + k * .073, -.28, .23, .03, .07, 'white', 4, 0, rot=(math.pi, 0, 0)) for k in range(4)]; [m.tube([(x, .05, .75), (x + .05, .05, .86), (x - .04, .05, .97), (x + .02, .05, 1.08)], [.04, .035, .025, .005], '#8df0b0', 6, .5) for x in (-.24, .02, .25)]
@new2('nest')
def _(m): mini(m, A['nest'], 0, 0, .02, 1.9)
def bee(m, x, y, z, s=1, rz=0):
    with m.push(x, y, z, rz, s): m.ball(0, 0, 0, .11, '#ffd23a', 3, (1.45, 1, 1)); [m.ball(q, 0, 0, .112, 'dark', 2, (.22, 1.0 - abs(q) * 2.2, 1.0 - abs(q) * 2.2)) for q in (-.06, .03)]; m.ball(.14, 0, .01, .07, 'dark', 2); [m.ball(.18, b * .035, .035, .022, 'white', 1) for b in (-1, 1)]; [m.ball(-.02, b * .1, .12, .1, '#e8f6ff', 2, (.7, .9, .25), rot=(b * .5, 0, 0), emit=.25) for b in (-1, 1)]; m.cyl(-.15, 0, 0, .022, .07, 'dark', 5, 0, rot=(0, -math.pi / 2, 0))
@new2('swarm')
def _(m): [bee(m, x, y, z, s, r) for x, y, z, s, r in ((0, -.15, .4, 1.5, -.5), (-.38, .1, .68, .95, -.3), (.36, .1, .74, .9, -.8), (-.38, 0, .16, .9, -.2), (.38, 0, .14, 1.0, -.6), (0, .2, .92, .7, -.4))]
@new2('hatch')
def _(m): [m.ball(x, y, .2, .2, '#fbf0d0', 3, (.9, .9, 1.15)) for x, y in ((-.34, .12), (.36, .1))]; m.ball(0, -.08, .18, .25, '#fbf0d0', 3, (1, 1, .85)); [m.cyl(.22 * math.cos(a), -.08 + .22 * math.sin(a), .3, .06, .1, '#fbf0d0', 4, 0) for a in [k * math.tau / 9 for k in range(9)]]; bee(m, .02, -.12, .5, 1.35, -.9); m.poly([(-.55, -.35), (.55, -.35), (.55, .35), (-.55, .35)], -.05, .05, '#c98422', bev=.01)
@new2('erupt')
def _(m):
    mini(m, A['volcano'], 0, 0, 0, .78); m.cyl(0, 0, .5, .13, .3, '#ff5a1e', 12, .2, emit=.8); [m.ball(x, y, z, r, c, 2, jig=.06, emit=.85) for x, y, z, r, c in ((0, 0, .86, .2, '#ff8a2e'), (-.2, 0, .8, .13, '#ff5a1e'), (.2, 0, .82, .14, '#ff5a1e'), (-.1, -.08, .98, .13, '#ffb02e'), (.11, -.06, .97, .12, '#ffd24a'), (0, -.16, .86, .11, '#fff1a8'))]
    [m.ball(x, -.05, z, r, 'rock2', 1, jig=.12) for x, z, r in ((-.46, .74, .07), (.48, .82, .08), (-.36, 1.02, .05), (.36, 1.06, .055), (.54, .52, .05), (-.54, .48, .05))]; [m.ball(x, -.05, z, r, '#ff8a2e', 1, emit=.8) for x, z, r in ((-.4, .66, .045), (.42, .72, .05), (-.31, .95, .03), (.31, .98, .035))]
# ---- the gods ----
SK += ['#cfe2f2', '#1d1630', '#f0c15a', '#e9f2e6', '#f2c23a']; more.NC.update({11: '#b8d0e4', 12: '#1d1630', 13: '#d9a53a', 14: '#d6e2d2', 15: '#d9a52a'}); more.FA.__dict__['NC'] = more.NC
import inspect
exec(more.src, more.FA.__dict__); head = more.FA.head
@new2('g_gale')
def _(m): body(m, '#7fb2dc', 'white'); head(m, 11, brow='#8fa8c4', mouth=None, nose=.9); [m.ball(a * .17, -.17, .54, .12, SK[11], 3) for a in (-1, 1)]; m.ring(0, -.27, .52, .035, .018, '#7a94b2', 12, 6, (math.pi / 2, 0, 0)); [m.tube([(-.2 + k * .06, .02, .84 - k * .02), (.08 + k * .04, .06, .98 - k * .08), (.4, .1, .94 - k * .13), (.66 - k * .03, .12, 1.02 - k * .17)], [.12, .11, .08, .012], c, 9) for k, c in enumerate(('white', '#e4eef8', '#c9dcee', '#aac6e0'))]; m.ball(0, .06, .8, .27, 'white', 3, (1.04, 1, .6)); m.tube([(.2, -.05, .32), (.42, -.02, .3), (.6, .04, .38), (.78, .06, .3)], [.08, .075, .05, .01], '#3f7cb5', 8); m.ring(0, .0, .32, .17, .06, '#3f7cb5', 18, 8); [m.tube([(-.02 - .1 * k, -.34 - .05 * k, .5 - z), (-.2 - .1 * k, -.4 - .05 * k, .5 - z * 1.3)], [.012, .02], 'white', 5, .3) for k, z in ((0, 0), (1, .1), (1, -.08))]
@new2('g_beast')
def _(m): m.push(0, .05, -.92, 0, 1.62); kaiju(m, .06); m.pop(); m.cyl(0, .02, .9, .13, .06, 'gold', 10, .15, gloss=.9); [m.cyl(.135 * math.cos(a), .02 + .135 * math.sin(a), .95, .034, .11, 'gold', 4, 0, gloss=.9) for a in [k * math.tau / 6 for k in range(6)]]
@new2('g_void')
def _(m): body(m, '#2a1f4a', '#b98be0', w=1.05); m.ball(0, .1, .62, .36, '#3a2a66', 3, (1, .85, 1.12)); m.ball(0, -.04, .62, .29, 'tar', 3, (1, 1, 1.05)); [m.ball(a * .11, -.3, .62, .058, '#ffe27a', 2, (1.15, .5, .95), rot=(0, a * .4, 0), emit=1) for a in (-1, 1)]; m.ring(0, .0, .62, .46, .035, '#b98be0', 44, 8, (.32, .3, 0), emit=.6); m.ring(0, .0, .62, .55, .018, '#ff9ad0', 44, 6, (.32, .3, 0), emit=.6); [m.ball(x, y, z, .014, 'white', 1, emit=1) for x, y, z in ((-.1, -.3, .47), (.09, -.31, .45), (.2, -.2, .8), (-.2, -.2, .8), (.02, -.28, .82))]; [m.ball(.33 * math.cos(a), .02 + .3 * math.sin(a), .1, .02, 'gold', 1, emit=.6) for a in (-1.2, -1.9, -.6, -2.6)]
@new2('g_choir')
def _(m): body(m, '#c2405a', 'gold'); [(m.cyl(x, .2, .2, .07, h, 'gold', 14, gloss=.8), m.cyl(x, .2, .2 + h, .078, .03, 'gold2', 14, gloss=.8), m.box(x, .125, .45, .07, .02, .05, 'dark', .006)) for x, h in ((-.42, .5), (-.25, .72), (-.085, .9), (.085, .9), (.25, .72), (.42, .5))]; m.cyl(0, 0, .36, .3, .1, 'gold', 22, .26, gloss=.7); m.cyl(0, 0, .45, .26, .24, 'gold', 22, .21, gloss=.7); m.ball(0, 0, .69, .212, 'gold', 3, (1, 1, .85), gloss=.7); m.ball(0, 0, .89, .05, 'gold2', 2, gloss=.8); [(m.ball(a * .1, -.215, .69, .048, 'white', 2, (1, .6, 1.1)), m.ball(a * .1, -.243, .69, .026, 'dark', 2)) for a in (-1, 1)]; m.ball(0, -.25, .53, .08, '#6a2028', 2, (1, .4, 1.25)); m.box(0, -.285, .575, .09, .015, .022, 'white', .004); [m.ball(a * .17, -.215, .6, .035, '#ff9a7a', 2, (1, .4, .7)) for a in (-1, 1)]
@new2('g_grave')
def _(m): body(m, '#4a3a66', '#6a548c', w=1.05); m.ball(0, .08, .64, .35, '#4a3a66', 3, (1, .95, 1.08)); m.cyl(0, .1, .9, .13, .24, '#4a3a66', 10, .01, rot=(-.7, 0, 0)); m.ball(0, -.08, .64, .25, SK[14], 3, (.95, .95, 1)); m.box(0, -.2, .4, .22, .16, .12, SK[14], .03); [(m.ball(a * .1, -.285, .67, .068, 'dark', 2, (1, .5, 1.1)), m.ball(a * .1, -.315, .67, .026, '#8df0b0', 2, emit=1)) for a in (-1, 1)]; m.cyl(0, -.3, .55, .028, .05, 'dark', 4, 0); [m.box(-.075 + k * .05, -.283, .44, .035, .02, .06, 'white', .004) for k in range(4)]; m.cyl(.46, -.14, -.1, .02, .8, 'wood2', 8); m.tube([(.46, -.14, .7), (.46, -.2, .8), (.46, -.32, .78)], .018, 'wood2', 6); m.box(.46, -.33, .48, .13, .13, .18, '#8df0b0', .02, emit=.8); m.box(.46, -.33, .66, .16, .16, .04, 'dark', .01); m.box(.46, -.33, .45, .16, .16, .03, 'dark', .01); mini(m, A['ghost'], -.45, -.1, .5, .62, .3)
@new2('g_hive')
def _(m): m.ball(0, .03, .14, .33, '#f2c23a', 3, (1, .85, 1)); [m.ring(0, .03, z, r, .045, 'dark', 26, 8) for z, r in ((.02, .29), (.17, .305), (.31, .25))]; [m.ball(a * .42, .16, .42, .26, '#e8f6ff', 3, (1, .2, 1.35), rot=(0, a * .5, a * .3), emit=.12) for a in (-1, 1)]; [m.ball(.2 * math.cos(a), .02 + .17 * math.sin(a), .4, .085, 'white', 2, jig=.12) for a in [k * math.tau / 9 for k in range(9)]]; head(m, 15, brow=None, mouth='smile', nose=.6, ears=0, eyew=.13, eyes='#2a2028'); [m.ball(a * .13, -.235, .66, .075, '#3a2a20', 2, (1, .5, 1.25), gloss=1) for a in (-1, 1)]; [m.ball(a * .115, -.28, .69, .02, 'white', 1) for a in (-1, 1)]; [(m.tube([(a * .09, -.05, .87), (a * .15, -.1, 1.02), (a * .25, -.12, 1.1)], [.018, .015, .012], 'dark', 6), m.ball(a * .26, -.12, 1.11, .04, 'dark', 2)) for a in (-1, 1)]; m.cyl(0, .0, .86, .12, .05, 'gold', 10, .14, gloss=.9); [m.cyl(.125 * math.cos(a), .125 * math.sin(a), .9, .03, .1, 'gold', 4, 0, gloss=.9) for a in [k * math.tau / 7 for k in range(7)]]
if __name__ == '__main__':
    for k, f in Z.items(): m = Model(k); f(m); P, N, K = finish(m, 32, .3, False, .62); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
    print(','.join(Z))
