# the Gunslinger and the Samurai: their cards, blessings and figures, and the revolver and the sword that show up over the island
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import more12; from more12 import *
from more9 import golden
Z = {}
def n(name):
    def d(f): Z[name] = f; return f
    return d
S, CO, PI = math.sin, math.cos, math.pi
IR, IR2, BR, LE, LE2 = '#7d8794', '#59626f', '#e2ab4c', '#9a5a34', '#6f3d22'
# ---- the pieces
def revolver(m, x=0, y=0, z=0, s=1, ry=0, rz=0, metal=IR, dark=IR2, grip=LE, brass=BR):      # points to the right (+x), the hand is at the bottom left
    m.push(x, y, z, rz, s, 0, ry)
    m.cyl(.16, 0, .13, .062, .62, metal, 20, rot=(0, PI / 2, 0), bev=.008, gloss=.75); m.cyl(.7, 0, .13, .076, .09, dark, 20, rot=(0, PI / 2, 0), bev=.012, gloss=.75); m.cyl(.785, 0, .13, .036, .012, '#1c1a22', 16, rot=(0, PI / 2, 0))
    m.box(.44, 0, .175, .5, .05, .045, metal, .012, gloss=.75); m.box(.72, 0, .205, .05, .022, .06, brass, .008, gloss=.8); m.cyl(.2, 0, .035, .034, .46, dark, 14, rot=(0, PI / 2, 0), gloss=.6)
    m.box(-.03, 0, .215, .4, .1, .05, metal, .015, gloss=.75); m.box(-.03, 0, -.065, .42, .1, .055, metal, .015, gloss=.75); m.box(-.23, 0, -.03, .08, .11, .28, metal, .02, gloss=.75)
    m.cyl(-.175, 0, .085, .142, .3, dark, 28, rot=(0, PI / 2, 0), bev=.015, gloss=.8); [m.cyl(-.11, .136 * CO(a), .085 + .136 * S(a), .03, .245, '#3f4754', 10, rot=(0, PI / 2, 0)) for a in [k * math.tau / 6 + PI / 6 for k in range(6)]]
    [m.cyl(-.19, .085 * CO(a), .085 + .085 * S(a), .034, .02, brass, 12, rot=(0, PI / 2, 0), gloss=.8) for a in [k * math.tau / 6 for k in range(6)]]
    m.push(-.27, 0, .2, 0, 1, 0, -.55); m.box(0, 0, 0, .07, .06, .17, dark, .02, gloss=.7); m.box(-.03, 0, .13, .11, .07, .04, dark, .012, gloss=.7); m.pop()
    m.push(-.27, 0, -.03, 0, 1, 0, .38); m.box(0, 0, -.42, .17, .13, .46, grip, .05, top=.86); m.box(-.005, 0, -.45, .2, .15, .06, brass, .025, gloss=.8); [m.cyl(0, a * .062, -.2, .032, .014, brass, 14, rot=(PI / 2, 0, 0), gloss=.8) for a in (-1, 1)]; m.pop()
    m.tube([(-.14 + .115 * CO(a), 0, -.1 + .11 * S(a)) for a in [PI + k * PI / 10 for k in range(11)]], .017, brass, 8, 0, .8); m.tube([(-.13, 0, -.06), (-.115, 0, -.12), (-.15, 0, -.17)], [.02, .017, .012], dark, 7, 0, .7)
    m.pop()
def shell(m, x=0, y=0, z=0, s=1, ry=0, rx=0, tip='#c9744a', case=BR, gl=.85):                # a bullet, standing up
    m.push(x, y, z, 0, s, rx, ry); m.cyl(0, 0, 0, .115, .035, case, 22, bev=.008, gloss=gl); m.cyl(0, 0, .03, .1, .36, case, 22, bev=.006, gloss=gl); m.ring(0, 0, .36, .1, .012, case, 22, 6, gloss=gl); m.cyl(0, 0, .38, .092, .1, tip, 22, .086, gloss=gl); m.ball(0, 0, .475, .087, tip, 3, (1, 1, 1.5), gloss=gl); m.pop()
