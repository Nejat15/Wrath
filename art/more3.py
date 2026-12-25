import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import more2; from more2 import *; from more2 import bee, hole, rings, flake
bee_ = more2.bee
Z = {}
def n3(name):
    def d(f): Z[name] = f; return f
    return d
G, HN, PU, PK, TE = '#ffd83a', '#f2a91e', '#b98be0', '#ef6a8a', '#8df0b0'
def coin(m, x, z, r=.13, y=0, t=.4): m.cyl(x, y, z, r, .05, 'gold', 20, gloss=.9, rot=(math.pi / 2, 0, t)); m.cyl(x, y - .03, z, r * .7, .02, 'gold2', 18, gloss=.9, rot=(math.pi / 2, 0, t))
def paper(m, x=0, z=.05, w=.5, h=.75, y=0, ry=0, lines=4, col='#fff8e6'): m.box(x, y, z, w, .03, h, col, .02, (0, ry, 0)); [m.box(x + math.sin(ry) * (h * (.78 - k * .16)), y - .02, z + h * (.78 - k * .16), w * (.7 if k % 2 else .55), .01, .035, 'stone3', .004, (0, ry, 0)) for k in range(lines)]
def arrow(m, x, z, a=0, s=1, c='white', y=-.2):
    with m.push(x, y, z, 0, s, 0, a): m.box(0, 0, -.14, .07, .05, .2, c, .01); m.cyl(0, 0, .06, .11, .16, c, 4, 0, rot=(0, 0, math.pi / 4))
def honey(m, z=0, r=.45): m.ball(0, 0, z, r, HN, 3, (1, .85, .16), gloss=1, emit=.1); [m.ball(r * .9 * math.cos(a), r * .7 * math.sin(a), z, .09, HN, 2, (1.2, 1, .5), gloss=1) for a in (.3, 1.7, 3.0, 4.2, 5.4)]
def mirror(m, x=0, z=.12, r=.32, y=0): m.cyl(x, y, z + r, r, .05, 'gold', 30, rot=(math.pi / 2, 0, 0), gloss=.8, bev=.01); m.cyl(x, y - .035, z + r, r * .84, .02, '#cdeeff', 30, rot=(math.pi / 2, 0, 0), gloss=1, emit=.15); m.box(x + r * .15, y - .06, z + r, r * .16, .01, r * .9, 'white', .004, (0, .6, 0), emit=.3)
def ballz(m, pts, c, e=0, y=-.1): [m.ball(x, y, z, r, c, 2, emit=e) for x, z, r in pts]
# --- the Hive
@n3('pot')
def _(m): m.cyl(0, 0, .02, .27, .42, 'roof', 22, .31, bev=.03); m.cyl(0, 0, .44, .33, .07, 'roof2', 22, bev=.02); m.cyl(0, 0, .5, .27, .03, HN, 22, gloss=1); m.ball(-.12, -.3, .4, .09, HN, 2, (1, .5, 2.0), gloss=1); m.ball(.1, -.31, .36, .06, HN, 2, (1, .5, 1.8), gloss=1); m.cyl(.1, 0, .5, .03, .5, 'wood', 8, rot=(0, .35, 0)); [m.cyl(.1 + math.sin(.35) * z, 0, .5 + math.cos(.35) * z, .1, .035, 'wood2', 12, rot=(0, .35, 0)) for z in (.44, .5, .56)]
@n3('drone')
def _(m): [(bee_(m, x, y, z, s, -.6), m.cyl(x + .1 * s, y - .02, z + .05 * s, .08 * s, .05 * s, 'steel2', 10, gloss=.7)) for x, y, z, s in ((0, -.15, .42, 1.7), (-.42, .1, .72, 1.1), (.42, .1, .14, 1.1))]
@n3('scat')
def _(m): m.ball(0, .1, .45, .12, G, 2, emit=.6); [bee_(m, .42 * math.cos(a), -.1, .45 + .4 * math.sin(a), .85, -.4) for a in [k * math.tau / 7 + .2 for k in range(7)]]
@n3('waggle')
def _(m): [m.ball(.36 * math.sin(t), 0, .45 + .3 * math.sin(2 * t), .025, 'white', 1, emit=.5) for t in [k * math.tau / 30 for k in range(30)]]; bee_(m, .0, -.15, .46, 1.7, -.5); [m.tube([(x, -.15, .78), (x + .05 * a, -.15, .86), (x, -.15, .94)], .016, G, 5, .5) for x, a in ((-.24, -1), (.26, 1))]
@n3('dive')
def _(m):
    with m.push(.05, -.1, .5, 0, 2.0, 0, .9): bee_(m, 0, 0, 0, 1, 0)
    [m.box(x, 0, z, .025, .02, .3, 'white', .008, (0, .68, 0), emit=.4) for x, z in ((-.42, .55), (-.3, .72), (-.5, .36))]; star(m, .42, .1, .16, '#ff6a4a', -.15)
