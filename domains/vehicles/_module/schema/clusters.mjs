// What may be wrong in what a car says of the inside of its lamps (docs/values.md 14-10), in words for who made it.
//   clustersOf(info, say) -> true when the game can take them       say(what, fix)
import { FRONT, PATTERNS, REAR } from '../../../../core/render/materials/lens-patterns.js';
const num = v => typeof v === 'number' && Number.isFinite(v), list = v => Array.isArray(v), thing = v => v && typeof v === 'object' && !list(v), part = v => num(v) && v >= -.5 && v <= 1.5, ROWS = 12;
const share = [part, '0~1의 몫'], metres = [v => num(v) && v >= 0 && v <= .2, '0~0.2 m'], lens = [v => list(v) && v.length === 3 && v.every(part), '[u, v, 반지름 m]'], lenses = [v => list(v) && v.length <= 4 && v.every(lens[0]), '[[u, v, 반지름 m], …] 넷까지'], box = [v => list(v) && v.length === 4 && v.every(part), '[u에서, u까지, v에서, v까지]'];
/** rows that begin with the name of a lamp; how many numbers come after it, the last one (how strong) may be left out */
const rows = (n, how) => lamps => [v => list(v) && v.length > 0 && v.length <= ROWS && v.every(q => list(q) && lamps.includes(q[0]) && (q.length === n || q.length === n + 1) && q.slice(1).every(part)), `[[등, ${how}, 세기], …] ${ROWS}줄까지, 등은 ${lamps.join(' ')} 가운데 하나`];
const bands = rows(5, 'u에서, u까지, v에서, v까지'), discs = rows(4, 'u, v, 반지름 m');
/** the numbers of each pattern (core/render/materials/lens-patterns.js) */
const NUMBERS = {
  loop: () => ({ inset: metres, thick: metres, strip: share, split: share, open: metres }), bulbs: () => ({ brake: lens, turn: lens, reverse: lens, strip: share, top: share }), rounds: () => ({ big: lens, small: lens }),
  bars: () => ({ at: [v => list(v) && v.length <= 4 && v.every(part), '[v, …] 넷까지'], thick: metres, low: share }), over: L => ({ bands: bands(L) }), discs: L => ({ discs: discs(L), bands: bands(L) }),
  fitted: () => ({ low: lenses, high: lenses, drl: box, turn: box, blink: share, rest: [thing, '다른 무늬 하나 { "pattern": … }'] }), projector: () => ({ low: lens, high: lens, drl: metres }),
};
const SIDE = { inside: [v => ['model', 'drawn', 'lower'].includes(v), '"model"(모델에 있는 속을 살린다), "drawn"(속을 그림으로 그린다), "lower"(아래쪽만 살린다)'], depth: [v => num(v) && v > 0 && v <= .3, '속의 깊이 0~0.3 m'], behind: [v => num(v) && Math.abs(v) <= .1, '덮개에서 그림까지 -0.1~0.1 m'], above: [v => num(v) && v >= 0 && v <= 3, '이 높이(m) 아래의 반사판은 등이 아니다'], edges: [v => v === 'straight', '"straight"'] }, BEAM = { beam: [v => list(v) && v.length === 2 && v.every(part), '하향등이 나오는 자리 [u, v]'] };
export function clustersOf(info, say) {
  let well = true; const bad = (what, fix) => { well = false; say(what, fix); }, C = info.clusters; if (C === undefined) return well;
  if (!thing(C)) { bad('clusters를 읽을 수 없습니다', '{ "front": { "pattern": "projector", "inside": "drawn", "depth": 0.05 }, "rear": { … }, "source": "diode" }'); return well; }
  const told = (own, NAMES, where) => { for (const [k, v] of Object.entries(own)) if (!NAMES[k]) bad(`${where}${k}는 모르는 이름입니다`, `쓸 수 있는 이름: ${Object.keys(NAMES).join(' ')}`); else if (!NAMES[k][0](v)) bad(`${where}${k}가 ${JSON.stringify(v)}입니다`, NAMES[k][1] + '이어야 합니다.'); };
  const drawn = (own, lamps, where, more = {}) => { const { pattern, rest, ...numbers } = own; if (!Object.hasOwn(PATTERNS, pattern)) return bad(`${where}pattern이 ${JSON.stringify(pattern)}입니다`, `쓸 수 있는 무늬: ${Object.keys(PATTERNS).join(' ')}`); const N = { ...NUMBERS[pattern](lamps), ...more }; told(rest === undefined ? numbers : { ...numbers, rest }, N, where);
    if (N.rest && thing(rest)) if (rest.pattern === 'fitted') bad(`${where}rest가 다시 fitted입니다`, 'rest는 over나 discs 같은 다른 무늬입니다.'); else drawn(rest, lamps, where + 'rest.'); };
  for (const [k, v] of Object.entries(C)) if (k === 'source') { if (v !== 'diode' && v !== 'bulb') bad(`clusters.source가 ${JSON.stringify(v)}입니다`, '"diode"(곧바로 켜진다)나 "bulb"(천천히 켜지고 꺼진다)입니다.'); }
    else if (k !== 'front' && k !== 'rear') bad(`clusters.${k}는 모르는 이름입니다`, '쓸 수 있는 이름: front rear source'); else if (!thing(v)) bad(`clusters.${k}를 읽을 수 없습니다`, '{ "pattern": …, "inside": …, "depth": … }');
    else { const where = `clusters.${k}.`, more = k === 'front' ? { ...SIDE, ...BEAM } : SIDE; if (v.pattern === undefined) told(v, more, where); else { drawn(v, k === 'front' ? FRONT : REAR, where, more); for (const n of ['inside', 'depth']) if (v[n] === undefined) bad(`${where}${n}이 없습니다`, SIDE[n][1]); } }
  return well;
}
