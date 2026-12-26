// A car as one line of the list the game reads (docs/format.md), from its two files. The same for the server on one's own computer (serve.mjs), the page of merged cars (site.mjs) and the look at a pull request (apps/contribute/view/pr.js): no Node in here.
//   entry({ name, info, about, has(file) })     about: null when there is none
import { FILE, filesOf } from '../../../domains/vehicles/_module/runtime/takes.js';
export const entry = ({ name, info, about, has }) => {
  const near = { body: name + '-near.glb', head: 'head.glb', tail: 'tail.glb' }; // right in front of the eye: only where a car has all three
  return { class: 'car', name: about?.name ?? name, size: info.size, share: 1, mass: info.mass, model: `models/${name}.glb`, ...(Object.values(near).every(has) ? { near: Object.fromEntries(Object.entries(near).map(([k, f]) => [k, `made/${name}/${f}`])) } : {}), ...sounds(name, info, has), placeholder: 'sedan', driving: info.driving ?? about?.car?.driving };
};
/** its own recordings, by their name */ const sounds = (name, info, has) => { const L = filesOf(info).filter(f => FILE.test(f) && has('sounds/' + f)); return L.length ? { sounds: Object.fromEntries(L.map(f => [f, `made/${name}/sounds/${f}`])) } : {}; };
/** what the list of things says of it */
export const facts = (info, about) => [about?.made?.by, about?.licence, ...(info ? [`${info.size?.length} × ${info.size?.width} × ${info.size?.height} m`, `삼각형 ${['lod0', 'lod1', 'lod2', 'lod3'].map(k => info.triangles?.[k]).join(' / ')}`] : [])].filter(Boolean);
/** the pages it is looked at in, under the folder of its kind */
export const pages = name => [['몰아 보기', `/cars/drive?car=${name}`], ['살펴보기', `/cars/look?car=${name}`]];
