"""Shared small parts of a car, as smooth sheets -> [{ role, P, N, F, name }] in the measuring frame (x back from the front axle, y up, z left): door handles, mirrors, wipers, the fin on the roof, number plates, blades of a grille.
fine: 2 seen from beside the car, 1 LOD0, 0 coarser. What stands on the skin asks the skin where it is, so a part fits every car it is put on."""
import numpy as np
from shapely.geometry import LineString
from wheels import sheet, unit, smooth
sgn = lambda v, p: np.sign(v) * np.abs(v) ** p
def tube(role, C, A, B, a, b, p=1., n=14, name='', close=True):
    """a round or squarish rod along the points C: half sizes a along the directions A, b along B; p: 1 round, towards 0 square"""
    C, A, B = (np.asarray(v, float) for v in (C, A, B)); A, B = (np.broadcast_to(v, C.shape) for v in (A, B)); a, b = (np.broadcast_to(np.asarray(v, float), len(C)) for v in (a, b)); t = np.arange(n) * 2 * np.pi / n; G = C[None] + A[None] * a[None, :, None] * sgn(np.cos(t), p)[:, None, None] + B[None] * b[None, :, None] * sgn(np.sin(t), p)[:, None, None]; mid = np.tile(C, (n, 1)); return sheet(role, G, True, name, lambda P: P - mid)
def rounded(L, k): t = np.linspace(-1, 1, k); return np.sign(t) * (1 - (1 - np.abs(t)) ** 1.8) * L # places along a length, closer together towards its ends
def handle(S, x, y, tilt, name, fine=2, length=.158, role='chrome'):
    """a grip over a bowl in the door: it springs from the skin, stands off it in the middle and comes back"""
    k, n = ((21, 14), (7, 6), (4, 4))[2 - fine]; s = rounded(1, k); u = s * length / 2; side = lift(S, np.stack([x + u, y + u * tilt], 1)); q = S.body.uv(side); X, N = S.body.at(q); out = unit(N.mean(0) * [0, 0, 1]); line = np.stack([np.interp(s, [-1, 1], [X[0, i], X[-1, i]]) for i in range(3)], 1); off = .021 * (1 - np.abs(s) ** 3.2) - .004; along = unit(line[-1] - line[0]); up = unit(np.cross(out, along)); up *= np.sign(up[1]); return [tube(role, line + out * off[:, None], up, out, .0118 * (1 - .28 * s) * (1 - np.abs(s) ** 9) ** .5 + 1e-5, .0072 * (1 - np.abs(s) ** 9) ** .5 + 1e-5, .8, n, name)]
def lift(S, q):
    from scipy.spatial import cKDTree
    b = S.body; side = b.P[:, :S.row(5)][::4, ::4].reshape(-1, 3); return np.c_[q, side[cKDTree(side[:, :2]).query(q)[1], 2]]
