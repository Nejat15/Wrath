# pictures of the 19 fused cards with a blade or a gun in them, and what they send over the island
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import more13, more14; from more14 import *; from more14 import S, CO, PI, revolver, shell, drum, flash, zip_, katana, swish, arc_, bloom, petal, halves
from more11 import cloud, star, flame; from more13 import isl, zig, fu, CF, CL, fring; import fused; F = fused.A; a = fused.a
CF.update(k='#c8404f', r='#c98a3a'); CL.update(k='#f4a0a8', r='#f0cc8a')
Z = {}
def n(name):
    def d(f):
        def g(m): fring(m, name[0], name[1]); f(m)
        Z['fu_' + name] = g; return f
    return d
# ---- models. They all look to the right (+x)
def limb(m, P, r, c, k=8): m.tube(P, r, c, k); m.ball(*P[-1], (r if not hasattr(r, '__len__') else r[-1]) * 1.02, c, 2)
@a('horse')
def horse(m, B='#a8683c', M_='#4a2c1c', eye=0):
    m.ball(0, 0, .42, .17, B, 3, (1.5, .8, .95)); m.ball(-.2, 0, .44, .155, B, 3); m.tube([(.14, 0, .46), (.28, 0, .62), (.34, 0, .76)], [.14, .1, .085], B, 12); m.ball(.38, 0, .78, .095, B, 3, (1.1, .85, .95)); m.tube([(.4, 0, .78), (.55, 0, .7)], [.08, .06], B, 12); m.ball(.56, 0, .695, .062, '#c98a5c' if not eye else M_, 3)
    for q in (-1, 1):
        m.cyl(.34, q * .05, .84, .026, .1, B, 6, .004); m.ball(.44, q * .068, .8, .018, '#241a1a' if not eye else '#ff7a2a', 2, emit=eye)
        limb(m, [(.16, q * .085, .36), (.3, q * .085, .24), (.42, q * .085, .16)], [.06, .042, .034], B); m.cyl(.43, q * .085, .1, .042, .06, M_, 8, .034, rot=(0, .6, 0)); limb(m, [(-.24, q * .085, .38), (-.36, q * .085, .22), (-.5, q * .085, .12)], [.07, .045, .034], B); m.cyl(-.53, q * .085, .07, .042, .06, M_, 8, .034, rot=(0, .6, 0))
    m.tube([(.4, 0, .9), (.28, 0, .84), (.18, 0, .7), (.08, 0, .6)], [.02, .055, .06, .02], M_, 7); m.tube([(-.34, 0, .5), (-.48, 0, .56), (-.6, 0, .46), (-.7, 0, .5)], [.03, .06, .05, .006], M_, 8)
@a('rider')
def rider(m):                                             # no head: it carries a lantern of a pumpkin instead
    horse(m, '#3a3550', '#1c1a2c', 1); D, D2, O = '#2c2742', '#463c66', '#ff8a2a'
    m.box(-.02, 0, .54, .2, .22, .05, '#7a2a3a', .02); m.tube([(-.02, 0, .56), (-.05, 0, .72), (-.03, 0, .86)], [.11, .12, .085], D2, 12); m.cyl(-.03, 0, .85, .06, .03, '#d8452f', 14, .05); m.ring(-.03, 0, .85, .08, .025, D, 16, 7); [m.tube([(-.02, q * .1, .6), (.08, q * .14, .5), (.06, q * .14, .36)], [.06, .05, .04], D, 8) for q in (-1, 1)]
    bm = bmesh.new(); R = [[bm.verts.new((-.1 - .5 * t, .16 * (u - .5) * (1 + 1.6 * t) * 2, .84 - .28 * t + .06 * S(t * 7 + u * 3) + (.05 if (j % 2 and t > .95) else 0))) for j, u in enumerate([q / 6 for q in range(7)])] for t in [k / 6 for k in range(7)]]
    for k in range(6):
        for j in range(6): bm.faces.new((R[k][j], R[k][j + 1], R[k + 1][j + 1], R[k + 1][j]))
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.02); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); m.add(bm, '#8a2438')
    m.tube([(-.02, -.1, .8), (.1, -.2, .84), (.2, -.2, .96)], [.05, .042, .036], D2, 8); m.push(.24, -.2, .98, 0, 1); [m.ball(.045 * CO(k * PI / 4), .045 * S(k * PI / 4), .09, .1, O, 2, (.8, .8, 1), emit=.35) for k in range(8)]; m.cyl(0, 0, .18, .018, .07, '#5f9a43', 6); [m.ball(.13, q * .05, .12, .025, '#fff3b0', 2, emit=1) for q in (-1, 1)]; m.box(.135, 0, .04, .02, .1, .025, '#fff3b0', .004, emit=1); m.pop()
