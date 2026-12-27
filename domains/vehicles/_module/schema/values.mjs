// What is wrong with the values of a car (docs/values.md), in words for who made it: [{ what, fix }], [] when the game can take it. The game itself never asks: what gets past this drives.
//   faultsOf(info, driving)     info: the .json of the car, driving: its engine and gearbox (from the .json, or about.json)
import { axlesOf, specOf } from '../../../../engines/vehicle-physics/api.mjs';
import { looksOf, LOOKS } from '../runtime/wheels.js';
import { clustersOf } from './clusters.mjs';
import { exhaustsOf } from './exhausts.mjs';
import { jointsOf } from './joints.mjs';
import { lightsOf } from './lights.mjs';
import { motorOf } from './motor.mjs';
import { soundsOf } from './sounds.mjs';
const num = v => typeof v === 'number' && Number.isFinite(v), within = (v, [a, b]) => num(v) && v >= a && v <= b, list = v => Array.isArray(v), three = v => list(v) && v.length === 3 && v.every(num), round = v => +v.toFixed(3);
/** names that a thing may have, each with what it must be: [test, in words] */
const range = (a, b, unit = '') => [v => within(v, [a, b]), `${a}~${b}${unit && ' ' + unit}`], flag = [v => typeof v === 'boolean', 'true 또는 false'], either = (...of) => [v => of.some(([ok]) => ok(v)), of.map(o => o[1]).join(', 또는 ')], word = [v => typeof v === 'string' && /^[\w-]{1,32}$/.test(v), '영문자, 숫자, _, -로 된 이름'], place = [three, '[x, y, z] (m)'];
const WHEEL = { name: [v => /^wheel_\w{1,16}$/.test(v), 'wheel_로 시작하는 이름'], at: place, radius: range(.08, 1.3, 'm'), width: range(.03, 1.5, 'm'), right: flag, steer: either(flag, range(-1, 1)), drive: either(flag, range(0, 10)), brake: range(0, 3), hand: flag, spring: [v => v && typeof v === 'object' && !list(v), '{ "hz", "damping", "rises" }'], mass: range(1, 2000, 'kg'), look: word };
const SPRING = { hz: range(.5, 8, 'Hz'), damping: range(.05, 2), rises: range(.01, 1, 'm') };
const GRIP = { dry: [.4, 2.2], loose: [.2, 1.2] };
const DRIVING = { powerKw: range(2, 2000), torqueNm: range(5, 20000), redline: range(1000, 25000), idle: range(1, 1500), reverse: range(.5, 30), final: range(.8, 30), drag: range(.1, 2), frontShare: range(.2, .8), gears: [v => list(v) && v.length > 0 && v.every((g, i) => g > 0 && !(i && g >= v[i - 1])), '1단부터 차례로 작아지는 기어비'], electric: flag, down: [v => v && typeof v === 'object' && !list(v) && within(v.area, [0, 12]) && within(v.front, [0, 1]) && Object.keys(v).length === 2, '{ "area": 누르는 힘의 넓이 0~12 m², "front": 앞 축의 몫 0~1 }'], torque: [v => list(v) && v.length > 1 && v.every((q, i) => list(q) && q.length === 2 && q.every(num) && q[0] >= 0 && q[1] >= 0 && !(i && q[0] <= v[i - 1][0])), '회전수가 커지는 차례의 [[rpm, Nm], …], 둘 이상'], centre: place,
  locks: range(0, 1), abs: flag, stable: flag, gearbox: [v => v === 'auto' || v === 'manual', '"auto"나 "manual"'], limiter: range(4, 40, 'Hz'), motor: [v => v !== null && typeof v === 'object', '엔진의 소리를 만드는 값. docs/values.md 27-2'], grip: [v => v && typeof v === 'object' && !list(v) && Object.keys(v).length > 0 && Object.entries(v).every(([k, x]) => k in GRIP && within(x, GRIP[k])), '{ "dry": 마른 길 0.4~2.2, "loose": 풀밭과 자갈 0.2~1.2 }. 보통 타이어는 0.95와 0.5'] };
