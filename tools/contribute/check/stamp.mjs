// Who made a model and under which terms, written into the file itself: who gets only the GLB still knows it. The check rehearses with it, and accept.mjs (in the game's repository) writes the same.
//   stamped(bytes, about)    a GLB -> the same with asset.copyright and asset.extras.source; the binary part is not touched
import { creditOf } from './about.mjs';
export function stamped(bytes, about) {
  const n = bytes.readUInt32LE(12), J = JSON.parse(bytes.subarray(20, 20 + n).toString('utf8')), rest = bytes.subarray(20 + n), s = creditOf(about); J.asset.copyright = `${s.author}, ${s.licence}`; J.asset.extras = { ...J.asset.extras, source: s };
  let j = Buffer.from(JSON.stringify(J)); j = Buffer.concat([j, Buffer.alloc((4 - j.length % 4) % 4, 32)]); const h = Buffer.alloc(20); h.write('glTF', 0, 'latin1'); h.writeUInt32LE(2, 4); h.writeUInt32LE(20 + j.length + rest.length, 8); h.writeUInt32LE(j.length, 12); h.writeUInt32LE(0x4e4f534a, 16); return Buffer.concat([h, j, rest]);
}
