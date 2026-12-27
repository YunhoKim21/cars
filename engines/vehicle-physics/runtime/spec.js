// What a car's motion is computed from. The measured values come with the vehicle asset (mass, wheels, size), the engine and gearbox with the driving
// values of its class; the rest is derived here from the usual proportions of road cars, each rule in one place. m, kg, s, N, rad.
// Frame: forward +z, up +y, left +x, origin on the ground in the middle of the car.
import { G, SURFACES } from '../../../core/physics/materials.js'; export { G, SURFACES };

/** heave frequency (Hz) and damping ratio of a comfortable passenger car; swing: how far a wheel can still rise from its place at rest: 0.1 of spring travel, and what the tyre and the bump stops give when a kerb is hit (with less, a 15 cm kerb throws the car); cg: centre of mass / roof height */
const RIDE = { frequency: 1.4, damping: 0.4, swing: 0.3 }, CG = 0.38;
/** kg of a wheel with its tyre: 20 on a car, on what is heavier a thirtieth of what stands on it, as on lorries. Too light for its load, a brake stops it within one step, and Jolt takes it for locked: with 20 kg under 3.5 t a lorry slid from 57 km/h */
const WHEEL = { car: 20, share: 1 / 30 };

/**
 * vehicle: the asset's data { length, width, height, massKg, steerRad, wheels: [{ role, at, radius, width, steer, drive, brake, hand, spring, mass }] }      any number of wheels from three up, in any order; what a wheel does not say is as it is on a road car
 *   steer: false, true or a share: how many times steerRad it turns with the wheel at its lock (below 0: against the others). true: 1 on the first axle that steers, on those behind it the share with which all of them roll round one point
 *   drive: false, true or a share of the engine's force     brake: a share of what its tyre holds (1)     hand: whether the hand brake locks it (those that do not steer)     spring: { hz, damping, rises }     mass: of the wheel with its tyre, kg
 * driving: { powerKw, torqueNm, redline (rpm), idle (rpm), gears: [...], reverse, final, drag (Cd), frontShare (of the weight), electric }. electric: full torque from standstill, then full power
 *   torque: [[rpm, Nm], ...] instead of powerKw and torqueNm     centre: [x, y, z] of the mass instead of frontShare     down: { area: m2 (the force that presses it down, / rho v^2 / 2), front: the share of it on the front axle }     limiter: Hz with which the engine is cut and let go at its redline
 *   grip: { dry, loose }: how its tyres hold on a hard dry road and on grass and gravel (peak friction), instead of what road tyres do     locks: 0 (each wheel turns as it likes) to 1 (all driven wheels turn as one)     abs, stable: false without them     gearbox: 'manual': input.up and input.down choose the gear
 *   tracks (of the vehicle): [{ wheels: [roles], drives: role, width }], one on each side: all its wheels run in them, none is steered (tracked.js)
 * tune: what a game asks for beyond real cars (tuned() below); without it the car is as it is
 */
