import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from pics import *
T_ = dict(hamlet=['barn', 'hut', 'tree1', 'hut2', 'church'], oiltown=['depot', 'petrol', 'house', 'depot', 'flats'], harbour=['house2', 'boatS', 'freezer', 'tower', 'house'], oldtown=['church', 'flats2', 'house2', 'flats', 'church'], festival=['zoo', 'works', 'hut', 'works', 'tower'], grid=['power', 'office', 'power', 'flats2', 'office2'], resort=['hut2', 'freezer', 'tree2', 'flats', 'hut'], finance=['office2', 'bank', 'office', 'bank', 'office2'], capital=['office', 'power', 'bank', 'office2', 'works'])
TOP = dict(hamlet='#8fc25c', oiltown='#b9a068', harbour='#5aa9cf', oldtown='#a9b86a', festival='#9a8ab8', grid='#9aa6b0', resort='#f2f8fc', finance='#6a719a', capital='#8a5a62')
def A_boat(m): m.push(0, 0, .02, .3, 2.2); A['boat'](m); m.pop()
for k, L in T_.items():
    m = Model('t_' + k); m.box(0, .1, -.16, 5.2, 1.5, .18, TOP[k], .05)
    for i, b in enumerate(L): m.push((i - 2) * .98, .12 if i % 2 else -.1, .02, 0, 1.02); (A_boat if b == 'boatS' else A[b])(m); m.pop()
    P, N, K = finish(m, 28, .45, False, .55); np.savez(f'{HERE}/npz/t_{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
