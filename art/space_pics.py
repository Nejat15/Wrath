# round 2 on the map and on its cards: python3 space_pics.py. Writes npz/t_*.npz (cards), npz/i_*.npz and npz/d_*.npz (map) and spaces.txt
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from more25 import *
import isles, towns5
from isles import tone, Z as OLD
A_ = {**A, **{k: f for k, f in W5.items()}}
KEY = dict(s='scott', g='greenh', c='cheese', m='modul', C='crew', t='telep', h='hotel', x='oxy', S='solar', u='shutt', M='magn', R='react', j='junk', V='gravi', J='jammer', N='hangar', Y='shgen', A='arkcore', b='bank', d='depot', w='works', z='freezer', y='zoo'); KEY[','] = 'crat1'; KEY[':'] = 'crat2'; KEY['!'] = 'mflag'; KEY['^'] = 'spike1'
def put(m, k, x, y, z, s, r=0, rx=0, ry=0): m.push(x, y, z, r, s, rx, ry); A_[k](m); m.pop()
def dome(m, x, y, z, r, h=1): w = min(1.5, r / .5); [m.tube([(x + r * CO(a) * CO(t), y + r * S(a) * CO(t), z + r * h * S(t)) for t in [PI * q / 14 for q in range(15)]], [.014 * w] * 15, '#eafaff', 6, .55) for a in (.4, .4 + PI / 3, .4 + 2 * PI / 3)]; m.ring(x, y, z, r, .02 * w, '#eafaff', 34, 6, emit=.5); m.ring(x, y, z + r * h * .55, r * .835, .012 * w, '#eafaff', 30, 5, emit=.5)
def rock(m, rows, top, t, holes=0):          # floating ground: tiles on top, cones hanging down
    n = len(rows); w = max(map(len, rows)); L = [((q - (w - 1) / 2) * t, ((n - 1) / 2 - r) * t, ch, (r + q) % 2, r, q) for r, row in enumerate(rows) for q, ch in enumerate(row) if ch not in ' ~']; side = tone(top, .62)
    at_ = {(r, q) for *_, r, q in L}; rnd_ = random.Random(len(L) * 7 + ord(top[1]))
    for x, y, ch, odd, r, q in L:
        d = min(sum((r + a * z, q + b * z) in at_ for z in (1, 2)) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))); m.box(x, y, -.14, t + .1, t + .1, .11, tone(top, .8), .03); m.box(x, y, -.05, t - .008, t - .008, .06, tone(top, .96 if odd else 1.05), .014); m.cyl(x, y, -.14 - (.2 + d * .2 + rnd_.random() * .16), t * .12, .2 + d * .2 + rnd_.random() * .1, tone(side, .85 + rnd_.random() * .3), 6, t * .72)
        if ch in KEY: put(m, KEY[ch], x, y, .012, t * .98, .1 * ((ord(ch) + r) % 5 - 2))
