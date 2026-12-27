"""Sheets cut from the skin (surface.py): an outline on a chart becomes a panel with a gap round it, an edge that is rolled over and goes in, and points only where they are needed.
  loop(lines)                 outline from lines that cross each other one after the other
  knots(regions)              where the outlines of neighbours fork. Sheets.knots[chart] = knots(...) before cutting flat pieces that touch: without it each sheet picks its own points and a hairline shows between them
  Sheets(surface, level)      .cut(role, chart, outline, ...) .ribbon(role, chart, line, width, ...)   -> parts [{ role, P, N, F }] of the left half; .both() with their mirror pictures
Widths are true ones on the skin, not on the paper. Coarser levels are the same outlines with longer steps, never a reduced mesh."""
import numpy as np
from shapely.geometry import Polygon, LineString, Point, MultiPolygon, MultiPoint
from shapely.ops import linemerge, unary_union
from shapely import contains_xy, distance, line_locate_point, points as shp
from scipy.spatial import cKDTree
from surface import unit, smooth
def thinned(P, tol, spans, longest=np.inf):
    """which points of a line in space are enough: none that is left out lies further than tol from the straight pieces, and no piece is longer than `longest`. spans: [(first, last)] to begin with. The answer is the same whichever way the line runs: two sheets that share a line share its points"""
    keep = {i for s in spans for i in s}; todo = list(spans); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
    while todo:
        a, b = todo.pop()
        if b - a < 2: continue
        i = np.arange(a, b + 1); i = i if tuple(P[a].round(5)) <= tuple(P[b].round(5)) else i[::-1]; d = P[i[-1]] - P[i[0]]; r = P[i] - P[i[0]]; e = np.linalg.norm(r - np.clip(r @ d / max(d @ d, 1e-12), 0, 1)[:, None] * d, axis=1); w = np.abs(l[i] - l[i[0]]); n = int(np.ceil(w[-1] / longest - 1e-6))
        if e.max() > tol: k = int(i[int((e > e.max() - 1e-7).argmax())]); keep.add(k); todo += [(a, k), (k, b)]
        elif n > 1: keep |= {int(i[np.abs(w - w[-1] * k / n).argmin()]) for k in range(1, n)}
    return sorted(keep)
def knots(A):
    """where three outlines or more meet, or two of them part"""
    g = linemerge(unary_union([p.boundary for p in A])); return np.unique(np.array([p for l in (g.geoms if hasattr(g, 'geoms') else [g]) if l.length > 1e-3 for p in (l.coords[0], l.coords[-1])]).round(6), axis=0).reshape(-1, 2)
def distance_along(m, q): return line_locate_point(m, shp(np.asarray(q, float)))
def length(q): return np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]
def grown(q, by): a, b = unit(q[0] - q[1]), unit(q[-1] - q[-2]); return np.vstack([q[0] + a * by, q, q[-1] + b * by])
def even(q, step): l = length(q); n = max(2, int(np.ceil(l[-1] / step)) + 1); t = np.linspace(0, l[-1], n); return np.stack([np.interp(t, l, q[:, k]) for k in (0, 1)], 1)
def crossing(a, b, hint=None):
    """where two lines meet, as lengths along each; lines that stop a little short are led on straight"""
    for by in (0., .02, .08, .25):
        A, B = (LineString(grown(q, by) if by else q) for q in (a, b)); g = A.intersection(B)
        if not g.is_empty: P = [p for p in (g.geoms if hasattr(g, 'geoms') else [g])]; P = [Point(p.coords[0]) for p in P]; p = min(P, key=lambda p: p.distance(Point(hint))) if hint is not None else P[0]; return np.array(p.coords[0])
    raise ValueError('lines do not meet: ends %s %s | %s %s' % tuple(np.round(q, 3).tolist() for q in (a[0], a[-1], b[0], b[-1])))
def between(q, p0, p1):
    """the stretch of a line from (near) p0 to p1"""
    L = LineString(grown(q, .3)); a, b = L.project(Point(p0)), L.project(Point(p1)); C = np.array(L.coords); l = length(C); lo, hi = min(a, b), max(a, b); keep = (l > lo + 1e-6) & (l < hi - 1e-6); m = C[keep]; m = m if a <= b else m[::-1]; return np.vstack([p0, m, p1])
