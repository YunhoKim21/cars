"""Writes a made car as the file the game reads: the same nodes, names and extras as the cars brought in from outside (../import.mjs), so that nothing in the game knows the difference.
  save(path, name, levels, ..., by, licence)   by, licence: whose car it is and on what terms, written into the file.   levels: for each level of detail the parts [{ role, P (n,3), N (n,3), F (m,3), and if wanted far (n,4), size (n), tint (n) }] in the frame of the car: x left, y up, z forward, origin on the ground in its middle"""
import json, os, struct, numpy as np
# base colour, roughness, metal, coat: ROLE of ../import.mjs. The lamps (dark to marker) are as bright as what they stand for is on average, seen side by side at 7.5 m (viewer/car.html). mirror: what it shows of the road behind; a true mirror would show the dark lower half of the sky map
class Roles(dict):
    """a lamp the car says it has itself (light_<name>, docs/values.md 14) looks like clear plastic while it is dark; for another look: ROLE['light_<name>'] = (colour, roughness, metal, coat), before the car is saved"""
    def __missing__(s, r):
        if str(r).startswith('light_'): return (.30, .30, .31), .2, 0, 1
        raise KeyError(r)
ROLE = Roles(paint=((1, 1, 1), .42, 0, 1), body=((1, 1, 1), .5, 0, 1), glass=((.012, .014, .016), .03, 0, 0), clear=((.02, .02, .021), .03, 0, 0), trim=((.025, .025, .026), .62, 0, 0), chrome=((.85, .85, .86), .14, 1, 0), bright=((.85, .85, .86), .55, 1, 0), interior=((.035, .035, .035), .8, 0, 0), lining=((.40, .39, .37), .9, 0, 0), tyre=((.032, .032, .033), .86, 0, 0), rim=((.55, .56, .58), .28, 1, 0), wheel=((.5, .5, .5), .45, 0, 0), under=((.03, .03, .03), .9, 0, 0), liner=((.03, .03, .03), .75, 0, 0), plate=((.8, .8, .78), .5, 0, 0), lamp=((.75, .75, .75), .08, .6, 0), tail=((.42, .02, .02), .12, 0, 0), far=((1, 1, 1), .5, 0, 1), gloss=((.012, .012, .013), .09, 0, 1), steel=((.36, .36, .37), .38, 1, 0), alloy=((.14, .14, .147), .42, .8, 0), silver=((.42, .42, .44), .24, 1, 0), mirror=((.17, .185, .21), .06, 0, 0), reflector=((.42, .012, .014), .16, 0, 1), void=((.005, .005, .0055), .85, 0, 0), dark=((.010, .010, .011), .60, 0, 0), day=((.46, .46, .47), .22, 0, 1), low=((.10, .10, .11), .06, 0, 1), high=((.10, .10, .11), .06, 0, 1), band=((.13, .005, .005), .30, 0, 0), slat=((.13, .135, .145), .25, 0, 0), marker=((.10, .006, .006), .20, 0, 1))
AS = dict(bright='chrome', gloss='trim', steel='wheel', alloy='wheel', silver='trim', lining='interior', mirror='trim', reflector='trim', void='trim', dark='trim') # what the game takes them for (runtime/list.js ROLES); their colour and roughness stay their own
COVER, LOD = [.25, .08, .02, .004], [16, 55, 180, 1100]
class File:
    def __init__(s, by='dizytal-twin', licence='CC0-1.0'): s.J = dict(asset=dict(version='2.0', generator='goose made cars', copyright=f'{by}, {licence}'), scene=0, scenes=[dict(nodes=[])], nodes=[], materials=[], meshes=[], accessors=[], bufferViews=[], buffers=[], extensionsUsed=['MSFT_lod']); s.B = bytearray(); s.roles = {}
    def put(s, a, kind, target, bounds=False):
        a = np.ascontiguousarray(a); s.B.extend(b'\0' * (-len(s.B) % 4)); s.J['bufferViews'].append(dict(buffer=0, byteOffset=len(s.B), byteLength=a.nbytes, target=target)); s.B.extend(a.tobytes()); d = dict(bufferView=len(s.J['bufferViews']) - 1, componentType=5126 if a.dtype.kind == 'f' else 5125, count=a.size if kind == 'SCALAR' else len(a), type=kind)
        if bounds: d['min'], d['max'] = a.min(0).tolist(), a.max(0).tolist()
        s.J['accessors'].append(d); return len(s.J['accessors']) - 1
    def role(s, r, seam=False):
        """seam: its texture coordinates are not places in a picture but how far a point lies from the gaps drawn on it (sheet.py seamed)"""
        if (r, seam) not in s.roles: c, rough, metal, coat = ROLE[r]; s.roles[r, seam] = len(s.J['materials']); m = dict(name=r, pbrMetallicRoughness=dict(baseColorFactor=[*c, dict(glass=.6, clear=.05).get(AS.get(r, r), 1)], metallicFactor=metal, roughnessFactor=rough), extras=dict(role=AS.get(r, r), clearcoat=coat, **(dict(seam=True) if seam else {}), **(dict(paint='all') if r in ('paint', 'body') else dict(paint='far') if r == 'far' else {}))); m.update(dict(alphaMode='BLEND') if AS.get(r, r) in ('glass', 'clear') else {}); s.J['materials'].append(m)
        return s.roles[r, seam]
    def mesh(s, name, parts):
        """parts: one mesh for each; pieces: [[number of a piece (info.pieces), how many triangles]] in the order they lie in"""
        L = []
        for p in parts:
            A = dict(POSITION=s.put(p['P'].astype('f4'), 'VEC3', 34962, True), NORMAL=s.put(p['N'].astype('f4'), 'VEC3', 34962))
            for k, key, kind in (('far', '_FAR', 'VEC4'), ('size', '_SIZE', 'SCALAR'), ('tint', '_TINT', 'SCALAR'), ('col', 'COLOR_0', 'VEC3')):
                if p.get(k) is not None: A[key] = s.put(np.asarray(p[k]).astype('f4'), kind, 34962)
            if p.get('uv') is not None: A['TEXCOORD_0'] = s.put(p['uv'].astype('f4'), 'VEC2', 34962)
            L.append(dict(attributes=A, indices=s.put(p['F'].ravel().astype('u4'), 'SCALAR', 34963), material=s.role(p['role'], bool(p.get('seam'))), mode=4, **(dict(extras=dict(pieces=p['pieces'])) if p.get('pieces') else {})))
        s.J['meshes'].append(dict(name=name, primitives=L)); return len(s.J['meshes']) - 1
    def node(s, **k): s.J['nodes'].append(k); return len(s.J['nodes']) - 1
    def write(s, path):
        s.B.extend(b'\0' * (-len(s.B) % 4)); s.J['buffers'] = [dict(byteLength=len(s.B))]; j = json.dumps(s.J, separators=(',', ':'), ensure_ascii=False).encode(); j += b' ' * (-len(j) % 4); os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
        open(path, 'wb').write(struct.pack('<4sIIII', b'glTF', 2, 28 + len(j) + len(s.B), len(j), 0x4E4F534A) + j + struct.pack('<II', len(s.B), 0x004E4942) + bytes(s.B)); return os.path.getsize(path)
