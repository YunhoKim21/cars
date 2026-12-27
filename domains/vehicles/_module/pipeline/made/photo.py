"""A real car read from photographs, and our car held against them from the same place through the same lens. The photographs are only looked at: they stay under .cache/, never in cars/.
  python photo.py find <folder> "2021 Genesis G80" "Category:Genesis G80 (RG3)"     photographs with a free licence from Wikimedia Commons, 1920 px wide, list.txt with what each is and its address, sheet.png with all of them small
  python photo.py crop <photo> <out.png> x0 y0 x1 y1 [times=3]                      a part of it, larger, with a ruler in the pixels of the whole photograph: to read points from
  python photo.py solve <readings.json> [car=cars/<name>/<name>.json]               where each photograph was taken and where each place lies on the car -> solved.json beside it
  python photo.py beside <readings.json> <car.glb> <folder> [photo ...] [level=0]   photograph, our car, and the photograph with our car's lines over it, for each -> <folder>/<photo>.png
readings.json:
  { "places": { "lamp_out": [-0.45, 0.72, 0.80, 0.15], "badge": [-0.80, 0.80, 0, 0.1] },
    "photos": { "front": { "file": "w03.jpg", "from": [35, 7], "points": { "lamp_out.L": [812, 655], "lamp_out.R": [1290, 640], "badge": [1010, 700], "hubF.L": [640, 820] } } } }
  places  a rough place in metres (x back from the front axle, y up, z to the car's left) and how far off it may be. A place on one side is written once, for the left: .L and .R are its two pictures in the mirror. A place with z 0 has no ending
  from    where the camera stood, roughly: degrees round the car (0 in front, 90 on its left, 180 behind, 270 on its right) and metres
  lens    not needed: millimetres as on 35 mm film, where one knows them. What the camera wrote into the photograph `find` has kept in lens.json; it holds for a whole photograph only (4:3 or 3:2), so it is not taken for any other. "lens": 0 where a photograph was cut to that shape all the same
  car=    knows hubF hubR (the middle of the wheel as one sees it) and groundF groundR (where the tyre stands) from the measurements of the car
Six points and more in each photograph, not all on one side of the car; the same places in as many photographs as possible, a picture straight from the side among them: from one alone, near and wide cannot be told from far and narrow. Whole photographs are best (4:3 or 3:2): in one that was cut the middle is not the middle of the lens, and the car comes out a few pixels beside itself.
numpy, scipy and pillow."""
import json
import sys
from pathlib import Path
import numpy as np

SEES = .0015  # how exactly a point is read, as a share of the width of the photograph


def turned(v):
    a = np.linalg.norm(v)
    if a < 1e-12: return np.eye(3)
    k = np.asarray(v) / a; K = np.array([[0, -k[2], k[1]], [k[2], 0, -k[0]], [-k[1], k[0], 0]]); return np.eye(3) + np.sin(a) * K + (1 - np.cos(a)) * K @ K


def facing(eye, at):
    """rows: to the right, down, ahead, as in a photograph"""
    f = np.asarray(at, float) - eye; f /= np.linalg.norm(f); r = np.cross(f, [0, 1, 0]); r /= np.linalg.norm(r); return np.array([r, np.cross(f, r), f])


def project(cam, X, W, H):
    q = (X - cam['eye']) @ np.asarray(cam['R']).T; z = np.where(q[:, 2] > .05, q[:, 2], .05); return np.c_[W / 2 + cam['f'] * q[:, 0] / z, H / 2 + cam['f'] * q[:, 1] / z]


def known(path):
    """the places every car has, from its measurements"""
    info = json.loads(Path(path).read_text(encoding='utf-8')); at = {w['name']: w for w in info['wheels']}; front, back = [max((w for w in info['wheels'] if w['at'][0] > 0), key=lambda w: s * w['at'][2]) for s in (1, -1)]; mid = front['at'][2]; out = {}
    for n, w in (('F', front), ('R', back)): x, y, z = mid - w['at'][2], w['at'][1], w['at'][0]; out['hub' + n] = [x, y, z + .35 * w['width'], .03]; out['ground' + n] = [x, 0, z, .04]
    return out


