// Compatibility between two birth charts (synastry), with no chart drawn: the contacts
// between one person's planets and the other's, plus how their key signs get on,
// give four scores and an overall percentage. The texts live in chart/data/compat/<lang>.json.

import { norm360 } from './astro.js';

export const CATS = ['emotion', 'love', 'mind', 'future'];
const CAT_WEIGHT = { emotion: 0.3, love: 0.3, mind: 0.2, future: 0.2 };

// Bodies compared, in the order used for pair keys (the ascendant only when the time is known).
const BODIES = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'asc'];
const ORDER = Object.fromEntries(BODIES.map((b, i) => [b, i]));

// pair -> [category, conjunction, harmonious (trine/sextile), tense (square/opposition)]
// The numbers say how good each kind of contact is for the relationship (-1 .. +1).
export const PAIRS = {
  'sun-sun': ['future', 0.6, 0.8, -0.6],
  'sun-moon': ['emotion', 1, 1, -0.5],
  'sun-mercury': ['mind', 0.7, 0.8, -0.4],
  'sun-venus': ['love', 1, 0.9, -0.2],
  'sun-mars': ['love', 0.6, 0.8, -0.6],
  'sun-jupiter': ['future', 0.9, 0.9, -0.1],
  'sun-saturn': ['future', 0.2, 0.7, -0.8],
  'moon-moon': ['emotion', 0.9, 0.9, -0.6],
  'moon-mercury': ['mind', 0.6, 0.8, -0.4],
  'moon-venus': ['emotion', 1, 1, -0.2],
  'moon-mars': ['emotion', 0.2, 0.7, -0.8],
  'moon-jupiter': ['emotion', 0.9, 0.9, 0],
  'moon-saturn': ['future', -0.1, 0.6, -0.9],
  'mercury-mercury': ['mind', 0.8, 0.8, -0.6],
  'mercury-venus': ['mind', 0.8, 0.8, -0.2],
  'mercury-mars': ['mind', 0, 0.6, -0.8],
  'mercury-jupiter': ['mind', 0.7, 0.8, -0.1],
  'mercury-saturn': ['mind', 0.1, 0.6, -0.7],
  'venus-venus': ['love', 0.9, 0.9, -0.3],
  'venus-mars': ['love', 1, 1, 0.1],
  'venus-jupiter': ['love', 0.9, 0.9, 0],
  'venus-saturn': ['future', 0.1, 0.8, -0.8],
  'mars-mars': ['love', 0.2, 0.7, -0.8],
  'mars-jupiter': ['future', 0.6, 0.8, -0.3],
  'mars-saturn': ['future', -0.6, 0.4, -1],
  'sun-asc': ['love', 1, 0.8, -0.3],
  'moon-asc': ['emotion', 0.9, 0.8, -0.3],
  'venus-asc': ['love', 1, 0.9, -0.1],
  'mars-asc': ['love', 0.4, 0.7, -0.6],
};

const ASPECTS = [
  { type: 'conjunction', angle: 0, fam: 'c' },
  { type: 'sextile', angle: 60, fam: 'h' },
  { type: 'square', angle: 90, fam: 't' },
  { type: 'trine', angle: 120, fam: 'h' },
  { type: 'opposition', angle: 180, fam: 't' },
];

function maxOrb(x, y, type) {
  const lights = [x, y].some((b) => b === 'sun' || b === 'moon');
  let orb = lights ? 8 : 6;
  if (x === 'asc' || y === 'asc') orb = 6;
  if (type === 'sextile') orb -= 2;
  return orb;
}

// how well two signs get on, by their distance (0 same sign .. 6 opposite)
const SIGN_VALUE = [0.7, -0.1, 0.6, -0.5, 0.9, -0.3, 0.2];
export const signOf = (lon) => Math.floor(norm360(lon) / 30);
export function signDistance(a, b) {
  const d = Math.abs(signOf(a) - signOf(b));
  return Math.min(d, 12 - d);
}

