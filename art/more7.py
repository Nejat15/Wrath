import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import more6; from more6 import *
Z = {}
def n7(name):
    def d(f): Z[name] = f; return f
    return d
SAND, SEAC = '#f0dcae', '#4aa8d8'
def rays(m, x, z, r0, r1, n=8, c='white', y=0, w=.018, e=.6): [m.tube([(x + r0 * math.cos(a), y, z + r0 * math.sin(a)), (x + r1 * math.cos(a), y, z + r1 * math.sin(a))], w, c, 5, e) for a in [k * math.tau / n + .2 for k in range(n)]]
# ---------------- blessings any god can get
@n7('q_hill_')
def _(m): m.ball(0, .02, -.02, .52, 'green2', 3, (1.05, .8, .85)); m.ball(-.34, .1, -.04, .3, 'grassT', 3, (1, .8, .7)); mini(m, A['house'], .04, 0, .4, .62); m.tree(-.34, -.12, .24, 'green2', 0); arrow(m, .44, .5, 0, .75, G)
@n7('q_lonely')
def _(m): m.cyl(0, 0, -.06, .52, .07, SEAC, 30, gloss=.8); m.cyl(0, 0, .0, .3, .07, SAND, 24, .24, bev=.02); m.cyl(0, 0, .06, .23, .03, 'grassT', 24); mini(m, A['hut'], 0, 0, .08, .75, .3); [m.ring(0, 0, .012, r, .009, 'white', 40, 5, emit=.3) for r in (.37, .46)]
@n7('q_goldh')
def _(m): mini(m, lambda q: (q.box(0, 0, 0, .5, .36, .36, 'gold', .02, gloss=.9), q.gable(0, 0, .36, .5, .36, .24, 'gold2', .05), q.box(0, -.185, .02, .12, .02, .2, '#a87412', .01), [q.box(a * .16, -.185, .16, .08, .02, .1, '#fff3b0', .005, emit=.5) for a in (-1, 1)]), 0, 0, .04, 1.1); [star(m, x, z, r, '#fff3b0', -.24, .8) for x, z, r in ((-.4, .74, .1), (.42, .56, .08), (.3, .88, .06))]
@n7('q_half_')
def _(m): m.box(0, 0, .3, 1.0, .16, .28, 'cream', .1); m.box(-.23, -.03, .34, .48, .16, .2, RG, .07); m.box(.01, -.05, .2, .035, .16, .48, 'dark', .01); star(m, .01, .8, .13, G, -.06)
@n7('q_shoddy')
def _(m): m.push(0, 0, .02, 0, 1.05, 0, .16); mini(m, A['hut2'], 0, 0, 0, .95); m.pop(); m.box(-.42, -.1, -.02, .06, .06, .66, 'wood2', .01, (0, .5, 0)); m.box(.05, -.3, .16, .4, .02, .07, 'wood', .005, (0, .5, 0)); m.box(.05, -.31, .16, .4, .02, .07, 'wood2', .005, (0, -.6, 0)); [m.ball(x, -.28, .0, r, 'stone2', 1, jig=.2) for x, r in ((-.2, .05), (.34, .07), (.22, .04))]
@n7('q_petr_')
def _(m): [(m.box(x, y, 0, .24, .2, .5, c, .03), m.box(x, y - .105, .28, .16, .02, .14, 'cream', .01), m.cyl(x, y, .5, .09, .05, 'white', 16), m.tube([(x + .12, y, .4), (x + .2, y - .04, .3), (x + .17, y - .05, .12), (x + .12, y - .04, .2)], .018, 'dark', 6)) for x, y, c in ((-.34, .06, RG), (0, -.04, G), (.32, .06, '#4aa8e8'))]; [coin(m, x, z, .08, -.22, .3) for x, z in ((-.16, .72), (.2, .8), (.02, .94))]
@n7('q_zoo_')
def _(m): mini(m, A['elephantRun'], 0, 0, .02, 1.5, -.75)
@n7('q_haggle')
def _(m): m.push(0, 0, .46, 0, 1, 0, -.5); m.box(.03, 0, -.2, .62, .07, .4, 'cream', .04); m.cyl(-.21, 0, 0, .05, .1, 'dark', 14, rot=(math.pi / 2, 0, 0)) if False else m.ball(-.2, -.03, 0, .05, 'dark', 2, (1, .5, 1)); m.tube([(-.24, 0, .03), (-.42, 0, .16), (-.5, 0, .02)], .014, RG, 6); m.tube([(-.02, -.05, -.13), (.2, -.05, .13)], .024, RG, 7); [m.ring(x, -.045, z, .055, .022, RG, 18, 6, (math.pi / 2, 0, 0)) for x, z in ((-.01, .08), (.19, -.08))]; m.pop()
@n7('q_after_')
def _(m): [m.poly([(x0, -.32), (x1, -.32), (x1 + .06, .32), (x0 + .02, .32)], z, .12, 'grassT') for x0, x1, z in ((-.52, -.06, .02), (.06, .52, -.06))]; [m.box(x, 0, z, .44, .56, .14, 'wood', .02) for x, z in ((-.28, -.1), (.3, -.18))]; m.push(-.26, 0, .14, 0, .7, 0, -.16); mini(m, A['house'], 0, 0, 0, .8); m.pop(); m.push(.3, 0, .06, 0, .7, 0, .22); mini(m, A['hut'], 0, 0, 0, .8); m.pop(); [m.tube([(a * .56, -.1, .1 + k * .1), (a * .62, -.1, .16 + k * .1), (a * .56, -.1, .22 + k * .1)], .015, 'white', 5, .5) for a in (-1, 1) for k in range(2)]
@n7('q_freeb')
def _(m): pcard(m, .16, .5, 2, .85, .3, .1, True); pcard(m, -.12, .44, 1, .95, -.14, -.04); m.ball(-.3, -.12, .76, .15, '#5fae3f', 3, (1, .4, 1)); m.ring(-.3, -.18, .76, .065, .022, 'white', 22, 7, (math.pi / 2, 0, 0)); star(m, .4, .86, .08, G, -.1)
@n7('q_coast_')
def _(m): m.box(.0, 0, -.12, 1.05, .7, .1, SEAC, .03, gloss=.9); m.poly([(-.52, -.12), (.1, -.2), (.52, .1), (.52, .34), (-.52, .34)], -.03, .1, SAND); mini(m, A['house2'], -.18, .12, .07, .62); m.cyl(.3, -.02, .06, .016, .44, 'white', 8); m.cyl(.3, -.02, .42, .22, .12, RG, 16, .01); [m.cyl(.3, -.02, .425, .222 - .001 * k, .118, c, 16, .01, rot=(0, 0, 0)) for k, c in ()]; m.tube([(-.5, -.3, .0), (-.2, -.34, .01), (.1, -.31, .0), (.4, -.33, .01)], .014, 'white', 5, .4); coin(m, -.42, .8, .09, -.1, .3); coin(m, .1, .9, .08, -.1, -.2)
@n7('q_bankh')
def _(m): mini(m, A['bank'], 0, .05, .02, .95); [m.tube([(x - .05, -.36, z), (x, -.36, z + .07), (x + .05, -.36, z)], .02, G, 6, .6) for x, z in ()]; [halo(m, x, z, .1, -.2) for x, z in ((-.34, .86), (.36, .8))]; [m.ball(x, -.2, z, .055, '#fff3b0', 2, emit=.9) for x, z in ((-.34, .78), (.36, .72))]
@n7('q_prayed')
def _(m): mini(m, A['church'], 0, .08, .0, .82); rays(m, .0, .82, .3, .46, 9, '#fff3b0', .14); m.ball(.34, -.22, .2, .13, RG, 3, gloss=.6, emit=.25); m.ball(.3, -.33, .25, .03, 'white', 1, emit=.5)
@n7('q_record')
def _(m): m.box(0, 0, -.04, .5, .3, .14, 'dark', .02); m.box(0, -.15, .0, .26, .02, .06, 'gold', .005, gloss=.8); m.cyl(0, 0, .1, .05, .16, 'gold', 14, gloss=.9); m.cyl(0, 0, .24, .1, .34, 'gold', 24, .27, gloss=.9); m.cyl(0, 0, .565, .275, .03, 'gold2', 24, gloss=.9); [m.ring(a * .27, 0, .44, .11, .028, 'gold', 20, 7, (math.pi / 2, 0, 0), gloss=.9) for a in (-1, 1)]; star(m, 0, .42, .11, 'white', -.24); [m.tube([(x, 0, .7), (x * 1.3, 0, .9)], .018, G, 5, .6) for x in (-.24, 0, .24)]
@n7('q_pract')
def _(m): m.cyl(0, .14, .46, .42, .1, RG, 34, rot=(math.pi / 2, 0, 0)); [m.cyl(0, .06 - k * .03, .46, r, .05, c, 30, rot=(math.pi / 2, 0, 0)) for k, (r, c) in enumerate(((.31, 'white'), (.21, RG), (.11, 'white')))]; [(m.tube([(x, -.06, z), (x + .22, -.42, z + .1)], .016, 'wood2', 6), m.ball(x, -.07, z, .03, 'dark', 1), m.box(x + .22, -.42, z + .06, .02, .1, .09, c, 0)) for x, z, c in ((.0, .46, G), (.05, .52, '#4aa8e8'), (-.06, .4, LF))]
@n7('q_rainy')
def _(m): m.cyl(0, 0, .02, .25, .5, '#e4f4fb', 22, .25, bev=.03, gloss=1); m.cyl(0, 0, .52, .2, .05, '#e4f4fb', 20, gloss=1); m.cyl(0, 0, .56, .23, .07, 'wood', 22, bev=.01); [m.ball(x, y, z, .09, RG, 2, gloss=.6, emit=.3) for x, y, z in ((-.1, -.19, .14), (.1, -.2, .15), (0, -.2, .3))]; cloud(m, .0, .0, .86, .5, '#8fa3bd'); [drop(m, x, -.1, z, .8) for x, z in ((-.34, .62), (.34, .66), (.42, .46))]
@n7('q_momen')
def _(m): m.ball(.2, 0, .34, .3, 'steel', 3, gloss=.8); m.ball(.1, -.24, .46, .06, 'white', 2, emit=.4); [m.tube([(-.55 + k * .04, 0, z), (-.16 - abs(z - .34) * .3, 0, z)], [.004, .035], c, 7, .4) for k, (z, c) in enumerate(((.12, G), (.26, OR), (.42, RG), (.56, OR)))]; m.box(0, 0, -.02, 1.0, .3, .06, 'wood', .02)
@n7('q_wgift')
def _(m): m.box(0, 0, 0, .56, .42, .4, PU, .03); m.box(0, 0, .37, .62, .48, .11, '#a478cf', .02); m.box(0, 0, 0, .11, .44, .5, G, .01); m.box(0, -.0, .0, .58, .11, .41, G, .01); [m.ring(a * .11, 0, .56, .09, .03, G, 18, 7, (math.pi / 2, 0, 0)) for a in (-1, 1)]; m.ball(0, 0, .53, .05, G, 2); pcard(m, .3, .74, 5, .5, .4, .12)
@n7('q_nohide')
def _(m): m.cyl(0, 0, -.04, .5, .06, 'grassT', 28, bev=.015); m.cyl(0, -.05, .025, .34, .012, '#fff3b0', 30, emit=.5); mini(m, A['hut'], 0, -.02, .03, .68, .25); m.cyl(.0, .0, .5, .13, .42, '#fff3b0', 20, .02, emit=.25) if False else None; [m.push(a * .4, .12, .92, 0, 1, .3, a * .75), m.cyl(0, 0, -.14, .13, .22, 'steel2', 18, .07, gloss=.5), m.ball(0, 0, -.14, .11, '#fff3b0', 2, (1, 1, .4), emit=1), m.pop()] if False else [(m.cyl(a * .4, .1, .7, .12, .2, 'steel2', 18, .07, rot=(0, -a * .7, 0), gloss=.5), m.ball(a * .385, .08, .7, .105, '#fff3b0', 2, (1, 1, .6), emit=1)) for a in (-1, 1)]; [m.tube([(a * .34, .04, .62), (a * .16, 0, .38)], [.03, .1], '#fff8d0', 10, .5) for a in (-1, 1)]
@n7('q_temper_')
def _(m): m.ball(0, 0, .36, .33, '#3a3642', 3, gloss=.6); m.cyl(.14, 0, .62, .08, .1, '#5a5464', 14, rot=(0, .4, 0)); m.tube([(.18, 0, .72), (.24, 0, .8), (.3, -.02, .82)], .022, 'cream', 7); flame(m, .33, -.02, .74, .42); [m.box(a * .11, -.31, .44, .13, .03, .035, RG, .008, (0, a * -.45, 0), emit=.5) for a in (-1, 1)]; [m.ball(a * .1, -.31, .37, .035, 'white', 1, emit=.4) for a in (-1, 1)]
@n7('q_crit_')
def _(m): m.ball(0, 0, .46, .15, '#fff3b0', 3, emit=1); [m.ring(0, 0, .46, r, w, c, 44, 8, (math.pi / 2, 0, 0), emit=e) for r, w, c, e in ((.25, .035, G, .7), (.36, .028, OR, .5), (.46, .02, RG, .4))]; [mini(m, A[k], .43 * math.cos(a), -.05, .43 + .4 * math.sin(a) - .06, .24, 0, 0, math.pi / 2 - a) for k, a in (('hut', .5), ('house', 1.57), ('hut2', 2.64), ('house2', 3.9), ('church', 5.5))]
@n7('q_encore')
def _(m): m.box(0, .1, -.04, 1.0, .5, .08, 'wood2', .02); [m.tube([(a * (.5 - k * .1), .06 - (k % 2) * .05, .04), (a * (.46 - k * .09), .06 - (k % 2) * .05, .5), (a * (.5 - k * .05), .05 - (k % 2) * .05, .92)], [.06, .055, .075], RG if k % 2 else '#b8372c', 9) for a in (-1, 1) for k in range(3)]; m.box(0, .02, .9, 1.1, .12, .1, '#b8372c', .03); [m.tube([(-.5 + k * .25, -.05, .92), (-.375 + k * .25, -.08, .82), (-.25 + k * .25, -.05, .92)], .02, G, 6) for k in range(4)]; star(m, 0, .42, .2, G, -.1, .7)
@n7('altarp')
def _(m): m.box(0, 0, -.04, .86, .56, .12, 'stone2', .03); m.box(0, 0, .07, .6, .4, .34, 'stone', .03); m.box(0, 0, .4, .78, .5, .1, 'stone2', .03); [m.box(a * .2, -.205, .12, .06, .02, .24, 'gold', .005, gloss=.8) for a in (-1, 1)]; flame(m, 0, 0, .5, .62); [coin(m, x, .54, .07, y, t) for x, y, t in ((-.26, -.14, .2), (.27, -.12, -.3), (.16, -.2, .4))]; rays(m, 0, .72, .38, .5, 7, '#fff3b0', .1)
if __name__ == '__main__':
    bad = []
    for k, f in Z.items():
        try: m = Model(k); f(m); P, N, K = finish(m, 32, .3, False, .62); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e: bad.append(f'{k}: {type(e).__name__} {e}')
    print('BAD', bad); open(HERE + '/names8.txt', 'w').write(','.join(Z)); print(len(Z))