def loop(*lines, hints={}):
    """lines: arrays of points, each crossing the next and the last crossing the first. hints: { number of a line: a place near which it meets the next } where they meet more than once"""
    n = len(lines); X = [crossing(lines[i], lines[(i + 1) % n], hints.get(i)) for i in range(n)]; return Polygon(np.vstack([between(lines[i], X[i - 1], X[i])[:-1] for i in range(n)])).buffer(0)
def soft(poly, r): return poly.buffer(-r, quad_segs=4).buffer(2 * r, quad_segs=4).buffer(-r, quad_segs=4) if r > 0 else poly
def parts_line(g): return [p for p in (g.geoms if hasattr(g, 'geoms') else [g]) if isinstance(p, LineString) and p.length > .004]
def parts_of(g): return [p for p in (g.geoms if hasattr(g, 'geoms') else [g]) if isinstance(p, Polygon) and p.area > 1e-6]
def runs(P, E, turn=.8):
    """which run each edge of an outline belongs to: a new one begins where it turns quickly (cosine) or where not just two edges meet"""
    d = unit(P[E[:, 1]] - P[E[:, 0]]); at = {}; of = np.arange(len(E))
    for i, e in enumerate(E.tolist()): [at.setdefault(v, []).append((i, 1 if v == e[1] else -1)) for v in e]
    def root(i):
        while of[i] != i: i = of[i]
        return i
    for L in at.values():
        if len(L) == 2 and -(d[L[0][0]] * L[0][1]) @ (d[L[1][0]] * L[1][1]) > turn: of[root(L[0][0])] = root(L[1][0])
    return np.array([root(i) for i in range(len(E))])
