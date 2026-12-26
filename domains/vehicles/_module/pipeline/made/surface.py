"""The finished skin of a car as something to draw on: two flat charts, each a map between places on a sheet of paper (u, v in metres, close to true lengths) and places on the skin.
  body   the top grid of the cage and, joined to it, the side down to the sill: u back along the car, v up over the belt towards the middle of the roof. Hood, fenders, doors, windows, roof, quarter, lid
  ring   the band round the car: u from the middle of the front round to the middle of the tail, v up. Bumpers, lamps, grille
Everything cut from the skin (sheet.py) is an outline on a chart. S.body.at(uv) -> points, normals; S.body.uv(points); S.body.lay(polyline in space). Left half only; the middle of the car is an edge of both charts.
relief: small forms the cage is too coarse for (flares of the arches, the ridge along the doors, bowls of the handles): functions of the points that say how far the skin moves out along its normal."""
import hashlib, json, os, numpy as np
from pathlib import Path
from scipy.spatial import cKDTree
from cage import refine
CACHE = Path(os.environ.get('MADE_CACHE') or Path(__file__).parents[5] / '.cache' / 'made') # MADE_CACHE: where else, when these tools lie in another place than the repository's
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-12)
smooth = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1))
def gridnormals(P, mirror=()):
    """normals of a grid of points [i][j]; mirror: the edges ('i0', 'i1', 'j0', 'j1') that lie in the middle of the car, where the skin runs on as its own picture"""
    e = np.pad(P, ((1, 1), (1, 1), (0, 0)), mode='reflect', reflect_type='odd'); flip = np.array([1, 1, -1.])
    if 'i0' in mirror: e[0] = e[2] * flip
    if 'i1' in mirror: e[-1] = e[-3] * flip
    if 'j0' in mirror: e[:, 0] = e[:, 2] * flip
    if 'j1' in mirror: e[:, -1] = e[:, -3] * flip
    return unit(np.cross(e[2:, 1:-1] - e[:-2, 1:-1], e[1:-1, 2:] - e[1:-1, :-2]))
class Chart:
    def __init__(s, name, P, N, U, relief=()):
        s.relief = relief; s.name, s.P, s.N, s.U = name, P, N, U; n, m = P.shape[:2]; s.n, s.m = n, m; s.flat = cKDTree(((U[:-1, :-1] + U[1:, 1:] + U[1:, :-1] + U[:-1, 1:]) / 4).reshape(-1, 2)); s.space = cKDTree(P.reshape(-1, 3)); d1, d2 = U[1:, 1:] - U[:-1, :-1], U[:-1, 1:] - U[1:, :-1]; s.turn = np.sign(np.median(d1[..., 0] * d2[..., 1] - d1[..., 1] * d2[..., 0])); s.bad = float(((d1[..., 0] * d2[..., 1] - d1[..., 1] * d2[..., 0]) * s.turn <= 0).mean())
        s.Pu, s.Pv = s.slopes()
    def slopes(s):
        """d P / d u and d P / d v at every point of the grid"""
        g = [np.gradient(a, axis=k) for a in (s.P, s.U) for k in (0, 1)]; (Pi, Pj, Ui, Uj) = g; det = Ui[..., 0] * Uj[..., 1] - Ui[..., 1] * Uj[..., 0]; det = np.where(np.abs(det) < 1e-14, 1e-14, det)[..., None]; return (Pi * Uj[..., 1:] - Pj * Ui[..., 1:]) / det, (Pj * Ui[..., :1] - Pi * Uj[..., :1]) / det
    def cell(s, q, k=12):
        """for places on the paper: corners of the triangle each lies in and its shares. What lies a little outside goes on from the nearest one"""
        q = np.asarray(q, float).reshape(-1, 2); _, near = s.flat.query(q, k=k); i, j = np.divmod(near, s.m - 1); U = s.U.reshape(-1, 2); a = i * s.m + j; best = np.full(len(q), -np.inf); tri = np.zeros((len(q), 3), int); share = np.zeros((len(q), 3))
        for T in (np.stack([a, a + s.m, a + s.m + 1], -1), np.stack([a, a + s.m + 1, a + 1], -1)):
            A, B, C = U[T[..., 0]], U[T[..., 1]], U[T[..., 2]]; e, f, g = B - A, C - A, q[:, None] - A; det = e[..., 0] * f[..., 1] - e[..., 1] * f[..., 0]; det = np.where(np.abs(det) < 1e-18, np.inf, det); v = (g[..., 0] * f[..., 1] - g[..., 1] * f[..., 0]) / det; w = (e[..., 0] * g[..., 1] - e[..., 1] * g[..., 0]) / det; W = np.stack([1 - v - w, v, w], -1); low = W.min(-1); c = low.argmax(1); r = np.arange(len(q)); better = low[r, c] > best; best[better] = low[r, c][better]; tri[better] = T[r, c][better]; share[better] = W[r, c][better]
        return tri, share, best
    def at(s, q):
        q = np.asarray(q, float); T, W, _ = s.cell(q); P, N = s.P.reshape(-1, 3)[T], s.N.reshape(-1, 3)[T]; shape = q.shape[:-1] + (3,); return s.relieved((P * W[..., None]).sum(1), unit((N * W[..., None]).sum(1)), shape)
    def relieved(s, P, N, shape):
        """the small forms are put on where they are asked for, not on the grid: their edges are finer than it"""
        if not s.relief: return P.reshape(shape), N.reshape(shape)
        f = lambda P: sum(g(P, N) for g in s.relief); a = unit(np.cross(N, [.31, .22, .92])); b = np.cross(N, a); h = .0008; ga, gb = ((f(P + w * h) - f(P - w * h)) / (2 * h) for w in (a, b)); return (P + N * f(P)[:, None]).reshape(shape), unit(N - a * ga[:, None] - b * gb[:, None]).reshape(shape)
    def uv(s, X, tell=False):
        """the place on the paper of points on (or near) the skin; tell: also how far off the skin they lie"""
        X = np.asarray(X, float); x = X.reshape(-1, 3); d, k = s.space.query(x); u = s.U.reshape(-1, 2)[k]
        for _ in range(3): P, N = s.at(u); r = x - P; J = np.stack([s.Pu.reshape(-1, 3)[k], s.Pv.reshape(-1, 3)[k]], -1); G = np.einsum('nia,nib->nab', J, J) + np.eye(2) * 1e-9; u = u + np.clip(np.linalg.solve(G, np.einsum('nia,ni->na', J, r)[..., None])[..., 0], -.02, .02)
        out = u.reshape(X.shape[:-1] + (2,)); P, N = s.at(u); return (out, ((x - P) * N).sum(1).reshape(X.shape[:-1])) if tell else out
    def stretch(s):
        """how far lengths on the paper are from the true ones: 5, 50, 95 % of the smaller and the larger stretch"""
        a, b, c = ((x * y).sum(-1).ravel() for x, y in ((s.Pu, s.Pu), (s.Pu, s.Pv), (s.Pv, s.Pv))); m, d = (a + c) / 2, np.sqrt(((a - c) / 2) ** 2 + b * b); return np.round([np.percentile(np.sqrt(np.maximum(q, 0)), (2, 50, 98)) for q in (m - d, m + d)], 2).tolist()