// raw -> percentage. Over 600 random couples (tools/compat-cal.js) the overall average is
// about 65%, eight couples in ten fall between 52% and 78%, and the extremes reach 37% and 94%.
const score = (raw) => Math.round(Math.min(99, Math.max(20, 64 + 40 * Math.tanh((raw - 0.9) / 1.8))));
export const catBand = (s) => (s >= 72 ? 'high' : s >= 55 ? 'mid' : 'low');
export const overallBand = (s) => (s >= 85 ? 4 : s >= 75 ? 3 : s >= 65 ? 2 : s >= 55 ? 1 : 0);

// people: [{ chart, timeKnown }, { chart, timeKnown }] with chart.byId from computeChart
export function synastry(people) {
  const [A, B] = people;
  const lon = (P, id) => P.chart.byId[id]?.lon;
  const has = (P, id) => Number.isFinite(lon(P, id)) && (id !== 'asc' || P.timeKnown);
  const cats = Object.fromEntries(CATS.map((c) => [c, { raw: 0, items: [], signs: [] }]));

  // the contacts between A's bodies and B's
  for (const x of BODIES) {
    for (const y of BODIES) {
      if (!has(A, x) || !has(B, y)) continue;
      const first = ORDER[x] <= ORDER[y];
      const key = first ? `${x}-${y}` : `${y}-${x}`;
      const pair = PAIRS[key];
      if (!pair) continue;
      const sep = Math.abs(((lon(A, x) - lon(B, y)) % 360 + 540) % 360 - 180); // 0..180
      for (const asp of ASPECTS) {
        const orb = Math.abs(sep - asp.angle);
        const max = maxOrb(x, y, asp.type);
        if (orb > max) continue;
        let w = 1 - 0.6 * (orb / max);
        // without a birth time the Moon is only known to within about ±7°
        if ((x === 'moon' && !A.timeKnown) || (y === 'moon' && !B.timeKnown)) w *= 0.6;
        let val = pair[{ c: 1, h: 2, t: 3 }[asp.fam]];
        if (asp.type === 'opposition') val += 0.25; // opposites also attract
        const [cat] = pair;
        cats[cat].raw += val * w;
        cats[cat].items.push({
          key, fam: asp.fam, type: asp.type, orb, w, val,
          // p1 is the owner of the first body in the key, p2 of the second
          p1: first ? { who: 0, id: x } : { who: 1, id: y },
          p2: first ? { who: 1, id: y } : { who: 0, id: x },
        });
        break;
      }
    }
  }

  // how the key signs get on
  const signLine = (cat, kind, idA, idB, owners = [0, 1]) => {
    const P = [A, B];
    const l1 = lon(P[owners[0]], idA);
    const l2 = lon(P[owners[1]], idB);
    const d = signDistance(l1, l2);
    cats[cat].signs.push({ kind, ids: [idA, idB], owners, signs: [signOf(l1), signOf(l2)], d });
    return SIGN_VALUE[d];
  };
  cats.emotion.raw += 1.2 * signLine('emotion', 'moon', 'moon', 'moon') * (A.timeKnown && B.timeKnown ? 1 : 0.7);
  cats.love.raw += 0.6 * (signLine('love', 'venusmars', 'venus', 'mars', [0, 1]) + signLine('love', 'venusmars', 'venus', 'mars', [1, 0]));
  cats.mind.raw += 1.2 * signLine('mind', 'mercury', 'mercury', 'mercury');
  cats.future.raw += 1.2 * signLine('future', 'sun', 'sun', 'sun');

  let overall = 0;
  for (const c of CATS) {
    const cat = cats[c];
    cat.score = score(cat.raw);
    cat.band = catBand(cat.score);
    cat.items.sort((p, q) => Math.abs(q.val) * q.w - Math.abs(p.val) * p.w);
    overall += CAT_WEIGHT[c] * cat.score;
  }
  overall = Math.round(overall);
  return { overall, band: overallBand(overall), cats };
}