def mirror(S, at, name, fine=2, size=(.170, .072, .113), foot=(.855, .884, .145)):
    """at: the middle of the glass, unfolded; size: how deep (back to front), half its height, half its width; foot: where the leg stands on the door (x, y) and half how long it is there. A painted shell over a dark tray, on a leg that is broad at the door and narrow under the shell"""
    m, n = ((13, 40), (5, 14), (3, 8))[2 - fine]; at = np.asarray(at, float); s = np.sin(np.linspace(0, np.pi / 2, m)); t = np.arange(n + 1) * 2 * np.pi / n; hold = lambda s: (1 - s ** 2.3) ** .55; L, h, w = size; parts = []
    def ring(s, grow=1.): a, b = sgn(np.sin(t), .82), sgn(np.cos(t), .78); k = hold(np.array(s)) * grow; return np.stack([np.full(n + 1, at[0] - L * s) + (.010 * a + .024 * b) * (1 - s), at[1] + h * k * a * (1 - .24 * b) - .010 * b * k - .014 * s, at[2] + w * k * b - .030 * s], -1) # the outer end is lower, thinner and lies further back; the nose is on the inner side
    G = np.stack([ring(v) for v in s], 1); mid = np.array([at[0] - L * .35, at[1], at[2]]); up = sgn(np.sin(t), .82)
    top, low = np.nonzero(up >= -.42)[0], np.nonzero(up <= -.40)[0]; roll = lambda k: k # the ring starts at the outer end (t = 0): the shell runs over the top, the tray under it
    order = np.r_[low[-1]:n + 1, 1:low[0] + 1]; parts += [sheet('paint', G[order], name=name, out=lambda P: P - mid), sheet('gloss', G[low[0]:low[-1] + 1], name=name, out=lambda P: P - mid)]
    lip = np.stack([ring(0), ring(0, .955) + [-.001, 0, 0], ring(.02, .93), ring(.06, .90)], 1); parts.append(sheet('gloss', lip, name=name, out=lambda P: np.tile([1., 0, 0], (len(P), 1)) + (mid - P) * 3)); face = ring(.055, .92); c = face[:-1].mean(0); parts.append(sheet('mirror', np.stack([face, np.tile(c, (n + 1, 1))], 1), name=name, out=lambda P: np.tile([1., 0, 0], (len(P), 1))))
    x, y, long = foot; q = S.body.uv(lift(S, np.array([[x, y]]))); X, N = S.body.at(q); X, N = X[0], N[0]; end = at + [-L * .52, -h * (.82 if fine == 2 else .60), -w * .42]; k = np.linspace(0, 1, (9, 4, 3)[2 - fine])[:, None]; line = (X - N * .016) * (1 - k) + end * k
    parts.append(tube('gloss', line, [1, 0, 0], unit(np.cross(end - X, [1., 0, 0])), long + (.046 - long) * k[:, 0] ** .7, np.interp(k[:, 0], [0, 1], [.020, .014]), .7, (16, 8, 6)[2 - fine], name)); return parts
def wiper(at, arm, blade, name='wiper', fine=2, high=.012):
    """at(z, d) -> points and normals of the windscreen d metres above its lower edge; arm, blade: [(z, d), (z, d)]: from the shaft to the middle of the blade, and its two ends"""
    out = []
    for P, a, b, h, m in ((arm, .0065, .0045, high + .008, 12), (blade, .0055, .0075, high * .55, 18)): m = m if fine == 2 else 3; q = np.asarray(P, float); t = np.linspace(0, 1, m); X, N = at(*(np.interp(t, np.linspace(0, 1, len(q)), q[:, i]) for i in (0, 1))); d = unit(np.gradient(X, axis=0)); end = np.where((t == 0) | (t == 1), 1e-3, 1); out.append(tube('trim', X + N * h, unit(np.cross(N, d)), N, a * end, b * end, .5, 8 if fine == 2 else 4, name=name))
    return out
def fin(S, x, name='fin', fine=2, long=.165, tall=.052, half=.030):
    """the aerial on the roof, in the middle of the car"""
    m, n = ((12, 28), (4, 8), (3, 6))[2 - fine]; q = S.body.uv(np.array([[x, S.body.at(S.body.uv(np.array([[x, 1.3, 0.]])))[0][0, 1], 0.]])); base, N = S.body.at(q); base, N = base[0], N[0] * [1, 1, 0]; back = np.array([N[1], -N[0], 0]); v = np.linspace(0, 1, m); t = np.arange(n) * 2 * np.pi / n; a, b = sgn(np.cos(t), 1.), sgn(np.sin(t), 1.15); r = (1 - v) ** .55
    G = base - N * .003 + (back * ((a[:, None] * r * (1 - .30 * v) * long / 2) + .52 * long * v ** 1.4 * .9)[..., None]) + N * (v * tall)[None, :, None] + np.array([0, 0, 1.]) * (b[:, None] * r * half * (1 - .55 * v))[..., None]; return [sheet('paint', G, True, name, lambda P: P - (base + N * tall * .3))]
