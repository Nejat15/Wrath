import sys, base64, json, time; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from city import *
head = {}; blobs = []; off = 0; t0 = time.time(); tot = 0
SMALL = ('man', 'car', 'cow', 'frog', 'boat', 'rock', 'ice')
import fused, more14, more15          # what comes out of the forge, to walk, fly and swim over the island
for k, f in [*A.items(), *(('z_' + k, f) for k, f in fused.A.items())]:
    m = Model(k); f(m); sm = k in SMALL or k[:2] == 'z_'; P, N, K = finish(m, 24 if sm else 48, .12 if sm else .5, k not in ('block0', 'rock'), .62 if sm else .5)
    np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
    P = np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1); N = np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1)
    rec = np.zeros((len(P), 16), np.uint8); q = np.round(P / 2 * 32767).clip(-32767, 32767).astype(np.int16); rec[:, 0:6] = q.view(np.uint8).reshape(-1, 6); rec[:, 6:9] = np.round(N * 127).astype(np.int8).view(np.uint8); rec[:, 9] = K[:, 4].astype(np.uint8); rec[:, 10:13] = K[:, :3].clip(0, 255).round().astype(np.uint8); rec[:, 13] = K[:, 3].astype(np.uint8)
    u, inv = np.unique(rec, axis=0, return_inverse=True); ix = inv.astype(np.uint16); assert len(u) < 65536, k
    b = u.tobytes() + ix.tobytes(); b += b'\0' * (-len(b) % 4); head[k] = [off, len(u), len(ix)]; blobs.append(b); off += len(b); tot += len(ix) // 3
open(HERE + '/../src/models.js', 'w').write('// made in Blender by art/export.py\nexport const MODEL_INDEX=' + json.dumps(head, separators=(',', ':')) + ';\nexport const MODEL_DATA="' + base64.b64encode(b''.join(blobs)).decode() + '";\n')
print('models', len(A), 'tris', tot, 'KB', off // 1024, round(time.time() - t0), 's'); print(','.join(A))
