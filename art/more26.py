# the blessings of the Earth and of the Moon, and the two themselves
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from more25 import *
from mathutils import noise
W6 = {}
def tw(name):
    def d(f): W6[name] = f; return f
    return d
MO, MO2, MO3, SOIL, SOIL2 = '#d9d6cf', '#bdb9b1', '#9c978e', '#7a4a2c', '#5c3620'
# a ball whose faces are coloured one by one: f gets the direction, and gives back a colour or (colour, glow)
def globe(m, x, y, z, r, f, sub=5, gloss=.25, rot=(0, 0, 0)):
    k = len(m.c); v0 = len(m.v); m.ball(x, y, z, r, 'white', sub, gloss=gloss); ce = sum((m.v[i] for i in range(v0, len(m.v))), Vector()) / (len(m.v) - v0); T = Euler(rot).to_matrix()
    for q in range(k, len(m.c)):
        p = sum((m.v[i] for i in m.f[q]), Vector()) / len(m.f[q]); o = f(T @ (p - ce).normalized()); col, e = o if isinstance(o, tuple) else (o, 0); m.c[q] = (*hx(C.get(col, col)), int(e * 255), m.c[q][4])
def land(d):
    if abs(d.z) > .88 - .05 * noise.noise(d * 5): return '#f6fbff'
    n = noise.noise(d * 1.7 + Vector((3.1, 1.2, .4))) + .32 * noise.noise(d * 4.3); return '#e8d28a' if .1 < n < .15 else ('#7cc24a' if n < .36 else '#5fa53a') if n >= .15 else '#3f9fe0' if n > -.16 else '#2f86cf'
def grey(d): n = noise.noise(d * 1.6 + Vector((8, 2, 5))) + .3 * noise.noise(d * 4); return MO3 if n > .34 else MO2 if n > .2 else MO
# a dent with a rim, on a ball: where it looks to
def dent(m, x, y, z, R, a, b, s, c1=MO2, c2='#8b867e'):
    d = Vector((SI(a) * CO(b), -CO(a) * CO(b), SI(b))); p = Vector((x, y, z)) + d * R * .992; q = d.to_track_quat('Z', 'Y').to_euler(); m.push(*p); M_ = m.st[-1]; m.st[-1] = M_ @ q.to_matrix().to_4x4(); m.cyl(0, 0, -.004, s * .86, .01, c2, 26); m.ring(0, 0, .002, s, s * .2, c1, 28, 8); m.pop()
SI = math.sin
def moon(m, x, y, z, r, sc=1): globe(m, x, y, z, r, grey); [dent(m, x, y, z, r, a, b, s * r * sc) for a, b, s in ((-.5, .35, .22), (.35, -.05, .3), (-.25, -.5, .17), (.7, .55, .15), (.05, .75, .12), (-.95, -.1, .14), (.62, -.62, .13))]
def slab(m, r, col, col2, z=0, h=.14, n=40): m.cyl(0, 0, z, r * .9, h, col2, n, r); m.cyl(0, 0, z + h - .02, r, .05, col, n, bev=.015)
def spark(m, x, y, z, s, c='white', e=.9): m.push(x, y, z, 0, s, PI2, 0); m.poly([(0, .16), (.035, .035), (.16, 0), (.035, -.035), (0, -.16), (-.035, -.035), (-.16, 0), (-.035, .035)], -.01, .03, c, emit=e); m.pop()
@tw('q_fault')
def _(m):          # the ground tears open, and it glows down there
    Z_ = [(-.03, -.5), (.07, -.3), (-.06, -.1), (.06, .1), (-.05, .3), (.04, .5)]
    for sg, dx, ry in ((-1, -.075, -.13), (1, .075, .13)):
        P = [(x, y) for x, y in Z_] + [(sg * .5, .5), (sg * .5, -.5)]; P = P if sg > 0 else P[::-1]; m.push(dx, 0, .16, 0, 1, 0, ry); m.poly(P[::-1] if sg > 0 else P[::-1], 0, .2, SOIL, bev=.015); m.poly(P[::-1] if sg > 0 else P[::-1], .19, .07, '#86c24a', bev=.02); m.pop()
    m.box(0, .0, .02, .3, .9, .26, '#ff7a1e', .02, emit=.8); m.box(0, 0, .27, .13, .88, .03, '#ffd84a', .01, emit=1); mini(m, A['hut'], -.32, .14, .4, .72, .2, 0, -.13); m.tree(.36, .2, .15, 'green2', 0); m.push(.33, -.2, .42, 0, 1, .1, .3); mini(m, A['hut'], 0, 0, 0, .6, -.3); m.pop()
