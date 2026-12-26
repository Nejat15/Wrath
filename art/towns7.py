import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import towns6; from towns6 import *
import city
A.update({k: getattr(city, k) for k in ('lamp', 'bell', 'den', 'robot')})
def beam(m): land(m, -2.6, 2.6, '#8fb86a'); m.push(0, 0, 0); put(m, 'lamp', 0, 1.12, .05); m.pop(); [put(m, k, x) for k, x in (('house', -2.1), ('flats', -1.25), ('hut', 1.25), ('church', 2.1))]; [m.box(x, y, z, a, .02, .05, '#fff0a8', .005, (0, -.12 * s, 0), emit=1) for s in (-1, 1) for x, y, z, a in ((s * .75, -.06, 1.18, .62), (s * 1.45, -.06, 1.26, .4), (s * 1.95, -.06, 1.32, .22))]
def belfry(m): land(m, -2.6, 2.6, '#a8b86a'); put(m, 'bell', 0, 1.05, .05); [put(m, k, x) for k, x in (('house', -2.1), ('mill', -1.2), ('flats', 1.25), ('house2', 2.1))]; [m.tube([(s * (.48 + r * .16) , -.3, 1.0), (s * (.55 + r * .16), -.3, .9), (s * (.48 + r * .16), -.3, 0.8)], .022, '#ffe27a', 6, .9) for s in (-1, 1) for r in range(3)]
def thieves(m): land(m, -2.6, 2.6, '#7f9a62'); put(m, 'den', 0, 1.45, .1); [put(m, k, x) for k, x in (('hut', -2.15), ('barn', -1.3), ('hut2', 1.35), ('depot', 2.15))]; [m.box(x, -.3, z, .22, .02, .3, c, .02, (0, r, .15), emit=.12) for x, z, r, c in ((-.75, .85, .35, 'cream'), (.75, 1.05, -.3, '#ffd98a'), (.95, .72, .5, 'cream'))]; [m.tree(x, .5, .24, c, 0) for x, c in ((-.75, 'green2'), (.8, 'green'))]
def robots(m): land(m, -2.6, 2.6, '#9aa58a'); put(m, 'robot', 0, 1.5, -.1); [put(m, k, x) for k, x in (('flats', -2.15), ('works', -1.2), ('lab', 1.25), ('office', 2.15))]; [m.ring(0, -.1, .02 + k * .02, .82 + k * .1, .02, '#8ff0ff', 40, 6, emit=.8) for k in range(2)]
T7 = dict(beam=beam, belfry=belfry, thieves=thieves, robots=robots)
if __name__ == '__main__':
    bad = []
    for k, f in T7.items():
        try: m = Model('t_' + k); f(m); P, N, K = finish(m, 28, .45, False, .55); np.savez(f'{HERE}/npz/t_{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e: bad.append(f'{k}: {type(e).__name__} {e}')
    print('BAD', bad); print(','.join('t_' + k for k in T7))
