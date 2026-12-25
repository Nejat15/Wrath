# A tiny modelling kit: parts are collected with a colour, joined, shaded by ray casting, and exported for the browser.
import bpy, bmesh, math, random, numpy as np
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree
RND = random.Random(5)
def hx(c): c = c.lstrip('#'); c = ''.join(q * 2 for q in c) if len(c) == 3 else c; return tuple(int(c[i:i+2], 16) for i in (0, 2, 4))
C = dict(wall='#f3e4c6', wall2='#e6cfa6', roof='#d4553a', roof2='#b9432f', blue='#3f6cb5', blue2='#2f5290', wood='#8a5a38', wood2='#6b432a', dark='#3b2b2a', stone='#b8b2a6', stone2='#938d84', stone3='#6f6a68', gold='#f0b93a', gold2='#c98f22', win='#ffd77a', fire='#ff8a2e', white='#fbf6ea', green='#5f9a43', green2='#4b8338', green3='#7fb551', leaf='#6fae45', trunk='#7a5236', hay='#e2b85a', hay2='#c4953f', red='#cf3f33', purple='#5c3f86', purple2='#3f2b61', night='#2b2438', night2='#3d3350', cyan='#6fe0e6', teal='#2f8f93', pink='#ee9bb4', skin='#f0c39a', rock='#8f8a86', rock2='#77716f', snow='#f7fbff', ghost='#8df0b0', cloth='#efe6d2')
class Model:
    def __init__(s, name): s.name = name; s.v = []; s.f = []; s.c = []; s.st = [Matrix.Identity(4)]
    def push(s, x=0, y=0, z=0, rz=0, sc=1, rx=0, ry=0): s.st.append(s.st[-1] @ Matrix.Translation((x, y, z)) @ Euler((rx, ry, rz)).to_matrix().to_4x4() @ Matrix.Scale(sc, 4)); return s
    def pop(s): s.st.pop(); return s
    def __enter__(s): return s
    def __exit__(s, *a): s.pop()
    def add(s, bm, col, emit=0, gloss=0, M=None):
        T = s.st[-1] @ (M or Matrix.Identity(4)); k = len(s.v); bm.verts.index_update(); s.v += [T @ v.co for v in bm.verts]; flip = T.determinant() < 0
        for f in bm.faces: q = [k + v.index for v in f.verts]; s.f.append(q[::-1] if flip else q); s.c.append((*hx(C.get(col, col)), int(emit * 255), int(gloss * 255)))
        bm.free()
    def _m(s, x, y, z, rot): return Matrix.Translation((x, y, z)) @ Euler(rot).to_matrix().to_4x4()
    def box(s, x, y, z, a, b, c, col, bev=.012, rot=(0, 0, 0), top=1, emit=0, gloss=0):   # x,y centre, z bottom
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
        for v in bm.verts:
            t = top if v.co.z > 0 else 1; v.co = Vector((v.co.x * a * t, v.co.y * b * t, (v.co.z + .5) * c))
        if bev: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bev, a * .3, b * .3, c * .3), segments=1, affect='EDGES')
        s.add(bm, col, emit, gloss, s._m(x, y, z, rot))
    def cyl(s, x, y, z, r, h, col, n=14, r2=None, bev=0, rot=(0, 0, 0), emit=0, gloss=0):
        bm = bmesh.new(); r2 = r if r2 is None else r2; bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=max(r2, .0001), depth=h); bmesh.ops.translate(bm, vec=(0, 0, h / 2), verts=bm.verts)
        if r2 < .001: bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.001)
        if bev: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if len(e.link_faces) == 2 and any(len(f.verts) > 4 for f in e.link_faces)], offset=bev, segments=2, affect='EDGES')
        s.add(bm, col, emit, gloss, s._m(x, y, z, rot))
    def ball(s, x, y, z, r, col, sub=2, sc=(1, 1, 1), jig=0, emit=0, gloss=0, rot=(0, 0, 0)):
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
        for v in bm.verts: k = 1 + (RND.random() - .5) * jig; v.co = Vector((v.co.x * sc[0] * k, v.co.y * sc[1] * k, v.co.z * sc[2] * k))
        s.add(bm, col, emit, gloss, s._m(x, y, z, rot))
    def gable(s, x, y, z, a, b, h, col, o=.03, rz=0):     # ridge along x
        X, Y = a / 2 + o, b / 2 + o; t = .035; bm = bmesh.new(); pr = [(-Y, -.01), (0, h), (Y, -.01), (Y - t * .4, -.01 - t), (0, h - t * 1.3), (-Y + t * .4, -.01 - t)]
        L = [bm.verts.new((-X, p, q)) for p, q in pr]; Q = [bm.verts.new((X, p, q)) for p, q in pr]; n = len(pr)
        for i in range(n): j = (i + 1) % n; bm.faces.new((L[i], Q[i], Q[j], L[j]))
        for S in (L, Q): bm.faces.new((S[0], S[1], S[4], S[5])); bm.faces.new((S[1], S[2], S[3], S[4]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); s.add(bm, col, 0, 0, s._m(x, y, z, (0, 0, rz)))
    def wedge(s, x, y, z, a, b, h, col, rz=0):            # the wall triangle under a gable
        bm = bmesh.new(); X, Y = a / 2, b / 2; V = [bm.verts.new(p) for p in [(-X, -Y, 0), (-X, Y, 0), (-X, 0, h), (X, -Y, 0), (X, Y, 0), (X, 0, h)]]
        for q in [(0, 2, 1), (3, 4, 5), (0, 3, 5, 2), (1, 2, 5, 4)]: bm.faces.new([V[i] for i in q])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); s.add(bm, col, 0, 0, s._m(x, y, z, (0, 0, rz)))
    def pyr(s, x, y, z, r, h, col, n=4, rz=None, r2=0): s.cyl(x, y, z, r, h, col, n, r2, rot=(0, 0, math.pi / n if rz is None else rz))
    def ring(s, x, y, z, R, r, col, n=18, m=8, rot=(0, 0, 0), emit=0, gloss=0, arc=1):
        bm = bmesh.new(); rows = []
        for i in range(n if arc == 1 else n + 1):
            a = i / n * math.tau * arc; rows.append([bm.verts.new(((R + r * math.cos(b)) * math.cos(a), (R + r * math.cos(b)) * math.sin(a), r * math.sin(b))) for b in [j / m * math.tau for j in range(m)]])
        for i in range(n):
            A, B = rows[i], rows[(i + 1) % len(rows)]
            for j in range(m): bm.faces.new((A[j], B[j], B[(j + 1) % m], A[(j + 1) % m]))
        if arc != 1: bm.faces.new(rows[0]); bm.faces.new(rows[-1][::-1])
        s.add(bm, col, emit, gloss, s._m(x, y, z, rot))
    def tube(s, pts, r, col, n=8, emit=0, gloss=0):
        bm = bmesh.new(); rows = []; P = [Vector(p) for p in pts]; rr = r if hasattr(r, '__len__') else [r] * len(P); up = Vector((.13, .21, 1)).normalized()
        for i, p in enumerate(P):
            d = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); u = d.cross(up).normalized() if abs(d.dot(up)) < .98 else d.cross(Vector((1, 0, 0))).normalized(); w = d.cross(u); rows.append([bm.verts.new(p + (u * math.cos(b) + w * math.sin(b)) * rr[i]) for b in [j / n * math.tau for j in range(n)]])
        for i in range(len(P) - 1):
            for j in range(n): bm.faces.new((rows[i][j], rows[i][(j + 1) % n], rows[i + 1][(j + 1) % n], rows[i + 1][j]))
        bm.faces.new(rows[0]); bm.faces.new(rows[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); s.add(bm, col, emit, gloss)
    def flag(s, x, y, z, h, col, l=.2, w=.11, pole='wood2', rz=0):
        with s.push(x, y, z, rz):
            s.cyl(0, 0, 0, .011, h, pole, 6); s.ball(0, 0, h, .017, 'gold', 1); bm = bmesh.new(); n = 5; A = []
            for sd in (-1, 1): A.append([[bm.verts.new((.01 + t / n * l, .018 * math.sin(t / n * 5) + sd * .004, h - .015 - q * w * (1 - .35 * t / n) - .175 * w * t / n * 1)) for q in (0, 1)] for t in range(n + 1)])
            for k, sd in enumerate((-1, 1)):
                for t in range(n): q = (A[k][t][0], A[k][t][1], A[k][t + 1][1], A[k][t + 1][0]); bm.faces.new(q if sd < 0 else q[::-1])
            s.add(bm, col)
    def poly(s, pts, z, h, col, emit=0, gloss=0, bev=0, top=None):    # upright prism from an outline
        bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, y, 0)) for x, y in pts]); e = bmesh.ops.extrude_face_region(bm, geom=[f]); V = [g for g in e['geom'] if isinstance(g, bmesh.types.BMVert)]; bmesh.ops.translate(bm, vec=(0, 0, h), verts=V)
        if top:
            for v in V: v.co.x *= top; v.co.y *= top
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        if bev: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if all(v in V for v in e.verts)], offset=bev, segments=2, affect='EDGES')
        s.add(bm, col, emit, gloss, Matrix.Translation((0, 0, z)))
    # ---- finished pieces ----
    def house(s, x, y, z=0, w=.3, d=.24, h=.2, rh=.17, rz=0, wall='wall', roof='roof', win=1, chim=1, beam=1):
        with s.push(x, y, z, rz):
            s.box(0, 0, 0, w, d, h, wall, .008); s.wedge(0, 0, h - .004, w - .01, d, rh, wall); s.gable(0, 0, h, w, d, rh, roof)
            if beam:
                for a in (-1, 1): s.box(a * (w / 2), -d / 2, 0, .022, .022, h, 'wood', 0); s.box(a * (w / 2), d / 2, 0, .022, .022, h, 'wood', 0)
            s.box(0, -d / 2 - .004, 0, .062, .016, .115, 'wood2', 0)
            if win:
                for a in (-1, 1): s.box(a * w * .3, -d / 2 - .003, h * .45, .05, .012, .06, 'win', 0, emit=.55); s.box(a * (w / 2 + .003), 0, h * .45, .012, .055, .065, 'win', 0, emit=.55)
            if chim: s.box(w * .27, d * .12, h + .02, .05, .05, rh + .05, 'stone2', .006); s.box(w * .27, d * .12, h + rh + .055, .064, .064, .022, 'stone3', .004)
    def tower(s, x, y, z, r, h, col='stone', cap='roof', ch=None, n=12, bat=1, win=1, flag=None):
        with s.push(x, y, z):
            s.cyl(0, 0, 0, r * 1.06, h, col, n, r * .96); s.cyl(0, 0, h - .012, r * 1.18, .05, 'stone2' if col == 'stone' else col, n)
            if bat and not cap:
                for i in range(6): a = i / 6 * math.tau; s.box(r * math.cos(a), r * math.sin(a), h + .035, r * .42, r * .3, .05, col, .006, (0, 0, a + math.pi / 2))
            if cap: s.cyl(0, 0, h + .036, r * 1.32, ch or r * 2.3, cap, n, 0); s.ball(0, 0, h + .036 + (ch or r * 2.3), r * .12 + .006, 'gold', 1, gloss=.8)
            if win: s.box(0, -r * .99, h * .6, r * .32, .03, r * .55, 'win', 0, emit=.6)
            if flag: s.flag(0, 0, h + .03 + (ch or r * 2.3) * (1 if cap else 0), .2, flag, .17, .09)
    def tree(s, x, y, r, col='green2', kind=0):
        if kind == 0:
            s.cyl(x, y, 0, r * .18, r * .6, 'trunk', 6)
            for k in range(3): s.cyl(x, y, r * (.42 + k * .62), r * (.82 - k * .2), r * .95, col if k % 2 == 0 else 'green', 8, 0, rot=(0, 0, k * .4 + x * 9))
        else: s.cyl(x, y, 0, r * .16, r * .9, 'trunk', 6); s.ball(x, y, r * 1.35, r * .78, col, 2, (1, 1, .95), .13); s.ball(x + r * .4, y - r * .25, r * 1.05, r * .48, col, 1, (1, 1, .9), .1)
