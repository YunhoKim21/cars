// What may be wrong in the sounds a car says it makes (docs/values.md 26 to 29), in words for who made it.
//   soundsOf(info, say) -> true when the game can take them                 say(what, fix)
//   takesOf(info, { read: name -> its bytes or null, said }, say)           the recordings themselves, by the head of the file: kind, one channel, how long, how large, whether they were measured as they are, where they come from. said: car.sounds of about.json
//   headOf(bytes) -> { channels, rate, seconds } of an Ogg with Vorbis or Opus, or null
import { createHash } from 'node:crypto';
import { namesOf } from '../runtime/follow.js'; import { BUILT, FILE, filesOf, looping, wired } from '../runtime/takes.js'; import { follows, lined } from './follow.mjs'; import { handsOf } from './joints.mjs';
/** a car may bring so many files for its sounds, so many for its engine; bytes and s of one, s of all: what they weigh once they are unpacked (48000 numbers a second) */ export const MOST = { files: 16, engine: 16, bytes: 300 * 1024, seconds: 12, all: 60 };
const num = v => typeof v === 'number' && Number.isFinite(v), within = (v, a, b) => num(v) && v >= a && v <= b, three = v => Array.isArray(v) && v.length === 3 && v.every(num), list = v => v === undefined || v === null ? [] : [v].flat(), kb = n => Math.round(n / 1024) + ' KB', things = v => Array.isArray(v) && v.every(q => q && typeof q === 'object' && !Array.isArray(q));
const WORDS = ['name', 'file', 'at', 'on', 'by', 'after', 'when', 'every', 'beat', 'rise', 'fall', 'least', 'much', 'pitch', 'inside'], GOES = ['when', 'every', 'beat', 'rise', 'fall'], ONCE = ['least', 'much'], ENGINE = ['file', 'rpm', 'load', 'from'];
const files = (v, where, bad, many) => { const L = list(v); if (!L.length || !many && L.length > 1) bad(where + 'file이 없습니다', many ? '"beep.ogg"나 ["sigh-1.ogg", "sigh-2.ogg"]. 차 폴더의 sounds/에 있는 이름입니다.' : '"idle.ogg"처럼 하나를 적습니다. 차 폴더의 sounds/에 있는 이름입니다.'); for (const f of L) if (!FILE.test(f)) bad(`${where}파일 이름 ${JSON.stringify(f)}을 쓸 수 없습니다`, '영문 소문자, 숫자, -로 된 이름에 .ogg입니다. 폴더는 적지 않습니다. 언제나 sounds/에서 찾습니다.'); };
export function soundsOf(info, say) {
  let well = true; const bad = (what, fix) => { well = false; say(what, fix); }, S = info.sounds, E = info.engine;
  if (S !== undefined && !things(S)) bad('sounds가 목록이 아닙니다', '[{ "name": "beep", "file": "beep.ogg", "by": { "of": "reverse", "table": [[0, 0], [1, 1]] } }, …]'); else if (S) {
    const joints = Array.isArray(info.joints) ? info.joints.filter(j => j?.name) : [], J = new Set(joints.map(j => j.name)), names = namesOf({ wheels: info.wheels ?? [], doors: info.doors ?? [], joints }), hands = handsOf(info), seen = new Set();
    for (const [i, s] of S.entries()) {
      const where = `sounds의 ${s.name ?? `${i + 1}번째`}: `, wrong = (what, fix) => bad(where + what, fix), known = Object.hasOwn(BUILT, s.name);
      if (!/^[a-z][a-z0-9_]{0,23}$/.test(s.name ?? '')) wrong('이름이 바르지 않습니다', '영문 소문자로 시작하고 소문자, 숫자, _로 된 스물네 자까지입니다.'); else if (s.name === 'engine') wrong('엔진 소리는 여기에 적지 않습니다', '맨 위의 "engine": [{ "file", "rpm", "load": 0 | 1, "from": "engine" | "exhaust" }]에 적으세요.'); if (seen.has(s.name)) wrong('같은 이름이 둘입니다', '소리마다 이름이 달라야 합니다. 여러 벌 가운데 하나를 내려면 file에 목록으로 적으세요.'); seen.add(s.name);
      for (const k of Object.keys(s)) if (!WORDS.includes(k)) wrong(`${k}는 모르는 이름입니다`, k === 'volume' || k === 'gain' ? '크기는 재서 맞추므로 적지 않습니다. 이어지는 소리는 by의 표가, 한 번 나는 소리는 much가 그 안에서의 비율입니다.' : `쓸 수 있는 이름: ${WORDS.join(' ')}`); files(s.file, where, bad, true);
      if (s.at !== undefined && !three(s.at)) wrong(`at이 ${JSON.stringify(s.at)}입니다`, '차의 좌표 [x, y, z] (m)입니다. 안 적으면 엔진 자리입니다.'); if (s.on !== undefined && s.on !== 'body' && !J.has(s.on)) wrong(`on이 가리키는 ${JSON.stringify(s.on)}이 없습니다`, 'joints에 있는 이름입니다. 안 적으면 몸에 붙습니다.');
      if (s.inside !== undefined && !within(s.inside, 0, 1)) wrong(`inside가 ${JSON.stringify(s.inside)}입니다`, '0(밖에서 나는 소리)에서 1(차 안에서만 들리는 경고음)까지입니다.');
      if (s.by !== undefined && s.after !== undefined) wrong('by와 after가 함께 있습니다', '이어지는 소리면 by, 한 번 나는 소리면 after만 적으세요. 둘 다 필요하면 소리를 둘로 나누세요.');
      const w = wired(s, info), goes = w.by !== undefined; for (const k of goes ? ONCE : GOES) if (s[k] !== undefined) wrong(`${k}는 ${goes ? 'after로 한 번 나는' : 'by로 이어지는'} 소리에만 씁니다`, k === 'much' ? '이어지는 소리의 크기는 by의 표가 정합니다. 표의 나가는 값을 줄이세요.' : k === 'least' ? '이어지는 소리에는 다시 나기까지의 초가 없습니다. 빼세요.' : k === 'when' ? '값이 선을 넘는 순간은 after: { "of", "above" }입니다.' : `빼세요. 되풀이하는 것은 "by"입니다.`);
      if (!follows(known && s.by === undefined && s.after === undefined ? { ...s, after: [], by: undefined } : s, { where, names, hands, joints: J, must: !known }, say)) well = false;
      for (const [k, a, b, what] of [['pitch', .25, 4, '높이의 배수'], ['much', 0, 1, '크기']]) { const v = s[k]; if (v === undefined || within(v, a, b)) continue; const T = v?.table, given = v && typeof v === 'object' && Object.keys(v).every(q => ['of', 'joint', 'table'].includes(q)); if (!given || (v.of === undefined) === (v.joint === undefined) || !lined(T, x => within(x, a, b))) { wrong(`${k}를 읽을 수 없습니다`, `{ "of": 값, "table": [[들어온 값, ${what} ${a}~${b}], …] }이거나 { "joint": 관절, "table": … }입니다. 늘 같으면 숫자 하나로 적습니다.`); continue; } if (v.of !== undefined && !names.of.has(v.of)) wrong(`${k}의 값 ${JSON.stringify(v.of)}은 없는 이름입니다`, '쓸 수 있는 이름은 docs/values.md의 11에 있습니다.'); if (v.joint !== undefined && !J.has(v.joint)) wrong(`${k}의 관절 ${JSON.stringify(v.joint)}이 없습니다`, 'joints에 있는 이름을 쓰세요.'); }
    }
  }
  if (E !== undefined && !things(E)) bad('engine이 목록이 아닙니다', '[{ "file": "idle.ogg", "rpm": 800, "load": 0, "from": "engine" }, …]'); else if (E) {
    const seen = new Set(); if (E.length > MOST.engine) bad(`engine에 녹음이 ${E.length}개입니다. ${MOST.engine}개까지입니다`, '회전수의 사이를 넓히세요. 이웃한 둘을 섞으므로 1.3배마다 하나면 됩니다.');
    for (const [i, e] of E.entries()) { const where = `engine의 ${i + 1}번째: `; for (const k of Object.keys(e)) if (!ENGINE.includes(k)) bad(`${where}${k}는 모르는 이름입니다`, `쓸 수 있는 이름: ${ENGINE.join(' ')}`); files(e.file, where, bad, false); if (!within(e.rpm, 100, 25000)) bad(`${where}rpm이 ${JSON.stringify(e.rpm)}입니다`, '녹음할 때의 회전수입니다. 100~25000.'); if (e.load !== 0 && e.load !== 1) bad(`${where}load가 ${JSON.stringify(e.load)}입니다`, '1은 밟아서 끄는 소리, 0은 발을 떼고 끌려가는 소리입니다.'); if (e.from !== undefined && !['engine', 'exhaust'].includes(e.from)) bad(`${where}from이 ${JSON.stringify(e.from)}입니다`, '"engine"이나 "exhaust"입니다. 안 적으면 "engine".'); const key = [e.rpm, e.load, e.from ?? 'engine'].join(); if (seen.has(key)) bad(`${where}같은 회전수, 짐, 자리의 녹음이 둘입니다`, '하나만 두세요.'); seen.add(key); }
  }
  if (well && S) { const n = filesOf({ sounds: S }).length; if (n > MOST.files) bad(`소리 파일이 ${n}개입니다. ${MOST.files}개까지입니다`, '여러 벌(file의 목록)을 줄이세요.'); }
  return well;
}
export function headOf(b) {
  if (!b || b.length < 64 || b.toString('latin1', 0, 4) !== 'OggS') return null; const at = 27 + b[26], opus = b.toString('latin1', at, at + 8) === 'OpusHead', vorbis = b.toString('latin1', at, at + 7) === '\x01vorbis'; if (!opus && !vorbis) return null;
  const channels = b[at + (opus ? 9 : 11)], rate = opus ? 48000 : b.readUInt32LE(at + 12), end = b.lastIndexOf('OggS'); return { channels, rate, seconds: (Number(b.readBigInt64LE(end + 6)) - (opus ? b.readUInt16LE(at + 10) : 0)) / rate };
}
/** the name of what a file holds, as it stands beside its numbers */ export const mark = bytes => createHash('sha256').update(bytes).digest('hex').slice(0, 16);
/** heard at the seam: a jump half as large again as the largest step within the recording, ms of silence that is nowhere else in it (pipeline/takes.mjs) */ export const SEAM = { jump: 1.5, gap: 10 };
const MEASURE = 'npm run sounds -- cars/<이름> 이 재서 <이름>.json의 levels에 적습니다.';
export function takesOf(info, { read, said }, say) {
  const names = filesOf(info), L = info.levels ?? {}, round = looping(info); let all = 0;
  for (const f of names) {
    const b = read(f), where = `sounds/${f}: `; if (!b) { say(where + '파일이 없습니다', '차 폴더의 sounds/에 넣거나 값에서 빼세요.'); continue; }
    const h = headOf(b); if (!h || !(h.seconds > 0)) { say(where + 'ogg(Vorbis나 Opus)가 아닙니다', 'ffmpeg -i 원본 -ac 1 -ar 48000 -c:a libopus -b:a 64k 이름.ogg 로 만드세요. 이름만 바꾼 wav나 mp3는 읽지 못합니다.'); continue; } all += h.seconds;
    if (h.channels !== 1) say(where + `채널이 ${h.channels}개입니다. 모노 하나여야 합니다`, '어디서 들리는지는 세계가 셈합니다. ffmpeg에 -ac 1을 주어 하나로 섞으세요.'); if (b.length > MOST.bytes) say(where + `${kb(b.length)}입니다. ${kb(MOST.bytes)}까지입니다`, '짧게 자르거나 -b:a를 낮추세요.'); if (h.seconds > MOST.seconds) say(where + `${h.seconds.toFixed(1)}초입니다. ${MOST.seconds}초까지입니다`, '이어지는 소리는 이음매 없이 되풀이되는 몇 초면 됩니다.');
    const l = L[f]; if (!l || !(l.loud > 0) || l.of !== mark(b)) { say(where + (l ? '잰 뒤에 파일이 바뀌었습니다' : '크기를 아직 재지 않았습니다'), MEASURE + ' 크기는 만든 사람이 정하지 않고 재서 맞춥니다.'); continue; }
    if (l.loud < .003) say(where + '너무 작게 녹음되었습니다', '가장 큰 곳이 0.5쯤 되게 키우고 다시 재세요. 이대로 키우면 잡음도 함께 커집니다.'); if (!round.has(f)) continue;
    if (!(l.jump <= SEAM.jump)) say(where + `되풀이할 때 이음매에서 딱 소리가 납니다 (끝에서 처음으로 뛰는 폭이 그 안의 가장 큰 걸음의 ${l.jump}배)`, '끝과 처음을 0.05초쯤 겹쳐 섞거나, 한 바퀴가 딱 떨어지는 길이로 자르세요. 원본은 이어지는데 이렇게 나오면 -c:a libopus로 만드세요. Vorbis는 짧은 파일의 끝이 몇 ms 잘립니다.'); if (!(l.gap < SEAM.gap)) say(where + `되풀이할 때 이음매가 ${l.gap} ms 비어 들립니다`, '앞뒤의 빈 곳과 잦아드는 끝을 잘라 내세요. mp3를 거친 파일은 앞에 빈 곳이 생깁니다.');
  }
  if (all > MOST.all) say(`소리가 모두 ${all.toFixed(0)}초입니다. ${MOST.all}초까지입니다`, '펴 놓으면 1초가 0.2 MB입니다. 줄이세요.'); for (const f of Object.keys(L)) if (!names.includes(f)) say(`levels에 쓰지 않는 ${f}이 있습니다`, MEASURE);
  for (const f of names) { const o = said?.[f], where = `about.json의 car.sounds에 ${f}`; if (!o || typeof o !== 'object') say(where + '이 없습니다', `어디서 온 소리인지 파일마다 적으세요: "${f}": { "from": "직접", "how": "무엇을 어떻게 녹음하거나 만들었나" }이거나 "${f}": { "from": "CC0", "title": "…", "author": "…", "url": "https://…" }. 게임이나 영상에서 딴 소리, CC BY나 "무료"인 소리는 받지 않습니다.`); else if (o.from === '직접' ? !(typeof o.how === 'string' && o.how.trim()) : o.from !== 'CC0' || ![o.title, o.author].every(v => typeof v === 'string' && v.trim()) || !/^https:\/\/\S+$/.test(o.url ?? '')) say(`${where}의 출처가 바르게 적혀 있지 않습니다`, '"from"은 "직접"(how를 함께)이거나 "CC0"(title, author, url을 함께)입니다. 다른 조건의 소리는 받지 않습니다.'); }
}
