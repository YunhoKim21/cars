"""The level a car has from 180 m on, where it is thirty pixels long: a closed hull lofted along its own profile, coloured with what the level before it shows there, and a dark band for the wheels of each axle. 98 triangles (the cars brought in from outside have 92: ../import.mjs hull).
A plate has one colour, so its edges lie where the colour changes: stations at the ends of the windscreen and the rear window, the others where the profile bends (nose, front edge of the hood, tail); beside the windows the corners stand at their sill and their upper edge."""
import numpy as np
from scipy.spatial import cKDTree
def creased(P, F, angle=50, plate=None):
    """every triangle its own corners, their normals the mean of the faces round the point that are turned by less than `angle`. plate: a number for each face: faces of different plates share no corner"""
    n = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); u = n / np.maximum(np.linalg.norm(n, axis=1), 1e-12)[:, None]; N = np.zeros((len(F), 3, 3)); c = np.cos(np.radians(angle))
    for i, f in enumerate(F):
        for k, v in enumerate(f): on = (F == v).any(1) & (u @ u[i] > c); s = n[on].sum(0); N[i, k] = s / np.linalg.norm(s)
    Q, back = np.unique(np.c_[F.ravel(), np.repeat(np.zeros(len(F)) if plate is None else plate, 3), (N.reshape(-1, 3) * 1e4).round()], axis=0, return_inverse=True); first = np.zeros(len(Q), int); first[back] = np.arange(F.size); return P[F.ravel()[first]], N.reshape(-1, 3)[first], back.reshape(-1, 3)
def bends(X, n=7, at=()):
    """the places along the car (z) between which its upper line is nearest to straight: the best of all choices, by adding up. at: places that have to be among them"""
    z = np.linspace(X[:, 2].min() + .03, X[:, 2].max() - .03, 60); top = np.array([X[np.abs(X[:, 2] - v) < .05, 1].max() for v in z]); m = len(z); cost = np.full((m, m), np.inf)
    for i in range(m):
        for j in range(i + 1, m): cost[i, j] = ((top[i:j + 1] - np.interp(z[i:j + 1], z[[i, j]], top[[i, j]])) ** 2).sum()
    for v in at: k = int(np.abs(z - v).argmin()); cost[:k, k + 1:] = np.inf
    best = np.full((n, m), np.inf); come = np.zeros((n, m), int); best[0, 0] = 0
    for k in range(1, n): total = best[k - 1][:, None] + cost; come[k] = total.argmin(0); best[k] = total.min(0)
    at = [m - 1]; [at.append(come[k][at[-1]]) for k in range(n - 1, 0, -1)]; return z[at[::-1]]
def shown(parts, roles):
    """points all over the level before, each with its area and the colour it shows: r, g, b, share of the paint"""
    Q, C, A = [], [], []; rng = np.random.default_rng(2)
    for p in parts:
        t = p['P'][p['F']]; a = np.linalg.norm(np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]), axis=1) / 2; c = [0, 0, 0, 1] if p['role'] in ('paint', 'body') else [*roles[p['role']][0], 0]
        k = np.clip(np.ceil(a / .003), 3, 200).astype(int); i = np.repeat(np.arange(len(t)), k); Q.append(np.einsum('pk,pkx->px', rng.dirichlet([1, 1, 1], len(i)), t[i])); C.append(np.tile(np.array(c, float), (len(i), 1))); A.append((a / k)[i])
    return np.concatenate(Q), np.concatenate(C), np.concatenate(A)
def panes(Q, C, least=.25):
    """where glass begins and ends: along the middle of the car (z), and beside it at a place z (y of sill and upper edge, or None)"""
    clear = C[:, 3] < .5; mid = np.abs(Q[:, 0]) < .25; z = np.arange(Q[:, 2].min(), Q[:, 2].max(), .04); top = np.array([Q[mid & (np.abs(Q[:, 2] - v) < .05), 1].max(initial=-1) for v in z])
    share = np.array([clear[mid & (np.abs(Q[:, 2] - v) < .05) & (Q[:, 1] > h - .06)].mean() if h > 0 else 0 for v, h in zip(z, top)]) > .5; share &= top > .85; e = np.flatnonzero(np.diff(np.r_[False, share, False].astype(int)))
    ends = [v for a, b in zip(e[::2], e[1::2]) if z[b - 1] - z[a] > least for v in (z[a], z[b - 1])]
    def beside(v):
        on = clear & (np.abs(Q[:, 2] - v) < .08) & (np.abs(Q[:, 0]) > .5) & (Q[:, 1] > .8); return None if on.sum() < 20 or np.ptp(y := np.percentile(Q[on, 1], [3, 97])) < .15 else y
    return ends, beside