# map picture (rows, colour of the ground, domes on tiles), and the card: colour, what stands on it, the planet behind it (colour, x, z, size, ring)
P = dict(
  moonb=(['s,m', 'g!s', 'mxs'], '#b4aebb', [(.0, .0)], 's m ! g C s', ('#4fa3dc', 1.75, 1.28, .5, 0)), dustc=(['m:C', ',xm', 'bSm'], '#b08f78', [], 'm C : x b', ('#d89a5a', -1.8, 1.25, .46, 0)), belt=(['mC ', 'x:s', ' um'], '#93887b', [], 'm C : u x', ('#d86a42', 1.9, 1.3, .3, 0)),
  comet=([' mz', 's^C', 'mS^'], '#a6cfe4', [], 'm ^ C S ^ z', ('#d4f0fc', -1.85, 1.3, .36, 0)), cheesem=(['cs,', 's c', 'mcs'], '#ecb84a', [], 'c s , c m', ('#4fa3dc', 1.85, 1.3, .32, 0)), solarf=(['SmS', 'S:S', 'CSs'], '#b3a49c', [], 'S m S C S', ('#ffc83a', -1.8, 1.25, .4, 0)),
  fuelst=(['xud', 'm:x', 'uxs'], '#97929a', [], 'x u d x m', ('#e8a86a', 1.75, 1.25, .46, 1)), junky=(['jMj', 'm:j', 'jus'], '#8f887f', [], 'j M j m u', ('#6fb8a8', -1.8, 1.28, .42, 0)), twins=(['sm  ', 'C,m ', ' mtx', '  Cs'], '#ada5be', [], 's C , t m', ('#a07ad8', 1.8, 1.25, .46, 1)),
  ring=(['Cum', 'S C', 'mxh'], '#8a96b0', [], 'C S h u m', ('#4fa3dc', -1.7, 1.22, .56, 0)), redp=(['mg:', 'C,m', 'smg'], '#cc6244', [], 'm g : C s', ('#a07ad8', 1.95, 1.4, .22, 0)), skyl=(['hC', 'Ch'], '#928ca0', [], 'h C h C h', ('#ff8ac0', -1.85, 1.2, .5, 1)),
  golda=(['sbm', ',Cs', 'mxM'], '#d0a552', [], 's b : C M', ('#cfeefa', 1.85, 1.3, .32, 0)), zerop=(['wsC', 'M!y', 'usm'], '#b2a0d0', [], 'w M ! C s', ('#ff9ac8', -1.8, 1.25, .46, 0)), glassc=(['ghm', 'mbg', 'sCt'], '#9ab4b8', [(-.23, .23), (.23, -.23)], 'g h m b C', ('#cfeefa', 1.8, 1.25, .42, 0)),
  colony=(['smgC', 'x,ms', 'gChm', 'sm:S'], '#b4aebb', [(-.42, .42), (.42, -.42)], 's m g h C S', ('#4fa3dc', -1.8, 1.3, .4, 0)), redv=(['ms:C', 'S  m', 'c  s', 'mxCg'], '#cc6244', [(.42, -.42)], 'm S : C c g', ('#4fa3dc', 1.95, 1.45, .14, 0)), orbitc=([' Ch ', 'm  S', 'x  C', ' hu '], '#8a96b0', [], 'C h S u x m', ('#4fa3dc', -1.7, 1.24, .54, 0)),
  carous=(['mCs', 'xVS', 'Cum'], '#a498bc', [], 'm C V S u', ('#ff9ac8', 1.8, 1.25, .42, 0)), jamm=(['Sm:', 'CJs', 'xmt'], '#978799', [], 'S m J C t', ('#a07ad8', -1.8, 1.25, .44, 1)), drones=(['mCs', 'xNm', 'usM'], '#959ba0', [], 'm C N u M', ('#6fb8a8', 1.8, 1.25, .46, 0)),
  bigd=(['gmC', 'hbg', 'msm'], '#a2aeb2', [(0, 0, 1.15)], 'g m h C g', ('#cfeefa', -1.85, 1.3, .4, 0)), neigh=(['msC', 'g:s', 'tmm'], '#86a07e', [], 'm s t C g', ('#8fd06a', 1.8, 1.25, .44, 0)), newcap=(['hCbh', 'MR,t', 'CSxC', 'hmCu'], '#a59ea8', [], 'h C R b h M', ('#d86a42', -1.8, 1.28, .46, 0)),
  ark1=(['muCx', 'SmsC', 'xCmu', 'smSm'], '#707c9c', [], 'm u C S x s', ('#4fa3dc', 1.95, 1.45, .16, 0)), ark2=(['gChg', 'mbgm', 'ghCt', 'mgmg'], '#708e96', [(0, 0, 1.4)], 'g C h g t m', ('#8fd06a', -1.85, 1.35, .3, 0)), ark3=([' hY ', 'CRxM', 'uAAh', ' YC '], '#77657e', [], 'h Y A Y R', ('#ff6a5a', 1.85, 1.25, .42, 0)))
