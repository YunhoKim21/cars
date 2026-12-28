// The recordings a car brings with it (docs/values.md 26 to 29): their names, and what the names we have a meaning for are joined to. No import: the game, the list of cars, the check and the registration all ask here.
//   filesOf(info)        every file it names, each once: beep.ogg, in the folder sounds/ of the car
//   wired(sound, info)   the sound with what it follows; one with a name of BUILT that says nothing itself follows what we follow with ours
//   inherited(kinds)     the cars of a list by their kind: one that was built after another (kin: that one's kind) has its recordings too, beside its own. What is heard of them says its .json, or that one's (list.js)
const list = v => v === undefined || v === null ? [] : [v].flat(), all = of => ({ by: { of, table: [[0, 0], [1, 1]] }, rise: .015, fall: .015 });
/** name -> what it follows. A car that brings one of these is heard with it instead of with ours */
export const BUILT = { horn: () => all('horn'), reverse: () => all('reverse'), door: info => ({ after: (info.doors ?? []).map(d => d.name).filter(n => /^door_/.test(n)).map(n => n + '.shuts') }), start: () => ({ after: 'starts' }), pop: () => ({ after: 'pops' }) };
export const wired = (s, info) => s.by === undefined && s.after === undefined && Object.hasOwn(BUILT, s.name) ? { ...BUILT[s.name](info), ...s } : s;
export const filesOf = info => [...new Set([...list(info?.sounds), ...list(info?.engine)].flatMap(s => list(s?.file)).filter(f => typeof f === 'string'))];
/** those that go round and round: their seam is looked at */
export const looping = info => new Set([...list(info?.sounds).filter(s => s && wired(s, info).by !== undefined), ...list(info?.engine)].flatMap(s => list(s?.file)));
export function inherited(kinds) { for (const [id, k] of Object.entries(kinds)) { if (!k.kin) continue; const base = kinds[k.kin]; if (!base || base.kin || base.of || k.kin === id) { delete k.kin; continue; } if (base.sounds) k.sounds = { ...base.sounds, ...k.sounds }; } return kinds; }
/** what such a file may be called */ export const FILE = /^[a-z0-9][a-z0-9-]{0,40}\.ogg$/;
