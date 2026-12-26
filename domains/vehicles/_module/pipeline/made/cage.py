"""The skin of a car as one smooth surface: a cage of a few hundred points and the Catmull-Clark surface it stands for, with edges that are as sharp as they are said to be (DeRose, Kass, Truong 1998).

One layout for every car, so that all that is made on it (gaps, windows, levels of detail) is made in the same way:
  the top   a grid of STATIONS from the lip of the hood to the lip of the tail, and COLUMNS from the middle of the car out to the crease of its side
  the ring  a grid round the car, from the middle of the front along the side to the middle of the tail, and ROWS from that crease (in front the lip of the hood, behind that of the tail) down to the sill
The two share the border. Only the left half is told; the right one is its mirror picture.
Subdividing is a fixed sum of the points of the cage (a sparse matrix): what is wanted of the surface can be asked of the cage by least squares (fit.py).

Axes while measuring: x back from the front axle, y up, z to the left of the car, in metres."""
import numpy as np, scipy.sparse as sp

class Net:
    """faces of four corners over n points, sharpness of edges"""
    def __init__(s, faces, n, sharp): s.F, s.n = np.asarray(faces), n; s.sharp = {tuple(sorted(k)): v for k, v in sharp.items() if v > 0}
    def edges(s):
        E = np.sort(np.stack([s.F, np.roll(s.F, -1, 1)], -1).reshape(-1, 2), 1); key = E[:, 0] * s.n + E[:, 1]; u, first, inv = np.unique(key, return_index=True, return_inverse=True); return E[first], inv.reshape(-1, 4)
    def split(s):
        """one step: (the finer net, matrix from the old points to the new ones, the old edges: the point on the i-th has number (old points) + i)"""
        F, n = s.F, s.n; E, FE = s.edges(); ne, nf = len(E), len(F); I = lambda i, j, v, a, b: sp.csr_matrix((v, (i, j)), (a, b))
        face = I(np.repeat(np.arange(nf), 4), F.ravel(), np.full(nf * 4, .25), nf, n); mid = I(np.repeat(np.arange(ne), 2), E.ravel(), np.full(ne * 2, .5), ne, n)
        EF = I(FE.ravel(), np.repeat(np.arange(nf), 4), np.ones(nf * 4), ne, nf); count = np.asarray(EF.sum(1)).ravel(); q = np.array([s.sharp.get((a, b), 0.) for a, b in E]); q[count < 2] = 99.; t = np.clip(q, 0, 1)
        D = lambda v: sp.diags(v); edge = D(1 - t) @ (.5 * mid + D(.5 / count) @ EF @ face) + D(t) @ mid
        # points of the old net: smooth, on a crease (two sharp edges), or a corner (more)
        VE = I(E.ravel(), np.repeat(np.arange(ne), 2), np.ones(ne * 2), n, ne); val = np.asarray(VE.sum(1)).ravel(); VF = I(F.ravel(), np.repeat(np.arange(nf), 4), np.ones(nf * 4), n, nf); vf = np.asarray(VF.sum(1)).ravel()
        one = sp.identity(n, format='csr'); smooth = D((val - 3) / val) @ one + D(2 / val / val) @ VE @ mid + D(1 / val / vf) @ VF @ face
        S = VE @ D((q > 0).astype(float)); k = np.asarray(S.sum(1)).ravel(); soft = np.clip(np.asarray((VE @ D(q)).sum(1)).ravel() / np.maximum(k, 1), 0, 1); crease = .5 * one + .25 * S @ mid; corner = k > 2.5; line = (k > 1.5) & ~corner; w = soft * line; c = soft * corner
        vert = D(1 - w - c) @ smooth + D(w) @ crease + D(c) @ one; M = sp.vstack([vert, edge, face]).tocsr(); M.eliminate_zeros()
        e = n + FE; f = n + ne + np.arange(nf); G = np.stack([np.stack([F[:, i], e[:, i], f, e[:, i - 1]], 1) for i in range(4)], 1).reshape(-1, 4)
        key = E[:, 0] * n + E[:, 1]; sharp = {} # a dict of a million edges is what makes deep levels slow: only the sharp ones are looked up
        if s.sharp:
            A = np.array(list(s.sharp)); v = np.array(list(s.sharp.values())); A, v = A[v > 1], v[v > 1]
            if len(A): i = np.searchsorted(key, A[:, 0] * n + A[:, 1]); i = np.minimum(i, ne - 1); ok = key[i] == A[:, 0] * n + A[:, 1]; sharp = {k: q for (a, b), m, q in zip(A[ok].tolist(), (n + i[ok]).tolist(), (v[ok] - 1).tolist()) for k in ((a, m), (m, b))}
        return Net(G, n + ne + nf, sharp), M, E

