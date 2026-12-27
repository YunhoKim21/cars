// Noise of a given colour that nobody hears repeat, and the way of a sound to the ear. Numbers and nodes only; what they mean is for the caller to say.
// Short recordings of a steady noise give themselves away: a click, a pebble, a swell comes back every second or two. Here all partials have a phase of their own, so the loop has no seam and no landmark, and it is ten seconds long.
import { AIR } from './length.js';
const OCT = [63, 125, 250, 500, 1000, 2000, 4000, 8000];
export const OCTAVES = OCT, A_WEIGHT = [-26.2, -16.1, -8.6, -3.2, 0, 1.2, 1, -1.1]; // Hz, dB (IEC 61672)
/** the sum of levels, dB */ export const sum = L => 10 * Math.log10(L.reduce((s, v) => s + 10 ** (v / 10), 0));
/** deterministic: the same seed is the same noise */ const dice = s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
function transform(re, im) { // radix 2, in place
  const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let len = 2; len <= n; len <<= 1) { const h = len >> 1, a = 2 * Math.PI / len, C = new Float64Array(h), S = new Float64Array(h); for (let k = 0; k < h; k++) { C[k] = Math.cos(a * k); S[k] = Math.sin(a * k); }
    for (let i = 0; i < n; i += len) for (let k = 0; k < h; k++) { const p = i + k, q = p + h, x = re[q] * C[k] - im[q] * S[k], y = re[q] * S[k] + im[q] * C[k]; re[q] = re[p] - x; im[q] = im[p] - y; re[p] += x; im[p] += y; } }
}
/** bands: level of each octave of OCTAVES, dB. peaks: [[Hz, dB, width in octaves]]. sway: dB the loudness wanders, slower than `quick` Hz, never twice alike within the loop. The A-weighted rms is 1 */
export function shaped(rate, bands, { peaks = [], sway = 0, quick = 4, seed = 1, size = 2 ** 19 } = {}) {
  const rnd = dice(seed), re = new Float64Array(size), im = new Float64Array(size), step = rate / size, curve = (L, f) => { const x = Math.log2(f / 62.5), i = Math.max(0, Math.min(6, Math.floor(x))), t = Math.max(-1.5, Math.min(1.5, x - i)); return L[i] + (L[i + 1] - L[i]) * t; };
  let power = 0;
  for (let k = Math.ceil(30 / step); k < size / 2; k++) { const f = k * step; if (f > 16000) break; let dB = curve(bands, f) - 10 * Math.log10(f / 1000); for (const [at, up, wide] of peaks) dB += up * Math.exp(-((Math.log2(f / at) / wide) ** 2)); // an octave twice as high is twice as wide
    const g = 10 ** (dB / 20) * Math.min(1, f / 45), a = 2 * Math.PI * rnd(); re[k] = g * Math.cos(a); im[k] = g * Math.sin(a); power += g * g * 10 ** (curve(A_WEIGHT, f) / 10) / 2; }
  transform(re, im); const out = new Float32Array(size), w = [], norm = 1 / Math.sqrt(power);
  if (sway) for (let k = 1; k * step < quick; k++) w.push([2 * Math.PI * k / size, 2 * Math.PI * rnd()]);
  const soft = 64; let had = 1; // the wandering is worked out every 64th sample
  for (let i = 0; i < size; i += soft) { let s = 0; for (const [q, p] of w) s += Math.cos(q * i + p); const now = w.length ? 10 ** (sway * s / Math.sqrt(w.length / 2) / 20) : 1; if (!i) { had = now; } for (let j = 0; j < soft; j++) out[i + j] = re[i + j] * norm * (had + (now - had) * j / soft); had = now; }
  return out;
}
/** A-weighted rms: how loud an ear finds it. The four low poles of IEC 61672, the high ones left out: the recordings end before them */
export function weighed(d, rate) { const q = [20.6, 20.6, 107.7, 737.9].map(f => Math.exp(-2 * Math.PI * f / rate)), x = [0, 0, 0, 0], y = [0, 0, 0, 0]; let s = 0; for (let i = 0; i < d.length; i++) { let v = d[i]; for (let k = 0; k < 4; k++) { y[k] = q[k] * (y[k] + v - x[k]); x[k] = v; v = y[k]; } s += v * v; } return 1.259 * Math.sqrt(s / d.length); }
/** Every page used to work its noises out for itself: a tenth of a second and 40 MB for each. Now they are files (pipeline/noise.mjs), and only who listens to a new one hears noise().
 *  samples a second they are made in; s of the round that stand once more before it and behind it: there a codec has its ends */
