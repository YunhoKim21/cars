"""python car.py <car> <folder> [only=near|far]   makes a car from <car>/skin.json and lines.json (sedan/body.py), every level from the same curves. <car>: a folder beside this file, or the path of one that lies elsewhere (cars/acorn/make: the car is called acorn):
  <car>.glb        what every car of the game is: LOD0 to LOD3 (LEVELS here and in body.py), lamps of few triangles in them, the format of the cars brought in from outside (glb.py)
  <car>-near.glb   the level right in front of the eye, for the two or three nearest cars; its lamps are files of their own (build.py ... car=1)
Frame of the files: x left, y up, z forward, origin on the ground in the middle of the car."""
import sys, json, time, numpy as np
from pathlib import Path
HERE = Path(__file__).parent
turn = lambda V, mid=0.: np.stack([V[:, 2], V[:, 1], mid - V[:, 0]], 1) # x back, y up, z left of the measuring -> the frame of the car
def smoothed(q, angle=None):
    """a part of the lamps (V, F with faces of any length) as triangles with normals"""
    V = np.asarray(q['V'], float); F = np.array([[g[0], g[i], g[i + 1]] for g in q['F'] for i in range(1, len(g) - 1)], int); f = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); N = np.zeros_like(V); [np.add.at(N, F[:, i], f) for i in range(3)]; return V, N / np.maximum(np.linalg.norm(N, axis=1), 1e-12)[:, None], F
# What each level is made with beside the sheet metal (body.LEVELS). fine: how far an outline may leave its curve, a third of a pixel where the level begins (LOD0 5 m, LOD1 16 m, LOD2 55 m); fit: handles, mirrors, bars (bits.py); cabin (cabin.py); below: points round a wheel house, step; opened: what is seen when a door stands open, step, fine, sag; wheel: level of wheels.py
LEVELS = [dict(fit=2, cabin=1, below=(40, .16), opened=(.08, .001), wheel=0), dict(fine=.0015, fit=1, cabin=0, below=(11, .9), opened=(.6, .006, .008), wheel=1), dict(fine=.005, fit=0, cabin=-1, below=(8, 1.2), opened=(1., .02, .010), wheel=2), dict(fine=.016, fit=-1, below=(6, 2.), wheel=3)]
# What can be bent or come off by itself one day, and what it hangs on. All of a colour is still one mesh: its triangles lie in the order of this list and the file says how many belong to each (glb.py mesh: extras.pieces). No vertex is shared between two pieces.
PIECES = dict(shell=None, hood=None, trunk=None, bumper_F=None, bumper_R=None, fender_L=None, fender_R=None, door_FL=None, door_FR=None, door_RL=None, door_RR=None, glass_F=None, glass_R=None, glass_QL=None, glass_QR=None, glass_FL='door_FL', glass_FR='door_FR', glass_RL='door_RL', glass_RR='door_RR', mirror_L='door_FL', mirror_R='door_FR',
    lamp_FL=None, lamp_FR=None, lamp_RL=None, lamp_RR=None, lamp_TL='trunk', lamp_TR='trunk', plate_F='bumper_F', plate_R='bumper_R', wheel_FL=None, wheel_FR=None, wheel_RL=None, wheel_RR=None)
TINT = dict(glass_F=.32, glass_FL=.6, glass_FR=.6) # how dark a pane is (_TINT), as Korean cars are; the others: .8. The same as of the cars brought in from outside (import.mjs)
ORDER = list(PIECES) # a car with other parts gives its own list: PIECES in its body.py
def piece(p):
    """which of them a part belongs to"""
    s, n, front, own = 'R' if p.get('right') else 'L', p['name'], p['P'][:, 2].mean() > 0, p.get('piece')
    if own: return own + '_' + {'mirror': s, 'plate': 'F' if front else 'R', 'lamp': ('T' if n == 'lid' else 'F' if front else 'R') + s}[own] if own in ('mirror', 'plate', 'lamp') else own
    if n in ('doorF', 'doorR'): return ('glass_' if p['role'] == 'glass' else 'door_') + n[-1] + s
    if n == 'side' and p['role'] == 'glass': return 'glass_Q' + s
    return dict(hood='hood', lid='trunk', front='bumper_F', rear='bumper_R', fender='fender_' + s, shield='glass_F', back='glass_R').get(n, 'shell')
