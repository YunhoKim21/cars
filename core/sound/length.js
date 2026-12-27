// A thing with a length as an ear hears it: a row of wheels as long as a train, not a point. Numbers only.
// passing({ front, back, aside, open }) -> { level, delay, cut, direct }     front, back: m along its way from the ear to its two ends (either sign, either order); aside: m across to its middle line; open: under the sky, no walls that throw it back
//   level   amplitude; 1: an endless one in a tunnel, REF m from its middle
//   delay   s the sound is under way from the nearest part. Who turns this into a delay line has the Doppler shift with it: it rises while the thing comes, stands still while its length goes by, falls behind it
//   cut     Hz above which little arrives: walls and air keep the high part first
//   direct  0..1, the share that comes straight from it and so from a side; the rest comes along the walls from everywhere
// All rolling noise of a metre is alike, so the powers add up. Straight: 1/r2, whose integral along the thing is an angle over the distance. In a tunnel the walls pass it on and take a share per metre.
export const REF = 3, AIR = 343;
const WALLS = 3.94, FADE = 58; // the walls bring so many times the straight sound beside an endless train: 7 dB more than under the sky (EN ISO 3095 trains in and out of tunnels differ by 6 to 10 dB; 추정); m in which a tunnel of 45 m2 and 26 m round takes away a factor e, for walls that take 6 % at every touch
const ENDLESS = Math.PI / REF * (1 + WALLS), TOP = 14000, DULL = 90;
const tail = (x, f) => x > 0 ? f * (1 - Math.exp(-x / f)) : -f * (1 - Math.exp(x / f));
export function passing({ front, back, aside, open = false }) {
  const a = Math.min(front, back), b = Math.max(front, back), d = Math.max(1.2, Math.abs(aside)), near = a > 0 ? a : b < 0 ? -b : 0, r = Math.hypot(near, d);
  const straight = (Math.atan(b / d) - Math.atan(a / d)) / d, walls = open ? 0 : WALLS * Math.PI / REF * (tail(b, FADE) - tail(a, FADE)) / (2 * FADE);
  return { level: Math.sqrt((straight + walls) / ENDLESS), delay: r / AIR, cut: TOP / (1 + near / DULL), direct: straight / (straight + walls) };
}
