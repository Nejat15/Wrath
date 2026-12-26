import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import more10; from more10 import *; from more4 import fist as fist_, Z as Z4; from more5 import hand_
from city import A, singer
Z = {}
def n(name):
    def d(f): Z[name] = f; return f
    return d
# the laws: a stone tablet, what's forbidden in front of it, and a red bar through it
def slab_(m, w, h, t, col, x=0, y=0, z=0, **k): flat(m, [(-w / 2, 0), (w / 2, 0), (w / 2, h - w / 2)] + [(w / 2 * math.cos(a), h - w / 2 + w / 2 * math.sin(a)) for a in [math.pi * q / 16 for q in range(1, 16)]] + [(-w / 2, h - w / 2)], y, t, col, 0, k.get('gloss', 0), x, z)
def law(m, *minis):
    slab_(m, .98, 1.12, .12, '#cfc8ba', 0, .36); slab_(m, .8, .95, .03, '#b9b1a2', 0, .28, .07)
    for k, x, y, z, s, r in minis: mini(m, A[k], x, y, z, s, r)
    m.push(-.17, -.62, .56); m.ring(0, 0, 0, .43, .052, '#e0402e', 40, 9, (math.pi / 2, 0, 0)); m.tube([(-.3, 0, .3), (.3, 0, -.3)], .052, '#e0402e', 9); m.pop()