def drum(m, x=0, y=0, z=0, s=1, full=6, r=0, c=IR, tips=None, dark=IR2):                      # the cylinder, seen from the back
    m.push(x, y, z, 0, s); m.cyl(0, .16, 0, .42, .34, c, 40, rot=(PI / 2, 0, 0), bev=.025, gloss=.8); m.cyl(0, -.175, 0, .07, .03, dark, 18, rot=(PI / 2, 0, 0), gloss=.8)
    for k in range(6):
        a = PI / 2 - k * math.tau / 6 + r; cx, cz = .25 * CO(a), .25 * S(a); m.cyl(cx, -.175, cz, .1, .02, '#23222c', 22, rot=(PI / 2, 0, 0))
        if k < full: t = (tips or {}).get(k); m.cyl(cx, -.18, cz, .09, .04, t or BR, 22, rot=(PI / 2, 0, 0), bev=.008, gloss=.85); m.cyl(cx, -.215, cz, .036, .012, '#fff0c0' if not t else 'white', 14, rot=(PI / 2, 0, 0), gloss=.6)
    for k in range(6): a = k * math.tau / 6 + r; m.box(.42 * CO(a), .0, .42 * S(a) - .035, .07, .3, .07, dark, .02, (0, -a, 0))
    m.pop()