def girth(P, base, along):
    """v for a grid whose rows (axis 1) run up over the car: true length across `along`, 0 on row `base` at the first column and from there such that the paper is not sheared where the rows cross that row"""
    d = np.diff(P, axis=1); l = np.sqrt((d ** 2).sum(-1)); v = np.concatenate([np.zeros((len(P), 1)), np.cumsum(l, 1)], 1); v -= v[:, base:base + 1]; t = P[:, base + 1] - P[:, base - 1]; t[:, 0] = 0; t = unit(t); step = np.gradient(P[:, base], axis=0); b = np.cumsum((t * step).sum(1)); return v + (b - b[0])[:, None]
class Surface:
    def __init__(s, car, C, relief=(), level=5):
        """car: its skin.py; C: the cage; relief: [f(P, N) -> metres]"""
        c = car.cage(); C = np.array(C, float); C[c.middle, 2] = 0; key = hashlib.sha1(C.round(6).tobytes() + repr((sorted(c.sharp.items()), level, 3)).encode()).hexdigest()[:16]; f = CACHE / f'skin-{key}.npz'
        if f.exists(): z = np.load(f); T, R = z['top'], z['ring']
        else: r = refine(c, C, level); T, R = r['P'][r['top']], r['P'][r['ring']]; CACHE.mkdir(parents=True, exist_ok=True); np.savez(f, top=T, ring=R)
        h = 2 ** level; J, I = c.J - 1, c.I - 1; side = R[J * h:(J + I) * h + 1]; B = np.concatenate([side[:, :0:-1], T[:, ::-1]], 1) # from the sill up over the crease to the middle of the roof
        mb, mr = ('j1',), ('i0', 'i1'); Q = R[:, ::-1]; NB, NQ = gridnormals(B, mb), gridnormals(Q, mr); NB *= np.sign((NB[:, 5 * h] @ [0, 0, 1]).mean()); NQ *= -np.sign((NQ[3 * h] * [1, 0, 0]).sum())
        s.h, s.cage = h, c; low = (c.R - 1) * h; j = lambda k: low + (J - k) * h; s.row = j; s.corner = (J + I) * h # row of the body chart that is line j of the top grid; column of the ring where the side ends and the rear begins
        UB = np.stack([B[..., 0], girth(B, j(5), 0)], -1); base = (c.R - 1 - 4) * h; line = Q[:, base][:, [0, 2]]; tree = cKDTree(line); l = np.r_[0, np.cumsum(np.hypot(*np.diff(line, axis=0).T))]; t = unit(np.gradient(line, axis=0)); q = Q.reshape(-1, 3)[:, [0, 2]]
        _, near = tree.query(q); u = (l[near] + ((q - line[near]) * t[near]).sum(1)).reshape(Q.shape[:2]); UR = np.stack([u, girth(Q, base, 0)], -1) # u: the place along the plan of the bumper crease that is square to the point
        s.body, s.ring = Chart('body', B, NB, UB, relief), Chart('ring', Q, NQ, UR, relief)
    def look(s): return {c.name: dict(folded=round(c.bad, 5), stretch=c.stretch()) for c in (s.body, s.ring)}
