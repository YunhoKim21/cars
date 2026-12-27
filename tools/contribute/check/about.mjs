// about.json: who made a thing, from what and under which terms. The same file, with the same fields, for every kind; what only its kind needs, and stands nowhere else, stands under the name of the kind ("car": { driving }; kinds.mjs `own`).
//   { kind, name, made: { by, url, with: [] }, licence, source: [{ what, from | title, author, licence, url }], changed: [[part, how]], <kind>: { ... } }
//   paper(thing, tell)     looks at the common fields      words(thing, text, tell)  at names that are not ours, in `text`: whatever the thing carries inside
//   asReal(about)         made like the real one and not altered yet (changed: []): it may stand in the garage, the game takes it once it is altered (../accept.mjs)
//   still(about, kind)    of what was made after something real: the parts that carry its looks and have not been altered
//   creditOf(about)        the source as the game's lists have it (domains/vehicles/_module/schema/fleet.mjs)
import fs from 'node:fs'; import { KINDS } from './kinds.mjs';
export const LICENCES = { 'CC0-1.0': 'https://creativecommons.org/publicdomain/zero/1.0/', 'CC-BY-4.0': 'https://creativecommons.org/licenses/by/4.0/', MIT: 'https://opensource.org/license/mit' }, WHAT = ['치수', '모양', '모델', '도구', '규칙', '상상'], USUAL = ['CC0-1.0', 'CC-BY-4.0'];
const WORDS = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url), 'utf8')), text = v => typeof v === 'string' && v.trim().length > 0;
export const asReal = about => Array.isArray(about?.changed) && !about.changed.length;
export const still = (about, kind) => asReal(about) || (about?.source ?? []).some(s => ['치수', '모양', '도구'].includes(s?.what)) ? (KINDS[kind]?.look ?? []).filter(p => !(Array.isArray(about?.changed) ? about.changed : []).some(c => Array.isArray(c) && String(c[0]).includes(p))) : [];
export function creditOf(about) {
  const from = (about.source ?? []).find(s => s.what === '모델'); // made of somebody else's model: it carries his name and his terms
  return { title: from?.title ?? about.name, author: [from?.author, about.made?.by].filter(Boolean).join(', '), by: about.made?.by, ...(about.made?.url ? { authorUrl: about.made.url } : {}), licence: about.licence, licenceUrl: LICENCES[about.licence], url: from?.url ?? about.made?.url ?? '', via: '기여 (PR)', changes: (about.changed ?? []).map(c => c.join(': ')).join('; ') };
}
export function paper({ kind, about }, { bad, warn }) {
  const K = KINDS[kind], say = (what, fix) => bad('about.json', what, fix), copy = `${K.example}이 본보기입니다.`;
  if (about.kind !== kind) say(`kind가 ${about.kind ? `"${about.kind}"입니다` : '없습니다'}`, `${K.folder}/ 안의 것은 "kind": "${kind}"입니다.`);
  if (!text(about.name) || about.name.length > 24) say('name(게임에 보이는 이름)이 없거나 너무 깁니다', '우리가 지은 이름을 24자 안으로 적으세요. 실제 상표나 제품의 이름은 쓰지 않습니다.');
  if (!text(about.made?.by)) say('made.by(만든 사람)가 없습니다', '이름이나 별명, GitHub 아이디 가운데 공개해도 되는 것을 적으세요. 게임의 만든 이 목록에 이대로 나옵니다.');
  // these become links on the page of sources, for everybody who plays
  for (const [k, v] of [['made.url', about.made?.url], ...(Array.isArray(about.source) ? about.source : []).map((s, i) => [`source[${i}].url`, s?.url])]) if (v && !(typeof v === 'string' && /^https?:\/\/[^\s"'<>]+$/.test(v) && URL.canParse(v))) say(`${k}이 주소가 아닙니다: ${String(v).slice(0, 60)}`, 'https://로 시작하는 주소만 적으세요. 없으면 비워 둡니다.');
  if (!Array.isArray(about.made?.with) || !about.made.with.length) say('made.with(만든 도구)가 없습니다', '쓴 도구와 AI를 적으세요. 예: ["pipeline/made", "Blender 5.3", "Claude Code"]');
  const may = K.licences ?? USUAL; if (!may.includes(about.licence)) say(`licence가 ${about.licence ? `"${about.licence}"입니다` : '없습니다'}`, `${K.word}에 쓸 수 있는 것은 ${may.join(', ')}입니다.${K.licences ? '' : ' 남의 모델에서 가져왔고 그것이 CC-BY면 이것도 CC-BY-4.0입니다.'}`);
  const S = Array.isArray(about.source) ? about.source : [];
  if (!S.length) say('source(무엇을 보고 만들었나)가 없습니다', `하나 이상 적으세요. 상상으로만 만들었으면 [{ "what": "상상", "from": "본뜬 것이 없음" }]. ${K.look ? '치수를 제원표에서 가져왔으면 [{ "what": "치수", "from": "제조사 제원표", "url": "https://…" }]' : '이미 있는 놀이의 규칙을 따랐으면 [{ "what": "규칙", "from": "어느 놀이" }]'}. ${copy}`);
  for (const [i, s] of S.entries()) {
    if (!WHAT.includes(s?.what)) say(`source[${i}].what이 ${s?.what ? `"${s.what}"입니다` : '없습니다'}`, '치수(숫자만), 모양(사진이나 실물을 봄), 모델(남의 3D 모델에서 면을 가져옴), 도구(이 저장소의 도구나 본보기에서 시작함), 규칙(이미 있는 놀이의 규칙을 따름), 상상 중 하나입니다.');
    else if (s.what === '모델') { for (const k of ['title', 'author', 'licence', 'url']) if (!text(s[k])) say(`source[${i}]: 남의 모델에서 가져왔는데 ${k}이 없습니다`, 'title, author, licence, url을 모두 적으세요. 비워 두면 저작자를 밝히는 조건(CC BY)을 어깁니다.'); if (s.licence && !/^(CC0-1\.0|CC-BY-[34]\.0)$/.test(s.licence)) say(`source[${i}]: ${s.licence}인 모델은 쓸 수 없습니다`, 'CC0나 CC BY만 됩니다. SA, NC, ND가 붙은 것, "개인용", 게임에서 뽑은 것은 안 됩니다.'); if (/^CC-BY/.test(s.licence ?? '') && about.licence === 'CC0-1.0') say('CC BY인 모델에서 가져온 것을 CC0로 낼 수 없습니다', 'licence를 CC-BY-4.0으로 바꾸세요.'); }
    else if (!text(s.from)) say(`source[${i}].from이 없습니다`, '어디서 보았는지 한 줄로 적으세요. 주소가 있으면 url에.');
  }
  // made after something real, or after a sample: first like it, then with looks of its own. The first step alone is told by an empty list
  const table = Array.isArray(about.changed) && about.changed.every(c => Array.isArray(c) && c.length === 2 && c.every(text)) ? about.changed : null, copied = S.some(s => ['치수', '모양', '도구'].includes(s?.what)), open = still(about, kind);
  if (about.changed && !table) say('changed의 꼴이 다릅니다', '[["그릴", "무엇을 어떻게 바꿨는지"], …]처럼 두 칸짜리 줄로 적으세요.');
  else if (K.look && asReal(about)) warn('about.json', '변형하기 전의 본모습입니다 (changed가 비어 있습니다)', `대기 차고까지는 이대로 갑니다. 게임에는 ${K.look.join(', ')}을 바꾸고 changed에 한 줄씩 적은 뒤에 들어갑니다.`);
  else if (copied && !about.changed) say(`changed(바꾼 모양의 표)가 없습니다`, `변형했으면 ${K.look.join(', ')}마다 한 줄씩 어떻게 바꿨는지 적으세요. 그 부품이 없으면 "없음"이라고 적습니다. 실제 차와 같게만 만들고 아직 변형하지 않았으면 "changed": []로 둡니다.`);
  else if (open.length) warn('about.json', `아직 실제 차와 같은 곳이 있습니다: ${open.join(', ')}`, `대기 차고까지는 이대로 갑니다. 게임에는 ${K.look.join(', ')}을 모두 바꾸고 changed에 한 줄씩 적은 뒤에 들어갑니다. 그 부품이 없으면 "없음"이라고 적습니다.`);
  if (K.own && (!about[kind] || typeof about[kind] !== 'object')) say(`"${kind}" 칸이 없습니다`, `${K.word}만의 값이 들어가는 칸입니다. ${copy}`);
}
const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), anyOf = L => new RegExp(L.map(w => /^[\x20-\x7e]+$/.test(w) ? `(?<![a-z0-9])${escape(w)}(?![a-z0-9])` : escape(w)).join('|'), 'gi'), MARKS = anyOf([...WORDS.makers, ...WORDS.models]), NAMES = anyOf([...WORDS.makers, ...WORDS.models, ...WORDS.name]);
const PLATE = /(?<!\d)\d{2,3}\s?[가-힣]\s?\d{4}(?!\d)/g, HOME = /[A-Za-z]:[\\/]+Users[\\/]|\/(?:home|Users)\/\w|[\w.+-]+@[\w-]+\.[a-z]{2,}/i;
export function words({ name, about }, inside, { bad }) {
  const hits = [...new Set([...(inside.replace(/_/g, ' ').match(MARKS) ?? []), ...(`${name.replaceAll('-', ' ')} ${about?.name ?? ''}`.match(NAMES) ?? [])])];
  if (hits.length) bad('names', `실제 상표나 제품의 이름이 들어 있습니다: ${hits.join(', ')}`, 'about.json의 name, 폴더 이름, 파일 속의 노드·메시·재질 이름에서 빼고 우리가 지은 이름으로 바꾸세요. 무엇의 치수를 따랐는지는 about.json의 source에 적어도 됩니다.');
  const plates = [...new Set((inside + (about?.name ?? '')).match(PLATE) ?? [])]; if (plates.length) bad('plate', `번호판의 글자로 보이는 것이 있습니다: ${plates.join(', ')}`, '번호는 게임이 씁니다. plate 역할의 빈 판(520 × 110 mm)만 두세요.');
  if (HOME.test(inside + JSON.stringify(about ?? ''))) bad('private', '전자 우편이나 컴퓨터의 폴더 경로가 들어 있습니다', '파일의 extras, 노드 이름, json, about.json에서 그것을 빼세요. 공개 저장소에 올라가면 누구나 봅니다.');
}