def flash(m, x, z, s=1, y=0, ry=0): m.push(x, y, z, 0, s, 0, ry); [m.tube([(.02, 0, 0), (.34 * CO(a) * q, 0, .34 * S(a) * q)], [.075 * q, .004], c, 8, .9) for a, q, c in ((0, 1.15, '#ffd23a'), (.62, .85, '#ff9a2a'), (-.62, .85, '#ff9a2a'), (1.25, .55, '#ff7a1e'), (-1.25, .55, '#ff7a1e'))]; m.ball(.05, 0, 0, .1, '#fff3b0', 2, emit=1); m.pop()
def puffs(m, P, c='#e8e0d4'): [m.ball(x, y, z, r, c, 3, jig=.04) for x, y, z, r in P]
def zip_(m, x0, z0, x1, z1, y=0, c='#ffe9a8', w=.026): m.tube([(x0, y, z0), (x1, y, z1)], [.004, w], c, 7, .8)
HAT, HAT2 = '#8a5a34', '#5a3520'
def stetson(m, x=0, y=0, z=0, s=1, c=HAT, band=HAT2, rx=0, ry=0):
    m.push(x, y, z, 0, s, rx, ry); P = [(.42 * CO(a) * (1.12 if abs(CO(a)) > .5 else 1), .34 * S(a), .03 + .1 * abs(CO(a)) ** 2.2) for a in [k / 40 * math.tau for k in range(41)]]
    bm = bmesh.new(); c0 = bm.verts.new((0, 0, 0)); c1 = bm.verts.new((0, 0, .035)); lo = [bm.verts.new((a, b, h - .02)) for a, b, h in P[:-1]]; hi = [bm.verts.new((a, b, h + .015)) for a, b, h in P[:-1]]; mi = [bm.verts.new((a * .55, b * .6, .005)) for a, b, h in P[:-1]]; mj = [bm.verts.new((a * .55, b * .6, .04)) for a, b, h in P[:-1]]; k_ = len(lo)
    for i in range(k_): j = (i + 1) % k_; bm.faces.new((lo[i], lo[j], hi[j], hi[i])); bm.faces.new((mi[j], mi[i], c0)); bm.faces.new((mj[i], mj[j], c1)); bm.faces.new((lo[j], lo[i], mi[i], mi[j])); bm.faces.new((hi[i], hi[j], mj[j], mj[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); m.add(bm, c); m.cyl(0, .01, .02, .225, .24, c, 28, .19, bev=.05); m.ball(-.075, .01, .245, .115, c, 3, (.9, 1.35, .6)); m.ball(.075, .01, .245, .115, c, 3, (.9, 1.35, .6)); m.cyl(0, .01, .035, .232, .05, band, 28, .226); m.box(0, -.225, .035, .07, .02, .055, 'gold', .01, gloss=.8); m.pop()
SB, SB2, WR, WR2 = '#e8eef4', '#b9c6d2', '#3d4f8a', '#f2e6cc'
def katana(m, x=0, y=0, z=0, s=1, ry=0, rz=0, L=1.15, wrap=WR, glow=0, bare=1):              # stands up, the edge to the right
    m.push(x, y, z, rz, s, 0, ry); N_ = 14; bm = bmesh.new(); rows = []
    for k in range(N_ + 1):
        t = k / N_; b = .075 * t * t; w = .05 * (1 if t < .9 else (1 - t) / .1 + .02); h = .1 + L * t; o = .02 * (1 if t < .9 else (1 - t) / .1 + .02); rows.append([bm.verts.new(q) for q in ((-w - b, -o, h), (-w - b, o, h), (.35 * w - b, o * .9, h + .0), (w - b, 0, h + (.05 if t > .89 else 0) * 0), (.35 * w - b, -o * .9, h))])
    for k in range(N_):
        for j in range(5): bm.faces.new((rows[k][j], rows[k][(j + 1) % 5], rows[k + 1][(j + 1) % 5], rows[k + 1][j]))
    bm.faces.new(rows[0]); bm.faces.new(rows[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.normal_update(); m.add(bm, SB, glow, 1)
    m.tube([(-.075 * t * t + .022, -.021, .12 + L * t) for t in [k / 14 for k in range(13)]], .006, SB2, 5, glow, .9); m.box(0, 0, .05, .09, .05, .08, 'gold', .012, gloss=.9); m.cyl(0, 0, .03, .125, .035, 'gold', 26, bev=.012, gloss=.85); m.cyl(0, 0, .026, .1, .043, '#4a3a2a', 22)
    m.cyl(0, 0, -.42, .046, .45, WR2, 16, .05); [m.box(0, 0, -.4 + k * .072, .112, .112, .034, wrap, .012, (0, (.5 if k % 2 else -.5), PI / 4)) for k in range(6)]; m.cyl(0, 0, -.46, .058, .05, 'gold', 18, bev=.015, gloss=.85); m.pop()
def scabbard(m, x=0, y=0, z=0, s=1, ry=0, L=1.15, c='#2f3350'): m.push(x, y, z, 0, s, 0, ry); m.tube([(-.075 * t * t, 0, .1 + L * t) for t in [k / 14 for k in range(15)]], [.07] * 13 + [.066, .055], c, 14, 0, .7); m.cyl(0, 0, .06, .078, .06, 'gold', 20, bev=.012, gloss=.8); m.ring(-.01, 0, .38, .074, .016, '#c23a44', 20, 7); m.tube([(.07, -.02, .38), (.15, -.05, .28), (.13, -.05, .16)], .018, '#c23a44', 7); m.pop()
def swish(m, P, w=.05, c='white', e=.8): m.tube(P, [w * S(PI * (k + .4) / (len(P) - .2)) ** .7 + .002 for k in range(len(P))], c, 6, e)
def arc_(x, z, r, a0, a1, y=0, n_=18, sq=1): return [(x + r * CO(a0 + (a1 - a0) * k / n_), y, z + r * sq * S(a0 + (a1 - a0) * k / n_)) for k in range(n_ + 1)]
PK, PK2 = '#f7b6cc', '#ee8fb0'
def petal(m, x, z, r=.05, a=0, y=0, c=PK): m.push(x, y, z, 0, 1, .4, a); m.ball(0, 0, 0, r, c, 2, (1, .35, .62)); m.pop()
def bloom(m, x, z, r=.12, y=0, c=PK, a0=0): [m.ball(x + r * .62 * S(a0 + k * math.tau / 5), y, z + r * .62 * CO(a0 + k * math.tau / 5), r * .46, c, 2, (1, .4, 1)) for k in range(5)]; m.ball(x, y - r * .2, z, r * .22, '#ffd84a', 2, emit=.3)
def halves(m, k='house', x=0, y=0, z=0, s=1, gap_=.12, r=.3, cut=.42, tilt=.34):               # a building in two pieces, the upper one sliding off
    for up in (0, 1):
        q = Model('q'); mini(q, A[k], 0, 0, 0, 1, r); bm = bmesh.new(); lay = bm.faces.layers.int.new('c'); V = [bm.verts.new(v) for v in q.v]; keys = []
        for f, c in zip(q.f, q.c):
            if c not in keys: keys.append(c)
            try: bm.faces.new([V[i] for i in f])[lay] = keys.index(c)
            except ValueError: pass
        no = Vector((-S(tilt), 0, CO(tilt))); bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, cut), plane_no=no, clear_inner=bool(up), clear_outer=not up)
        T = m.st[-1] @ Matrix.Translation((x + up * gap_ * 1.5, y, z + up * gap_ * .75)) @ Euler((0, up * .26, 0)).to_matrix().to_4x4() @ Matrix.Scale(s, 4); b0 = len(m.v); bm.verts.index_update(); m.v += [T @ v.co for v in bm.verts]
        for F_ in bm.faces: m.f.append([b0 + v.index for v in F_.verts]); m.c.append(keys[F_[lay]])
        edge = [e for e in bm.edges if len(e.link_faces) == 1 and all(abs((v.co - Vector((0, 0, cut))).dot(no)) < 1e-3 for v in e.verts)]
        if edge:
            pts = list({tuple(round(c, 4) for c in v.co): v.co.copy() for e in edge for v in e.verts}.values()); ce = sum(pts, Vector()) / len(pts); ux = Vector((CO(tilt), 0, S(tilt))); pts.sort(key=lambda p: math.atan2((p - ce).y, (p - ce).dot(ux))); b0 = len(m.v); m.v += [T @ ce] + [T @ p for p in pts]; L = len(pts)
            for i in range(L): a_, b_ = b0 + 1 + i, b0 + 1 + (i + 1) % L; m.f.append([b0, a_, b_] if not up else [b0, b_, a_]); m.c.append((*hx('#fff3d6'), 130, 0))
        bm.free()
# ---- the Gunslinger's cards
@n('gshot')
def _(m): revolver(m, -.12, 0, .34, .92, -.12); flash(m, .74, .53, 1.05, 0, -.12)
@n('gtwo')
def _(m): [(shell(m, x, 0, z, .78, 1.35, tip='#c9744a'), zip_(m, x - .75, z - .03, x - .1, z + .02)) for x, z in ((.0, .74), (.1, .3))]; [zip_(m, x, z, x + .4, z + .05, 0, 'white', .018) for x, z in ((-.62, .62), (-.55, .16))]
@n('gload')
def _(m): drum(m, -.04, .1, .46, 1.05, 4, .3); shell(m, .38, -.3, .56, .72, -2.2); shell(m, .46, -.3, .1, .72, -1.9)
@n('gfire')
def _(m): flame(m, 0, .16, .12, 1.45); shell(m, -.19, -.1, .02, 1.3, -.12, tip='#ff6a2a'); shell(m, .2, -.12, .02, 1.3, .12, tip='#ff6a2a')
@n('gric')
def _(m): P = [(-.6, .12), (-.12, .62), (.22, .2), (.6, .86)]; [m.tube([(a[0], 0, a[1]), (b[0], 0, b[1])], [.018, .03], '#ffd84a', 7, .8) for a, b in zip(P, P[1:])]; [star(m, x, z, .15, '#fff0a0', -.04, .9) for x, z in P[1:3]]; m.push(.56, -.05, .82, 0, 1, 0, .62); shell(m, 0, 0, -.18, .7); m.pop(); m.box(-.12, .06, .7, .4, .12, .08, 'stone2', .02); m.box(.22, .06, .04, .4, .12, .08, 'stone2', .02)
@n('gspin')
def _(m): drum(m, 0, .1, .48, .98, 6, .2, tips={0: '#ff5a4a'}); [(m.tube(arc_(0, .48, .56, a, a + 1.9, -.05), [.012 + .03 * k / 18 for k in range(19)], 'white', 7, .7), m.push(.56 * CO(a + 1.96), -.05, .48 + .56 * S(a + 1.96), 0, 1, 0, -(a + 1.96)), m.cyl(0, 0, -.02, .085, .16, 'white', 14, 0, emit=.6), m.pop()) for a in (.4, .4 + PI)]
@n('gsilv')
def _(m): aura(m, .5, .5, .3, 14, '#cfe4ff'); shell(m, 0, 0, 0, 1.75, .12, tip='#f4f8ff', case='#cdd8e6', gl=1); star(m, -.3, .82, .12, 'white', -.3, .9); star(m, .3, .3, .08, 'white', -.3, .9)
@n('gblast')
def _(m): [m.tube([(0, .12, .46), (.62 * CO(a), .12, .46 + .56 * S(a))], [.17, .01], c, 9, .7) for a, c in [(k * math.tau / 11, ('#ff7a2a', '#ffc23a')[k % 2]) for k in range(11)]]; m.ball(0, .1, .46, .27, '#ffd84a', 3, jig=.06, emit=.8); shell(m, 0, -.24, .12, 1.25, .1, tip='#e0402e', case='#8a3a30'); [m.box(-.0 + .01 * k, -.345, .3 + k * .12, .235, .03, .045, '#f4d24a', .005, (0, .1, 0)) for k in range(2)]
@n('gfan')
def _(m): [(m.push(-.16, .14 - k * .02, .3, 0, 1, 0, a), revolver(m, 0, 0, 0, .74, metal=c, dark=d), m.pop()) for k, (a, c, d) in enumerate(((-.95, '#aab4c0', '#8b95a3'), (.12, '#97a2ae', '#76808e')))]; revolver(m, -.16, -.2, .3, .84, -.42); flash(m, .5, .82, .8, -.2, -.42); [zip_(m, .3, z, .68, z2, -.1) for z, z2 in ((.5, .56), (.24, .16))]
@n('gnoon')
def _(m): m.ball(0, .3, .74, .34, '#ffb42e', 4, (1, .3, 1), emit=.7); [m.tube([(.4 * CO(a), .3, .74 + .4 * S(a)), (.55 * CO(a), .3, .74 + .55 * S(a))], [.032, .008], '#ffd35a', 7, .7) for a in [k * math.tau / 12 for k in range(12)]]; m.box(0, .05, 0, 1.05, .5, .07, '#e0b070', .03); m.cyl(-.3, 0, .06, .065, .52, GE, 16, .06, bev=.03); [(m.tube([(-.3, 0, z), (-.3 + a * .15, 0, z), (-.3 + a * .16, 0, z + .16)], .042, GE, 10)) for a, z in ((-1, .26), (1, .34))]; stetson(m, .2, -.1, .34, .72, ry=.08); revolver(m, .24, -.2, .2, .46, .0)
@n('lc_gun')
def _(m): aura(m, .5, .56); revolver(m, -.16, 0, .38, .98, -.14, metal='#f6c044', dark='#d08f22', grip='#fbf1dc', brass='#fff0b0'); [star(m, x, z, r, 'white', -.25, .9) for x, z, r in ((-.42, .84, .1), (.4, .2, .08), (.42, .78, .07))]
@n('q_barrel')
def _(m): revolver(m, -.3, 0, .34, .72, -.3); m.push(-.3, 0, .34, 0, .72, 0, -.3); m.cyl(.78, 0, .13, .062, .5, IR, 20, rot=(0, PI / 2, 0), bev=.008, gloss=.75); m.cyl(1.24, 0, .13, .078, .1, 'gold', 20, rot=(0, PI / 2, 0), bev=.012, gloss=.85); m.pop(); star(m, .56, .9, .11, G, -.1)
@n('q_notch')
def _(m): m.push(0, 0, 0, 0, 1, 0, .22); m.box(0, 0, .02, .4, .2, .92, LE, .09, top=.86); m.box(0, 0, -.06, .46, .24, .12, BR, .04, gloss=.8); [m.box(0, -.1, .24 + k * .13, .3, .05, .045, '#3f2214', .008, (0, .0, 0)) for k in range(4)]; m.box(.02, -.11, .44, .055, .05, .5, '#f0d9a0', .01, (0, -.95, 0)) if False else None; m.pop(); m.push(.42, -.2, .3, 0, 1, 0, -.5); m.box(0, 0, 0, .09, .05, .42, SB, .015, top=.3, gloss=.9); m.box(0, 0, -.26, .1, .08, .27, 'wood', .03); m.pop()
@n('q_spurs')
def _(m): m.box(-.1, 0, .0, .72, .26, .09, '#4a2c1c', .03); m.box(.12, 0, .07, .46, .25, .2, LE, .09); m.box(-.24, 0, .07, .34, .27, .62, LE, .08); m.box(-.24, 0, .66, .38, .3, .09, LE2, .03); [m.box(-.24, -.14, .3 + k * .12, .2, .03, .03, BR, .01, gloss=.8) for k in range(3)]; m.tube([(-.42, -.02, .24), (-.56, -.02, .26)], .03, 'gold', 8, 0, .8); m.cyl(-.6, .02, .26, .06, .04, 'gold', 16, rot=(PI / 2, 0, 0), gloss=.8); [m.tube([(-.6, 0, .26), (-.6 + .17 * CO(a), 0, .26 + .17 * S(a))], [.04, .005], 'gold', 6, .1, .8) for a in [k * math.tau / 8 for k in range(8)]]
# ---- the Samurai's cards
@n('scut')
def _(m): halves(m, 'house', -.02, .1, 0, 1.05, .16, .35, .42, .3); swish(m, [(-.7 + 1.4 * t, -.45, .24 + .52 * t) for t in [k / 14 for k in range(15)]], .045)
@n('sdeep')
def _(m): halves(m, 'office', -.04, .1, 0, .82, .14, .3, .66, .42); [swish(m, [(-.62 + 1.25 * t, -.42, .2 + d + .62 * t) for t in [k / 14 for k in range(15)]], w) for d, w in ((.0, .05), (.12, .026))]
@n('sharpn')
def _(m): m.box(0, .02, 0, .9, .42, .16, '#8d99a5', .03); m.box(0, .02, .15, .86, .38, .03, '#aeb9c4', .01); m.push(-.5, -.1, .22, 0, .92, 0, 1.32); katana(m, 0, 0, .0, 1, 0); m.pop(); [star(m, x, z, r, '#ffe58a', -.35, .9) for x, z, r in ((.0, .62, .12), (.2, .82, .08), (-.16, .8, .06))]
@n('sbreath')
def _(m): m.cyl(0, .02, 0, .5, .08, '#c23a44', 36, .47, bev=.03); m.ball(0, .02, .3, .26, '#3d4f8a', 3, (1.35, 1, .8)); m.ball(0, .02, .52, .19, '#3d4f8a', 3, (1.1, .9, 1)); m.ball(0, 0, .83, .19, '#f0c8a0', 3); m.ball(0, .05, .9, .185, '#2a2430', 3, (1.02, .9, .78)); m.ball(0, .06, 1.08, .065, '#2a2430', 2); [m.tube([(a * .1, -.165, .84), (a * .07, -.182, .82), (a * .035, -.186, .84)], .011, 'dark', 6) for a in (-1, 1)]; m.ball(0, -.19, .79, .024, '#dcae84', 2); m.tube([(-.035, -.178, .74), (0, -.184, .728), (.035, -.178, .74)], .009, '#8a3f38', 6); [m.ball(a * .11, -.24, .3, .07, '#f0c8a0', 2) for a in (-1, 1)]; [m.tube(arc_(a * .46, .66, .13, -PI / 2, PI * .9 if a > 0 else -PI * 1.9 + PI * 0, -.1, 16), .02, 'white', 6, .6) for a in (1,)]; m.tube(arc_(-.46, .66, .13, -PI / 2, -PI * 1.9, -.1, 16), .02, 'white', 6, .6)
@n('sround')
def _(m): m.cyl(0, 0, 0, .3, .07, '#8fc25c', 28, bev=.02); m.push(0, 0, .12, 0, .62, 0, 0); katana(m, .0, 0, .46, 1); m.pop(); m.push(0, 0, .28, 0, 1, .34); [m.tube([(r * CO(a0 + 5.2 * k / 40), r * S(a0 + 5.2 * k / 40), 0) for k in range(41)], [.004 + w * (k / 40) for k in range(41)], 'white', 7, .8) for r, a0, w in ((.6, .7, .06), (.5, 1.1, .03))]; m.pop()
@n('sheavy')
def _(m): m.box(0, .1, 0, 1.0, .62, .2, 'stone2', .04); [m.box(x, -.18, .12, .05, .1, .12, '#4a4450', .005, (0, a, 0)) for x, a in ((-.05, .3), (.08, -.4))]; m.push(.22, -.1, .98, 0, 1.0, 0, PI + .36); katana(m, 0, 0, -.1, 1.05, L=.95); m.pop(); [m.tube([(-.13, -.14, .2), (x, -.14, z)], [.05, .006], '#ffd84a', 7, .8) for x, z in ((-.5, .42), (-.46, .24), (.2, .3), (-.3, .56))]
@n('siaido')
def _(m): scabbard(m, .42, .06, -.04, .92, -.75); katana(m, -.36, -.1, .08, .92, .62); m.tube([(-.1 + .0 * k, -.2, .1) for k in range(2)], .001, 'white', 4); star(m, .3, .94, .2, 'white', -.3, .95); star(m, .12, .5, .09, 'white', -.3, .9)
@n('swounds')
def _(m): mini(m, A['house2'] if 'house2' in A else A['house'], 0, .1, 0, 1.15, .3); [swish(m, [(x - .22, -.42, z - .14 + .0), (x - .08, -.44, z - .05), (x + .08, -.44, z + .06), (x + .22, -.42, z + .14)], .04, '#ff5a5a', .7) for x, z in ((-.18, .3), (.16, .42), (.0, .6))]; [petal(m, x, z, .055, a, -.4) for x, z, a in ((-.5, .8, .4), (.48, .86, -.6), (.54, .24, 1))]
@n('snine')
def _(m): [m.box((x - 1) * .37, (y - 1) * .37, .0 + (.05 if (x + y) % 2 else 0), .32, .32, .13, '#8fc25c', .025) for x in range(3) for y in range(3)]; [mini(m, A[k], (x - 1) * .37, (y - 1) * .37, .13 + (.05 if (x + y) % 2 else 0), .34, r) for x, y, k, r in ((0, 0, 'hut', .4), (2, 0, 'house', .3), (1, 1, 'office', .2), (0, 2, 'house', .5), (2, 2, 'hut2', .1))]; [m.tube([(a * .185, -.75, .16), (a * .185, .75, .16)], .018, 'white', 6, .8) for a in (-1, 1)]; [m.tube([(-.75, a * .185, .16), (.75, a * .185, .16)], .018, 'white', 6, .8) for a in (-1, 1)]
@n('lc_sam')
def _(m): aura(m, .54, .56); P = [(.44 * S(t * 7.2) * (1 - .35 * t), -.02 - .1 * CO(t * 7.2), .06 + .92 * t) for t in [k / 30 for k in range(31)]]; m.tube(P, [.03 + .085 * S(PI * min(1, .12 + k / 30 * .95)) for k in range(31)], '#c23a44', 12, 0, .5); [m.cyl(P[k][0], P[k][1] - .02, P[k][2] + .07, .03, .08, 'gold', 6, 0) for k in range(3, 28, 2)]; hx_, hy, hz = P[-1]; m.ball(hx_, hy - .05, hz + .05, .15, '#c23a44', 3, (1, 1.2, .85)); m.ball(hx_, hy - .2, hz + .0, .095, '#d8525a', 3, (1.1, 1, .7)); [(m.tube([(hx_ + a * .08, hy, hz + .14), (hx_ + a * .16, hy + .05, hz + .3)], [.025, .008], 'gold', 7, 0, .7), m.ball(hx_ + a * .075, hy - .15, hz + .1, .036, 'white', 2), m.ball(hx_ + a * .075, hy - .18, hz + .1, .018, 'dark', 1), m.tube([(hx_ + a * .07, hy - .26, hz), (hx_ + a * .24, hy - .3, hz + .04), (hx_ + a * .3, hy - .28, hz - .06)], .01, 'gold', 5)) for a in (-1, 1)]; katana(m, -.02, -.32, .1, .66, .5)
@n('q_steadyh')
def _(m): hand_(m, .0, .3, 1.35); m.push(-.05, -.24, .44, 0, .9, 0, 1.45); katana(m, 0, 0, -.12, 1.0, L=1.0); m.pop()
@n('q_calmm')
def _(m): m.cyl(0, 0, 0, .56, .08, '#7a5a3c', 40, bev=.02); m.cyl(0, 0, .07, .5, .025, '#f2e2bc', 40); [m.ring(.12, .0, .095, r, .012, '#d8c08e', 40, 5) for r in (.2, .28, .36)]; [m.ball(.12, -.02, z, r, c, 3, (1, 1, .55)) for z, r, c in ((.16, .15, '#8d929c'), (.27, .115, '#a9aeb8'), (.355, .08, '#c4c8d0'))]; m.cyl(-.3, .14, .08, .022, .5, 'wood', 8, .012); m.tube([(-.3, .14, .5), (-.16, .1, .68)], .013, 'wood', 6); [bloom(m, x, z, .1, y, a0=a) for x, z, y, a in ((-.3, .64, .06, 0), (-.14, .74, .02, .5), (-.4, .5, .06, .9))]
@n('q_bloss')
def _(m): m.tube([(-.56, .06, .1), (-.24, .04, .34), (.08, .05, .46), (.46, .02, .82)], [.06, .05, .038, .018], 'wood2', 10); m.tube([(-.1, .05, .4), (-.2, .02, .66), (-.16, .0, .84)], [.032, .022, .012], 'wood2', 8); m.tube([(.18, .04, .54), (.42, .02, .5)], [.026, .012], 'wood2', 8); [bloom(m, x, z, r, -.08, c, a) for x, z, r, c, a in ((-.18, .8, .2, PK, 0), (.08, .54, .22, PK, .4), (.46, .84, .2, PK, .8), (.42, .48, .17, PK2, .2), (-.34, .32, .18, PK2, .6), (-.3, .6, .13, PK, 1))]; [petal(m, x, z, .055, a, -.12) for x, z, a in ((-.04, .16, .5), (.26, .2, -.7), (.52, .14, .2))]
# ---- the gods themselves
more2.SK += ['#e2a880', '#f2cda6']; K1, K2 = len(more2.SK) - 2, len(more2.SK) - 1; more2.more.NC.update({K1: '#c98a62', K2: '#dcae84'}); exec(more2.more.src, more2.more.FA.__dict__); head = more2.more.FA.head
@n('g_gun')
def _(m):
    body(m, '#a86a3e', '#c23a3a', w=1.12); [m.box(a * .13, -.31 + .0, .02, .12, .06, .34, '#7a4a2a', .02, (a * 0 - .22, 0, a * .3)) for a in (-1, 1)]; m.box(0, -.35, -.04, .8 * .62, .06, .07, LE2, .02); m.box(0, -.39, -.045, .12, .03, .09, 'gold', .015, gloss=.85); star(m, -.17, .24, .075, 'gold', -.36, .15)
    head(m, K1, eyes='#3a2a1a', nose=1.35, brow='#4a2f1c', mouth=None); more2.more.FA.stache(m, '#5a3a22', 1.35); m.ring(0, -.01, .39, .22, .07, '#c23a3a', 30, 9); m.push(0, -.24, .34, 0, 1, -.25); m.poly([(-.13, .06), (.13, .06), (0, -.17)][::-1], 0, .03, '#c23a3a'); m.pop(); m.push(0, -.25, .33, 0, 1, PI / 2 - .2); m.poly([(-.14, .05), (0, -.17), (.14, .05)], -.02, .04, '#c23a3a'); m.pop()
    stetson(m, 0, .03, .76, .98, rx=-.06); m.ball(.5, -.24, .22, .085, more2.SK[K1], 2); revolver(m, .56, -.26, .36, .5, -.5); m.ball(-.47, -.2, .12, .085, more2.SK[K1], 2); shell(m, -.5, -.27, .1, .42, .2)
@n('g_sam')
def _(m):
    body(m, '#2f3a66', 'gold', w=1.12); [(m.box(0, -.3 + z * -.0 - (.36 - z) * .22, z - .06, .42 + (.3 - z) * .5, .05, .075, '#c23a44' if k % 2 else '#8e2832', .015, (-.32, 0, 0))) for k, z in enumerate((.26, .165, .07))]
    for a in (-1, 1):
        m.push(a * .27, -.0, .3, 0, 1, 0, a * .6); [m.box(a * .03 * k, 0, -.085 * k, .23, .3, .075, '#8e2832' if k % 2 else '#c23a44', .02) for k in range(3)]; m.pop()
    head(m, K2, eyes='#2a2028', nose=1, brow='#2a2430', mouth='flat'); m.ball(0, .05, .74, .315, '#2f3a66', 3, (1, 1, .82)); m.cyl(0, .02, .76, .34, .05, '#8e2832', 30, .32, bev=.015); [m.box(a * .3, .06, .5, .06, .26, .28, '#8e2832', .02, (0, a * -.3, 0)) for a in (-1, 1)]; [m.tube([(a * .05, -.31, .82), (a * .2, -.34, .98), (a * .24, -.32, 1.2)], [.045, .04, .01], 'gold', 9, 0, .85) for a in (-1, 1)]; m.ball(0, -.31, .84, .07, 'gold', 3, (1, .5, 1), gloss=.85); m.ball(0, .05, 1.0, .05, 'gold', 2, gloss=.8)
    m.ball(.48, -.22, .2, .085, more2.SK[K2], 2); katana(m, .5, -.24, .32, .62, .2); m.ball(-.47, -.2, .14, .085, more2.SK[K2], 2); [petal(m, x, z, .045, a, -.2) for x, z, a in ((-.52, .74, .4), (-.62, .42, -.5), (-.42, 1.02, .9))]
# ---- on the island: they lie along +x
import fused
@fused.a('revolver')
def rev_(m): revolver(m, 0, 0, 0, 1.25)
@fused.a('katana')
def kat_(m): m.push(-.3, 0, 0, 0, 1, 0, PI / 2); katana(m, 0, 0, 0, 1.15); m.pop()
@fused.a('bullet')
def bul_(m): m.push(0, 0, 0, 0, 1, 0, PI / 2); shell(m, 0, 0, -.25, 1); m.pop()
NEW = ['gun', 'sam']
if __name__ == '__main__':
    import numpy as np; bad = []; want = sys.argv[1].split(',') if len(sys.argv) > 1 else list(Z)
    for k in want:
        try: m = Model(k); Z[k](m); P, N, K = finish(m, 32, .3, False, .62); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e:
            import traceback; bad.append(f'{k}: {type(e).__name__} {e} ' + traceback.format_exc().strip().split('\n')[-3][-90:])
    for k in NEW:
        if 'g_' + k in want:
            try: golden(k)
            except Exception as e: bad.append(f'gold {k}: {type(e).__name__} {e}')
    print('BAD', bad); open(HERE + '/names15.txt', 'w').write(','.join(list(Z) + ['q_lb_' + k for k in NEW])); print(len(Z))
