// What is to be seen behind the cover of a lamp (lens.js), as patterns drawn here: whoever has a lamp names one and gives its numbers, and nobody's name stands here. Nothing is taken from a photograph: photographs were looked at for what lies where and how it looks lit and unlit.
//   pattern({ pattern: 'loop', ...its numbers }, lamps) -> design     lamps: the names of the four lamps of that cluster, one a channel: FRONT or REAR. The rows of bands and discs begin with one of them, in rest (another pattern, for what lies round the lenses) too
//   patternPictures(out, at, design, w, h, Y)     its three small pictures (LAYERS) for a cluster w wide and h high in metres, into the bytes out from at on
// A design is a function of a point: s, t metres from the outer end inwards and from the lower edge up, w, h the cluster, u = s/w, v = t/h. It gives
//   colour [r, g, b], mirror 0..1, height (m, of which the slopes are taken), guide 0..1 (a light guide in front of the housing) and shine: how much of each lamp comes from there
//   A fifth argument Y(u, v) is the height there: a lamp that rises towards the side is sheared in s, t, and a round lens is round only in Y. design.round: its round lenses, [u, v, radius in m]
import { HIGH, WIDE } from './lens.js';
export const FRONT = ['position', 'low', 'high', 'turn'], REAR = ['tail', 'brake', 'turn', 'reverse'];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), soft = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
/** 1 inside a line half as wide as r around distance 0, its edge a millimetre wide */
const line = (d, r) => 1 - soft(r - .0007, r + .0007, Math.abs(d));
/** the round top of a rod of radius r */
const rod = (d, r) => Math.sqrt(Math.max(0, r * r - d * d));
const box = (x, y, cx, cy, hx, hy, r = 0) => { const a = Math.abs(x - cx) - hx + r, b = Math.abs(y - cy) - hy + r; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r; };
const near = (x, step) => (x / step - Math.floor(x / step) - .5) * step; // from the middle of its cell
const RED = [.42, .008, .006], DEEP = [.13, .003, .003], SMOKE = [.03, .006, .007], CLEAR = [.86, .87, .88], BLACK = [.012, .012, .013], AMBER = [.9, .33, .04];
/** upright flutes, the back of an old reflector: height */
const flutes = (s, t, step = .007) => .34 * Math.sqrt(Math.max(0, (step / 2) ** 2 - near(s, step) ** 2)) + .12 * Math.abs(near(t, .013));
/** cut facets: height */
const facets = (s, t, a = .012, b = .010) => .20 * Math.abs(near(s + .3 * t, a)) + .24 * Math.abs(near(t, b));
/** a bulb in the middle of a bowl */
const bowl = (d, r) => { const x = clamp(d / r); return { height: .34 * r * x * x, lit: .07 + .28 * Math.exp(-((d / (r * .8)) ** 2)) + .65 * Math.exp(-((d / (r * .26)) ** 2)) }; };
const rows = (s, t, step, r) => { const d = Math.hypot(near(s, step), near(t, step)); return { lit: Math.exp(-((d / r) ** 2)), height: .5 * Math.max(0, step * .5 - d) }; };

/** rear lamps of diodes: a guide along the rim, rows of diodes within it, a clear strip below for the indicator and the reversing lamp */
const loop = ({ inset = .013, thick = .0042, strip = .38, split = .62, open = 0 } = {}) => (s, t, w, h) => {
  const d = box(s, t, w / 2 + open, h / 2, w / 2 + open - inset, h / 2 - inset, Math.min(.03, h * .28)), inside = -d, o = { colour: BLACK, mirror: .12, height: 0, guide: 0, shine: [0, 0, 0, 0] };
  const g = line(d, thick); if (g > 0) return { colour: mix(DEEP, [.72, .09, .08], .55), mirror: .10, height: rod(d, thick), guide: g, shine: [g * (.62 + .38 * Math.exp(-((d / (thick * .55)) ** 2))), g * .30, 0, 0] };
  if (d > 0) return { ...o, colour: mix(DEEP, RED, .35), mirror: .5, height: flutes(s, t, .006), shine: [.006, .006, 0, 0] }; // red to the edge outside the guide
  const v = t / h, u = s / w, y = v - strip;
  if (y > .035) { const c = rows(s, t, Math.min(.0165, h * .15), .0046); return { colour: RED, mirror: .55, height: c.height + facets(s, t) * .4, guide: 0, shine: [.018 + .05 * c.lit, soft(0, .010, inside) * (.045 + .955 * c.lit), 0, 0] }; }
  if (y > -.035) return { ...o, height: rod(y * h, .035 * h) };
  const amber = u < split; return { colour: amber ? mix(CLEAR, AMBER, .22) : CLEAR, mirror: .82, height: facets(s, t, .010, .008), guide: 0, shine: [0, 0, amber ? .35 + .65 * rows(s, t, .011, .0036).lit : 0, u > split + .03 ? .35 + .65 * Math.exp(-(((u - (1 + split) / 2) / .1) ** 2)) : 0] }; };
