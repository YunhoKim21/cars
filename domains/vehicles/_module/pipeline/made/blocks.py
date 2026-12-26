"""Cars of plain blocks: outlines drawn out to a thickness, with rounded corners and edges. Enough for a first car, for a truck, and to try out wheels, joints and lamps before the skin is drawn. In the frame of the file: x left, y up, z forward, the ground at 0.
  slab(role, outline, lo, hi, k, ...)   an outline drawn out from lo to hi along an axis: 'x' (outline: (z, y), a side view), 'y' ((x, z), from above), 'z' ((x, y), from the front)
  rod(role, centre, r, lo, hi, k, ...)  the same with a circle
  both(parts)                           parts of the left side, and the same on the right
  wheel(k, radius, width, rim, ...)     a wheel, its outside towards +x; twin: two tyres side by side
  save(folder, name, info, body, wheels, moving, ...)   writes the .glb and the .json, with every level
k is the level: 0 (to 16 m), 1 (to 55 m), 2 (to 180 m). The level after those is made of the one before (hull.py)."""
import os
import numpy as np
import car
import glb
import hull
from wheels import turned
AXES = dict(x=(2, 1, 0), y=(0, 2, 1), z=(0, 1, 2))  # where the two numbers of an outline and its thickness go
CORNER = (3, 2, 2)  # points round a corner, by level


def bent(Q, r, n):
    """an outline with its corners rounded -> points and which way each looks. With r = 0 a corner is two points in one place, each looking its own way"""
    Q = np.asarray(Q, float); x, y = Q.T; Q = Q[::-1] if (x * np.roll(y, -1) - y * np.roll(x, -1)).sum() < 0 else Q; P, N = [], []
    for i, p in enumerate(Q):
        a, b = p - Q[i - 1], Q[(i + 1) % len(Q)] - p; la, lb = np.linalg.norm(a), np.linalg.norm(b); a, b = a / la, b / lb; na, nb = np.array([a[1], -a[0]]), np.array([b[1], -b[0]]); turn = a[0] * b[1] - a[1] * b[0]; both_ = 1 + na @ nb
        if abs(turn) < 1e-3: P.append(p); N.append(na); continue
        s = np.sign(turn); q = min(r, .45 * min(la, lb) * both_ / abs(turn)); middle = p - s * q * (na + nb) / both_; angle = np.arctan2(turn, na @ nb)
        for t in np.linspace(0, angle, n): v = np.array([np.cos(t) * na[0] - np.sin(t) * na[1], np.sin(t) * na[0] + np.cos(t) * na[1]]); P.append(middle + s * q * v); N.append(v)
    return np.array(P), np.array(N)


def filled(P):
    """a flat outline as triangles, one corner cut off after the other"""
    left, F = list(range(len(P))), []; area = lambda a, b, c: (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while len(left) > 3:
        best = None
        for i, v in enumerate(left):
            u, w = left[i - 1], left[(i + 1) % len(left)]; A = area(P[u], P[v], P[w])
            if A < -1e-12 or any(area(P[u], P[v], P[q]) > 1e-12 and area(P[v], P[w], P[q]) > 1e-12 and area(P[w], P[u], P[q]) > 1e-12 for q in left if q not in (u, v, w)): continue
            long = np.linalg.norm(P[u] - P[w])
            if best is None or long < best[0]: best = long, i, (u, v, w), A
        if best is None: raise ValueError('an outline that crosses itself')
        F += [best[2]] if best[3] > 1e-12 else []; left.pop(best[1])
    return np.array(F + [tuple(left)])


def drawn(role, P, N, lo, hi, axis, edge, ends, **more):
    m = len(P); u, v, w = AXES[axis]; V, M = np.zeros((4 * m, 3)), np.zeros((4 * m, 3)); rows = ((lo, P - N * edge, -1), (lo + edge, P, 0), (hi - edge, P, 0), (hi, P - N * edge, 1))
    for i, (at, Q, end) in enumerate(rows): s = slice(i * m, (i + 1) * m); V[s, u], V[s, v], V[s, w] = Q[:, 0], Q[:, 1], at; M[s, w] = end; M[s, u], M[s, v] = (N[:, 0], N[:, 1]) if not end else (0, 0)
    i = np.arange(m); j = (i + 1) % m; F = [np.stack([a * m + i, a * m + j, b * m + j], 1) for a, b in ((0, 1), (1, 2), (2, 3))] + [np.stack([a * m + i, b * m + j, b * m + i], 1) for a, b in ((0, 1), (1, 2), (2, 3))]
    cap = filled(P - N * edge); F += [cap + k * m for k, on in ((0, ends[0]), (3, ends[1])) if on]; F = np.concatenate(F)
    f = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); F = np.where(((f * M[F].sum(1)).sum(1) < 0)[:, None], F[:, ::-1], F)[np.linalg.norm(f, axis=1) > 1e-10]
    used, back = np.unique(F, return_inverse=True); return dict(role=role, P=V[used], N=M[used], F=back.reshape(-1, 3), **more)