export function specOf(vehicle, driving = {}, tune = null) {
  const { length, width, height, massKg: mass, wheels, steerRad } = vehicle, { powerKw, torque, redline, idle, gears, reverse, final, drag, centre = null, electric = false } = driving, torqueNm = torque ? Math.max(...torque.map(q => q[1])) : driving.torqueNm;
  const tracks = vehicle.tracks?.length ? tracksOf(vehicle.tracks, wheels) : null; // on tracks nothing is steered by its wheels
  for (const [k, v] of Object.entries({ length, width, height, mass, ...(tracks ? {} : { steerRad }), torqueNm, redline, idle, reverse, final, drag, ...(torque ? {} : { powerKw }), ...(centre ? {} : { frontShare: driving.frontShare }), gears: gears?.length })) if (!(v > 0)) throw Error('missing driving value ' + k);
  const axles = axlesOf(tracks ? wheels.filter(q => !hangs(q)) : wheels), turns = tracks ? wheels.map(() => 0) : steered(wheels, axles), { base, middle } = tracks ? { base: axles[0]?.z - axles.at(-1)?.z, middle: (axles[0]?.z + axles.at(-1)?.z) / 2 } : roll(wheels, turns); if (axles.length < 2 || !tracks && !wheels.some(w => w.drive)) throw Error(tracks ? 'a track needs two road wheels that stand on the ground' : 'a car needs two axles, driven and steered wheels');
  const zf = axles[0].z, zr = axles[axles.length - 1].z, w = 2 * Math.PI * RIDE.frequency, { power, all, steer, lock, tap, surfaces } = tuned(tune), most = tracks ? steerRad : Math.min(steerRad * lock, FARTHEST), half = Math.min(...wheels.map(q => Math.abs(q.at[0])).filter(x => x > ASIDE)), tall = centre ? centre[1] : CG * height, share = centre ? (centre[2] - zr) / (zf - zr) : driving.frontShare;
  const tyres = driving.grip && { hard: (driving.grip.dry ?? SURFACES.asphalt.grip) / SURFACES.asphalt.grip, loose: (driving.grip.loose ?? SURFACES.grass.grip) / SURFACES.grass.grip };
  const stands = tracks ? spread(wheels, mass, share, centre?.[0] ?? 0) : loads(wheels, axles, mass, share, centre?.[0] ?? 0), at = (q, k, v) => q.spring?.[k] ?? v;
  return {
    mass, base, rear: middle, steerRad: most, ...(most === steerRad || tracks ? {} : { shows: steerRad / most }), ...(tap < 1 ? { tap } : {}), size: { length, width, height }, cg: [centre?.[0] ?? 0, tune?.grip || tyres?.hard > 1 ? Math.min(tall, half / (surfaces.asphalt.grip * (tyres?.hard ?? 1) * STAND)) : tall, zr + share * (zf - zr)], turn: steer, // base: from the steered axle to the line about which the car turns, which lies at z = rear; turn: how fast the front wheels are steered, rad/s; shows: a game's car turns its front wheels farther than there is room for in the wing, and this share of it is drawn; tap: the share of the lock a short press of a key gets (domains/vehicles runtime/car.js steering())
    engine: { torque: torqueNm * power, redline, idle, ...(driving.limiter ? { limiter: driving.limiter } : {}), end: torque ? last(torque)[1] / torqueNm : Math.min(1, powerKw * 1000 / (torqueNm * redline * Math.PI / 30)), electric, ...(torque ? { curve: torque.map(([r, t]) => [r / redline, t / torqueNm]) } : {}) }, gears, reverse, final, // end: torque left at the redline
    ...(driving.down ? { down: [driving.down.area * driving.down.front, driving.down.area * (1 - driving.down.front)] } : {}), // m2 (Cl A) on the front axle and on the rear one
    ...(tyres ? { tyres } : {}), ...(driving.locks === undefined ? {} : { locks: driving.locks }), ...(driving.abs === false ? { abs: false } : {}), ...(driving.stable === false ? { stable: false } : {}), ...(driving.gearbox === 'manual' ? { manual: true } : {}), // only what is not as on any road car. tyres: how many times what road tyres hold
    ...(tracks ? { tracks } : {}),
    air: 0.5 * 1.2 * drag * 0.84 * width * height, // rho / 2 x Cd x A; frontal area about 0.84 of width x height
    wheels: wheels.map((q, i) => { const m = stands[i], f = q.spring?.hz ? 2 * Math.PI * q.spring.hz : w; // m: what stands on this wheel
      return { role: q.role, at: q.at, radius: q.radius, width: q.width || 0.2, steer: turns[i], drive: all ? 1 : +(q.drive || 0), brake: q.brake ?? 1, hand: q.hand ?? !turns[i], load: m * G, mass: q.mass ?? Math.max(WHEEL.car, m * WHEEL.share), stiffness: m * f * f, damping: 2 * at(q, 'damping', RIDE.damping) * m * f, sag: G / (f * f), swing: at(q, 'rises', RIDE.swing) }; }),
  };
}
const last = L => L[L.length - 1], mean = L => L.reduce((s, w) => s + w.at[2], 0) / L.length, SAME = 0.05, ASIDE = 0.1; // m: wheels that lie no farther apart than this along the car are one axle; so far from the middle a wheel stands to one side
/** ground that gives way under a tyre */ export const GIVES_WAY = new Set(['grass', 'gravel']);
/** from the front: { z, of: numbers of its wheels } */
export function axlesOf(wheels) { const out = []; for (const i of wheels.map((_, i) => i).sort((a, b) => wheels[b].at[2] - wheels[a].at[2])) { const a = last(out); if (a && wheels[a.of[0]].at[2] - wheels[i].at[2] < SAME) a.of.push(i); else out.push({ of: [i] }); } for (const a of out) { a.of.sort((x, y) => x - y); a.z = mean(a.of.map(i => wheels[i])); } return out; }
/** how far each wheel turns, as a share of the lock. All axles that do not steer roll about the line between them; one behind the first turns so that it rolls about the same point */
function steered(wheels, axles) { if (!wheels.some(w => w.steer)) throw Error('a car needs two axles, driven and steered wheels'); const firm = wheels.filter(w => !w.steer), z = firm.length ? mean(firm) : (axles[0].z + last(axles).z) / 2, first = axles.find(a => a.of.some(i => wheels[i].steer)).z; return wheels.map((w, i) => !w.steer ? 0 : w.steer !== true ? w.steer : axles.find(a => a.of.includes(i)).z === first ? 1 : (w.at[2] - z) / (first - z)); }
/** the car as one with two axles: how far apart they would be, and where the rear one: the line z = middle + base x share that comes nearest to all wheels */
function roll(wheels, turns) {
  const on = wheels.filter((_, i) => turns[i]), off = wheels.filter((_, i) => !turns[i]); let base, middle; if (off.length && turns.every(t => !t || t === 1)) { middle = mean(off); base = mean(on) - middle; }
  else { const n = wheels.length, f = turns.reduce((a, b) => a + b, 0) / n, z = mean(wheels), v = turns.reduce((s, t) => s + (t - f) ** 2, 0); base = turns.reduce((s, t, i) => s + (t - f) * (wheels[i].at[2] - z), 0) / v; middle = z - base * f; } if (!(base > 0.3)) throw Error('steered like this the car does not turn: the wheels in front have to turn more than those behind'); return { base, middle };
}
/** kg that stand on each wheel. On two axles the lever decides; on more, or where the sides differ, it is that of a stiff body on equal springs: a plane over the places of the wheels, whose sum is the mass and whose middle is the centre of mass */
function loads(wheels, axles, mass, share, x) {
  if (wheels.every(w => Math.abs(w.at[0]) < ASIDE)) throw Error('the wheels stand in one line');
  if (axles.length === 2 && !x && axles.every(a => a.of.length === 2)) return wheels.map((_, i) => mass * (axles[0].of.includes(i) ? share : 1 - share) / 2);
  const n = wheels.length, zf = axles[0].z, zr = last(axles).z, zc = zr + share * (zf - zr), X = wheels.map(w => w.at[0]), Z = wheels.map(w => w.at[2]), sum = (A, B) => A.reduce((s, a, i) => s + a * (B ? B[i] : 1), 0), M = [[n, sum(X), sum(Z)], [sum(X), sum(X, X), sum(X, Z)], [sum(Z), sum(X, Z), sum(Z, Z)]], det = A => A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]), d = det(M);
  if (n < 3 || !(d > 1e-3)) throw Error('the wheels stand in one line'); const [a, b, c] = [0, 1, 2].map(k => det(M.map((r, i) => r.map((v, j) => j === k ? [mass, mass * x, mass * zc][i] : v))) / d), out = wheels.map((_, i) => a + b * X[i] + c * Z[i]); if (out.some(m => !(m > 0.01 * mass / n))) throw Error('the centre of mass lies so far to one side that a wheel hangs in the air'); return out;
}