def plate(at, front=True, holder='trim', w=.26, h=.055, deep=.045, name=''):
    """a Korean number plate, 520 x 110 mm, upright; the game writes the number on it. at: (x, y) of its face"""
    x, y = at; d = -1. if front else 1.; z = np.array([w, -w, -w, w]) * (1 if not front else -1); Y = np.array([y + h, y + h, y - h, y - h]); P = np.stack([np.full(4, x), Y, z], 1); F = np.array([[0, 2, 1], [0, 3, 2]]) # as read from outside: its top left corner first
    g = np.cross(P[2] - P[0], P[1] - P[0]); F = F if g[0] * d > 0 else F[:, ::-1]; E = []; W, H = w + .007, h + .007
    for k, (a, b) in enumerate((((-W, H), (W, H)), ((W, H), (W, -H)), ((W, -H), (-W, -H)), ((-W, -H), (-W, H)))): n = [(0, 1, 0), (0, 0, 1), (0, -1, 0), (0, 0, -1)][k]; Q = np.array([[x - d * .002, y + v, u] for u, v in (a, b)] + [[x - d * deep, y + v, u] for u, v in (a, b)]); E.append((Q, np.tile(np.array(n, float), (4, 1)), np.array([[0, 1, 3], [0, 3, 2]])))
    E.append((np.array([[x - d * .002, y + v, u] for u, v in ((-W, H), (W, H), (W, -H), (-W, -H))]), np.tile([d, 0, 0], (4, 1)), np.array([[0, 1, 2], [0, 2, 3]]))); out = [dict(role='plate', P=P, N=np.tile([d, 0, 0], (4, 1)), F=F, uv=np.array([[0, 0], [1, 0], [1, 1], [0, 1.]]), name=name)]
    for Q, N, f in E: g = np.cross(Q[f[:, 1]] - Q[f[:, 0]], Q[f[:, 2]] - Q[f[:, 0]]); out.append(dict(role=holder, P=Q, N=N, F=np.where((g * N[:len(f)]).sum(1)[:, None] < 0, f[:, ::-1], f), name=name))
    return out
def blade(chart, line, room, front='silver', role='gloss', high=.0055, deep=.040, face=.010, step=.05, fine=2, name=''):
    """a bar that lies across an opening behind the skin: its bright edge looks out, its flat sides go in. line: places on the chart; room: the opening it is cut to"""
    out = []; g = LineString(line) & room
    for l in (g.geoms if hasattr(g, 'geoms') else [g]):
        if l.length < .03: continue
        q = np.array(l.simplify(.0004 if fine == 2 else .002).coords); d = np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]; t = np.linspace(0, d[-1], max(2, int(np.ceil(d[-1] / step)) + 1)); q = np.stack([np.interp(t, d, q[:, i]) for i in (0, 1)], 1); h = high
        way = q[-1] - q[0]; way = np.array([-way[1], way[0]]) / np.hypot(*way); way = way if way[1] > 1e-3 or abs(way[1]) <= 1e-3 and way[0] > 0 else -way # across it: up, or outward for one that stands
        def rows(R): G = []; [G.append((lambda P, N: P - N * w)(*chart.at(q + way * v))) for v, w in R]; return np.stack(G, 1)
        c = chart.at(q)[0]; ahead = chart.at(q)[1]
        for r, R in ((front, [(h / 2 - .0008, face + .0012), (h / 2 - .0014, face), (-h / 2 + .0014, face), (-h / 2 + .0008, face + .0012)] if fine == 2 else [(h / 2, face), (-h / 2, face)]), (role, [(h / 2, face + .0012), (h / 2 + .0015, deep)]), (role, [(-h / 2, face + .0012), (-h / 2 - .0060, deep)]))[:3 if fine == 2 else 1]: # from afar its sides are as dark as what lies behind them
            G = rows(R); m = len(R); side = 0 if r == front and len(R) != 2 or r == front else np.sign(R[0][0]); up = unit(chart.at(q + way * .01)[0] - c); out.append(sheet(r, G, name=name, out=lambda P, s=side, m=m: np.repeat(ahead if s == 0 else up * s, m, 0)))
            if m == 2 and side == 0: out[-1]['N'] = unit(np.stack([ahead * .55 + up * .83, ahead * .55 - up * .83], 1)).reshape(-1, 3) # one flat strip stands for the rounded edge: the slopes of its two rims, or it would mirror only the dark ground
    return out
