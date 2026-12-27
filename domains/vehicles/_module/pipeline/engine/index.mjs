// The sound of a car's own engine out of the values it is told in (docs/values.md 27-2: driving.motor).
//   const T = await tuned(driving)      [{ file, rpm, load, from, bytes: an .ogg }]; it needs ffmpeg      engineOf(T) -> what the .json of the car says under `engine`      HOW: what about.json says of such a recording
import { execFileSync } from 'node:child_process'; import { electric } from './electric.mjs'; import { loops, OUT } from './loops.mjs';
export const HOW = { from: '직접', how: '엔진의 값(driving.motor)에서 계산해 만든 소리. 녹음이 아니다. 기름 엔진은 engine-sim(AngeTheGreat, MIT)으로 가스와 피스톤을 풀었다' };
export const encoded = d => execFileSync('ffmpeg', ['-v', 'error', '-f', 'f32le', '-ar', String(OUT), '-ac', '1', '-i', '-', '-c:a', 'libopus', '-b:a', '64k', '-map_metadata', '-1', '-fflags', '+bitexact', '-flags:a', '+bitexact', '-f', 'ogg', '-'], { input: Buffer.from(d.buffer, d.byteOffset, d.byteLength), maxBuffer: 2 ** 26 });
export async function tuned(driving) { const { motor, redline, idle, electric: plugged } = driving; if (!motor) throw Error('driving.motor가 없습니다. 기통 수와 배기량(전기차면 극과 이의 수)을 적으세요'); return (plugged ? electric({ ...motor, redline }) : await loops({ ...motor, redline, idle })).map(({ samples, ...q }) => ({ ...q, bytes: encoded(samples) })); }
export const engineOf = T => T.map(({ file, rpm, load, from }) => ({ file, rpm, load, from }));