@a('mantis')
def mantis(m):
    G, G2, G3_, BL = '#7fc24a', '#5a9a36', '#a8dc6a', '#dfe8ee'
    m.tube([(-.62, 0, .2), (-.4, 0, .26), (-.14, 0, .34), (.02, 0, .42)], [.02, .1, .1, .06], G, 12); m.tube([(.0, 0, .4), (.1, 0, .6), (.14, 0, .76)], [.06, .055, .05], G2, 10); m.ball(.17, 0, .84, .1, G, 3, (.85, 1.35, .8)); [m.ball(.19, q * .115, .88, .055, '#ff6a5a', 3, (.9, .9, 1.15), gloss=.8) for q in (-1, 1)]; [m.tube([(.2, q * .04, .92), (.3, q * .1, 1.06), (.44, q * .14, 1.1)], [.012, .009, .004], G2, 5) for q in (-1, 1)]
    for q in (-1, 1):
        m.push(-.16, q * .05, .38, 0, 1, 0, .2); m.ball(-.2, 0, .02, .24, G3_, 3, (1.15, .16, .35)); m.pop()
        [m.tube([(x, q * .06, .34), (x + d, q * .26, .44), (x + d * 1.6, q * .34, 0)], [.024, .02, .01], G2, 6) for x, d in ((-.06, .1), (-.2, -.12))]
        m.tube([(.1, q * .06, .66), (.24, q * .16, .52), (.36, q * .18, .72)], [.034, .04, .034], G, 8); m.push(.36, q * .18, .72, 0, 1, 0, .1)
        bm = bmesh.new(); P = [(-.04, 0), (.06, .06), (.24, .02), (.4, -.16), (.46, -.4), (.34, -.2), (.2, -.09), (.04, -.06)]; m.pop(); m.push(.36, q * .18, .72, 0, 1, PI / 2, 0); m.poly(P, -.018, .036, BL, gloss=.9, bev=.006); m.pop(); bm.free()
@a('gatling')
def gatling(m):
    W, W2, I, I2 = '#8a5a38', '#6b432a', '#b8a46a', '#7d8794'
    for q in (-1, 1): m.ring(-.04, q * .24, .26, .23, .032, W, 28, 8, (PI / 2, 0, 0)); [m.tube([(-.04, q * .24, .26), (-.04 + .22 * CO(k * PI / 4), q * .24, .26 + .22 * S(k * PI / 4))], .016, W2, 6) for k in range(8)]; m.cyl(-.04, q * .29, .26, .05, .1, 'gold', 14, rot=(PI / 2, 0, 0), gloss=.8)
    m.cyl(-.04, .3, .26, .03, .6, W2, 10, rot=(PI / 2, 0, 0)); m.box(-.04, 0, .3, .2, .16, .2, W, .03); m.tube([(-.1, 0, .3), (-.5, 0, .06)], [.05, .035], W, 8)
    m.push(-.04, 0, .56, 0, 1, 0, -.12); m.cyl(-.3, 0, 0, .13, .3, I, 24, rot=(0, PI / 2, 0), bev=.02, gloss=.8); [m.cyl(0, .078 * CO(k * PI / 3), .078 * S(k * PI / 3), .034, .72, I2, 12, rot=(0, PI / 2, 0), gloss=.75) for k in range(6)]; [m.cyl(x, 0, 0, .125, .05, I, 24, rot=(0, PI / 2, 0), bev=.01, gloss=.8) for x in (.04, .56)]; [m.cyl(.715, .078 * CO(k * PI / 3), .078 * S(k * PI / 3), .022, .012, '#17151c', 10, rot=(0, PI / 2, 0)) for k in range(6)]; m.box(-.14, 0, .12, .12, .1, .24, I2, .015, gloss=.6); m.tube([(-.3, -.02, 0), (-.38, -.02, 0), (-.38, -.02, .12), (-.46, -.02, .12)], .02, I2, 7, gloss=.6); m.pop()