/** what may be asked for: a thing of the game itself is not made here, it is asked for in words (the form of a pull request has a place for it) */
const ASK = 'PR의 "게임에 바라는 것"에 글로 적으세요.';
/** the names docs/values.md has settled and the game does not read yet. One moves up from here when it does */
const LATER = { tracks: '궤도', 'driving.grip.wet': '젖은 길의 마찰' };
const later = (k, say) => say(`${k}(${LATER[k]})는 규칙만 정해졌고 아직 게임이 읽지 않습니다`, `빼세요. 어떻게 되기를 바라는지는 ${ASK}`);
/** what stands at the top of a car's file: measured by the tool that writes it, or said by who makes it */
const TOP = new Set(['form', 'kind', 'made', 'file', 'size', 'scale', 'wheels', 'wheelbase', 'track', 'box', 'mass', 'drive', 'steer', 'lifted', 'triangles', 'materials', 'pictures', 'source', 'doors', 'steering', 'seats', 'sounds', 'engine', 'levels', 'joints', 'controls', 'lights', 'ahead', 'clusters', 'driving', 'middle', 'pieces', 'exhausts', 'pops', 'boost']);
function top(info, say) {
  for (const k of Object.keys(info)) if (LATER[k]) later(k, say); else if (!TOP.has(k)) say(`${k}는 모르는 이름입니다`, `오타가 아니면 빼세요. 게임이 새로 해 주기를 바라는 것은 ${ASK}`);
  if (info.form !== undefined && info.form !== 1) say(`form이 ${JSON.stringify(info.form)}입니다`, '지금은 1뿐입니다. 안 적어도 됩니다.');
}
/** every name of a thing and its value */
function told(thing, NAMES, must, where, say) {
  for (const k of must) if (thing[k] === undefined) say(`${where}${k}가 없습니다`, `${NAMES[k][1]}`);
  for (const [k, v] of Object.entries(thing)) if (v === undefined) continue; else if (LATER[where + k]) later(where + k, say); else if (!NAMES[k]) { const like = Object.keys(NAMES).find(n => n.toLowerCase() === k.toLowerCase() || n.startsWith(k) || k.startsWith(n)); say(`${where}${k}는 모르는 이름입니다`, like ? `${like}를 말하는 것이면 고쳐 쓰세요.` : `쓸 수 있는 이름: ${Object.keys(NAMES).join(' ')}`); } else if (!NAMES[k][0](v)) say(`${where}${k}가 ${JSON.stringify(v)}입니다`, `${NAMES[k][1]}이어야 합니다.`);
}
/** why the engine will not have it (engines/vehicle-physics/runtime/spec.js) */
const REFUSED = [
  [/stand in one line/, '바퀴가 한 줄로 서 있어 넘어집니다', '셋 이상이 삼각형을 이루게 놓으세요. 두 바퀴로 서는 것은 아직 받지 않습니다.'],
  [/hangs in the air/, '무게중심이 바퀴 밖으로 쏠려 뜨는 바퀴가 있습니다', 'driving.centre의 x와 z를 바퀴들의 가운데로 옮기세요.'],
  [/does not turn/, '이렇게 꺾으면 차가 돌지 않습니다', '앞쪽 바퀴가 뒤쪽 바퀴보다 많이 꺾여야 합니다. 뒷바퀴를 함께 꺾으려면 음수로 적으세요.'],
  [/two axles, driven and steered/, '굴리는 바퀴와 꺾이는 바퀴가 있어야 하고 축은 둘 이상이어야 합니다', '바퀴마다 drive와 steer를 적으세요.'],
];
function wheels(info, say) {
  const W = info.wheels; if (!list(W) || W.length < 3 || W.some(w => !w || typeof w !== 'object')) return say(`wheels에 바퀴가 ${list(W) ? W.length : 0}개입니다. 셋 이상이어야 합니다`, '본보기: { "name": "wheel_FL", "at": [0.81, 0.333, 1.509], "radius": 0.333, "width": 0.235, "steer": true, "drive": true, "right": false }.');
  const names = new Set(); let well = true; const bad = (...a) => { well = false; say(...a); };
  W.forEach((w, i) => { const where = `wheels의 ${w.name ?? `${i + 1}번째`}: `; told(w, WHEEL, ['name', 'at', 'radius', 'width'], where, bad); if (names.has(w.name)) bad(`${w.name}이 둘입니다`, '바퀴마다 이름이 달라야 합니다.'); names.add(w.name); if (w.spring && typeof w.spring === 'object') told(w.spring, SPRING, [], where + 'spring.', bad);
    if (three(w.at) && Math.abs(w.at[0]) > .02 && !!w.right !== w.at[0] < 0) bad(`${where}right가 ${!!w.right}인데 x가 ${w.at[0]}입니다`, '왼쪽은 +x입니다. 오른쪽 바퀴에는 "right": true를 적습니다. 왼쪽 바퀴의 모양을 반 바퀴 돌려 그립니다.'); });
  for (const w of W) if (w.look !== undefined && !names.has(w.look)) bad(`${w.name}의 look이 가리키는 ${w.look}이 없습니다`, 'look은 모양을 가진 바퀴의 이름입니다.');
  if (well && looksOf(W).length > LOOKS) bad(`바퀴의 모양이 ${looksOf(W).length}가지입니다. ${LOOKS}가지까지입니다`, '같은 모양의 바퀴는 look으로 하나를 함께 쓰세요. 모양 하나마다 그리기가 한 번씩 늘어납니다.');
  if (!well) return false; const axles = axlesOf(W), first = axles.find(a => a.of.some(i => W[i].steer)); let right = null; try { right = specOf({ length: 1, width: 1, height: 1, massKg: 1, steerRad: 1, wheels: W }, { powerKw: 1, torqueNm: 1, redline: 1, idle: 1, gears: [1], reverse: 1, final: 1, drag: 1, frontShare: .5 }).wheels; } catch { /* said below, with the values of this car */ }
  for (const a of axles) if (a !== first) for (const i of a.of) if (W[i].steer === true) bad(`${W[i].name}은 맨 앞 축이 아닌데 steer가 true입니다`, `꺾이는 몫을 숫자로 적으세요.${right ? ` 모든 바퀴가 한 점을 돌게 하려면 ${round(right[i].steer)}입니다.` : ''}`);
  return well;
}
function driving(v, say) {
  if (!v || typeof v !== 'object') return say('driving이 없음 (엔진, 기어, 공기저항)', 'about.json의 car.driving에 적습니다.'); let well = true; const bad = (what, fix) => { well = false; say(what, fix); };
  if (v.grip?.wet !== undefined) { later('driving.grip.wet', bad); return false; }
  told(v, DRIVING, ['redline', 'idle', 'gears', 'reverse', 'final', 'drag', ...(v.torque ? [] : ['powerKw', 'torqueNm']), ...(v.centre ? [] : ['frontShare'])], 'driving.', bad); if (!well) return false;
  if (v.motor !== undefined && !motorOf(v.motor, !!v.electric, say)) well = false;
  if (v.torque) { const end = v.torque.at(-1)[0]; if (v.torque[0][0] > v.idle * 1.5 || end < v.redline * .7) bad(`driving.torque가 ${v.torque[0][0]}~${end} rpm만 말합니다`, `공회전 ${v.idle}에서 최고 회전 ${v.redline}까지 적으세요. 그 밖은 끝 값을 씁니다.`); }
  else { const end = v.powerKw * 1000 / (v.torqueNm * v.redline * Math.PI / 30); if (end < .2 || !v.electric && end > 1.15) bad(`driving: 최고 회전에서 남는 힘이 최대 토크의 ${end.toFixed(2)}배입니다`, '출력, 토크, 회전수 가운데 하나가 맞지 않습니다.'); }
  return well;
}
export function faultsOf(info, engine = info.driving) {
  const out = [], say = (what, fix) => { out.push({ what, fix }); }, W = wheels(info, say), D = driving(engine, say); top(info, say); if (W) { jointsOf(info, say); lightsOf(info, say); clustersOf(info, say); soundsOf(info, say); exhaustsOf(info, engine, say); }
  if (W && D && info.size && num(info.mass) && num(info.steer)) try { specOf({ ...info.size, massKg: info.mass, steerRad: info.steer * Math.PI / 180, wheels: info.wheels }, engine); } catch (e) { const [, what, fix] = REFUSED.find(([re]) => re.test(e.message)) ?? [, '이 값으로는 몰 수 없습니다: ' + e.message, 'docs/values.md의 바퀴와 힘을 보세요.']; say(what, fix); }
  return out;
}
/** only the engine and the gearbox, as lines */ export const faults = v => { const out = []; driving(v, (what, fix) => out.push(what + '. ' + fix)); return out; };