def joined(parts):
    """the parts of a role as one, piece after piece"""
    out = []; parts = [dict(p, k=ORDER.index(piece(p)) if 'name' in p else 0) for p in parts]
    for r in sorted({p['role'] for p in parts}): L = sorted((p for p in parts if p['role'] == r), key=lambda p: p['k']); many = {k: int(sum(len(p['F']) for p in L if p['k'] == k)) for k in dict.fromkeys(p['k'] for p in L)}; n = np.cumsum([0] + [len(p['P']) for p in L]); out.append(whole(dict(role=r, pieces=[[k, m] for k, m in many.items()] if 'name' in L[0] else None, P=np.concatenate([p['P'] for p in L]), N=np.concatenate([p['N'] for p in L]), F=np.concatenate([p['F'] + k for p, k in zip(L, n)]), seam=any(p.get('seam') for p in L), **{k: np.concatenate([p[k] if p.get(k) is not None else np.full((len(p['P']), *rest), v, float) for p in L]) for k, rest, v in (('uv', (2,), 9.), ('size', (), 1.), ('tint', (), .7), ('far', (4,), 0.), ('col', (3,), 1.)) if any(p.get(k) is not None for p in L)})))
    return out
def whole(p):
    """where a sheet narrows to a point its slope was not to be had: there it is that of the faces round the point"""
    bad = ~(np.linalg.norm(p['N'], axis=1) > .5)
    if bad.any(): F, P = p['F'], p['P']; f = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); s = np.zeros_like(P); [np.add.at(s, F[:, i], f) for i in range(3)]; l = np.linalg.norm(s, axis=1); s[l < 1e-14] = [0, 1, 0]; p['N'] = np.where(bad[:, None], s / np.where(l < 1e-14, 1, l)[:, None], p['N'])
    return p
def at(p, mid): return [round(float(v), 4) for v in (p[2], p[1], mid - p[0])]
def matrix(q):
    """a rest (quaternion x, y, z, w) as a matrix"""
    x, y, z, w = q or (0, 0, 0, 1); return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])
def steering(body, mid): x, y, z, r, lean = body.CABIN['wheel']; return dict(at=at((x, y, z), mid), rest=[round(float(np.sin(lean / 2)), 5), 0, 0, round(float(np.cos(lean / 2)), 5)], axis=[0, 0, 1], radius=r)
def moves(body, S, mid):
    """doors and lids as the game wants them (runtime/rig.js); of: the names of the parts that hang on each"""
    out = []
    for j in body.joints(S):
        lim = [0, round(np.radians(j['open']), 3)]
        if 'back' in j: out.append(dict(name=j['name'], side='centre', row=j['name'], at=at(j['at'], mid), axis=[-1 if j['back'] else 1, 0, 0], limits=lim, grips={'out': at(j['out'], mid), 'in': at(j['hold'], mid)}, of=[({'hood': 'hood', 'trunk': 'lid'}[j['name']], None)])); continue
        for s, k in (('left', 1), ('right', -1)): m = lambda p: at((p[0], p[1], p[2] * k), mid); r = j['name'][-1]; out.append(dict(name=j['name'] + ('L' if k > 0 else 'R'), side=s, row='front' if r == 'F' else 'rear', at=m(j['at']), axis=[0, -k, 0], limits=lim, grips={'out': m(j['out']), 'in': m(j['hold'])}, of=[('door' + r, k < 0)]))
    return out
def pairs(two, one): flip = np.array([1, 1, -1.]); return two + [dict(p, P=p['P'] * flip, N=p['N'] * flip, F=p['F'][:, ::-1], right=True) for p in two] + one
def lamped(M):
    """parts of the lamps of the left side as parts of both"""
    out = []; flip = np.array([-1, 1, 1.])
    for q in M:
        V, N, F = smoothed(q); n = 'lid' if q['name'].startswith('lid') else q['name']; out += [dict(role=q['role'], P=V, N=N, F=F, name=n, piece='lamp'), dict(role=q['role'], right=True, P=V * flip, N=N * flip, F=F[:, ::-1], name=n, piece='lamp')]
    return out
def level(body, S, k, mid):
    """all parts of a level but the wheels, in the frame of the car"""
    import lamps; from cabin import cabin; V = LEVELS[k]; L = body.build(S, k).both() + body.under(S, V['below'][0], step=V['below'][1]).both() + pairs(*body.fittings(S, V['fit'])); L += body.opened(S, *V['opened']) if 'opened' in V else []; L += cabin(S, body.CABIN, body.lining(S), V['cabin']) if 'cabin' in V else []
    if k: L = [dict(p, role='bright') if p['role'] == 'chrome' else p for p in L] # a flat strip for a rounded one: rougher, it shows sky and ground at once as the round one does
    L = [dict(p, P=turn(p['P'], mid), N=turn(p['N'])) for p in L]; return [dict(p, tint=np.full(len(p['P']), TINT.get(piece(p), .8))) if p['role'] == 'glass' else p for p in L] + (lamped(lamps.far(V['fine'])) if k else [])
def placed(w, wheel):
    """a wheel at each of its four places, as parts of the body"""
    return [dict(p, P=p['P'] * k + q['at'], N=p['N'] * k, name=q['name'], piece=q['name']) for q in w for k in (np.array([-1, 1, -1.]) if q['right'] else 1.,) for p in wheel]
