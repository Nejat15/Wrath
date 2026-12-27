# the islands on the map: every one a small toy of its own, seen from above, with shallow water and foam around it
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
import math, numpy as np, random
import towns5; from more10 import *; from city import A
import more9
Z = {}
KEY = dict(h='hut', H='house', j='hut2', J='house2', c='church', f='flats', F='flats2', o='office', O='office2', b='bank', p='petrol', d='depot', P='power', t='tower', w='works', z='freezer', y='zoo', B='barn', m='mill', a='airport', l='lab', s='spire', r='ruin', T='tree1', U='tree2', i='ice', q='turret', x='bee' if False else 'boulder')
SH, FO, SAND = '#79cfe2', '#f4fdff', '#f0dcaa'
def pad(m, x, y, z, t, r, h, c, e=0):          # a tile with round corners that's bigger by r on every side
    m.box(x, y, z, t + 2 * r, t, h, c, 0, emit=e); m.box(x, y, z + .0004, t, t + 2 * r, h, c, 0, emit=e); [m.cyl(x + a * t / 2, y + b * t / 2, z + .0002, r, h, c, 18, emit=e) for a in (-1, 1) for b in (-1, 1)]
def base(m, L, t, z=0):          # L: (x, y, height, colour). Every tile lies a hair higher than the one before, so that nothing is in the same place twice
    for k, (x, y, h, c) in enumerate(L): pad(m, x, y, -.262 + k * .0008, t, .3, .008, FO, .55)
    for k, (x, y, h, c) in enumerate(L): pad(m, x, y, -.236 + k * .0008, t, .245, .008, SH, .35)
    for k, (x, y, h, c) in enumerate(L): pad(m, x, y, -.2 + k * .0008, t, .1, .085, SAND)
def isle(m, rows, top, heights=None, side='#a8703f', s=1.0, t=None, foam=True, lift=0):
    n = len(rows); w = max(map(len, rows)); t = t or (.5 if w < 4 else .46); L = []; B_ = []
    for r, row in enumerate(rows):
        for q, ch in enumerate(row):
            if ch == ' ': continue
            x, y = (q - (w - 1) / 2) * t, ((n - 1) / 2 - r) * t; h = (heights[r][q] if heights else '0'); h = int(h) * .16; L.append((x, y, h, ch)); B_.append((x, y, h, ch, (r + q) % 2))
    if foam: base(m, L, t)
    for x, y, h, ch, odd in B_:
        z = lift + h
        if ch == '~': m.box(x, y, lift - .12, t + .01, t + .01, .06, '#4fb4dc', 0, gloss=.6, emit=.15); continue
        m.box(x, y, lift - .16, t - .006, t - .006, .13 + h, side, .015); m.box(x, y, z - .035, t - .012, t - .012, .05, tone(top, .95 if odd else 1.04), .015)
        if ch in KEY: m.push(x, y, z + .012, .12 * ((ord(ch) + int(x * 7)) % 5 - 2), t * .98 * s); A[KEY[ch]](m); m.pop()
def tone(c, k): c = c.lstrip('#'); return '#' + ''.join('%02x' % max(0, min(255, int(int(c[i:i + 2], 16) * k))) for i in (0, 2, 4))
def put(m, k, x, y, z, s, r=0, rx=0, ry=0): m.push(x, y, z, r, s, rx, ry); A[k](m); m.pop()
def I(k, rows, top, extra=None, **kw):
    def f(m): isle(m, rows, top, **kw); extra and extra(m)
    Z['i_' + k] = f
