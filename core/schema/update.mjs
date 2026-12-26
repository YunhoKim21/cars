// Store new immutable revisions first, then publish their index and finally a
// site's references. A failed conversion cannot expose a half-built revision.
import fs from 'node:fs';
import path from 'node:path';
import { digest, revisionPath, refOf, keyOf, jsonBytes, move, writeAtomic } from './asset.mjs';
import { openCatalog, readSite, checkGraph } from './catalog.mjs';
import { graphFields } from './reference.js';

export function nextRevision(catalog, id) {
  let last = 0;
  for (const item of catalog.doc.assets)
    if (item.id === id && /^\d+$/.test(item.revision)) last = Math.max(last, Number(item.revision));
  return {id,revision:String(last + 1)};
}

function compare(a,b) {
  for (const k of ['id','revision']) {
    if (a[k] !== b[k]) return a[k] < b[k] ? -1 : 1;
  }
  return 0;
}

// A changed placement must show as itself in the site's history. Keep the
// file's own indent, and the exact text of every placement that did not change.
export function keepText(prior, doc) {
  const text = prior.toString(), pad = /^\{\r?\n( +)"/.exec(text)?.[1];
  if (!pad) return jsonBytes(doc);
  const show = value => JSON.stringify(value, null, pad), item = pad + pad;
  const blocks = text.split(/\r?\n/).reduce((out, line) => {
    if (line === item + '{') out.push([line]);
    else if (out.length && !out.at(-1).done) {
      out.at(-1).push(line);
      if (line === item + '}' || line === item + '},') out.at(-1).done = true;
    }
    return out;
  }, []).filter(b => b.done).map(b => b.join('\n').replace(/,$/, ''));
  const kept = new Map(blocks.map(b => [JSON.stringify(JSON.parse(b)), b]));
  const fresh = show(doc).split('\n'), out = [];
  for (let i = 0; i < fresh.length; i++) {
    if (fresh[i] !== item + '{') { out.push(fresh[i]); continue; }
    let end = i;
    while (!/^\},?$/.test(fresh[end].slice(item.length)) || !fresh[end].startsWith(item)) end++;
    const comma = fresh[end].endsWith(',') ? ',' : '';
    const block = fresh.slice(i, end + 1).join('\n').replace(/,$/, '');
    out.push((kept.get(JSON.stringify(JSON.parse(block))) ?? block) + comma);
    i = end;
  }
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  return Buffer.from(out.join('\n').replaceAll('\n', eol) + (text.endsWith('\n') ? eol : ''));
}

export async function updateSelection({domains, site, selection, generate}) {
  domains = path.resolve(domains);
  const index = path.join(domains,'catalog.json'), where = path.join(site.root,'assets.json');
  const before = fs.readFileSync(index), prior = fs.readFileSync(where);
  const equal = (bytes,doc) => JSON.stringify(JSON.parse(bytes)) === JSON.stringify(doc);
  if (!equal(before,site.catalog.doc) || !equal(prior,site.site)) throw Error('stale selection');
  const stage = fs.mkdtempSync(path.join(domains,'.draft-'));
  const moved = [];
  let published = false;
  try {
    const created = await generate(stage);
    const entries = created.map(asset => {
      const file = revisionPath(asset) + '/asset.json';
      const sha256 = digest(path.join(stage,file));
      return {...refOf(asset),path:file,sha256,...graphFields(asset)};
    });
    const assets = [...site.catalog.doc.assets,...entries].sort(compare);
    checkGraph(assets);
    const doc = {schemaVersion:1,assets};
    const fresh = () => fs.readFileSync(index).equals(before) && fs.readFileSync(where).equals(prior);
    if (!fresh()) throw Error('concurrent publication');
    for (const ref of created) {
      const rel = revisionPath(ref), dest = path.join(domains,rel);
      if (fs.existsSync(dest)) throw Error('revision conflict ' + keyOf(ref));
      fs.mkdirSync(path.dirname(dest),{recursive:true});
      move(path.join(stage,rel),dest);
      moved.push(rel);
    }
    const catalog = openCatalog(domains,doc);
    catalog.closure(entries);
    for (const item of entries) catalog.verify(item);
    readSite(site.root,catalog,selection);
    if (!fresh()) throw Error('concurrent publication');
    if (entries.length) {
      writeAtomic(index,jsonBytes(doc));
      published = true;
    }
    if (!equal(prior,selection)) writeAtomic(where,keepText(prior,selection));
    return created;
  } catch (e) {
    if (published) writeAtomic(index,before);
    for (const rel of moved.reverse()) move(path.join(domains,rel),path.join(stage,rel));
    throw e;
  } finally {
    if (path.dirname(stage) === path.resolve(domains) && path.basename(stage).startsWith('.draft-'))
      fs.rmSync(stage,{recursive:true});
  }
}
