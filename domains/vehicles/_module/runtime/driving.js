// What driving needs: the engine, the gearbox, the air. A car says it itself, in its .json ("driving", docs/contract.md).
// powerKw, torqueNm, redline, idle: the engine; gears, reverse, final: the automatic gearbox; drag: Cd; frontShare: weight on the front axle. What they may be: ../schema/values.mjs.
const own = new Map();
/** what the files say: the list of the vehicles carries it (schema/fleet.mjs) and hands it over when it is read (list.js), before any car is drawn */
export const learn = (id, values) => { if (values) own.set(id, values); };
/** by the id of a kind of the list */
export const drivingOf = id => { const v = own.get(id); if (!v) throw Error('no driving values for ' + id + ': put "driving" into its .json'); return v; };
/** electric cars wear their own (blue) number plate: plateCode(n, power(id)) */
export const power = id => ({ ev: !!own.get(id)?.electric });