T_ = {}; I_ = {}
def planet(m, col, x, z, r, rg): z -= .92; m.ball(x, 3, z, r, col, 5, emit=.2); rg and m.ring(x, 2.6, z, r * 1.62, r * .09, tone(col, 1.25), 56, 6, rot=(1.25, .3, 0), emit=.5)
def stars(m, seed): q = random.Random(seed); [m.ball(q.uniform(-2.4, 2.4), 3.4, q.uniform(-.2, 1.0), q.choice((.009, .012, .018)), '#fff6e0', 1, emit=1) for _ in range(34)]
def ground(m, x0, x1, col): m.box((x0 + x1) / 2, .1, -.16, x1 - x0, 1.5, .18, col, .05); m.box((x0 + x1) / 2, .1, -.2, x1 - x0 + .1, 1.6, .1, tone(col, .8), .05); q = random.Random(int(x1 * 100)); [m.cyl(x0 + .25 + k * (x1 - x0 - .5) / 8, -.25 + q.random() * .5, -.62 - q.random() * .3, .06, .5 + q.random() * .3, tone(col, .55 + q.random() * .2), 6, .36) for k in range(9)]
for k, (rows, top, domes, line, pl) in P.items():
    def im(m, rows=rows, top=top, domes=domes, k=k):
        t = .46 if len(rows) == 3 else .56 if len(rows) == 2 else .42; rock(m, rows, top, t); [dome(m, d[0], d[1], .02, d[2] * .5 if len(d) > 2 else .4) for d in domes]
        if k == 'neigh': m.push(-.1, .1, .95, 0, .62, .1, .1); A_['ufos'](m); m.pop()
        if k == 'belt': [put(m, 'aster', x, y, z, s, z * 3) for x, y, z, s in ((-.6, .5, .55, .3), (.62, .3, .72, .22), (.1, .6, .95, .18))]
        if k == 'comet': [m.tube([(.5 + a, .4 - a, .1 + a), (.85 + a, .7 - a, .3 + a), (1.2 + a, .95 - a, .5 + a)], [.05, .03, .004], '#bfeaff', 7, .7) for a in (0, .1, -.1)]
        if k == 'dustc': isles.puff(m, -.38, -.1, .34, .2, '#d2b096'); isles.puff(m, .42, .3, .3, .22, '#c49f84')
        if k == 'drones': put(m, 'dronz', -.5, .2, .8, .8); put(m, 'dronz', .55, .1, .95, .7)
        if k == 'ark3': [m.ring(0, 0, .06, .3 + z * .09, .014, '#ff9a8a', 36, 6, emit=.8) for z in range(2)]
    def tm(m, top=top, line=line, pl=pl, k=k):
        L = line.split(); n = len(L); ground(m, -2.45, 2.45, top); planet(m, *pl); stars(m, len(k) * 13 + ord(k[0])); q = random.Random(n * 5 + ord(k[1]))
        for z, ch in enumerate(L): put(m, KEY[ch], -2.0 + z * 4.0 / (n - 1), .02 + (z % 2) * .12, .02, {'V': 1.15, 'J': 1.12, 'N': 1.15, 'A': 1.25}.get(ch, .92 if n < 6 else .84), .12 * ((z * 3) % 5 - 2))
        if k in ('moonb', 'glassc', 'colony', 'redv'): dome(m, -1.0 if n < 6 else -.8, .1, .02, .62, 1.1)
        if k in ('bigd', 'ark2'): dome(m, 0, .3, .02, 2.1, .62)
        if k == 'neigh': m.push(.15, -.1, 1.3, 0, .8, .12, .1); A_['ufos'](m); m.pop(); m.cyl(.15, -.1, .5, .36, .72, '#e6ffb0', 24, .12, emit=.5) if False else None
        if k == 'belt': [put(m, 'aster', x, 0, z, s, x) for x, z, s in ((-1.4, 1.5, .42), (.3, 1.65, .3), (1.2, 1.15, .24), (-.4, 1.2, .2))]
        if k == 'dustc': [isles.puff(m, x, -.35, z, .3, c) for x, z, c in ((-1.1, .3, '#d2b096'), (1.25, .34, '#c49f84'))]
        if k == 'drones': put(m, 'dronz', -.75, -.2, 1.35, .9); put(m, 'dronz', .8, -.1, 1.55, .8)
        if k == 'comet': [m.tube([(1.2, .6, .5 + a), (2.0, .8, .95 + a), (2.7, .9, 1.3 + a * 1.6)], [.07, .045, .006], '#bfeaff', 8, .8) for a in (0, .16, -.16)]
    I_['i_' + k] = im; T_['t_' + k] = tm
# the strange places, up there
def spot(m, col, r=.5): m.cyl(0, 0, -.12, r + .06, .1, tone(col, .8), 30, bev=.02); m.cyl(0, 0, -.03, r, .045, col, 30, bev=.012); [m.cyl(x, y, -.6 + a, .05, .5 - a, tone(col, .6), 6, .26) for x, y, a in ((0, 0, 0), (.2, .12, .12), (-.2, .1, .08), (.02, -.2, .1))]
def card_(m, x, y, z, c, a=0, s=1, rx=0, ry=0, e=0): m.push(x, y, z, a, s, rx, ry); m.box(0, 0, 0, .15, .014, .21, '#fff8e6', .014, emit=e); m.box(0, -.01, .055, .105, .004, .095, c, .004, emit=e); m.pop()
def sparks(m, L): [m.ball(x, y, z, r, c, 1, emit=1) for x, y, z, r, c in L]
# it's black, and light goes round it
def blackhole(m, s=1):
    m.push(0, 0, 0, 0, s); m.ball(0, 0, .56, .27, '#07060e', 5); T = (1.22, .22, 0); [m.ring(0, 0, .56, r, w, c, 64, 8, rot=T, emit=e) for r, w, c, e in ((.37, .03, '#fff2c8', 1), (.435, .028, '#ffc85a', 1), (.5, .026, '#ff8f3a', .9), (.565, .02, '#e0526a', .8), (.625, .012, '#8a4ac0', .7))]; m.ring(0, .02, .56, .3, .016, '#ffe2a0', 54, 7, rot=(PI2 - .12, 0, 0), emit=1)
    card_(m, -.5, -.28, .78, '#f0a53a', .5, .95, .3, .4); card_(m, .52, -.2, .4, '#5aa9e6', -.5, .75, -.4, .6); card_(m, .3, -.34, .66, '#58c08a', .2, .5, .5, 1.2); [m.ball(x, y, z, r, '#8f8a98', 1, jig=.1) for x, y, z, r in ((-.34, -.36, .5, .045), (.62, .1, .74, .05), (-.62, .1, .38, .035), (.08, -.44, .4, .03))]; m.pop()
