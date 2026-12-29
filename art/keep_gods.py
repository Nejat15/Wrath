# after export_isl.py: puts the figures of the gods back in from an older models.js, without making them again: python3 keep_gods.py old_models.js
import sys, re, json, base64; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); F = HERE + '/../src/models.js' if __import__('os').path.exists(HERE + '/../src') else HERE + '/../models.js'
def rd(p): s = open(p).read(); return s, json.loads(re.search(r'MODEL_INDEX=(\{.*?\});', s).group(1)), base64.b64decode(re.search(r'MODEL_DATA="([^"]*)"', s).group(1))
s, H, D = rd(F); _, H0, D0 = rd(sys.argv[1]); assert not any(k[:2] == 'G_' for k in H); G = {k: v for k, v in H0.items() if k[:2] == 'G_'}; lo = min(v[0] for v in G.values()); assert all(v[0] < lo for k, v in H0.items() if k[:2] != 'G_')
while len(D) % 4: D += b'\0'
for k, v in G.items(): H[k] = [v[0] - lo + len(D)] + v[1:]
s = re.sub(r'MODEL_INDEX=\{.*?\};', lambda m: 'MODEL_INDEX=' + json.dumps(H, separators=(',', ':')) + ';', s, count=1); s = re.sub(r'MODEL_DATA="[^"]*"', lambda m: 'MODEL_DATA="' + base64.b64encode(D + D0[lo:]).decode() + '"', s, count=1); open(F, 'w').write(s); print(len(H), 'models', len(s) // 1024, 'KB')
