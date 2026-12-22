// Sky events of one year, for the static calendar pages (tools/build-seo.py):
// planet stations (retrograde and direct), Mercury's shadow periods,
// every New and Full Moon, and the eclipses.
//
//     node tools/calc-year.mjs 2027 > /tmp/sky-2027.json
//
// Times are UTC (ms since 1970). Positions are tropical, geocentric, like the chart page.
import SwissEph from '../chart/vendor/swisseph-1.1.0/src/swisseph.js';

const YEAR = +(process.argv[2] || 2027);
const swe = new SwissEph();
await swe.initSwissEph();
const FLAGS = swe.SEFLG_SWIEPH | swe.SEFLG_SPEED;

const jd = (ms) => ms / 86400000 + 2440587.5;
const ms = (j) => Math.round((j - 2440587.5) * 86400000);
const norm = (x) => ((x % 360) + 360) % 360;
const pos = (t, body) => { const r = swe.calc_ut(jd(t), body, FLAGS); return { lon: r[0], lat: r[1], speed: r[3] }; };
const MIN = 60e3, HOUR = 3600e3, DAY = 86400e3;

// first moment in (a, b] where test() is true, to the minute
function refine(a, b, test) {
  while (b - a > MIN) { const m = Math.round((a + b) / 2); if (test(m)) b = m; else a = m; }
  return b;
}

const start = Date.UTC(YEAR, 0, 1), end = Date.UTC(YEAR + 1, 0, 1);
// stations: look a few months either side so a retrograde that crosses the year is complete
const BODIES = { mercury: 2, venus: 3, mars: 4, jupiter: 5, saturn: 6, uranus: 7, neptune: 8, pluto: 9, chiron: 15 };
const stations = {};
for (const [id, se] of Object.entries(BODIES)) {
  const list = [];
  let t = start - 200 * DAY, prev = pos(t, se).speed;
  for (t += 6 * HOUR; t < end + 200 * DAY; t += 6 * HOUR) {
    const s = pos(t, se).speed;
    if ((s < 0) !== (prev < 0)) {
      const turnsRetro = s < 0;
      const when = refine(t - 6 * HOUR, t, (m) => (pos(m, se).speed < 0) === turnsRetro);
      list.push({ type: turnsRetro ? 'R' : 'D', t: when, lon: pos(when, se).lon });
    }
    prev = s;
  }
  // pair them into retrograde periods (R then D) that touch the year
  const periods = [];
  for (let i = 0; i < list.length; i++) {
    if (list[i].type !== 'R' || !list[i + 1]) continue;
    const r = list[i], d = list[i + 1];
    if (d.t < start || r.t >= end) continue;
    // sign changes while retrograde (it backs into the previous sign)
    const ingress = [];
    for (let t = r.t; t < d.t; t += 6 * HOUR) {
      const b = Math.min(t + 6 * HOUR, d.t);
      const sa = Math.floor(pos(t, se).lon / 30), sb = Math.floor(pos(b, se).lon / 30);
      if (sa !== sb) {
        const when = refine(t, b, (m) => Math.floor(pos(m, se).lon / 30) === sb);
        ingress.push({ t: when, sign: sb });
      }
    }
    periods.push({ r, d, ingress });
  }
  stations[id] = periods;
}

// equinoxes and solstices (Sun enters Aries, Cancer, Libra, Capricorn)
const seasons = [];
for (let t = start; t < end; t += 6 * HOUR) {
  const a = Math.floor(pos(t, 0).lon / 90), b = Math.floor(pos(t + 6 * HOUR, 0).lon / 90);
  if (a !== b) seasons.push({ t: refine(t, t + 6 * HOUR, (m) => Math.floor(pos(m, 0).lon / 90) === b), sign: b * 3 });
}

// Mercury's shadow: it first reaches the direct-station degree before the retrograde,
// and leaves the retrograde-station degree after it
for (const p of stations.mercury) {
  const crosses = (a, b, target) => {   // first moment in [a, b] where Mercury passes target going direct
    for (let t = a; t < b; t += 3 * HOUR) {
      const x = norm(pos(t, 2).lon - target), y = norm(pos(t + 3 * HOUR, 2).lon - target);
      if (x > 300 && y < 60) return refine(t, t + 3 * HOUR, (m) => norm(pos(m, 2).lon - target) < 60);
    }
    return null;
  };
  p.preShadow = crosses(p.r.t - 40 * DAY, p.r.t, p.d.lon);
  p.postShadow = crosses(p.d.t, p.d.t + 40 * DAY, p.r.lon);
}

// New and Full Moons: Moon-Sun elongation passes 0 or 180
const elong = (t) => norm(pos(t, 1).lon - pos(t, 0).lon);
const lunations = [];
for (let t = start - 2 * DAY; t < end + 2 * DAY; t += 3 * HOUR) {
  const a = elong(t), b = elong(t + 3 * HOUR);
  for (const [kind, target] of [['new', 0], ['full', 180]]) {
    const x = norm(a - target), y = norm(b - target);
    if (x > 300 && y < 60) {
      const when = refine(t, t + 3 * HOUR, (m) => norm(elong(m) - target) < 60);
      if (when >= start && when < end) lunations.push({ kind, t: when, lon: pos(when, 1).lon });
    }
  }
}

// eclipses (time of greatest eclipse)
const SOLAR = [[swe.SE_ECL_TOTAL, 'total'], [swe.SE_ECL_ANNULAR_TOTAL, 'hybrid'], [swe.SE_ECL_ANNULAR, 'annular'], [swe.SE_ECL_PARTIAL, 'partial']];
const LUNAR = [[swe.SE_ECL_TOTAL, 'total'], [swe.SE_ECL_PARTIAL, 'partial'], [swe.SE_ECL_PENUMBRAL, 'penumbral']];
const kindOf = (flag, table) => (table.find(([bit]) => flag & bit) || [0, 'other'])[1];
const eclipses = [];
for (let j = jd(start); ;) {
  const r = swe.sol_eclipse_when_glob(j, FLAGS, 0, 0);
  if (!r || ms(r.tret[0]) >= end) break;
  eclipses.push({ body: 'solar', kind: kindOf(r.retFlag, SOLAR), t: ms(r.tret[0]) });
  j = r.tret[0] + 10;
}
for (let j = jd(start); ;) {
  const r = swe.lun_eclipse_when(j, FLAGS, 0, 0);
  if (!r || ms(r.tret[0]) >= end) break;
  eclipses.push({ body: 'lunar', kind: kindOf(r.retFlag, LUNAR), t: ms(r.tret[0]) });
  j = r.tret[0] + 10;
}
eclipses.sort((a, b) => a.t - b.t);
for (const l of lunations) {
  const e = eclipses.find((x) => Math.abs(x.t - l.t) < 12 * HOUR && (x.body === 'solar') === (l.kind === 'new'));
  if (e) l.eclipse = e.kind;
}

process.stdout.write(JSON.stringify({ year: YEAR, stations, lunations, eclipses, seasons }, null, 1));