def home(car): p = Path(car); p = p.resolve() if (p / 'skin.json').exists() else HERE / car; return p, p.parent.name if p.name == 'make' else p.name
def main(car, out, only=None):
    global PIECES, ORDER; folder, name = home(car); import glb, wheels, hull; sys.path.insert(0, str(folder)); import skin, body, lamps; from surface import Surface; PIECES = getattr(body, 'PIECES', PIECES); ORDER = list(PIECES); whose = dict(by=getattr(body, 'BY', 'dizytal-twin'), licence=getattr(body, 'LICENCE', 'CC0-1.0'))
    t = time.time(); S = Surface(skin, json.load(open(folder / 'skin.json')), body.RELIEF); mid = lamps.J['middle'] / 1000; w = body.WHEELS; r3 = lambda v: round(float(v), 3); ax = {k: mid - v[0] for k, v in body.HUB.items()}; X = np.concatenate([S.body.P.reshape(-1, 3), S.ring.P.reshape(-1, 3)]); L = {k: level(body, S, k, mid) for k in ((0,) if only == 'near' else (1, 2, 3) if only == 'far' else (0, 1, 2, 3))}; near = L.get(0) or L[1]
    info = dict(kind='made-' + name, size=dict(length=r3(np.ptp(X[:, 0])), width=r3(2 * X[:, 2].max()), mirrors=r3(2 * max(p['P'][:, 0].max() for p in near)), height=r3(max(p['P'][:, 1].max() for p in near))), wheels=[dict(name=f'wheel_{e}{s}', at=[r3(w['half'][e] * (1 if s == 'L' else -1)), r3(body.HUB[e][1]), r3(ax[e])], radius=w['spec']['radius'], width=w['spec']['width'], steer=e == 'F', drive=e == 'F', right=s == 'R') for e in 'FR' for s in 'LR'], wheelbase=r3(ax['F'] - ax['R']), track=[2 * w['half']['F'], 2 * w['half']['R']], mass=body.MASS, drive='front', steer=35, driving=body.DRIVING, middle=round(mid, 4), pieces=[dict(name=n, **(dict(on=o) if o else {})) for n, o in PIECES.items()])
    low, z = .08, info['size']; info['box'] = dict(centre=[0, r3((low + z['height']) / 2), 0], half=[r3(z['mirrors'] / 2), r3((z['height'] - low) / 2), r3(z['length'] / 2)]); J = moves(body, S, mid); info.update(doors=[{k: v for k, v in j.items() if k != 'of'} for j in J if j['of']], steering=steering(body, mid), seats=[dict(s, hip=at(s['hip'], mid), feet=dict(zip('lr', (at(f, mid) for f in s['feet'])))) for s in body.SEATS])
    hinged = [dict(name='cabin', at=[0, 0, 0], of=[('cabin', None)]), dict(info['steering'], name='steering', of=[('steering', None)]), *J]
    def parted(A):
        """what moves, each in the frame of its hinge, and the rest"""
        out = []
        for j in hinged: mine = [p for p in A if any(p['name'] == n and (r is None or bool(p.get('right')) == r) for n, r in j['of'])]; A = [p for p in A if not any(p is q for q in mine)]; M = matrix(j.get('rest')); out.append(joined([dict(p, P=(p['P'] - j['at']) @ M, N=p['N'] @ M) for p in mine]))
        return joined(A), out
    W = {k: wheels.wheel(w['spec'], k) for k in range(4)}; rolled = lambda k: [dict(p, pieces=None) for p in joined(W[k])] # its node is the piece
    if 0 in L: A, B = parted(L[0]); print('near', glb.save(out / f'{name}-near.glb', 'made-' + name, [A], info, [rolled(0)], [dict(j, levels=[b]) for j, b in zip(hinged, B)], **whose), round(time.time() - t, 1), 's')
    if 1 in L: (a0, b0), (a1, b1) = parted(L[1]), parted(L[2]); a2 = L[3] + placed(info['wheels'], W[3]); print('far', glb.save(out / f'{name}.glb', 'made-' + name, [a0, a1, joined(a2), joined(hull.hull(X @ np.array([[0, 0, -1], [0, 1, 0], [1, 0, 0.]]) + [0, 0, mid], a2, info['wheels'], glb.ROLE))], info, [rolled(1), rolled(2)], [dict(j, levels=[p, q]) for j, p, q in zip(hinged, b0, b1)], **whose), dict(size=info['size']), round(time.time() - t, 1), 's')
if __name__ == '__main__': A = dict(a.split('=', 1) for a in sys.argv[3:]); main(sys.argv[1], Path(sys.argv[2]), A.get('only'))