def slab(role, outline, lo, hi, k=0, axis='x', corner=.03, edge=.012, ends=(True, True), name='', piece='shell', **more):
    """corner: the radius of the corners of the outline, edge: how far its rim is cut back. ends: is the face at lo, at hi seen at all"""
    P, N = bent(outline, corner if k < 2 else 0, CORNER[k] if corner > .025 else 2); return [drawn(role, P, N, lo, hi, axis, min(edge, corner * .8, (hi - lo) / 3) if k == 0 or k == 1 and edge >= .02 else 0, ends, name=name, piece=piece, **more)]


def box(role, lo, hi, k=0, axis='x', **more):
    """from one corner (x, y, z) to the one across"""
    u, v, w = AXES[axis]; return slab(role, [(lo[u], lo[v]), (hi[u], lo[v]), (hi[u], hi[v]), (lo[u], hi[v])], lo[w], hi[w], k, axis, **more)


def rod(role, centre, r, lo, hi, k=0, axis='z', edge=.008, name='', piece='shell', n=None, ends=(True, True), **more):
    t = np.arange(n or (18, 10, 6)[k]); t = t * 2 * np.pi / len(t); N = np.stack([np.cos(t), np.sin(t)], 1); return [drawn(role, np.asarray(centre, float) + r * N, N, lo, hi, axis, min(edge, r * .4) if not k else 0, ends, name=name, piece=piece, **more)]


def both(parts):
    flip = np.array([-1, 1, 1.]); other = lambda n: n[:-1] + 'R' if n and n.endswith('_L') or n and len(n) > 2 and n[-2] in 'FR' and n[-1] == 'L' else n
    return parts + [dict(p, P=p['P'] * flip, N=p['N'] * flip, F=p['F'][:, ::-1], right=True, piece=other(p.get('piece')), role=other(p['role']) if p['role'].startswith('light_') else p['role']) for p in parts]


def pane(outline, lo, hi, k=0, axis='x', dark=None, **more):
    """a window. dark: how much of the light it keeps, 0 to 1. None: no glass at all but a black sheet that shines, for a car without an inside. Glass is drawn behind whatever stands right behind it (seen askew the step grows, core/render/materials/instance.js),
    so a pane a finger's breadth before a wall is gone from 13 m on"""
    P = slab('gloss' if dark is None else 'glass', outline, lo, hi, k, axis, **{'corner': .05, 'edge': .004, **more}); return P if dark is None else [dict(p, tint=np.full(len(p['P']), dark)) for p in P]


def wheel(k, radius, width, rim, dish=.05, bolts=6, twin=False):
    """the tyre with shoulders, a dish as deep as `dish`, a hub and its bolts. As a part of the body (k = 2) a ring and a plate"""
    n, w, twin = (22, 12, 12)[k], width / 2, twin and k < 2; out = lambda q: np.array([1., 0, 0]); round_ = lambda q: q * [0, 1, 1]
    each = .46 * width if twin else width; tyres = [w - each / 2, -w + each / 2] if twin else [0.]; h = each / 2; s = min(.12 * radius, h * .45); parts = []
    for c in tyres:
        sec = [(c + h - .01, rim), (c + h, rim + .4 * (radius - rim)), (c + h, radius - s), (c + h - s * .35, radius - s * .3), (c + h - s, radius)] if k < 2 else [(c + h, rim), (c + h, radius - s * .5), (c + h - s * .5, radius)]
        sec += [(2 * c - x, y) for x, y in sec[::-1]] if k < 2 else [(2 * c - c - h, radius - s * .5)]; parts.append(turned('tyre', *np.array(sec).T, n, lambda q, c=c: round_(q) + (q - [c, 0, 0]) * [.4, 0, 0], 'tyre'))
    face = w - dish; lip = [(w - .012, rim), (w - .018, rim * .93), (face, rim * .86)]; parts += [turned('rim' if k < 2 else 'wheel', *np.array(lip if k < 2 else lip[::2]).T, n, lambda q: -round_(q) + [1, 0, 0], 'lip'), turned('wheel', [face, face], [rim * .86, .0002], n, out, 'dish')]
    if k < 2: m = n * 2 // 3; parts += [turned('wheel', [face, w - .02, w - .012][k:], [rim * .36, rim * .34, rim * .30][k:], m, lambda q: round_(q) + [1, 0, 0], 'hub'), turned('wheel', [w - .012, w - .012], [rim * .30, .0002], m, out, 'cap')]
    if not k: parts += [p for a in np.arange(bolts) * 2 * np.pi / bolts for p in rod('chrome', (rim * .58 * np.cos(a), rim * .58 * np.sin(a)), .016, face - .002, face + .022, 1, 'x', name='bolt', n=5, ends=(False, True))]
    parts.append(turned('liner', [-w + .012, -w + .012], [rim, .0002], n, lambda q: np.array([-1., 0, 0]), 'inner')); return parts


