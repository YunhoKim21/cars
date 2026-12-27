// One thing looked at from all sides: its folder, its about.json, and then the check of its kind (kinds.mjs).
//   await examine(dir, kind) -> { path, kind, name, ok, findings: [{ rule, level: 'error' | 'warn', what, fix }], facts }
// Every finding says what is wrong and how to put it right, for an agent to read. Nothing of the thing is ever run here: its files are read as data.
import { files, thingAt, NAME } from './folder.mjs'; import { KINDS } from './kinds.mjs'; import { paper } from './about.mjs';
const PHOTO = /\.(?:jpe?g|png|webp|gif|heic|tiff?|psd|pdf|mp4|mov)$/i, COMMON = /^(?:about\.json|README\.md)$/, MAKE = /^make\/(?:parts\.glb|[\w./-]+\.(?:py|json|md|txt|mjs))$/;
export async function examine(dir, kind) {
  const K = KINDS[kind], thing = thingAt(dir, kind), findings = [], facts = {}, add = level => (rule, what, fix) => { findings.push({ rule, level, what, fix }); }, tell = { bad: add('error'), warn: add('warn'), facts, get fine() { return !findings.some(f => f.level === 'error'); }, /** is there a fault of one of these rules */ has: (...rules) => findings.some(f => f.level === 'error' && rules.includes(f.rule)) }, { bad, warn } = tell, M = await import(`./${kind}.mjs`) /* by its name: a package has the checks of its own kinds only */;
  if (K.pages.includes(thing.name)) bad('folder', `"${thing.name}"은 화면의 주소가 쓰는 이름입니다`, '다른 이름을 고르세요.');
  if (!NAME.test(thing.name)) bad('folder', `폴더 이름 "${thing.name}"을 쓸 수 없습니다`, `작은 영문자로 시작하고 영문자, 숫자, -만 씁니다. 예: ${K.folder}/river-one`);
  thing.files = files(dir); const { mine, most, all, need } = M.shape(thing.name); let total = 0;
  for (const { name: f, size, link } of thing.files) {
    if (link) { bad('folder', `${f}은 다른 곳을 가리키는 파일입니다`, '진짜 파일을 넣으세요.'); continue; } if (!f.startsWith('make/')) total += size;
    if (PHOTO.test(f)) bad('photo', `${f}: 사진이나 그림은 넣지 않습니다`, '참고한 사진, 도면, 화면은 저장소에 넣지 말고 주소만 about.json의 source에 적으세요.');
    else if (!mine(f) && !COMMON.test(f) && !MAKE.test(f)) warn('folder', `${f}: 쓰이지 않는 파일입니다`, `${K.word}의 파일은 ${need.join(', ')}과 있어도 되는 것들입니다. 만든 스크립트는 make/에 넣고 나머지는 지우세요.`);
    if (size > most(f)) bad('size', `${f}이 ${(size / 2 ** 20).toFixed(1)} MB입니다. ${(most(f) / 2 ** 20).toFixed(1)} MB까지입니다`, M.lighter);
  }
  facts.bytes = total; if (total > all) bad('size', `폴더가 모두 ${(total / 2 ** 20).toFixed(1)} MB입니다. ${(all / 2 ** 20).toFixed(0)} MB까지입니다`, '게임이 읽지 않는 것을 빼세요.');
  for (const f of need) if (!thing.files.some(q => q.name === f)) bad('folder', `${f}이 없습니다`, `파일 이름은 폴더 이름과 같아야 합니다: ${thing.path}/${f}`);
  if (thing.noAbout) bad('about.json', thing.noAbout === '없음' ? 'about.json이 없습니다. 누가 무엇을 보고 어떤 조건으로 만들었는지 적는 파일입니다' : 'about.json을 읽을 수 없습니다: ' + thing.noAbout, thing.noAbout === '없음' ? `${K.example}을 베껴 와 이것에 맞게 고치세요.` : 'JSON의 꼴을 고치세요(쉼표, 따옴표).'); else paper(thing, tell);
  await M.examine(thing, tell);
  return { path: thing.path, kind, name: thing.name, ok: tell.fine, findings, facts };
}
