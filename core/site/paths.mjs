// Static code roots. Importing these paths does not load a site or a registry.
import path from 'node:path'; import './low.mjs';
export const code=path.resolve(import.meta.dirname,'../..');
export const domains=path.join(code,'domains');
