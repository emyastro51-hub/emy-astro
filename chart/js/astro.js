// Chart calculation with the Swiss Ephemeris (WebAssembly build, runs in the browser).
// Matches astrotheme.com: tropical zodiac, true North Node, osculating (true)
// Black Moon Lilith, Part of Fortune = ASC + Moon - Sun, positions rounded to
// the nearest minute of arc.

const ENGINE_URL = new URL('../vendor/swisseph-1.1.0/src/swisseph.js', import.meta.url).href;

let enginePromise = null;
export function loadEngine() {
  if (!enginePromise) {
    enginePromise = (async () => {
      const { default: SwissEph } = await import(ENGINE_URL);
      const swe = new SwissEph();
      await swe.initSwissEph();
      return swe;
    })();
    enginePromise.catch(() => { enginePromise = null; });
  }
  return enginePromise;
}

// kind: 'planet' (the ten), 'minor' (asteroids and points), 'angle'
export const POINTS = [
  { id: 'sun', se: 0, kind: 'planet' },
  { id: 'moon', se: 1, kind: 'planet' },
  { id: 'mercury', se: 2, kind: 'planet' },
  { id: 'venus', se: 3, kind: 'planet' },
  { id: 'mars', se: 4, kind: 'planet' },
  { id: 'jupiter', se: 5, kind: 'planet' },
  { id: 'saturn', se: 6, kind: 'planet' },
  { id: 'uranus', se: 7, kind: 'planet' },
  { id: 'neptune', se: 8, kind: 'planet' },
  { id: 'pluto', se: 9, kind: 'planet' },
  { id: 'chiron', se: 15, kind: 'minor' },
  { id: 'ceres', se: 17, kind: 'minor' },
  { id: 'pallas', se: 18, kind: 'minor' },
  { id: 'juno', se: 19, kind: 'minor' },
  { id: 'vesta', se: 20, kind: 'minor' },
  { id: 'lilith', se: 13, kind: 'minor' },
  { id: 'node', se: 11, kind: 'minor' },
  { id: 'fortune', kind: 'minor', needsTime: true },
  { id: 'vertex', kind: 'minor', needsTime: true },
  { id: 'eastpoint', kind: 'minor', needsTime: true },
  { id: 'asc', kind: 'angle', needsTime: true },
  { id: 'mc', kind: 'angle', needsTime: true },
];

// angle, base orb, whether it is a major aspect
export const ASPECTS = [
  { id: 'conjunction', angle: 0, orb: 10, major: true },
  { id: 'opposition', angle: 180, orb: 10, major: true },
  { id: 'trine', angle: 120, orb: 8, major: true },
  { id: 'square', angle: 90, orb: 8, major: true },
  { id: 'sextile', angle: 60, orb: 6, major: true },
  { id: 'quincunx', angle: 150, orb: 3, major: false },
  { id: 'sesquiquadrate', angle: 135, orb: 2, major: false },
  { id: 'semisquare', angle: 45, orb: 2, major: false },
  { id: 'semisextile', angle: 30, orb: 2, major: false },
];

export const HOUSE_SYSTEMS = [
  ['P', 'Placidus'], ['K', 'Koch'], ['W', 'Whole Sign'], ['E', 'Equal'],
  ['O', 'Porphyry'], ['R', 'Regiomontanus'], ['C', 'Campanus'],
];

export const norm360 = (x) => ((x % 360) + 360) % 360;

// Rounded to the nearest minute, as astrotheme shows it.
export function split(lon) {
  const total = Math.round(norm360(lon) * 60) % 21600;
  return { sign: Math.floor(total / 1800), deg: Math.floor((total % 1800) / 60), min: total % 60 };
}

function houseOf(lon, cusps) {
  for (let h = 1; h <= 12; h++) {
    const a = cusps[h];
    const b = cusps[h === 12 ? 1 : h + 1];
    const span = norm360(b - a);
    if (norm360(lon - a) < span) return h;
  }
  return 1;
}

