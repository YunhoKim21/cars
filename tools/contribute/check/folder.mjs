// A thing somebody made: <folder of its kind>/<name>/ with about.json and the files of its kind.
//   thingAt(dir, kind)   { kind, name, dir, path: 'cars/dotori', about, noAbout: why it cannot be read }
//   things(kind, base)   all of a kind       read(file)   [json, why not]       files(dir)   [{ name, size, link }] of a folder, with what lies deeper
import fs from 'node:fs'; import path from 'node:path'; import { KINDS } from './kinds.mjs';
export const root = path.resolve(import.meta.dirname, '../../..');
export const NAME = /^[a-z][a-z0-9-]{1,30}$/;
export const read = f => { try { return [JSON.parse(fs.readFileSync(f, 'utf8')), null]; } catch (e) { return [null, e.code === 'ENOENT' ? '없음' : e.message]; } };
export function thingAt(dir, kind) { const name = path.basename(dir), [about, noAbout] = read(path.join(dir, 'about.json')); return { kind, name, dir, path: KINDS[kind].folder + '/' + name, about, noAbout }; }
export const things = (kind, base = root) => { const dir = path.join(base, KINDS[kind].folder); return (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }) : []).filter(e => e.isDirectory() && !/^[._]/.test(e.name)).map(e => thingAt(path.join(dir, e.name), kind)); };
export const files = dir => fs.readdirSync(dir, { withFileTypes: true, recursive: true }).filter(e => !e.isDirectory()).map(e => ({ name: path.relative(dir, path.join(e.parentPath, e.name)).replaceAll('\\', '/'), link: e.isSymbolicLink() })).filter(e => !/(^|\/)__pycache__\//.test(e.name)).map(e => ({ ...e, size: e.link ? 0 : fs.statSync(path.join(dir, e.name)).size }));