def solve(readings, car=None, say=print):
    """{ cams: { photo: { eye, R, f, w, h } }, places: { name: [x, y, z, unsure] } }"""
    from PIL import Image
    from scipy.optimize import least_squares
    J = json.loads(Path(readings).read_text(encoding='utf-8')); here = Path(readings).parent; rough = {**(known(car) if car else {}), **J.get('places', {})}; names = sorted({p.split('.')[0] for q in J['photos'].values() for p in q['points']}); lack = [n for n in names if n not in rough]
    if lack: raise SystemExit(f'no rough place is given for: {", ".join(lack)}')
    X0 = np.array([rough[n][:3] for n in names], float); tol = np.array([rough[n][3] if len(rough[n]) > 3 else .1 for n in names], float); middle = X0[:, 2] == 0; photos = []
    for k, q in J['photos'].items():
        W, H = Image.open(here / q['file']).size; P = list(q['points'].items()); i = np.array([names.index(p.split('.')[0]) for p, _ in P]); s = np.array([-1 if p.endswith('.R') else 1 for p, _ in P])
        if len(P) < 6: say(f'{k}: only {len(P)} points; six are the least, ten are good')
        photos.append(dict(name=k, W=W, H=H, i=i, s=s, px=np.array([v for _, v in P], float), points=[p for p, _ in P], frm=q['from']))
    kept = here / 'lens.json'; kept = json.loads(kept.read_text(encoding='utf-8')) if kept.exists() else {}
    for q in photos:
        j = J['photos'][q['name']]; a = max(q['W'], q['H']) / min(q['W'], q['H']); mm = j.get('lens', kept.get(j['file'], 0) if min(abs(a - 4 / 3), abs(a - 1.5)) < .015 else 0); q['f0'], q['sure'] = (mm / 43.27 * np.hypot(q['W'], q['H']), .02) if mm else (1.3 * q['W'], 1.5)
    seen = lambda q, X: X[q['i']] * np.c_[np.ones((len(q['i']), 2)), q['s']]
    def camera(v, base): return dict(eye=v[3:6], R=turned(v[:3]) @ base, f=np.exp(v[6]))
    def off(q, v, X): return ((project(camera(v, q['base']), seen(q, X), q['W'], q['H']) - q['px']) / (SEES * q['W'])).ravel()
    lens = lambda q, v: [(v[6] - np.log(q['f0'])) / q['sure']]  # the one the camera said, else some lens a photographer has: that only decides where the points do not
    for q in photos:  # each by itself first, against the rough places, from several distances
        a, d = np.radians(q['frm'][0]), q['frm'][1]; mid = seen(q, X0).mean(0); best = None
        for far in (.6, 1, 1.7, 3):
            eye = np.array([1.4 - np.cos(a) * d * far, 1.4, np.sin(a) * d * far]); base = facing(eye, mid); cam = dict(eye=eye, R=base, f=1.); p = project({**cam, 'f': 1.}, seen(q, X0), 0, 0); f = np.ptp(q['px'], 0).max() / max(np.ptp(p, 0).max(), 1e-6); q['base'] = base
            r = least_squares(lambda v: np.r_[off(q, v, X0) / 8, lens(q, v)], np.r_[0, 0, 0, eye, np.log(f)], loss='soft_l1', x_scale=np.r_[.1, .1, .1, 1, 1, 1, .3], max_nfev=200)
            if best is None or r.cost < best[0]: best = (r.cost, r.x, base)
        _, q['v'], q['base'] = best
    n = len(photos); start = np.concatenate([q['v'] for q in photos] + [X0.ravel()])
    def all_(v):
        X = v[7 * n:].reshape(-1, 3); return np.concatenate([off(q, v[7 * k:7 * k + 7], X) for k, q in enumerate(photos)] + [((X - X0) / tol[:, None] * np.c_[np.ones((len(X), 2)), np.where(middle, 100, 1)]).ravel()] + [lens(q, v[7 * k:7 * k + 7]) for k, q in enumerate(photos)])
    r = least_squares(all_, start, loss='soft_l1', x_scale=np.r_[np.tile([.1, .1, .1, 1, 1, 1, .3], n), np.full(3 * len(names), .1)], max_nfev=400); X = r.x[7 * n:].reshape(-1, 3); unsure = np.sqrt(np.maximum(np.diag(np.linalg.pinv(r.jac.T @ r.jac)), 0))[7 * n:].reshape(-1, 3); cams = {}
    for k, q in enumerate(photos):
        c = camera(r.x[7 * k:7 * k + 7], q['base']); d = np.hypot(*(project(c, seen(q, X), q['W'], q['H']) - q['px']).T); cams[q['name']] = dict(eye=c['eye'].tolist(), R=c['R'].tolist(), f=float(c['f']), w=q['W'], h=q['H']); bad = np.argsort(-d)[:3]
        say(f"{q['name']}: off by {np.sqrt((d ** 2).mean()):.1f} px of {q['W']} (0.3 % of the width is good, 1 % means a wrong point). Camera at {np.round(c['eye'], 2).tolist()}, lens {36 * c['f'] / q['W']:.0f} mm. Worst: " + ', '.join(f"{q['points'][i]} {d[i]:.0f}" for i in bad))
    times = [len({(q['name'], s) for q in photos for i, s in zip(q['i'], q['s']) if i == k}) for k in range(len(names))]; say('place             x      y      z     unsure (mm)   seen, the mirror counted')
    for k, m in enumerate(names): say(f'{m:14s} {X[k, 0]:6.3f} {X[k, 1]:6.3f} {X[k, 2]:6.3f}   {np.linalg.norm(unsure[k]) * 1000:5.0f}         {times[k]}' + ('   once only: how deep it lies is still your rough guess' if times[k] < 2 and tol[k] > .05 else ''))
    out = dict(cams=cams, places={m: [*np.round(X[k], 4).tolist(), round(float(np.linalg.norm(unsure[k])), 4)] for k, m in enumerate(names)}); (here / 'solved.json').write_text(json.dumps(out, indent=1), encoding='utf-8'); return out


