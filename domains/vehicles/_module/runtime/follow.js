// What a car's own parts, lamps and sounds follow (docs/values.md 10 to 14, 26): one set of words for all three, worked out here and nowhere else. Numbers in, numbers out: no picture, no sound, no clock of its own.
//   told: what the car is told in this step, { of: { speed: 12, 'roof.at': .4, … }, hands: { spoiler: 1 }, events: { shifts: 1, 'roof.arrives': 1 } }      VALUES, EVENTS: the names there are, with those each door, wheel and joint adds (namesOf)
//   level(spec) -> step(told, dt) -> 0..1        how far a lamp is lit, how loud a sound is: by, when, after with lasts, every and beat, rise and fall
//   target(by, [low, high], kinds) -> of(told) -> the places a joint is sent to by each of what it follows; null: that one says nothing at present. kinds: { roof: 'switch' } of the controls
//   once(after, least) -> of(told, dt) -> 0, or how strong the thing is that has happened in this step
//   table(rows, v)                               between the rows a straight line, outside them the last one. A row's second place may be a list (a colour)
export const VALUES = ['speed', 'slows', 'steer', 'rpm', 'throttle', 'brake', 'hand', 'gear', 'boost', 'runs', 'night', 'horn', 'day', 'tail', 'low', 'high', 'reverse', 'turnL', 'turnR', 'blinkL', 'blinkR'];
export const EVENTS = ['starts', 'stops', 'shifts', 'pops', 'cuts', 'lifts', 'boosts', 'hits', 'scrapes', 'lands', 'skids'];
/** every name a car may use: { of: Set, events: Set } */
export function namesOf({ wheels = [], doors = [], joints = [] }) {
  const J = joints.map(j => j.name), D = doors.map(d => d.name), G = [...new Set([...J, ...D])];
  return { of: new Set([...VALUES, ...wheels.flatMap(w => [w.name + '.spin', w.name + '.drop']), ...D, ...G.flatMap(n => [n + '.at', n + '.moves'])]), events: new Set([...EVENTS, ...D.flatMap(n => [n + '.opens', n + '.shuts']), ...G.flatMap(n => [n + '.leaves', n + '.arrives'])]) };
}
const mix = (a, b, t) => typeof a === 'number' ? a + (b - a) * t : a.map((x, i) => x + (b[i] - x) * t), clamp = v => Math.min(1, Math.max(0, v)), list = v => v === undefined || v === null ? [] : [v].flat();
export function table(rows, v) {
  if (!(v > rows[0][0])) return rows[0][1]; for (let i = 1; i < rows.length; i++) if (v <= rows[i][0]) return mix(rows[i - 1][1], rows[i][1], (v - rows[i - 1][0]) / (rows[i][0] - rows[i - 1][0] || 1)); return rows.at(-1)[1];
}
/** what is said of a joint is said of where it stands */ const valueOf = (told, name) => told.of[name] ?? 0;
/** one of the four ways to follow: -> of(told) -> number or null. on: what stands for "all the way", off: for "back again", push: what a hand says */
function way(b, { on, off, push }) {
  if (b.hand !== undefined) { const [name, part] = b.hand.split('.'); return told => { const h = told.hands[name] ?? 0; return push(typeof h === 'number' ? h : h[part === 'pitch' ? 1 : 0], name); }; }
  if (b.joint !== undefined) return told => table(b.table, valueOf(told, b.joint + '.at'));
  if (b.table) return told => table(b.table, valueOf(told, b.of));
  let up = false; return told => { const v = valueOf(told, b.of), high = b.on >= b.off; if (high ? v >= b.on : v <= b.on) up = true; else if (high ? v < b.off || b.on === b.off : v > b.off || b.on === b.off) up = false; return up ? on : off; };
}
/** a joint: a hand sends it to its two ends while it pushes and says nothing while it does not; a switch sends it to the one end and back to 0, where every joint rests; what aims, to where he looks */
export const target = (by, [low, high], kinds = {}) => { const W = list(by).map(b => way(b, { on: high, off: 0, push: (h, name) => kinds[name] === 'aim' ? h : kinds[name] === 'switch' ? h ? high : 0 : h > 0 ? high : h < 0 ? low : null })); return told => W.map(w => w(told)); };
export const gate = when => when ? told => { const v = valueOf(told, when.of); return v >= (when.from ?? -Infinity) && v <= (when.to ?? Infinity); } : () => true;
/** goes round while something is on and finishes the round it is in: -> of(on, dt) -> its place in the table, 0..1, or null when it stands */
export function round(every) { let t = null; return (on, dt) => { if (t === null) return on ? t = 0 : null; const n = t + dt / every; if (n >= 1 && !on) return t = null; return t = n % 1; }; }
export function once(after, least = 0) {
  const W = list(after).map(a => { if (typeof a === 'string') return told => told.events[a] ?? 0; let was = null; return told => { const v = valueOf(told, a.of), now = a.above !== undefined ? v > a.above : v < a.below, rises = was === false && now; was = now; return rises ? 1 : 0; }; }); let wait = 0;
  return (told, dt) => { wait -= dt; const s = Math.max(0, ...W.map(w => w(told))); if (!s || wait > 0) return 0; wait = least; return s; };
}
export function level({ by, after, when, every, beat, rise = 0, fall = 0, lasts = .1, least = 0 }) {
  const W = list(by).map(b => way(b, { on: 1, off: 0, push: h => clamp(Math.abs(h)) })), open = gate(when), go = every ? round(every) : null, bang = after === undefined ? null : once(after, least); let now = 0, held = 0, flash = 0, left = 0;
  return (told, dt) => {
    let v = 0; for (const w of W) v = Math.max(v, clamp(w(told) ?? 0));
    if (bang) { const s = bang(told, dt); if (s) { flash = clamp(s); left = lasts; } else left -= dt; if (left > 0) v = Math.max(v, flash); }
    if (!open(told)) v = 0;
    if (go) { if (v > 0) held = v; const p = go(v > 0, dt); v = p === null ? 0 : held * clamp(beat ? table(beat, p) : 1); }
    const most = v > now ? rise > 0 ? dt / rise : Infinity : fall > 0 ? dt / fall : Infinity; return now += Math.max(-most, Math.min(most, v - now));
  };
}
/** what a colour or a pitch is at present: a value as it stands, or { by: { every } | …, table }. seconds: the world's clock */
export function shade(spec) {
  if (spec === undefined || typeof spec === 'number' || Array.isArray(spec)) return () => spec; const b = spec.by ?? spec; if (b.every) return (told, seconds) => table(spec.table, seconds / b.every % 1);
  return told => table(spec.table, valueOf(told, b.joint !== undefined ? b.joint + '.at' : b.of));
}