@n3('jelly')
def _(m): m.cyl(0, 0, .02, .24, .34, '#e9f6ff', 20, .22, gloss=1); m.cyl(0, 0, .04, .2, .26, '#fff3c4', 20, gloss=1, emit=.35); m.cyl(0, 0, .36, .25, .06, 'gold', 20, gloss=.8); m.cyl(0, 0, .46, .17, .08, 'gold', 14, .2, gloss=.9); [m.cyl(.185 * math.cos(a), .185 * math.sin(a), .53, .045, .15, 'gold', 4, 0, gloss=.9) for a in [k * math.tau / 6 for k in range(6)]]; [star(m, x, z, r, 'white', -.25) for x, z, r in ((-.4, .6, .07), (.4, .4, .08), (.36, .8, .05))]
# --- Storm, Tide, Furnace, Winter
@n3('wire')
def _(m): [m.cyl(x, 0, 0, .03, .8, 'wood2', 8) for x in (-.42, .42)]; [m.box(x, 0, .68, .28, .05, .05, 'wood', .01) for x in (-.42, .42)]; [m.tube([(-.42 + dx, 0, .72), (0, 0, .56 - dx * .2), (.42 + dx, 0, .72)], .014, 'dark', 6) for dx in (-.1, .1)]; [bolt(m, x, z, s, -.1) for x, z, s in ((-.2, .55, .3), (.08, .42, .4), (.3, .62, .26))]
@n3('thun')
def _(m): cloud(m, 0, .1, .62, 1.05, '#4a5070'); cloud(m, .02, .2, .88, .8, '#69719a', 3); cloud(m, -.05, .25, 1.06, .5, '#8c95bd', 5); [bolt(m, x, .2, .55, -.15) for x in (-.32, 0, .32)]
@n3('spring')
def _(m): mini(m, A['house'], 0, .1, -.05, .8); m.cyl(0, 0, -.06, .52, .12, '#4aa8e8', 26, gloss=.9); m.tube([(.38 * math.cos(a) * (1 - k / 26), -.2 + .2 * math.sin(a), .09) for k, a in [(k, k * .5) for k in range(20)]], .03, 'white', 6)
@n3('pool')
def _(m): m.push(0, 0, .3, 0, 1, .7); [m.tube([((.5 - t * .42) * math.cos(q + t * 5), (.5 - t * .42) * math.sin(q + t * 5), -t * .35) for t in [k / 18 for k in range(19)]], [.07 - .045 * k / 18 for k in range(19)], c, 8, gloss=.8) for q, c in ((0, '#7cc8f0'), (2.1, '#4aa8e8'), (4.2, 'white'))]; m.pop(); mini(m, A['hut'], .28, -.2, .4, .3, .4, .3, .5)
@n3('deep')
def _(m): m.box(0, .1, .35, 1.1, .5, .5, '#2f7fc0', .1, gloss=.9); m.box(0, .1, -.05, 1.1, .5, .42, '#1f5a94', .06, gloss=.9); mini(m, A['church'], -.1, -.22, .0, .5, 0, 0, .15); [m.ball(x, -.25, z, r, '#bfe6ff', 2, gloss=1) for x, z, r in ((.2, .45, .05), (.28, .6, .035), (.14, .68, .03), (-.35, .5, .04))]
@n3('seep')
def _(m): m.push(0, 0, .3, 0, 1, .8); [m.ball(x, y, 0, r, 'tar', 3, (1, 1, .2), gloss=1) for x, y, r in ((0, 0, .26), (.35, .1, .16), (-.34, -.05, .17), (.05, .34, .15), (-.02, -.35, .15), (.3, -.28, .1))]; m.pop(); [arrow(m, x, z, a, .6, '#a9a0c0', -.35) for x, z, a in ((.5, .42, 1.3), (-.5, .3, -1.6), (.05, .74, 0), (0, -.06, math.pi))]
@n3('kiln')
def _(m): m.cyl(0, .05, 0, .42, .4, 'brick', 18, .4, bev=.02); m.ball(0, .05, .4, .4, 'brick2' if 'brick2' in C else 'brick', 3, (1, 1, .8)); m.cyl(0, .05, .68, .1, .18, 'stone2', 12); m.ball(0, -.3, .2, .2, 'dark', 3, (1, .4, 1.1)); flame(m, 0, -.33, .06, .42)
@n3('nova')
def _(m): m.push(0, 0, .05, 0, 1, .4); m.ball(0, 0, 0, .55, 'tar', 3, (1, 1, .12), gloss=1); m.pop(); [flame(m, x, y, z, s) for x, y, z, s in ((0, -.1, .1, .95), (-.36, .05, .06, .6), (.36, .05, .06, .6), (-.18, -.25, .04, .4), (.2, -.25, .04, .4))]
@n3('deepf')
def _(m): [m.box(x, y, 0, .3, .3, h, c, .03, gloss=1, emit=.1) for x, y, h, c in ((0, 0, .34, '#8fd3ee'), (-.33, .05, .2, '#b8e6f8'), (.33, .05, .2, '#b8e6f8'), (0, .3, .24, '#b8e6f8'), (0, -.32, .14, '#d8f3ff'))]; flake(m, 0, -.1, .66, .24, 'white')
@n3('snap')
def _(m): m.ball(0, 0, .42, .34, '#a9def5', 1, gloss=1, emit=.1); m.tube([(-.3, -.33, .62), (-.1, -.36, .5), (-.02, -.37, .32), (.2, -.33, .22)], .02, 'white', 5, .5); m.tube([(-.1, -.36, .5), (.12, -.35, .62)], .016, 'white', 5, .5); [m.cyl(x, y, z, .06, .14, '#d8f3ff', 4, 0, rot=(a, b, 0), gloss=1) for x, y, z, a, b in ((-.5, -.1, .7, .4, -1), (.5, -.1, .62, .3, 1), (.46, -.1, .16, 2, 1), (-.46, -.1, .14, 2, -1), (.05, -.1, .9, 0, .2))]
# --- Trickster, Gale, Beast, Void
@n3('swap')
def _(m): [m.box(x, y, .12, .34, .03, .5, c, .03, (0, a, 0)) for x, y, a, c in ((-.24, .05, -.35, PU), (.02, 0, 0, '#fff8e6'), (.28, .05, .35, PK))]; star(m, .02, .4, .11, G, -.04); m.tube([(.42 * math.cos(t), -.1, .42 + .46 * math.sin(t)) for t in [.5 + k * .2 for k in range(11)]], .03, 'white', 7); m.cyl(-.42, -.1, .5, .09, .14, 'white', 6, 0, rot=(0, math.pi, 0))
@n3('dice')
def _(m):
    for x, z, a, c, d in ((-.22, .3, .4, 'white', 'dark'), (.24, .48, -.5, PU, 'white')):
        with m.push(x, 0, z, a, 1, .5, .3): m.box(0, 0, -.18, .36, .36, .36, c, .06); [m.ball(px, -.185, pz, .035, d, 1, (1, .4, 1)) for px, pz in ((-.09, -.09), (.09, .09), (0, 0), (-.09, .09), (.09, -.09))]; [m.ball(px, py, .185, .035, d, 1, (1, 1, .4)) for px, py in ((-.09, -.09), (.09, .09), (0, 0))]