@a('cannonb')
def cannonb(m):
    W, W2, I, I2 = '#8a5a38', '#6b432a', '#4a4e5c', '#353845'
    for q in (-1, 1): m.box(-.12, q * .15, .1, .62, .07, .16, W, .03); m.box(.0, q * .15, .22, .3, .07, .14, W, .03); [(m.cyl(x, q * .23, r, r, .07, W2, 20, rot=(q * PI / 2, 0, 0)), m.cyl(x, q * .29, r, r * .35, .03, 'gold', 12, rot=(q * PI / 2, 0, 0))) for x, r in ((.12, .13), (-.32, .1))]
    m.push(-.02, 0, .42, 0, 1, 0, -.22); m.tube([(-.36, 0, 0), (-.3, 0, 0), (.0, 0, 0), (.42, 0, 0), (.47, 0, 0), (.55, 0, 0)], [.16, .2, .18, .14, .175, .17], I, 26, gloss=.75); m.ball(-.4, 0, 0, .07, I2, 3, gloss=.8); [m.ring(x, 0, 0, r, .022, I2, 26, 8, (0, PI / 2, 0), gloss=.7) for x, r in ((-.28, .195), (.05, .172), (.3, .152))]; m.cyl(.545, 0, 0, .115, .02, '#121016', 22, rot=(0, PI / 2, 0)); m.pop()
@a('raygun')
def raygun(m):
    R, R2, T, W = '#e2543f', '#b03a2c', '#58d8c8', '#f4ead6'
    m.ball(-.06, 0, .2, .2, R, 4, (1.4, .85, .95), gloss=.8); m.tube([(.12, 0, .2), (.36, 0, .2)], [.12, .06], R, 20, gloss=.8); [m.ring(x, 0, .2, r, .022, W, 24, 8, (0, PI / 2, 0), gloss=.7) for x, r in ((.2, .15), (.3, .13), (.4, .11))]; m.cyl(.36, 0, .2, .035, .2, '#c8d0da', 14, rot=(0, PI / 2, 0), gloss=.9); m.ball(.6, 0, .2, .07, T, 3, emit=.9, gloss=.6)
    m.ball(-.06, 0, .36, .11, T, 3, (1.2, .8, .8), emit=.45, gloss=.9); m.poly([(-.3, .0), (-.46, .1), (-.42, -.1)], 0, .02, R2); m.push(-.22, 0, .24, 0, 1, PI / 2); m.poly([(0, 0), (-.2, .16), (-.16, -.02)], -.015, .03, R2, bev=.005); m.pop(); m.push(-.14, 0, .1, 0, 1, 0, .4); m.box(0, 0, -.32, .13, .11, .34, W, .045, top=.9, gloss=.5); m.pop(); m.tube([(.0 + .08 * CO(a_), 0, .02 + .08 * S(a_)) for a_ in [PI + k * PI / 9 for k in range(10)]], .014, '#c8d0da', 7, gloss=.8)
@a('torpedo')
def torpedo(m):
    B, B2, Y = '#5a7a94', '#3f5a72', '#ffd23a'
    m.cyl(-.5, 0, .0, .13, .86, B, 24, rot=(0, PI / 2, 0), gloss=.7); m.ball(.36, 0, 0, .13, '#d8452f', 4, (1.5, 1, 1), gloss=.7); m.cyl(.28, 0, 0, .134, .06, Y, 24, rot=(0, PI / 2, 0)); m.cyl(-.1, 0, 0, .134, .04, Y, 24, rot=(0, PI / 2, 0)); m.tube([(-.5, 0, 0), (-.66, 0, 0)], [.128, .05], B2, 20, gloss=.6)
    for k in range(4): m.push(-.6, 0, 0, 0, 1, k * PI / 2); m.box(0, 0, .04, .16, .02, .18, B2, .008, top=.7); m.pop()
    for k in range(3): m.push(-.72, 0, 0, 0, 1, k * math.tau / 3); m.box(0, 0, .02, .02, .09, .15, 'gold', .008, (.0, 0, .5), gloss=.8); m.pop()
    [m.ball(.46, q * .055, .06, .03, 'white', 2) for q in (-1, 1)]; [m.ball(.485, q * .058, .066, .014, '#1c1a22', 1) for q in (-1, 1)]
