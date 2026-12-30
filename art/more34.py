# what lives under the Cult's islands: its head and its lower jaw (npz/z_deeph, z_deepj). python3 more34.py
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from more33 import *
D1, D2, D3, LIP, GUM, BONE = '#1f6f62', '#2f9480', '#17504a', '#5cc4a8', '#d8607a', '#fff3d6'
def tooth(m, x, y, z, s, up=0, r=0): m.cyl(x, y, z, .07 * s / .2, s, BONE, 12, .012) if up else m.cyl(x, y, z - s, .012, s, BONE, 12, .07 * s / .2)
@isl('deeph')
def _(m):          # front is -y. It hinges at the back, (0, .55, .1)
    rn = random.Random(5); m.ball(0, .1, .42, .92, D1, 5, (1.06, .98, .82), jig=.012); m.ball(0, .22, .95, .52, D3, 4, (1.05, 1.0, .62), jig=.02)
    # the brow: a heavy fold over the big eye, and the socket
    m.tube([(.5 * CO(a), -.70 - .08 * SI(a), .60 + .46 * SI(a)) for a in np.linspace(-.25, 3.39, 26)], [.075 + .05 * math.sin(math.pi * k / 25) for k in range(26)], D2, 14); m.ball(0, -.52, .60, .47, '#0c2a28', 4, (1, .62, 1))
    # lip, gums and the upper teeth
    lip = [(.98 * SI(a), .1 - .96 * CO(a), .09 + .05 * CO(a * 3)) for a in np.linspace(-1.75, 1.75, 30)]; m.tube(lip, [.06 + .05 * math.sin(math.pi * k / 29) for k in range(30)], LIP, 12); m.cyl(0, .1, -.02, .9, .06, '#4a1024', 40, .92); [tooth(m, .86 * SI(a), .1 - .86 * CO(a), .06, s, 0, 0) for a, s in zip(np.linspace(-1.3, 1.3, 13), (.2, .27, .22, .34, .24, .3, .26, .3, .24, .36, .22, .27, .2))]
    # little eyes, three on each side
    for a in (-1, 1): [(m.ball(a * x, y, z, r * 1.35, D2, 3), m.ball(a * (x + .02), y - r * .75, z + r * .1, r, '#ffd23f', 3, emit=.9), m.ball(a * (x + .02), y - r * 1.62, z + r * .1, r * .34, '#1c1020', 2, (.7, .5, 2.2))) for x, y, z, r in ((.70, -.42, .70, .085), (.83, -.20, .52, .062), (.62, -.40, .96, .055))]
    # horns of coral, and a row of spines over the back
    for a in (-1, 1): sm(m, [(a * .42, .1, 1.08), (a * .62, .12, 1.36), (a * .60, .0, 1.62), (a * .78, -.08, 1.80)], [.11, .085, .055, .015], '#e87a5a', 5); sm(m, [(a * .62, .12, 1.34), (a * .84, .1, 1.44), (a * .92, .02, 1.60)], [.06, .045, .012], '#e87a5a', 4); sm(m, [(a * .72, .28, .92), (a * .96, .34, 1.10), (a * 1.04, .26, 1.30)], [.085, .06, .014], '#d8684c', 4)
    [m.cyl(0, .08 + k * .2, 1.24 - k * .1, .085 - k * .008, .30 - k * .04, D2, 9, 0, rot=(-.35 - k * .22, 0, 0)) for k in range(4)]
    # it's been down there a while: barnacles, weed, an anchor, a little boat that hasn't noticed
    [(m.cyl(x, y, z, .06 * s, .07 * s, '#e8e0cc', 9, .035 * s), m.cyl(x, y, z + .055 * s, .032 * s, .02 * s, '#3a2620', 8)) for x, y, z, s in ((.30, -.12, 1.20, 1), (.40, -.02, 1.19, .8), (.24, .02, 1.24, .7))]; [sm(m, [(x, y, z), (x + dx, y - .1, z - .22), (x + dx * .4, y - .14, z - .46)], [.03, .036, .01], c, 5) for x, y, z, dx, c in ((-.78, -.28, .66, -.05, '#6fb63c'), (-.72, -.40, .52, .04, '#4f9a3a'), (.92, -.06, .44, .05, '#6fb63c'))]
    m.push(-.32, .02, 1.22, .5, .62, .1, -.16); m.box(0, 0, 0, .5, .2, .1, '#a8543a', .04); m.box(0, 0, .09, .54, .24, .03, '#d8a05a', .012); m.cyl(.02, 0, .1, .016, .5, 'wood', 7); m.box(.13, 0, .34, .2, .012, .24, '#fff3dc', .006); m.box(.02, 0, .60, .14, .012, .07, RED, .004); m.pop()
@isl('deepj')
def _(m):
    m.ball(0, .1, -.27, .88, D3, 5, (1.04, .98, .40), jig=.012); lip = [(.94 * SI(a), .1 - .92 * CO(a), .10) for a in np.linspace(-1.75, 1.75, 30)]; m.cyl(0, .1, -.12, .9, .20, '#4a1024', 40, .88); m.tube(lip, [.055 + .045 * math.sin(math.pi * k / 29) for k in range(30)], LIP, 12)
    [tooth(m, .84 * SI(a), .1 - .84 * CO(a), .10, s, 1) for a, s in zip(np.linspace(-1.2, 1.2, 12), (.18, .26, .2, .24, .3, .2, .22, .28, .2, .26, .24, .18))]; m.ball(0, -.14, .10, .42, GUM, 4, (.95, 1.3, .30)); m.tube([(0, .2, .225), (0, -.3, .232), (0, -.6, .16)], [.02, .03, .01], '#b8485e', 8)
    # a beard of arms
    for x, dx, q in ((-.64, -.05, .10), (-.38, .05, .12), (-.12, -.05, .13), (.15, .05, .13), (.42, -.05, .12), (.67, .05, .10)):
        y = -.60 + abs(x) * .55; P = [(x, y, -.40), (x * 1.08 - dx, y - .10, -.58), (x * 1.12 + dx, y - .12, -.80), (x * 1.2 + dx * 2, y - .20, -1.00), (x * 1.2 + dx * 4, y - .34, -1.06), (x * 1.2 + dx * 4.6, y - .40, -.96)]; sm(m, P, [q, q * .95, q * .78, q * .58, q * .36, q * .12], D2, 6); [m.ball(P[k][0], P[k][1] - q * w, P[k][2], q * .3 * w, '#ffc4d0', 2, (1, .55, 1)) for k, w in ((1, .95), (2, .78), (3, .58))]
MODELS = 'deeph deepj'
if __name__ == '__main__':
    for k in ('deeph', 'deepj'):
        m = Model('z_' + k); fused.A[k](m); P, N, K = finish(m, 24, .3, False, .62); np.savez(f'{HERE}/npz/z_{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K); print(k, len(P) // 3, 'max', round(float(abs(P).max()), 2))
