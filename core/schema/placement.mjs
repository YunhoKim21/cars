// Placement coordinates are site metres, X east, Y up, Z south.
// The two surveyed axes can describe a left- or right-handed plan.
export const point = ({origin, u, v}, a, b) => [
  origin[0] + a*u[0] + b*v[0],
  origin[1] + a*u[1] + b*v[1]
];

export function checkFrame(f) {
  const pair = xy => Array.isArray(xy) && xy.length === 2 && xy.every(Number.isFinite);
  if (!f || !pair(f.origin) || !pair(f.u) || !pair(f.v) ||
      Math.abs(Math.hypot(...f.u) - 1) > .02 || Math.abs(Math.hypot(...f.v) - 1) > .02 ||
      Math.abs(f.u[0]*f.v[0] + f.u[1]*f.v[1]) > .02) throw Error('invalid placement frame');
  return f;
}

export function inputsAt(placement, H) {
  const {frame, elevation = {}} = placement;
  checkFrame(frame);
  const {offset = 0, anchor} = elevation;
  if (typeof H !== 'function' || !Number.isFinite(offset)) throw Error('height input required for ' + placement.id);
  const groundAt = (u,v) => {
    const h = H(...point(frame,u,v));
    if (!Number.isFinite(h)) throw Error('missing height at ' + [u,v].join(',') + ' for ' + placement.id);
    return h + offset;
  };
  return {frame, H, groundAt, datum:anchor && groundAt(...anchor)};
}

// Older scripts generate site-oriented meshes. A second placement maps their
// source frame once, including queries, annotations and baked normals.
export function relocation(authored, placed) {
  checkFrame(authored);
  checkFrame(placed);
  const [a,b] = authored.u, [c,d] = placed.u;
  const theta = Math.atan2(a*d-b*c,a*c+b*d), x = Math.cos(theta), z = Math.sin(theta);
  const rotate = (u,v) => [x*u-z*v,z*u+x*v];
  const [u,v] = rotate(...authored.v);
  if (Math.abs(placed.v[0]-u) > 1e-5 || Math.abs(placed.v[1]-v) > 1e-5)
    throw Error('placement changes handedness or scale');
  const map = (east,south) => {
    const [dx,dz] = rotate(east-authored.origin[0],south-authored.origin[1]);
    return [placed.origin[0]+dx,placed.origin[1]+dz];
  };
  return { theta, map, rotate };
}