def beside(readings, glb, folder, only=(), level=0, wide=900, say=print):
    from PIL import Image
    sys.path.insert(0, str(Path(__file__).parent)); import look
    here = Path(readings).parent; J = json.loads(Path(readings).read_text(encoding='utf-8')); S = json.loads((here / 'solved.json').read_text(encoding='utf-8')); Path(folder).mkdir(parents=True, exist_ok=True); P, N, F, C, made = look.opened(glb, level, 0.); rng = np.random.default_rng(3); parts = np.zeros((len(F), 3))
    for *_, a, b in made: parts[a:b] = rng.uniform(.15, 1, 3)
    for k, c in S['cams'].items():
        if only and k not in only: continue
        W, H = c['w'], c['h']; p = project(c, P, W, H); lo, hi = p.min(0), p.max(0); m = .04 * (hi - lo).max(); x0, y0, x1, y1 = [int(v) for v in (max(0, lo[0] - m), max(0, lo[1] - m), min(W, hi[0] + m), min(H, hi[1] + m))]
        if x1 - x0 < 40 or y1 - y0 < 40: say(f'{k}: the car is not in this picture'); continue
        s = wide / (x1 - x0); size = (round(W * s), round(H * s)); box = [round(v * s) for v in (x0, y0, x1, y1)]; lens = (np.array(c['R']), c['eye'], c['f'], W, H); shot = lambda tint: look.shoot(F, P, (0, 0, 0), (1, 0, 0), size=size, N=N, lens=lens, tint=tint, over=1 if max(size) > 3000 else 2).crop(box)
        photo = Image.open(here / J['photos'][k]['file']).convert('RGB').resize(size, Image.LANCZOS).crop(box); ours = shot(C); a = np.asarray(shot(parts), float); g = np.zeros(a.shape[:2]); g[:, 1:] = np.abs(np.diff(a, axis=1)).max(2); g[1:] = np.maximum(g[1:], np.abs(np.diff(a, axis=0)).max(2)); b = np.asarray(photo).copy(); b[g > 34] = [255, 40, 40]
        out = Image.new('RGB', (box[2] - box[0], 3 * (box[3] - box[1]))); [out.paste(im, (0, i * (box[3] - box[1]))) for i, im in enumerate((photo, ours, Image.fromarray(b)))]; f = Path(folder) / f'{k}.png'; out.save(f); say(f)


