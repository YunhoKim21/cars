"""What is seen through the windows: large dark masses only (seats, dashboard, steering wheel, floor, lining). cabin(S, spec, lining, fine) -> parts of the whole car in the measuring frame (x back from the front axle, y up, z left).
spec: { seats: [(x of the hip, y, z, how wide)], bench: (x, y, half width), dash: [(x, y)] its section, wheel: (x, y, z, radius, lean), floor: (x0, x1, y, half width) }; where they are not to follow from the seats also console: x of the box between them, rests: z of the head rests of the bench"""
import numpy as np
from wheels import sheet
from sheet import Sheets
# into how many a rounded box is divided, round and up, by its importance: fine 1 near, 0 LOD0, -1 LOD1
DIV = {1: dict(big=(16, 8), low=(18, 7), small=(12, 6), bit=(8, 4)), 0: dict(big=(8, 5), low=(8, 4), small=(8, 4), bit=(6, 3)), -1: dict(big=(6, 4), low=(6, 3), small=(4, 3), bit=(4, 3))}
def lump(c, half, p=.45, lean=0., n=12, m=7, role='interior'):
    """a rounded box: centre, half sizes (x, y, z), p: 1 a ball, towards 0 a box; lean: radians, its top goes back"""
    a, b = np.linspace(0, 2 * np.pi, n + 1)[:-1], np.linspace(-np.pi / 2, np.pi / 2, m); s = lambda v: np.sign(v) * np.abs(v) ** p; A, B = np.meshgrid(a, b, indexing='ij'); q = np.stack([s(np.cos(A)) * s(np.cos(B)), s(np.sin(B)), s(np.sin(A)) * s(np.cos(B))], -1) * np.asarray(half); x, y = q[..., 0] * np.cos(lean) + q[..., 1] * np.sin(lean), q[..., 1] * np.cos(lean) - q[..., 0] * np.sin(lean); G = np.stack([x, y, q[..., 2]], -1) + np.asarray(c); return sheet(role, G, True, 'cabin', lambda P: P - np.asarray(c))
def seat(x, y, z, w, fine):
    n, m = DIV[fine]['big']; L = [lump((x - .06, y - .02, z), (.27, .085, w), .4, -.10, n, m), lump((x + .25, y + .32, z), (.075, .33, w * .94), .42, .34, n, m), lump((x + .405, y + .74, z), (.045, .085, w * .52), .5, .22, n, m)]
    if fine > 0: L += [lump((x - .06, y + .015, z + k * w * .84), (.25, .085, w * .17), .5, -.10, 14, 7) for k in (-1, 1)] + [lump((x + .22, y + .30, z + k * w * .80), (.095, .25, w * .16), .5, .34, 14, 7) for k in (-1, 1)]
    return L
def swept(section, z0, z1, role='interior', n=2):
    """a section (x, y) led across the car"""
    q = np.asarray(section, float); zs = np.linspace(z0, z1, n); G = np.stack([np.c_[q, np.full(len(q), z)] for z in zs], 1); return sheet(role, G, name='cabin', out=lambda P: P - np.r_[q.mean(0), (z0 + z1) / 2])
def ring(c, r, lean, thick=.0145, n=40, m=8, fine=1):
    """the rim of a steering wheel, its boss and three arms"""
    t, u = np.arange(n) * 2 * np.pi / n, np.arange(m + 1) * 2 * np.pi / m; ax, up = np.array([np.cos(lean), np.sin(lean), 0]), np.array([-np.sin(lean), np.cos(lean), 0]); side = np.array([0, 0, 1.]); d = up * np.cos(t)[:, None] + side * np.sin(t)[:, None]; G = np.asarray(c) + (d[:, None] * (r + thick * np.cos(u))[None, :, None]) + ax * (thick * np.sin(u))[None, :, None]; mid = np.repeat(np.asarray(c) + d * r, m + 1, 0); L = [sheet('trim', G, True, 'steering', lambda P: P - mid), dict(lump(np.asarray(c) + ax * -.02, (.030, .062, .085), .55, 0, *DIV[fine]['small'], 'trim'), name='steering')]
    return L + [dict(lump(np.asarray(c) + ax * -.012 + (up * a + side * b) * r * .62, (.010, .020 + abs(a) * .05, .055 * abs(b) + .015), .5, 0, *DIV[fine]['bit'], 'trim'), name='steering') for a, b in ((0, 1), (0, -1), (-1, 0))]
def cabin(S, spec, lining, fine=1):
    """lining: [(chart, region, name of what it moves with, role, how deep)] of the skin that has a lining behind it"""
    P = []; [P.extend(seat(*s, fine)) for s in spec['seats']]; x, y, w = spec['bench']; rest = spec.get('rests', round(w * .576, 2)); D = DIV[fine]; n, m = D['low']; P += [lump((x - .04, y - .03, 0), (.27, .09, w), .25, -.10, n, m), lump((x + .27, y + .30, 0), (.075, .31, w * .97), .25, .42, n, m)] + [lump((x + .44, y + .66, z), (.045, .075, .125), .5, .3, *D['small']) for z in (-rest, rest)]
    d = np.array(spec['dash']); P.append(swept(d, -spec['floor'][3], spec['floor'][3])); x0, x1, fy, hw = spec['floor']; sx, sz = (.80, spec['wheel'][2]); P.append(lump((d[1][0] - .045, d[1][1] + .012, sz), (.13, .045, .17), .5, .0, *D['small'])); P.append(swept([(x0, fy + .25), (x0 + .12, fy), (x1, fy), (x1 + .05, fy + .35)], -hw, hw)); P[-1] = turned(P[-1]); P.append(lump((spec.get('console', round(spec['seats'][0][0] - .08, 3)), fy + .20, 0), (.52, .20, .105), .3, 0, n, m)); P.append(lump((d[2][0] - .02, d[1][1] + .015, 0), (.012, .070, .14), .25, .15, *D['bit'], 'gloss')); P += ring(spec['wheel'][:3], spec['wheel'][3], spec['wheel'][4], *{1: (.0145, 40, 8), 0: (.0145, 16, 4), -1: (.0145, 10, 3)}[fine], fine)
    K = Sheets(S, (.6, .4, .16)[fine + 1], 0, 1, 0, (.012, .006, .003)[fine + 1], (.012, .010, None)[fine + 1])
    for chart, g, name, role, depth in lining: K.cut(role, chart, g, gap=0, edge=0, skirt=0, corner=0, depth=depth, follow=False, name=name)
    return P + [turned(p) for p in K.both()]
def turned(p): return dict(p, N=-p['N'], F=p['F'][:, ::-1])
