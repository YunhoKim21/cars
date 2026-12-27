// Two-coloured cars and words on them, cut into the paint itself: nothing lies on anything, so nothing can flicker, and what is on a door opens with it. Used by import.mjs (import.livery).
//   livery(parts, { line, words, marks, colour }) -> parts       parts as in import.mjs, in the car's frame (left +x, up +y, forward +z; metres)
//     line: [[z, y] ...] from the rear to the front: the paint below it gets the role livery (ROLE in import.mjs), above it stays paint, in the colour of the car. Without one all of it stays paint
//     words: [{ rows: ['CAMPUS', ...], part: 'door_F', z, y, high, pen }]     written on that part of both sides in the other of the two colours; z, y: the middle of all rows; high: of a letter; pen: width of a stroke
//     marks: [{ outlines: [[[u, v] ...] ...], part, z, y, high }]     a badge on that part of both sides, in a box one high round 0, 0 (u towards the front, v up): each outline in turn changes what lies in it to the other colour
//   cutOff(livery, triangles) -> what does not lie whole on its part (test/contract/check.mjs, import.mjs)
//     colour: [r, g, b], linear, of the livery where it is not the blue of ROLE (import.mjs reads it). It stays what it is on a car of any colour; the blue is multiplied by the colour of the car, so it is for white cars
import { cut, inside } from './panels.mjs';

/** the strokes of a letter in a box one high, as lines from point to point; and its width */
const LETTERS = {
  A: [.74, [[.04, 0], [.37, 1], [.7, 0]], [[.17, .3], [.57, .3]]], C: [.66, [[.64, .84], [.5, 1], [.2, 1], [.04, .82], [.04, .18], [.2, 0], [.5, 0], [.64, .16]]], E: [.56, [[.54, 1], [.04, 1], [.04, 0], [.54, 0]], [[.04, .52], [.46, .52]]],
  G: [.7, [[.64, .84], [.5, 1], [.2, 1], [.04, .82], [.04, .18], [.2, 0], [.5, 0], [.66, .18], [.66, .46], [.4, .46]]], I: [.1, [[.05, 0], [.05, 1]]], L: [.54, [[.04, 1], [.04, 0], [.52, 0]]], M: [.84, [[.04, 0], [.04, 1], [.42, .3], [.8, 1], [.8, 0]]], O: [.7, [[.2, 1], [.5, 1], [.66, .82], [.66, .18], [.5, 0], [.2, 0], [.04, .18], [.04, .82], [.2, 1]]],
  P: [.64, [[.04, 0], [.04, 1], [.46, 1], [.6, .88], [.6, .58], [.46, .46], [.04, .46]]], S: [.64, [[.6, .84], [.48, 1], [.18, 1], [.04, .86], [.04, .66], [.18, .54], [.46, .48], [.6, .36], [.6, .14], [.46, 0], [.16, 0], [.04, .16]]],
  U: [.7, [[.04, 1], [.04, .18], [.2, 0], [.5, 0], [.66, .18], [.66, 1]]],
};
/** the outlines of a word round 0, 0, read from left to right: one closed outline a stroke, each half a pen longer at its ends so that corners are filled */
export function outlines(word, high, pen, gap = high * .24) {
  const L = [...word].map(c => { if (!LETTERS[c]) throw Error('no letter ' + c); return LETTERS[c]; }), wide = L.reduce((s, [w]) => s + w * high + gap, -gap), out = []; let at = -wide / 2;
  for (const [w, ...lines] of L) {
    for (const line of lines) for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]].map(([x, y]) => [at + x * high, (y - .5) * (high - pen)]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l * pen / 2, (b[1] - a[1]) / l * pen / 2];
      out.push([[a[0] - u[0] + u[1], a[1] - u[1] - u[0]], [b[0] + u[0] + u[1], b[1] + u[1] - u[0]], [b[0] + u[0] - u[1], b[1] + u[1] + u[0]], [a[0] - u[0] - u[1], a[1] - u[1] + u[0]]]);
    }
    at += w * high + gap;
  }
  return out;
}
export function livery(parts, { line = null, words = [], marks = [] }) {
  const under = line && [[-99, -9], [99, -9], [99, line.at(-1)[1]], ...[...line].reverse(), [-99, line[0][1]]], out = [];
  for (const p of parts) {
    if (p.role !== 'paint') { out.push(p); continue; }
    const other = { livery: { role: 'paint', mat: p.mat }, paint: { role: 'livery', mat: -1 } }, turned = q => ({ ...q, ...other[q.role], uv: null }), { within, rest } = under ? cut(p, under, q => [q[2], q[1]], () => true) : { rest: p }; let skin = [rest, within && turned(within)].filter(Boolean);
    /** of the pieces L: what lies outside of the outline O, and what lies in it, in the other of the two colours */ const takes = (L, O, s, flat) => { const left = [], in_ = []; for (const q of L) { const c = cut(q, O, flat, r => r[0] * s > .4); if (c.rest) left.push(c.rest); if (c.within) in_.push(turned(c.within)); } return [left, in_]; };
    for (const s of [1, -1]) { const mine = w => p.part === w.part + (s > 0 ? 'L' : 'R');
      for (const w of words.filter(mine)) { let left = skin; const done = [], pitch = w.high * 1.45; // the strokes of a letter lie on each other at its corners: what one has turned the next leaves alone
        w.rows.forEach((row, i) => { const y = w.y + ((w.rows.length - 1) / 2 - i) * pitch; for (const O of outlines(row, w.high, w.pen)) { const [rest, in_] = takes(left, O.map(([u, v]) => [u, v + y]), s, q => [(w.z - q[2]) * s, q[1]]); /* from the left the front of the car is on the left */ left = rest; done.push(...in_); } }); skin = [...left, ...done]; }
      for (const m of marks.filter(mine)) for (const O of m.outlines) skin = takes(skin, O.map(([u, v]) => [u * m.high, m.y + v * m.high]), s, q => [q[2] - m.z, q[1]]).flat();
    }
    out.push(...skin);
  }
  return out;
}
/** What is written on a finished car and does not lie whole on the paint of its part, seen from the side: a letter that a wheel arch or the gap of a door cuts off (the first van of the squad lost an E and a G so).
 *  triangles(part): the painted faces of that part of the finest level, [{ p: [a, b, c], n }] in the car's frame. -> [{ what, part, lost }]   lost: the share of it that has no paint under it, counted every D metres */
