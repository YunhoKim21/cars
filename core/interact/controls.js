// The keys of what a thing lets its driver do (docs/play.md, 조작). The thing says { name, says, kind } and nothing of keys: one that was sent to us cannot take a key somebody else has, and the same name has the same key in every one of them.
//   const D = controls([{ name: 'bed', says: '짐칸', kind: 'push' }, { name: 'roof', says: '지붕', kind: 'switch' }])
//   desk.actions.push(...D.actions)     buttons and keys come of that, as with every other desk (core/viewer/desk.js, core/hud/touch.js)
//   D.wish(w)      what is held or was struck, as the desk hands it over      D.read({ yaw, pitch }) -> { bed: -1..1, roof: 0 | 1, turret: [yaw, pitch] }
// push: two keys, one for each way, for as long as it is held. switch: one key, on and off. aim: no key, it follows where he looks; one of them at the most.
/** names every maker means the same by. What is not here takes the row of numbers from the left, in the order it is written down */
export const NAMED = { boost: 'ShiftLeft', up: 'KeyE', down: 'KeyQ' }, HELD = new Set(['boost']);
export const ROW = Array.from({ length: 10 }, (_, i) => 'Digit' + (i + 1) % 10), KINDS = ['push', 'switch', 'aim'];
/** what is wrong with such a list, each in words the maker can go by; nothing: [] */
export function faults(list) {
  const L = [], names = new Set(); let row = 0, aims = 0;
  for (const { name, says, kind } of list) {
    if (!/^[a-z][a-zA-Z0-9]*$/.test(name ?? '')) L.push(`controls: 이름 ${JSON.stringify(name)}은 영문 소문자로 시작하는 한 낱말로 적는다`); else if (names.has(name)) L.push(`controls: ${name}이 둘이다. 하나만 남긴다`); names.add(name);
    if (!KINDS.includes(kind)) L.push(`controls.${name}: kind는 ${KINDS.join(', ')} 가운데 하나다`); if (!says || [...says].length > 8) L.push(`controls.${name}: says는 단추에 뜰 말이다. 여덟 자 안으로 적는다`);
    if (NAMED[name] ? false : kind === 'aim') aims++; else if (!NAMED[name]) row += kind === 'push' ? 2 : 1;
  }
  if (row > ROW.length) L.push(`controls: 숫자 키 ${ROW.length}개가 모자란다(${row}개가 든다). push는 둘, switch는 하나를 쓴다. 함께 움직여도 되는 것을 조작 하나로 묶는다`); if (aims > 1) L.push('controls: aim은 하나만 된다. 보는 쪽은 하나뿐이다');
  return L;
}
export function controls(list) {
  const bad = faults(list); if (bad.length) throw Error(bad.join('\n')); const on = new Map(list.map(c => [c.name, 0])), actions = []; let free = 0, held = {};
  for (const { name, says, kind } of list) {
    if (kind === 'aim') continue; const own = NAMED[name], row = { group: '이 차' };
    if (own) actions.push({ id: name, keys: [own], label: says, ...row });
    else if (kind === 'push') actions.push({ id: name + '+', keys: [ROW[free++]], label: says + ' ▲', ...row }, { id: name + '-', keys: [ROW[free++]], label: says + ' ▼', ...row });
    else actions.push({ id: name, keys: [ROW[free++]], label: says, press: true, state: () => on.get(name) === 1, ...row });
  }
  for (const a of actions) if (!a.press && NAMED[a.id] && !HELD.has(a.id)) a.press = true;
  return {
    actions,
    wish(w) { held = w ?? {}; for (const { name, kind } of list) if (kind === 'switch' && !NAMED[name] && held[name]) on.set(name, 1 - on.get(name)); },
    read(look) { return Object.fromEntries(list.map(({ name, kind }) => [name, kind === 'aim' ? [look?.yaw ?? 0, look?.pitch ?? 0] : NAMED[name] ? +!!held[name] : kind === 'push' ? +!!held[name + '+'] - +!!held[name + '-'] : on.get(name)])); },
  };
}
