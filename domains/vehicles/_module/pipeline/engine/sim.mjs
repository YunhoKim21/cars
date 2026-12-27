// engine-sim (AngeTheGreat, MIT: vendor/LICENSE.txt), built for WebAssembly by the project tesla-pi (elwinchia, BSD-3-Clause, commit ae0c236e; vendor/README.md): a motor whose gas, pistons and valves are worked out step by step, and what comes out of its pipe is its sound.
//   const E = await engine(text)        text: script.mjs.  Error with what its reader says when it does not understand it
//   E.start()                           on the starter until it runs by itself -> 1/min at which it idles (0: it does not)
//   E.hold(rpm, throttle, s, before)    -> Float32Array of s seconds at RATE, held at that speed, after `before` seconds in which it settles
import fs from 'node:fs'; import path from 'node:path'; import factory from './vendor/engine-sim.js';
export const RATE = 44100; const at = f => new URL('./vendor/' + f, import.meta.url), FRAME = .02; let bytes = null, files = null;
export async function engine(text) {
  bytes ??= fs.readFileSync(at('engine-sim.wasm')); files ??= JSON.parse(fs.readFileSync(at('library.json'), 'utf8')); const said = [], hear = t => said.push(t), M = await factory({ wasmBinary: bytes, print: hear, printErr: hear });
  for (const [f, t] of Object.entries(files)) { M.FS.mkdirTree('/' + path.posix.dirname(f)); M.FS.writeFile('/' + f, t); } M.FS.chdir('/'); M.FS.writeFile('/own.mr', text); const p = M.stringToNewUTF8('own.mr'), ok = M._es_load(p, 1, .0006); M._free(p);
  if (!ok) { const log = M.FS.readdir('/').filter(f => /log/.test(f)).map(f => M.FS.readFile('/' + f, { encoding: 'utf8' })).join('\n'); throw Error('엔진의 글을 읽지 못합니다: ' + (log || said.join('\n')).slice(0, 600)); }
  const steps = Math.max(1, Math.round(M._es_frequency() * FRAME)); /** one frame; the view is valid until the next */ const run = () => { const n = M._es_run(steps), a = M._es_audio() >> 2; return M.HEAPF32.subarray(a, a + n); }, wait = s => { for (let t = 0; t < s; t += FRAME) run(); };
  return {
    start() { M._es_ignition(1); for (const [on, idle] of [[.1, .03], [.3, .08], [.6, .15], [1, .3]]) { /* a large one, or one that breathes hard, wants more of the pedal: nobody listens yet */ M._es_control(1, 0, on); M._es_starter(1); wait(1.5); M._es_starter(0); M._es_control(1, 0, idle); wait(2); const r = M._es_rpm(); if (r > 300) return Math.round(r); } return 0; },
    hold(rpm, throttle, s, before = .8) { M._es_control(0, rpm, throttle); wait(before); const out = new Float32Array(Math.ceil(s * RATE)); let n = 0; while (n < out.length) { const d = run(); if (!d.length) throw Error('엔진이 소리를 내지 않습니다'); out.set(d.subarray(0, Math.min(d.length, out.length - n)), n); n += d.length; } const r = M._es_rpm(); if (Math.abs(r / rpm - 1) > .01) throw Error(`${rpm} rpm에 붙잡히지 않습니다 (${Math.round(r)})`); return out; },
  };
}