# rings that get smaller and smaller, and another sky at the end
def wormhole(m, s=1):
    m.push(0, 0, 0, .16, s); n = 9; C_ = ['#5a3ab0', '#6a48c8', '#7a5ad8', '#7a70e4', '#6a8cec', '#5aa8f0', '#5ac8f0', '#7ae0f0', '#b8f4f4']
    for k in range(n): m.ring(.012 * k, -.12 + k * .075, .56 + .008 * k, .5 - .043 * k, .05 - .002 * k, C_[k], 46, 9, rot=(PI2, 0, 0), emit=.35 + k * .06)
    m.push(.1, .52, .63, 0, 1, PI2, 0); m.cyl(0, 0, -.03, .15, .03, '#bff4ff', 30, emit=.9); m.pop(); m.ball(.05, .44, .66, .045, '#ffc85a', 2, emit=.8); [m.tube([(x * .5 * CO(a), -.17, .56 + .5 * S(a)), (x * .6 * CO(a + .25), -.2, .56 + .58 * S(a + .25)), (.62 * x * CO(a + .5), -.2, .56 + .6 * S(a + .5))], [.03, .02, .003], c, 7, .6) for x, a, c in ((1, .3, '#a07ae8'), (1, 2.3, '#6fe0ff'), (1, 4.3, '#ff9ad0'), (1, 5.5, '#a07ae8'))]
    m.push(-.3, -.42, .3, .7, .5, 0, .5); put(m, 'podb', 0, 0, 0, 1.0); m.pop(); sparks(m, [(-.56, -.2, .92, .022, '#fff6e0'), (.6, -.2, .2, .02, '#fff6e0'), (.66, -.1, .86, .026, '#ffe27a'), (-.62, -.1, .3, .018, '#9fe8ff')]); m.pop()
# a ball of ice with a long tail, and somebody's bag tied to it
def bigcomet(m, s=1):
    m.push(0, 0, 0, 0, s); m.ball(-.42, 0, .44, .235, '#d6f0fc', 4, jig=.05, emit=.16); [m.ball(x, y, z, r, '#a8d8f0', 2) for x, y, z, r in ((-.5, -.2, .5, .05), (-.34, -.21, .36, .035), (-.56, -.15, .33, .03))]
    for k, (a, c, w) in enumerate((('0', '#8fdcff', .1), ('1', '#c8f2ff', .085), ('2', '#5ab8f0', .08), ('3', '#ffffff', .05))): d = (k - 1.5) * .07; m.tube([(-.34, .04, .46 + d), (-.05, .06, .56 + d * 1.6), (.3, .06, .74 + d * 2.2), (.7, .04, 1.02 + d * 3)], [w * 1.5, w * 1.1, w * .7, .004], c, 9, .45)
    m.tube([(-.24, -.14, .42), (-.1, -.24, .34), (.06, -.27, .3)], [.012] * 3, '#e0c088', 6); m.ball(.16, -.28, .22, .12, '#a8703e', 3, (1, .85, 1.05)); m.cyl(.13, -.28, .31, .04, .05, '#c08a50', 14, .06); m.ring(.13, -.28, .325, .042, .012, '#ffd84a', 20, 6); sparks(m, [(.15 + k * .06, -.38, .22 + .03 * (k % 2), .02, '#ffd84a') for k in range(2)] + [(.5, -.1, .5, .02, '#ffffff'), (.72, -.05, .74, .024, '#c8f2ff'), (.24, -.1, .98, .02, '#ffffff'), (-.66, -.15, .74, .018, '#fff6e0')]); m.pop()
