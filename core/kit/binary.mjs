// Binary glTF data access for trusted local imports. This module never executes
// a model's scripts or follows external links. GlbOut preserves custom extras.
import fs from 'fs';
const SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }, TYPE = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, NORM = { 5120: 127, 5121: 255, 5122: 32767, 5123: 65535 };

/** file: its path, or its bytes -> { json, bin, read(accessor) -> Float32Array or Uint32Array (indices), image(i) -> { bytes, mime } } */
export function readGlb(file) {
  const b = Buffer.isBuffer(file) ? file : fs.readFileSync(file);
  if (b.length < 20 || b.readUInt32LE(0) !== 0x46546c67 || b.readUInt32LE(4)!==2 || b.readUInt32LE(8)!==b.length)
    throw Error('invalid binary glTF 2.0 ' + (Buffer.isBuffer(file) ? 'bytes' : file));
  let o = 12, json = null, bin = null;
  while (o < b.length) {
    const len = b.readUInt32LE(o), type = b.readUInt32LE(o + 4);
    if (len%4 || o+len+8>b.length) throw Error('invalid glTF chunk ' + (Buffer.isBuffer(file) ? 'bytes' : file));
    const d = b.subarray(o + 8, o + 8 + len);
    if (type === 0x4e4f534a) json = JSON.parse(d.toString('utf8'));
    else if (type === 0x004e4942) bin = d;
    o += 8 + len;
  }
  if (json?.asset?.version !== '2.0') throw Error('missing glTF 2.0 header ' + file);
  const view = i => { const v = json.bufferViews[i]; return { v, d: bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength) }; };
  const read = (i, asIndex = false) => { const a = json.accessors[i], n = SIZE[a.type], T = TYPE[a.componentType], out = asIndex ? new Uint32Array(a.count * n) : new Float32Array(a.count * n);
    if (a.bufferView != null) { const { v, d } = view(a.bufferView), el = T.BYTES_PER_ELEMENT, stride = v.byteStride || n * el, dv = new DataView(d.buffer, d.byteOffset + (a.byteOffset || 0)), get = { 5120: 'getInt8', 5121: 'getUint8', 5122: 'getInt16', 5123: 'getUint16', 5125: 'getUint32', 5126: 'getFloat32' }[a.componentType], k = a.normalized ? NORM[a.componentType] : 0;
      for (let e = 0; e < a.count; e++) for (let c = 0; c < n; c++) { let x = dv[get](e * stride + c * el, true); if (k) x = Math.max(x / k, -1); out[e * n + c] = x; } }
    if (a.sparse) { const s = a.sparse, I = new DataView(...(({ d }) => [d.buffer, d.byteOffset + (s.indices.byteOffset || 0)])(view(s.indices.bufferView))), V = new DataView(...(({ d }) => [d.buffer, d.byteOffset + (s.values.byteOffset || 0)])(view(s.values.bufferView))), ig = { 5121: ['getUint8', 1], 5123: ['getUint16', 2], 5125: ['getUint32', 4] }[s.indices.componentType], el = T.BYTES_PER_ELEMENT;
      for (let j = 0; j < s.count; j++) { const e = I[ig[0]](j * ig[1], true); for (let c = 0; c < n; c++) out[e * n + c] = V[{ 5126: 'getFloat32', 5123: 'getUint16', 5121: 'getUint8', 5122: 'getInt16' }[a.componentType]]((j * n + c) * el, true); } }
    return out; };
  const image = i => { const im = json.images[i]; if (im.bufferView == null) throw new Error('밖에 있는 그림은 읽지 않음: ' + (im.uri || '').slice(0, 40)); return { bytes: Buffer.from(view(im.bufferView).d), mime: im.mimeType }; };
  return { json, bin, read, image };
}
/** width and height of a PNG or JPEG */
export function imageSize(d) { if (d[0] === 0x89) return [d.readUInt32BE(16), d.readUInt32BE(20)]; for (let o = 2; o + 9 < d.length;) { if (d[o] !== 0xff) { o++; continue; } const m = d[o + 1], l = d.readUInt16BE(o + 2); if (m >= 0xc0 && m <= 0xc3) return [d.readUInt16BE(o + 7), d.readUInt16BE(o + 5)]; o += 2 + l; } return [0, 0]; }