@a('target')
def target(m): [m.cyl(0, .02 - k * .016, .4, r, .03, c, 34, rot=(PI / 2, 0, 0)) for k, (r, c) in enumerate(((.4, '#f4ead6'), (.32, '#d8452f'), (.23, '#f4ead6'), (.14, '#d8452f'), (.06, '#ffd23a')))]; m.cyl(0, .06, 0, .03, .3, 'wood2', 8); m.ring(0, .0, .4, .4, .025, '#8a5a38', 34, 7, (PI / 2, 0, 0))
# ---- pictures
CR = [(-.62 + 1.24 * t, -.3, .16 + .66 * t + .08 * S(t * PI)) for t in [k / 16 for k in range(17)]]
@n('sk')
def _(m): cloud(m, -.28, .12, .74, .8, '#9fc0ea', 2); [swish(m, [(-.62 + 1.2 * t, -.1 - .04 * k, .12 + k * .2 + .1 * S(t * 3 + k)) for t in [q / 16 for q in range(17)]], .05 - .008 * k, c) for k, c in enumerate(('#dfeefc', '#a8c8f4', 'white'))]; katana(m, -.3, -.24, .3, .84, 1.08)
@n('wk')
def _(m): [(m.box(q * .36, 0, -.1, .42, .56, .52, '#2f9fc4', .06), m.box(q * .36, 0, .41, .42, .56, .04, '#bfeaf6', .02), [m.ball(q * .17, y, .42 - .05 * (k % 2), .06, 'white', 2) for k, y in enumerate((-.24, -.12, 0, .12))]) for q in (-1, 1)]; m.box(0, 0, -.12, .3, .56, .06, '#e2c98a', .02); katana(m, .02, -.24, .4, .72, 0)
@n('fk')
def _(m): [flame(m, x, .06, z, s) for x, z, s in ((-.3, .06, .8), (-.12, .26, 1.0), (.08, .44, 1.0), (.26, .62, .8), (.38, .8, .5))]; katana(m, -.36, -.16, .12, 1.0, .72, glow=.35)
@n('ek')
def _(m):
    for q in (-1, 1):
        m.push(q * .07, .22, -.06, 0, 1, PI / 2, -q * .1); P = [(q * .02, 0), (q * .56, 0), (q * .47, .2), (q * .36, .3), (q * .27, .52), (q * .16, .62), (q * .02, .86)]; P = P if q > 0 else P[::-1]; m.poly(P, 0, .4, '#8f8371', bev=.03)
        P = [(q * .02, .62), (q * .1, .56), (q * .18, .6), (q * .17, .63), (q * .02, .885)]; P = P if q > 0 else P[::-1]; m.poly(P, -.01, .425, '#f6fafc', bev=.02); m.pop()
    katana(m, .0, -.22, .62, .74, PI); [m.ball(x, -.26, z, r, '#a39885', 1, jig=.25) for x, z, r in ((-.4, .74, .045), (.42, .7, .05), (.16, -.06, .05), (-.14, -.08, .04))]
