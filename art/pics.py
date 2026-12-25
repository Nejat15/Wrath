import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from city import *
P_ = {}
def pic(name):
    def d(f): P_[name] = f; return f
    return d
def cloud(m, x=0, y=0, z=.6, s=1, col='white', seed=1):
    r = random.Random(seed)
    for a, b, c, q in ((0, 0, 0, .23), (-.24, .02, -.03, .17), (.25, .0, -.02, .18), (-.1, -.08, .1, .17), (.13, -.05, .1, .16), (-.4, 0, -.07, .1), (.41, .02, -.06, .11)): m.ball(x + a * s, y + b * s, z + c * s, q * s, col, 3, (1, .85, .82), .02)
def flat(m, pts, y, t, col, emit=0, gloss=0, x=0, z=0, s=1):      # a shape standing up, facing us
    bm = bmesh.new(); f = [bm.verts.new((x + a * s, y - t / 2, z + b * s)) for a, b in pts]; g = [bm.verts.new((x + a * s, y + t / 2, z + b * s)) for a, b in pts]; n = len(pts); bm.faces.new(f); bm.faces.new(g[::-1])
    for i in range(n): bm.faces.new((f[(i + 1) % n], f[i], g[i], g[(i + 1) % n]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bmesh.ops.triangulate(bm, faces=bm.faces); m.add(bm, col, emit, gloss)
BOLT = [(.06, .5), (-.16, .08), (-.02, .08), (-.1, -.42), (.18, .16), (.03, .16), (.2, .5)]
def bolt(m, x, z, s=1, y=0, col='#ffd83a'): flat(m, BOLT, y, .09 * s, col, .55, 0, x, z, s)
def drop(m, x, y, z, s=1, col='#4aa8e8'): m.ball(x, y, z, .05 * s, col, 2, gloss=.8); m.cyl(x, y, z + .018 * s, .044 * s, .1 * s, col, 12, 0, gloss=.8)
def flame(m, x, y, z, s=1):
    def tear(r, h, c, e, dx=0): m.ball(x + dx, y, z + r * .95, r, c, 3, (1, .8, 1), emit=e); m.cyl(x + dx, y, z + r * 1.25, r * .93, h, c, 16, 0, emit=e)
    tear(.2 * s, .42 * s, '#ff5a1e', .55); m.ball(x - .15 * s, y, z + .13 * s, .11 * s, '#ff5a1e', 2, (1, .8, 1.5), emit=.55); m.ball(x + .16 * s, y, z + .15 * s, .1 * s, '#ff5a1e', 2, (1, .8, 1.7), emit=.55); m.ball(x, y - .1 * s, z + .15 * s, .13 * s, '#ffb02e', 3, (1, .8, 1.25), emit=.8); m.ball(x, y - .18 * s, z + .11 * s, .07 * s, '#fff1a8', 2, (1, .8, 1.2), emit=1)
def ground(m, r=.42, col='grassT', z=0): m.cyl(0, 0, z - .1, r * .86, .1, '#b9834f', 22, r); m.cyl(0, 0, z - .015, r, .035, col, 22, bev=.012)
def mini(m, f, x=0, y=0, z=0, s=1, rz=0, rx=0, ry=0): m.push(x, y, z, rz, s, rx, ry); f(m); m.pop()
def swirl(m, col, r0, r1, z0, z1, turns, w, n=60, e=0): m.tube([((r0 + (r1 - r0) * t) * math.cos(t * turns * math.tau), (r0 + (r1 - r0) * t) * math.sin(t * turns * math.tau), z0 + (z1 - z0) * t) for t in [k / n for k in range(n + 1)]], [w * (.35 + .65 * k / n) for k in range(n + 1)], col, 8, e)
def star(m, x, z, r, col='#ffd83a', y=0, e=.4, t=.07): flat(m, [((r if k % 2 == 0 else r * .45) * math.sin(k * math.pi / 5), (r if k % 2 == 0 else r * .45) * math.cos(k * math.pi / 5)) for k in range(10)], y, t, col, e, 0, x, z)
@pic('bolt')
def _(m): cloud(m, 0, .05, .72, .85, '#6d7390'); bolt(m, 0, .25, .78, -.12)
@pic('rain')
def _(m): cloud(m, 0, 0, .7, .9, '#8fa3bd'); [drop(m, -.3 + (k % 5) * .15 + (k // 5) * .06, -.12, .36 - (k // 5) * .17 - (k % 2) * .05, 1.15) for k in range(13)]
@pic('ember')
def _(m): ground(m, .36, '#6b4a3a'); [m.cyl(a * .16, 0, .03, .04, .4, 'wood', 8, rot=(math.pi / 2 - .1, 0, a * .9)) for a in (-1, 1)] ; flame(m, 0, 0, .06, 1.15)
@pic('gust')
def _(m):
    for z, L, r, x in ((.68, .62, .13, -.05), (.46, .8, .16, .05), (.24, .5, .11, -.1)):
        pts = [(-.45 + x + t * L, 0, z + .02 * math.sin(t * 9)) for t in [k / 14 for k in range(15)]]; cx, cz = pts[-1][0], z + r; pts += [(cx + r * math.sin(a), 0, cz - r * math.cos(a) * (1 - a * .06)) for a in [k * .36 for k in range(1, 14)]]; m.tube(pts, [.018 + .024 * min(1, k / 8) for k in range(len(pts))], 'white', 9)
    [m.ball(x, -.1, z, .04, 'leaf', 1, (1.4, .4, .8), rot=(.4, .5, 0)) for x, z in ((-.3, .36), (.12, .58), (.35, .2))]
@pic('frost')
def _(m):
    c = '#bfeaff'
    for k in range(6):
        a = k * math.pi / 3
        with m.push(0, 0, .45, 0, 1, 0, a): m.box(0, 0, 0, .055, .055, .42, c, .01, emit=.25, gloss=.8); [m.box(0, 0, h, .04, .04, .15, c, .008, (0, s * .85, 0), emit=.25, gloss=.8) for h in (.17, .28) for s in (-1, 1)]
    m.ball(0, 0, .45, .075, 'white', 2, emit=.3)
@pic('hail')
def _(m): cloud(m, 0, .05, .74, .85, '#a9b6cc'); [m.ball(x, -.1, z, r, '#e6f6ff', 2, jig=.12, gloss=.6) for x, z, r in ((-.28, .36, .07), (-.06, .3, .09), (.18, .38, .065), (.3, .2, .08), (.05, .08, .07), (-.22, .1, .06), (.17, -.02, .05))]
@pic('oil')
def _(m): cloud(m, 0, 0, .7, .9, '#3a3444'); [drop(m, -.3 + (k % 5) * .15 + (k // 5) * .06, -.12, .36 - (k // 5) * .17 - (k % 2) * .05, 1.2, 'tar') for k in range(9)]; m.ball(0, 0, .0, .3, 'tar', 3, (1.2, .9, .12), gloss=1)
@pic('flick')
def _(m):
    s = 'skin'; m.box(-.36, .0, .12, .3, .2, .26, 'white', .03, (0, .1, 0)); m.box(-.12, 0, .16, .3, .22, .26, s, .07); m.tube([(.0, -.02, .36), (.18, -.02, .43), (.36, -.02, .39), (.46, -.02, .37)], [.055, .052, .046, .036], s, 10); m.tube([(-.05, -.1, .2), (.1, -.14, .28), (.2, -.12, .37)], [.05, .048, .036], s, 9); [m.tube([(.0, .0 + k * .03, .3 - k * .07), (.13, k * .03, .3 - k * .07), (.13, k * .03, .22 - k * .07), (.03, k * .03, .2 - k * .06)], .044, s, 9) for k in (1, 2)]
    [m.box(.62 + a * .07, 0, .42 + z, .12 - abs(a) * .03, .025, .025, 'gold', .004, (0, r, 0), emit=.5) for a, z, r in ((0, 0, 0), (-.5, .15, -.8), (-.5, -.15, .8))]
@pic('locust')
def _(m):
    def bug(x, y, z, s, rz):
        with m.push(x, y, z, rz, s): g = '#9ab83a'; m.ball(0, 0, .12, .1, g, 2, (2.1, .8, .8)); m.ball(.22, 0, .15, .075, '#86a02e', 2); [m.ball(.26, b * .05, .18, .03, 'red', 2) for b in (-1, 1)]; [m.tube([(-.05, b * .06, .14), (-.17, b * .12, .3), (-.28, b * .13, .0)], [.03, .022, .012], '#7a9428', 6) for b in (-1, 1)]; m.ball(-.08, 0, .2, .1, '#d9e6a0', 2, (2, .6, .35)); [m.tube([(.26, b * .02, .21), (.36, b * .06, .32)], [.008, .004], 'dark', 4) for b in (-1, 1)]
    bug(-.02, -.1, .12, 1.25, -.35); bug(-.25, .2, .55, .7, -.2); bug(.28, .2, .62, .6, -.5)
@pic('turn')
def _(m):
    m.cyl(0, 0, 0, .03, .62, 'wood2', 8); m.ball(0, 0, .62, .05, 'gold', 2, gloss=1); m.box(0, 0, .74, .62, .03, .035, 'gold', .005, gloss=.8); flat(m, [(.28, .12), (.5, 0), (.28, -.12)], 0, .04, 'gold', 0, .8, 0, .757); flat(m, [(-.28, 0), (-.46, .13), (-.36, 0), (-.46, -.13)], 0, .04, 'gold', 0, .8, 0, .757); m.box(0, 0, .45, .4, .025, .025, 'steel', .004); m.box(0, 0, .45, .025, .4, .025, 'steel', .004)
    m.ring(0, 0, .22, .36, .026, 'red', 24, 7, arc=.8); m.cyl(.36, -.02, .22, .075, .13, 'red', 12, 0, rot=(math.pi / 2, 0, 0)); m.cyl(0, 0, 0, .16, .05, 'stone', 14, bev=.01)
@pic('prayer')
def _(m):
    for a in (-1, 1): m.box(a * .05, -.0, .3, .09, .16, .36, 'skin', .035, (0, a * -.12, 0)); [m.box(a * (.05 - .012), -.06 + k * .042, .62, .05, .036, .15 - abs(k - 1.4) * .02, 'skin', .014, (0, a * -.14, 0)) for k in range(4)]; m.box(a * .16, 0, .06, .2, .22, .3, 'blue', .04, (0, a * -.42, 0)); m.box(a * .11, 0, .27, .15, .19, .06, 'white', .02, (0, a * -.3, 0))
    [m.box(.42 * math.cos(t), .1, .55 + .42 * math.sin(t), .13, .02, .024, '#ffd83a', .003, (0, -t, 0), emit=.7) for t in [math.pi * k / 6 for k in range(7)]]
@pic('frogs')
def _(m): mini(m, A['frog'], 0, -.1, .02, 4.2, .15); mini(m, A['frog'], -.36, .25, .3, 2.2, .5, .1, .5); mini(m, A['frog'], .36, .2, .5, 1.9, -.5, .2, -.5)
@pic('sink')
def _(m): m.cyl(0, 0, .0, .5, .2, '#b9834f', 26); m.cyl(0, 0, .19, .5, .05, 'grassT', 26); m.cyl(0, -.02, .238, .32, .006, '#6b4630', 20); m.cyl(0, -.02, .242, .26, .006, '#4a2f22', 18); m.cyl(0, -.02, .246, .19, .006, '#241616', 16); mini(m, A['hut'], .04, .0, .12, .62, .3, .35, .5); [m.box(.36 * math.cos(a), -.02 + .34 * math.sin(a), .23, .09, .04, .04, 'pave2', .008, (.2, .1, a)) for a in (.5, 1.7, 3.6, 4.6, 5.5)]
@pic('meteor')
def _(m): m.ball(-.12, -.05, .28, .24, '#5a4038', 2, jig=.16); [m.ball(-.12 + a, -.05 - .2, .28 + b, .05, '#ff8a2e', 1, emit=1) for a, b in ((.05, .06), (-.1, -.02), (.08, -.1))]; [m.tube([(-.12 + a, 0, .28 + b), (.18 + a * .8, .03, .62 + b * .7), (.42 + a * .3, .05, .92 + b * .2)], [r, r * .6, .006], c, 10, e) for a, b, r, c, e in ((0, 0, .22, '#ff5a1e', .6), (.1, -.08, .13, '#ffb02e', .8), (-.08, .12, .13, '#ffb02e', .8))]
@pic('tornado')
def _(m): [m.ring(.05 * math.sin(k * 1.1), 0, .06 + k * .1, .06 + k * .045, .042 + k * .004, '#c5cfdc' if k % 2 else '#9fabbd', 22, 9, (.12, .1 * math.sin(k), 0)) for k in range(9)]; mini(m, A['cow'], .42, -.1, .42, 1.5, .5, .5, .4); m.box(-.36, -.15, .3, .16, .03, .05, 'wood', .006, (.3, .8, 0)); m.cyl(0, 0, -.02, .2, .04, '#b9834f', 16, .12)
@pic('wave')
def _(m):
    n = 16; prof = [(-.42, 0), (-.36, .22), (-.22, .5), (-.02, .7), (.18, .72), (.3, .6), (.3, .47), (.2, .45), (.1, .5), (.02, .4), (.04, .2), (.2, .06), (.46, 0)]; flat(m, prof, 0, .62, '#3a9ad9', .08, .8, 0, .02); [m.ball(.2 + r.uniform(-.1, .14), y, .66 + r.uniform(-.1, .06), r.uniform(.05, .08), 'white', 2) for r in (random.Random(2),) for y in [k * .1 - .3 for k in range(7)] for _ in (0, 1)]; [m.ball(.32, y, .5, .055, 'white', 2) for y in [k * .1 - .3 for k in range(7)]]; mini(m, A['boat'], -.08, -.32, .74, 1.1, .2, 0, -.5)
@pic('ball')
def _(m): m.ball(0, 0, .45, .2, '#d8f6ff', 3, emit=.9); [m.tube([(math.cos(a) * r * math.cos(b), math.sin(b) * r * .8, .45 + math.sin(a) * r * math.cos(b)) for r, da in ((.18, 0), (.28, .22), (.36, -.12), (.47, .16)) for a, b in ((a0 + da, b0),)], [.026, .022, .016, .004], '#6fe0ff', 6, .8) for a0, b0 in ((.2, -.3), (1.2, -.4), (2.2, -.2), (3.2, -.4), (4.2, -.3), (5.2, -.3))]
@pic('dry')
def _(m): m.ball(0, .1, .58, .23, '#ffb02e', 3, emit=.75); [m.cyl(.3 * math.cos(a), .1, .58 + .3 * math.sin(a), .055, .15, '#ff8a2e', 8, 0, rot=(0, math.pi / 2 - a, 0), emit=.7) for a in [k * math.tau / 11 for k in range(11)]]; ground(m, .4, '#d9a860', .02); [m.tube([(x, y - .1, .045), (x + .07, y, .045), (x + .04, y + .09, .045)], .008, '#8a5a30', 4) for x, y in ((-.22, -.1), (0, -.2), (.14, -.05))]; m.tube([(-.2, .0, .04), (-.2, -.02, .18), (-.28, -.02, .24)], [.02, .014, .006], 'trunk', 6); m.tube([(-.2, -.01, .13), (-.12, -.02, .23)], [.012, .005], 'trunk', 5)
@pic('stars')
def _(m):
    for x, z, r in ((-.2, .2, .15), (.16, .42, .12), (-.12, .66, .09), (.32, .1, .08)): star(m, x, z, r, y=-.06); m.tube([(x + r * .5, 0, z + r * .5), (x + r * 2, .02, z + r * 2.0), (x + r * 3.2, .03, z + r * 3.2)], [r * .42, r * .25, .004], '#ffe9a0', 7, .5)
@pic('omen')
def _(m): m.ball(0, .1, .5, .34, '#c9402f', 3, emit=.35); m.ball(0, -.02, .5, .3, 'night', 3); b = 'tar'; m.ball(.0, -.33, .3, .13, b, 3, (1.35, .8, .9)); m.ball(.17, -.36, .43, .085, b, 2); m.cyl(.24, -.38, .43, .035, .13, 'gold2', 6, 0, rot=(0, math.pi / 2, -.2)); m.ball(.19, -.43, .45, .016, 'gold', 1, emit=1); m.box(-.2, -.32, .27, .2, .07, .05, b, .015, (0, .25, 0)); [m.cyl(a * .04, -.33, .1, .01, .13, 'gold2', 5) for a in (-1, 1)]; m.tube([(-.35, -.3, .1), (0, -.34, .11), (.35, -.3, .06)], [.03, .034, .016], 'trunk', 7)
@pic('volcano')
def _(m): mini(m, A['volcano'], 0, 0, 0, .8); [m.ball(x, 0, z, r, '#ff7a2a', 2, emit=.9) for x, z, r in ((-.16, .74, .05), (.12, .82, .06), (.0, .72, .06), (.24, .7, .035))]; [m.ball(x, .06, z, r, '#5f5560', 2, jig=.05) for x, z, r in ((0, .84, .12), (.14, .96, .13), (-.1, .98, .11))]
@pic('flare')
def _(m): m.ball(0, 0, .45, .27, '#ffd24a', 3, emit=.8); [m.tube([(math.cos(a + d) * r, -.05 * k, .45 + math.sin(a + d) * r) for k, (r, d) in enumerate(((.24, -.25), (.42, -.12), (.46, .12), (.25, .28)))], [.05, .035, .035, .05], '#ff6a2a', 9, .8) for a in (.6, 2.3, 4.1, 5.4)]; bolt(m, 0, .43, .4, -.3, 'white')
@pic('bigice')
def _(m): [m.cyl(x, y, 0, r, h * .72, '#a9def5', 6, r * .9, gloss=1, emit=.15, rot=(0, t, x)) or m.cyl(x + math.sin(t) * h * .72, y, h * .72 * math.cos(t), r * .9, h * .28, '#dff6ff', 6, 0, gloss=1, emit=.2, rot=(0, t, x)) for x, y, r, h, t in ((0, .06, .15, .95, 0), (-.2, 0, .11, .66, -.18), (.21, 0, .12, .72, .16), (-.36, -.08, .08, .4, -.35), (.37, -.1, .08, .42, .35), (.05, -.2, .1, .4, .05))]; m.cyl(0, 0, -.03, .48, .06, 'white', 20, bev=.02)
@pic('again')
def _(m): m.ring(0, 0, .45, .3, .06, '#59b36a', 30, 10, (math.pi / 2, 0, 0), arc=.8); m.cyl(.3 * math.cos(.0), 0, .45, .14, .2, '#59b36a', 14, 0, rot=(0, math.pi, 0)) if False else m.cyl(.3, 0, .47, .14, .21, '#59b36a', 14, 0, rot=(math.pi, 0, 0)); star(m, 0, .45, .14, y=-.04)
# ---- blessings ----
@pic('q_three')
def _(m): [mini(m, A['man'], -.28 + k * .28, 0, .05, 5.5) for k in range(3)] and None; m.box(0, 0, 0, .9, .3, .05, '#c9693f', .01); [m.box(-.28 + k * .28, -.13, .05, .02, .04, .003, 'white', 0) for k in range(3)]; [m.box(.4, 0, .05 + k * .001, .02, .3, .004, 'white', 0) for k in (1,)]; m.flag(.4, .12, .05, .7, 'red', .28, .18)
@pic('q_diag')
def _(m): m.tree(-.02, .1, .36, 'green2', 0); flame(m, -.26, -.1, .0, .7); flame(m, .26, -.05, .0, .85); flame(m, .02, -.2, .0, .5)
@pic('q_double')
def _(m): bolt(m, -.17, .42, .8, .04); bolt(m, .15, .38, .8, -.08, '#fff0a0')
@pic('q_tide')
def _(m): m.cyl(0, 0, 0, .46, .3, '#3a9ad9', 26, gloss=.8, emit=.06); m.cyl(0, 0, .29, .46, .02, '#7cc8f0', 26, gloss=.9); mini(m, A['hut'], 0, 0, .14, .85); [m.ring(x, y, .315, r, .01, 'white', 14, 5) for x, y, r in ((-.28, -.2, .07), (.27, -.22, .05))]
@pic('q_boom')
def _(m): [m.cyl(x, y, 0, .09, .46, 'red', 14, bev=.012) for x, y in ((-.1, .06), (.1, .06), (0, -.1))]; m.ring(0, 0, .24, .2, .03, 'tar', 20, 7); m.tube([(0, 0, .45), (.05, 0, .58), (.0, 0, .68), (.08, 0, .78)], .014, 'cloth', 6); star(m, .09, .82, .12, y=0, e=.9)
@pic('q_heavy')
def _(m): mini(m, A['office'], -.05, 0, 0, .56, .2, 0, .38); m.box(.0, 0, -.05, .8, .5, .05, 'stone', .01); [m.box(.52, 0, .62 - k * .13, .1, .02, .02, 'white', .003, (0, .9, 0)) for k in range(3)]
@pic('q_wrath')
def _(m): [(m.box(a * .19, 0, .05, .33, .1, .5, 'stone', .02), m.cyl(a * .19, .05, .55, .165, .1, 'stone', 20, rot=(math.pi / 2, 0, 0)), [m.box(a * .19, -.055, .15 + k * .1, .2, .012, .03, 'stone3', 0) for k in range(5)]) for a in (-1, 1)]; bolt(m, 0, .5, .55, -.16)
@pic('q_draw')
def _(m): [m.box(0, -.02 * k, .14, .34, .02, .5, ['#d4553a', '#3f6cb5', '#f2c84c'][k], .02, (0, (k - 1) * -.4, 0)) for k in range(3)]; m.box(0, -.06, -.02, .3, .2, .2, 'skin', .06); [m.box(-.11 + k * .073, -.13, .12, .06, .08, .16, 'skin', .025) for k in range(4)]
@pic('q_ten')
def _(m): m.ball(0, .02, .42, .24, 'red', 3, (1, .7, .95)); [m.ball(a * .13, .0, .53, .16, 'red', 3, (1, .7, 1)) for a in (-1, 1)]; m.cyl(0, .0, .03, .225, .36, 'red', 20, .001, rot=(math.pi, 0, 0)) if False else flat(m, [(-.21, .38), (.21, .38), (0, .1)], 0, .2, 'red'); flat(m, [(-.42, .4), (-.16, .4), (-.09, .56), (0, .24), (.07, .44), (.12, .4), (.42, .4), (.42, .44), (.15, .44), (.06, .54), (0, .36), (-.08, .68), (-.19, .44), (-.42, .44)], -.2, .03, 'white', .6)
@pic('q_ash')
def _(m): mini(m, A['rubble1'], 0, 0, .02, 1.05); flame(m, -.14, -.1, .06, .55); flame(m, .16, -.02, .06, .7); flame(m, .02, .14, .06, .5)
@pic('q_homes')
def _(m): mini(m, A['hut'], -.02, .1, 0, 1); m.tube([(.42, -.3, .95), (.36, -.3, .7), (.3, -.3, .5)], .014, 'steel2', 6); m.ball(.27, -.3, .4, .15, '#4a4a58', 3, gloss=.7); [m.box(.1 + a * .12, -.32, .38 + b, .1, .02, .02, 'gold', 0, (0, r, 0), emit=.5) for a, b, r in ((-.3, .1, .6), (-.5, -.04, 0), (-.2, -.14, -.7))]
@pic('q_steel')
def _(m): m.box(0, .02, 0, .7, .1, .06, 'steel2', .008); m.box(0, .02, .18, .7, .1, .06, 'steel2', .008); m.box(0, .02, .06, .7, .035, .12, 'steel', 0); [m.cyl(x, y, .24 + z, .11, .04, 'gold', 18, bev=.008, gloss=.95) for x, y, z in ((-.16, 0, 0), (-.15, .01, .042), (-.17, 0, .084), (.14, 0, 0), (.15, .01, .042))]; m.cyl(.02, -.14, .5, .19, .05, 'gold', 24, rot=(math.pi / 2, 0, 0), bev=.012, gloss=.95); m.box(.02, -.2, .42, .04, .02, .16, 'gold2', .003, gloss=.8)
@pic('q_first')
def _(m): m.ball(.02, 0, .52, .17, 'stone2', 2, jig=.18); m.box(0, .0, .08, .3, .2, .26, 'skin', .07); [m.tube([(-.11 + k * .075, -.08, .28), (-.11 + k * .075, -.16, .42), (-.08 + k * .062, -.15, .54)], [.04, .038, .03], 'skin', 8) for k in range(4)]; m.box(0, .03, -.12, .24, .18, .22, 'white', .03)
@pic('q_shatter')
def _(m): m.box(0, 0, .02, .5, .34, .5, '#a9def5', .03, gloss=1, emit=.12); [m.tube(p, .01, 'white', 5, .7) for p in ([(.02, -.18, .5), (-.05, -.18, .36), (.06, -.18, .26), (-.02, -.18, .06)], [(-.05, -.18, .36), (-.2, -.18, .3)], [(.06, -.18, .26), (.2, -.18, .32)], [(.01, -.18, .16), (.16, -.18, .1)])]; [m.cyl(x, y, z, r, r * 1.6, '#dff6ff', 5, 0, rot=(a, b, 0), gloss=1, emit=.2) for x, y, z, r, a, b in ((.38, -.1, .1, .07, .6, .8), (-.38, -.12, .3, .06, -.5, -.9), (.34, -.05, .54, .05, 0, .6), (-.3, 0, .62, .05, .2, -.4))]
@pic('q_mix')
def _(m): flame(m, -.27, -.05, .38, .55); drop(m, .27, -.05, .46, 3.0); bolt(m, 0, .2, .5, -.12); m.ring(0, 0, .38, .42, .02, 'gold', 30, 7, (math.pi / 2, 0, 0), gloss=1)
@pic('q_extra')
def _(m): mini(m, A['rocket3'], 0, 0, .02, .5, .2, 0, .3); [m.ball(x, -.05, z, r, '#8a8a96', 2, jig=.08) for x, z, r in ((-.02, .06, .1), (-.14, .03, .09), (.1, .02, .08))]; m.tube([(-.32, -.1, .52), (-.24, -.1, .64), (-.32, -.1, .74), (-.24, -.1, .84)], .018, '#8a8a96', 6); m.tube([(.36, -.1, .3), (.44, -.1, .42), (.36, -.1, .52)], .016, '#8a8a96', 6)
@pic('q_grudge')
def _(m): m.ball(0, 0, .42, .28, '#d8443f', 3); [(m.ball(a * .11, -.22, .47, .062, 'white', 2, (1, .6, 1)), m.ball(a * .1, -.26, .455, .032, 'dark', 2), m.box(a * .12, -.255, .545, .16, .05, .04, '#7a1f1c', .01, (0, a * -.45, 0))) for a in (-1, 1)]; m.tube([(-.12, -.25, .26), (0, -.275, .31), (.12, -.25, .26)], .018, '#7a1f1c', 6); [m.cyl(a * .16, 0, .64, .06, .16, '#7a1f1c', 8, 0, rot=(0, a * .4, 0)) for a in (-1, 1)]
@pic('q_spark')
def _(m): m.cyl(0, 0, .0, .018, .5, 'steel2', 6, rot=(0, .3, 0)); [m.box(.15 + math.cos(a) * r * .5, 0, .5 + math.sin(a) * r * .5, r, .016, .016, '#ffd83a', .002, (0, -a, 0), emit=.9) for a, r in [(k * math.tau / 14, .26 if k % 2 else .4) for k in range(14)]]; m.ball(.15, 0, .5, .05, 'white', 2, emit=1)
@pic('q_keep')
def _(m): elephant(m, -.05, 0, 2.2, -.7, 0)
@pic('q_slow')
def _(m): [m.box(0, 0, k * .035, .5 - (k % 3) * .02, .36, .03, 'white' if k % 2 else 'cream', .003, (0, 0, (k % 4 - 1.5) * .05)) for k in range(9)]; m.box(0, -.0, .0, .07, .39, .33, 'red', .004); m.box(0, 0, .0, .54, .06, .33, 'red', .004); [m.ball(a * .08, -.02, .37, .06, 'red', 2, (1.3, .7, .7), rot=(0, a * .4, 0)) for a in (-1, 1)]; m.cyl(.16, -.1, .32, .04, .18, 'wood', 10, .02); m.cyl(.16, -.1, .32, .075, .04, 'wood2', 12)
if __name__ == '__main__':
    for k, f in P_.items(): m = Model(k); f(m); P, N, K = finish(m, 32, .3, False, .62); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
    print(','.join(P_))