def hull(X, parts, wheels, roles, n=7):
    """X: points of the skin, z forward; parts: the level before, wheels included"""
    axles = {round(w['at'][2] / .05): w for w in reversed(wheels)}; axles = [axles[k] for k in sorted(axles, reverse=True)]; n -= (len(axles) - 1) // 2; R = [] # an axle more, a station less
    Q, C, A = shown([p for p in parts if p['role'] not in ('under', 'liner', 'interior', 'lining')], roles); body = shown([p for p in parts if p['role'] in ('glass', 'paint', 'body')], roles); ends, beside = panes(*body[:2])
    for z in bends(X, n, ends):
        q = X[np.abs(X[:, 2] - z) < .06]; h, wide = q[:, 1].max(), np.abs(q[:, 0]).max(); side = q[np.abs(q[:, 0]) > .93 * wide]; out = lambda y: np.abs(q[np.abs(q[:, 1] - y) < .06, 0]).max(initial=0) or wide; g = beside(z)
        r = [[wide * .97, .22], *([[out(g[0]), g[0]], [out(g[1]), g[1]]] if g is not None else [[wide, min(side[:, 1].max(), h - .04)], [np.abs(q[q[:, 1] > h - .05, 0]).max() * .92, h - .004]])]; R.append([[-x, y, z] for x, y in r] + [[0, h, z]] + [[x, y, z] for x, y in r[::-1]])
    P = np.array(R).reshape(-1, 3); F = []; m = len(R[0])
    for k in range(n - 1):
        for j in range(m - 1): a = k * m + j; F += [[a, a + m, a + m + 1], [a, a + m + 1, a + 1]]
    for j in range(1, m - 1): F += [[0, j, j + 1], [(n - 1) * m, (n - 1) * m + j + 1, (n - 1) * m + j]]
    of = np.r_[np.repeat(np.arange((n - 1) * (m - 1)), 2), np.tile([(n - 1) * (m - 1), (n - 1) * (m - 1) + 1], m - 2)]; F = np.array(F); mid = np.array([0, .7, 0]); f = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); F = np.where(((f * (P[F].mean(1) - mid)).sum(1) < 0)[:, None], F[:, ::-1], F)
    # Each plate has one colour, the mean of what the level before shows there. Mixed at its corners the windows would drown in the roof and the doors
    w = np.random.default_rng(1).dirichlet([1, 1, 1], 60); spots = np.einsum('pk,fkx->fpx', w, P[F]); near = of[cKDTree(spots.reshape(-1, 3)).query(Q)[1] // 60]; shade = np.stack([np.bincount(near, A * c, of.max() + 1) for c in C.T], 1) / np.maximum(np.bincount(near, A, of.max() + 1), 1e-9)[:, None]
    V, N, G = creased(P, F, plate=of); own = np.zeros(len(V), int); own[G.ravel()] = np.repeat(of, 3); far = shade[own]; out = [dict(role='far', P=V, N=N, F=G, far=far, col=np.clip(far[:, :3] + far[:, 3:], 0, 1))]
    for a in axles:
        x, y, z = a['at']; hw, r = x + a['width'] / 2, a['radius']; c = np.array([[sx * hw, v, z + sz * r * .86] for sx in (-1, 1) for v in (.03, y + r * .5) for sz in (-1, 1)]); I = []
        for u, v, w in ((0, 1, 2), (4, 6, 5), (0, 2, 4), (1, 5, 3)): # its top lies in the body, its underside is never seen
            o = v + w - u; I += [[u, v, o], [u, o, w]]
        I = np.array(I); m = c.mean(0); f = np.cross(c[I[:, 1]] - c[I[:, 0]], c[I[:, 2]] - c[I[:, 0]]); I = np.where(((f * (c[I].mean(1) - m)).sum(1) < 0)[:, None], I[:, ::-1], I); V, N, G = creased(c, I); d = np.tile([.055, .055, .057, 0], (len(V), 1)); out.append(dict(role='far', P=V, N=N, F=G, far=d, col=d[:, :3]))
    return out
