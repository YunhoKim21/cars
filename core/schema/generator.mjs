// Resolve the production plan before starting a generator. Only data crosses
// the publication boundary. Runtimes never load this module.
import { keyOf, splitId, digest, sha256, jsonBytes } from './asset.mjs';

export function orderByInputs(items, id, dependencies) {
  const map = new Map(), complete = new Set(), active = new Set(), order = [];
  for (const item of items) {
    const key = id(item);
    if (!key || map.has(key)) throw Error('duplicate output ' + key);
    map.set(key, item);
  }
  function visit(key) {
    if (complete.has(key)) return;
    if (active.has(key)) throw Error('cycle ' + [...active, key].join(' -> '));
    if (!map.has(key)) throw Error('missing input ' + [...active, key].join(' -> '));
    active.add(key);
    const item = map.get(key);
    for (const dependency of dependencies(item)) visit(dependency);
    active.delete(key);
    complete.add(key);
    order.push(item);
  }
  for (const key of map.keys()) visit(key);
  return order;
}

export function plan(requests, implementations, settings = {}) {
  const registry = new Map();
  for (const g of implementations) {
    if (!g.name || !g.version || !g.adapterVersion || !Array.isArray(g.inputs) ||
        !Array.isArray(g.outputs) || !Array.isArray(g.capabilities) || typeof g.run !== 'function')
      throw Error('incomplete generator ' + g.name);
    if (registry.has(g.domain+'#'+g.name)) throw Error('duplicate generator ' + g.name);
    registry.set(g.domain+'#'+g.name, g);
  }
  const owners = new Set();
  const selected = requests.map(req => {
    const {domain}=splitId(req.id);
    const name = req.generator ?? settings.assets?.[req.id] ?? settings.areas?.[req.area]?.[domain] ??
      settings.sites?.[req.site]?.[domain] ?? settings.defaults?.[domain];
    const g = registry.get(domain+'#'+name);
    if (!g || g.domain !== domain) throw Error(req.id + ': unavailable generator ' + name);
    for (const key of g.inputs) if (!Object.hasOwn(req.inputs ?? {}, key) || req.inputs[key] == null) throw Error(req.id + ': missing input ' + key);
    for (const cap of req.require ?? []) if (!g.capabilities.includes(cap)) throw Error(req.id + ': missing capability ' + cap);
    for (const role of req.outputs ?? g.outputs) {
      if (!g.outputs.includes(role)) throw Error(req.id + ': missing output ' + role);
      const key = keyOf(req) + '#' + role;
      if (owners.has(key)) throw Error('duplicate output ' + key);
      owners.add(key);
    }
    return { req, g };
  });
  return orderByInputs(selected, it => keyOf(it.req), it => (it.req.after ?? []).map(keyOf));
}

// Hash binary inputs as the original bytes, not their JSON representation.
// {file, sha256} pins a local file between planning and execution. Only the
// digest crosses the publication boundary, so a worktree path never leaks.
function inputHash(name, value) {
  if (ArrayBuffer.isView(value)) return sha256(new Uint8Array(value.buffer, value.byteOffset, value.byteLength));
  if (value instanceof ArrayBuffer) return sha256(new Uint8Array(value));
  if (typeof value?.file === 'string' && value.sha256 != null && digest(value.file) !== value.sha256)
    throw Error('changed source file for ' + name);
  return value?.sha256 ?? sha256(jsonBytes(value));
}

// A cache hit must meet the same input checks as a new build, without
// invoking the generator. Compare the whole record including both versions.
export function generatorRecord({req, g}) {
  const inputs = Object.entries(req.inputs ?? {}).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
    .map(([name, input]) => ({ name, sha256: inputHash(name, input) }));
  return { name:g.name, version:g.version, adapterVersion:g.adapterVersion,
    settings:req.settings ?? {}, inputs };
}

export async function produce(step) {
  const { req, g } = step;
  const generator = generatorRecord(step);
  const candidate = await g.run(req);
  const { asset, files } = candidate;
  if (keyOf(asset) !== keyOf(req)) throw Error(req.id + ': unexpected output ' + keyOf(asset));
  for (const role of req.outputs ?? g.outputs) if (!files?.[role]) throw Error(req.id + ': missing output ' + role);
  for (const cap of req.require ?? []) if (!asset.capabilities?.includes(cap)) throw Error(req.id + ': missing capability ' + cap);
  return { files, asset: { ...asset, generator } };
}
