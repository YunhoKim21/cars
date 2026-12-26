// Shared by the catalog, authoring tools and browsers. Only the last part
// names an asset. A domain may itself contain assets and child domains.
export const moduleDir = '_module';
export const isArea = name => typeof name==='string' && /^[a-z][a-z0-9-]*$/.test(name);
export function modulePath(domain) {
  if (typeof domain!=='string' || !domain.split('/').every(isArea))
    throw Error('Invalid domain '+domain);
  return domain+'/'+moduleDir;
}
const part = s => typeof s==='string' && /^[a-z0-9][a-z0-9_.-]*$/.test(s) && !s.endsWith('.');

export function splitId(id) {
  const areas=typeof id==='string' ? id.split('/') : [];
  const slug=areas.pop();
  if (!part(slug) || !areas.length || !areas.every(isArea)) throw Error('invalid asset reference '+id);
  return {domain:areas.join('/'),slug};
}

export function revisionPath({id,revision}) {
  const {domain,slug}=splitId(id);
  if (!part(revision)) throw Error('invalid asset reference '+id+'@'+revision);
  return modulePath(domain)+'/assets/'+slug+'/revisions/'+revision;
}

export const assetBase = ref => '/domains/'+revisionPath(ref)+'/';
export const keyOf = ref => ref.id+'@'+ref.revision;
export const refOf = ({id,revision})=>({id,revision});

// Dependencies are required to build. Named links are resolved after
// creation, so two independent objects can point back to one another.
export function graphFields(asset) {
  const related={};
  if (asset.dependencies?.length) related.dependencies=asset.dependencies;
  if (Object.keys(asset.links ?? {}).length) related.links=asset.links;
  return related;
}