class Cage:
    """layout for a car: top[i][j] and ring[k][r] are numbers of points. sharp: {('i'|'j'|'r'|'k', line): {number along it: sharpness of the edge that starts there}}"""
    def __init__(s, stations, columns, rows, sharp=None):
        I, J, R = s.I, s.J, s.R = stations, columns, rows; s.top = np.arange(I * J).reshape(I, J); border = list(s.top[0]) + list(s.top[1:-1, -1]) + list(s.top[-1, ::-1]); s.K = K = len(border); s.ring = np.zeros((K, R), int); s.ring[:, 0] = border; s.ring[:, 1:] = I * J + np.arange(K * (R - 1)).reshape(K, R - 1); s.n = I * J + K * (R - 1)
        a = s.top; b = s.ring; quads = [np.stack([q[:-1, :-1], q[:-1, 1:], q[1:, 1:], q[1:, :-1]], -1).reshape(-1, 4) for q in (a, b)]; s.half = np.concatenate([quads[0], quads[1]])
        s.middle = np.unique(np.r_[a[:, 0], b[0], b[-1]]); s.sharp = {}
        for (kind, line), along in (sharp or {}).items():
            L = {'i': lambda: a[line], 'j': lambda: a[:, line], 'r': lambda: b[:, line], 'k': lambda: b[line]}[kind]()
            for q, v in along.items(): s.sharp[tuple(sorted((int(L[q]), int(L[q + 1]))))] = v
        side = np.ones(s.n, bool); side[s.middle] = False; s.twin = np.arange(s.n); s.twin[side] = s.n + np.arange(side.sum()); s.full = s.n + side.sum(); s.net = Net(np.concatenate([s.half, s.twin[s.half][:, ::-1]]), s.full, {**s.sharp, **{(s.twin[p], s.twin[q]): v for (p, q), v in s.sharp.items()}})
        s.fold = sp.csr_matrix((np.ones(side.sum()), (s.twin[side], np.nonzero(side)[0])), (s.full, s.n)); s.own = sp.csr_matrix((np.ones(s.n), (np.arange(s.n), np.arange(s.n))), (s.full, s.n))
    def fine(s, level):
        """the surface after so many steps: { F faces of the whole car, half how many of them are the left half, A, Z matrices from the half cage to x, y and to z, twin the mirrored point of each point, line(kind, n) points along a line of the cage }"""
        net, M, lines, twin = s.net, sp.identity(s.full, format='csr'), {}, None; ways = [('i', i, s.top[i]) for i in range(s.I)] + [('j', j, s.top[:, j]) for j in range(s.J)] + [('r', r, s.ring[:, r]) for r in range(s.R)] + [('k', k, s.ring[k]) for k in range(s.K)]; way = {(k, n): list(map(int, L)) for k, n, L in ways}; pair = np.arange(s.full); pair[np.arange(s.n)] = s.twin; pair[s.twin] = np.arange(s.n); h = len(net.F) // 2; other = np.r_[np.arange(h) + h, np.arange(h)]; turn = [3, 2, 1, 0] # the mirrored face of each face: its corners run the other way round
        for _ in range(level):
            old = net; net, m, E = net.split(); at = {(a, b): old.n + i for i, (a, b) in enumerate(E.tolist())}; M = m @ M; get = lambda a, b: at[(a, b) if a < b else (b, a)]
            way = {k: [v for a, b in zip(L, L[1:]) for v in (a, get(a, b))] + [L[-1]] for k, L in way.items()}
            num = old.n + np.arange(len(E)); new = np.zeros(net.n, int); new[:old.n] = pair; T = np.sort(pair[E], 1); new[num] = [at[a, b] for a, b in T.tolist()]; nf = len(old.F); base = old.n + len(E); new[base:] = base + other; pair = new; other = (other[:, None] * 4 + turn).ravel(); turn = [0, 3, 2, 1]
        n = len(net.F) // 2; return dict(F=net.F, half=n, A=(M @ (s.own + s.fold)).tocsr(), Z=(M @ (s.own - s.fold)).tocsr(), twin=pair, line={k: np.array(v) for k, v in way.items()})
def refine(c, C, level):
    """the skin itself after many steps, without the matrices: { F, half, P, N of every point; top, ring: numbers of the points of the two grids of the left half, [along][across] }"""
    net = c.net; P = np.concatenate([C, C[c.twin >= c.n] * [1, 1, -1]]); nan = np.full((c.full, 2), np.nan); a, b = nan.copy(), nan.copy()
    a[c.top] = np.stack(np.meshgrid(np.arange(c.I), np.arange(c.J), indexing='ij'), -1); b[c.ring] = np.stack(np.meshgrid(np.arange(c.K), np.arange(c.R), indexing='ij'), -1)
    for _ in range(level): F = net.F; net, m, E = net.split(); P = m @ P; a, b = (np.concatenate([q, q[E].mean(1), q[F].mean(1)]) for q in (a, b))
    out = dict(F=net.F, half=len(net.F) // 2, P=P, N=normals(net.F, P)); s = 2 ** level
    for name, q, shape in (('top', a, (c.I, c.J)), ('ring', b, (c.K, c.R))): g = np.full([(n - 1) * s + 1 for n in shape], -1); ok = ~np.isnan(q[:, 0]); i = np.rint(q[ok] * s).astype(int); assert np.abs(q[ok] * s - i).max() < 1e-6; g[i[:, 0], i[:, 1]] = np.nonzero(ok)[0]; assert g.min() >= 0; out[name] = g
    return out
def place(f, C): return np.stack([f['A'] @ C[:, 0], f['A'] @ C[:, 1], f['Z'] @ C[:, 2]], 1)
def triangles(F): return np.concatenate([F[:, [0, 1, 2]], F[:, [0, 2, 3]]])
def normals(F, P):
    d = np.cross(P[F[:, 2]] - P[F[:, 0]], P[F[:, 3]] - P[F[:, 1]]); N = np.stack([sum(np.bincount(F[:, i], d[:, k], len(P)) for i in range(4)) for k in range(3)], 1); return N / np.maximum(np.linalg.norm(N, axis=1), 1e-12)[:, None]