n('lwood')(lambda m: law(m, ('barn', 0, -.06, .02, 1.05, .35)))
n('lbrick')(lambda m: law(m, ('house', 0, -.05, .02, 1.05, .3)))
n('lsteel')(lambda m: law(m, ('office', 0, 0, .0, .72, .35)))
n('lcrowd')(lambda m: law(m, ('hut', -.32, .05, .02, .52, .4), ('house', .02, .08, .02, .56, .2), ('hut2', .34, .05, .02, .52, -.4), ('hut2', -.18, -.28, .02, .5, .3), ('hut', .2, -.28, .02, .5, -.2)))
@n('llone')
def _(m): law(m, ('hut', 0, -.1, .1, .6, .35)); m.cyl(0, -.1, 0, .32, .1, '#8fc25c', 22, .26, bev=.02)
@n('lshore')
def _(m): law(m, ('hut', .06, -.02, .1, .74, .3)); m.box(0, -.1, 0, .92, .5, .1, '#ecd6a4', .03); [m.ball(-.3 + k * .2, -.42, .03, .12, '#5fb8ea', 2, (1, .7, .6)) for k in range(4)]
n('ltwin')(lambda m: law(m, ('house', -.25, -.05, .02, .72, .25), ('house', .25, -.05, .02, .72, .25)))
n('ltall')(lambda m: law(m, ('spire', 0, 0, 0, .86, .35)))
@n('lrich')
def _(m): law(m, ('bank', 0, .02, .02, .95, .25)); [m.cyl(x, -.4, .0 + z, .1, .04, 'gold', 18, bev=.008, gloss=.8) for x, z in ((-.3, 0), (-.3, .045), (-.3, .09), (.32, 0), (.32, .045))]
@n('lguard')
def _(m): law(m, ('house', -.06, .02, .02, .8, .25), ('rod', .3, -.08, .0, 1.1, 0), ('fence', -.1, -.36, 0, 1.0, 0))
@n('smite')
def _(m): cloud(m, 0, .05, .98, .85, '#ffe9b0'); m.cyl(0, 0, .02, .38, .9, '#fff2b8', 26, .14, emit=.9); mini(m, A['rubble1'], 0, -.12, .0, .8); mini(m, A['hut'], 0, -.3, .06, .7, .3, .35); [star(m, x, z, r, G, -.45) for x, z, r in ((-.4, .3, .1), (.42, .4, .12), (.34, .1, .08))]
@n('accuse')
def _(m): m.push(-.2, 0, .5, 0, 1.15, 0, .12); m.box(0, 0, -.12, .26, .2, .24, 'skin', .07); [m.box(.15, 0, -.1 + k * .058, .07, .19, .055, 'skin', .025) for k in range(3)]; m.box(.27, 0, .075, .36, .085, .085, 'skin', .035); m.box(.02, -.06, .1, .08, .08, .16, 'skin', .03); m.box(-.2, 0, -.1, .16, .19, .2, 'white', .03); m.pop(); m.box(.42, -.05, .42, .1, .08, .34, '#e0402e', .03, top=1.25); m.ball(.42, -.05, .32, .065, '#e0402e', 2)
@n('judgem')
def _(m): m.cyl(0, 0, 0, .36, .1, '#8a5a38', 28, bev=.02); m.cyl(0, 0, .09, .28, .04, 'gold', 28, gloss=.7); m.push(-.02, -.05, .52, 0, 1, 0, .5); m.cyl(-.26, 0, 0, .17, .52, '#8a5a38', 22, rot=(0, math.pi / 2, 0), bev=.03); [m.cyl(x, 0, 0, .185, .06, 'gold', 24, rot=(0, math.pi / 2, 0), gloss=.8) for x in (-.24, .18)]; m.cyl(0, 0, .1, .045, .7, '#a8703f', 12, .055); m.pop(); [m.box(a * .47, -.1, .12, .05, .03, .2, 'white', .01, (0, a * .6, 0), emit=.5) for a in (-1, 1)]
@n('sinc')
def _(m): aura(m, .42, .5, .34, 12); m.ball(0, 0, .38, .33, '#d8352c', 4, (1, .95, .95), gloss=.7); m.ball(0, 0, .64, .1, '#a8261f', 2, (1, 1, .4)); m.tube([(0, 0, .6), (.02, 0, .74), (.07, 0, .84)], .025, 'wood', 7); m.ball(.18, 0, .8, .13, '#6fb04e', 2, (1.2, .3, .6), rot=(0, -.35, 0)); [m.ball(.27 + a, -.17, .44 + b, .1, '#fff0d0', 2, (1, .75, 1)) for a, b in ((-.05, 0), (-.06, .11), (-.06, -.11))]
Z['zeal'] = Z4['offer']
RING_ = {1: '#ff9ab8', 2: '#ffd24a', 3: '#8fa8f0'}
def one(k, s): return lambda m: ([m.ring(0, 0, .03 + j * .012, r, .028, RING_[k], 44, 7, emit=.5) for j, r in enumerate((s, s * .72))], mini(m, A[f'singer{k}'], 0, 0, .12, 1.25, .25))
Z['sopr'] = one(1, .36); Z['alto'] = one(2, .46); Z['bassv'] = one(3, .58)
def notes(m, P): [mini(m, A['note'], x, y, z, s) for x, y, z, s in P]
@n('singc')
def _(m): [mini(m, A[f'singer{k}'], x, y, .08, 1.0, r) for k, x, y, r in ((1, -.38, 0, .35), (3, 0, .16, 0), (2, .38, 0, -.35))]; [m.tube([(x, -.3, .98), (x, -.3, 1.2)], .02, '#ff9ab8', 6, .5) for x in (-.24, .0)]; [m.ball(x - .045, -.3, .97, .06, '#ff9ab8', 2, (1.25, .7, .85), emit=.4) for x in (-.24, .0)]; m.box(-.12, -.3, 1.17, .27, .03, .05, '#ff9ab8', .008, emit=.4); m.tube([(.33, -.3, .95), (.33, -.3, 1.15), (.42, -.3, 1.08)], .02, '#ffd24a', 6, .5); m.ball(.285, -.3, .94, .06, '#ffd24a', 2, (1.25, .7, .85), emit=.4)
@n('solo')
def _(m): m.cyl(0, .02, 0, .46, .06, '#6d4ab0', 34, bev=.015); m.cyl(0, .04, .06, .4, .95, '#fff2b8', 28, .1, emit=.8) if False else [m.tube([(a * .1, .2, 1.12), (a * .4, .2, .06)], .02, '#fff2b8', 6, .9) for a in (-1, 1)]; m.cyl(0, .2, 1.08, .13, .12, 'dark', 16, .08); mini(m, A['singer2'], 0, -.02, .16, 1.2); star(m, -.42, .74, .1, G, -.1); star(m, .43, .62, .12, G, -.1)
@n('tour')
def _(m): m.push(.08, 0, .1, 0, 1, 0, .16); mini(m, A['singer1'], 0, 0, .1, 1.25, .5); m.pop(); [m.box(-.55, 0, z, w, .025, .035, 'white', .01, emit=.4) for z, w in ((.16, .3), (.34, .22), (.54, .3), (.72, .18))]; m.box(.42, -.16, .02, .26, .13, .19, '#a8683a', .025); m.box(.42, -.16, .08, .27, .14, .03, 'gold', .006); m.tube([(.36, -.16, .21), (.36, -.16, .27), (.48, -.16, .27), (.48, -.16, .21)], .014, 'dark', 6)
@n('duet')
def _(m): mini(m, A['singer1'], -.42, 0, .08, 1.12, .75); mini(m, A['singer3'], .42, 0, .08, 1.05, -.75); m.tube([(-.2 + k * .04, -.12, .62 + .07 * math.sin(k * 1.25)) for k in range(12)], .024, '#ffd24a', 7, .6); m.tube([(-.2 + k * .04, -.12, .48 + .07 * math.sin(k * 1.25 + 1.6)) for k in range(12)], .024, '#ff9ab8', 7, .6)
@n('pound')
def _(m): m.cyl(0, 0, -.02, .56, .06, 'stone2', 22, .5, bev=.015); mini(m, A['rubble1'], -.02, -.14, .02, 1.2); mini(m, A['fist'], 0, .06, .16, .8, 0, .06); [m.box(x, -.3, z, .045, .03, .2, 'white', .01, (0, a, 0), emit=.4) for x, z, a in ((-.53, .24, -.7), (.53, .24, .7), (-.58, .46, -1.1), (.58, .46, 1.1))]
@n('grit')
def _(m):
    m.ball(0, 0, .45, .42, '#d8452f', 4, (1, .95, 1)); [m.box(a * .17, -.37, .6, .22, .07, .07, '#3a1512', .02, (0, a * -.42, 0)) for a in (-1, 1)]; [m.ball(a * .16, -.36, .53, .065, 'white', 2, (1, .6, 1)) for a in (-1, 1)]; [m.ball(a * .15, -.4, .525, .03, 'dark', 1) for a in (-1, 1)]
    m.box(0, -.35, .19, .46, .1, .2, '#5a1a14', .04); [m.box(-.165 + k * .11, -.4, z, .1, .05, .085, 'white', .015) for k in range(4) for z in (.2, .292)]; [m.ball(a * (.36 + k * .09), .05, .78 + k * .1, .06 + k * .016, 'white', 2) for a in (-1, 1) for k in range(3)]