def beyond(P, F, edges, used, reach):
    """triangles that do not touch a gap but lie nearer to one than `reach`: a pixel wider than the triangles between still has its share of the line. -> [(triangles, place 0 or 1, how far their corners lie from that run of the outline)]"""
    if not len(edges) or not reach: return
    run = runs(P, edges); names = np.unique(run); near = np.full((len(F), len(names)), np.inf); far = np.full((len(P), len(names)), np.inf)
    for k, n in enumerate(names):
        e = edges[run == n]; a, b = P[e[:, 0]], P[e[:, 1]]; q = np.concatenate([a + (b - a) * t for t in np.linspace(0, 1, 5)[:, None, None]]) if len(e) else a; long = np.linalg.norm(b - a, axis=1).max() / 8; close = np.unique(F[(cKDTree(q).query(P)[0][F].min(1) < reach + long) & (used < 2)])
        for part in np.array_split(close, len(close) * len(e) // 2_000_000 + 1): x = P[part][:, None] - a; w = b - a; t = np.clip((x * w).sum(-1) / np.maximum((w * w).sum(-1), 1e-18), 0, 1); far[part, k] = np.linalg.norm(x - w * t[..., None], axis=-1).min(1) if len(part) else 0
        d = far[F, k]; near[:, k] = np.where((d.min(1) < reach) & np.isfinite(d).all(1) & ((d < 1e-4).sum(1) < 2), d.min(1), np.inf) # two corners on one run: the triangle cuts across a bend of it, and all along that side it would say 0
    o = np.argsort(near, 1)[:, :2]; o = np.where(np.isfinite(np.take_along_axis(near, o, 1)), o, len(names)); none = used == 0; o[none] = np.sort(o[none], 1) # by their numbers: neighbours then keep them in the same places and share their points
    for k in range(o.shape[1]):
        for i in range(len(names)):
            r = np.nonzero(none & (o[:, k] == i))[0]; yield r, k, far[F[r], i]
            if not k: r = np.nonzero((used == 1) & (o[:, 0] == i))[0]; yield r, 1, far[F[r], i]
def seamed(P, N, F, edges, off=0., rim=None, reach=.05):
    """points of a sheet with, for each triangle, how far its corners lie from the (at most two) gaps nearest to it; 9 where there is none. Corners with different values are points of their own. off: how far those edges themselves lie from the middle of the gap; rim: (triangles, points) that belong to a rolled rim, the points with their distance"""
    key = lambda e: np.minimum(e[..., 0], e[..., 1]) * len(P) + np.maximum(e[..., 0], e[..., 1]); K = np.unique(key(edges)); D = np.full((len(F), 3, 2), 9.); used = np.zeros(len(F), int)
    for k in range(3):
        a, b, c = F[:, k], F[:, (k + 1) % 3], F[:, (k + 2) % 3]; r = np.nonzero(np.isin(key(np.stack([a, b], 1)), K) & (used < 2))[0]; e = P[b[r]] - P[a[r]]; h = np.linalg.norm(np.cross(e, P[c[r]] - P[a[r]]), axis=1) / np.maximum(np.linalg.norm(e, axis=1), 1e-9); D[r, k, used[r]] = D[r, (k + 1) % 3, used[r]] = off; D[r, (k + 2) % 3, used[r]] = h + off; used[r] += 1
    if rim is not None: D[rim[0], :, 0] = rim[1][F[rim[0]]]; used[rim[0]] = 2
    for r, k, d in beyond(P, F, edges, used, reach): D[r, :, k] = d + off
    Q = np.c_[F.ravel(), (D.reshape(-1, 2) * 1e6).round()]; U, first, back = np.unique(Q, axis=0, return_index=True, return_inverse=True); at = F.ravel()[first]; return P[at], N[at], back.reshape(-1, 3), D.reshape(-1, 2)[first]
class Sheets:
    def __init__(s, surface, step=.035, edge=.0022, turns=3, skirt=.014, fine=.0004, sag=None):
        """step: longest side of a triangle; edge: radius the rim is rolled over with (0: cut off flat); turns: into how many the roll is divided; skirt: how far the rim goes in; fine: how far an outline may be from its true curve; sag: how far a flat triangle may lie from the round skin: points are added where it is more (None: the steps are short enough)"""
        s.S, s.step, s.edge, s.turns, s.skirt, s.fine, s.sag, s.parts = surface, step, edge, turns, skirt, fine, sag, []; s.features = {}; s.joined = {}; s.kept = {}; s.knots = {}; s.bend, s.soft = np.inf, .05 # bend: how far the slope may be off (sine), soft: in a piece smaller than this (m) it may be more; features: { chart: lines [(points, how far apart points on it may be; None: just these)] that the points of a sheet follow, so that a small form keeps its shape }; joined: { chart: [(line, the other chart)] }: where a panel goes on from one chart to the other: no gap there, and one slope for both; knots: { chart: places where three sheets or more meet }: points of all of them
    def middle(s, c): return [c.U[:, -1]] if c.name == 'body' else [c.U[0], c.U[-1]]
    def common(s, c):
        """the points on such a line that the sheets of both charts go through: corners of the grid, which both have, and the places where a gap meets the line in either. Else each would choose its own and one would look through between them"""
        if c.name not in s.kept:
            s.kept[c.name] = []
            for q, other in s.joined.get(c.name, ()):
                m = LineString(q); o = getattr(s.S, other); own, far = s.knots.get(c.name, np.zeros((0, 2))), s.knots.get(other, np.zeros((0, 2))); X = np.concatenate([own, c.uv(o.at(far)[0])]) if len(far) else own; t = [m.project(Point(p)) for p in X if m.distance(Point(p)) < 2e-4]; l = length(q); g = l[thinned(c.at(q)[0], s.sag or s.fine, [(0, len(q) - 1)], s.step)]; t = np.sort(np.r_[t, [v for v in g if not len(t) or np.abs(np.array(t) - v).min() > .004]]); s.kept[c.name].append(np.array([m.interpolate(v).coords[0] for v in t]))
        return s.kept[c.name]
    def joins(s, c): return [LineString(q) for q, _ in s.joined.get(c.name, ())]
    def over(s, c, poly, by=.05):
        """a region led on over the middle of the car, so that what rounds or narrows it leaves the middle alone"""
        poly = unary_union(parts_of(poly)); out = [poly]; d = Polygon(np.vstack([c.U[:, 0], c.U[-1], c.U[::-1, -1], c.U[0, ::-1]])).buffer(0)
        for m in s.middle(c):
            g = poly.boundary.intersection(LineString(m).buffer(2e-5))
            for l in (g.geoms if hasattr(g, 'geoms') else [g]):
                if l.length > 1e-3: a = np.array(l.coords); out.append(max((Polygon(np.vstack([a, (a + w)[::-1]])).buffer(1e-5) for w in ([by, 0], [-by, 0], [0, by])), key=lambda p: p.difference(d).area))
        return unary_union(out), d
    def narrowed(s, chart, poly, by):
        """an outline drawn in by that much all round, but not where it ends in the middle of the car: there its other half goes on. poly.buffer(-by) draws it in there too, and leaves a mark across a grille or a band of light"""
        c = getattr(s.S, chart); w, d = s.over(c, poly); return w.buffer(-by, quad_segs=6) & poly
    def frame(s, c, q):
        """points, normals and the slopes d P / d u, d P / d v at places of a chart"""
        P, N = c.at(q); T, W, _ = c.cell(q); return P, N, (c.Pu.reshape(-1, 3)[T] * W[..., None]).sum(1), (c.Pv.reshape(-1, 3)[T] * W[..., None]).sum(1)
    def move(s, c, q, way):
        """how far to go on the paper to go `way` (metres in space, along the skin)"""
        _, _, a, b = s.frame(c, q); G = np.stack([np.stack([(a * a).sum(1), (a * b).sum(1)], 1), np.stack([(a * b).sum(1), (b * b).sum(1)], 1)], 1); r = np.stack([(a * way).sum(1), (b * way).sum(1)], 1); return np.linalg.solve(G, r[..., None])[..., 0]
    def rim(s, c, ring):
        """an outline as points close enough together, all of them on its true curve: (points, what the piece that starts at each lies on: 1 the middle of the car, 2 a line where the panel goes on in the other chart, else 0)"""
        q = np.array(ring.coords)[:-1]; q = q if ring.is_ccw else q[::-1]; M = [LineString(m) for m in s.middle(c)]; K = len(M); M += s.joins(c); lies = lambda q: np.stack([distance(shp(q), m) < 3e-5 for m in M], 1); at = lies(q); knots = s.knots.get(c.name, np.zeros((0, 2))); knots = knots[distance(shp(knots), ring) < 1e-4] if len(knots) else knots; Q, must = [], []
        for i, (a, b) in enumerate(zip(q, np.roll(q, -1, 0))): # close together first: the thinning below chooses among these
            d = b - a; l = np.hypot(*d); t = np.linspace(0, 1, max(1, int(np.ceil(l / .012))) + 1)[:-1]; u = np.array([]); v = (knots - a) @ d / max(l * l, 1e-18); near = np.hypot(*(knots - a - v[:, None] * d).T) < 1e-4; u = v[near & (v * l > 1e-4) & ((1 - v) * l > 1e-4)]; t = np.union1d(t, u); p = a + d * t[:, None]; on = [j for j in np.nonzero(at[i] & at[(i + 1) % len(q)])[0] if M[j].distance(Point((a + b) / 2)) < s.fine * 1.5]
            if on and len(p) > 1: p[1:] = [M[on[0]].interpolate(M[on[0]].project(Point(x))).coords[0] for x in p[1:]]
            Q.append(p); must.append(np.isin(t, u) | (t == 0) & bool(len(knots) and np.hypot(*(knots - a).T).min() < 1e-4))
        q, must = np.concatenate(Q), np.concatenate(must)
        for j, m in enumerate(M): # on a line where the panel goes on: the common points, no others; on the middle of the car: also the points where the lines of a small form reach it, or the edge there would leap over the bend that the sheet beside it follows
            on = lies(q)[:, j]
            if on.sum() < 2 or on.all(): continue
            k = int(np.nonzero(on & ~np.roll(on, 1))[0][0]); q, must = np.roll(q, -k, 0), np.roll(must, -k); n = int(np.argmin(np.roll(on, -k))); t = distance_along(m, q[:n]); lo, hi = min(t[0], t[-1]), max(t[0], t[-1]); X = s.common(c)[j - K] if j >= K else np.array([p for l, _ in s.features.get(c.name, ()) for p in (l[0], l[-1]) if m.distance(Point(p)) < .012]).reshape(-1, 2)
            if n < 2 or np.any(np.diff(t) * np.sign(t[-1] - t[0]) < -1e-6): continue
            x = distance_along(m, X) if len(X) else np.zeros(0); x = np.unique(x.round(5)); x = x[(x > lo + 1e-3) & (x < hi - 1e-3)]; x = x[np.r_[True, np.diff(x) > .002]] if len(x) else x; old = np.zeros(0) if j >= K else np.array([v for v in t[1:-1] if not len(x) or np.abs(x - v).min() > .001]); forced = np.r_[np.ones(len(x), bool), np.zeros(len(old), bool)]; y = np.r_[x, old]; o = np.argsort(y if t[-1] > t[0] else -y); mid = np.array([m.interpolate(v).coords[0] for v in y[o]]).reshape(-1, 2); q = np.vstack([q[:1], mid, q[n - 1:]]); must = np.r_[True, forced[o], True, must[n:]]
        on = lies(q); n = len(q); turn = must | (on != np.roll(on, 1, 0)).any(1) | (on != np.roll(on, -1, 0)).any(1); k = int(turn.argmax()) if turn.any() else 0; q, on, turn = np.roll(q, -k, 0), np.roll(on, -k, 0), np.roll(turn, -k); P = c.at(np.vstack([q, q[:1]]))[0]; turn[0] = True; turn[int(np.linalg.norm(P - P[0], axis=1).argmax()) % n] |= turn.sum() < 2; e = [*np.nonzero(turn)[0].tolist(), n]; keep = thinned(P, s.fine, list(zip(e, e[1:])), s.step); on = np.vstack([on, on[:1]])
        flag = [0 if not (h := on[a:b + 1].all(0)).any() else 1 if h[:K].any() else 2 for a, b in zip(keep, keep[1:])]; return q[keep[:-1]], np.array(flag)
    def bent(s, c, V, F, rims):
        """places inside a triangulated sheet where its triangles lie further from the skin than the sag, or where the slope between their corners is off by more than `bend` (what light shows of a skin is its slope, not its place): worst first, none close to another"""
        E = np.unique(np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1), axis=0); E = E[~((E[:, 0] < rims) & (E[:, 1] < rims) & ((E[:, 1] - E[:, 0] == 1) | (E[:, 0] == 0)))]; P, N = c.at(V); both = lambda A: np.concatenate([(A[E[:, 0]] + A[E[:, 1]]) / 2, A[F].mean(1)]); M, m = both(V), both(P); l = np.concatenate([np.hypot(*(V[E[:, 0]] - V[E[:, 1]]).T) / 2, np.linalg.norm(V[F] - V[F].mean(1, keepdims=True), axis=2).min(1)])
        X, T = c.at(M); off = np.maximum(np.linalg.norm(X - m, axis=1) / s.sag, np.linalg.norm(T - unit(both(N)), axis=1) / s.bend * np.minimum(l / s.soft, 1)); o = np.argsort(-off); o = o[(off[o] > 1) & (l[o] > .012)]; out = np.zeros((0, 2))
        for i in o:
            if not len(out) or np.hypot(*(out - M[i]).T).min() > l[i] * .9: out = np.vstack([out, M[i]])
        return out
    def outward(s, c, q, mid):
        """for each point of a rim: the way (in space, along the skin) square to it and out of the sheet, long enough at a corner that both sides move alike; along the middle of the car a point stays on it"""
        P, N = c.at(q); d = np.roll(P, -1, 0) - P; d = unit(d); side = lambda t, n: unit(np.cross(t, n)) * c.turn; a = np.roll(d, 1, 0); before, after = side(a, N), side(d, N); mb = np.roll(mid, 1); z0 = (mb == 1) | (mid == 1); mb, mid = mb > 0, mid > 0; w = before + after; w = w / np.maximum((w * w).sum(1) / 2, .3)[:, None]
        go = np.where((mb & ~mid)[:, None], after, np.where((mid & ~mb)[:, None], before, w)); go[z0, 2] = 0; go[mb & mid] = 0; return P, N, go
    def cut(s, role, chart, poly, gap=.004, edge=None, skirt=None, depth=0., step=None, corner=.004, name='', turns=None, fold=None, follow=True, seam=None, size=None):
        """gap: width of the whole gap: the sheet keeps half of it. depth: how far it lies behind the skin, a number or f(P, N). fold: way (in space) the rim goes in, instead of square to the skin. seam: lines: from afar a gap is not cut but drawn: the triangles along such a line carry how far each of their points lies from it (seamed), and the shader works out how much of a pixel the line covers. size: how thin the piece is, in m: it fades when a pixel is wider"""
        c = getattr(s.S, chart); edge = s.edge if edge is None else min(edge, edge if s.edge else 0) * bool(s.edge); skirt = s.skirt if skirt is None else skirt * bool(s.skirt); turns = turns or s.turns; old = s.step; s.step = step or old
        if corner: w, d = s.over(c, poly); poly = soft(w, corner) & d if len(s.middle(c)) and w.area > poly.area + 1e-4 else soft(poly, corner)
        for g in parts_of(poly):
            Q, FF, PP, NN, count = [], [], [], [], 0; inner = []; far, beside = [], [] # of a rolled rim: how far each of its points lies from the middle of the gap, and which piece of the outline each of its triangles belongs to
            for hole, ring in enumerate((g.exterior, *g.interiors)):
                q, mid = s.rim(c, ring)
                if hole: q, mid = q[::-1], np.roll(mid[::-1], -1)
                n = len(q); P, N, go = s.outward(c, q, mid); keep = lambda d: q - s.move(c, q, go * d); wall = mid == 0; r = edge if edge else 0
                rows = [(gap / 2 + r * (1 - np.sin(a)), r * (1 - np.cos(a)), a) for a in np.linspace(np.pi / 2, 0, turns + 1)] if r else [(gap / 2, 0., 0.)]; grid = []
                if skirt: rows = [(gap / 2, r + skirt, np.pi / 2)] + ([] if r else [(gap / 2, 0., np.pi / 2)]) + rows
                for back, deep, a in rows:
                    p = keep(back); X, M = c.at(p); D = depth(X, M) if callable(depth) else depth; X = X - M * (D + (deep if fold is None or deep <= r + 1e-9 else r))[..., None] if np.ndim(D) else X - M * (D + (deep if fold is None or deep <= r + 1e-9 else r))
                    if fold is not None and deep > r + 1e-9: X = X + np.asarray(fold, float) * skirt
                    PP.append(X); NN.append(unit(M * np.cos(a) + unit(go + 1e-12) * np.sin(a))); grid.append(np.arange(n) + count); far.append(np.full(n, back)); count += n; last = p
                k = np.nonzero(wall)[0]; k1 = (k + 1) % n
                if (mid == 2).any(): e = (mid == 2) | (np.roll(mid, 1) == 2); NN[-1] = np.where(e[:, None], s.shared(c, PP[-1], NN[-1]), NN[-1])
                for i, (a, b) in enumerate(zip(grid, grid[1:])):
                    if not r and skirt and i == 1: continue # the same place twice: the sheet and its wall do not share a normal
                    FF.append(np.concatenate([np.stack([a[k], a[k1], b[k1]], 1), np.stack([a[k], b[k1], b[k]], 1)])); beside.append(np.tile(grid[-1][k], 2))
                inner.append((last, grid[-1]))
            lines = s.features.get(chart, ()) if follow else (); V, F = s.fill(inner, s.step, lines); more = np.zeros((0, 2)); rims = sum(len(p) for p, _ in inner)
            for _ in range(7 if s.sag else 0):
                new = s.bent(c, V, F, rims)
                if not len(new): break
                more = np.vstack([more, new]); V, F = s.fill(inner, s.step, lines, more)
            extra = len(V) - sum(len(p) for p, _ in inner); ids = np.concatenate([i for _, i in inner] + [np.arange(extra) + count]).astype(int)
            if extra: p = V[len(V) - extra:]; X, M = c.at(p); D = depth(X, M) if callable(depth) else depth; PP.append(X - M * (D[:, None] if np.ndim(D) else D)); NN.append(M)
            FF.append(ids[F]); more = {}; P, N, F = np.concatenate(PP), np.concatenate(NN), np.concatenate(FF)
            if seam is not None:
                E = np.concatenate([np.stack([i, np.roll(i, -1)], 1) for _, i in inner]); m = np.concatenate([(p + np.roll(p, -1, 0)) / 2 for p, _ in inner]); a = np.concatenate([p for p, _ in inner])
                off = gap / 2 + edge; near = off * 1.3 + s.fine * 1.5; on = (distance(shp(m), seam) < near) & (distance(shp(a), seam) < near); rim = None
                if beside: b = np.concatenate(beside); t = np.nonzero(np.isin(b, E[on][:, 0]))[0]; rim = (t, np.r_[np.concatenate(far), np.full(len(P), 9.)])
                P, N, F, more['uv'] = seamed(P, N, F, E[on], off, rim); more['seam'] = True
            if size: more['size'] = np.full(len(P), float(size))
            s.add(role, P, N, F, name, **more)
        s.step = old; return s
    def shared(s, c, P, N):
        """the slope half way between those of the two charts that meet here"""
        for _, other in s.joined[c.name][:1]: o = getattr(s.S, other); N = N + o.at(o.uv(P))[1]; N[np.abs(P[:, 2]) < 1e-4, 2] = 0; N = unit(N)
        return N
    def fill(s, rings, step, lines=(), more=None):
        """triangles inside rings of points, with points of their own in between; more: further points"""
        import bpy; from mathutils import Vector; from mathutils.geometry import delaunay_2d_cdt
        P = np.concatenate([p for p, _ in rings]); E = []; k = 0
        for p, _ in rings: n = len(p); E += [(k + i, k + (i + 1) % n) for i in range(n)]; k += n
        g = Polygon(rings[0][0], [p for p, _ in rings[1:]]); g = g if g.is_valid else g.buffer(0); x0, y0, x1, y1 = g.bounds; h = step * np.sqrt(3) / 2; ys = np.arange(y0 + h * .4, y1, h); X = np.concatenate([np.stack([np.arange(x0 + (i % 2) * step / 2, x1, step), np.full(len(np.arange(x0 + (i % 2) * step / 2, x1, step)), y)], 1) for i, y in enumerate(ys)]) if len(ys) else np.zeros((0, 2))
        deep = g.buffer(-step * .55); near_ = g.buffer(-.006); own = []; owne = []
        for q, gap in lines:
            for l in parts_line(LineString(q) & near_): p = np.array(l.coords) if gap is None else even(np.array(l.coords), gap); k0 = len(P) + sum(map(len, own)); own.append(p); owne += [(k0 + i, k0 + i + 1) for i in range(len(p) - 1)]
        X = X[contains_xy(deep, X[:, 0], X[:, 1])] if not deep.is_empty and len(X) else X[:0]
        if own: O = np.concatenate(own); E += owne; d = cKDTree(O).query(X)[0] if len(X) else np.zeros(0); X = np.concatenate([O, X[d > step * .45]])
        if more is not None and len(more): X = np.concatenate([X, more[contains_xy(g.buffer(-.004), more[:, 0], more[:, 1])]])
        A = np.concatenate([P, X]); V, _, F, orig, *_ = delaunay_2d_cdt([Vector(p) for p in A], E, [], 0, 1e-6, True); V = np.array([tuple(v) for v in V]); F = np.array([tuple(f) for f in F]).reshape(-1, 3); back = np.array([o[0] if len(o) else -1 for o in orig]); new = back < 0; back[new] = len(A) + np.arange(new.sum()); A = np.vstack([A, V[new]]); c = V[F].mean(1); ok = contains_xy(g, c[:, 0], c[:, 1]); F = back[F[ok]]; a = A[F]; e, f = a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]; area = e[:, 0] * f[:, 1] - e[:, 1] * f[:, 0]; F = F[np.abs(area) > 1e-13]; area = area[np.abs(area) > 1e-13]; F[area < 0] = F[area < 0][:, ::-1]; return A, F
    def ribbon(s, role, chart, line, width, depth=0., side=0, name='', step=None, ends=None):
        """a strip along a line of a chart; side: 0 on both sides of it, 1 or -1 on one"""
        c = getattr(s.S, chart); q = even(np.asarray(line, float), step or s.step); q = np.array(LineString(even(q, .004)).simplify(s.fine).coords); q = np.vstack([even(np.array([a, b]), step or s.step)[:-1] for a, b in zip(q, q[1:])] + [q[-1:]]); P, N = c.at(q); w = unit(np.cross(unit(np.gradient(P, axis=0)), N)); o = (-.5, .5) if side == 0 else (0, 1) if side > 0 else (-1, 0); G = []
        for k in o: p = q + s.move(c, q, w * width * k); X, M = c.at(p); G.append((X - M * depth, M))
        s.grid(role, np.stack([g[0] for g in G], 1), np.stack([g[1] for g in G], 1), name)
    def wall(s, role, chart, poly, top, floor, name=''):
        """the sides of an opening: from `top` to `floor` metres behind the skin, seen from inside the opening"""
        c = getattr(s.S, chart); _, d = s.over(c, poly)
        for g in parts_of(poly & d):
            for hole, ring in enumerate((g.exterior, *g.interiors)):
                q, mid = s.rim(c, ring); q, mid = (q[::-1], np.roll(mid[::-1], -1)) if hole else (q, mid); P, N, go = s.outward(c, q, mid); n = len(q); k = np.nonzero(mid == 0)[0]; k1 = (k + 1) % n; F = np.concatenate([np.stack([k, k1, k1 + n], 1), np.stack([k, k1 + n, k + n], 1)]); s.add(role, np.concatenate([P - N * top, P - N * floor]), np.tile(-unit(go + 1e-12), (2, 1)), F, name)
    def cover(s, chart, poly, name='', at=.0012, edge=.0045):
        """the clear plastic over the inside of a lamp (role clear), `at` metres behind the skin, so that the skin goes on where it ends; under its rim the dark edge it is glued on with, that broad. The hollow itself: cut() its floor deeper, wall() its sides. What lies between the skin and the two is dark as well: they are drawn with half the care of the skin"""
        flat = dict(gap=0, edge=0, skirt=0, corner=0, follow=False, name=name); n, sag = len(s.parts), s.sag; poly = poly.simplify(max(s.fine, .0015)); s.sag = sag and sag * 2; s.cut('clear', chart, poly, depth=at, **flat)
        if edge: s.sag = sag and sag * 4; c = getattr(s.S, chart); s.cut('dark', chart, poly - s.over(c, poly)[0].buffer(-edge, join_style='mitre'), depth=at + .0016, size=edge, **flat)
        s.sag = sag; s.parts[n:] = [dict(p, piece='lamp') for p in s.parts[n:]]

    def grid(s, role, P, N, name=''):
        n, m = P.shape[:2]; i, j = np.meshgrid(np.arange(n - 1), np.arange(m - 1), indexing='ij'); a = (i * m + j).ravel(); F = np.concatenate([np.stack([a, a + m, a + m + 1], 1), np.stack([a, a + m + 1, a + 1], 1)]); s.add(role, P.reshape(-1, 3), N.reshape(-1, 3), F, name)
    def add(s, role, P, N, F, name='', **more):
        """each face is turned to the side its normals say"""
        f = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); F = np.where(((f * N[F].sum(1)).sum(1) < 0)[:, None], F[:, ::-1], F); use = np.unique(F); at = np.zeros(len(P), int); at[use] = np.arange(len(use)); s.parts.append(dict(role=role, P=P[use], N=N[use], F=at[F], name=name, **{k: v[use] if isinstance(v, np.ndarray) else v for k, v in more.items()}))
    def both(s):
        flip = np.array([1, 1, -1.]); return s.parts + [dict(p, P=p['P'] * flip, N=p['N'] * flip, F=p['F'][:, ::-1], right=True) for p in s.parts]
