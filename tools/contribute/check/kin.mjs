// A car that was built after another one here (domains/vehicles/_module/docs/variations.md, "이어 지은 차"): about.json says car.base, the car whose scripts it took over (domains/vehicles/_module/pipeline/made/family.py). It is a whole car with files of its own and is checked like any other (car.mjs); here only what ties it to that one is asked.
//   kin(thing, info, tell)        thing: as car.mjs has it, info: its .json
//   sharedOf(mine, base) -> 0..1    GLB files (readGlb): how many of the triangles near by (LOD0 and LOD1, with doors and wheels) lie corner for corner where the base has one too. The game keeps those once for both (runtime/family.js)
import fs from 'node:fs'; import path from 'node:path'; import { readGlb } from '../../../core/kit/binary.mjs'; import { read } from './folder.mjs'; import { beside } from './variation.mjs';
const DOC = 'domains/vehicles/_module/docs/variations.md', LEAST = .4 /* below that it is hardly the same car */, NEAR = /\.LOD[01]$|^(?!.*\.LOD\d$)/;
function triangles(g) {
  const out = new Map(), J = g.json, seen = new Set(); for (const n of J.nodes) { if (n.mesh == null || !NEAR.test(n.name ?? '')) continue; const part = /^wheel/.test(n.name) ? 'wheel' + (/\.LOD1$/.test(n.name) ? 1 : 0) : n.name, at = /^wheel/.test(n.name) ? '' : (n.translation ?? []).join(); if (seen.has(n.mesh)) continue; seen.add(n.mesh);
    for (const p of J.meshes[n.mesh].primitives) { const P = g.read(p.attributes.POSITION), I = p.indices == null ? null : g.read(p.indices), role = J.materials?.[p.material]?.name ?? '', corner = i => `${P[i * 3]},${P[i * 3 + 1]},${P[i * 3 + 2]}`; for (let i = 0, N = I ? I.length : P.length / 3; i < N; i += 3) { const k = `${part}|${at}|${role}|${[0, 1, 2].map(j => corner(I ? I[i + j] : i + j)).join('|')}`; out.set(k, (out.get(k) ?? 0) + 1); } } }
  return out;
}
export function sharedOf(mine, base) { const A = triangles(mine), B = triangles(base); let all = 0, same = 0; for (const [k, n] of A) { all += n; same += Math.min(n, B.get(k) ?? 0); } return all ? same / all : 0; }
export function kin(thing, info, { bad, warn, facts }) {
  const { about, dir, name } = thing, { base: at } = about.car, own = thing.path; if (Object.hasOwn(about.car, 'wears')) return bad('variation', 'car.base와 car.wears가 함께 있습니다', `덧입히기만 하면 "of"와 "wears"를, 스크립트를 이어받아 지었으면 "base"만 적으세요. ${DOC}의 첫 표.`);
  const base = beside(thing, at); if (!base) return bad('variation', `바탕 차가 없습니다: ${at}`, '"base"에는 이 저장소에 있는 차를 <제조사>/<차>로 적습니다. 예: "base": "modern/andante".'); if (base.path === own) return bad('variation', 'base가 자기 자신입니다', '바탕으로 삼은 차를 적으세요.');
  const up = base.about?.car ?? {}; if (up.of !== undefined || up.base !== undefined) return bad('variation', `바탕 차 ${at}도 다른 차에서 나온 차입니다`, `맨 처음 차인 ${up.base ?? up.of}를 base에 적으세요. 스크립트는 그 차의 것을 이어받고, 필요한 것은 이 차의 make/에 옮겨 둡니다.`);
  if (base.about?.licence === 'CC-BY-4.0' && about.licence === 'CC0-1.0') bad('about.json', '바탕 차가 CC BY인데 이 차는 CC0입니다', 'licence를 CC-BY-4.0으로 적으세요. 바탕 차의 모양과 스크립트 위에 지은 것입니다.');
  const [was] = read(path.join(base.dir, base.name + '.json')), share = sharedOf(readGlb(path.join(dir, name + '.glb')), readGlb(base.model)); Object.assign(facts, { base: at, shared: +share.toFixed(3) });
  if (share < LEAST) warn('variation', `가까운 모양의 삼각형 가운데 바탕 차와 똑같은 것이 ${Math.round(share * 100)}%뿐입니다`, was?.middle !== undefined && info.middle !== was.middle ? `차의 가운데(json의 middle)가 ${was.middle}에서 ${info.middle}로 옮겨져 모든 점이 함께 움직였습니다. 길어진 범퍼는 겉면(shape.py)을 당기지 말고 덧댄 부품으로 만들면 나머지가 그대로 남습니다. ${DOC}의 "얼마나 함께 쓰나".` : `겉면(shape.py)이나 판의 윤곽을 고치면 거기 닿은 것이 모두 새것이 됩니다. 부품만 바꿔서 되는지 보세요. 정말 다른 차면 car.base를 빼고 보통 차로 보내도 됩니다. ${DOC}의 "얼마나 함께 쓰나".`);
  const M = (i, a) => JSON.stringify((i?.driving ?? a?.car?.driving)?.motor ?? null); if (!info.engine && M(info, about) !== M(was, base.about)) warn('sounds', '엔진의 값(motor)이 바탕 차와 다른데 제 소리가 없습니다. 바탕 차의 소리가 납니다', `npm run engine -- ${own}`);
}