@n('q_vault')
def _(m): [(m.push(x, y, 0, r, 1), slab_(m, .42, .68, .1, c), [m.box(0, -.06, z, .26, .02, .035, '#8f8778', .004) for z in (.12, .24, .36, .48)], m.pop()) for x, y, r, c in ((-.3, .1, .2, '#c4bcae'), (.06, .16, 0, '#cfc8ba'), (.36, .02, -.25, '#c4bcae'))]; slab_(m, .42, .72, .1, '#f0c04a', 0, -.3, .02, gloss=.6); m.box(0, -.36, .3, .24, .04, .07, 'white', .01); m.box(0, -.36, .215, .07, .04, .24, 'white', .01)
@n('q_grace')
def _(m): m.push(0, 0, .12, .2, 1, .55); [m.box(a * .28, 0, .0, .56, .74, .07, '#7a4526', .02, (0, a * -.1, 0)) for a in (-1, 1)]; [m.box(a * .27, 0, .06, .5, .68, .06, 'cream', .02, (0, a * -.14, 0)) for a in (-1, 1)]; [m.box(a * .27, .22 - k * .12, .125, .36, .035, .012, '#a89878', 0, (0, a * -.14, 0)) for a in (-1, 1) for k in range(5)]; m.box(.12, -.36, .1, .07, .2, .02, 'red', .004); m.pop(); m.ring(0, .3, .66, .2, .03, '#ffe9a0', 30, 7, (.4, 0, 0), emit=.7)
if __name__ == '__main__':
    bad = []
    for k, f in Z.items():
        try: m = Model(k); f(m); A_, N, K = finish(m, 32, .3, False, .62); np.savez(HERE + f'/npz/{k}.npz', P=np.stack([A_[:, 0], A_[:, 2], -A_[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e: bad.append(f'{k}: {type(e).__name__} {e}')
    print('BAD', bad); old = {'q_vault', 'q_grace'}; open(HERE + '/names12.txt', 'w').write(','.join(k for k in Z if k not in old)); print(len(Z), ','.join(Z))