@tw('q_seasn')
def _(m):          # one tree, four seasons
    slab(m, .46, '#8fc456', SOIL); m.tube([(0, 0, .15), (.01, 0, .4), (0, 0, .62)], [.075, .055, .05], 'trunk', 12); [m.tube([(0, 0, .42), (x * .6, y * .6, .55), (x, y, .66)], [.04, .03, .02], 'trunk', 8) for x, y in ((-.2, -.05), (.2, -.05), (0, .15))]
    for x, z, c, c2 in ((-.2, .92, '#f7a8c8', '#ffd3e4'), (.2, .92, '#6fb63c', '#93d455'), (.2, .6, '#f08a2a', '#ffb347'), (-.2, .6, '#e6eef8', '#ffffff')):
        m.ball(x, 0, z, .2, c, 3, (1, .95, .9), jig=.05); [m.ball(x + .15 * CO(t), -.1 + .02 * SI(3 * t), z + .12 * SI(t), .085, c2 if q % 2 else c, 2, jig=.06) for q, t in enumerate((.4, 1.5, 2.6, 3.7, 4.8, 5.9))]
    [m.ball(x, y, .2, .035, c, 1, (1, 1, .3)) for x, y, c in ((-.3, -.2, '#f7a8c8'), (.28, -.24, '#f08a2a'), (.12, -.34, '#ffb347'), (-.1, -.36, '#ffffff'), (-.36, .02, '#ffffff'))]
@tw('q_goesup')
def _(m):          # a house on its way back down
    m.push(.02, 0, .34, .3, 1.02, .1, .42); mini(m, A['hut'], 0, 0, 0, 1); m.pop(); [m.tube([(x, .12, z), (x + .01, .12, z + l)], [.026, .006], 'white', 8, .7) for x, z, l in ((-.3, .72, .3), (-.08, .92, .3), (.16, .9, .26), (.36, .72, .3))]
    m.cyl(0, 0, -.02, .4, .03, '#e2503a', 40); m.cyl(0, 0, .0, .3, .025, 'white', 40); m.cyl(0, 0, .015, .19, .02, '#e2503a', 36); m.cyl(0, 0, .03, .08, .015, 'white', 30)
@tw('q_soil_')
def _(m):          # houses grow well here
    m.cyl(0, 0, 0, .25, .34, '#c9683a', 34, .34, bev=.015); m.cyl(0, 0, .3, .38, .09, '#dd7d48', 34, bev=.02); m.cyl(0, 0, .36, .33, .035, SOIL2, 30); [m.ball(.2 * CO(t), .2 * SI(t), .395, .05, SOIL, 1, jig=.2) for t in (.4, 1.6, 2.9, 4.2, 5.4)]; m.tube([(0, 0, .38), (.02, -.01, .5), (0, 0, .62)], [.045, .036, .04], STEM, 10); leaf(m, .02, -.02, .47, .5, -1.0, LEAF2); leaf(m, -.0, -.02, .5, .46, 1.05, LEAF); m.push(0, 0, .61, .3, .86); mini(m, A['hut'], 0, 0, 0, .85); m.pop()
