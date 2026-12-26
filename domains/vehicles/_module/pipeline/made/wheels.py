"""A wheel for the cars we make: tyre, rim, spokes, hub, brake disc. wheel(spec, step) -> parts [{ role, P, N, F }] in the frame of the wheel: x out of the car, y up, z forward, origin in the middle of the tyre.
The design is our own (no maker's wheel): five broad spokes that lean a little and part into two on their way to the rim, bright cut faces with a dark bevel beside them, dark flanks. Levels are the same curves with fewer steps."""
import numpy as np
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-12)
smooth = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1))
MIDDLE = dict(radius=.341, width=.235, rim=.2413, pairs=5, lean=.10, spread=.225, face=.084, hub=.056, disc=.170)
def sheet(role, G, close=False, name='', out=None):
    """a grid of points as a smooth sheet; close: the first row follows the last; out: a function of the points that says which way is outside"""
    G = np.asarray(G, float); n, m = G.shape[:2]; a = (np.roll(G, -1, 0) - np.roll(G, 1, 0)) if close else np.gradient(G, axis=0); N = unit(np.cross(a, np.gradient(G, axis=1))); I = np.arange(n * m).reshape(n, m); J = np.roll(I, -1, 0) if close else I[1:]; I = I if close else I[:-1]; A, B, C, D = I[:, :-1].ravel(), J[:, :-1].ravel(), J[:, 1:].ravel(), I[:, 1:].ravel(); F = np.concatenate([np.stack([A, B, C], 1), np.stack([A, C, D], 1)]); P, N = G.reshape(-1, 3), N.reshape(-1, 3)
    if out is not None and (N * out(P)).sum() < 0: N, F = -N, F[:, ::-1]
    area = np.linalg.norm(np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]), axis=1); return dict(role=role, P=P, N=N, F=F[area > 1e-12], name=name)
def turned(role, X, R, n, out, name=''):
    """a section (x, r) turned round the axle"""
    t = np.arange(n) * 2 * np.pi / n; X, R = np.asarray(X, float), np.asarray(R, float); return sheet(role, np.stack([np.broadcast_to(X, (n, len(X))), R * np.sin(t)[:, None], R * np.cos(t)[:, None]], -1), True, name, out)
def tyre(s, n, fine):
    """section from the outer bead over the tread to the inner one; the grooves only near"""
    R, r, w = s['radius'], s['rim'], s['width'] / 2; h = R - r; side = [(w - .013, r + .001), (w - .007, r + .006), (w - .006, r + .013), (w - .002, r + .020), (w + .0005, r + .034), (w + .001, r + h * .48), (w - .002, r + h * .68), (w - .008, r + h * .84), (w - .017, R - .0085), (w - .027, R - .0035)] if fine > 1 else [(w - .012, r + .001), (w - .004, r + .014), (w + .001, r + h * .48), (w - .008, r + h * .84), (w - .025, R - .004)] if fine else [(w - .012, r), (w, r + h * .5), (w - .02, R - .004)]
    top = []
    if fine > 1:
        for c in (.062, .0215): top += [(c + .0055, R - .0004), (c + .0045, R - .0068), (c - .0045, R - .0068), (c - .0055, R - .0002)]
    elif fine: top = [(.045, R), ]
    half = side + top; back = half if fine > 1 else [side[0], *side[-2:]] # the inner side is never looked at from near
    P = np.array(half + [(-x, y) for x, y in back[::-1]]); parts = [turned('tyre', P[:, 0], P[:, 1], n, lambda q: q * [0, 1, 1] + q * [.6, 0, 0], 'tyre')]; return parts
def rim(s, n, fine):
    r, w, f = s['rim'], s['width'] / 2, s['face']; out = lambda q: np.array([1., 0, 0]); inward = lambda q: -q * [0, 1, 1]
    lip = [(w - .016, r + .004), (w - .0125, r + .0045), (w - .0105, r + .002), (w - .0115, r - .003), (w - .0145, r - .008), (w - .019, r - .0105)] if fine > 1 else [(w - .016, r + .004), (w - .0105, r + .001), (w - .019, r - .0105)][not fine:]
    barrel = [(w - .019, r - .0105), (w - .045, r - .016), (w - .075, r - .026), (0, r - .030), (-w + .04, r - .020), (-w + .012, r - .006)] if fine > 1 else [(w - .019, r - .0105), (.02, r - .029), (-w + .012, r - .006)][:2 + fine] # what is behind the back of the far wheel nobody sees
    L = np.array(lip); B = np.array(barrel); return [turned('rim', L[:, 0], L[:, 1], n, lambda q: q * [0, -.4, -.4] + [1, 0, 0], 'lip'), turned('gloss', B[:, 0], B[:, 1], n, inward, 'barrel')]
