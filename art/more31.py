# the long eclipse: the place where two gods become one. python3 more31.py -> npz/t_eclip.npz (page), npz/i_eclip.npz (map)
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from space_pics import *
HP = math.pi / 2
def eclipse(m, z=.62, small=0):
    m.ball(.05, .3, z + .03, .36, '#ffd23f', 5, emit=.9); [(m.push(.05, .3, z + .03, 0, 1, 0, a), m.cyl(0, 0, .37, .075, .3 if k % 2 else .18, '#ffb42e' if k % 2 else '#ffe27a', 12, .004, emit=.9), m.pop()) for k, a in [(k, k * TAU / 16) for k in range(16)]]
    m.ball(0, 0, z, .315, '#4a4870', 5, gloss=.15); [m.ball(x, y, z + zz, r, '#3c3a5e', 3, (1, .35, 1)) for x, y, zz, r in ((-.14, -.26, .12, .06), (.17, -.24, .1, .045), (.1, -.27, -.17, .055), (-.2, -.22, -.1, .035))]
    [m.tube([(a * .095 - .04, -.302, z + .035), (a * .095, -.312, z + .012), (a * .095 + .04, -.302, z + .035)], .013, '#e8e4ff', 6, .5) for a in (-1, 1)]; m.tube([(-.045, -.308, z - .07), (0, -.316, z - .088), (.045, -.308, z - .07)], .012, '#e8e4ff', 6, .5); m.ring(0, .05, z, .335, .014, '#fff2b8', 60, 7, rot=(HP, 0, 0), emit=1)
def pawn(m, x, y, z, s, c, c2, a, crown): m.push(x, y, z, 0, s, 0, a); m.cyl(0, 0, 0, .2, .42, c, 30, .09, bev=.02); m.ball(0, 0, .55, .17, c2, 4); [m.ball(q * .06, -.15, .57, .022, 'dark', 2) for q in (-1, 1)]; m.tube([(-.035, -.162, .5), (0, -.17, .485), (.035, -.162, .5)], .009, 'dark', 6); crown(m); m.pop()
def fl(m): [m.cyl(x, 0, .68, .05, h, '#ff6a1e', 10, .004, emit=.6) for x, h in ((-.08, .13), (0, .2), (.08, .13))]
def ic(m): [m.cyl(.1 * math.cos(q), .1 * math.sin(q), .66, .03, .15, '#dff6ff', 6, .003, gloss=.8, emit=.2) for q in [k * TAU / 6 for k in range(6)]]
def scene(m): drift(m, 5); stars(m, 21); m.push(0, .15, -.34, 0, 1.5); eclipse(m, .66); m.pop(); pawn(m, -.86, -.55, -.32, .74, '#c8401e', '#e8683a', .2, fl); pawn(m, .86, -.55, -.32, .74, '#2f7fb4', '#8fd0f0', -.2, ic); [m.ball(x, -.6, z, r, c, 2, emit=.8) for x, z, r, c in ((-.42, .02, .03, '#ffb02a'), (-.24, .1, .024, '#ffd84a'), (.42, .02, .03, '#8fdcff'), (.24, .1, .024, '#dff6ff'), (0, .16, .034, '#ffffff'))]
def isle(m): m.push(0, 0, -.12, 0, .98); eclipse(m, .56); m.pop()
for k, f in (('t_eclip', scene), ('i_eclip', isle)):
    m = Model(k); f(m); A1, N, K = finish(m, 26, .35, False, .6); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([A1[:, 0], A1[:, 2], -A1[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
print('fine')
