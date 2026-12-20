// Local birth time to Universal Time, using the browser's IANA time zone data.
// That data includes historical summer time and local mean time before
// standard zones, so a 1985 birth in Baghdad gets Baghdad's 1985 rules.

const formatters = new Map();

function formatter(tz) {
  let f = formatters.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', second: 'numeric', era: 'short',
    });
    formatters.set(tz, f);
  }
  return f;
}

// Offset of zone `tz` from UTC, in minutes, at the instant `utcMs`.
export function zoneOffset(tz, utcMs) {
  const p = {};
  for (const { type, value } of formatter(tz).formatToParts(new Date(utcMs))) p[type] = value;
  const year = p.era === 'BC' ? 1 - Number(p.year) : Number(p.year);
  const d = new Date(0);
  d.setUTCFullYear(year, Number(p.month) - 1, Number(p.day));
  d.setUTCHours(Number(p.hour), Number(p.minute), Number(p.second), 0);
  return (d.getTime() - utcMs) / 60000;
}

function utcMsOf(y, mo, d, h, mi) {
  const t = new Date(0);
  t.setUTCFullYear(y, mo - 1, d);
  t.setUTCHours(h, mi, 0, 0);
  return t.getTime();
}

// Local wall time in zone `tz` -> { utcMs, offset (minutes) }.
export function localToUtc(y, mo, d, h, mi, tz) {
  const wall = utcMsOf(y, mo, d, h, mi);
  let off = zoneOffset(tz, wall);
  let utc = wall - off * 60000;
  const off2 = zoneOffset(tz, utc);
  if (off2 !== off) {
    off = off2;
    utc = wall - off * 60000;
  }
  return { utcMs: utc, offset: off };
}

// Local wall time with a fixed offset in hours (manual entry).
export function fixedToUtc(y, mo, d, h, mi, offsetHours) {
  const off = Math.round(offsetHours * 60);
  return { utcMs: utcMsOf(y, mo, d, h, mi) - off * 60000, offset: off };
}

// "+3", "+4", "+5:30", "+2:57:40" (local mean time keeps its seconds)
export function formatOffset(minutes) {
  const sign = minutes < 0 ? '-' : '+';
  const total = Math.round(Math.abs(minutes) * 60);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  let out = `${sign}${h}`;
  if (m || s) out += `:${String(m).padStart(2, '0')}`;
  if (s) out += `:${String(s).padStart(2, '0')}`;
  return out;
}