/** rear lamps of bulbs: fluted red with a bulb and its bowl, below it (or beside it) clear parts */
const bulbs = ({ brake = [.5, .70, .06], strip = .34, turn = [.30, .17, .035], reverse = [.72, .17, .035], top = 0 } = {}) => (s, t, w, h) => {
  const v = t / h, rim = -box(s, t, w / 2, h / 2, w / 2, h / 2, .012), edge = .25 + .75 * soft(0, .012, rim), at = q => bowl(Math.hypot(s - q[0] * w, (t - q[1] * h)), q[2]);
  if (Math.abs(v - strip) * h < .0022) return { colour: DEEP, mirror: .1, height: .002, guide: 0, shine: [0, 0, 0, 0] };
  if (v > strip) { const b = at(brake), f = flutes(s, t); return { colour: mix(DEEP, RED, .72), mirror: .62, height: b.height * .8 + f, guide: 0, shine: [edge * b.lit * .8, edge * b.lit * (.8 + .4 * Math.abs(near(s, .007)) / .0035), 0, 0] }; }
  const cut = s / w < (turn[0] + reverse[0]) / 2, b = at(cut ? turn : reverse); return { colour: cut ? mix(CLEAR, AMBER, .5) : CLEAR, mirror: .78, height: b.height * .8 + flutes(s, t, .0055), guide: 0, shine: [0, 0, cut ? edge * b.lit : 0, cut ? 0 : edge * b.lit] }; };
/** two round lamps in a red shield: the small old car's */
const rounds = ({ big = [.42, .60, .062], small = [.80, .24, .024] } = {}) => (s, t, w, h) => {
  const d = Math.hypot(s - big[0] * w, t - big[1] * h), e = Math.hypot(s - small[0] * w, t - small[1] * h), none = [0, 0, 0, 0];
  if (e < small[2]) { const b = bowl(e, small[2]); return { colour: CLEAR, mirror: .8, height: b.height + flutes(s, t, .005), guide: 0, shine: [0, 0, 0, b.lit] }; }
  if (d < big[2] * .42) { const b = bowl(d, big[2] * .42); return { colour: mix(AMBER, CLEAR, .1), mirror: .6, height: b.height + .2 * Math.abs(near(d, .006)), guide: 0, shine: [0, 0, b.lit, 0] }; }
  if (d < big[2]) { const x = (d / big[2] - .71) / .29; return { colour: RED, mirror: .6, height: .3 * Math.abs(near(d, .007)) + .1 * Math.abs(near(Math.atan2(t - big[1] * h, s - big[0] * w) * .06, .008)), guide: 0, shine: [.75 * (1 - .5 * x * x), 1 - .5 * x * x, 0, 0] }; }
  if (d < big[2] + .004 || e < small[2] + .003) return { colour: SMOKE, mirror: .3, height: .003, guide: 0, shine: none };
  return { colour: mix(DEEP, RED, .6), mirror: .5, height: facets(s, t, .008, .008) * .7, guide: 0, shine: none }; };
