"""Pictures of a surface for the maker's own eyes, without a browser or a GPU: clay, or the light tubes of a paint shop (zebra), which show every dent a car body has.
  python look.py <car.glb> <out.png> [level=0..3] [open=.6] [zebra] [front back side nose tail above ...]     a finished file, wheels and doors in their places; numpy and pillow are enough"""
import numpy as np
from cage import normals, triangles
def shoot(F, P, eye, at, fov=30, size=(800, 450), kind='clay', N=None, over=2, more=(), lens=None, tint=None):
    """F faces of four corners, P points (x back, y up, z left). more: polylines [(points, colour)] drawn on top. lens: (R, eye, focal length in pixels, width, height) of a photograph instead of eye, at, fov; the rows of R are what is right, down and ahead for the camera, as photo.py solves them (with up instead of down one sees the car inside out)"""
    W, H = size[0] * over, size[1] * over; eye = np.array(eye, float); f = np.array(at, float) - eye; f /= np.linalg.norm(f); r = np.cross(f, [0, 1, 0.]); r /= np.linalg.norm(r); u = np.cross(r, f); k = H / 2 / np.tan(np.radians(fov / 2))
    if lens: (r, u, f), eye, k = (lens[0][0], -lens[0][1], lens[0][2]), np.array(lens[1], float), lens[2] * W / lens[3]
    N = normals(F, P) if N is None else N; T = triangles(F) if F.shape[1] == 4 else F
    P = P.astype(np.float32); q = P - eye.astype(np.float32); z = q @ f; s = np.stack([W / 2 + k * (q @ r) / z, H / 2 - k * (q @ u) / z], 1).astype(np.float32); a, b, c = s[T[:, 0]], s[T[:, 1]], s[T[:, 2]]; area = (b[:, 0] - a[:, 0]) * (c[:, 1] - a[:, 1]) - (b[:, 1] - a[:, 1]) * (c[:, 0] - a[:, 0]); low = np.floor(np.minimum(np.minimum(a, b), c)).astype(int); high = np.ceil(np.maximum(np.maximum(a, b), c)).astype(int)
    keep = (area < -1e-9) & (z[T].min(1) > .05) & (high[:, 0] > 0) & (low[:, 0] < W) & (high[:, 1] > 0) & (low[:, 1] < H); depth = np.full(W * H, np.inf); who = np.full(W * H, -1); bw = np.zeros((W * H, 2)); span = (high - low).max(1) + 1
    for lo, m in ((0, 4), (4, 8), (8, 16), (16, 32), (32, 64), (64, 128), (128, 256), (256, 512), (512, 2400)):
        for idx in np.array_split(np.nonzero(keep & (span > lo) & (span <= m))[0], max(1, int((keep & (span > lo) & (span <= m)).sum() * m * m // 4_000_000) + 1)):
            if not len(idx): continue
            g = np.stack(np.meshgrid(np.arange(m), np.arange(m)), -1).reshape(1, -1, 2); p = low[idx][:, None] + g; x, y = p[..., 0] + np.float32(.5), p[..., 1] + np.float32(.5); A, B, C, D = a[idx], b[idx], c[idx], area[idx][:, None]
            w1 = ((x - A[:, None, 0]) * (C[:, None, 1] - A[:, None, 1]) - (y - A[:, None, 1]) * (C[:, None, 0] - A[:, None, 0])) / D; w2 = ((B[:, None, 0] - A[:, None, 0]) * (y - A[:, None, 1]) - (B[:, None, 1] - A[:, None, 1]) * (x - A[:, None, 0])) / D; ok = (w1 >= -1e-6) & (w2 >= -1e-6) & (w1 + w2 <= 1 + 1e-6) & (x > 0) & (x < W) & (y > 0) & (y < H)
            i, j = np.nonzero(ok); t = T[idx[i]]; v1, v2 = w1[i, j], w2[i, j]; iz = (1 - v1 - v2) / z[t[:, 0]] + v1 / z[t[:, 1]] + v2 / z[t[:, 2]]; d = 1 / iz; at_ = p[i, j, 1] * W + p[i, j, 0]; o = np.lexsort((d, at_)); at_, d, i, v1, v2 = at_[o], d[o], i[o], v1[o], v2[o]; first = np.r_[True, at_[1:] != at_[:-1]] if len(at_) else np.zeros(0, bool); at_, d, i, v1, v2 = at_[first], d[first], i[first], v1[first], v2[first]; near = d < depth[at_]; at_ = at_[near]; depth[at_] = d[near]; who[at_] = idx[i[near]]; bw[at_] = np.stack([v1[near], v2[near]], 1)
    hit = who >= 0; t = T[who[hit]]; w = np.c_[1 - bw[hit].sum(1), bw[hit]]; n = (N[t] * w[..., None]).sum(1); X = (P[t] * w[..., None]).sum(1); n /= np.linalg.norm(n, axis=1)[:, None]; v = X - eye; v /= np.linalg.norm(v, axis=1)[:, None]; back = (n * v).sum(1) > 0; n[back] *= -1
    if kind == 'zebra': R = v - 2 * (n * v).sum(1)[:, None] * n; ang = np.arctan2(R[:, 2], R[:, 1]); tone = np.sin(ang * 8); shade = np.where(R[:, 1] > -.12, np.clip(.5 + tone * 3, 0, 1) * .85 + .08, .16); col = np.repeat(shade[:, None], 3, 1)
    else: sun = np.array([-.45, .75, .5]); sun /= np.linalg.norm(sun); sky = .5 + .5 * n[:, 1]; col = (np.array([.62, .64, .67]) if tint is None else tint[who[hit]]) * (.30 + .42 * sky + .42 * np.clip(n @ sun, 0, 1))[:, None]; R = v - 2 * (n * v).sum(1)[:, None] * n; col = col + (.06 + .3 * (1 + (n * v).sum(1)) ** 4)[:, None] * np.clip(R[:, 1:2] * 3, 0, 1)
    col[back] = [.45, .16, .12]; img = np.ones((W * H, 3)) * [.80, .81, .82]; img[hit] = col; img = np.clip(img, 0, 1).reshape(H, W, 3).reshape(size[1], over, size[0], over, 3).mean((1, 3))
    from PIL import Image, ImageDraw
    im = Image.fromarray((img * 255).astype(np.uint8)); d = ImageDraw.Draw(im)
    for L, colour in more: q = np.asarray(L) - eye; zz = q @ f; pts = np.stack([W / 2 + k * (q @ r) / zz, H / 2 - k * (q @ u) / zz], 1) / over; d.line([tuple(p) for p in pts], fill=colour, width=1)
    return im
VIEWS = {'fender': ((-2.6, 1.7, 3.6), (0, .78, .7), 24), 'hood': ((-4.6, 2.9, .9), (0, .85, 0), 26), 'flank': ((.6, 1.35, 9), (1.3, .75, 0), 19), 'front': ((-6.2, 1.5, 4.3), (1.2, .62, 0), 19), 'back': ((9.0, 1.6, 4.2), (1.6, .66, 0), 17), 'side': ((1.5, .9, 12), (1.5, .72, 0), 14), 'nose': ((-9, 1.0, 0), (0, .7, 0), 10), 'tail': ((13, 1.1, 0), (3, .7, 0), 10), 'above': ((1.5, 13, .01), (1.5, 0, 0), 14)}
def sheet(F, P, path, kinds=('clay', 'zebra'), views=('front', 'back', 'side'), size=(800, 450), more=()):
    from PIL import Image
    from concurrent.futures import ThreadPoolExecutor
    S = Image.new('RGB', (size[0] * len(kinds), size[1] * len(views))); N = normals(F, P); jobs = [(i, v, j, k) for i, v in enumerate(views) for j, k in enumerate(kinds)]
    def one(a): i, v, j, k = a; S.paste(shoot(F, P, *(VIEWS[v] if isinstance(v, str) else v), size=size, kind=k, N=N, more=more if k == 'clay' else ()), (j * size[0], i * size[1]))
    with ThreadPoolExecutor(4) as X: list(X.map(one, jobs))
    S.save(path)
# ---------- a finished file
TURNS = {'front': ((-6.2, 1.5, 4.3), (1.2, .62, 0), 18), 'back': ((9.0, 1.6, 4.2), (1.6, .66, 0), 18), 'side': ((1.5, .9, 12), (1.4, .72, 0), 15), 'nose': ((-9, 1.0, 0), (0, .7, 0), 10), 'tail': ((13, 1.1, 0), (3, .7, 0), 10), 'above': ((1.5, 13, .01), (1.4, 0, 0), 20), 'lamp': ((-2.6, .95, 2.0), (-.62, .68, .60), 22), 'light': ((5.6, 1.1, 2.0), (3.6, .80, .55), 22), 'wheel': ((-.6, .55, 3.0), (0, .34, .75), 22)}
def opened(path, level=0, wide=0.):
    """what a GLB of a car shows at a level: P, N, F, colour of each triangle, in the measuring frame, and [(name, role, first triangle, past the last)] of what it is made of. wide: how far its doors stand open, a share of their limits"""
    import json, struct
    b = open(path, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; J, B = json.loads(b[20:20 + n]), b[28 + n:]; T = {5126: '<f4', 5125: '<u4', 5123: '<u2', 5121: 'u1'}; wide_ = dict(SCALAR=1, VEC2=2, VEC3=3, VEC4=4); out = [[], [], [], []]; m = 0; made = []
    def read(i): a = J['accessors'][i]; v = J['bufferViews'][a['bufferView']]; k = wide_[a['type']]; t = np.dtype(T[a['componentType']]); o = v.get('byteOffset', 0) + a.get('byteOffset', 0); step = v.get('byteStride', t.itemsize * k); return np.ndarray((a['count'], k), t, B, o, (step, t.itemsize)).copy()
    def turn(q): x, y, z, w = q; return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])
    def walk(i, R, t):
        nonlocal m; d = J['nodes'][i]; far = d.get('extensions', {}).get('MSFT_lod', {}).get('ids', []); R1, t1 = R @ turn(d.get('rotation', (0, 0, 0, 1))) * np.array(d.get('scale', (1, 1, 1))), t + R @ np.array(d.get('translation', (0, 0, 0)), float); j = d.get('extras', {}).get('joint')
        if wide and j and j.get('limits') and d['name'] != 'steering': a = max(j['limits'], key=abs) * wide / 2; R1 = R1 @ turn((*(np.array(j['axis'], float) * np.sin(a)), np.cos(a)))
        shown = J['nodes'][far[level - 1]] if level and level <= len(far) else d if not level or not far else {}
        for q in J['meshes'][shown['mesh']]['primitives'] if 'mesh' in shown else (): P = read(q['attributes']['POSITION']) @ R1.T + t1; N = read(q['attributes']['NORMAL']) @ R1.T; F = read(q['indices']).reshape(-1, 3).astype(int); M = J['materials'][q['material']]; c = np.array(M.get('pbrMetallicRoughness', {}).get('baseColorFactor', (1, 1, 1, 1))[:3]); c = np.array([.60, .65, .72]) if c.min() > .99 else c; C = read(q['attributes']['COLOR_0'])[F].mean(1) if 'COLOR_0' in q['attributes'] else np.tile(c, (len(F), 1)); [o.append(v) for o, v in zip(out, (P, N, F + m, np.clip(C, .004, 1) ** (1 / 2.2)))]; m += len(P); a = made[-1][3] if made else 0; made.append((d['name'], M.get('name', ''), a, a + len(F)))
        for k in d.get('children', []): walk(k, R1, t1)
    for i in J['scenes'][J.get('scene', 0)]['nodes']: walk(i, np.eye(3), np.zeros(3))
    P, N, F, C = map(np.concatenate, out); top = J['nodes'][J['scenes'][0]['nodes'][0]]; mid = top.get('extras', {}).get('vehicle', {}).get('middle') or -P[:, 2].min() - .9; mine = lambda V, o=0: np.stack([o - V[:, 2], V[:, 1], V[:, 0]], 1); return mine(P, mid), mine(N), F, C, made
def slits(P, F, least=.003, most=.05):
    """small openings inside a sheet, and shreds that lie by themselves: rings of edges with one neighbour, `least` to `most` metres round -> [(where, how long)]. The rim of a panel is long; the middle of a turned cap is a point"""
    _, k = np.unique(np.round(P[F].reshape(-1, 3), 5), axis=0, return_inverse=True); F = k.reshape(-1, 3); X = np.zeros((F.max() + 1, 3)); X[:] = _; E = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); u, n = np.unique(np.sort(E, 1), axis=0, return_counts=True); u = u[(n == 1) & (u[:, 0] != u[:, 1])]; of = np.arange(len(X))
    while True: # which edges hang together
        low = np.minimum(of[u[:, 0]], of[u[:, 1]]); was = of.copy(); np.minimum.at(of, u[:, 0], low); np.minimum.at(of, u[:, 1], low)
        if (was == of).all(): break
    l = np.linalg.norm(X[u[:, 0]] - X[u[:, 1]], axis=1); out = []
    for g in np.unique(of[u[:, 0]]): e = of[u[:, 0]] == g; deg = np.bincount(u[e].ravel()); L = l[e].sum(); out += [(X[g].round(3).tolist(), round(float(L), 4))] if e.sum() > 2 and least < L < most and (deg[deg > 0] == 2).all() else []
    return out
if __name__ == '__main__':
    import sys
    from PIL import Image
    A = [a for a in sys.argv[3:] if '=' not in a]; K = dict(a.split('=', 1) for a in sys.argv[3:] if '=' in a); P, N, F, C, made = opened(sys.argv[1], int(K.get('level', 0)), float(K.get('open', 0))); print(len(F), 'triangles'); L = np.linalg.norm(N, axis=1); print('normals that are not 1 long:', int((abs(L - 1) > .02).sum())); N = np.where(L[:, None] > .5, N, [0, 1, 0]); kind = 'zebra' if 'zebra' in A else 'clay'
    for name, role, a, b in made: [print('hole or shred in', name, role, 'at', where, 'm,', round(size * 1000, 1), 'mm round') for where, size in (slits(P, F[a:b]) if role in ('paint', 'glass', 'gloss', 'trim') and int(K.get('level', 0)) < 3 else ())]
    V = [a for a in A if a in TURNS] or ['front', 'back', 'side', 'above']; w = min(2, len(V)); size = (900, 520); far = max(1, np.ptp(P[:, 0]) / 5); seen = {v: (*(tuple(np.array(q) * far) for q in TURNS[v][:2]), TURNS[v][2]) for v in V}; im = Image.new('RGB', (size[0] * w, size[1] * -(-len(V) // w))); [im.paste(shoot(F, P, *seen[v], size=size, kind=kind, N=N, tint=C), (size[0] * (i % w), size[1] * (i // w))) for i, v in enumerate(V)]; im.save(sys.argv[2])
