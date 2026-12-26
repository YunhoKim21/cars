// The numbers that stand beside a recording of a car (docs/values.md 28), out of its samples, whoever unpacked them: a browser (tools/contribute/sounds.mjs) or ffmpeg (core/sound/pipeline/noise.mjs decoded).
//   measured(samples, rate) -> { loud, seconds, jump, gap }       loud: the A-weighted rms of its loudest eighth of a second (what a sound level meter shows on "fast"), so that a short knock and a long hum are set by the same rule
//       jump: how far it leaps from its end to its beginning, against the largest step within it.  gap: ms of silence round the seam (20 dB below the rest) when nothing as long lies within: what an encoder leaves there. Longer than a tenth of a second it is meant, a beat of the sound. Both for what goes round and round
//   tone(samples, rate) -> Hz in which it is strongest, for who has no ears
import { weighed } from '../../../../core/sound/noise.js';
const FAST = .125, BLOCK = .005, MEANT = 100, r = (v, n = 3) => +v.toPrecision(n);
export function measured(d, rate) {
  const n = Math.round(FAST * rate); let loud = 0; for (let i = 0; i === 0 || i + n <= d.length; i += n >> 2) loud = Math.max(loud, weighed(d.subarray(i, i + n), rate));
  let step = 0; for (let i = 1; i < d.length; i++) step = Math.max(step, Math.abs(d[i] - d[i - 1])); const m = Math.round(BLOCK * rate), parts = Array.from({ length: Math.floor(d.length / m) }, (_, k) => { let s = 0; for (let i = k * m; i < (k + 1) * m; i++) s += d[i] * d[i]; return Math.sqrt(s / m); }), still = Math.max(...parts) * .1, runs = [0]; for (const p of parts) if (p < still) runs[runs.length - 1]++; else runs.push(0);
  const ends = runs[0] + (runs.length > 1 ? runs.at(-1) : 0), gap = ends > Math.max(0, ...runs.slice(1, -1)) && ends * BLOCK * 1000 <= MEANT ? Math.round(ends * BLOCK * 1000) : 0;
  return { loud: r(loud, 4), seconds: +(d.length / rate).toFixed(3), jump: r(Math.abs(d[0] - d[d.length - 1]) / (step || 1), 2), gap };
}
export function tone(d, rate) {
  const n = Math.min(d.length, rate >> 2); let at = 0, most = 0; for (let i = 0; i + n <= d.length; i += n >> 2 || 1) { let s = 0; for (let k = i; k < i + n; k++) s += d[k] * d[k]; if (s > most) { most = s; at = i; } }
  let best = 0, hz = 0; for (let f = 40; f < Math.min(16000, rate / 2); f *= 2 ** (1 / 48)) { const w = 2 * Math.PI * f / rate, c = 2 * Math.cos(w); let a = 0, b = 0; for (let i = 0; i < n; i++) { const v = d[at + i] * (.5 - .5 * Math.cos(2 * Math.PI * i / n)) + c * a - b; b = a; a = v; } const p = a * a + b * b - c * a * b; if (p > best) { best = p; hz = f; } } return Math.round(hz);
}