/** m a wheel may stand above the ground and still carry; the wheel that turns a track and the one that turns it round in front mostly hang higher */ const HANGS = 0.03, hangs = q => q.at[1] - q.radius > HANGS;
/** the two tracks by the numbers of their wheels, the left one first: [{ wheels, drives, width }] */
function tracksOf(tracks, wheels) {
  const by = new Map(wheels.map((w, i) => [w.role, i])), out = tracks.map(t => ({ wheels: t.wheels.map(n => by.get(n)), drives: by.get(t.drives), width: t.width })), used = out.flatMap(t => t.wheels);
  if (used.some(i => i === undefined) || out.some(t => !t.wheels.includes(t.drives))) throw Error('a track names wheels that the vehicle has, and one of its own that turns it'); if (new Set(used).size !== used.length || used.length !== wheels.length) throw Error('every wheel runs in one track');
  const side = t => Math.sign(wheels[t.wheels[0]].at[0]); if (out.length !== 2 || side(out[0]) === side(out[1]) || out.some(t => t.wheels.some(i => Math.sign(wheels[i].at[0]) !== side(t)))) throw Error('a vehicle has two tracks, one on each side'); return out.sort((a, b) => side(b) - side(a));
}
/** kg on each wheel of a vehicle on tracks: on those that stand, as on many wheels; the springs of the others are those of a wheel with a quarter as much */
function spread(wheels, mass, share, x) { const on = wheels.filter(q => !hangs(q)), of = loads(on, axlesOf(on), mass, share, x), few = mass / on.length / 4; let k = 0; return wheels.map(q => hangs(q) ? few : of[k++]); }