@n('bk')
def _(m): fu(m, 'mantis', .0, 0, -.06, .92, -.62); [swish(m, [(x0 + (x1 - x0) * t, -.44, z0 + (z1 - z0) * t + .06 * S(t * PI)) for t in [q / 12 for q in range(13)]], .03) for x0, z0, x1, z1 in ((.1, .02, .56, .3), (.24, .0, .6, .2))]
@n('gk')
def _(m): m.ball(0, .1, .46, .33, '#7a5ac0', 3, (1, .3, 1.15), emit=.25); [m.tube([(.24 * S(k * 2.1), .06, .1 + .1 * k), (.3 * S(k * 2.1 + 1), .02, .2 + .12 * k), (.2 * S(k * 2.1 + 2), .0, .34 + .12 * k)], [.05, .03, .004], '#c8a8ff', 7, .7) for k in range(5)]; katana(m, 0, -.16, .4, .98, .0, wrap='#6a4ab0', glow=.55); [m.ball(x, -.2, z, .028, '#e8d8ff', 1, emit=1) for x, z in ((-.34, .7), (.36, .5), (-.3, .2), (.3, .86))]
@n('vk')
def _(m): m.ball(0, .1, .46, .36, '#20224a', 4, (1, .25, 1)); [m.ring(0, .02, .46, r, .018, c, 34, 6, (PI / 2, 0, 0), emit=.8) for r, c in ((.36, '#8f95dc'), (.25, '#f04ae0'))]; [m.ball(x, -.02, z, .016, 'white', 1, emit=1) for x, z in ((-.16, .6), (.12, .34), (.2, .62), (-.2, .36))]; [m.box(0, -.06, .46 - .022, 1.08, .02, .044, '#ffffff', 0, (0, r, 0), emit=1) for r in (0,)]; m.box(0, -.06, -.08, .044, .02, 1.08, '#ffffff', 0, emit=1); katana(m, -.02, -.2, .24, .8, .78)
@n('lk')
def _(m): [(m.push(x, y, z, rz, .8, rx), F['die'](m), m.pop()) for x, y, z, rz, rx in ((-.24, .0, .18, .5, .2), (.22, .08, .52, -.4, .5))]; swish(m, CR, .05); swish(m, [(-.5 + 1.1 * t, -.34, .84 - .66 * t) for t in [k / 14 for k in range(15)]], .04, '#ffd23a')
@n('kk')
def _(m): [(m.push(q * .02, -.02 * q, .44, 0, 1, 0, q * .72), katana(m, 0, 0, -.16, .92, 0, wrap=('#3d4f8a', '#a83a48')[q > 0]), m.pop()) for q in (-1, 1)]; star(m, 0, .54, .17, 'white', -.2, 1); [mini(m, A[k], x, .06, -.1, .42, .3) for k, x in (('house', -.36), ('house', .36))]
@n('sr')
def _(m): m.push(-.04, 0, .42, 0, 1, 0, -.22); [m.box(-.02, 0, z, .96, .1, .06, '#59626f', .015, gloss=.7) for z in (-.02, .16)]; m.box(-.36, 0, -.08, .3, .16, .34, '#7d8794', .04, gloss=.7); [m.ring(x, 0, .1, .15, .026, '#5fb8f4', 24, 7, (0, PI / 2, 0), emit=.6) for x in (-.12, .06, .24)]; m.box(-.36, 0, -.3, .12, .1, .24, '#59626f', .03, (0, .25, 0)); m.tube([(-.2, 0, .1), (.66, 0, .1)], [.02, .04], '#e8f6ff', 8, 1); m.pop(); zig(m, -.1, .8, .5, .74, -.1, '#ffe27a', .024); zig(m, -.02, .14, .5, .34, -.1, '#ffe27a', .02); star(m, .56, .7, .15, 'white', -.1, 1)
@n('wr')
def _(m): m.cyl(0, .06, -.12, .58, .14, '#2f86c4', 30, gloss=.8); fu(m, 'torpedo', .02, -.04, .42, .92, -.28, 0, -.42); [m.ball(x, y, z, r, c, 3) for x, y, z, r, c in ((-.42, .0, .1, .12, 'white'), (-.28, -.1, .04, .1, '#dff4fc'), (-.52, .02, .02, .1, '#dff4fc'), (-.3, .1, .14, .08, 'white'), (-.5, -.1, .26, .05, 'white'))]
@n('fr')
def _(m): [m.ball(x, 0, z, r, c, 3, jig=.06, emit=e) for x, z, r, c, e in ((-.04, .44, .09, '#fff3b0', 1), (.12, .5, .13, '#ffd23a', .9), (.28, .56, .17, '#ff9a2a', .8), (.42, .66, .15, '#ff6a1e', .7), (.44, .44, .15, '#f2491a', .7), (.24, .4, .1, '#ff7a1e', .8), (.3, .74, .1, '#f2491a', .7))]; m.push(-.36, -.04, .32, 0, 1, 0, -.2); m.cyl(-.06, 0, .06, .05, .42, '#59626f', 16, rot=(0, PI / 2, 0), gloss=.7); m.cyl(.34, 0, .06, .075, .07, 'gold', 16, rot=(0, PI / 2, 0), gloss=.8); m.box(-.04, 0, -.2, .1, .1, .24, LE, .03, (0, .3, 0)); [m.cyl(-.2 + d, .06, -.18, .1, .46, c, 18, bev=.04, gloss=.6) for d, c in ((0, '#d8452f'), (-.2, '#b03a2c'))]; m.tube([(-.1, .04, .28), (-.02, .0, .3), (.0, 0, .12)], .02, '#2c2a34', 7); m.pop()
@n('er')
def _(m): fu(m, 'cannonb', -.1, 0, -.08, .92, -.45); m.ball(.42, -.2, .74, .13, '#3a3d4a', 4, gloss=.85); swish(m, [(.14 + .2 * t, -.18, .52 + .16 * t) for t in [k / 8 for k in range(9)]], .035, '#ffd23a'); puffs(m, ((.2, -.1, .56, .1), (.28, .02, .5, .08), (.14, .0, .64, .07)))
@n('br')
def _(m): [fu(m, 'horse', x, y, z, s, -.45) for x, y, z, s in ((-.1, .26, .3, .66), (.04, -.04, .06, .82))]; puffs(m, ((-.46, -.1, .04, .12), (-.32, -.2, .0, .09), (-.52, .1, .14, .09), (-.18, -.24, -.02, .07)), '#dcc49c')
@n('gr')
def _(m): m.ball(.2, .3, .7, .22, '#f6ecc8', 3, (1, .3, 1), emit=.7); fu(m, 'rider', -.02, 0, .0, .82, -.42)
@n('vr')
def _(m): fu(m, 'raygun', -.16, -.02, .28, .86, -.3, 0, -.34); P = [(.36, .74), (.56, .9), (.2, 1.02)]; m.tube([(.26, -.1, .62), (.56, -.1, .8)], .034, '#7ff0d8', 8, 1); m.tube([(.56, -.1, .8), (.3, -.1, 1.0)], .03, '#7ff0d8', 8, 1); star(m, .56, .8, .13, 'white', -.14, 1); star(m, .3, 1.0, .08, '#fff3b0', -.14, 1)
@n('lr')
def _(m): m.box(0, .1, -.1, .98, .34, .2, '#d8452f', .03); m.box(0, .08, .1, 1.02, .36, .04, 'cream', .015); [(m.push(x, y, z, 0, s), F['target'](m), m.pop()) for x, y, z, s in ((-.3, .08, .1, .62), (.3, .08, .1, .62), (.0, .16, .34, .66))]; [m.cyl(x, -.02, z, .022, .02, '#17151c', 12, rot=(PI / 2, 0, 0)) for x, z in ((-.24, .4), (.03, .66), (.06, .56), (.36, .32))]; star(m, .42, .84, .13, '#ffd23a', -.1, .6)
@n('kr')
def _(m): [(m.push(-.12, 0, .46 + q * .13, 0, 1, 0, PI / 2 - q * .22), m.cyl(0, 0, -.26, .112, .3, BR, 22, bev=.01, gloss=.85), m.cyl(0, 0, .05, .1, .1, '#c9744a', 22, .09, gloss=.8), m.ball(0, 0, .15, .09, '#c9744a', 3, (1, 1, 1.5), gloss=.8), m.pop()) for q in (-1, 1)]; swish(m, [(-.6 + 1.25 * t, -.26, .46) for t in [k / 14 for k in range(15)]], .045); star(m, .1, .46, .1, 'white', -.3, 1); [shell(m, .42, -.05, z, .5, PI / 2 + r) for z, r in ((.8, -.5), (.14, .5))]
@n('rr')
def _(m): fu(m, 'gatling', -.1, 0, -.06, 1.0, -.5); m.push(.52, -.3, .7, 0, 1); m.pop(); flash(m, .4, .62, .8, -.34, -.2); [shell(m, x, -.36, z, .34, r) for x, z, r in ((-.4, .0, 1.3), (-.2, -.06, 1.7), (-.52, .14, .6))]
if __name__ == '__main__':
    import numpy as np; bad = []; want = sys.argv[1].split(',') if len(sys.argv) > 1 else list(Z)
    for k in want:
        try: m = Model(k); (Z.get(k) or F[k[2:]])(m); P, N, K = finish(m, 32, .3, False, .62); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e:
            import traceback; bad.append(f'{k}: {type(e).__name__} {e} ' + traceback.format_exc().strip().split('\n')[-3][-90:])
    print('BAD', bad); open(HERE + '/names16.txt', 'w').write(','.join(Z)); print(len(Z))
