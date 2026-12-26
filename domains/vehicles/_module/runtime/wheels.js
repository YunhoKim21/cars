// The wheels of a car, as its values tell of them (docs/values.md 4 to 8): any number, any names, up to LOOKS shapes.
//   looksOf(wheels)       the nodes whose shapes are drawn, the first one for all wheels that do not say     lookOf(wheels, w)     which of them w is
//   drawnAs(wheels)       what drawing needs of each: { name, at, right, radius, steer: share of the angle of the steering, look, flip: its shape was made for the other side, rolls: how much faster than the first wheel it goes round }
/** as many shapes as a car may have: each is one more thing to draw */ export const LOOKS = 4;
const ALIKE = .02; // tyres whose radii differ by less turn together: measured on a model they never agree to the last millimetre
export const looksOf = wheels => { const all = wheels?.length ? wheels : [{ name: 'wheel_FL' }], first = (all.find(w => w.name === 'wheel_FL') ?? all.find(w => !w.right) ?? all[0]).name; return [...new Set([...(all.some(w => !w.look) ? [first] : []), ...all.map(w => w.look ?? first)])]; };
export const lookOf = (wheels, w) => { const all = looksOf(wheels); return w.look ? all.indexOf(w.look) : 0; };
export const drawnAs = (wheels = []) => { const all = looksOf(wheels), right = all.map(name => !!wheels.find(w => w.name === name)?.right); return wheels.map(w => { const look = lookOf(wheels, w), r = wheels[0].radius / w.radius; return { name: w.name, at: w.at, right: w.right, radius: w.radius, steer: +(w.steer ?? 0), look, flip: !!w.right !== right[look], rolls: Math.abs(r - 1) < ALIKE ? 1 : r }; }); };