const CT = { Float32Array: 5126, Uint32Array: 5125, Uint16Array: 5123, Uint8Array: 5121 };
export class GlbOut {
  constructor(asset) { this.j = { asset: { version: '2.0', generator: 'goose-simulator pipeline/cars', ...asset }, scene: 0, scenes: [{ nodes: [] }], nodes: [], meshes: [], materials: [], accessors: [], bufferViews: [], buffers: [{ byteLength: 0 }] }; this.bin = []; this.off = 0; }
  view(b, target) { this.j.bufferViews.push({ buffer: 0, byteOffset: this.off, byteLength: b.length, ...(target ? { target } : {}) }); this.bin.push(b); this.off += b.length; if (b.length % 4) { const pad = 4 - b.length % 4; this.bin.push(Buffer.alloc(pad)); this.off += pad; } return this.j.bufferViews.length - 1; }
  accessor(a, type, name) { const n = SIZE[type], acc = { bufferView: this.view(Buffer.from(a.buffer, a.byteOffset, a.byteLength), name === 'index' ? 34963 : 34962), componentType: CT[a.constructor.name], count: a.length / n, type };
    if (name === 'POSITION') { acc.min = Array(n).fill(Infinity); acc.max = Array(n).fill(-Infinity); for (let i = 0; i < a.length; i++) { const k = i % n; acc.min[k] = Math.min(acc.min[k], a[i]); acc.max[k] = Math.max(acc.max[k], a[i]); } } this.j.accessors.push(acc); return this.j.accessors.length - 1; }
  image(bytes, mimeType, name) { (this.j.images ||= []).push({ name, mimeType, bufferView: this.view(bytes) }); (this.j.samplers ||= [{ magFilter: 9729, minFilter: 9987, wrapS: 10497, wrapT: 10497 }]); (this.j.textures ||= []).push({ sampler: 0, source: this.j.images.length - 1 }); return this.j.textures.length - 1; }
  material(m) { this.j.materials.push(m); return this.j.materials.length - 1; }
  /** parts: [{ material, index: Uint32Array, attributes: { POSITION: [Float32Array, 'VEC3'], ... } }] */
  mesh(name, parts, extras) { this.j.meshes.push({ name, primitives: parts.map(q => ({ attributes: Object.fromEntries(Object.entries(q.attributes).map(([k, [a, t]]) => [k, this.accessor(a, t, k)])), indices: this.accessor(q.index, 'SCALAR', 'index'), material: q.material, mode: 4 })), ...(extras ? { extras } : {}) }); return this.j.meshes.length - 1; }
  /** parent: a node number, null for a node no scene holds (a level of detail that only MSFT_lod points at), undefined for a root of the scene */
  node(n, parent) { this.j.nodes.push(n); const i = this.j.nodes.length - 1; if (parent === undefined) this.j.scenes[0].nodes.push(i); else if (parent !== null) (this.j.nodes[parent].children ||= []).push(i); return i; }
  use(...ext) { this.j.extensionsUsed = [...new Set([...(this.j.extensionsUsed || []), ...ext])]; }
  buffer() { this.j.buffers[0].byteLength = this.off; const js = Buffer.from(JSON.stringify(this.j)), J = Buffer.concat([js, Buffer.alloc((4 - js.length % 4) % 4, 32)]), B = Buffer.concat(this.bin), h = Buffer.alloc(12), a = Buffer.alloc(8), b = Buffer.alloc(8); h.writeUInt32LE(0x46546c67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(28 + J.length + B.length, 8); a.writeUInt32LE(J.length, 0); a.writeUInt32LE(0x4e4f534a, 4); b.writeUInt32LE(B.length, 0); b.writeUInt32LE(0x004e4942, 4); return Buffer.concat([h, a, J, b, B]); }
}
