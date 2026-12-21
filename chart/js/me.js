// What the site remembers about its visitor, on this device only (localStorage):
// their own birth data (saved the first time they enter it anywhere on the site)
// and what they open most, so pages can put it first.

const ME = 'emy-me';
const LIKES = 'emy-likes';

const read = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ } };

// birth data: { name, y, mo, d, h, mi, timeKnown, city: {name, nameAr, region, regionAr, cc, lat, lon, tz} | null }
export function getMe() {
  const v = read(ME);
  return v && Number.isFinite(v.y) && Number.isFinite(v.mo) && Number.isFinite(v.d) ? v : null;
}

// Pages and the account sync (account.js) hear about changes through the 'emy-me' window event;
// detail.from says who made the change, so the account does not send its own copy back.
const announce = (from) => { try { window.dispatchEvent(new CustomEvent('emy-me', { detail: { from } })); } catch { /* old browser */ } };

// overwrite = false keeps what is already saved (the chart page may draw other people's charts)
export function setMe(v, { overwrite = true, from = 'page', at } = {}) {
  if (!v || (!overwrite && getMe())) return;
  const c = v.city;
  const city = c && Number.isFinite(c.lat) ? {
    name: c.name, nameAr: c.nameAr || '', region: c.region || '', regionAr: c.regionAr || '', cc: c.cc || '',
    lat: c.lat, lon: c.lon, tz: c.tz || '',
  } : null;
  write(ME, {
    name: (v.name || '').slice(0, 40), y: v.y, mo: v.mo, d: v.d,
    h: v.timeKnown ? v.h : null, mi: v.timeKnown ? v.mi : null,
    timeKnown: !!(v.timeKnown && city), city, at: at || Date.now(),
  });
  announce(from);
}

export function clearMe() {
  try { localStorage.removeItem(ME); localStorage.removeItem(LIKES); } catch { /* ignore */ }
  announce('page');
}

// interests: love, work, mood, compat, chart, today, daily
export function bump(topic, by = 1) {
  const likes = read(LIKES) || {};
  likes[topic] = (likes[topic] || 0) + by;
  write(LIKES, likes);
}

export function likes() {
  return read(LIKES) || {};
}

// the topics in the order this visitor cares about them (ties keep the given order)
export function ranked(topics) {
  const l = likes();
  return topics.slice().sort((a, b) => (l[b] || 0) - (l[a] || 0));
}