export function cutOff({ words = [], marks = [] }, triangles, D = .003, FEW = .01) {
  const all = [...words.map(w => ({ what: w.rows.join(' '), on: w.part, u: s => q => (w.z - q.z) * s, v: w.y, O: w.rows.flatMap((row, i) => outlines(row, w.high, w.pen).map(o => o.map(([u, v]) => [u, v + ((w.rows.length - 1) / 2 - i) * w.high * 1.45]))) })),
    ...marks.map(m => ({ what: '표지', on: m.part, u: () => q => q.z - m.z, v: m.y, O: m.outlines.map(o => o.map(([u, v]) => [u * m.high, v * m.high])) }))], out = [];
  for (const { what, on, u, v, O } of all) { const [us, vs] = [0, 1].map(k => O.flat().map(q => q[k])), [u0, v0] = [Math.min(...us), Math.min(...vs)], W = Math.ceil((Math.max(...us) - u0) / D), H = Math.ceil((Math.max(...vs) - v0) / D), at = (i, j) => [u0 + (i + .5) * D, v0 + (j + .5) * D];
    for (const s of [1, -1]) { const part = on + (s > 0 ? 'L' : 'R'), has = new Uint8Array(W * H); let all = 0, bare = 0;
      for (const { p, n } of triangles(part)) { if (n.x * s < .3) continue; const T = p.map(q => [u(s)(q), q.y - v]), span = (k, o, N) => [Math.max(0, Math.floor((Math.min(T[0][k], T[1][k], T[2][k]) - o) / D - .5)), Math.min(N - 1, Math.ceil((Math.max(T[0][k], T[1][k], T[2][k]) - o) / D))], [i0, i1] = span(0, u0, W), [j0, j1] = span(1, v0, H);
        for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) if (inside(T, ...at(i, j))) has[j * W + i] = 1; }
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (O.some(o => inside(o, ...at(i, j)))) { all++; if (!has[j * W + i]) bare++; }
      if (bare > all * FEW) out.push({ what, part, lost: bare / all }); } }
  return out;
}
/** the painted faces cutOff() asks for, of a file as coplanar.mjs reads it */ export const paintOf = triangles => part => triangles(part).filter(t => t.role === 'paint' || t.role === 'livery');