def spokes(s, fine):
    """each spoke is a bar whose middle line leans; its face is cut bright, its flanks and back are dark"""
    r1, r0, f = s['rim'] - .0088, s['hub'] * .72, s['face']; k = (12, 7, 3)[2 - fine]; t = np.linspace(0, 1, k); rad = r0 + (r1 - r0) * t; parts = []; P = s['pairs']
    x = f - .030 + .030 * smooth(t * 1.15) + (s['width'] / 2 - .0205 - f) * smooth((t - .72) / .28) # the face comes forward from the hub and runs out into the rim
    fork = .30 + .70 * smooth((t - .10) / .85); wide = .0088 + .0036 * smooth(t / .9) + .0060 * smooth((t - .84) / .16); deep = .046 - .016 * t; bevel = .0034 # deep: a cast spoke is as deep as it is wide, or it cannot carry a car
    for i in range(P):
        for side in (-1, 1):
            a = 2 * np.pi * i / P + side * s['spread'] * fork + s['lean'] * (t ** 1.3); dr = np.stack([np.sin(a), np.cos(a)], 1); mid = dr * rad[:, None]; along = unit(np.gradient(mid, axis=0)); cross = np.stack([along[:, 1], -along[:, 0]], 1); at = lambda u, back: np.concatenate([(x - back)[:, None], mid + cross * u[:, None]], 1)
            top = [at(wide * q, np.zeros(k)) for q in (np.linspace(-1, 1, 3) if fine > 1 else (-1, 1))]; c = at(0 * wide, 0 * wide); O = lambda q: np.array([1., 0, 0]); parts.append(sheet('rim', np.stack(top, 1), name='spoke', out=O))
            for q in (-1, 1):
                n = np.zeros((k, 3)); n[:, 1:] = cross * q; flank = [at(wide * q, 0 * t), at(wide * q + q * bevel * .75, np.full(k, bevel)), at(wide * q + q * bevel, np.full(k, bevel * 2.6)), at(wide * q * .80, deep)] if fine > 1 else [at(wide * q, 0 * t), at(wide * q * .80, deep)]; parts.append(sheet('gloss', np.stack(flank, 1), name='flank', out=lambda p, n=n, m=len(flank): np.repeat(n, m, 0)))
    return parts
def hub(s, n, fine):
    f, r = s['face'], s['hub']; out = lambda q: q * [0, .5, .5] + [.05, 0, 0]
    if not fine: return [turned('wheel', [f - .026, f - .031, f - .060], [.0002, r, r + .003], n, out, 'hub')]
    cap = [(f - .024, .0002), (f - .0245, .020), (f - .0255, .0285), (f - .028, .0305), (f - .034, .0312)]; seat = [(f - .034, .0312), (f - .033, .036), (f - .0315, r - .012), (f - .031, r - .002), (f - .035, r + .003), (f - .070, r + .004)]
    parts = [turned('gloss', *np.array(cap).T, n, out, 'cap'), turned('wheel', *np.array(seat).T, n, out, 'hub')]
    if fine > 1:
        for i in range(5): # five nuts, each in its hole
            a = 2 * np.pi * (i + .5) / 5; c = np.array([0, np.sin(a), np.cos(a)]) * .0455; [parts.append(dict(p, P=p['P'] + c)) for p in (turned('gloss', [f - .0312, f - .0318, f - .046], [.0112, .0098, .0092], 14, lambda q: -q * [0, 1, 1] + [1e-3, 0, 0], 'hole'), turned('chrome', [f - .0345, f - .0350, f - .046], [.0001, .0066, .0072], 6, out, 'nut'))]
    return parts
def brake(s, n, fine):
    R = s['disc']; out = lambda q: np.array([1., 0, 0]); rows = [(.030, .078), (.030, R - .002), (.0285, R), (.004, R)]; P = np.array(rows); bell = np.array([(.046, .050), (.044, .070), (.030, .078)]); return [turned('steel', P[:, 0], P[:, 1], n, lambda q: q * [0, .2, .2] + [1, 0, 0], 'disc'), turned('wheel', bell[:, 0], bell[:, 1], n, out, 'bell')]
def wheel(s=MIDDLE, level=0):
    """level 0: seen from beside the car; 1, 2: the two of the game (LOD0, LOD1); 3: a part of the body of LOD2"""
    if level == 3: R, r, w, f = s['radius'], s['rim'], s['width'] / 2, s['face']; return [turned('tyre', [w - .02, w, w - .03, -w + .03], [r, r + (R - r) * .5, R, R], 12, lambda q: q * [.6, 1, 1], 'tyre'), turned('alloy', [f - .03, w - .02], [.0002, r], 12, lambda q: np.array([1., 0, 0]), 'rim')]
    # corners of the outline: one of 40 leaves the circle by 1.1 mm, a quarter of a pixel at 5 m
    fine = (2, 1, 0)[level]; n = (56, 40, 22)[level]; parts = tyre(s, n, fine) + rim(s, n, fine) + spokes(s, fine) + (hub(s, (24, 9, 8)[level], fine) if fine else hub(s, 8, 0)); parts += brake(s, (28, 11, 0)[level], fine) if fine else [turned('liner', [.02, .02], [.0002, s['rim'] - .02], 12, lambda q: np.array([1., 0, 0]), 'back')]; return parts