def find(folder, asked, most=40, say=print):
    import time
    import urllib.parse
    import urllib.request
    head = {'User-Agent': 'car-reference-viewer/1.0'}; d = Path(folder); d.mkdir(parents=True, exist_ok=True); titles = []
    def get(url): return urllib.request.urlopen(urllib.request.Request(url, headers=head), timeout=25).read()
    def ask(**q):
        for _ in range(4):
            try:
                r = json.loads(get('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({**q, 'format': 'json'})))
                if 'error' not in r: return r.get('query', {})
            except OSError as e: say('again in a moment:', e)
            time.sleep(5)
        return {}
    for q in asked:
        R = ask(action='query', list='categorymembers', cmtitle=q, cmtype='file', cmlimit=most).get('categorymembers', []) if q.startswith('Category:') else ask(action='query', list='search', srsearch=q, srnamespace=6, srlimit=most).get('search', []); titles += [r['title'] for r in R if r['title'].lower().endswith(('.jpg', '.jpeg', '.png')) and r['title'] not in titles]
    n = len(list(d.glob('w*.jpg'))); kept = d / 'lens.json'; mm = json.loads(kept.read_text(encoding='utf-8')) if kept.exists() else {}
    with open(d / 'list.txt', 'a', encoding='utf-8') as L:
        for k in range(0, len(titles[:most]), 20):
            for p in ask(action='query', titles='|'.join(titles[:most][k:k + 20]), prop='imageinfo', iiprop='url|size|extmetadata|commonmetadata', iiurlwidth=1920).get('pages', {}).values():
                if 'imageinfo' not in p: continue
                i = p['imageinfo'][0]
                try: b = get(i.get('thumburl') or i['url'])
                except OSError: continue
                n += 1; (d / f'w{n:02d}.jpg').write_bytes(b); v = {x['name']: x['value'] for x in i.get('commonmetadata') or []}.get('FocalLengthIn35mmFilm')
                if str(v or '').isdigit() and int(v): mm[f'w{n:02d}.jpg'] = int(v)
                t = f"w{n:02d}.jpg | {p['title']} | {i['width']}x{i['height']} | {str(mm.get(f'w{n:02d}.jpg', '?'))} mm | {i['extmetadata'].get('LicenseShortName', {}).get('value')} | {i['descriptionurl']}"; say(t); L.write(t + '\n'); time.sleep(.5)
    kept.write_text(json.dumps(mm, indent=1), encoding='utf-8')
    if n: sheet(d)
    else: say('nothing found: try the English name with the year, or the category of the car ("Category:Hyundai Grandeur (GN7)")')


def sheet(folder, wide=300, across=6):
    """every photograph of the folder small on one picture, with its file name"""
    from PIL import Image, ImageDraw
    F = sorted(Path(folder).glob('w*.jpg')); high = wide * 3 // 4; out = Image.new('RGB', (wide * across, high * -(-len(F) // across)), (40, 40, 40)); d = ImageDraw.Draw(out)
    for i, f in enumerate(F): im = Image.open(f).convert('RGB'); im.thumbnail((wide - 4, high - 4)); at = (i % across * wide, i // across * high); out.paste(im, at); d.rectangle([at[0], at[1], at[0] + 26, at[1] + 12], fill=(0, 0, 0)); d.text((at[0] + 3, at[1] + 1), f.stem, fill=(255, 230, 0))
    out.save(Path(folder) / 'sheet.png')


def crop(photo, out, box, times=3.):
    from PIL import Image, ImageDraw
    im = Image.open(photo).convert('RGB').crop(box); im = im.resize((round(im.width * times), round(im.height * times)), Image.LANCZOS); d = ImageDraw.Draw(im); step = next(s for s in (5, 10, 20, 50, 100, 200, 500) if s * times >= 60)
    for v in range(-(-box[0] // step) * step, box[2], step): x = (v - box[0]) * times; d.line([(x, 0), (x, im.height)], fill=(255, 230, 0) if v % (5 * step) == 0 else (120, 120, 60)); d.text((x + 2, 1), str(v), fill=(255, 0, 0))
    for v in range(-(-box[1] // step) * step, box[3], step): y = (v - box[1]) * times; d.line([(0, y), (im.width, y)], fill=(255, 230, 0) if v % (5 * step) == 0 else (120, 120, 60)); d.text((1, y + 1), str(v), fill=(255, 0, 0))
    im.save(out)


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); A = [a for a in sys.argv[2:] if '=' not in a]; K = dict(a.split('=', 1) for a in sys.argv[2:] if '=' in a); what = sys.argv[1] if len(sys.argv) > 1 else ''
    if what == 'find' and len(A) > 1: find(A[0], A[1:])
    elif what == 'crop' and len(A) == 6: crop(A[0], A[1], [int(float(v)) for v in A[2:]], float(K.get('times', 3)))
    elif what == 'solve' and A: solve(A[0], K.get('car'))
    elif what == 'beside' and len(A) > 2: beside(A[0], A[1], A[2], A[3:], int(K.get('level', 0)))
    else: print(__doc__)