# it still works, nobody knows why
def vending(m, s=1):
    m.push(0, 0, .06, -.2, s, .05, -.1); m.box(0, .06, 0, .64, .42, 1.06, '#d8402c', .05, gloss=.3); m.box(0, .06, 1.06, .56, .36, .05, '#a82e20', .02); m.box(-.1, -.155, .3, .36, .02, .66, '#182338', .02); [m.box(-.1, -.166, .36 + r * .15, .34, .02, .016, STE2, .003) for r in range(4)]
    [m.box(-.215 + q * .078, -.172, .38 + r * .15, .052, .03, .095, ('#ffd42e', '#5aa9e6', '#58c08a', '#ff7ab0', '#ff8a3a')[(q * 2 + r * 3) % 5], .01, emit=.3) for r in range(4) for q in range(4) if (q, r) not in ((2, 1), (0, 3))]; m.box(.2, -.16, .52, .13, .02, .42, '#f2eee6', .012); [m.box(.17 + (k % 2) * .055, -.174, .62 + (k // 2) * .06, .036, .012, .036, ('#58c08a', '#ffd42e')[k % 2], .006, emit=.5) for k in range(8)]; m.box(.2, -.174, .55, .07, .008, .02, '#2e2830', 0); m.box(.2, -.172, .875, .1, .01, .04, '#7affc0', .004, emit=1); m.box(-.04, -.16, .1, .44, .03, .13, '#2e2830', .02); m.box(-.04, -.18, .13, .16, .03, .06, '#ffd42e', .012, (0, .25, 0)); m.box(0, -.16, .985, .56, .02, .055, '#fff0c0', .01, emit=.8)
    [m.cyl(x, y, -.05, .035, .06, STE2, 10) for x in (-.26, .26) for y in (-.1, .22)]; m.tube([(.3, .22, .12), (.44, .2, .02), (.56, .06, .1), (.62, -.08, .26), (.7, -.12, .24)], [.016] * 5, '#2e2830', 7); m.box(.735, -.125, .21, .07, .05, .06, '#2e2830', .012); [m.box(.785, -.125 + a * .014, .235, .05, .008, .012, 'gold', 0) for a in (-1, 1)]; m.pop()
    m.push(0, 0, 0, 0, s); m.ball(-.6, -.2, .4, .04, STE, 1, gloss=.6); m.cyl(-.58, -.28, .72, .035, .012, 'gold', 18, rot=(.8, .4, 0), gloss=.8); m.cyl(.62, -.25, .86, .035, .012, 'gold', 18, rot=(1.1, -.5, 0), gloss=.8); m.pop()
# six arms, three eyes, and all of it for swapping
def trader(m, s=1):
    m.push(0, 0, 0, 0, s); G1, G2 = '#7ac46a', '#5aa452'; [m.cyl(x, .22, 0, .024, 1.02, 'wood', 10) for x in (-.5, .5)]; m.poly([(-.6, -.1), (.6, -.1), (.62, .3), (-.62, .3)], 1.0, .04, '#7a5ad0', bev=.01); [m.box(-.45 + k * .18, -.115, .9, .09, .02, .11, ('#fff0cc', '#7a5ad0')[k % 2], .01) for k in range(6)]
    m.cyl(0, .12, .1, .2, .42, '#ff9a4a', 26, .15, bev=.02); m.ball(0, .1, .72, .22, G1, 4, (1.05, .92, 1)); [(m.ball(x, -.09, z, .062, '#fffdf2', 3), m.ball(x * 1.03, -.14, z, .028, '#1c1a22', 2)) for x, z in ((-.11, .76), (0, .82), (.11, .76))]; m.tube([(-.07, -.115, .645), (0, -.13, .62), (.07, -.115, .645)], .012, '#2c5a2a', 6); [(m.tube([(a * .1, .1, .9), (a * .17, .08, 1.0)], .014, G2, 6), m.ball(a * .18, .08, 1.02, .03, '#ffd42e', 2, emit=.7)) for a in (-1, 1)]
    for a in (-1, 1):
        for q, (x, y, z) in enumerate(((.44, -.24, .72), (.38, -.36, .5), (.2, -.42, .4))): m.tube([(a * .15, .06, .42 - q * .07), (a * (x * .75), y * .3, z - .16), (a * x, y, z - .02)], [.035, .03, .026], G1, 8); m.ball(a * x, y, z, .04, G2, 2)
    m.box(0, -.18, .1, .92, .3, .06, 'wood', .015); m.box(0, -.3, 0, .9, .04, .13, 'wood2', .01)
    star(m, -.44, .82, .075, '#ffd42e', -.26, .5); hrt_(m, .44, -.26, .8, .13); m.ball(-.38, -.38, .575, .05, '#5ad0f0', 2, (1, .8, 1.2), gloss=.9, emit=.3); m.cyl(.38, -.38, .53, .03, .07, '#ff7ab0', 14, .045, gloss=.6); card_(m, -.2, -.45, .42, '#f0a53a', .1, .7, -.25); card_(m, .2, -.45, .42, '#5aa9e6', -.1, .7, -.25); m.pop()
def hrt_(m, x, y, z, s): [m.ball(x + a * s * .24, y, z + s * .12, s * .34, '#e8405a', 2, (1, .7, 1), gloss=.5) for a in (-1, 1)]; m.cyl(x, y, z - s * .5, s * .04, s * .62, '#e8405a', 16, s * .52, gloss=.5)
# the lights are still on
def emptystation(m, s=1):
    m.push(0, 0, 0, 0, s); m.push(0, .1, .56, 0, 1, 0, PI2); m.cyl(0, 0, -.44, .25, .88, WH, 30, bev=.04, gloss=.3); [m.cyl(0, 0, z, .258, .035, c, 30) for z, c in ((-.3, OR), (.27, OR))]; m.cyl(0, 0, .44, .16, .12, STE, 24, bev=.01, gloss=.5); m.cyl(0, 0, -.56, .16, .12, STE, 24, bev=.01, gloss=.5); m.pop(); [port(m, x, -.15, .62, .055, e=1) for x in (-.18, .18)]; m.box(0, -.15, .33, .19, .04, .32, NAVY, .03); m.box(0, -.172, .35, .14, .012, .27, '#ffe08a', .02, emit=1); m.box(.1, -.2, .35, .02, .09, .27, STE2, .006)
    for a in (-1, 1): m.box(a * .3, .12, .95, .02, .02, .12, STE2, 0); m.push(a * .3, .1, 1.1, a * .12, 1, .35, 0); m.box(0, 0, 0, .44, .02, .2, '#2456a8', .006, gloss=.7); [m.box(-.16 + k * .11, -.012, 0, .008, .004, .2, STE, 0) for k in range(4)]; m.pop()
    m.cyl(-.5, .1, .74, .012, .3, STE2, 6); m.ball(-.5, .1, 1.06, .026, '#ff6a4a', 1, emit=1); m.box(0, -.3, 0, 1.1, .34, .05, STE2, .015); m.box(-.32, -.3, .05, .13, .11, .2, '#3a4152', .02); m.box(-.32, -.36, .1, .07, .005, .09, '#7affc0', 0, emit=.9); [m.cyl(-.35 + k * .06, -.3, .25, .014, .025, 'gold', 10) for k in range(2)]; m.cyl(.03, -.32, .05, .09, .11, STE, 24, .1, gloss=.6); m.cyl(.03, -.32, .155, .088, .012, '#e0803a', 22); [m.ball(.03 + a * .11, -.32, .13, .02, STE2, 1) for a in (-1, 1)]; [m.ball(.03 + a, -.32, .24 + b, .024, '#eef4fa', 1) for a, b in ((-.02, 0), (.03, .05), (.0, .1))]; m.box(.35, -.3, .05, .22, .17, .08, '#d8402c', .015); m.box(.35, -.3, .13, .19, .14, .012, '#fff0c0', .004); m.ball(.31, -.32, .165, .022, '#5aa9e6', 1); m.ball(.38, -.28, .165, .022, '#58c08a', 1); m.pop()
# he's smiling
def frozenman(m, s=1):
    m.push(0, 0, 0, 0, s); I1, I2 = '#bfe8fa', '#8fcdf0'; m.push(0, 0, .06, 0, 1, 0, .1); [m.cyl(a * .1, .02, .02, .085, .26, WH, 18, .08, bev=.02) for a in (-1, 1)]; m.cyl(0, .02, .24, .2, .34, WH, 26, .17, bev=.04); m.box(0, -.16, .32, .2, .05, .13, STE, .02); [m.ball(-.05 + k * .05, -.19, .4, .016, c, 1, emit=.7) for k, c in enumerate(('#ff6a4a', '#ffd42e', '#58c08a'))]; m.box(0, .2, .26, .3, .12, .34, STE2, .04)
    m.ball(0, 0, .76, .215, WH, 4); m.ball(0, -.085, .765, .165, '#bfe6f6', 4, (1, .8, .92), gloss=.6); m.ball(0, -.11, .75, .115, '#f0c8a0', 3, (1, .9, 1)); [m.tube([(a * .05 - .025, -.222, .775), (a * .05, -.226, .768), (a * .05 + .025, -.222, .775)], .007, '#3a2620', 5) for a in (-1, 1)]; m.tube([(-.045, -.217, .715), (0, -.224, .695), (.045, -.217, .715)], .009, '#8a2a30', 6)
    m.tube([(-.17, 0, .52), (-.28, -.04, .38), (-.25, -.1, .27)], [.065, .06, .055], WH, 10); m.ball(-.25, -.11, .24, .055, OR, 2); m.tube([(.17, 0, .52), (.32, -.08, .52), (.4, -.18, .62)], [.065, .06, .055], WH, 10); m.ball(.41, -.2, .66, .06, OR, 2); card_(m, .43, -.25, .7, '#e052f0', -.2, 1.05, -.1, .15, .35); m.pop()
    [put(m, 'spike1', x, y, 0, z, a) for x, y, z, a in ((-.4, .14, 1.0, 0), (.42, .18, 1.15, 1), (-.16, .34, 1.35, 2), (.2, .36, 1.2, 3), (-.5, -.12, .6, 1.5), (.3, -.26, .55, 2.2))]; [m.ball(x, y, z, r, c, 2, jig=.09, gloss=.6) for x, y, z, r, c in ((-.18, -.12, .1, .15, I1), (.16, -.1, .08, .17, I2), (0, -.18, .04, .13, I1), (-.34, .0, .1, .13, I2), (.36, .02, .1, .13, I1))]; [m.cyl(x, y, z, .001, h, I1, 6, .028) for x, y, z, h in ((-.12, -.13, .5, .12), (.05, -.16, .47, .1), (-.24, -.06, .16, .1))]; m.ball(.1, .1, .97, .12, '#eefaff', 2, (1.1, 1, .5)); m.pop()
# it's asleep, and everything around it grows
def babystar(m, s=1):
    m.push(0, 0, 0, 0, s); m.ball(0, 0, .56, .29, '#ffd23f', 5, emit=.75); [(m.push(0, 0, .56, 0, 1, 0, a), m.cyl(0, 0, .29, .1, .17, '#ffb42e', 14, .012, emit=.8), m.pop()) for a in [k * TAU / 9 + .17 for k in range(9)]]; m.ring(0, 0, .56, .33, .016, '#fff2b8', 50, 7, rot=(PI2, 0, 0), emit=1)
    [m.tube([(a * .11 - .045, -.268, .6), (a * .11, -.283, .578), (a * .11 + .045, -.268, .6)], .014, '#8a4a12', 6) for a in (-1, 1)]; m.tube([(-.05, -.283, .5), (0, -.292, .485), (.05, -.283, .5)], .012, '#8a4a12', 6); [m.ball(a * .185, -.226, .53, .036, '#ff9a5a', 2, (1, .4, .7), emit=.5) for a in (-1, 1)]
    card_(m, -.56, -.2, .3, '#58c08a', .3, .8, 0, .15, .2); card_(m, .56, -.22, .36, '#58c08a', -.25, 1.7, 0, -.12, .35); [m.tube([(x, y, z), (x + a * .05, y - .02, z + .13), (x + a * .14, y - .03, z + .2)], [.018, .015, .008], '#4d9a4a', 6) for x, y, z, a in ((.52, -.26, .56, -1), (.62, -.26, .55, 1))]; [m.ball(x, y, z, .045, '#8fd052', 2, (1.3, .4, .7)) for x, y, z in ((.38, -.29, .77), (.77, -.29, .76))]; sparks(m, [(-.42, -.2, .98, .026, '#fff6c0'), (.36, -.2, 1.02, .02, '#fff6c0'), (-.66, -.1, .66, .02, '#ffe27a'), (.12, -.3, .14, .02, '#ffe27a')]); m.pop()
star = getattr(__import__('more27'), 'star')
# floats: there's no ground under it
SPOTS = dict(blackh=(blackhole, None, .96, 1.62, ('#7a5ad0', -1.75, 1.3, .34, 0)), wormh=(wormhole, None, .96, 1.62, ('#6fb8a8', 1.8, 1.3, .32, 0)), cometr=(bigcomet, None, .95, 1.5, ('#4fa3dc', -1.8, 1.4, .3, 0)), vendo=(vending, None, .82, 1.32, ('#ff9ac8', 1.75, 1.25, .42, 0)),
  barter=(trader, '#a08a6a', .82, 1.35, ('#8fd06a', 1.8, 1.3, .36, 0)), statio=(emptystation, '#8f98a8', .8, 1.2, ('#4fa3dc', -1.8, 1.32, .4, 0)), frozen=(frozenman, '#b8d4e2', .92, 1.5, ('#cfeefa', -1.75, 1.3, .36, 0)), newst=(babystar, None, .95, 1.62, ('#ff9ac8', 1.85, 1.4, .26, 0)))
def drift(m, seed): q = random.Random(seed); [m.ball(q.uniform(1.15, 2.2) * a, .3, q.uniform(-.1, .7), q.uniform(.07, .17), q.choice(('#8f8a98', '#7a7488', '#a59cb8')), 2, jig=.12) for a in (-1, 1, -1, 1)]
for k, (f, col, s, s2, pl) in SPOTS.items(): I_['u_' + k] = (lambda f, col, s: lambda m: (col and spot(m, col), m.push(0, 0, .015 if col else -.12, 0, s), f(m), m.pop()))(f, col, s); T_['t_u_' + k] = (lambda f, col, s2, pl, k: lambda m: (ground(m, -2.2, 2.2, col) if col else drift(m, ord(k[1]) + len(k)), planet(m, *pl), stars(m, ord(k[0]) + 5), m.push(0, .05, .02 if col else -.32, 0, s2), f(m), m.pop(), col and [put(m, q, x, .1, .02, .9) for q, x in (('crat1', -1.6), ('crat2', 1.6))]))(f, col, s2, pl, k)
# what's left of one, the Ark, and what floats in between
I_['i_ruins'] = lambda m: (rock(m, [':, ', ' :,', ',  '], '#7a7488', .46), [m.ball(x, y, z, r, c, 2) for x, y, z, r, c in ((.02, .1, .5, .13, '#8f8a98'), (.08, .1, .74, .17, '#a5a0ae'), (.02, .12, 1.0, .2, '#bdb8c5'))])
def ark(m): m.push(0, 0, .15); m.poly([(1.0, 0), (.62, .3), (-.62, .36), (-.86, .2), (-.86, -.2), (-.62, -.36), (.62, -.3)], -.22, .2, '#5f6c92', bev=.05, gloss=.35); m.poly([(.86, 0), (.55, .24), (-.56, .29), (-.74, .16), (-.74, -.16), (-.56, -.29), (.55, -.24)], -.03, .07, WH2, bev=.02); [put(m, k, x, y, .04, s) for k, x, y, s in (('crew', .32, .1, .26), ('modul', .5, -.06, .22), ('hotel', -.42, .1, .3), ('scott', .2, -.12, .2), ('arkcore', -.08, .02, .36), ('shgen', -.42, -.13, .24))]; dome(m, .34, 0, .04, .27, .9); [(m.push(-.88, y, -.12, 0, 1, 0, -PI2), m.cyl(0, 0, -.04, .11, .16, NAVY, 18, .14), m.cyl(0, 0, .11, .1, .02, '#7ae0ff', 16, emit=1), m.cyl(0, 0, .13, .09, .3, '#bff2ff', 14, .01, emit=.8), m.pop()) for y in (-.17, .17)]; [m.box(-.3, a * .42, -.16, .5, .2, .05, OR, .02) for a in (-1, 1)]; m.pop()
I_['i_ark'] = ark
I_['d_satel'] = lambda m: put(m, 'satel', 0, 0, .1, .62, .5, .3, .2); I_['d_aster'] = lambda m: ([put(m, 'aster', x, y, z, s, z * 4) for x, y, z, s in ((-.12, 0, 0, .55), (.3, -.1, .1, .28), (.12, .2, .28, .2))]); I_['d_podb'] = lambda m: put(m, 'podb', 0, 0, 0, 1.2, .6); I_['d_ufos'] = lambda m: put(m, 'ufos', 0, 0, .1, .7, 0, .1, .1)
if __name__ == '__main__':
    bad = []; only = sys.argv[1].split(',') if len(sys.argv) > 1 else None
    for k, f in {**T_, **I_}.items():
        if only and k not in only: continue
        try: m = Model(k); f(m); A1, N, K = finish(m, 26, .35, False, .6); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([A1[:, 0], A1[:, 2], -A1[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e: bad.append(f'{k}: {type(e).__name__} {e} ' + __import__('traceback').format_exc().split('\n')[-4][:160])
    print('BAD', bad); open(HERE + '/spaces.txt', 'w').write(','.join(T_) + '\n' + ','.join(I_)); print(len(T_), len(I_))