def told(path, info):
    """the measurements beside the car, written as sounds.mjs and shade.mjs write them too: 0 and not 0.0, lines as git keeps them. Else a car made anew looks changed all over"""
    plain = lambda v: {k: plain(q) for k, q in v.items()} if isinstance(v, dict) else [plain(q) for q in v] if isinstance(v, (list, tuple)) else int(v) if isinstance(v, float) and v.is_integer() else v
    with open(path, 'w', encoding='utf-8', newline='\n') as f: json.dump(plain(info), f, indent=1, ensure_ascii=False)
def save(path, name, levels, info, wheel=None, moving=(), by='dizytal-twin', licence='CC0-1.0'):
    """info: { size, wheels ... }: what stands in measurements.json of the cars brought in; it is written beside the file as well. wheel: levels of the wheel, x out of the car. moving: [{ name, at, rest (quaternion), axis, limits, levels: [parts] }]: doors, lids, steering wheel, in the frame of their hinge; and the cabin, which only the near levels have"""
    looks = wheel if isinstance(wheel, dict) else {None: wheel}; look = lambda w: w.get('look') or next(iter(looks)); w0 = info['wheels'][0] # wheels of several shapes: { name of the wheel it is made for: levels }
    f = File(by, licence); lods = [f.node(name=f'body.LOD{i}', mesh=f.mesh(f'body.LOD{i}', L)) for i, L in enumerate(levels) if i]; body = f.node(name='body', mesh=f.mesh('body.LOD0', levels[0]), **(dict(extensions=dict(MSFT_lod=dict(ids=lods)), extras=dict(MSFT_screencoverage=COVER)) if lods else {})); kids = [body]
    if wheel:
        made = {n: [f.mesh(('wheel' if len(looks) == 1 else n) + f'.LOD{i}', L) for i, L in enumerate(s)] for n, s in looks.items()}
        for w in info['wheels']: W = made[look(w)]; far = [f.node(name=f"{w['name']}.LOD{i}", mesh=m) for i, m in enumerate(W) if i]; kids.append(f.node(name=w['name'], translation=w['at'], **(dict(rotation=[0, 1, 0, 0]) if w.get('right') else {}), mesh=W[0], **(dict(extensions=dict(MSFT_lod=dict(ids=far))) if far else {}), extras=dict(MSFT_screencoverage=COVER[:len(W)], **{k: w[k] for k in ('radius', 'width', 'steer', 'drive') if k in w})))
    if moving and lods: none = f.node(name='none')
    for m in moving: far = [f.node(name=f"{m['name']}.LOD{i}", mesh=f.mesh(f"{m['name']}.LOD{i}", L)) for i, L in enumerate(m['levels']) if i]; kids.append(f.node(name=m['name'], translation=list(m['at']), **(dict(rotation=list(m['rest'])) if m.get('rest') else {}), mesh=f.mesh(m['name'] + '.LOD0', m['levels'][0]), **(dict(extensions=dict(MSFT_lod=dict(ids=far + [none] * (3 - len(far))))) if lods else {}), extras=dict(MSFT_screencoverage=COVER, **(dict(joint=dict(axis=m['axis'], limits=m.get('limits')) if m.get('axis') else {}) if m.get('axis') or m.get('joint') else {}))))
    n = lambda L: int(sum(len(p['F']) for p in L)); B = [n(L) + sum(n(m['levels'][i]) for m in moving if i < len(m['levels'])) for i, L in enumerate(levels)]; round_ = lambda i: sum(n(looks[look(w)][i]) for w in info['wheels']) if wheel and i < len(looks[look(w0)]) else 0; info = dict(info, triangles=dict(body=B, wheel=[n(L) for L in looks[look(w0)]] if wheel else [], **{f'lod{i}': b + round_(i) for i, b in enumerate(B)})); top = f.node(name=name, children=kids, extras=dict(kind=name, lod=LOD, vehicle=info)); f.J['scenes'][0]['nodes'] = [top]
    size = f.write(path); told(os.path.splitext(path)[0] + '.json', info); return dict(moving={m['name']: [n(L) for L in m['levels']] for m in moving}, bytes=size, **info['triangles'])
