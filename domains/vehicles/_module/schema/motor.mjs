// What may be wrong in what a car says of its engine for the sake of its sound (docs/values.md 27-2, driving.motor), in words for who made it. The sound is worked out of it by npm run engine -- cars/<name> (pipeline/engine).
//   motorOf(motor, electric, say) -> true when a sound can be made of it         say(what, fix)
const within = (v, a, b) => typeof v === 'number' && v >= a && v <= b, of = (a, b, unit, says) => [v => within(v, a, b), `${a}~${b}${unit && ' ' + unit}. ${says}`], flag = says => [v => typeof v === 'boolean', `true 또는 false. ${says}`];
/** the engines whose cylinders are known to fire in an order: how many, by the angle between the rows. 0: one row; V: any angle under 180 */ export const KNOWN = { 0: [1, 2, 3, 4, 5, 6], V: [6, 8, 10, 12], 180: [4, 6] };
export const COMBUSTION = { cylinders: [v => Number.isInteger(v) && v >= 1 && v <= 12, '기통 수. 1~6, 8, 10, 12'], bank: of(0, 180, '도', '두 줄 사이의 각. 한 줄이면 적지 않고, 수평대향은 180'), litres: of(.1, 9, 'L', '배기량'), diesel: flag('디젤이면 true'), turbo: flag('과급기가 있으면 true'),
  pipe: of(.4, 6, 'm', '엔진에서 소음기까지의 배기관'), tail: of(.15, 3, 'm', '소음기 뒤의 배기관. 짧을수록 높게 울린다'), intake: of(.15, 2, 'm', '공기를 들이마시는 관'), open: of(0, 1, '', '소음기를 얼마나 덜었나. 가족용 차 0, 경주차 1') };
export const PLUGGED = { poles: [v => Number.isInteger(v) && v >= 2 && v <= 24 && v % 2 === 0, '모터의 극 수. 2~24의 짝수'], teeth: [v => Number.isInteger(v) && v >= 9 && v <= 80, '모터 축에 달린 기어의 이. 9~80'], hum: [v => Array.isArray(v) && v.length > 0 && v.length < 7 && v.every(f => within(f, 80, 3000)), '천천히 갈 때 보행자에게 내는 소리의 음 [Hz, …]. 80~3000, 여섯까지'] };
export function motorOf(motor, electric, say) {
  let well = true; const bad = (what, fix) => { well = false; say('driving.motor: ' + what, fix); }, NAMES = electric ? PLUGGED : COMBUSTION; if (!motor || typeof motor !== 'object' || Array.isArray(motor)) { bad('값의 묶음이 아닙니다', electric ? '{ "poles": 8, "teeth": 23, "hum": [196, 294, 392] }' : '{ "cylinders": 4, "litres": 2.0, "turbo": true }'); return false; }
  for (const k of electric ? ['poles', 'teeth'] : ['cylinders', 'litres']) if (motor[k] === undefined) bad(`${k}가 없습니다`, NAMES[k][1]);
  for (const [k, v] of Object.entries(motor)) if (!NAMES[k]) bad(`${k}는 ${(electric ? COMBUSTION : PLUGGED)[k] ? electric ? '전기차에 없는 값입니다' : '전기차의 값입니다' : '모르는 이름입니다'}`, `쓸 수 있는 이름: ${Object.keys(NAMES).join(' ')}`); else if (!NAMES[k][0](v)) bad(`${k}가 ${JSON.stringify(v)}입니다`, NAMES[k][1] + '.');
  if (well && !electric) { const { cylinders: n, bank = 0 } = motor, L = bank === 180 ? KNOWN[180] : bank > 0 ? KNOWN.V : KNOWN[0]; if (!L.includes(n)) bad(`${bank === 180 ? '수평대향 ' : bank > 0 ? 'V' : '한 줄의 '}${n}기통이 불타는 차례를 모릅니다`, `아는 것: 한 줄 ${KNOWN[0].join(', ')}기통, V ${KNOWN.V.join(', ')}기통, 수평대향 ${KNOWN[180].join(', ')}기통.`); }
  return well;
}