function orbFor(asp, p, q) {
  if (p.kind === 'planet' && q.kind === 'planet') return asp.orb;
  if (p.kind === 'angle' || q.kind === 'angle') {
    if (p.kind === 'minor' || q.kind === 'minor') return asp.major ? 2 : 0;
    return asp.major ? Math.min(asp.orb, 8) : 2;
  }
  // an asteroid or point with a planet or with each other
  if (!asp.major) return 1;
  return asp.angle === 0 || asp.angle === 180 ? 4 : 3;
}

export function findAspects(points) {
  const out = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const p = points[i];
      const q = points[j];
      if ((p.id === 'asc' && q.id === 'eastpoint') || (p.id === 'eastpoint' && q.id === 'asc')) continue;
      const sep = Math.abs(((q.lon - p.lon + 540) % 360) - 180); // 0..180
      for (const asp of ASPECTS) {
        const limit = orbFor(asp, p, q);
        const orb = Math.abs(sep - asp.angle);
        if (limit && orb <= limit) {
          // applying when the separation is moving towards the exact angle
          const dt = 0.01;
          const later = Math.abs(((q.lon + q.speed * dt - p.lon - p.speed * dt + 540) % 360) - 180);
          const applying = Math.abs(later - asp.angle) < orb;
          out.push({ a: p.id, b: q.id, type: asp.id, major: asp.major, orb, applying });
          break;
        }
      }
    }
  }
  return out;
}

// input: { utcMs, lat, lon, hsys, timeKnown }
export async function computeChart(input) {
  const swe = await loadEngine();
  const d = new Date(input.utcMs);
  const year = d.getUTCFullYear();
  if (year < 1800 || year > 2399) throw new RangeError('date');
  const hour = d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600;
  const jd = swe.julday(year, d.getUTCMonth() + 1, d.getUTCDate(), hour);
  const flags = swe.SEFLG_SWIEPH | swe.SEFLG_SPEED;

  const points = [];
  const byId = {};
  for (const def of POINTS) {
    if (def.se === undefined) continue;
    const r = swe.calc_ut(jd, def.se, flags);
    const pt = { id: def.id, kind: def.kind, lon: norm360(r[0]), speed: r[3] };
    // astrotheme always marks the North Node R (its mean motion is retrograde)
    pt.retro = def.id === 'node' ? true : r[3] < 0;
    points.push(pt);
    byId[pt.id] = pt;
  }

  let cusps = null;
  let polarFallback = false;
  if (input.timeKnown) {
    let res = swe.houses(jd, input.lat, input.lon, input.hsys);
    if (!res || !res.cusps) res = swe.houses(jd, input.lat, input.lon, 'O');
    // the C library switches Placidus and Koch to Porphyry inside the polar circles
    polarFallback = 'PK'.includes(input.hsys) && Math.abs(input.lat) >= 66;
    cusps = Array.from(res.cusps).slice(0, 13).map((c, i) => (i ? norm360(c) : 0));
    const { ascmc } = res;
    const extra = [
      ['asc', ascmc[0]], ['mc', ascmc[1]], ['vertex', ascmc[3]], ['eastpoint', ascmc[4]],
      ['fortune', ascmc[0] + byId.moon.lon - byId.sun.lon],
    ];
    for (const [id, lon] of extra) {
      const def = POINTS.find((p) => p.id === id);
      const pt = { id, kind: def.kind, lon: norm360(lon), speed: 0, retro: false };
      points.push(pt);
      byId[id] = pt;
    }
    for (const pt of points) pt.house = houseOf(pt.lon, cusps);
  }

  // keep the POINTS order everywhere (tables, aspect grid)
  points.sort((a, b) => POINTS.findIndex((p) => p.id === a.id) - POINTS.findIndex((p) => p.id === b.id));

  return {
    jd, points, byId, cusps, polarFallback,
    hsys: input.hsys, timeKnown: input.timeKnown,
    aspects: findAspects(points),
  };
}