@tw('q_orbit')
def _(m):          # once around
    globe(m, 0, 0, .5, .23, lambda d: ('#ffb92e' if noise.noise(d * 3) > .1 else '#ffd23f', .75), 4); [m.push(0, .05, .5, 0, 1, 0, a) or m.poly([(-.05, .265), (.05, .265), (0, .36)], -.02, .03, '#ff9a2a', emit=.6) if False else None for a in range(1)]
    for k in range(12): a = k * TAU / 12; m.push(.3 * CO(a), .06, .5 + .3 * SI(a), 0, 1, 0, PI2 - a); m.cyl(0, 0, -.03, .038, .11 if k % 2 else .08, '#ff9a2a', 10, .0, emit=.6); m.pop()
    m.ring(0, 0, .5, .58, .014, 'white', 80, 8, rot=(.42, .2, 0), emit=.5); T = Euler((.42, .2, 0)).to_matrix(); p = T @ Vector((.58 * CO(-1.0), .58 * SI(-1.0), 0)); globe(m, p.x, p.y, .5 + p.z, .135, land, 4)
@tw('q_shstar')
def _(m):          # make a wish
    m.push(.17, -.05, .36, 0, 1, 0, .35); star(m, 0, 0, .33, '#ffd23f', 0, .5, .12); star(m, 0, 0, .19, '#fff0a0', -.08, .7, .06); m.pop()
    [m.tube([(.17 + ox, .06, .36 + oz), (-.12 + ox * .6, .08, .68 + oz * .7), (-.44 + ox * .2, .1, 1.0 + oz * .3)], [w, w * .62, .004], c, 12, .55) for ox, oz, w, c in ((-.03, .03, .1, '#ffb92e'), (-.16, -.07, .055, '#ff9a4a'), (.09, .15, .055, '#fff0a0'))]; [spark(m, x, -.1, z, s) for x, z, s in ((.44, .8, .8), (-.42, .4, .6), (.12, .98, .5))]
@tw('q_fars')
def _(m):          # one half in the light
    globe(m, 0, 0, .5, .46, lambda d: (grey(d) if d.x < .12 * SI(3 * d.z) - .02 else '#2f3870' if noise.noise(d * 2.2) > .12 else '#262c5a')); [dent(m, 0, 0, .5, .46, a, b, s * .46) for a, b, s in ((-.6, .35, .22), (-.35, -.4, .17), (-1.0, -.12, .15), (-.25, .72, .11))]; [dent(m, 0, 0, .5, .46, a, b, s * .46, '#3f4a8c', '#1f2450') for a, b, s in ((.42, .1, .24), (.75, -.45, .15), (.7, .6, .15))]
    [spark(m, x, -.2, z, s, '#fff0a0') for x, z, s in ((.52, .9, .7), (.6, .22, .45), (.36, 1.04, .4))]
@tw('q_lday')
def _(m):          # a sundial up there
    slab(m, .47, MO, MO3, 0, .13); m.push(-.3, -.18, .165); m.ring(0, 0, 0, .075, .018, MO2, 22, 7); m.cyl(0, 0, -.004, .062, .01, '#8b867e', 20); m.pop(); m.push(.02, .03, .3, 0, 1, .55); m.cyl(0, 0, -.12, .1, .1, MO3, 20); m.cyl(0, 0, -.03, .34, .07, 'gold', 44, bev=.016, gloss=.85); m.cyl(0, 0, .036, .285, .012, '#fff4dc', 44)
    [m.box(.23 * CO(a), .23 * SI(a), .045, .07 if q % 3 == 0 else .045, .02, .01, '#7a4a1c', .003, (0, 0, a)) for q, a in enumerate([k * PI / 6 for k in range(12)])]; m.push(0, 0, .046, PI2 - .75, 1, PI2, 0); m.poly([(-.12, 0), (.2, 0), (.2, .3)], -.018, .036, '#e2503a', bev=.008); m.pop(); m.pop()
    m.ball(.38, .2, .98, .11, '#ffd23f', 3, emit=.9); [m.push(.38 + .16 * CO(a), .2, .98 + .16 * SI(a), 0, 1, 0, PI2 - a) and m.cyl(0, 0, -.02, .022, .07, '#ffb02e', 8, 0, emit=.8) or m.pop() for a in [k * TAU / 8 for k in range(8)]]