/** lines of light from side to side: two guides above, the indicator below them */
const bars = ({ at = [.76, .50], thick = .0034, low = .30 } = {}) => (s, t, w, h) => {
  const v = t / h; for (const y of at) { const d = t - y * h, g = line(d, thick); if (g > 0) return { colour: [.42, .05, .045], mirror: .1, height: rod(d, thick), guide: g, shine: [g * (.6 + .4 * Math.exp(-((d / (thick * .5)) ** 2))), g, 0, 0] }; }
  if (v < low && s / w < .78) { const c = rows(s, t, .012, .004), back = s / w > .5; return { colour: back ? CLEAR : mix(DEEP, AMBER, .35), mirror: .7, height: facets(s, t, .012, .008), guide: 0, shine: back ? [0, 0, 0, .4 + .6 * c.lit] : [0, 0, .4 + .6 * c.lit, 0] }; }
  return { colour: mix(SMOKE, DEEP, .55), mirror: .5, height: .22 * Math.abs(near(t, .009)), guide: 0, shine: [.03, .07, 0, 0] }; };
/** the inside is the model's own: only what shines. bands: [lamp, u from, to, v from, to, strength] with soft edges */
const over = ({ bands = [] } = {}) => (s, t, w, h) => { const shine = [0, 0, 0, 0], u = s / w, v = t / h; for (const [k, a, b, c, d, f = 1] of bands) shine[k] = Math.max(shine[k], f * soft(a - .02, a + .02, u) * soft(b + .02, b - .02, u) * soft(c - .04, c + .04, v) * soft(d + .04, d - .04, v)); return { colour: BLACK, mirror: 0, height: 0, guide: 0, shine }; };
/** discs: [lamp, u, v, radius in m, strength]: a projector or a bowl with its bulb; bands: as in over */
const discs = ({ discs: list = [], bands = [] } = {}) => { const B = over({ bands }); return (s, t, w, h) => { const o = B(s, t, w, h); for (const [k, u, v, r, f = 1] of list) { const d = Math.hypot(s - u * w, t - v * h); o.shine[k] = Math.max(o.shine[k], f * (Math.exp(-((d / (r * .55)) ** 2)) + .12 * soft(r * 1.6, r, d))); } return o; }; };
/** round lenses and a strip of day lamps set into the model's own housing. low, high: [u, v, radius in m]; drl: [u from, to, v from, to] with a dark line above it; turn: a band [u from, to, v from, to]; rest: another design for what lies round them.
 *  Lit, a lens keeps its form: a small core, the glass round it much darker, its rim, and only then the glow on the housing */
const fitted = ({ low = [], high = [], drl = null, turn = null, blink = .8, rest = null } = {}) => { const B = rest ?? over({ bands: turn ? [[3, ...turn, blink]] : [] }); return Object.assign((s, t, w, h, Y) => {
  const u = s / w, v = t / h, o = B(s, t, w, h); for (const [k, list] of [[1, low], [2, high]]) for (const [a, b, r] of list) { const d = Math.hypot(s - a * w, Y(u, v) - Y(a, b)); if (d > r * 1.24) continue; const lit = [0, 0, 0, 0];
    if (d < r) { lit[k] = .07 + .10 * (1 - (d / r) ** 2) + .83 * Math.exp(-((d / (r * .34)) ** 2)); return { colour: mix([.05, .055, .07], [.20, .22, .27], Math.exp(-((d / (r * .5)) ** 2))), mirror: .55, height: Math.sqrt(r * r * 1.15 - d * d) * .8, guide: 1, shine: lit }; }
    if (d < r * 1.05) return { colour: BLACK, mirror: .2, height: 0, guide: 1, shine: lit };
    lit[k] = .10; return { colour: [.80, .81, .83], mirror: .85, height: rod(d - r * 1.145, r * .095), guide: 1, shine: lit }; }
  if (drl && u > drl[0] && u < drl[1]) { const m = (drl[2] + drl[3]) / 2, k = (drl[3] - drl[2]) / 2, x = (v - m) / k; if (Math.abs(x) < 1) return { colour: [.60, .62, .65], mirror: .12, height: Math.sqrt(1 - x * x) * k * h, guide: 1, shine: [.55 + .45 * (1 - x * x), 0, 0, o.shine[3]] }; if (v > m && v < drl[3] + .055) return { ...o, colour: BLACK, mirror: .15, guide: 1 }; }
  return o; }, { round: [...low, ...high] }); };
