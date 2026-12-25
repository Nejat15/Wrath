import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from pics import *
T_ = dict(airfield=['house', 'airport', 'office', 'airport', 'flats'], mills=['mill', 'hut', 'mill', 'barn', 'mill'], damtown=['house2', 'dam', 'tree1', 'dam', 'power'], science=['lab', 'flats2', 'lab', 'office2', 'lab'], dome=['house', 'flats', 'bank', 'office', 'house2'], walk=['hut', 'flats2', 'house', 'bank', 'church'], mist=['house', 'flats', 'hut', 'depot', 'house2'], ants=['hut', 'hut2', 'barn', 'hut', 'hut2'])
TOP = dict(airfield='#a9b89a', mills='#8fc25c', damtown='#7fae6a', science='#a5c08a', dome='#b9c4a0', walk='#d9b98a', mist='#a8b8bd', ants='#c99a62')
for k, L in T_.items():
    m = Model('t_' + k); m.box(0, .1, -.16, 5.2, 1.5, .18, TOP[k], .05)
    for i, b in enumerate(L):
        up = .3 if k == 'walk' else (.35 - abs(i - 2) * .16 if k == 'ants' else 0)
        if k == 'ants': m.cyl((i - 2) * .98, 0, .0, .62, up + .02, '#b9834f', 14, .5)
        m.push((i - 2) * .98, .12 if i % 2 else -.1, .02 + up, .12 * (i - 2) if k == 'walk' else 0, 1.0 if k != 'dome' else .82); A[b](m); k == 'walk' and A['legs'](m); m.pop()
    if k == 'ants': [mini(m, A['hut'], x, -.42, .02, .4, .3) for x in (-1.5, -.5, .5, 1.5)]
    if k == 'dome': [m.ring(0, 0, .02, r, .025, 'steel', 40, 6, rot) for r, rot in ((2.3, (0, 0, 0)),)]; [m.tube([(2.3 * math.cos(a) * math.cos(b), 2.3 * math.sin(a) * math.cos(b) * .45, 1.75 * math.sin(b)) for b in [j * math.pi / 16 for j in range(17)]], .018, '#dff4ff', 6, .35) for a in (0, .52, 1.05, 1.57, 2.09, 2.62)]; [m.tube([(2.3 * math.cos(b) * math.cos(t), 2.3 * math.cos(b) * math.sin(t) * .45, 1.75 * math.sin(b)) for t in [j * math.tau / 30 for j in range(31)]], .014, '#dff4ff', 6, .35) for b in (.5, 1.0)]
    if k == 'mist':
        r = random.Random(4); [m.ball(r.uniform(-2.4, 2.4), r.uniform(-.65, .35), r.uniform(.02, .3) + (.25 if r.random() < .3 else 0), r.uniform(.2, .34), 'white', 2, (1.35, 1, .7), .04, emit=.12) for _ in range(34)]
    P, N, K = finish(m, 28, .45, False, .55); np.savez(f'{HERE}/npz/t_{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
print(','.join('t_' + k for k in T_))