@tw('q_lowg')
def _(m):          # it weighs nothing
    m.push(0, 0, 0, 0, 1); moon(m, 0, .1, -.12, .34, 1); m.pop(); m.push(-.02, -.02, .52, 0, 1, .1, .35); elephant(m, 0, 0, 2.3, -.6, 0); m.pop(); [m.tube([(x - .08, -.2, z), (x, -.21, z + .035), (x + .08, -.2, z)], [.006, .016, .006], 'white', 8, .7) for x, z in ((-.2, .36), (.14, .34), (-.02, .42))]
@tw('q_prints')
def _(m):          # they'll be there for a million years
    slab(m, .5, MO, MO3, 0, .12, 44)
    for x, y, a, sg in ((-.17, .1, .14, 1), (.17, -.14, -.08, -1)):
        m.push(x, y, .152, a); m.push(0, .1, 0, 0, 1); m.cyl(0, 0, 0, .125, .012, '#807b74', 26); m.pop(); m.push(0, -.17, 0); m.cyl(0, 0, 0, .1, .012, '#807b74', 24); m.pop(); m.box(0, -.04, 0, .19, .24, .012, '#807b74', .0); [m.box(0, y0, .01, w, .028, .012, MO2, .006) for y0, w in ((.16, .15), (.105, .2), (.05, .19), (-.005, .16), (-.13, .15), (-.18, .16), (-.23, .12))]; m.pop()
    m.push(-.33, -.24, .155); m.ring(0, 0, 0, .06, .015, MO2, 20, 7); m.cyl(0, 0, -.004, .05, .01, '#8b867e', 18); m.pop(); [m.ball(x, y, .17, r, MO2, 1, jig=.2) for x, y, r in ((.36, .22, .04), (.42, .1, .025), (-.4, .2, .03))]; m.flag(.3, .32, .14, .5, '#e2503a', .26, .16, 'steel2')
@tw('q_borrow')
def _(m):          # a moon with a switch
    n_ = 40; P = [(.33 * CO(.95 + (TAU - 1.9) * q / n_) - .02, 0, .6 + .33 * SI(.95 + (TAU - 1.9) * q / n_)) for q in range(n_ + 1)]; m.push(0, 0, 0, 0, 1); m.push(-.02, 0, .6, 0, 1, 0, .35); m.push(.02, 0, -.6); m.tube(P, [.012 + .118 * SI(PI * q / n_) ** .8 for q in range(n_ + 1)], '#ffe38a', 20, .4, .3); m.pop(); m.pop(); m.pop(); [m.ball(x, -.1, z, r, '#f0c24e', 2, (1, .45, 1), emit=.25) for x, z, r in ((-.32, .72, .035), (-.36, .52, .028), (-.22, .36, .032))]
    [m.ball(.2, -.02, .34 - k * .042, .016, '#cfd8e6', 1, gloss=.9) for k in range(8)]; m.ball(.2, -.02, -.02, .05, '#e2503a', 3, gloss=.7); [spark(m, x, -.12, z, s) for x, z, s in ((.18, .78, .75), (.36, .56, .45), (.05, .56, .4))]
@tw('q_crater')
def _(m):          # that'll leave a mark
    slab(m, .5, MO, MO3, 0, .13, 44); m.ring(0, 0, .16, .3, .055, MO2, 44, 10); m.cyl(0, 0, .13, .28, .05, '#8b867e', 40); m.cyl(0, 0, .17, .2, .015, '#6e6a63', 36); [m.box(.4 * CO(a), .4 * SI(a), .163, .13, .035, .012, MO2, .006, (0, 0, a)) for a in [k * TAU / 9 + .2 for k in range(9)]]
    m.ball(.02, .02, .33, .19, '#5a4a44', 2, jig=.16); [m.ball(.02 + x, .02 + y, .33 + z, r, '#ff8a2e', 1, emit=.9) for x, y, z, r in ((-.1, -.13, .06, .035), (.08, -.15, -.02, .045), (.03, -.11, .13, .03), (-.14, -.08, -.05, .03))]; [m.ball(x, y, z, r, c, 2, jig=.08) for x, y, z, r, c in ((-.02, .1, .6, .075, '#a8a29a'), (.07, .12, .72, .1, '#bfb9b1'), (-.04, .14, .85, .13, '#d3cec7'))]; [m.ball(.4 * CO(t), .4 * SI(t) - .02, z, r, MO2, 1, jig=.25) for t, z, r in ((-2.2, .3, .045), (-.7, .38, .035), (-1.4, .24, .03), (.3, .34, .04), (2.8, .36, .035))]
