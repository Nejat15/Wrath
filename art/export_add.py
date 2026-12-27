# puts single models from fused.py into models.js without making the hundreds of others again: python3 export_add.py magnet plug
import sys, base64, json, re; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import fused, more14, more15, numpy as np
from kit import *
F = HERE + '/../src/models.js'; s = open(F).read(); head = json.loads(re.search(r'MODEL_INDEX=(\{.*?\});', s).group(1)); data = base64.b64decode(re.search(r'MODEL_DATA="([^"]*)"', s).group(1))
blobs = [data]; off = len(data)
for k in sys.argv[1:]:
    m = Model('z_' + k); fused.A[k](m); P, N, K = finish(m, 24, .12, True, .62); assert abs(P).max() < 2, k
    P = np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1); N = np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1); np.savez(f'{HERE}/npz/z_{k}.npz', P=P, N=N, K=K)
    rec = np.zeros((len(P), 16), np.uint8); q = np.round(P / 2 * 32767).clip(-32767, 32767).astype(np.int16); rec[:, 0:6] = q.view(np.uint8).reshape(-1, 6); rec[:, 6:9] = np.round(N * 127).astype(np.int8).view(np.uint8); rec[:, 9] = K[:, 4].astype(np.uint8); rec[:, 10:13] = K[:, :3].clip(0, 255).round().astype(np.uint8); rec[:, 13] = K[:, 3].astype(np.uint8)
    u, inv = np.unique(rec, axis=0, return_inverse=True); ix = inv.reshape(-1).astype(np.uint16); assert len(u) < 65536, k
    b = u.tobytes() + ix.tobytes(); b += b'\0' * (-len(b) % 4); head['z_' + k] = [off, len(u), len(ix)]; blobs.append(b); off += len(b); print(k, len(ix) // 3, 'tris', len(b) // 1024, 'KB')
open(F, 'w').write('// made in Blender by art/export.py\nexport const MODEL_INDEX=' + json.dumps(head, separators=(',', ':')) + ';\nexport const MODEL_DATA="' + base64.b64encode(b''.join(blobs)).decode() + '";\n')