def puff(m, x, y, z, s=.2, c='white'): [m.ball(x + a * s, y + b * s, z + d * s, r * s, c, 2, (1, 1, .8)) for a, b, d, r in ((0, 0, 0, .75), (.7, .1, -.1, .52), (-.7, .05, -.1, .56), (.3, -.35, -.05, .5), (-.25, .3, .1, .5))]
def cactus(m, x, y, z=.02): m.cyl(x, y, z, .035, .26, '#5f9a4e', 9, bev=.015); [m.tube([(x, y, z + .12), (x + a * .08, y, z + .13), (x + a * .085, y, z + .21)], .024, '#5f9a4e', 7) for a in (-1, 1)]
def needle(m, x, y, h): m.cyl(x, y, 0, .15, h, '#b7aea0', 7, .02, jig=.02) if False else m.cyl(x, y, -.02, .16, h, '#b7aea0', 7, .03)
def palm(m, x, y, z=0): m.tube([(x, y, z), (x + .02, y, z + .18), (x + .08, y, z + .36)], .024, 'wood', 7); [m.ball(x + .08 + .1 * math.cos(a), y + .1 * math.sin(a), z + .36, .09, '#5fa844', 2, (1.3, .5, .3), rot=(0, .4, a)) for a in [k * math.tau / 5 for k in range(5)]]
def ghost(m, x, y, z, s=.4): put(m, 'ghost', x, y, z, s)
G = '#93c95c'
I('hamlet', ['hT.', '.cH', 'jTB'], G)
I('oiltown', ['pw.', 'dpH', '.wp'], '#cda564')
I('harbour', ['dw ', 'Hd ', 'thd'], '#9fc49a', lambda m: (put(m, 'boat', .52, .22, -.24, .5, .5), m.box(.52, .5, -.12, .5, .14, .05, 'wood', .01)))
I('oldtown', ['HcJ', 'JHF', 'cHJ'], '#cfa877')
I('festival', ['yHf', 'BcH', 'fHy'], '#c495c8', lambda m: [(m.ball(x, y, z, .1, c, 3, (1, 1, 1.15)), m.tube([(x, y, z - .1), (x, y, z - .32)], .007, 'white', 4)) for x, y, z, c in ((-.5, .1, .85, 'red'), (.1, .3, 1.05, 'gold'), (.55, 0, .9, '#5fb8ea'))])
I('grid', ['PfP', 'oPo', 'PfP'], '#aab4bd')
I('resort', ['TzT', 'HUh', 'zHT'], '#fbfdff', heights=['221', '110', '000'], side='#c9d6e0')
I('finance', ['obO', 'bOo', 'Oob'], '#8f97b8', side='#6a6f8c')
I('airfield', ['t.a', '...', 'afh'], '#a5c27c', lambda m: (m.box(0, 0, .02, 1.45, .3, .012, '#6f7480', .0), [m.box(-.55 + k * .22, 0, .034, .1, .03, .004, 'white', 0, emit=.4) for k in range(6)], put(m, 'plane', .1, .02, .34, .62, .5)))
I('mills', ['mBm', '.m.', 'Bmh'], '#d3d464')
I('damtown', ['HTf', '~~~', 'h.c'], '#93bd6c', lambda m: put(m, 'dam', 0, -.02, -.06, .75))
I('science', ['lol', 'flh', 'oTl'], '#a0c4b4')
I('lagoon', ['hTH', 'j~T', 'Thj'], G, lambda m: put(m, 'boat', .02, 0, -.08, .34, .8))
I('islets', ['H h', '   ', 'f c'], G)
I('bay', ['Hhf', 'H  ', 'jcT'], G, lambda m: put(m, 'boat', .32, .0, -.24, .5, .3))
I('canyon', ['H~f', 'h~c', 'T~H'], '#e0955f', heights=['202', '202', '202'], side='#c06a3c')
I('jungle', ['UTU', 'ThU', 'UTj'], '#4f9f48', lambda m: [m.ball(x, y, .12, .15, c, 2) for x, y, c in ((-.25, .25, '#3f8a3a'), (.28, -.2, '#5fb050'), (.25, .28, '#3f8a3a'), (-.6, -.25, '#5fb050'))])
I('desert', ['h..', '.J.', '..h'], '#f0d49c', lambda m: [cactus(m, x, y) for x, y in ((.05, .5), (.5, .05), (-.5, -.08), (-.1, -.5))])
I('crater', ['h.H', '...', 'j.f'], '#94877c', lambda m: put(m, 'volcano', 0, .02, 0, .98))
I('needles', ['h.H', '...', 'H.j'], '#b9b5a2', lambda m: [needle(m, x, y, h) for x, y, h in ((0, .5, .75), (-.48, 0, .6), (.05, .0, 1.05), (.5, .05, .7), (0, -.48, .5))])
I('sinking', ['Hhf', 'cH ', 'h  '], '#a9cf74', lambda m: (m.push(.42, -.36, -.17, .3, 1, .3, .28), m.box(0, 0, 0, .5, .5, .14, '#a8703f', .02), m.box(0, 0, .12, .49, .49, .05, '#a9cf74', .015), put(m, 'hut2', 0, 0, .16, .45), m.pop(), [m.ring(.42, -.42, -.235, r, .012, FO, 34, 5, (0, 0, 0), emit=.6) for r in (.4, .5)]))
I('shelf', ['z.i', 'ihz', '.zi'], '#dff3fb', side='#9fd6ee')
I('stairs', ['HfH', 'hcJ', 'jTh'], G, heights=['444', '222', '000'])
I('treasure', ['...', '...', 'h..'], '#f0d8a0', lambda m: ([palm(m, x, y) for x, y in ((-.5, .45), (.45, .5), (.55, -.35))], [m.box(0, 0, .03, .42, .09, .02, 'red', .01, (0, 0, a)) for a in (.78, -.78)], m.box(-.05, .42, .02, .24, .16, .12, 'wood', .02), m.cyl(-.17, .42, .13, .08, .24, 'wood2', 14, rot=(0, math.pi / 2, 0)), m.box(-.05, .335, .1, .05, .02, .07, 'gold', .005, gloss=.7)))
I('bridge', ['H h', 'f c', 'j H'], G, lambda m: (m.box(0, 0, -.02, .56, .2, .05, 'wood', .01), [m.box(x, y, .02, .03, .03, .1, 'wood2', 0) for x in (-.22, 0, .22) for y in (-.1, .1)], [m.box(0, y, .1, .5, .02, .02, 'wood2', 0) for y in (-.1, .1)]))
I('spiral', ['HhfTc', 'j...h', 'c . H', 'h  Tf', 'HTh  '], G, t=.36) if False else I('spiral', ['Hhfc', '   H', 'jT h', 'cHfj'], G, t=.42)
I('monsoon', ['hPj', 'UtU', 'hTH'], '#6fb45c', lambda m: ([puff(m, x, y, z, s, '#8f98ac') for x, y, z, s in ((-.45, .2, .95, .26), (.2, .3, 1.05, .3), (.6, .0, .88, .2))], [m.tube([(x, y, .72), (x - .04, y, .52)], .012, '#bfe4f6', 4, .4) for x, y in ((-.6, .1), (-.4, .0), (-.2, .15), (.05, .1), (.3, .05), (.55, -.1))]))
I('ghostt', ['rcr', '.rh', 'rTr'], '#939a80', lambda m: [ghost(m, x, y, z) for x, y, z in ((-.45, .0, .55), (.1, .1, .75), (.5, -.25, .5))])
I('mainl', ['HTch', 'mHf.', 'TBHc', 'hfTm'], G)
I('metro', ['oOfo', 'OobO', 'foOF', 'oFof'], '#9aa3af', side='#7a808c')
I('plain', ['B..m', '....', '.m.h', 'H..B'], '#d6cb5e', lambda m: [m.box(x * .92, y * .92, .015, .43, .43, .03, c, .01) for x, y, c in ((-.25, .75, '#e6c24a'), (.25, .25, '#8fc25c'), (-.75, -.25, '#e0a83a'), (.25, -.75, '#a8cc5a'), (-.25, .25, '#e6c24a'))])
I('shores', ['Hf H', 'hc f', 'TH c', 'jf h'], G)
I('oldcap', ['HJhH', 'JscJ', 'HbPH', 'hJfH'], '#a6c070', heights=['0110', '1331', '1331', '0110'])
I('dome', ['HfH', 'cOH', 'hHf'], '#a5c8a0', lambda m: ([m.tube([(.95 * math.cos(b) * math.cos(a), .95 * math.cos(b) * math.sin(a), -.05 + 1.0 * math.sin(b)) for b in [math.pi * k / 16 for k in range(17)]], .016, '#d8f2ff', 5, .5) for a in [k * math.pi / 4 for k in range(4)]], [m.ring(0, 0, -.05 + 1.0 * math.sin(b), .95 * math.cos(b), .016, '#d8f2ff', 44, 5, emit=.5) for b in (.06, .55, 1.05)]))
def walk_(m): L = [(x, y, 0, G) for x in (-.36, .36) for y in (0,)]; base(m, [(0, 0, 0, G)], .9); [(m.tube([(a * .34, 0, .32), (a * .42, -.02, .1), (a * .36, 0, -.12)], [.1, .085, .1], '#c98a4a', 10), m.box(a * .36, -.08, -.16, .26, .42, .11, '#a8703f', .05)) for a in (-1, 1)]; isle(m, ['HfH', 'Hch', 'fHj'], G, foam=False, lift=.5, t=.44)
Z['i_walk'] = walk_
I('mist', ['HcH', 'fHh', 'hHf'], '#a0b8a4', lambda m: [puff(m, x, y, z, s, '#eef4f8') for x, y, z, s in ((-.55, -.45, .2, .3), (.5, -.5, .18, .32), (.65, .2, .32, .26), (-.65, .15, .36, .26), (0, -.62, .1, .26))])
I('ants', ['h.H', '...', 'j.h'], '#c4955a', lambda m: (m.ball(0, 0, .1, .5, '#a8703f', 3, (1, 1, .95), jig=.03), m.ball(0, -.02, .52, .14, '#4a2f20', 2, (1, 1, .5)), [(m.ball(x, y, z, .05, '#4a2a2a', 2, (1.3, 1, 1)), m.ball(x + .07, y, z + .01, .04, '#4a2a2a', 2)) for x, y, z in ((-.3, -.4, .32), (.2, -.48, .2), (.1, -.42, .4), (-.62, -.2, .05), (.55, -.1, .05))]))
I('fort', ['qHq', 'HsH', 'qHq'], '#a8b88a', lambda m: [m.box(x, y, 0, a, b, .16, '#c4bcae', .02) for x, y, a, b in ((0, -.72, 1.4, .07), (0, .72, 1.4, .07), (-.72, 0, .07, 1.4), (.72, 0, .07, 1.4))])
I('launch', ['fHo', '...', 'HoF'], '#b4b4aa', lambda m: (m.cyl(0, 0, 0, .3, .05, 'stone2', 22), put(m, 'rocket3', 0, 0, .05, .8)))
I('palace', ['H.H', '...', 'c.c'], '#bfd08e', lambda m: put(m, 'palace', 0, .05, .02, .92))
I('wall', ['HfH', 'JcH', '...'], '#aeb890', lambda m: [(m.box(-.5 + k * .25, -.52, 0, .22, .09, .42, '#c9432f' if k % 2 else '#3f6cb5', .04), m.ball(-.5 + k * .25, -.57, .22, .05, 'gold', 2, gloss=.7)) for k in range(5)])
def boss(k, key, s, rows, top, extra=None, z=.02): I(k, rows, top, lambda m: (put(m, key, 0, .0, z, s), extra and extra(m)))
BS = ['H.f', '...', 'h.c']
boss('gunner', 'cannon', 1.05, BS, '#aeb890', lambda m: [m.box(x, -.74, 0, .3, .08, .14, 'stone', .02) for x in (-.5, 0, .5)])
boss('wizard', 'wtower', .95, BS, '#8ab06a', lambda m: [m.ball(x, y, z, .035, '#ffe27a', 1, emit=1) for x, y, z in ((-.35, -.1, .8), (.4, -.1, .95), (.3, -.2, .5), (-.3, -.2, 1.1))])
I('fleet', ['H.f', '.T.', 'j.c'], G, lambda m: [put(m, 'balloon', x, y, z, s) for x, y, z, s in ((-.42, .1, .55, .6), (.4, .2, .72, .62), (.08, -.3, .35, .55))])
boss('rival', 'altar', .95, BS, '#8f8f98', lambda m: (m.ball(0, .3, .82, .27, '#4a2a4a', 3, (1.1, .7, 1.3)), [m.ball(a * .1, .08, .92, .05, '#ff5a7a', 2, (1.3, .5, .8), emit=1) for a in (-1, 1)], [m.cyl(a * .16, .3, 1.1, .05, .2, '#2f1a30', 8, 0, rot=(0, a * .4, 0)) for a in (-1, 1)]))
boss('beam', 'lamp', .9, BS, G); boss('belfry', 'bell', .85, BS, '#b0c070'); boss('thieves', 'den', 1.0, BS, '#8aa86c'); boss('robots', 'robot', .95, BS, '#a4b094')
I('last1', ['dwd', 'HfH', 'dtd'], '#a4b878', lambda m: [(m.box(x, -.98, -.24, .3, .13, .1, c, .03), m.box(x - .03, -.98, -.15, .1, .09, .08, 'white', .01)) for x, c in ((-.45, 'red'), (.05, '#3f6cb5'), (.55, '#3f9a5a'))])
I('last2', ['oOo', 'PbP', 'OoO'], '#9fbe70', heights=['222', '222', '111'], side='#a8a294')
boss('last3', 'rocketb', .8, ['P.o', '...', 'o.P'], '#8f8a94', lambda m: [puff(m, x, y, .06, .13, 'white') for x, y in ((-.3, -.3), (.32, -.28), (0, -.42))])
I('capital', ['OsO', 'bOb', 'OsO'], '#b0a090')
# strange places
nop = lambda *a, **k: None
def round_(m, top, r=.52): m.cyl(0, 0, -.262, r + .3, .012, FO, 44, emit=.55); m.cyl(0, 0, -.252, r + .25, .012, SH, 44, emit=.35); m.cyl(0, 0, -.2, r + .1, .1, SAND, 40, bev=.04); m.cyl(0, 0, -.14, r, .14, '#a8703f', 36, bev=.02); m.cyl(0, 0, -.02, r - .01, .04, top, 36, bev=.015)
def scene(f, s, x=0, y=0, z=0):
    def g(m):
        k = towns5.land, towns5.sea, towns5.put; towns5.land = towns5.sea = nop; towns5.put = nop; m.tree = nop
        try: m.push(x, y, z, 0, s); f(m); m.pop()
        finally: towns5.land, towns5.sea, towns5.put = k; del m.tree
    return g