export const RATE = 48000, EDGE = .1;
const rounds = new WeakMap();
/** the buffer out of such a file, as loud as noise() makes it. bytes: () -> what is in the file; level: how loud it is there against noise(); { bands, options }: what it is made of, for a browser that cannot read the file */
export async function stored(ctx, bytes, level, { bands, options = {} }) {
  let b; try { b = await ctx.decodeAudioData(await bytes()); } catch (e) { console.warn('잡음 파일을 못 읽어 셈으로 만듦', e?.message ?? e); return noise(ctx, bands, options); }
  const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] /= level; rounds.set(b, (options.size ?? 2 ** 19) / RATE); return b;
}
/** a source goes round and round in a buffer, from anywhere in it */
export function round(s, b) { const t = rounds.get(b), from = t ? EDGE : 0; s.buffer = b; s.loop = true; if (t) { s.loopStart = from; s.loopEnd = from + t; } s.start(0, from + Math.random() * (t ?? b.duration)); return s; }
export function noise(ctx, bands, options) { const d = shaped(ctx.sampleRate, bands, options), b = ctx.createBuffer(1, d.length, ctx.sampleRate); b.copyToChannel(d, 0); return b; }

/** The way from something that moves to the ear: input -> as late as the sound is under way -> dulled -> as loud -> from its side -> to.  put({ d: m, gain, cut: Hz, pan })
 *  What goes on sounding takes it by the window of all (source.js): with to = null nothing hears it until plug(to, true).
 *  The pitch needs no formula: what comes nearer is less and less late, so it is heard higher, and lower as it leaves. far: m; swift: s in which it follows (put may say another for once). quiet(s): nobody is there any more, all but the loudness stays. */
export function way(ctx, to, { far = 340, swift = .04 } = {}) {
  const input = ctx.createGain(), late = ctx.createDelay(far / AIR + .1), dull = ctx.createBiquadFilter(), near = ctx.createGain(), side = ctx.createStereoPanner(); dull.type = 'lowpass'; dull.Q.value = .4; near.gain.value = 0; input.connect(late).connect(dull).connect(near).connect(side); if (to) side.connect(to);
  const move = (p, v, now, t) => now ? (p.cancelScheduledValues(ctx.currentTime), p.setValueAtTime(v, ctx.currentTime)) : p.setTargetAtTime(v, ctx.currentTime, t);
  return { input, plug(to, on) { if (on) side.connect(to); else side.disconnect(to); }, /** leap: it is another thing from now on, or has jumped: no sliding from there to here; sudden: as loud as told from this moment (what sounds once) */ put({ d, gain, cut = 16000, pan = 0, swift: t = swift }, leap = false, sudden = false) { if (Number.isNaN(d + gain + cut + pan)) return; /* what has no place just now is not heard from another: it stays as it was, and the picture goes on */ move(late.delayTime, Math.min(d, far) / AIR, leap, t); move(dull.frequency, cut, leap, t); sudden ? near.gain.setValueAtTime(gain, ctx.currentTime) : near.gain.setTargetAtTime(gain, ctx.currentTime, t); move(side.pan, Math.max(-1, Math.min(1, pan)), leap, t); }, quiet(s = swift) { near.gain.setTargetAtTime(0, ctx.currentTime, s); }, dispose() { for (const n of [input, late, dull, near, side]) n.disconnect(); } };
}