@tw('tw_earth')
def _(m): globe(m, 0, 0, .5, .48, land, 5, .5)
@tw('tw_moon')
def _(m): moon(m, 0, 0, .5, .48, 1.1)
# the four seasons, for the counter
def bloom(m, x, y, z, s, c, c2, n=5): [(m.push(x, y, z, 0, s, 0, a), m.ball(0, 0, .22, .17, c, 3, (1, .4, 1.15), gloss=.2), m.pop()) for a in [k * TAU / n for k in range(n)]]; m.ball(x, y - .08 * s, z, .12 * s, c2, 3, (1, .6, 1), emit=.2)
@tw('se_1')
def _(m): bloom(m, 0, 0, .5, 1.15, '#ff9ac4', '#ffd84a')
@tw('se_2')
def _(m): m.ball(0, 0, .5, .27, '#ffd23f', 4, emit=.6); [(m.push(.38 * CO(a), 0, .5 + .38 * SI(a), 0, 1, 0, PI2 - a), m.cyl(0, 0, -.04, .06, .15, '#ff9a2a', 12, 0, emit=.45), m.pop()) for a in [k * TAU / 10 for k in range(10)]]
@tw('se_3')
def _(m): m.push(0, 0, .02, 0, 1, 0, .2); leaf(m, 0, 0, .1, 1.45, 0, '#f08a2a'); m.tube([(0, 0, .16), (.0, .0, .02), (-.04, 0, -.08)], [.03, .028, .024], '#a8541c', 8); m.pop()
@tw('se_4')
def _(m):
    for k in range(3): m.push(0, 0, .5, 0, 1, 0, k * PI / 3); m.box(0, 0, -.42, .07, .07, .84, '#dff3ff', .02, gloss=.7, emit=.12); [(m.push(0, 0, sg * .26, 0, 1, 0, a), m.box(0, 0, 0 if sg > 0 else -.17, .055, .055, .17, '#dff3ff', .015, gloss=.7, emit=.12), m.pop()) for sg in (-1, 1) for a in (-.8, .8)]; m.pop()
    m.ball(0, 0, .5, .09, 'white', 3, gloss=.7, emit=.2)
# on the island: flowers around a new building, and the star that falls
import fused
@fused.a('flowr')
def _(m): [(m.cyl(x, y, 0, .017, .15, '#5a9a34', 5), m.ball(x, y, .17, .072, c, 1, (1, 1, .6)), m.ball(x, y, .212, .03, '#ffe06a', 1), m.ball(x + .05, y, .04, .055, '#6fb63c', 1, (1.3, .8, .5))) for x, y, c in ((-.43, -.43, '#ff8abf'), (-.16, -.45, '#ffffff'), (.12, -.44, '#ffd23f'), (.42, -.42, '#ff8abf'), (.45, -.1, '#ffffff'), (.44, .22, '#b48aff'), (-.45, -.12, '#ffd23f'), (-.44, .2, '#ff8abf'))]
@fused.a('fstar')
def _(m): star(m, 0, 0, .34, '#ffcf2e', 0, .6, .16); star(m, 0, 0, .2, '#fff3b0', -.1, .8, .04); star(m, 0, 0, .2, '#fff3b0', .1, .8, .04)
MODELS = 'flowr fstar'
NEW6 = 'q_fault,q_seasn,q_goesup,q_soil_,q_orbit,q_shstar,q_fars,q_lday,q_lowg,q_prints,q_borrow,q_crater,tw_earth,tw_moon,se_1,se_2,se_3,se_4'
if __name__ == '__main__': main(W6, NEW, 'names28.txt'); open(HERE + '/names28.txt', 'w').write(NEW6)
