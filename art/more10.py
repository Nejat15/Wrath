import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import more9; from more9 import *
# the Mason's pieces: every shape in every way it can be turned, seen from above like on the island
P = dict(plank=('#5fb4d6', [(-1, 0), (0, 0), (1, 0), (2, 0)], 2), brick=('#f0bf3a', [(0, 0), (1, 0), (0, 1), (1, 1)], 1), post=('#a678dc', [(-1, 0), (0, 0), (1, 0), (0, -1)], 4), ell=('#f08a3a', [(-1, 0), (0, 0), (1, 0), (1, -1)], 4), jay=('#5a86e0', [(-1, 0), (0, 0), (1, 0), (-1, -1)], 4), zig=('#e0584a', [(-1, -1), (0, -1), (0, 0), (1, 0)], 2), zag=('#62b850', [(0, -1), (1, -1), (-1, 0), (0, 0)], 2))
def mix(a, b, t): a, b = [[int(c[i:i + 2], 16) for i in (1, 3, 5)] for c in (a, b)]; return '#' + ''.join('%02x' % round(x + (y - x) * t) for x, y in zip(a, b))
def tiles(m, p, col, s=.3, z=0):
    cx = sum(q[0] for q in p) / len(p); cy = sum(q[1] for q in p) / len(p)
    m.push(0, 0, .3, 0, 1, .92)
    for x, y in p: X_, Y_ = (x - cx) * s, -(y - cy) * s; m.box(X_, Y_, z, s * .96, s * .96, s * .42, mix(col, '#6a6258', .32), .03); m.box(X_, Y_, z + s * .4, s * .8, s * .8, s * .08, mix(col, '#fff4dc', .06), .015)
    m.pop()
Z = {}
for k, (col, p, n) in P.items():
    for r in range(n):
        Z[k + (f'_{r}' if r else '')] = (lambda m, p=list(p), col=col: tiles(m, p, col)); p = [(-b, a) for a, b in p]
def settle(m):
    m.push(0, 0, .3, 0, 1, .92); [(m.box(x * .27 - .27, -y * .27 + .14, 0, .26, .26, .11, mix(c, '#6a6258', .32), .03), m.box(x * .27 - .27, -y * .27 + .14, .105, .21, .21, .02, mix(c, '#fff4dc', .06), .01)) for x, y, c in ((0, 1.6, '#5fb4d6'), (1, 1.6, '#f0bf3a'), (2, 1.6, '#e0584a'), (1, .6, '#a678dc'))]; [(m.box(x * .27 - .27, .36, .05, .07, .2, .05, 'white', .01, emit=.5), m.cyl(x * .27 - .27, .26, .08, .09, .13, 'white', 3, 0, rot=(math.pi / 2, 0, 0), emit=.5)) for x in (0, 2)]; m.pop()
Z['settle'] = settle
if __name__ == '__main__':
    bad = []
    for k, f in Z.items():
        try: m = Model(k); f(m); A_, N, K = finish(m, 32, .3, False, .62); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([A_[:, 0], A_[:, 2], -A_[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e: bad.append(f'{k}: {type(e).__name__} {e}')
    print('BAD', bad); old = {'plank', 'post', 'brick'}; open(HERE + '/names11.txt', 'w').write(','.join(k for k in Z if k not in old)); print(len(Z), ','.join(Z))
