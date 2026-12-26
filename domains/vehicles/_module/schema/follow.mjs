// What may be wrong in how a part, a lamp or a sound follows the car (docs/values.md 10 to 12, 26-1 to 26-3), in words for who made it. One check for all three (values.mjs).
//   follows(thing, { where, names: namesOf(info), hands: Set, must }, say) -> true when nothing is wrong       must: it has to follow something (a lamp, a sound; a joint may stand still)
const num = v => typeof v === 'number' && Number.isFinite(v), list = v => Array.isArray(v), near = (n, all) => [...all].find(k => k.toLowerCase() === String(n).toLowerCase()) ?? [...all].find(k => k.startsWith(String(n)) || String(n).startsWith(k));
/** a table of straight lines: [[in, out], …] */
export const lined = (v, out = num) => list(v) && v.length > 0 && v.every((q, i) => list(q) && q.length === 2 && num(q[0]) && out(q[1]) && !(i && q[0] < v[i - 1][0]));
const WAYS = '{ "hand": 조작 }, { "of": 값, "table": [[…]] }, { "of": 값, "on": …, "off": … }, { "joint": 관절, "table": [[…]] } 가운데 하나';
export function follows(q, { where, names, hands, joints = new Set(), must = false }, say) {
  let well = true; const bad = (what, fix) => { well = false; say(where + what, fix); };
  const value = (n, at) => { if (!names.of.has(n)) bad(`${at}의 값 ${JSON.stringify(n)}은 없는 이름입니다`, near(n, names.of) ? `${near(n, names.of)}를 말하는 것이면 고쳐 쓰세요.` : '쓸 수 있는 이름은 docs/values.md의 11에 있습니다.'); };
  const extra = (o, ok, at) => { for (const k of Object.keys(o)) if (!ok.includes(k)) bad(`${at}.${k}는 모르는 이름입니다`, `${at}에는 ${ok.join(', ')}만 씁니다.`); };
  for (const [i, b] of [q.by ?? []].flat().entries()) {
    const at = list(q.by) ? `by의 ${i + 1}번째` : 'by'; if (!b || typeof b !== 'object') { bad(`${at}를 읽을 수 없습니다`, WAYS + '입니다.'); continue; }
    if (b.hand !== undefined) { extra(b, ['hand'], at); if (!hands.has(b.hand)) bad(`${at}의 조작 ${JSON.stringify(b.hand)}이 controls에 없습니다`, `controls에 { "name": "${b.hand}", "says": "…", "kind": "push" 또는 "switch" }를 더하세요.`); }
    else if (b.joint !== undefined) { extra(b, ['joint', 'table'], at); if (!joints.has(b.joint)) bad(`${at}의 관절 ${JSON.stringify(b.joint)}이 없습니다`, 'joints에 있는 이름을 쓰세요.'); if (!lined(b.table)) bad(`${at}.table이 표가 아닙니다`, '[[관절의 자리, 나갈 값], …]이고 앞의 숫자가 커지는 차례입니다.'); }
    else if (b.of === undefined) bad(`${at}에 무엇을 따르는지가 없습니다`, WAYS + '입니다.');
    else { extra(b, ['of', 'table', 'on', 'off'], at); value(b.of, at); if (b.table !== undefined ? !lined(b.table) : !num(b.on) || !num(b.off)) bad(`${at}에 table이나 on과 off가 바르게 적혀 있지 않습니다`, '"table": [[들어온 값, 나갈 값], …] 또는 "on": 이 값에 이르면 끝까지, "off": 이 값으로 내려오면 되돌아감.'); }
  }
  for (const a of [q.after ?? []].flat()) if (typeof a === 'string') { if (!names.events.has(a)) bad(`after의 일 ${JSON.stringify(a)}은 없는 이름입니다`, near(a, names.events) ? `${near(a, names.events)}를 말하는 것이면 고쳐 쓰세요.` : `쓸 수 있는 일은 docs/values.md의 26-1에 있습니다.`); } else if (!a || !num(a.above) === !num(a.below)) bad('after를 읽을 수 없습니다', '일의 이름이거나 { "of": 값, "above": 숫자 } 또는 { "of": 값, "below": 숫자 }입니다.'); else { extra(a, ['of', 'above', 'below'], 'after'); value(a.of, 'after'); }
  if (q.when !== undefined) { if (!q.when || !num(q.when.from) && !num(q.when.to)) bad('when을 읽을 수 없습니다', '{ "of": 값, "from": 숫자, "to": 숫자 }입니다. 둘 가운데 하나만 적어도 됩니다.'); else { extra(q.when, ['of', 'from', 'to'], 'when'); value(q.when.of, 'when'); } }
  if (q.every !== undefined && !(num(q.every) && q.every >= .05 && q.every <= 600)) bad(`every가 ${JSON.stringify(q.every)}입니다`, '한 바퀴의 초입니다. 0.05~600.'); if (q.beat !== undefined && (!lined(q.beat) || q.beat[0][0] !== 0 || q.beat.at(-1)[0] !== 1 || q.beat.some(r => r[1] < 0 || r[1] > 1))) bad('beat가 표가 아닙니다', '[[0, …], …, [1, …]]: 한 바퀴를 0에서 1로 놓고 나갈 값도 0~1입니다.'); if (q.beat !== undefined && q.every === undefined) bad('beat는 있는데 every가 없습니다', '한 바퀴가 몇 초인지 every에 적으세요.');
  for (const k of ['rise', 'fall', 'lasts', 'least']) if (q[k] !== undefined && !(num(q[k]) && q[k] >= 0 && q[k] <= 600)) bad(`${k}가 ${JSON.stringify(q[k])}입니다`, '초입니다. 0 이상.');
  if (must && q.by === undefined && q.after === undefined) bad('언제인지가 없습니다', 'by(값을 따라 이어짐)나 after(일이 생긴 순간)를 적으세요.');
  return well;
}
