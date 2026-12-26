// What the world is made of, for its physics: weight, air, and how things of one matter meet another. In one place: whoever needs one of these numbers reads it here (tools/bounds.mjs finds those who write their own).
/** m/s2 */ export const G = 9.81;
/** kg/m3 */ export const AIR = 1.2;
/** what wheels find under them. grip: peak friction of a tyre; roll: rolling resistance / load */
export const SURFACES = {
  asphalt: { grip: 0.95, roll: 0.012 }, /* floors, stairs and roofs of buildings; ESTIMATE */ concrete: { grip: 0.9, roll: 0.012 }, paving: { grip: 0.8, roll: 0.016 }, gravel: { grip: 0.6, roll: 0.03 }, grass: { grip: 0.5, roll: 0.06 },
};
/** what things are of, when they fall or are thrown. grip: how it holds where it slides; bounce: of its speed that comes back. ESTIMATES of the usual kind of each: a thing may say its own. The name also tells what a blow on it sounds like (core/sound) */
export const MATERIALS = {
  metal: { grip: .4, bounce: .15 }, wood: { grip: .45, bounce: .3 }, plastic: { grip: .35, bounce: .35 }, glass: { grip: .3, bounce: .2 }, rubber: { grip: .9, bounce: .7 }, stone: { grip: .6, bounce: .1 },
  paper: { grip: .5, bounce: .05 }, cloth: { grip: .6, bounce: .02 }, skin: { grip: .6, bounce: .05 }, plant: { grip: .6, bounce: .05 },
};
