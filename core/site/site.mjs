// Which map a run works on. A site is a folder with site.json (name, origin, area, viewer port) and its own world/, data/, docs/, dist/.
// The code (core/, domains/, engines/, apps/, tools/, node_modules/) lives once, in the code's folder; a site is sites/<id>/ with links to the code (tools/new-site.mjs makes one, tools/link.mjs makes the links again).
// The site is the nearest folder at or above the working directory that holds site.json; GOOSE_SITE=<folder> overrides; otherwise the code's own sites/kaist (KAIST, the first site). Data is found only through root, never from a tool's own place.
import fs from 'fs'; import path from 'path';
import { code } from './paths.mjs';
export { code };
function find(dir) {
  while (true) {
    if (fs.existsSync(path.join(dir, 'site.json'))) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) return path.join(code, 'sites', 'kaist');
    dir = parent;
  }
}
export const root = process.env.GOOSE_SITE ? path.resolve(process.env.GOOSE_SITE) : find(process.cwd());
const local = path.join(root, 'site.local.json'); // not in git: what one checkout changes for itself, its own port. Nothing is made of it: again.mjs does not hear of it
export const readSiteSettings = () => ({ ...JSON.parse(fs.readFileSync(path.join(root, 'site.json'), 'utf8')), ...(globalThis.untraced ?? (f => f()))(() => fs.existsSync(local) ? JSON.parse(fs.readFileSync(local, 'utf8')) : {}) });
export const site = readSiteSettings();
export const [LAT, LON] = site.origin, port = +process.env.GOOSE_PORT || site.port || 5182, home = `http://localhost:${port}/`; // GOOSE_PORT: a git worktree runs its own viewer next to the main one
/** tab names that two viewers must not share (each site and each worktree has its own port): the main KAIST viewer keeps the plain name */
export const own = n => port === 5182 ? n : `${n}-${port}`;
/** true when this module file is the script node was started with (argv[1] may be the site's linked path, import.meta.url the real one) */
export const isMain = url => { try { return fs.realpathSync(process.argv[1]) === fs.realpathSync(new URL(url)); } catch { return false; } };
