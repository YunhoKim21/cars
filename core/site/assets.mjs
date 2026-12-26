import path from 'node:path';
import { code, root } from './site.mjs';
import { openCatalog, readSite } from '../schema/catalog.mjs';

export const domains = path.join(code,'domains');
export const openAssets = (base=root, catalog=openCatalog(domains)) => readSite(base,catalog);
let current;
export const selected = () => current ??= openAssets();
export const refresh = () => current = openAssets();
export const resource = route => selected().resource(route);
