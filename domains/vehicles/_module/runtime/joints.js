// The parts a car says it has that move (docs/values.md 9 to 14): a wing, a roof that folds, a tipping body, or a value alone that others follow. Numbers only: rig.js puts the nodes where this says.
//   const J = joints(info)       null when the car has none and none of its lamps, sounds and exhausts hangs on a door. Worked out in the order in which they follow one another, whatever the order they are written in (orderOf)
//   J.step(T, dt)                T: teller() of told.js, stepped before in the same picture. Moves every joint on and tells where each stands (<name>.at, <name>.moves, <name>.leaves, <name>.arrives)
//   J.value(name)                where it stands: rad, m, or a bare number for one without a place      J.put(name, v): there at once with those that follow it, for a bench; a door from 0 to 1
//   J.matrix(name, out)          from the car's frame at rest to where the joint has taken it, with all that carries it: what is said in the car's frame of something on the joint goes through this (a lamp, a sound). name: a joint, or a door or lid of the car (what sits on a lid goes with it)
//   J.shown(name)                whether its part is drawn at present      J.moved: something is not as it was built      hiddenAtRest(joint): it is not drawn as the car was built
//   J.gives                      { down: [m2 in front, m2 behind], drag: added to Cd, open: 0..1 } at present
// It is built at 0 and rests at 0. A joint with a speed starts and stops softly; one without follows at once.
import { Matrix4, Quaternion, Vector3 } from 'three';
import { gate, round, table, target } from './follow.js';
const SOFT = .2, NEAR = 1e-4; // s in which it comes to its speed and out of it; so near it has arrived
const list = v => v === undefined || v === null ? [] : [v].flat();
/** what a joint has to know first: who carries it and whom it follows */
export const needs = (j, names) => [...new Set([j.on, ...list(j.by).flatMap(b => [b?.joint, b?.of]), j.when?.of, j.shown?.of].map(n => typeof n === 'string' ? n.replace(/\.(at|moves)$/, '') : null).filter(n => names.has(n)))];
export const hiddenAtRest = j => !gate(j.shown)({ of: {} });
/** the joints so that each comes after what it needs. Those that go round in a ring: { ring: [names] } */
export function orderOf(all) {
  const names = new Set(all.map(j => j.name)), done = new Set(), order = [], way = []; let ring = null;
  const visit = j => { if (done.has(j.name) || ring) return; if (way.includes(j.name)) { ring = way.slice(way.indexOf(j.name)); return; } way.push(j.name); for (const n of needs(j, names)) visit(all.find(q => q.name === n)); way.pop(); done.add(j.name); order.push(j); }; all.forEach(visit); return ring ? { ring } : { order };
}
/** a value on its way: it comes to its speed and out of it within SOFT, and turns back on the way without a jump. ends: none for what turns round and round, which takes the shorter way */
export function mover(speed, ends) {
  const most = speed / SOFT; let at = 0, v = 0;
  return { get at() { return at; }, /** where it comes to rest when it is let go now */ get rest() { return speed ? at + v * Math.abs(v) / (2 * most) : at; }, put(x) { at = x; v = 0; }, to(goal, dt) {
    if (!(dt > 0)) return 0; if (!speed) { const was = at; at = goal; return (at - was) / dt; }
    let far = goal - at; if (!ends) far -= 2 * Math.PI * Math.round(far / (2 * Math.PI)); const d = Math.abs(far), stop = most * dt * (Math.sqrt(.25 + 2 * d / (most * dt * dt)) - .5); /* the speed from which it still comes to rest there, in steps of dt */
    const want = Math.sign(far) * Math.min(speed, stop, d / dt); v += Math.max(-most * dt, Math.min(most * dt, want - v)); if (d < NEAR * .5 && Math.abs(v) <= most * dt || Math.sign(goal - at - v * dt) !== Math.sign(far) && ends && Math.abs(v) <= 2 * most * dt) { const was = at; at += far; v = 0; return (at - was) / dt; }
    at += v * dt; return v;
  } };
}
export function joints(info) {
  const all = info.joints ?? [], lids = info.doors ?? [], hung = new Set([...all, ...info.lights ?? [], ...info.sounds ?? [], ...info.exhausts ?? []].map(q => q.on)); if (!all.length && !lids.some(d => hung.has(d.name))) return null; const { order } = orderOf(all); if (!order) throw Error('joints that follow one another in a ring');
  const kinds = Object.fromEntries((info.controls ?? []).map(c => [c.name, c.kind])), along = info.wheels.map(w => w.at[2]), front = Math.max(...along), rear = Math.min(...along), q = new Quaternion(), a = new Matrix4(), J = new Map(), D = new Map(lids.filter(d => hung.has(d.name)).map(d => { const at = new Vector3(...d.at); return [d.name, { limits: d.limits, at, axis: new Vector3(...d.axis).normalize(), home: new Matrix4().makeTranslation(-at.x, -at.y, -at.z), M: new Matrix4() }]; })), one = new Vector3(1, 1, 1), gives = { down: [0, 0], drag: 0, open: 0 };
  for (const j of order) {
    const [low, high] = j.limits ?? [-Infinity, Infinity], ends = !!j.limits, axis = new Vector3(...j.axis ?? [0, 0, 0]).normalize(), at = new Vector3(...j.at ?? [0, 0, 0]), home = new Matrix4().makeTranslation(-at.x, -at.y, -at.z);
    J.set(j.name, { j, low, high, ends, axis, at, home, span: ends ? high - low : 2 * Math.PI, wants: target(j.by, [low, high], kinds), open: gate(j.when), go: j.every ? round(j.every) : null, held: 0, told: false, on: mover(j.speed, ends), goal: 0, rests: true, sees: gate(j.shown), seen: !hiddenAtRest(j), M: new Matrix4(), up: J.get(j.on) ?? D.get(j.on) });
  }
  /** a door or a lid as far open as v, 0 to 1 */ const swing = (d, v) => d.M.compose(d.at, q.setFromAxisAngle(d.axis, d.limits[0] + (d.limits[1] - d.limits[0]) * v), one).multiply(d.home);
  /** where it stands on the car: turned about its axis through at, or moved along it, and then with whom it hangs on */
  function place(s) { const { j, M, at, axis, home, up } = s, v = s.on.at; if (!j.at || !j.axis) M.identity(); else if (j.moves === 'slide') M.makeTranslation(axis.x * v, axis.y * v, axis.z * v); else M.compose(at, q.setFromAxisAngle(axis, v), one).multiply(home); if (up) M.premultiply(up.M); }
  function give() { gives.down[0] = gives.down[1] = gives.drag = gives.open = 0; for (const s of J.values()) { const g = s.j.gives, v = s.on.at; if (!g) continue; if (g.down) { const d = table(g.down, v), share = (s.at.z - rear) / (front - rear); gives.down[0] += d * share; gives.down[1] += d * (1 - share); } if (g.drag) gives.drag += table(g.drag, v); if (g.open) gives.open = Math.max(gives.open, table(g.open, v)); } gives.open = Math.min(1, Math.max(0, gives.open)); }
  for (const s of J.values()) place(s); give();
  return { gives, names: order.map(j => j.name), value: name => J.get(name)?.on.at ?? 0, matrix: (name, out) => out.copy((J.get(name) ?? D.get(name))?.M ?? a.identity()),
    shown: name => J.get(name)?.seen ?? true,
    get moved() { for (const s of J.values()) if (s.j.at && (s.j.axis && Math.abs(s.on.at) > NEAR || s.seen === hiddenAtRest(s.j))) return true; return false; },
    put(name, v) { if (D.has(name)) { swing(D.get(name), v); for (const s of J.values()) place(s); return; } const s = J.get(name); if (!s) return; s.on.put(Math.min(s.high, Math.max(s.low, v))); s.goal = s.on.at; const told = { of: {}, hands: {} }; for (const [k, o] of J) { if (o !== s && list(o.j.by).length && list(o.j.by).every(b => b.joint !== undefined)) o.on.put(Math.min(o.high, Math.max(o.low, Math.max(...o.wants(told))))); told.of[k + '.at'] = o.on.at; } for (const o of J.values()) { place(o); o.seen = o.sees(told); } give(); },
    step(T, dt) {
      for (const [name, d] of D) swing(d, T.told.of[name] ?? 0);
      for (const s of J.values()) {
        const { j, on, low, high } = s, was = on.at, may = s.open(T.told);
        if (may) { let far = null; for (const w of s.wants(T.told)) if (w !== null && (far === null || Math.abs(w) > Math.abs(far))) far = w; if (far !== null) s.goal = Math.min(high, Math.max(low, far)); else if (s.told) s.goal = Math.min(high, Math.max(low, on.rest)); s.told = far !== null; } // nobody says anything any more: it stays
        let goal = s.goal; if (s.go) { if (goal) s.held = goal; const p = s.go(!!goal, dt); goal = p === null ? 0 : s.held * (j.beat ? table(j.beat, p) : 1); }
        const v = may ? on.to(goal, dt) : on.to(was, dt), step = Math.abs(on.at - was); if (s.rests && step > NEAR * .1) { s.rests = false; T.happens(j.name + '.leaves'); }
        const end = [low, 0, high].some(e => Math.abs(on.at - e) <= NEAR); if (!s.rests && end && step <= NEAR * 2 + (j.speed ? 0 : NEAR) || !s.rests && end && on.at === goal) { s.rests = true; T.happens(j.name + '.arrives', j.speed ? 1 : Math.min(1, Math.max(.2, Math.abs(v) / s.span))); }
        T.at(j.name, on.at, Math.abs(v) / (j.speed || s.span)); place(s); s.seen = s.sees(T.told);
      }
      give();
    } };
}