@n3('lull')
def _(m): m.ball(0, 0, .45, .3, 'white', 3, (1.35, .6, .85)); m.ball(0, -.16, .45, .17, '#4aa8e8', 3, (1, .5, 1), gloss=.9); m.ball(0, -.24, .45, .085, 'dark', 2, (1, .5, 1)); m.ball(-.06, -.28, .52, .03, 'white', 1); [m.tube([((.5 + t * .12) * math.cos(q + t * 2.4), .05, .45 + (.36 + t * .1) * math.sin(q + t * 2.4)) for t in [k / 10 for k in range(11)]], [.05 - .004 * k for k in range(11)], '#c9dcee', 7) for q in (0, 2.1, 4.2)]
@n3('kite')
def _(m): [mini(m, A[k], x, y, z, .42, rz, rx, ry) for k, x, y, z, rz, rx, ry in (('hut', -.05, -.1, .02, .3, 0, .2), ('hut2', .12, 0, .28, 1.2, .3, -.5), ('barn', -.1, .05, .5, .5, -.2, .7), ('house', .42, .05, .7, .4, .2, .9), ('hut', -.48, .05, .72, .2, .1, -.8))]; [m.tube([(x, -.1, z), (x * .8, -.1, z - .12), (x * .55, -.1, z - .2)], .018, 'white', 5) for x, z in ((-.5, 1.0), (.55, 1.05))]
@n3('jet')
def _(m): [m.tube([(-.6 + 1.1 * t, 0, z + .03 * math.sin(t * 9)) for t in [k / 14 for k in range(15)]], [.02 + .05 * math.sin(math.pi * min(1, k / 12)) for k in range(15)], c, 8) for z, c in ((.14, '#c9dcee'), (.36, 'white'), (.58, '#c9dcee'), (.8, 'white'))]; [m.cyl(.44, 0, z, .11, .2, c, 12, 0, rot=(0, math.pi / 2, 0)) for z, c in ((.36, 'white'), (.8, 'white'))]
@n3('grow')
def _(m): mini(m, lambda q: more2.kaiju(q), -.36, .05, 0, .42); mini(m, lambda q: more2.kaiju(q), .16, 0, 0, .86); arrow(m, -.2, .72, .4, .9, G)
@n3('roar')
def _(m): m.push(-.3, .05, -.35, .9, 1.25); more2.kaiju(m, .14); m.pop(); [m.ring(.18 + k * .15, -.1, .68, .1 + k * .1, .02, G, 26, 6, (0, math.pi / 2 - .3, 0), emit=.5) for k in range(3)]
@n3('leap')
def _(m): m.push(.05, 0, .32, .4, .82, 0, .25); more2.kaiju(m, .05); m.pop(); mini(m, A['hut'], .1, .0, -.12, .5); m.tube([(-.6, .1, 0), (-.5, .1, .4), (-.3, .1, .62)], [.02, .03, .015], 'white', 6)
@n3('ramp')
def _(m): m.push(-.1, .05, .02, .9, .78); more2.kaiju(m, .1); m.pop(); [mini(m, A['rubble1'], x, y, 0, .5) for x, y in ((.38, -.1), (-.42, -.15), (.1, -.3))]; [m.ball(x, -.2, z, r, '#d8c8a8', 2, jig=.05) for x, z, r in ((-.5, .12, .1), (.5, .2, .09), (-.4, .3, .06))]
@n3('crush')
def _(m): hole(m, 0, .45, .2); [arrow(m, .5 * math.cos(a), .45 + .46 * math.sin(a), -a - math.pi / 2, .7, PU) for a in (.6, 2.4, 3.9, 5.5)]
@n3('horizon')
def _(m): hole(m, 0, .45, .16); [m.ring(0, 0, .45, r, .014, c, 48, 6, (.42, .22, 0), emit=.6) for r, c in ((.42, '#ff9ad0'), (.52, PU), (.62, '#7a5ad0'))]
@n3('flip')
def _(m): mini(m, A['house'], 0, 0, .86, .8, 0, math.pi, 0); [m.cyl(x, -.1, z, .06, .14, PU, 4, 0, emit=.5) for x, z in ((-.42, .1), (.42, .16), (-.36, .4), (.4, .46))]
@n3('moon')
def _(m): m.ball(.05, 0, .58, .34, '#d8d3e6', 3, jig=.015); [m.ball(x, y, z, r, '#b3abc9', 2, (1, .4, 1)) for x, y, z, r in ((-.08, -.29, .66, .08), (.16, -.29, .5, .06), (.02, -.31, .44, .04), (.2, -.24, .74, .05))]; mini(m, A['hut'], .05, -.05, -.08, .42); [m.box(x, .1, z, .03, .02, .28, PU, .008, (0, -.3, 0), emit=.5) for x, z in ((-.42, .7), (.5, .8), (-.3, .95))]
# --- Choir, Grave, Mountain
@n3('echo')
def _(m): [(m.ball(-.24 + k * .27, .1 * k, .18 + k * .08, .11 - k * .02, c, 2, (1.2, .7, .85)), m.box(-.15 + k * .25, .1 * k, .2 + k * .08, .035, .04, .46 - k * .08, c, .008)) for k, c in enumerate((PK, '#f59ab0', '#fbc8d4'))]; rings(m, -.2, .22, (.24,), G)
@n3('high')
def _(m): m.cyl(0, 0, .1, .16, .34, '#dff4ff', 18, .2, gloss=1); m.cyl(0, 0, -.1, .02, .2, '#dff4ff', 8, gloss=1); m.cyl(0, 0, -.12, .15, .02, '#dff4ff', 18, gloss=1); m.tube([(-.12, -.2, .42), (.0, -.2, .3), (-.06, -.2, .2)], .014, 'dark', 4); [m.box(x, -.1, z, .06, .02, .09, '#dff4ff', .004, (0, a, 0), gloss=1) for x, z, a in ((-.3, .56, .5), (.32, .6, -.6), (.12, .72, .2))]; [m.tube([(x + .03 * math.sin(k), 0, .78 + k * .0 + dz) for k, dz in ((0, 0), (1, .08), (2, .16), (3, .24))], .016, PK, 5) for x in (-.2, 0, .2)]
@n3('bass')
def _(m): m.cyl(0, .1, .12, .42, .4, '#b9432f', 30, bev=.02); [m.cyl(0, .1, z, .44, .05, 'gold', 30, gloss=.8) for z in (.1, .5)]; m.ball(0, .1, .55, .4, '#fff3dc', 3, (1, 1, .1)); [m.tube([(.43 * math.cos(a), .1 + .43 * math.sin(a), .15), (.43 * math.cos(a + .25), .1 + .43 * math.sin(a + .25), .5)], .015, 'white', 5) for a in [k * math.tau / 12 for k in range(12)]]; m.tube([(.1, 0, .66), (.5, -.1, 1.0)], .03, 'wood2', 8); m.ball(.08, 0, .66, .09, '#fff3dc', 2); [m.ring(0, .1, .62 + k * .1, .3 + k * .12, .016, PK, 34, 6, emit=.4) for k in range(3)]
@n3('split')
def _(m): mini(m, A['ghost'], -.26, 0, .05, 1.5, .25); mini(m, A['ghost'], .28, 0, .05, 1.5, -.25); [m.box(0, -.1, z, .03, .02, .1, TE, .005, emit=.8) for z in (.1, .28, .46, .64)]
@n3('reap')
def _(m): m.cyl(.18, 0, -.02, .03, .98, 'wood2', 8, rot=(0, -.25, 0)); m.tube([(-.04, 0, .92), (-.3, 0, .9), (-.48, 0, .72), (-.54, 0, .5)], [.075, .08, .05, .004], 'steel', 6, gloss=.7); mini(m, A['ghost'], .34, -.1, .3, .7, -.3)
@n3('bane')
def _(m): ground(m, .5, '#6b5a48'); mini(m, A['rubble1'], -.12, -.1, .02, .7); [m.tube([(x, y, .02), (x + .05, y, .25), (x - .04, y, .44), (x + .05, y, .62)], [.04, .045, .03, .004], TE, 6, .5) for x, y in ((-.3, 0), (.02, .1), (.32, -.05))]
@n3('army')
def _(m): [mini(m, A['ghost'], x, y, z, s) for x, y, z, s in ((-.42, .15, .24, .85), (0, .2, .32, .85), (.42, .15, .24, .85), (-.22, -.1, 0, 1.0), (.22, -.1, 0, 1.0))]
@n3('fume')
def _(m): mini(m, A['volcano'], -.12, .1, 0, .62); m.tube([(-.1, -.15, .4), (.05, -.3, .22), (.3, -.32, .1), (.6, -.25, .04)], [.06, .07, .08, .07], '#ff6a1e', 9, .8); m.ball(.62, -.24, .05, .1, '#ffb02e', 2, (1.2, 1, .6), emit=.9)
@n3('heave')
def _(m): m.box(0, 0, 0, .48, .44, .5, '#b9834f', .04); m.box(0, 0, .5, .5, .46, .07, 'grassT', .02); mini(m, A['hut'], 0, 0, .56, .42, .2, 0, .15); [m.box(x, .02, 0, .3, .4, .14, '#8fc25c', .03) for x in (-.44, .44)]; [arrow(m, x, .5, 0, .8, 'white', -.3) for x in (-.4, .4)]
@n3('bomb')
def _(m): mini(m, A['volcano'], 0, .1, -.05, .6); [(m.ball(x, -.1, z, r, 'rock2', 2, jig=.12), m.ball(x, -.14, z, r * .8, '#ff6a1e', 1, emit=.9), m.tube([(x, -.05, z), (x * .7, 0, z - .12), (x * .4, .05, z - .3)], [r * .6, r * .35, .004], '#ffb02e', 6, .7)) for x, z, r in ((-.42, .74, .1), (.44, .8, .11), (.04, .98, .12))]
@n3('pyro')
def _(m): mini(m, A['volcano'], 0, .15, 0, .6); [m.ball(x, y, z, r, c, 2, jig=.05, emit=e) for x, y, z, r, c, e in ((-.3, -.1, .2, .18, '#ff8a2e', .6), (.3, -.1, .2, .18, '#ff8a2e', .6), (0, -.25, .14, .2, '#ffb02e', .7), (-.46, 0, .12, .14, '#ff5a1e', .6), (.46, 0, .12, .14, '#ff5a1e', .6), (-.14, .1, .72, .16, '#6a5a5a', 0), (.12, .1, .78, .18, '#7a6a6a', 0))]
# --- the Collector
@n3('bill')
def _(m): paper(m, 0, .02, .54, .8, 0, .08); m.box(.06, -.03, .1, .24, .012, .09, 'red', .004, (0, .08, 0)); coin(m, -.32, .16, .13, -.1)
@n3('loan')
def _(m): m.ball(0, 0, .28, .28, '#a8845a', 3, (1, .9, .95), .02); m.cyl(0, 0, .5, .1, .12, '#8a6a44', 12, .17); m.ring(0, 0, .52, .1, .025, 'red', 16, 6); m.ball(0, -.27, .28, .11, 'gold', 3, (1, .3, 1), gloss=.8); coin(m, .38, .1, .1, -.1); coin(m, -.38, .08, .09, -.1, -.3)
@n3('dun')
def _(m): m.cyl(0, 0, 0, .3, .3, 'gold', 20, .25, gloss=.8); m.ball(0, 0, .3, .25, 'gold', 3, (1, 1, .7), gloss=.8); m.ball(0, 0, .5, .05, 'gold2', 1); m.cyl(0, 0, -.05, .36, .06, 'wood', 20); [coin(m, x, z, .1, -.1, t) for x, z, t in ((-.42, .62, .5), (.4, .7, -.4), (.05, .82, .2), (-.46, .28, .2))]
@n3('share')
def _(m): [mini(m, A[k], x, .1, 0, .46) for k, x in (('hut', -.38), ('hut2', .38))]; [m.ring(-.24 + k * .12, -.12, .42, .075, .022, 'gold', 14, 6, (math.pi / 2 if k % 2 else .3, 0, 0), gloss=.8) for k in range(5)]
@n3('tax')
def _(m): m.cyl(0, 0, .05, .3, .5, 'dark', 26, .26); m.cyl(0, 0, .02, .46, .05, 'dark', 26); m.cyl(0, 0, .1, .31, .08, 'red', 26); [coin(m, x, z, r, y, t) for x, y, z, r, t in ((0, -.1, .66, .14, .2), (-.22, 0, .6, .11, .6), (.22, 0, .62, .12, -.5))]
@n3('rate')
def _(m): [m.cyl(x, 0, 0, .1, .05 + h, 'gold', 16, gloss=.8, bev=.01) for x, h in ((-.36, .1), (-.12, .22), (.12, .4))]; m.tube([(-.45, -.2, .3), (-.15, -.2, .46), (.1, -.2, .66), (.36, -.2, .92)], .035, 'red', 7); m.cyl(.36, -.2, .9, .1, .16, 'red', 4, 0, rot=(0, .7, 0))
@n3('bailiff')
def _(m): m.cyl(0, .1, .42, .1, .5, 'wood', 14, rot=(0, math.pi / 2, 0)) if False else None; m.box(-.16, 0, .5, .44, .24, .24, 'wood', .05, (0, .5, 0)); [m.box(-.16 + dx, 0, .5 + dz, .06, .27, .27, 'gold', .01, (0, .5, 0), gloss=.8) for dx, dz in ((-.16, .09), (.16, -.09))]; m.cyl(-.08, 0, .52, .035, .62, 'wood2', 10, rot=(0, 2.1, 0)); m.cyl(-.12, 0, .02, .28, .08, 'wood2', 22, bev=.02)
@n3('crash')
def _(m): [m.box(-.36 + k * .24, .05, 0, .17, .16, h, c, .02) for k, (h, c) in enumerate(((.8, 'green'), (.58, 'gold'), (.36, 'orange' if 'orange' in C else '#ff8a3a'), (.16, 'red')))]; m.tube([(-.5, -.15, .95), (-.2, -.15, .66), (-.08, -.15, .74), (.18, -.15, .36), (.5, -.15, .1)], .035, 'red', 7); m.cyl(.48, -.15, .14, .1, .16, 'red', 4, 0, rot=(0, 2.3, 0))
# --- the Architect
@n3('spire')
def _(m): mini(m, A['spire'], 0, 0, -.02, .72); arrow(m, -.36, .4, 0, .9, G); arrow(m, .36, .4, 0, .9, G)
@n3('shove')
def _(m): mini(m, A['spire'], .1, .05, 0, .7, 0, 0, .55); m.box(-.5, -.05, .34, .3, .16, .16, 'skin', .05); [m.tube([(-.38, -.05 + y, .44 - k * .05), (-.24, -.05 + y, .45 - k * .05)], .032, 'skin', 7) for k, y in enumerate((0, 0, 0))]; m.box(-.64, -.05, .33, .16, .2, .2, 'blue', .03)
@n3('row')
def _(m): [mini(m, A['spire'], -.42 + k * .28, .2 - k * .13, 0, .55 - k * .02) for k in range(4)]
@n3('floor')
def _(m): mini(m, A['house'], 0, .05, 0, .55); mini(m, A['house2'], 0, .05, .42, .55); arrow(m, .46, .45, 0, 1, G)
@n3('plan')
def _(m): m.box(0, 0, .02, .95, .03, .72, 'blue', .02, (0, -.05, 0)); [m.box(x, -.02, z, w, .01, h, 'white', 0, (0, -.05, 0)) for x, z, w, h in ((-.25, .12, .16, .44), (0, .12, .16, .3), (.25, .12, .16, .5), (0, .08, .8, .02))]; m.box(.34, -.06, .5, .05, .03, .42, G, .01, (0, .8, 0))
@n3('wreckb')
def _(m): m.tube([(-.1, 0, 1.05), (-.02, 0, .8), (.02, 0, .62)], .02, 'steel2', 6); m.ball(.04, 0, .4, .24, '#4a4552', 3, gloss=.6); mini(m, A['spire'], .5, .05, 0, .5, 0, 0, .5); star(m, .3, .46, .1, G, -.25)
@n3('shaky')
def _(m): mini(m, A['spire'], 0, .05, 0, .72, 0, 0, .08); m.tube([(-.08, -.12, .62), (.04, -.13, .48), (-.05, -.14, .34), (.06, -.15, .16)], .016, 'dark', 4); [m.tube([(a * .34, 0, .5), (a * .42, 0, .6), (a * .34, 0, .7), (a * .42, 0, .8)], .018, 'white', 5) for a in (-1, 1)]; [m.box(x, -.2, 0, .09, .08, .07, 'stone', .01, (x, 0, x)) for x in (-.3, .28, .1)]
@n3('domino')
def _(m): [m.box(-.45 + k * .22, 0, 0, .07, .3, .52, c, .02, (0, .85 - k * .2, 0)) for k, c in enumerate(('white', PK, 'white', PK, 'white'))]
# --- the Mirror
@n3('glint')
def _(m): mirror(m, 0, .1, .34); star(m, .14, .66, .18, 'white', -.12)
@n3('shard')
def _(m): [flat(m, p, -.02 * k, .04, '#cdeeff', .15, 1) for k, p in enumerate((((-.1, .2), (.08, .9), (.2, .3)), ((-.5, .1), (-.16, .62), (-.12, .1)), ((.26, .05), (.3, .6), (.55, .2)), ((-.32, .66), (-.2, 1.0), (-.06, .72)), ((-.06, -.05), (.12, .16), (.22, -.04))))]
@n3('refl')
def _(m): mini(m, A['hut'], 0, 0, .44, .66); mini(m, A['hut'], 0, 0, .38, .66, 0, math.pi, 0); m.box(0, 0, .4, 1.0, .55, .03, '#8fd3ee', .01, gloss=1, emit=.15)
@n3('ray')
def _(m): m.ball(-.42, .05, .84, .17, G, 3, emit=.8); [m.cyl(-.42 + .23 * math.cos(a), .05, .84 + .23 * math.sin(a), .03, .09, G, 4, 0, rot=(0, math.pi / 2 - a, 0), emit=.8) for a in [k * math.tau / 8 for k in range(8)]]; m.tube([(-.32, -.02, .74), (.06, -.1, .32)], .05, '#fff3a8', 8, .9); m.tube([(.06, -.1, .32), (.5, -.02, .76)], .05, '#fff3a8', 8, .9); m.box(.06, -.05, .2, .5, .3, .05, '#cdeeff', .01, gloss=1)
@n3('kal')
def _(m): [flat(m, [(0, 0), (.42 * math.cos(a), .42 * math.sin(a)), (.42 * math.cos(a + math.tau / 8), .42 * math.sin(a + math.tau / 8))], 0, .05, c, .2, .6, 0, .45) for a, c in [(k * math.tau / 8, (PK, G, '#4aa8e8', PU)[k % 4]) for k in range(8)]]; m.ring(0, 0, .45, .43, .035, 'gold', 36, 8, (math.pi / 2, 0, 0), gloss=.8); star(m, 0, .45, .14, 'white', -.06)
@n3('fold')
def _(m): [m.box(a * .26, 0, .06, .52, .03, .6, c, .01, (0, 0, a * .5)) for a, c in ((-1, '#8fc25c'), (1, '#a9d87a'))]; [mini(m, A['hut'], a * .3, -.1, .24, .3, 0, 0, 0) for a in (-1, 1)]; m.tube([(.36 * math.cos(t), -.15, .72 + .22 * math.sin(t)) for t in [.3 + k * .25 for k in range(11)]], .025, 'white', 6)
@n3('burnm')
def _(m): m.ring(-.05, 0, .62, .26, .04, 'gold', 30, 8, (math.pi / 2, 0, 0), gloss=.8); m.cyl(-.05, .01, .62, .25, .03, '#dff4ff', 30, rot=(math.pi / 2, 0, 0), gloss=1); m.cyl(.16, 0, .36, .04, .34, 'wood', 10, rot=(0, 2.4, 0)) if False else m.tube([(.13, 0, .42), (.42, 0, .14)], .045, 'wood', 9); flame(m, -.28, -.05, .0, .42); m.tube([(-.1, -.05, .5), (-.26, -.05, .26)], [.1, .02], '#fff3a8', 8, .8)
@n3('seven')
def _(m): mirror(m, 0, .08, .38); [m.tube([(0, -.09, .46), (.3 * math.cos(a), -.09, .46 + .3 * math.sin(a))], .012, 'dark', 4) for a in (.3, 1.2, 2.2, 3.1, 4.1, 5.2)]; m.ball(0, -.1, .46, .04, 'dark', 1)
# ---------------- blessings
@n3('q_jump')
def _(m): [(m.ball(-.4 + k * .27, 0, .16 + (k % 2) * .34, .07, 'cyan', 2, emit=.8)) for k in range(4)]; [m.tube([(-.4 + k * .27, 0, .16 + (k % 2) * .34), (-.27 + k * .27, 0, .36 + .08 * (k % 2)), (-.13 + k * .27, 0, .16 + ((k + 1) % 2) * .34)], .025, G, 5, .7) for k in range(3)]
@n3('q_front')
def _(m): [cloud(m, x, y, z, s, c, k) for k, (x, y, z, s, c) in enumerate(((-.2, .1, .72, .7, '#59607c'), (.25, .05, .62, .7, '#6a7294')))]; [m.ball(x, -.1, z, .035, 'cyan', 1, emit=1) for x, z in ((-.4, .3), (-.1, .2), (.2, .32), (.42, .16), (0, .42), (-.28, .08))]
@n3('q_rods')
def _(m): m.tube([(0, 0, 0), (0, 0, .4), (.12, 0, .6), (.4, 0, .62)], .035, 'steel2', 8, gloss=.7); m.box(0, 0, -.05, .4, .3, .07, 'stone', .02); bolt(m, .02, .82, .5, -.1)
@n3('q_brine')
def _(m): m.cyl(0, 0, .02, .26, .45, '#bfe6ff', 20, .3, gloss=1); m.cyl(0, 0, .04, .24, .3, '#4aa8e8', 20, .27, gloss=1); [m.box(x, -.1, z, .06, .06, .06, 'white', .01, (z, x, 0)) for x, z in ((-.1, .7), (.1, .8), (0, .62), (.16, .62), (-.2, .84))]
@n3('q_spout_')
def _(m): m.box(0, 0, 0, .9, .5, .3, '#4aa8e8', .05, gloss=.9); mini(m, A['hut'], -.18, 0, .16, .4); arrow(m, .28, .6, 0, 1.1, 'white')
@n3('q_wreck')
def _(m): mini(m, A['hut'], 0, 0, .1, .6, .3, .4, .5); [m.tube([(r * math.cos(t), r * .6 * math.sin(t), .05) for t in [k * math.tau / 20 for k in range(21)]], .03, c, 6) for r, c in ((.4, '#4aa8e8'), (.55, '#8fd4f7'))]
@n3('q_pitch')
def _(m): m.box(0, 0, -.02, .42, .9, .06, 'tar', .02, (0, 0, .3), gloss=1); [m.box(.25 * math.sin(-.3) * k, .28 * k, .05, .05, .16, .01, G, 0, (0, 0, .3)) for k in (-1, 0, 1)]; mini(m, A['depot'], .3, .1, 0, .4); [drop(m, x, -.2, z, 1.2, '#1a1522') for x, z in ((-.3, .4), (-.15, .6), (-.38, .7))]
@n3('q_blast')
def _(m): star(m, 0, .45, .42, '#ff5a1e', .05); star(m, 0, .45, .28, '#ffb02e', -.04); m.ball(0, -.1, .45, .12, '#fff1a8', 2, emit=1)
@n3('q_cinder')
def _(m): m.box(0, 0, .02, .7, .35, .3, 'brick', .03); [flame(m, x, -.05, .3, s) for x, s in ((-.22, .5), (.05, .62), (.28, .44))]
@n3('q_bitter')
def _(m): m.cyl(0, 0, .1, .05, .7, 'white', 14, gloss=1); m.ball(0, 0, .1, .12, '#4aa8e8', 3, gloss=1); m.cyl(0, -.03, .16, .035, .16, '#4aa8e8', 12); [flake(m, x, -.1, z, r) for x, z, r in ((-.32, .6, .14), (.32, .36, .12))]
@n3('q_first_')
def _(m): m.ball(0, .1, -.02, .5, 'white', 3, (1, .7, .3)); mini(m, A['tree2'], .05, .05, .1, .8); [flake(m, x, -.15, z, r) for x, z, r in ((-.36, .66, .1), (.36, .74, .09), (-.4, .34, .08))]
@n3('q_black')
def _(m): m.push(0, 0, .25, 0, 1, .5); m.ball(0, 0, 0, .52, '#27435e', 3, (1, 1, .1), gloss=1); m.pop(); m.tube([(-.3, -.35, .2), (-.05, -.35, .3), (.05, -.35, .18), (.32, -.35, .28)], .014, '#bfeaff', 4, .5); [m.cyl(x, 0, .2, .05, h, '#4a7ba6', 5, 0, gloss=1) for x, h in ((-.2, .4), (.05, .55), (.28, .34))]
@n3('q_pock')
def _(m): m.box(0, 0, .1, .42, .03, .62, '#fff8e6', .04); star(m, 0, .42, .17, G, -.04); m.box(0, .02, .07, .46, .02, .68, 'gold', .04, gloss=.8)
@n3('q_luck')
def _(m): [m.ball(.17 * math.cos(a), 0, .56 + .17 * math.sin(a), .14, 'green', 2, (1, .4, 1)) for a in (.78, 2.35, 3.93, 5.5)]; m.tube([(0, .02, .5), (.05, .02, .25), (0, .02, 0)], .025, 'green2', 6)
@n3('q_aces')
def _(m): [(m.box(x, y, .1, .38, .03, .58, '#fff8e6', .04, (0, a, 0)), m.ball(x + a * .3, y - .04, .42, .09, c, 2, (1, .3, 1.1)), m.cyl(x + a * .3, y - .04, .22 + .06, .085, .13, c, 4, .0, rot=(math.pi, 0, math.pi / 4))) for x, y, a, c in ((-.16, .05, -.2, 'red'), (.16, 0, .2, 'dark'))]
@n3('q_stones')
def _(m): m.box(0, 0, -.02, 1.1, .5, .08, '#4aa8e8', .03, gloss=.9); [m.tube([(x0 + .3 * t, -.05, .1 + .3 * h * math.sin(math.pi * t)) for t in [k / 8 for k in range(9)]], .014, 'white', 5) for x0, h in ((-.5, 1.6), (-.2, 1.1), (.1, .7))]; mini(m, A['hut'], .42, -.05, .06, .3, .3, .2, .5); [m.ring(x, -.05, .07, .08, .012, 'white', 16, 5) for x in (-.2, .1)]
@n3('q_glide')
def _(m): mini(m, A['hut'], .1, 0, .4, .5, .3, .1, .4); [m.ball(a * .36 + .08, .1, .55, .2, 'white', 2, (1.3, .3, .6), rot=(0, a * -.5, 0)) for a in (-1, 1)]; [m.box(-.45, 0, z, .3, .02, .025, 'white', .006) for z in (.2, .34, .48)]
@n3('q_head')
def _(m): m.ball(-.25, .05, .5, .26, '#cfe2f2', 3); m.ball(-.04, -.1, .44, .09, '#cfe2f2', 2); m.ball(-.18, -.2, .58, .035, 'dark', 1); [m.tube([(.08, -.1, .44), (.3, -.1, .44 + dz * .5), (.6, -.1, .44 + dz)], [.03, .035, .005], 'white', 6) for dz in (.2, 0, -.2)]
@n3('q_apet')
def _(m): m.cyl(0, 0, .02, .42, .03, 'white', 28, .46); m.cyl(0, 0, .05, .3, .02, '#e8e2d4', 26); mini(m, A['house'], 0, 0, .06, .45); m.cyl(-.55, 0, .05, .02, .6, 'steel', 6, gloss=.7); [m.box(-.55 + dx, 0, .6, .015, .02, .16, 'steel', .003, gloss=.7) for dx in (-.05, 0, .05)]
@n3('q_legs')
def _(m): [(m.tube([(x, 0, .95), (x + .04, -.08, .5), (x, 0, .1)], [.13, .11, .09], BG, 10), m.ball(x, -.08, .06, .15, BG, 2, (1, 1.4, .5)), [m.cyl(x + q, -.28, .03, .025, .06, 'white', 5, 0, rot=(math.pi / 2, 0, 0)) for q in (-.07, 0, .07)]) for x in (-.2, .2)]
@n3('q_shock_')
def _(m): m.ball(0, 0, .3, .3, BG, 3, (1, 1.2, .6)); m.cyl(0, .05, .38, .2, .4, BG, 14, .18); [m.cyl(q, -.36, .2, .05, .14, 'white', 6, 0, rot=(math.pi / 2, 0, 0)) for q in (-.16, 0, .16)]; [m.ring(0, 0, .05, r, .02, 'white', 34, 6) for r in (.44, .56)]
@n3('q_tidal')
def _(m): [mini(m, A[k], x, 0, .15, .44, 0, 0, a) for k, x, a in (('hut', -.24, .35), ('hut2', .24, -.35))]; star(m, 0, .5, .16, G, -.25); [arrow(m, x, .1, a, .7, PU) for x, a in ((-.5, 1.57), (.5, -1.57))]
@n3('q_mass')
def _(m): hole(m, 0, .45, .27)
@n3('q_debris')
def _(m): hole(m, 0, .45, .13); [m.box(.42 * math.cos(a), -.05, .45 + .34 * math.sin(a), .1, .08, .08, c, .01, (a, a * 2, 0)) for a, c in [(k * math.tau / 7, ('roof', 'brick', 'cream', 'steel', 'wood', 'teal', 'gold')[k]) for k in range(7)]]
@n3('q_reson')
def _(m): [m.tube([(a * .13, 0, .85), (a * .13, 0, .42), (0, 0, .3)], .04, 'steel2', 8, gloss=.8) for a in (-1, 1)]; m.cyl(0, 0, 0, .04, .32, 'steel2', 8, gloss=.8); [m.tube([(a * (.24 + k * .1) , 0, .5), (a * (.3 + k * .1), 0, .66), (a * (.24 + k * .1), 0, .82)], .018, PK, 5, .4) for a in (-1, 1) for k in range(2)]
@n3('q_ovat')
def _(m): [(m.ball(a * .13, 0, .5, .16, 'skin', 2, (.7, .6, 1.2), rot=(0, a * -.3, 0)), m.cyl(a * .2, 0, .08, .1, .3, 'red', 12, rot=(0, a * -.25, 0))) for a in (-1, 1)]; [m.box(math.cos(a) * .36, -.1, .55 + math.sin(a) * .34, .13, .02, .03, G, .005, (0, -a, 0), emit=.4) for a in (.3, .9, 1.57, 2.24, 2.84)]
@n3('q_canon')
def _(m): [(m.ball(x - .06, 0, z, .09, c, 2, (1.2, .7, .85)), m.box(x + .02, 0, z, .03, .035, .36, c, .006)) for x, z, c in ((-.3, .12, PK), (0, .28, G), (.3, .44, PU))]
@n3('q_old')
def _(m): [(m.box(x, y, 0, .22, .07, .3, 'stone', .015), m.cyl(x, y + .035, .3, .11, .07, 'stone', 16, rot=(math.pi / 2, 0, 0))) for x, y in ((-.34, .1), (0, -.05), (.34, .1))]; m.ball(0, 0, -.06, .56, '#6b5a48', 3, (1, .6, .15))
@n3('q_linger')
def _(m): mini(m, A['ghost'], 0, 0, .1, 1.6); m.ring(0, 0, .12, .24, .03, 'steel2', 24, 7, gloss=.7); [m.ring(.26 + k * .09, 0, .08, .05, .016, 'steel2', 10, 5, (math.pi / 2 * (k % 2), 0, 0), gloss=.7) for k in range(3)]
@n3('q_rest')
def _(m): m.box(0, 0, .18, .3, .12, .3, '#bfeecf', .06, emit=.2); [m.tube([(-.13 + k * .09, 0, .44), (-.15 + k * .1, 0, .62 + (.05 if k in (1, 2) else 0)), (-.16 + k * .11, -.05, .74 + (.06 if k in (1, 2) else 0))], [.035, .03, .02], '#bfeecf', 7, .2) for k in range(4)]; m.tube([(.15, 0, .3), (.28, 0, .4), (.32, 0, .5)], [.04, .035, .022], '#bfeecf', 7, .2); flake(m, 0, -.12, .32, .1, 'white')
@n3('q_nectar')
def _(m): [([m.ball(x + .11 * math.cos(a), 0, z + .11 * math.sin(a), .075, c, 2, (1, .4, 1)) for a in [k * math.tau / 6 for k in range(6)]], m.ball(x, -.03, z, .07, HN, 2, (1, .6, 1)), m.tube([(x, .02, z - .1), (x * .8, .02, 0)], .018, 'green2', 5)) for x, z, c in ((-.28, .5, 'white'), (.05, .7, PK), (.34, .46, PU))]
@n3('q_comb')
def _(m): [m.cyl(x, 0, z, .15, .16, HN, 6, .15, rot=(math.pi / 2, 0, 0), gloss=.6) and None or m.cyl(x, -.13, z, .1, .06, '#b9741a', 6, rot=(math.pi / 2, 0, 0)) for x, z in ((0, .45), (.27, .45), (-.27, .45), (.135, .69), (-.135, .69), (.135, .21), (-.135, .21))]
@n3('q_scout')
def _(m): bee_(m, .05, -.05, .5, 2.2, -.5); [m.ball(-.6 + k * .1, 0, .2 + .03 * k, .018, 'white', 1, emit=.5) for k in range(4)]; m.cyl(.3, -.2, .55, .045, .16, 'dark', 10, .06, rot=(0, 1.3, 0))
@n3('q_basalt')
def _(m): m.poly([(-.6, -.3), (.6, -.3), (.6, .3), (-.6, .3)], -.02, .06, 'rock2'); m.tube([(-.6, 0, .06), (-.3, .1, .06), (0, -.06, .06), (.3, .08, .06), (.6, 0, .06)], .08, '#ff6a1e', 9, .8); m.tube([(-.5, 0, .1), (-.2, .05, .1), (.2, 0, .1), (.5, 0, .1)], .03, G, 6, .9)
@n3('q_twin')
def _(m): mini(m, A['volcano'], -.24, 0, 0, .5); mini(m, A['volcano'], .28, .1, 0, .42)
@n3('q_magma')
def _(m): m.ball(-.13, 0, .5, .2, '#ff5a1e', 3, emit=.7); m.ball(.13, 0, .5, .2, '#ff5a1e', 3, emit=.7); m.cyl(0, 0, .0 + .06, .3, .42, '#ff5a1e', 20, .3) if False else m.ball(0, 0, .3, .26, '#ff5a1e', 3, (.95, .8, 1.15), emit=.7); [m.ball(x, -.18, z, r, 'rock2', 1, (1, .4, 1), .1) for x, z, r in ((-.2, .56, .07), (.18, .4, .08), (0, .22, .06))]
@n3('q_usury')
def _(m): [coin(m, x, z, .12, y) for x, y, z in ((-.3, 0, .16), (0, .05, .16), (.3, 0, .16), (-.15, 0, .4), (.15, 0, .4), (0, -.03, .64))]
@n3('q_heirs')
def _(m): paper(m, 0, .1, .5, .7, 0, 0, 4); m.cyl(0, 0, .82, .06, .56, '#fff8e6', 12, rot=(0, math.pi / 2, 0)) if False else [m.cyl(-.27, 0, z, .05, .54, '#f0e2bd', 12, rot=(0, math.pi / 2, 0)) for z in (.1, .82)]; m.cyl(.14, -.04, .22, .08, .03, 'red', 14, rot=(math.pi / 2, 0, 0))
@n3('q_seize')
def _(m): m.box(0, 0, 0, .7, .42, .3, 'wood', .03); m.box(0, 0, .3, .72, .44, .18, '#a9743f', .08); [m.box(x, 0, 0, .06, .46, .49, 'gold', .03, gloss=.8) for x in (-.24, .24)]; m.box(0, -.23, .2, .14, .05, .16, 'gold', .02, gloss=.9); [coin(m, x, z, .09, -.05) for x, z in ((-.14, .58), (.1, .6), (.0, .72))]
@n3('q_found')
def _(m): [m.box(x, y, 0, .24, .24, .16, 'stone', .02) for x in (-.27, 0, .27) for y in (-.14, .14)]; mini(m, A['spire'], 0, .0, .16, .46)
@n3('q_marble')
def _(m): mini(m, A['spire'], 0, 0, 0, .72); coin(m, .34, .5, .14, -.2); coin(m, -.34, .3, .12, -.2); star(m, .2, .86, .08, 'white', -.2)
@n3('q_steep')
def _(m): flat(m, [(-.55, 0), (.55, 0), (-.55, .62)], 0, .4, '#b9834f'); [mini(m, A['spire'], x, -.05, z, .34, 0, 0, .5) for x, z in ((-.35, .5), (.05, .28))]
@n3('q_pairs')
def _(m): mini(m, A['house'], -.28, 0, .1, .46); mini(m, A['house'], .28, 0, .1, .46); m.box(0, 0, .0, .03, .5, .8, '#cdeeff', .01, gloss=1, emit=.2)
@n3('q_match')
def _(m): [(m.ball(a * .27, 0, .45, .17, c, 3, gloss=.5)) for a, c in ((-1, PK), (1, '#4aa8e8'))]; m.tube([(-.1, -.05, .45), (-.03, -.05, .52), (.03, -.05, .38), (.1, -.05, .45)], .022, 'white', 5, .6)
@n3('q_first4')
def _(m): [mirror(m, x, z, .16, y) for x, y, z in ((-.24, 0, .46), (.24, 0, .46), (-.24, 0, .06), (.24, 0, .06))]
# ---------------- the gods
more2.SK += ['#d9c08a', '#e8b88e', '#dff0ff']; more2.more.NC.update({16: '#c4a666', 17: '#cf9468', 18: '#c4dcf0'}); exec(more2.more.src, more2.more.FA.__dict__); head = more2.more.FA.head
@n3('g_debt')
def _(m): body(m, '#2f5a48', 'gold'); head(m, 16, brow='#3a3028', mouth=None, nose=1.1); m.tube([(-.13, -.3, .47), (0, -.32, .455), (.13, -.3, .48)], .014, '#6a3a2a', 5); m.cyl(0, .02, .78, .36, .035, '#22382f', 26); m.cyl(0, .02, .8, .24, .34, '#22382f', 26, .26); m.cyl(0, .02, .82, .245, .07, 'gold', 26, .25, gloss=.8); m.ring(.115, -.29, .6, .085, .013, 'gold', 20, 6, (math.pi / 2, 0, 0), gloss=.9); m.tube([(.2, -.27, .6), (.27, -.2, .4), (.24, -.2, .22)], .008, 'gold', 5); [m.box(-.44, -.18, .02 + k * .055, .24, .17, .045, c, .006, (0, 0, k * .15)) for k, c in enumerate(('red', '#fff8e6', 'blue', '#fff8e6'))]; [coin(m, .46, z, .1, -.15) for z in (.08, .2, .32)]
@n3('g_arch')
def _(m): body(m, '#3f6cb5', 'white'); head(m, 17, brow='#8a7a6a', mouth='smile'); beard(m, '#e8e2d4', .5) if False else m.cyl(0, -.2, .2, .1, .28, '#e8e2d4', 5, .19, rot=(.1, 0, 0)); m.ball(0, .04, .83, .29, G, 3, (1.05, 1.05, .6)); m.cyl(0, .0, .81, .33, .03, G, 26); m.box(0, .04, .96, .08, .46, .05, 'gold', .02); mini(m, A['spire'], .5, -.05, -.02, .56); m.tube([(-.42, -.2, 0), (-.52, -.2, .55)], .02, 'steel2', 6, gloss=.7); m.tube([(-.62, -.2, 0), (-.52, -.2, .55)], .02, 'steel2', 6, gloss=.7); m.ball(-.52, -.2, .56, .04, 'gold', 1)
@n3('g_mirr')
def _(m): body(m, '#8fb8d8', 'gold'); m.cyl(0, .02, .6, .36, .1, 'gold', 34, rot=(math.pi / 2, 0, 0), bev=.03, gloss=.8); m.ball(0, -.02, .6, .315, '#cdeeff', 4, (1, .26, 1), gloss=1, emit=.3); [(m.ball(a * .11, -.1, .64, .055, 'white', 2, (1, .5, 1.2)), m.ball(a * .11, -.13, .63, .03, 'dark', 1)) for a in (-1, 1)]; m.tube([(-.09, -.1, .49), (0, -.11, .465), (.09, -.1, .49)], .013, 'dark', 5); [m.cyl(.36 * math.cos(a), .02, .6 + .36 * math.sin(a), .05, .16, 'gold', 4, 0, rot=(0, math.pi / 2 - a, 0), gloss=.9) for a in [k * math.tau / 10 for k in range(10)]]; star(m, .17, .76, .07, 'white', -.13)
if __name__ == '__main__':
    bad = []
    for k, f in Z.items():
        try: m = Model(k); f(m); P, N, K = finish(m, 32, .3, False, .62); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e: bad.append(f'{k}: {type(e).__name__} {e}')
    print('BAD', bad); print(','.join(Z))
