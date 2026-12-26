import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import Ajv from 'ajv/dist/2020.js';

import { keyOf, revisionPath } from './reference.js';
export { keyOf, refOf, splitId, revisionPath } from './reference.js';

export const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
export const sha256 = input => createHash('sha256').update(input).digest('hex');
export const digest = file => {
  const h = createHash('sha256'), fd = fs.openSync(file, 'r');
  try {
    const b = Buffer.allocUnsafe(Math.min(fs.fstatSync(fd).size || 1, 1024 * 1024));
    for (let n; (n = fs.readSync(fd, b)) > 0;) h.update(b.subarray(0, n));
    return h.digest('hex');
  } finally { fs.closeSync(fd); }
};
export const jsonBytes = value => Buffer.from(JSON.stringify(value, null, 2) + '\n');
export function writeAtomic(file, bytes) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const temp = file + '.' + randomUUID() + '.tmp';
  try {
    fs.writeFileSync(temp, bytes, { flag: 'wx' });
    move(temp, file);
  } finally { fs.rmSync(temp, {force:true}); }
}
export function validator(file) {
  const ajv = new Ajv({allErrors:true, strict:true, allowUnionTypes: true});
  const validate = ajv.compile(read(file));
  return value => {
    if (!validate(value)) throw Error(ajv.errorsText(validate.errors, {dataVar: String(value?.id || 'asset')}));
    return value;
  };
}
const common = validator(new URL('./asset.schema.json', import.meta.url));

export function relativeFile(name) {
  if (!name || /[\\:\0]/.test(name) || name.split('/').some(s => !s || s === '.' || s === '..'))
    throw Error('invalid relative path ' + name);
  return name;
}

/** what is asked of a file: its true path and its sum. null: it is not there. look: the same, without holding the others up */
const fact = p => fs.existsSync(p) ? {real:fs.realpathSync(p), hash:digest(p)} : null;
export async function look(p) {
  try {
    const [real, bytes] = await Promise.all([fs.promises.realpath(p), fs.promises.readFile(p)]);
    return {real, hash:sha256(bytes), bytes};
  } catch (e) { if (e.code === 'ENOENT') return null; throw e; }
}

/** known: what is asked of each file, for whoever has read many of them side by side (tools/catalog.mjs) */
export function verifyAsset(asset, folder, {require = [], validate, verifyFiles = true, known = fact} = {}) {
  common(asset);
  revisionPath(asset);
  for (const ref of [...asset.dependencies,...Object.values(asset.links ?? {})]) revisionPath(ref);
  const key = keyOf(asset), used = new Set(); let home;
  for (const cap of require) if (!asset.capabilities.includes(cap)) throw Error(key + ' missing capability ' + cap);
  for (const file of Object.values(asset.files)) {
    const name = relativeFile(file.path);
    if (used.has(name.toLowerCase()) || name === 'asset.json') throw Error(key + ' duplicate output ' + name);
    used.add(name.toLowerCase());
    if (verifyFiles) {
      const p = path.resolve(folder, name);
      const f = known(p);
      if (!f || f.real !== path.join(home ??= fs.realpathSync(folder), name) || f.hash !== file.sha256)
        throw Error(key + ' invalid file or hash ' + name);
    }
  }
  for (const [route, role] of Object.entries(asset.data.routes ?? {})) {
    if (!relativeFile(route).startsWith('world/') || !Object.hasOwn(asset.files,role))
      throw Error(key + ' invalid route ' + route);
  }
  validate?.(asset, folder, require);
  return asset;
}

// Windows refuses to rename what a virus scanner, an indexer or a file watcher
// holds open for a moment. Wait and try again, for two seconds at most; every
// other failure, and one that lasts, is thrown as before.
export function move(from, to, rename = fs.renameSync) {
  for (let wait = 10, left = 2000; ; left -= wait, wait = Math.min(wait * 2, 320)) {
    try { return rename(from, to); }
    catch (e) {
      if (!['EPERM','EACCES','EBUSY'].includes(e.code) || left <= 0) throw e;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, wait);
    }
  }
}

// A published revision is immutable. An interrupted import never changes an
// existing revision or the catalog. Publishing the catalog is a separate step.
export function register(domains, {asset, files}, options = {}) {
  const final = path.resolve(domains, revisionPath(asset));
  const parent = path.dirname(final), temp = path.join(parent, '.candidate-' + randomUUID());
  const at = new Map();
  for (const [role, spec] of Object.entries(files)) {
    const file = relativeFile(spec.path);
    if (at.has(file)) throw new Error(`${file}: 두 역할(${at.get(file)}, ${role})에 적혀 있다. 하나만 남긴다`);
    at.set(file, role);
  }
  fs.mkdirSync(temp, {recursive:true});
  try {
    const outputs = {};
    for (const [role, spec] of Object.entries(files)) {
      const file = relativeFile(spec.path), to = path.join(temp, file);
      fs.mkdirSync(path.dirname(to), {recursive:true});
      if (spec.from) fs.copyFileSync(spec.from, to, fs.constants.COPYFILE_EXCL);
      else fs.writeFileSync(to, spec.bytes, {flag:'wx'});
      outputs[role] = { path: file, sha256: digest(to) };
    }
    const doc = verifyAsset({...asset, files: outputs}, temp, options);
    const bytes = jsonBytes(doc);
    if (options.expected && sha256(bytes) !== options.expected)
      throw Error('changed candidate ' + keyOf(doc));
    fs.writeFileSync(path.join(temp, 'asset.json'), bytes, {flag:'wx'});
    if (fs.existsSync(final)) {
      if (!fs.readFileSync(path.join(final, 'asset.json')).equals(bytes)) throw Error('revision conflict ' + keyOf(doc));
      return verifyAsset(doc, final, options);
    }
    move(temp, final);
    return doc;
  } finally {
    if (path.dirname(temp) === parent && path.basename(temp).startsWith('.candidate-') && fs.existsSync(temp))
      fs.rmSync(temp, {recursive:true});
  }
}