def finish(m, rays=56, reach=.75, floor=True, lo=.36):
    """corner normals (smooth under 38 degrees), then soft shade from nearby geometry -> triangles"""
    V = [Vector(v) for v in m.v]; F = m.f; bv = BVHTree.FromPolygons(V, F); FN = []; FA = []
    for f in F:
        n = Vector((0, 0, 0)); a = V[f[0]]
        for i in range(1, len(f) - 1): n += (V[f[i]] - a).cross(V[f[i + 1]] - a)
        FA.append(n.length); FN.append(n.normalized() if n.length > 1e-12 else Vector((0, 0, 1)))
    vf = [[] for _ in V]
    for i, f in enumerate(F):
        for k in f: vf[k].append(i)
    rng = np.random.default_rng(3); u1 = (np.arange(rays) + .5) / rays; ph = np.arange(rays) * 2.39996; rr = np.sqrt(u1); H = np.stack([rr * np.cos(ph), rr * np.sin(ph), np.sqrt(1 - u1)], 1); cache = {}; cos = math.cos(math.radians(38))
    def shade(p, n):
        k = (round(p.x, 3), round(p.y, 3), round(p.z, 3), round(n.x, 1), round(n.y, 1), round(n.z, 1))
        if k in cache: return cache[k]
        t = n.orthogonal().normalized(); b = n.cross(t); o = p + n * .006; occ = 0
        for h in H:
            d = t * h[0] + b * h[1] + n * h[2]; r = bv.ray_cast(o, d, reach)
            if r[0] is not None: occ += 1 - r[3] / reach * .8
            elif floor and d.z < -.02 and o.z > 0 and -o.z / d.z < reach: occ += (1 - (-o.z / d.z) / reach * .8) * .8
        cache[k] = lo + (1 - lo) * (1 - occ / rays) ** 1.15; return cache[k]
    P = []; N = []; K = []
    for i, f in enumerate(F):
        c = m.c[i]; cn = []
        for k in f:
            n = Vector((0, 0, 0))
            for j in vf[k]:
                if FN[j].dot(FN[i]) > cos: n += FN[j] * FA[j]
            cn.append(n.normalized() if n.length > 0 else FN[i])
        sh = [1 if c[3] > 60 else shade(V[k] * .985 + sum((V[q] for q in f), Vector()) / len(f) * .015, FN[i]) for k in f]
        for a in range(1, len(f) - 1):
            for q in (0, a, a + 1):
                P.append(V[f[q]]); N.append(cn[q]); s = sh[q]; K.append((c[0] * (s ** .86), c[1] * s ** .95, c[2] * s ** .8, c[3], c[4]))
    return np.array([tuple(p) for p in P], np.float32), np.array([tuple(n) for n in N], np.float32), np.array(K, np.float32)
