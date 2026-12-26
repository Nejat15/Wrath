import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import more8; from more8 import *
from city import kaiju
Z = {}
def n9(name):
    def d(f): Z['lc_' + name] = f; return f
    return d
def aura(m, z=.45, r=.52, y=.34, n=14, c='#ffcf4a'): [m.tube([(r * math.sin(k * math.tau / n), y, z + r * math.cos(k * math.tau / n)), (r * (1.32 if k % 2 else 1.18) * math.sin(k * math.tau / n), y, z + r * (1.32 if k % 2 else 1.18) * math.cos(k * math.tau / n))], [.03, .006], c, 6, .55) for k in range(n)]; m.ring(0, y, z, r * .93, .018, c, 48, 6, (math.pi / 2, 0, 0), emit=.45)
def ghosty(m, x, y, z, s): mini(m, A['ghost'], x, y, z, s)
@n9('storm')
def _(m): aura(m, .5); cloud(m, 0, .05, .74, 1.05, '#4a5070'); [bolt(m, x, z, s, y) for x, z, s, y in ((-.28, .26, .72, -.06), (.02, .12, 1.0, -.16), (.31, .28, .68, -.04))]
@n9('tide')
def _(m): aura(m, .42); m.push(0, 0, 0, 0, 1, .32); m.cyl(0, 0, .02, .1, .34, '#2f7fc0', 34, .47, gloss=.8); m.cyl(0, 0, .3, .46, .06, '#4aa8e8', 36, .5, gloss=.9); [swirl(m, c, .5 - k * .05, .05, .42 - k * .02, .0, 2.2, .055 - k * .01, 70) for k, c in ((0, '#2f7fc0'), (1, '#7fd0f0'))]; m.pop(); [mini(m, A[k], x, y, z, .36, 0, .2, a) for k, x, y, z, a in (('house', -.2, -.1, .42, .5), ('hut', .24, -.06, .5, -.5))]
@n9('trick')
def _(m): aura(m, .48); m.cyl(0, 0, .02, .42, .04, '#2a2238', 32, bev=.01); m.cyl(0, 0, .05, .25, .3, '#3a2f52', 30, .28); m.ring(0, 0, .12, .265, .03, 'red', 32, 7); [m.box(x, -.02, .34 + abs(a) * -.05, .2, .03, .3, c, .03, (0, a, 0)) for x, a, c in ((-.2, -.45, '#ffd98a'), (0, 0, 'cream'), (.2, .45, '#ffd98a'))]; star(m, 0, .5, .08, 'red', -.05)
@n9('gale')
def _(m): aura(m, .48); swirl(m, '#f2b02e', .06, .42, -.05, .92, 5, .05, 110, .2); swirl(m, 'white', .1, .36, .0, .86, 4, .03, 90, .3); [mini(m, A[k], x, -.12, z, .34, 0, .3, a) for k, x, z, a in (('house', -.36, .56, .6), ('hut', .4, .36, -.7), ('hut2', .24, .84, .5))]
@n9('beast')
def _(m): aura(m, .5); m.push(-.12, .05, -.22, .35, 1.02); kaiju(m, .14); m.pop(); mini(m, A['office'], .36, -.16, -.02, .52, .2, 0, .32); m.ball(.3, -.3, .02, .07, 'stone2', 1, jig=.3)
@n9('void')
def _(m): aura(m, .46, .56); hole(m, 0, .46, .2); [mini(m, A[k], .4 * math.cos(a), -.1, .4 + .36 * math.sin(a), .28, a, a, a * 2) for k, a in (('house', .4), ('hut', 1.6), ('church', 2.8), ('hut2', 4.0), ('house2', 5.2))]
@n9('choir')
def _(m): aura(m, .48); rings(m, 0, .46, (.3, .42), '#ff9ac0', .1); m.cyl(0, 0, .2, .25, .1, 'gold', 30, .19, gloss=.9); m.cyl(0, 0, .3, .19, .28, 'gold', 30, .1, gloss=.9); m.ball(0, 0, .58, .1, 'gold', 3, gloss=.9); m.ring(0, 0, .7, .055, .02, 'gold', 18, 7, (math.pi / 2, 0, 0), gloss=.9); m.ball(0, -.02, .17, .065, 'gold2', 2, gloss=.8)
@n9('grave')
def _(m): aura(m, .46); ground(m, .48, '#6b5a48'); [(m.box(x, y, 0, .2, .07, .24, 'stone2', .03), m.cyl(x, y + .035, .24, .1, .07, 'stone2', 18, rot=(math.pi / 2, 0, 0))) for x, y in ((-.28, .1), (.3, .12))]; [ghosty(m, x, y, z, s) for x, y, z, s in ((0, -.05, .18, 1.5), (-.3, -.1, .42, .85), (.32, -.08, .5, .9))]
@n9('hive')
def _(m): aura(m, .48); [m.cyl(x, .08, z, .115, .1, '#f2b02e' if (k % 2) else '#e0921e', 6, rot=(math.pi / 2, 0, 0), bev=.015, gloss=.5) for k, (x, z) in enumerate(((0, .46), (.2, .57), (.2, .35), (0, .24), (-.2, .35), (-.2, .57), (0, .68)))]; [more2.bee(m, x, y, z, s, r) for x, y, z, s, r in ((0, -.14, .46, 1.7, .4), (-.34, -.1, .74, 1.0, -.5), (.36, -.1, .2, 1.0, .6), (.38, -.1, .76, .9, .3), (-.36, -.1, .18, .9, -.3))]
@n9('furnace')
def _(m): aura(m, .5); [m.tree(x, y, r, 'green2', 0) for x, y, r in ((-.26, .12, .24), (.28, .1, .26))]; flame(m, 0, -.08, .0, 1.35); flame(m, -.3, -.12, .06, .8); flame(m, .32, -.12, .06, .85); mini(m, A['hut'], 0, .22, .0, .5)
@n9('winter')
def _(m): aura(m, .48, .56); flake(m, 0, -.05, .48, .46, '#dff4ff'); m.ball(0, -.05, .48, .1, 'white', 2, gloss=1, emit=.3); [flake(m, x, -.1, z, .12, 'white') for x, z in ((-.4, .1), (.42, .16), (.38, .88))]
@n9('debt')
def _(m): aura(m, .44); m.box(0, 0, .06, .72, .24, .46, '#7a4a2a', .04); m.box(0, -.125, .26, .74, .01, .05, 'wood2', 0); m.tube([(-.12, 0, .52), (-.12, 0, .62), (.12, 0, .62), (.12, 0, .52)], .024, 'dark', 8); m.box(0, -.14, .3, .12, .03, .1, 'gold', .01, gloss=.9); [coin(m, x, z, .1, -.2, t) for x, z, t in ((-.3, .04, .3), (-.12, .0, -.2), (.2, .02, .4), (.36, .1, .1))]; arrow(m, .32, .74, math.pi / 2, .6, '#7ad34a', -.1)
@n9('arch')
def _(m): aura(m, .5); [mini(m, A['spire'], x, y, 0, s) for x, y, s in ((-.34, .04, .5), (-.12, -.02, .72), (.12, .02, .92), (.36, .0, 1.1))]
@n9('mirr')
def _(m): aura(m, .46, .58); [(m.push(.3 * math.cos(a), 0, .46 + .3 * math.sin(a), 0, 1, 0, -a), m.ball(0, 0, 0, .13, c, 1, (1.25, .4, .7), gloss=1, emit=.2), m.pop()) for a, c in zip([k * math.tau / 8 for k in range(8)], ['#ff6a8a', '#ffb04a', '#ffe06a', '#7ad38a', '#6ad0e8', '#6a8af0', '#a07af0', '#f07ad0'])]; m.ball(0, -.04, .46, .12, '#e8f6ff', 1, gloss=1, emit=.4)
@n9('mount')
def _(m): aura(m, .4, .58); [mini(m, A['volcano'], x, y, 0, .5) for x, y in ((-.34, .2), (.34, .2), (-.34, -.24), (.34, -.24))]; flame(m, 0, 0, .0, .9)
@n9('fury')
def _(m): aura(m, .46); m.box(0, 0, .22, .46, .3, .36, '#d5432f', .08); [m.box(-.17 + k * .115, -.16, .36, .1, .12, .2, '#e8604a', .04) for k in range(4)]; m.box(.12, -.2, .26, .3, .1, .11, '#e8604a', .04, (0, .1, 0)); m.cyl(0, .02, .02, .15, .22, 'cream', 20, .17); [star(m, x, z, r, '#ffe06a', -.1) for x, z, r in ((-.38, .74, .13), (.4, .7, .11), (-.42, .22, .08))]
@n9('sleep')
def _(m): aura(m, .48); m.box(0, .02, .02, .8, .4, .2, '#e8ecff', .09); m.tube([(.24 * math.cos(a) - .04, -.05, .52 + .24 * math.sin(a)) for a in [.7 + k * .28 for k in range(16)]], [.02 + .07 * math.sin(math.pi * k / 15) for k in range(16)], '#ffe06a', 10, .5); [m.tube([(x - s, -.1, z + s), (x + s, -.1, z + s), (x - s, -.1, z - s), (x + s, -.1, z - s)], s * .28, 'white', 6, .4) for x, z, s in ((.26, .5, .06), (.4, .74, .085))]
@n9('clock')
def _(m): aura(m, .46, .58); m.cyl(0, .06, .46, .36, .1, 'gold', 40, rot=(math.pi / 2, 0, 0), bev=.02, gloss=.8); m.cyl(0, -.0, .46, .3, .06, 'cream', 36, rot=(math.pi / 2, 0, 0)); m.tube([(0, -.08, .46), (0, -.08, .68)], .02, 'dark', 7); m.tube([(0, -.08, .46), (.14, -.08, .4)], .026, 'dark', 7); m.ball(0, -.08, .46, .035, 'red', 2); [m.tube([(.46 * math.cos(a0 + k * .13), -.02, .46 + .46 * math.sin(a0 + k * .13)) for k in range(17)], .028, '#6ad0e8', 8, .4) for a0 in (.3, 3.44)]; [m.cyl(.46 * math.cos(a) , -.02, .46 + .46 * math.sin(a), .075, .13, '#6ad0e8', 12, 0, rot=(0, r, 0), emit=.4) for a, r in ((2.42, -2.3), (5.56, .85))]
@n9('idol')
def _(m): aura(m, .56, .5); m.cyl(0, 0, -.02, .24, .06, 'gold', 24, bev=.01, gloss=.8); m.cyl(0, 0, .02, .035, .76, 'gold', 12, gloss=.8); m.box(0, 0, .74, .8, .05, .05, 'gold', .01, (0, .14, 0), gloss=.8); [(m.tube([(a * .37, 0, z + .02), (a * .37 - .14, 0, z - .24)], .008, 'gold2', 5), m.tube([(a * .37, 0, z + .02), (a * .37 + .14, 0, z - .24)], .008, 'gold2', 5), m.cyl(a * .37, 0, z - .29, .1, .06, 'gold', 24, .17, gloss=.8)) for a, z in ((-1, .82), (1, .71))]; flame(m, -.37, 0, .58, .4); mini(m, A['hut'], .37, 0, .47, .26); m.ball(0, 0, .82, .07, '#fff3b0', 2, emit=1)
@n9('snake')
def _(m): aura(m, .46); mini(m, A['office'], 0, .04, -.05, .74); n = 60; m.tube([(.3 * math.cos(k / n * 4.2 * math.pi), .04 + .3 * math.sin(k / n * 4.2 * math.pi), .02 + k / n * .72) for k in range(n + 1)], [.03 + .06 * min(1, k / 14) for k in range(n + 1)], '#4f9a4a', 10); m.ball(.33, -.06, .8, .12, '#4f9a4a', 3, (1.1, 1.4, .8)); [m.ball(.33 + a * .06, -.17, .85, .03, '#ffe27a', 2, emit=.6) for a in (-1, 1)]; m.tube([(.33, -.22, .77), (.33, -.34, .74)], .012, 'red', 5)
@n9('kid')
def _(m): aura(m, .46); [mini(m, A['house'], x, y, z, .5, .1) for x, y, z in ((-.3, .06, .0), (.3, .06, .0), (0, -.1, .0), (-.15, .02, .42), (.17, .02, .42), (0, 0, .82))] if False else [mini(m, A['house'], x, y, z, s, .1) for x, y, z, s in ((-.32, .1, .02, .55), (.32, .1, .02, .55), (0, .16, .4, .55))]; m.push(.02, -.2, .16, 0, 1, 0, 1.1); m.cyl(0, 0, -.28, .07, .46, '#e0466e', 12); m.cyl(0, 0, .18, .07, .14, '#e0466e', 12, .015); m.ring(0, 0, -.14, .072, .012, 'cream', 14, 5); m.pop()
@n9('mason')
def _(m): aura(m, .4, .56); [m.box(0, 0, z, w, w * .8, .17, c, .03) for z, w, c in ((-.06, .96, '#9a9186'), (.12, .72, '#b3aa9c'), (.3, .5, '#c8bfb0'), (.48, .28, '#dcd4c6'))]; m.ball(0, 0, .74, .08, '#ffe27a', 2, emit=.9)
@n9('fate')
def _(m): aura(m, .46); [(m.push(math.sin(a) * .34, -.035 * k, .1 + math.cos(a) * .28, 0, 1, 0, a), m.box(0, 0, 0, .27, .02, .4, 'cream', .025), m.ball(0, -.02, .2, .06, c, 1, (.75, .3, 1)), m.pop()) for k, (a, c) in enumerate(zip((-.72, -.36, 0, .36, .72), ('red', 'red', 'red', 'dark', 'dark')))]
@n9('root')
def _(m): aura(m, .54, .5); m.cyl(0, 0, .02, .13, .5, 'wood', 12, .09); [m.tube([(0, 0, .1), (.22 * math.cos(a), .22 * math.sin(a), .04), (.46 * math.cos(a + .2), .4 * math.sin(a + .2), -.03)], [.08, .05, .015], 'wood2', 7) for a in (.2, 1.4, 2.6, 3.7, 4.9, 5.8)]; [m.ball(x, y, z, r, c, 2, jig=.12) for x, y, z, r, c in ((0, .02, .8, .28, 'green'), (-.26, 0, .66, .21, 'green2'), (.27, .02, .66, .22, 'green2'), (0, -.14, .6, .19, 'green'))]; [mini(m, A[k], x, -.24, z, .2) for k, x, z in (('hut', -.24, .66), ('house', .22, .7), ('hut2', 0, .84))]
@n9('luna')
def _(m): aura(m, .48, .56, c='#cfd8ff'); m.ball(0, .02, .48, .36, '#e8ecff', 3, emit=.35, jig=.015); [m.ball(x, -.3 + abs(x) * .3, z, r, '#c2cbe8', 2, (1, .4, 1), emit=.2) for x, z, r in ((-.14, .62, .07), (.14, .36, .09), (.17, .66, .045), (-.12, .3, .04))]; m.tube([(-.2, -.3, .82), (-.06, -.35, .62), (-.12, -.36, .5), (.05, -.36, .34), (0, -.33, .16)], [.012, .022, .02, .022, .01], '#4a4f7a', 6)
@n9('cat')
def _(m): aura(m, .46); m.box(0, .1, -.08, .9, .5, .12, 'grassT', .02); m.box(0, .1, -.2, .88, .48, .13, '#b9834f', .02); mini(m, A['paw'], -.18, -.06, .02, .62, .5); [mini(m, A[k], x, y, z, .34, 0, rx, a) for k, x, y, z, rx, a in (('house', .28, -.06, .12, .2, .4), ('hut', .5, -.1, -.1, .4, .9), ('hut2', .18, .22, .06, 0, .2))]
@n9('glitch')
def _(m): aura(m, .5); m.box(0, .06, .16, .78, .12, .58, '#3a3f4a', .04); m.box(0, -.01, .21, .68, .02, .47, '#2f5fd0', .01, emit=.5); m.box(0, .06, .0, .12, .1, .18, '#3a3f4a', .01); m.box(0, .04, -.03, .4, .24, .04, '#3a3f4a', .015); m.box(0, -.03, .4, .06, .02, .2, 'white', 0, emit=.8); m.box(0, -.03, .28, .06, .02, .06, 'white', 0, emit=.8); [m.box(x, -.05, z, w, .02, .035, c, 0, emit=.8) for x, z, w, c in ((-.24, .6, .22, '#ff5ac8'), (.26, .34, .18, '#5affd0'), (.2, .62, .14, '#ffe06a'), (-.28, .3, .12, '#5affd0'))]
@n9('pin')
def _(m): aura(m, .46, .5); [streak(m, [(a - .52, .1, .1 + b), (a - .3, .06, .24 + b), (a - .06, 0, .4 + b)], w, c) for a, b, w, c in ((-.04, .12, .05, '#ffe06a'), (.06, -.04, .06, 'white'), (.16, -.18, .05, '#ffe06a'))]; m.ball(.1, -.04, .5, .3, 'gold', 3, gloss=1); m.ball(-.02, -.3, .66, .05, 'white', 2, emit=.9)
@n9('cook')
def _(m): aura(m, .5); [(m.cyl(0, 0, -.06 + k * .075, .3, .04, c, 32, .42, bev=.008, gloss=.5)) for k, c in enumerate(('white', '#7fb2dc', 'white', '#ffb04a', 'white', '#e0466e', 'white'))]; m.ball(0, 0, .5, .3, 'steel', 3, (1, 1, .85), gloss=1); m.cyl(0, 0, .46, .33, .05, 'gold', 34, gloss=.8); m.ball(0, 0, .8, .055, 'gold', 2, gloss=.9)
@n9('rail')
def _(m): aura(m, .44); m.push(0, 0, .06, -.7, 1.05); track_(m, -.6, .6, -.08, 0, 6); m.ball(.3, 0, .2, .2, 'white', 3, (1.7, .8, .8), gloss=.6); m.box(-.12, 0, .06, .66, .32, .28, 'white', .08, gloss=.6); m.box(-.1, 0, .14, .8, .335, .05, 'gold', .01, gloss=.8); [m.box(-.36 + k * .16, 0, .23, .1, .33, .07, 'win', .01, emit=.5) for k in range(4)]; m.ball(.44, 0, .25, .1, '#2f3440', 3, (1.2, 1.1, .6), gloss=.9); m.pop(); [streak(m, [(-.62, -.1, z), (-.4, -.1, z), (-.2, -.12, z)], .025, '#ffe06a') for z in (.5, .62)]
# the legendary blessings: a golden statue of each god
def golden(k):
    d = np.load(f'{HERE}/npz/g_{k}.npz'); P, N, K = d['P'].copy(), d['N'].copy(), d['K'].astype(np.float32).copy(); L = (K[:, :3] @ np.array([.3, .59, .11], np.float32)) / 255; L = np.clip((L - .08) / .84, 0, 1) ** .8; ramp = np.array([[92, 48, 10], [190, 118, 22], [246, 186, 56], [255, 234, 150]], np.float32); x = L * 3; i = np.clip(x.astype(int), 0, 2); f = (x - i)[:, None]; K[:, :3] = ramp[i] * (1 - f) + ramp[i + 1] * f; K[:, 3] = np.minimum(K[:, 3], 60); K[:, 4] = 215
    m = Model('b'); z0 = float(P[:, 1].min()); m.cyl(0, 0, z0 - .2, .46, .1, '#3a2a4a', 34, bev=.02, gloss=.5); m.cyl(0, 0, z0 - .11, .4, .1, '#4f3a66', 34, .37, bev=.015, gloss=.5); m.ring(0, 0, z0 - .1, .435, .022, 'gold', 40, 7, gloss=.9); m.box(0, -.4, z0 - .1, .22, .03, .08, 'gold', .01, gloss=.9); p, n, c = finish(m, 24, .3, False, .62); p = np.stack([p[:, 0], p[:, 2], -p[:, 1]], 1); n = np.stack([n[:, 0], n[:, 2], -n[:, 1]], 1); np.savez(f'{HERE}/npz/q_lb_{k}.npz', P=np.concatenate([P, p]), N=np.concatenate([N, n]), K=np.concatenate([K, c.astype(np.float32)]).round().astype(d['K'].dtype))
GODS_ = 'storm,tide,trick,gale,beast,void,choir,grave,hive,furnace,winter,debt,arch,mirr,mount,fury,sleep,clock,idol,snake,kid,mason,fate,root,luna,cat,glitch,pin,cook,rail'.split(',')
if __name__ == '__main__':
    bad = []
    for k, f in Z.items():
        try: m = Model(k); f(m); P, N, K = finish(m, 32, .3, False, .62); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e: bad.append(f'{k}: {type(e).__name__} {e}')
    for k in GODS_:
        try: golden(k)
        except Exception as e: bad.append(f'gold {k}: {type(e).__name__} {e}')
    print('BAD', bad); print('missing', [k for k in GODS_ if 'lc_' + k not in Z]); open(HERE + '/names10.txt', 'w').write(','.join(['lc_' + k for k in GODS_] + ['q_lb_' + k for k in GODS_]))