/** a front lamp of which the model has only the pane: a projector and a bowl in a dark housing, a guide below */
const projector = ({ low = [.34, .52, .032], high = [.66, .46, .030], drl = .013 } = {}) => (s, t, w, h) => {
  const g0 = t - drl, g = line(g0, .0038) * soft(.012, .02, s) * soft(w - .012, w - .02, s); if (g > 0) return { colour: [.62, .64, .66], mirror: .15, height: rod(g0, .0038), guide: g, shine: [g, 0, 0, s / w < .5 ? g : 0] };
  const a = Math.hypot(s - low[0] * w, t - low[1] * h), b = Math.hypot(s - high[0] * w, t - high[1] * h);
  if (a < low[2]) return { colour: [.10, .11, .13], mirror: .9, height: Math.sqrt(low[2] ** 2 - a * a) * .8, guide: 0, shine: [0, .25 + .75 * Math.exp(-((a / (low[2] * .5)) ** 2)), 0, 0] };
  if (a < low[2] * 1.22) return { colour: [.8, .81, .83], mirror: .9, height: rod(a - low[2] * 1.11, low[2] * .11), guide: 0, shine: [0, .1, 0, 0] };
  if (b < high[2]) { const q = bowl(b, high[2]); return { colour: [.86, .87, .88], mirror: .92, height: q.height * 1.4 + facets(s, t, .011, .009) * .5, guide: 0, shine: [0, 0, q.lit, 0] }; }
  return { colour: BLACK, mirror: .25, height: .25 * Math.abs(near(t, .010)), guide: 0, shine: [0, 0, 0, 0] }; };

/** by the name a file says */ export const PATTERNS = { loop, bulbs, rounds, bars, over, discs, fitted, projector };
export function pattern({ pattern: name, ...numbers }, lamps) {
  const make = PATTERNS[name]; if (!make) throw Error('no pattern ' + name); for (const k of ['bands', 'discs']) if (numbers[k]) numbers[k] = numbers[k].map(([lamp, ...row]) => { const i = lamps.indexOf(lamp); if (i < 0) throw Error(`${name}: no lamp ${lamp}`); return [i, ...row]; });
  if (numbers.rest) numbers.rest = pattern(numbers.rest, lamps); return make(numbers);
}
export function patternPictures(out, at, design, w, h, Y) {
  const N = WIDE * HIGH, H = new Float32Array(N), G = new Float32Array(N), P = new Array(N), dx = w / WIDE, dy = h / HIGH, byte = x => clamp(x) * 255 + .5 | 0;
  for (let j = 0; j < HIGH; j++) for (let i = 0; i < WIDE; i++) { const k = j * WIDE + i, p = P[k] = design((i + .5) * dx, (j + .5) * dy, w, h, Y); H[k] = p.height; G[k] = p.guide; }
  for (let j = 0; j < HIGH; j++) for (let i = 0; i < WIDE; i++) { const k = j * WIDE + i, p = P[k], q = k * 4, a = j * WIDE + Math.max(0, i - 1), b = j * WIDE + Math.min(WIDE - 1, i + 1), c = Math.max(0, j - 1) * WIDE + i, d = Math.min(HIGH - 1, j + 1) * WIDE + i, same = (x, y) => (G[x] > .5) === (G[y] > .5);
    const sx = same(a, b) ? (H[a] - H[b]) / (2 * dx) : 0, sy = same(c, d) ? (H[c] - H[d]) / (2 * dy) : 0;
    out.set(p.shine.map(byte), at + q); out.set([...p.colour.map(x => byte(Math.sqrt(x))), byte(p.mirror)], at + N * 4 + q); out.set([byte(.5 + .5 * clamp(sx / 1.6, -1, 1)), byte(.5 + .5 * clamp(sy / 1.6, -1, 1)), byte(p.guide), 255], at + N * 8 + q); }
}
