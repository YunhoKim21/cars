import { graphFields } from './reference.js';
import { orderByInputs } from './generator.mjs';
import { isDeepStrictEqual } from 'node:util';
import path from 'node:path';
import { checkFrame } from './placement.mjs';
import { read, keyOf, revisionPath, verifyAsset, digest, relativeFile } from './asset.mjs';

// Validate both kinds of edge against the full registry. Only build inputs
// participate in the topological sort. Links need a target, not a build order.
export function checkGraph(entries,capabilities) {
  orderByInputs(entries,keyOf,e=>(e.dependencies ?? []).map(keyOf));
  const map=new Map(entries.map(e=>[keyOf(e),e]));
  for (const e of entries) {
    const refs=[...(e.dependencies ?? []),...Object.values(e.links ?? {})];
    for (const ref of refs) {
      const key=keyOf(ref), target=map.get(key);
      if (!target) throw Error(keyOf(e)+' missing linked revision '+key);
      if (ref.sha256!==undefined && ref.sha256!==target.sha256)
        throw Error(keyOf(e)+' different catalog pin '+key);
      if (capabilities) for (const cap of ref.require ?? []) {
        if (!capabilities(key).includes(cap)) throw Error(key+' missing capability '+cap);
      }
    }
  }
}

// Paths in the catalog are relative to the domains directory. A site stores only
// references, never absolute workstation paths or generator implementation names.
/** the whole index, and nothing that is made of it (core/site/trace.mjs): what a tool takes out is named by the site's own list and read as a file of its own, and both of these count */
const index = domains => (globalThis.untraced ?? (f => f()))(() => read(path.join(domains, 'catalog.json')));
export function openCatalog(domains, doc = index(domains)) {
  if (doc.schemaVersion !== 1 || !Array.isArray(doc.assets)) throw Error('unsupported catalog version');
  const entries = new Map();
  for (const item of doc.assets) {
    const key = keyOf(item);
    if (entries.has(key) || item.path !== revisionPath(item) + '/asset.json' || !/^[0-9a-f]{64}$/.test(item.sha256))
      throw Error('invalid or duplicate catalog entry ' + key);
    entries.set(key, item);
  }
  const loaded = new Map();
  function entry(ref) {
    const key = keyOf(ref), item = entries.get(key);
    if (!item) throw Error('missing revision ' + key);
    if (ref.sha256 !== undefined && ref.sha256 !== item.sha256) throw Error('different catalog pin (hash mismatch) ' + key);
    return item;
  }
  function get(ref) {
    const item = entry(ref);
    if (!loaded.has(item)) {
      const file = path.join(domains, item.path), dir = path.dirname(file);
      if (digest(file) !== item.sha256) throw Error('descriptor hash mismatch ' + keyOf(ref));
      const asset = read(file);
      if (keyOf(asset) !== keyOf(ref)) throw Error('wrong revision ' + keyOf(ref));
      verifyAsset(asset, dir, {verifyFiles:false});
      if (!isDeepStrictEqual(graphFields(item),graphFields(asset))) throw Error('wrong catalog edges '+keyOf(ref));
      loaded.set(item, { asset, dir, item });
    }
    return loaded.get(item);
  }
  function resolve(ref, role) {
    const {dir, asset} = get(ref), spec = asset.files[role];
    if (!spec) throw Error(keyOf(ref) + ' missing role ' + role);
    return path.join(dir, spec.path);
  }
  function verify(ref, options) {
    const {asset, dir} = get(ref);
    return verifyAsset(asset, dir, options);
  }
  // Validate every pin, including a second path to an already seen asset.
  // Expensive file checks are optional during selection, once per revision.
  function closure(refs, inspect) {
    const done=new Set(), active=new Set(), pending=[...refs];
    function visit(ref) {
      const key = keyOf(ref);
      if (active.has(key)) throw Error('cycle ' + [...active,key].join(' -> '));
      const {asset} = get(ref);
      for (const cap of ref.require ?? []) if (!asset.capabilities.includes(cap))
        throw Error(key + ' missing capability ' + cap);
      if (done.has(key)) return;
      active.add(key);
      asset.dependencies.forEach(visit);
      pending.push(...Object.values(asset.links ?? {}));
      inspect?.(ref);
      active.delete(key);
      done.add(key);
    }
    for (const ref of pending) visit(ref);
    return done;
  }
  // Create each object once. Only then connect named targets to the same
  // instances, allowing A -> B -> A without copying or recursive construction.
  function connect(refs,create,link) {
    const selected=closure(refs), instances=new Map();
    for (const key of selected) {
      const ref=entries.get(key);
      instances.set(key,create(get(ref).asset,ref));
    }
    for (const key of selected) {
      const {asset}=get(entries.get(key));
      for (const [role,ref] of Object.entries(asset.links ?? {}))
        link(instances.get(key),role,instances.get(keyOf(ref)));
    }
    return instances;
  }
  return { doc, entry, get, resolve, verify, closure, connect };
}

export function readSite(root, catalog, site = read(path.join(root, 'assets.json'))) {
  if (site.schemaVersion !== 1) throw Error('unsupported site assets version');
  const mounts = new Map();
  for (const ref of site.resources ?? []) {
    const {asset} = catalog.get(ref);
    for (const [route,role] of Object.entries(asset.data.routes ?? {})) {
      relativeFile(route);
      if (!asset.files[role]) throw Error('unknown resource role ' + role);
      if (!route.startsWith('world/') || route.includes('..') || mounts.has(route))
        throw Error('invalid or duplicate resource ' + route);
      mounts.set(route, { ref, role });
    }
  }
  const placements = new Map();
  for (const kind of Object.values(site.fleet?.kinds ?? {})) catalog.entry(kind.asset);
  for (const p of site.placements ?? []) {
    if (!/^[a-zA-Z0-9_-]+$/.test(p.id) || placements.has(p.id)) throw Error('invalid or duplicate placement ' + p.id);
    if (p.frame) checkFrame(p.frame);
    catalog.entry(p.asset);
    placements.set(p.id, p);
  }
  function resource(route) {
    relativeFile(route);
    const item = mounts.get(route);
    return item ? catalog.resolve(item.ref, item.role) : path.join(root, route);
  }
  function placement(id) {
    const p = placements.get(id);
    if (!p) throw Error('missing placement ' + id);
    return p;
  }
  function model(id, role = 'model') { return catalog.resolve(placement(id).asset, role); }
  return { catalog, root, site, mounts, placements, placement, resource, model };
}
