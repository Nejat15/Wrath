# puts the rendered pictures together into the four sheets the page loads
import sys, os, json, cv2, numpy as np
A = os.path.dirname(os.path.abspath(__file__)); ROOT = A + '/..'; OUT = A + '/out'
names = lambda f: open(f'{A}/{f}').read().strip().split(',')
def fit(im, w): im = im.astype(np.float32); a = im[..., 3:] / 255; im[..., :3] *= a; im = cv2.resize(im, (w, w), interpolation=cv2.INTER_AREA); a = im[..., 3:] / 255; im[..., :3] = np.where(a > 0, im[..., :3] / np.maximum(a, 1e-4), 0); return im
n = names('names.txt') + [k for f in ('names2.txt', 'names3.txt', 'names4.txt', 'names5.txt', 'names6.txt', 'names7.txt', 'names8.txt', 'names9.txt', 'names10.txt', 'names11.txt', 'names12.txt', 'names13.txt', 'names14.txt', 'names15.txt', 'names16.txt') for k in names(f) if not k.startswith('g_')]; n = [k for k in n if k not in ('proces', 'alms', 'offer', 'tithe', 'pilgri', 'relic', 'mirac', 'revel')]; W, cols = 192, 12; rows = (len(n) + cols - 1) // cols; sheet = np.zeros((rows * W, cols * W, 4), np.float32); at = {}
for i, k in enumerate(n): r, c = divmod(i, cols); sheet[r * W:r * W + W, c * W:c * W + W] = fit(cv2.imread(f'{OUT}/pics/{k}.png', -1), W); at[k] = [c, r]
cv2.imwrite(ROOT + '/pics.webp', sheet.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 86]); I = names('isles.txt'); n2 = [k for q in range(17, 22) for k in names(f'names{q}.txt') if not k.startswith('g_')]; n2 += names('names22.txt') + names('names23.txt') + names('names24.txt') + names('names25.txt') + names('names26.txt'); rows2 = -(-len(n2) // cols); sheet = np.zeros((rows2 * W, cols * W, 4), np.float32)          # the gods of pantheon.js have a sheet of their own
for i, k in enumerate(n2): k, f = (k.split(':') + [k])[:2]; r, c = divmod(i, cols); sheet[r * W:r * W + W, c * W:c * W + W] = fit(cv2.imread(f'{OUT}/pics/{f}.png', -1), W); at[k] = [c, r, 1]          # card:picture, where a card has a new one
cv2.imwrite(ROOT + '/pics2.webp', sheet.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 86]); json.dump(dict(cols=cols, rows=rows, rows2=rows2, at=at, isles=I), open(ROOT + '/src/pics.json', 'w'))
t = 'hamlet,oiltown,harbour,oldtown,festival,grid,resort,finance,capital,airfield,mills,damtown,science,dome,walk,mist,ants,lagoon,islets,bay,canyon,jungle,desert,crater,needles,fort,launch,sinking,shelf,stairs,treasure,bridge,spiral,monsoon,ghostt,palace,wall,gunner,wizard,fleet,rival,last1,last2,last3,ship,lake,oldv,giant,wreck,shrine,forge,mainl,metro,plain,shores,oldcap,beam,belfry,thieves,robots'.split(',')          # same order as LOOK in src/main.js
cv2.imwrite(ROOT + '/towns.webp', np.vstack([cv2.imread(f'{OUT}/towns/t_{k}.png', -1) for k in t]), [cv2.IMWRITE_WEBP_QUALITY, 82])
def god(k):
    im = cv2.imread(f'{OUT}/gods/g_{k}.png', -1)
    if k == 'beast': ys, xs = np.where(im[..., 3] > 20); w = int(im.shape[0] * .67); x = max(0, (xs.min() + xs.max() - w) // 2 + 6); y = max(0, ys.min() - 8); im = im[y:y + w, x:x + w]          # head and shoulders
    return cv2.resize(im, (300, 300), interpolation=cv2.INTER_AREA)
g = [god(k) for k in 'storm,tide,trick,gale,beast,void,choir,grave,hive,furnace,winter,debt,arch,mirr,mount,fury,sleep,clock,idol,snake,kid,mason,fate,root,luna,cat,glitch,pin,cook,rail,chess,paint,flake,germ,gun,sam,sun,ufo,fish,crane,pump,gem,dig,fold,photo,egg,drake,hermit,alch,mayor,actor'.split(',')]; g += [np.zeros_like(g[0])] * (-len(g) % 4)          # same order as GOD in src/rules.js
cv2.imwrite(ROOT + '/gods.webp', np.vstack([np.hstack(g[i:i + 4]) for i in range(0, len(g), 4)]), [cv2.IMWRITE_WEBP_QUALITY, 88])
I = [cv2.imread(f'{OUT}/isles/{k}.png', -1) for k in I]; I += [np.zeros_like(I[0])] * (-len(I) % 8)          # the toy islands on the map
cv2.imwrite(ROOT + '/isles.webp', np.vstack([np.hstack(I[i:i + 8]) for i in range(0, len(I), 8)]), [cv2.IMWRITE_WEBP_QUALITY, 84])
