// What driving needs: the engine, the gearbox, the air. A car says it itself, in its .json ("driving", docs/contract.md); earlier.js says it for the cars that came before that.
// powerKw, torqueNm, redline, idle: the engine; gears, reverse, final: the automatic gearbox; drag: Cd; frontShare: weight on the front axle. What they may be: ../schema/values.mjs.
import { DRIVING } from './earlier.js';
const own = new Map(), found = id => own.get(id) ?? DRIVING[id.replace(/^car-/, '')];
/** what the files say: the list of the vehicles carries it (schema/fleet.mjs) and hands it over when it is read (list.js), before any car is drawn */
export const learn = (id, values) => { if (values) own.set(id, values); };
/** by the id of a kind (car-sedan) */
export const drivingOf = id => { const v = found(id); if (!v) throw Error('no driving values for ' + id + ': put "driving" into its .json'); return v; };
/** electric cars wear their own (blue) number plate: plateCode(n, power(id)) */
export const power = id => ({ ev: !!found(id)?.electric });
