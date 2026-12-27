/* Place of a card that is d steps from the middle in a carousel of n cards:
   x in card widths, scale, opacity and z-index. Used by the server for the first
   picture and by ServiceCarousels.js for every movement. */
const X = [0, 0.87, 1.57];
const SCALE = [1, 0.8, 0.64];
/* Not lower than 0.82, so the text on the side cards keeps enough contrast */
const OPACITY = [1, 0.88, 0.82];

const between = ([a, b, c], k) => (k <= 1 ? a + (b - a) * k : b + (c - b) * Math.min(k - 1, 1));
const limit = (v) => Math.max(0, Math.min(1, v));
const round = (v) => Math.round(v * 1e4) / 1e4;

/* Shortest way from card "from" to card "to" in the endless circle */
export function stepsBetween(from, to, n) {
  const d = (((to - from) % n) + n) % n;
  return d > n / 2 ? d - n : d;
}

export function placeCard(d, n) {
  const k = Math.abs(d);
  /* Cards fade out where they change from one side to the other */
  const visible = limit((n / 2 - k) / 0.5) * limit(3 - k);
  return {
    x: round(Math.sign(d) * between(X, k)),
    scale: round(between(SCALE, k)),
    opacity: round(between(OPACITY, k) * visible),
    z: 100 - Math.round(k * 10),
  };
}