def strewn(parts, each=.0012):
    """points all over the car, one for every `each` square metres: what the level from afar is drawn round"""
    T = np.concatenate([p['P'][p['F']] for p in parts]); a = np.linalg.norm(np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]), axis=1) / 2; rng = np.random.default_rng(3); i = np.repeat(np.arange(len(T)), np.maximum(1, np.round(a / each)).astype(int)); return np.einsum('pk,pkx->px', rng.dirichlet([1, 1, 1], len(i)), T[i])


def split(A, moving):
    """what hangs on something that moves, in the frame of that thing, and the rest. of: the names of its parts"""
    out = []
    for j in moving: mine = [p for p in A if p['name'] in j['of']]; A = [p for p in A if p['name'] not in j['of']]; M = car.matrix(j.get('rest')); out.append(car.joined([dict(p, P=(p['P'] - j['at']) @ M, N=p['N'] @ M) for p in mine]))
    return car.joined(A), out


def save(folder, name, info, body, wheels, moving=(), pieces=(), by='dizytal-twin', licence='CC0-1.0'):
    """body(k): the parts of the car at a level, all but its wheels. wheels: { name of the wheel whose shape it is: k -> parts }. moving: [{ name, at, axis, limits, of: names of parts, ... }]; the joints of info that have a place need no entry: they take the parts of their own name (box(..., name='bed')), and what is hidden at rest (shown) is left out from the third level on. pieces: names of what may come off, beside the shell"""
    moving = [*moving, *(dict(name=j['name'], at=j['at'], joint=True, of=[j['name']], **{k: j[k] for k in ('axis', 'limits') if k in j}) for j in info.get('joints', []) if j.get('at'))]
    names = ['shell', *pieces, *(w['name'] for w in info['wheels'])]; car.PIECES, car.ORDER = dict.fromkeys(names), names; own = lambda w: w.get('look') or next(iter(wheels))
    away = {j['name'] for j in info.get('joints', []) if j.get('shown') and not j['shown'].get('from', 0) <= 0 <= j['shown'].get('to', 0)}; L = [body(k) for k in range(3)]; L[2] = [p for p in L[2] if p['name'] not in away]; X = np.concatenate([p['P'] for p in L[0]]); lo, hi = X.min(0), X.max(0); mid = (lo[2] + hi[2]) / 2
    if abs(mid) > .005: raise ValueError(f'the car has to stand with its middle at z = 0: it runs from {lo[2]:.3f} to {hi[2]:.3f}')
    turning = {n: [[dict(p, pieces=None) for p in car.joined(f(k))] for k in range(2)] for n, f in wheels.items()}; parted = [split(L[k], moving) for k in range(2)]
    a2 = L[2] + [p for w in info['wheels'] for p in car.placed([w], wheels[own(w)](2))]; far = hull.hull(strewn([p for p in L[0] if p['name'] not in away]), a2, info['wheels'], glb.ROLE)
    info = dict(info, kind='made-' + name, pieces=[dict(name=n) for n in names], size=dict(info['size'], length=round(float(hi[2] - lo[2]), 3), height=round(float(hi[1]), 3)), box=dict(centre=[0, round(float(lo[1] + hi[1]) / 2, 3), 0], half=[round(float(max(hi[0], -lo[0])), 3), round(float(hi[1] - lo[1]) / 2, 3), round(float(hi[2]), 3)]))
    return glb.save(os.path.join(folder, name + '.glb'), 'made-' + name, [parted[0][0], parted[1][0], car.joined(a2), car.joined(far)], info, turning, [dict({k: v for k, v in j.items() if k != 'of'}, levels=[p, q]) for j, p, q in zip(moving, parted[0][1], parted[1][1])], by=by, licence=licence)