def foamship(m): [m.cyl(0, 0, -.262 + k * .02, .1, .001, c, 8) or [m.cyl(x, 0, -.262 + k * .02 + abs(x) * .002, .42 - k * .05, .01, c, 32, emit=e) for x in (-.45, -.3, -.15, 0, .15, .3, .45)] for k, (c, e) in enumerate(((FO, .55), (SH, .35)))]
Z['i_ship'] = lambda m: (foamship(m), scene(towns5.ship, .38, 0, 0, -.2)(m))
Z['i_lake'] = lambda m: (round_(m, '#6a9a72'), m.cyl(0, 0, .015, .36, .02, '#a9d4f2', 36, gloss=1, emit=.25), m.ball(.04, -.04, .035, .1, '#fff8dc', 2, (1, .8, .1), emit=.8), [m.tree(x, y, .11, c, 0) if False else put(m, 'tree1', x, y, .02, .5) for x, y, c in ((-.4, .2, 0), (.42, .12, 0), (-.1, .46, 0))])
Z['i_oldv'] = lambda m: (round_(m, '#77707c'), put(m, 'volcano', 0, 0, 0, .85), [m.box(x, y, z, .11, .015, .15, '#fff8e6', .015, (.3, a, 0)) for x, y, z, a in ((-.32, -.2, .62, .5), (.36, -.2, .7, -.4), (.1, -.2, .92, .2))])
Z['i_giant'] = lambda m: (round_(m, '#86b85f', .6), scene(towns5.giant, .4, -.12, -.05, .02)(m))
Z['i_wreck'] = lambda m: (round_(m, '#f0dcaa', .5), scene(towns5.wreck, .4, 0, -.02, .0)(m))
Z['i_shrine'] = lambda m: (round_(m, '#74966a'), scene(towns5.shrine, .62, 0, 0, .02)(m))
Z['i_forge'] = lambda m: (round_(m, '#8fc25c', .56), towns5.smithy(m, -.22, .24, .02, .5, .15), towns5.anvil(m, .12, -.16, .02, .62, .1), towns5.hammer(m, .3, -.16, .86, .5, -.62), [m.ball(x, -.3, z, .03, c, 1, emit=1) for x, z, c in ((-.12, .66, '#5fd4ff'), (.02, .74, '#e4fbff'), (.2, .6, '#5fd4ff'), (-.2, .56, '#e4fbff'))])
# what else there is on the map
def ruin_(m): isle(m, ['r..', '.r.', '..r'], '#6f6860', side='#4f4640'); [m.ball(x, y, .02, r, '#4a433e', 2, (1.4, 1.2, .3)) for x, y, r in ((.4, .4, .16), (-.45, -.4, .15), (0, 0, .2))]; [m.ball(x, y, z, r, c, 2) for x, y, z, r, c in ((.02, .1, .5, .13, '#8f8a88'), (.08, .1, .72, .17, '#a5a09e'), (.02, .12, .98, .2, '#bdb8b5'), (-.4, -.35, .3, .1, '#8f8a88'), (-.36, -.33, .5, .13, '#a5a09e'))]
Z['i_ruin'] = ruin_
Z['d_whale'] = lambda m: (m.cyl(0, 0, -.262, .55, .012, FO, 30, emit=.5), m.cyl(0, 0, -.252, .48, .012, '#5fb4d4', 30, emit=.3), put(m, 'whale', 0, 0, -.25, .8, .5))
Z['d_boat'] = lambda m: (m.push(0, 0, -.22, .45, .62), m.poly([(-.62, -.2), (.42, -.2), (.75, 0), (.42, .2), (-.62, .2)], 0, .22, '#c0563a'), m.box(-.05, 0, .2, 1.1, .34, .03, '#f0dcaa', .01), m.cyl(.05, 0, .2, .025, .95, 'wood2', 8), m.poly([(0, 0), (.5, 0), (0, .8)], 0, .02, 'white') if False else m.box(.28, 0, .36, .42, .03, .62, 'white', .02, (0, -.12, 0)), m.box(-.2, 0, .4, .34, .03, .5, '#fbe3b0', .02, (0, .12, 0)), m.box(.12, 0, 1.12, .16, .015, .08, 'red', 0), m.pop())
Z['d_rocks'] = lambda m: ([m.cyl(x, y, -.262, r + .1, .012, FO, 20, emit=.5) for x, y, r in ((-.2, .05, .22), (.18, -.08, .16), (.02, .24, .12))], [m.ball(x, y, -.2, r, c, 1, (1, 1, 1.3), jig=.09) for x, y, r, c in ((-.2, .05, .2, '#9a948c'), (.18, -.08, .14, '#aaa49a'), (.02, .24, .1, '#8a847c'))])
Z['d_buoy'] = lambda m: (m.cyl(0, 0, -.262, .26, .012, FO, 24, emit=.5), m.cyl(0, 0, -.25, .15, .14, 'red', 18, .13, bev=.02), m.cyl(0, 0, -.12, .1, .12, 'white', 16, .08), m.cyl(0, 0, 0, .08, .14, 'red', 14, .04), m.ball(0, 0, .2, .05, '#ffe27a', 2, emit=1))
Z['d_serp'] = lambda m: ([m.cyl(x, 0, -.262, .19, .012, FO, 22, emit=.5) for x in (-.5, -.1, .3)], [m.tube([(x - .17, 0, -.3), (x - .1, 0, -.02 + h), (x + .1, 0, -.02 + h), (x + .17, 0, -.3)], .085, '#4fa878', 12) for x, h in ((-.5, 0), (-.1, .1))], m.tube([(.3, 0, -.3), (.32, 0, .1), (.42, -.02, .34)], [.09, .085, .08], '#4fa878', 12), m.ball(.48, -.03, .4, .13, '#5fb888', 3, (1.25, 1, .85)), [m.ball(.5, -.03 + a * .09, .48, .035, 'white', 2) for a in (-1, 1)], [m.ball(.525, -.045 + a * .1, .49, .017, 'dark', 1) for a in (-1, 1)], [m.cyl(x, 0, z, .04, .09, '#f0c04a', 6, 0) for x, z in ((-.5, .05), (-.1, .15), (.36, .42))])
Z['d_cloud'] = lambda m: puff(m, 0, 0, 0, .42)
if __name__ == '__main__':
    bad = []; only = sys.argv[1].split(',') if len(sys.argv) > 1 else None
    for k, f in Z.items():
        if only and k not in only: continue
        try: m = Model(k); f(m); A_, N, K = finish(m, 26, .3, False, .62); np.savez(f'{HERE}/npz/{k}.npz', P=np.stack([A_[:, 0], A_[:, 2], -A_[:, 1]], 1), N=np.stack([N[:, 0], N[:, 2], -N[:, 1]], 1), K=K)
        except Exception as e: bad.append(f'{k}: {type(e).__name__} {e}')
    print('BAD', bad); open(HERE + '/isles.txt', 'w').write(','.join(Z)); print(len(Z))
