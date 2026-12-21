// City search over the static GeoNames shards built by tools/build-cities.py.
// Shards are grouped in packs (p/<n>.json); only the pack holding what the visitor
// has typed is downloaded.

const BASE = new URL('../data/cities/', import.meta.url);
const MIN_PREFIX = 2;

let metaPromise = null;
const shardCache = new Map();

export function loadMeta() {
  if (!metaPromise) {
    metaPromise = fetch(new URL('meta.json', BASE)).then((r) => {
      if (!r.ok) throw new Error('cities meta ' + r.status);
      return r.json();
    }).then((m) => {
      m.prefixMap = new Map(m.prefixes.map(([p, split]) => [p, split]));
      m.packOf = new Map(m.prefixes.map(([p, , pack]) => [p, pack]));
      return m;
    });
    metaPromise.catch(() => { metaPromise = null; });
  }
  return metaPromise;
}

function loadPack(n) {
  let p = shardCache.get(n);
  if (!p) {
    p = fetch(new URL(`p/${n}.json`, BASE)).then((r) => (r.ok ? r.json() : {}));
    p.catch(() => shardCache.delete(n));
    shardCache.set(n, p);
  }
  return p;
}

async function loadShard(prefix, meta) {
  const n = meta.packOf.get(prefix);
  if (n === undefined) return [];
  return (await loadPack(n))[prefix] || [];
}

// Same rules as norm() in tools/build-cities.py. Keep the two in step.
const AR_MARKS = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g;
const AR_MAP = { 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ة': 'ه', 'ى': 'ي', 'ؤ': 'و', 'ئ': 'ي', 'ک': 'ك', 'ی': 'ي' };
const LAT_MAP = { 'ß': 'ss', 'æ': 'ae', 'œ': 'oe', 'ø': 'o', 'ł': 'l', 'đ': 'd', 'ı': 'i', 'þ': 'th', 'ð': 'd' };

export function normalize(s) {
  s = s.toLowerCase().replace(/[ßæœøłđıþð]/g, (c) => LAT_MAP[c]);
  s = s.normalize('NFD').replace(/\p{Mn}/gu, (m) => (m >= '\u0600' && m <= '\u06ff' ? m : ''));
  s = s.replace(AR_MARKS, '').replace(/[أإآٱةىؤئکی]/g, (c) => AR_MAP[c]);
  s = s.replace(/[’'`ʻʼ‘.,()]/g, '').replace(/[-_/]+/g, ' ');
  return s.replace(/\s+/g, ' ').trim();
}

// Shards to read for query q (already normalized).
function shardsFor(q, prefixMap) {
  let p = q.slice(0, MIN_PREFIX);
  if (!prefixMap.has(p)) return [];
  while (prefixMap.get(p) === 1) { // split prefix: go one character deeper
    if (q.length === p.length) {
      const exact = p + '\u0000';
      return prefixMap.has(exact) ? [p, exact] : [p];
    }
    const next = q.slice(0, p.length + 1);
    if (!prefixMap.has(next)) {
      const exact = p + '\u0000';
      return prefixMap.has(exact) && q === p ? [exact] : [];
    }
    p = next;
  }
  return [p];
}

// Leading Arabic article, as in the build script ("Al Kut" is also stored as "kut").
const ARTICLE = /^(?:al|el|ad|ar|as|at|az|an|ash|ath|adh|ud|ul) +|^ال/;

// -> [{ name, nameAr, region, regionAr, cc, lat, lon, tz, pop }]
export async function searchCities(text, limit = 12) {
  const q = normalize(text);
  if (q.length < MIN_PREFIX) return [];
  const meta = await loadMeta();
  const queries = [q];
  const bare = q.replace(ARTICLE, '');
  if (bare !== q && bare.length >= MIN_PREFIX) queries.push(bare);
  const seen = new Set();
  const hits = [];
  for (const query of queries) {
    const files = shardsFor(query, meta.prefixMap);
    const rows = (await Promise.all(files.map((f) => loadShard(f, meta)))).flat();
    for (const r of rows) {
      if (!r[0].startsWith(query)) continue;
      const id = r[1] + '|' + r[4] + '|' + r[5];
      if (seen.has(id)) continue;
      seen.add(id);
      // big cities first; a whole-name match counts like a city ~30 times bigger
      hits.push({ r, score: Math.log10(r[7] + 10) + (r[0] === query ? 1.5 : 0) });
    }
  }
  hits.sort((x, y) => y.score - x.score);
  return hits.slice(0, limit).map(({ r }) => {
    const [cc, region, regionAr] = meta.admins[r[3]];
    return {
      name: r[1], nameAr: r[2] || '', region, regionAr: regionAr || '', cc,
      lat: r[4], lon: r[5], tz: meta.tz[r[6]], pop: r[7],
    };
  });
}

const displayNames = {};
export function countryName(cc, lang) {
  try {
    displayNames[lang] ||= new Intl.DisplayNames([lang], { type: 'region' });
    return displayNames[lang].of(cc) || cc;
  } catch {
    return cc;
  }
}

// "Baghdad (Baghdad), Iraq" / "بغداد (بغداد)، العراق"
export function placeLabel(c, lang) {
  const ar = lang === 'ar';
  const name = (ar && c.nameAr) || c.name;
  const region = (ar && c.regionAr) || c.region;
  const country = countryName(c.cc, lang);
  return `${name}${region ? ` (${region})` : ''}${ar ? '، ' : ', '}${country}`;
}

// Old names some browsers still report for their time zone
const TZ_ALIAS = {
  'Asia/Calcutta': 'Asia/Kolkata', 'Asia/Saigon': 'Asia/Ho_Chi_Minh', 'Asia/Katmandu': 'Asia/Kathmandu',
  'Asia/Rangoon': 'Asia/Yangon', 'Asia/Dacca': 'Asia/Dhaka', 'Europe/Kiev': 'Europe/Kyiv',
  'America/Buenos_Aires': 'America/Argentina/Buenos_Aires', 'America/Indianapolis': 'America/Indiana/Indianapolis',
  'Atlantic/Faeroe': 'Atlantic/Faroe', 'Asia/Ulan_Bator': 'Asia/Ulaanbaatar', 'Pacific/Truk': 'Pacific/Chuuk',
  'US/Eastern': 'America/New_York', 'US/Central': 'America/Chicago', 'US/Mountain': 'America/Denver',
  'US/Pacific': 'America/Los_Angeles', 'Asia/Istanbul': 'Europe/Istanbul', 'Asia/Chongqing': 'Asia/Shanghai',
};

// New York, as astrotheme uses when it cannot tell where the visitor is
export const NEW_YORK = {
  name: 'New York City', nameAr: 'نيويورك', region: 'New York', regionAr: 'نيويورك', cc: 'US',
  lat: 40.71427, lon: -74.00597, tz: 'America/New_York',
};

let tzCityPromise = null;
// The visitor's city, guessed from the time zone their device reports (no permission
// needed, nothing sent anywhere). Falls back to New York.
export async function visitorCity() {
  let zone = '';
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* old browser */ }
  zone = TZ_ALIAS[zone] || zone;
  tzCityPromise ||= fetch(new URL('tz-city.json', BASE)).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  const row = (await tzCityPromise)[zone];
  if (!row) return NEW_YORK;
  const [name, nameAr, region, regionAr, cc, lat, lon] = row;
  return { name, nameAr, region, regionAr, cc, lat, lon, tz: zone };
}
