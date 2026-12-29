# the things of the fifteen gods of pantheon.js that stand on the island, made light and put into models.js in front of the figures: python3 export_isl.py. Run export_gods.py after it
import sys, base64, json, re, os, math; NP_ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, NP_)
import bpy, numpy as np
import fused, more16, more17, more18, more19, more20
from kit import Model, finish
NP = NP_ + '/npz'; F = NP_ + '/../src/models.js' if os.path.exists(NP_ + '/../src') else NP_ + '/../models.js'; GOAL = 700; GOALS = dict(cmast=900, ddrag=1300, setz=600, mon1=700, mon2=900, mon3=1000, mon4=1100, mon5=1200, mon6=1500, sharkz=800, camz=900, dozz=700, hallz=900, cowz=900, matchz=300, pebz=120, staffz=260, markz=260, lensz=360, prisz=120, mirr=200, wball=420)
want = [k for q in (more16, more17, more18, more19, more20) for k in q.MODELS.split()]
for k in want: m = Model('z_' + k); fused.A[k](m); P, N, K = finish(m, 24, .12, True, .62); np.savez(f'{NP}/z_{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
s = open(F).read(); head = json.loads(re.search(r'MODEL_INDEX=(\{.*?\});', s).group(1)); data = base64.b64decode(re.search(r'MODEL_DATA="([^"]*)"', s).group(1)); lo = min([v[0] for k, v in head.items() if k[:2] == 'G_' or k[2:] in want] + [len(data)]); data = data[:lo]; head = {k: v for k, v in head.items() if v[0] < lo}
blobs = [data]; off = len(data); tot = 0; kb = 0
for k in want:
    d = np.load(f'{NP}/z_{k}.npz'); P, K = d['P'], d['K']; u, ix = np.unique(np.round(P, 4), axis=0, return_inverse=True); ix = ix.reshape(-1, 3); ok = (ix[:, 0] != ix[:, 1]) & (ix[:, 1] != ix[:, 2]) & (ix[:, 0] != ix[:, 2]); q, fi = np.unique(np.sort(ix, 1), axis=0, return_index=True); keep = np.zeros(len(ix), bool); keep[fi] = 1; keep &= ok
    C = K.reshape(-1, 3, 5)[keep].reshape(-1, 5); T = ix[keep]; me = bpy.data.meshes.new(k); me.vertices.add(len(u)); me.vertices.foreach_set('co', u.astype(np.float32).ravel()); me.loops.add(len(T) * 3); me.loops.foreach_set('vertex_index', T.ravel().astype(np.int32)); me.polygons.add(len(T)); me.polygons.foreach_set('loop_start', np.arange(0, len(T) * 3, 3, dtype=np.int32)); me.update(calc_edges=True)
    for nm, a in (('col', np.concatenate([C[:, :3], C[:, :1] * 0], 1)), ('eg', np.concatenate([C[:, 3:5], C[:, :2] * 0], 1))): at = me.attributes.new(nm, 'FLOAT_COLOR', 'CORNER'); at.data.foreach_set('color', (a / 255).astype(np.float32).ravel())
    o = bpy.data.objects.new(k, me); bpy.context.scene.collection.objects.link(o); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, GOALS.get(k, GOAL) / len(T)); m.use_collapse_triangulate = True; ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); ev.calc_loop_triangles(); n = len(ev.loop_triangles)
    V = np.zeros(len(ev.vertices) * 3, np.float32); ev.vertices.foreach_get('co', V); V = V.reshape(-1, 3); L = np.zeros(n * 3, np.int32); ev.loop_triangles.foreach_get('loops', L); W = np.zeros(n * 3, np.int32); ev.loop_triangles.foreach_get('vertices', W); c = np.zeros(len(ev.loops) * 4, np.float32); ev.attributes['col'].data.foreach_get('color', c); g = np.zeros(len(ev.loops) * 4, np.float32); ev.attributes['eg'].data.foreach_get('color', g); c = c.reshape(-1, 4)[L] * 255; g = g.reshape(-1, 4)[L] * 255
    p = V[W]; t = p.reshape(-1, 3, 3); fn = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]); un = fn / np.maximum(np.linalg.norm(fn, axis=1, keepdims=True), 1e-12); near = {}
    for a, w in enumerate(W): near.setdefault(int(w), []).append(a // 3)
    N = np.array([sum((fn[f] for f in near[int(w)] if un[f] @ un[a // 3] > .62), np.zeros(3)) + un[a // 3] * 1e-6 for a, w in enumerate(W)]); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)
    assert abs(p).max() < 2, k
    rec = np.zeros((len(p), 16), np.uint8); rec[:, 0:6] = np.round(p / 2 * 32767).astype(np.int16).view(np.uint8).reshape(-1, 6); rec[:, 6:9] = np.round(N * 127).astype(np.int8).view(np.uint8); rec[:, 9] = g[:, 1].clip(0, 255).astype(np.uint8); rec[:, 10:13] = c[:, :3].clip(0, 255).round().astype(np.uint8); rec[:, 13] = g[:, 0].clip(0, 255).astype(np.uint8)
    uu, inv = np.unique(rec, axis=0, return_inverse=True); b = uu.tobytes() + inv.reshape(-1).astype(np.uint16).tobytes(); b += b'\0' * (-len(b) % 4); head['z_' + k] = [off, len(uu), n * 3]; blobs.append(b); off += len(b); tot += n; print(k, len(T), '->', n); kb += len(b) / 1024; bpy.data.objects.remove(o)
open(F, 'w').write('// made in Blender by art/export.py\nexport const MODEL_INDEX=' + json.dumps(head, separators=(',', ':')) + ';\nexport const MODEL_DATA="' + base64.b64encode(b''.join(blobs)).decode() + '";\n')
print(len(want), 'models', tot, 'tris', round(kb), 'KB')