/** a tyre: the share of its grip by slip (forwards: ratio, sideways: degrees). Forwards it rolls without slip up to its grip (a curve from 0 made the wheels chatter at 120 steps a second, and the car
 *  pull to one side when starting); over the grip it lets go a little: a sliding tyre holds less */
export const TYRE = { along: [[0, 1], [0.08, 1], [0.3, 0.85]], across: [[0, 0], [5, 1], [20, 0.85]] };
/** A car goes over when it corners harder than (half its track / height of its centre of mass) g: 1.1 to 1.6 g for the cars here, a little less as it leans. Tyres of a game that hold more than real ones
 *  would throw every car on its roof, so with them the centre of mass comes down as far as is needed for that limit to stay STAND times above the grip */
const STAND = 1.35;
/** rad: beyond this a front wheel drags more than it steers */ const FARTHEST = 0.95;
/** tune: { power: x engine power and torque, all: every wheel driven, steer: rad/s of the front wheels, lock: x how far they turn at most, tap: the share of that a short press of a key asks for, 1 all of it, fly: x how hard a helicopter slows down (helicopter.js), grip: { surface: peak friction }, side: x how much of that a tyre holds sideways (bends; the brakes keep all of it), roll: { surface: rolling resistance } }, each one optional.
 *  -> all of it, with the surfaces of that world. A name it does not know is refused */
export function tuned(tune) {
  const { power = 1, all = false, steer = 1.4, lock = 1, tap = 1, fly = 1, side = 1, grip = {}, roll = {}, ...rest } = tune || {};
  for (const k of [...Object.keys(rest), ...[grip, roll].flatMap(o => Object.keys(o).filter(k => !SURFACES[k]))]) throw Error('unknown tuning value ' + k);
  for (const v of [power, steer, lock, tap, fly, side, ...Object.values(grip), ...Object.values(roll)]) if (!(v > 0)) throw Error('a tuning value is above 0, not ' + v);
  return { power, all, steer, lock, tap, fly, side, surfaces: Object.fromEntries(Object.entries(SURFACES).map(([k, s]) => [k, { grip: grip[k] ?? s.grip, roll: roll[k] ?? s.roll }])) };
}
