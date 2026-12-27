// Doors for models whose body is one sheet: cut it along the seams that are drawn on it, and give the sheets a thickness. Used by import.mjs (import.doors.<row>.cut, .liner; import.pillar, import.bay).
// A part here is { pos, nor, uv, idx, ... } as in import.mjs (nor and uv may be null). Lengths in metres.
const at = (a, n, i) => Array.from(a.subarray(i * n, i * n + n)), mix = (a, b, t) => a.map((x, k) => x + (b[k] - x) * t);
const unit = n => { const l = Math.hypot(...n) || 1; return n.map(x => x / l); };
const key = p => p.map(x => Math.round(x * 5e3)).join();
export const inside = (O, u, v) => { let c = false; for (let i = 0, j = O.length - 1; i < O.length; j = i++) { const [a, b] = O[i], [d, e] = O[j]; if (b > v !== e > v && u < (d - a) * (v - b) / (e - b) + a) c = !c; } return c; };
const soup = p => { const T = []; for (let t = 0; t < p.idx.length; t += 3) T.push([0, 1, 2].map(k => { const i = p.idx[t + k]; return { p: at(p.pos, 3, i), n: p.nor && at(p.nor, 3, i), u: p.uv && at(p.uv, 2, i) }; })); return T; };
const part = (p, T) => { const pos = [], nor = [], uv = [], idx = []; for (const t of T) for (const v of t) { idx.push(idx.length); pos.push(...v.p); if (p.nor) nor.push(...v.n); if (p.uv) uv.push(...v.u); } return { ...p, pos: Float32Array.from(pos), nor: p.nor ? Float32Array.from(nor) : null, uv: p.uv ? Float32Array.from(uv) : null, idx: Uint32Array.from(idx) }; };

/** p cut along the closed outline O [[u, v], ...] seen flat: flat(position) -> [u, v]. Only triangles for which ours(middle) holds are touched.
 *  Triangles that a stretch of the outline crosses are split along it. Returns { within, rest, rim }: rim: the cut edges of the rest, [[a, b], ...] */
export function cut(p, O, flat, ours) {
  const inn = [], out = []; for (let t of soup(p)) { const mid = [0, 1, 2].map(k => (t[0].p[k] + t[1].p[k] + t[2].p[k]) / 3); if (!ours(mid)) { out.push(t); continue; } let L = [t];
    for (let i = 0; i < O.length; i++) { const A = O[i], B = O[(i + 1) % O.length], ex = B[0] - A[0], ey = B[1] - A[1], l = Math.hypot(ex, ey); if (l < 1e-6) continue; const next = [];
      for (const q of L) { const F = q.map(v => flat(v.p)), D = F.map(([u, v]) => ((u - A[0]) * ey - (v - A[1]) * ex) / l), S = F.map(([u, v]) => ((u - A[0]) * ex + (v - A[1]) * ey) / l); const side = D.map(d => Math.abs(d) < 1e-5 ? 0 : Math.sign(d)); if (!(side.includes(1) && side.includes(-1))) { next.push(q); continue; }
        const X = []; for (let k = 0; k < 3; k++) { const m = (k + 1) % 3; if (side[k] * side[m] < 0) X.push(S[k] + (S[m] - S[k]) * D[k] / (D[k] - D[m])); else if (!side[k]) X.push(S[k]); } if (Math.max(...X) < 0 || Math.min(...X) > l) { next.push(q); continue; } // the line crosses, the stretch does not
        const halves = [[], []]; for (let k = 0; k < 3; k++) { const m = (k + 1) % 3; if (side[k] >= 0) halves[0].push(q[k]); if (side[k] <= 0) halves[1].push(q[k]); if (side[k] * side[m] < 0) { const s = D[k] / (D[k] - D[m]), v = { p: mix(q[k].p, q[m].p, s), n: q[k].n && unit(mix(q[k].n, q[m].n, s)), u: q[k].u && mix(q[k].u, q[m].u, s) }; halves[0].push(v); halves[1].push(v); } }
        for (const h of halves) for (let k = 1; k + 1 < h.length; k++) next.push([h[0], h[k], h[k + 1]]); } L = next; }
    for (const q of L) { const [u, v] = flat([0, 1, 2].map(k => (q[0].p[k] + q[1].p[k] + q[2].p[k]) / 3)); (inside(O, u, v) ? inn : out).push(q); } }
  const on = (...V) => O.some((A, i) => V.every(v => { const [x, y] = flat(v.p); const B = O[(i + 1) % O.length], ex = B[0] - A[0], ey = B[1] - A[1], l = Math.hypot(ex, ey), s = ((x - A[0]) * ex + (y - A[1]) * ey) / l; return s > -1e-3 && s < l + 1e-3 && Math.abs((x - A[0]) * ey - (y - A[1]) * ex) / l < 1e-3; })); // both ends on the same stretch
  const rim = []; for (const q of inn.length ? out : []) for (let k = 0; k < 3; k++) { const a = q[k], b = q[(k + 1) % 3]; if (ours(a.p) && on(a, b)) rim.push([a.p, b.p]); }
  return { within: inn.length ? part(p, inn) : null, rest: out.length ? part(p, out) : null, rim }; }

/** a strip from the edges E, d (vector) wide: the return of a sheet at an opening */
export const strip = (E, d, base) => { const back = typeof d === 'function' ? d : p => p.map((x, k) => x + d[k]), pos = [], idx = []; for (const [a, b] of E) { const i = pos.length / 3; pos.push(...a, ...b, ...back(b), ...back(a)); idx.push(i, i + 1, i + 2, i, i + 2, i + 3); } return { ...base, mat: -1, pos: Float32Array.from(pos), nor: null, uv: null, idx: Uint32Array.from(idx) }; };

/** the inner face of a sheet, d (a vector, or a function from a point to its place) behind it, joined to it along its edges: a door gets the thickness of a door */
export function liner(p, d, base) { const back = typeof d === 'function' ? d : p => p.map((x, k) => x + d[k]), T = soup(p), edges = new Map(), pos = [], idx = []; for (const t of T) { const i = pos.length / 3; for (const v of t) pos.push(...back(v.p)); idx.push(i, i + 2, i + 1); for (let k = 0; k < 3; k++) { const a = t[k].p, b = t[(k + 1) % 3].p, e = [key(a), key(b)].sort().join('|'); edges.set(e, edges.has(e) ? null : [a, b]); } }
  const S = strip([...edges.values()].filter(Boolean), d, base), n = pos.length / 3; return { ...base, mat: -1, pos: Float32Array.from([...pos, ...S.pos]), nor: null, uv: null, idx: Uint32Array.from([...idx, ...Array.from(S.idx, i => i + n)]) }; }

/** plain boxes [x0, x1, y0, y1, z0, z1] as one part */
export function boxes(L, base) { const P = [], I = []; for (const [x0, x1, y0, y1, z0, z1] of L) { for (const [a, b, c, d] of [[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]]) { const i = P.length / 3; P.push(...a, ...b, ...c, ...d); I.push(i, i + 1, i + 2, i, i + 2, i + 3); } } return { ...base, mat: -1, pos: Float32Array.from(P), nor: null, uv: null, idx: Uint32Array.from(I) }; }
