// The chart wheel, drawn as SVG in the style of astrotheme.com:
// degree comb, element-coloured signs, house cusps with numbers, coloured
// planets outside the ring with their degrees, aspect lines in the centre.

import { GLYPHS } from './glyphs.js';
import { SIGNS } from './i18n.js';
import { norm360, split } from './astro.js';

const R_OUT = 300;   // outer circle
const R_COMB = 268;  // base of the degree ticks
const R_SIGN = 212;  // inner edge of the sign band
const R_ASP = 160;   // aspect circle
const R_GLYPH = 350; // planets
const R_LABEL = 424; // their degrees

export const COLORS = {
  sun: '#ee8a2b', moon: '#e9bd3c', mercury: '#7c3aed', venus: '#e46cc4', mars: '#e53935',
  jupiter: '#2fb5bf', saturn: '#d83131', uranus: '#8c1c1c', neptune: '#1e6c67', pluto: '#e03a3a',
  minor: '#9da2ab', angle: '#111111',
};
const ELEMENT = ['#e0322c', '#8a6a1c', '#2a7c7c', '#1f2bd2']; // fire, earth, air, water

const ASPECT_STYLE = {
  opposition: 'stroke:#e0322c;stroke-width:1.7',
  square: 'stroke:#e0322c;stroke-width:1.7',
  trine: 'stroke:#2537d4;stroke-width:1.7',
  sextile: 'stroke:#3a9fe0;stroke-width:1.7',
  quincunx: 'stroke:#2e9a3a;stroke-width:1.5',
  semisextile: 'stroke:#a33bb3;stroke-width:1.3;stroke-dasharray:7 5',
  semisquare: 'stroke:#a33bb3;stroke-width:1.3;stroke-dasharray:7 5',
  sesquiquadrate: 'stroke:#a33bb3;stroke-width:1.3;stroke-dasharray:7 5',
};
const WHEEL_ASPECTS = new Set(['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn',
  'uranus', 'neptune', 'pluto', 'asc', 'mc']);

const colorOf = (p) => COLORS[p.id] || COLORS[p.kind] || COLORS.minor;
const f1 = (v) => (Math.round(v * 10) / 10).toString();

// screen angle (degrees, counter-clockwise from the right) of a zodiac longitude:
// the Ascendant sits on the left, as in every Western chart
function makeAngle(asc) {
  return (lon) => norm360(180 + lon - asc);
}
function xy(r, phi) {
  const a = (phi * Math.PI) / 180;
  return [r * Math.cos(a), -r * Math.sin(a)];
}
const pt = (r, phi) => xy(r, phi).map(f1).join(',');

function glyphUse(name, x, y, size, color) {
  const g = GLYPHS[name];
  if (!g) return '';
  const s = size / 100;
  return `<path d="${g.d}" fill="${color}" transform="translate(${f1(x)},${f1(y)}) scale(${s})"/>`;
}

// symbols the font does not have
function customGlyph(id, x, y, size, color) {
  const r = size * 0.42;
  const tr = `translate(${f1(x)},${f1(y)})`;
  if (id === 'sun') {
    return `<g transform="${tr}"><circle r="${f1(size * 0.44)}" fill="none" stroke="${color}" stroke-width="${f1(size * 0.1)}"/>` +
      `<circle r="${f1(size * 0.12)}" fill="${color}"/></g>`;
  }
  if (id === 'semisquare') {
    return `<path transform="${tr}" d="M${f1(size * 0.42)},${f1(-size * 0.4)}L${f1(-size * 0.42)},${f1(size * 0.38)}H${f1(size * 0.45)}" ` +
      `fill="none" stroke="${color}" stroke-width="${f1(size * 0.1)}" stroke-linejoin="miter"/>`;
  }
  if (id === 'fortune') {
    const k = r * 0.7;
    return `<g transform="${tr}" fill="none" stroke="${color}" stroke-width="${f1(size * 0.08)}"><circle r="${f1(r)}"/>` +
      `<path d="M${f1(-k)},${f1(-k)}L${f1(k)},${f1(k)}M${f1(k)},${f1(-k)}L${f1(-k)},${f1(k)}"/></g>`;
  }
  if (id === 'vertex') {
    const b = r * 0.28;
    return `<g transform="${tr}" fill="none" stroke="${color}" stroke-width="${f1(size * 0.08)}">` +
      `<path d="M${f1(-r + b)},0H${f1(r - b)}M0,${f1(-r + b)}V${f1(r - b)}"/>` +
      `<circle cx="${f1(-r)}" r="${f1(b)}"/><circle cx="${f1(r)}" r="${f1(b)}"/>` +
      `<circle cy="${f1(-r)}" r="${f1(b)}"/><circle cy="${f1(r)}" r="${f1(b)}"/></g>`;
  }
  if (id === 'eastpoint') {
    return `<text x="${f1(x)}" y="${f1(y + size * 0.36)}" font-size="${f1(size * 1.02)}" fill="${color}" ` +
      'text-anchor="middle" font-family="Georgia,\'Times New Roman\',serif" textLength="' + f1(size * 1.05) + '" lengthAdjust="spacingAndGlyphs">EP</text>';
  }
  if (id === 'asc') {
    return `<text x="${f1(x)}" y="${f1(y + size * 0.36)}" font-size="${f1(size * 1.05)}" fill="${color}" ` +
      'text-anchor="middle" font-family="Georgia,\'Times New Roman\',serif" textLength="' + f1(size * 1.1) + '" lengthAdjust="spacingAndGlyphs">AC</text>';
  }
  if (id === 'mc') {
    return `<g transform="${tr}"><circle r="${f1(size * 0.62)}" fill="#fff" stroke="${color}" stroke-width="3"/>` +
      `<text y="${f1(size * 0.3)}" font-size="${f1(size * 0.8)}" fill="${color}" text-anchor="middle" ` +
      `font-family="Georgia,'Times New Roman',serif" textLength="${f1(size * 0.95)}" lengthAdjust="spacingAndGlyphs">MC</text></g>`;
  }
  return '';
}

function drawGlyph(p, x, y, size) {
  const color = colorOf(p);
  return GLYPHS[p.id] && p.id !== 'sun' ? glyphUse(p.id, x, y, size, color) : customGlyph(p.id, x, y, size, color);
}

export const SIGN_COLORS = ELEMENT;
export const ASPECT_COLORS = {
  conjunction: '#2e9a3a', opposition: '#e0322c', square: '#e0322c', trine: '#2537d4',
  sextile: '#3a9fe0', quincunx: '#2e9a3a', semisextile: '#a33bb3', semisquare: '#a33bb3', sesquiquadrate: '#a33bb3',
};
export const pointColor = (id, kind) => COLORS[id] || COLORS[kind] || COLORS.minor;

// A small inline icon for tables and the info bar.
export function icon(id, color) {
  const inner = GLYPHS[id] && id !== 'sun' ? glyphUse(id, 0, 0, 100, color) : customGlyph(id, 0, 0, 100, color);
  return `<svg class="gl" viewBox="-62 -62 124 124" aria-hidden="true" focusable="false">${inner}</svg>`;
}

// Spread overlapping glyphs around the ring while keeping their order.
// Angles are kept unwrapped (no modulo) so a glyph pushed past its neighbour
// shows up as a negative gap and is pushed back.
function spread(items, minSep) {
  const n = items.length;
  items.sort((a, b) => a.phi - b.phi);
  for (const it of items) it.d = it.phi;
  if (n < 2) return;
  for (let iter = 0; iter < 2000; iter++) {
    let moved = false;
    for (let k = 0; k < n; k++) {
      const a = items[k];
      const b = items[(k + 1) % n];
      const gap = k === n - 1 ? b.d + 360 - a.d : b.d - a.d;
      const need = ((a.sep + b.sep) / 2) * minSep;
      if (gap < need - 0.01) {
        const push = need - gap;
        const wa = b.weight / (a.weight + b.weight);
        a.d -= push * wa;
        b.d += push * (1 - wa);
        moved = true;
      }
    }
    if (!moved) break;
  }
}

// chart from astro.computeChart; options: { selected }
export function renderWheel(chart, { selected = null } = {}) {
  const asc = chart.timeKnown ? chart.byId.asc.lon : 0;
  const ang = makeAngle(asc);
  const out = [];

  out.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-462 -462 924 924" class="wheel" role="img" direction="ltr">');
  out.push('<rect x="-462" y="-462" width="924" height="924" fill="#fff"/>');
  out.push('<defs><marker id="arrowOut" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">' +
    '<path d="M0,0L10,5L0,10" fill="none" stroke="#111" stroke-width="1.4"/></marker></defs>');

  // circles
  out.push(`<g fill="none" stroke="#1d1d1d"><circle r="${R_OUT}" stroke-width="1.6"/><circle r="${R_COMB}" stroke-width="1.1"/>` +
    `<circle r="${R_SIGN}" stroke-width="1.4"/><circle r="${R_ASP}" stroke-width="1.2"/></g>`);

  // degree comb (ticks every degree, longer every 5 and 10)
  let comb = '';
  for (let d = 0; d < 360; d++) {
    const len = d % 10 === 0 ? 12 : d % 5 === 0 ? 8.5 : 5;
    const phi = ang(d);
    comb += `M${pt(R_COMB, phi)}L${pt(R_COMB + len, phi)}`;
  }
  out.push(`<path d="${comb}" stroke="#1d1d1d" stroke-width="1"/>`);

  // signs
  let seps = '';
  for (let s = 0; s < 12; s++) {
    seps += `M${pt(R_SIGN, ang(s * 30))}L${pt(R_COMB, ang(s * 30))}`;
    const [x, y] = xy((R_SIGN + R_COMB) / 2, ang(s * 30 + 15));
    out.push(glyphUse(SIGNS[s], x, y, 38, ELEMENT[s % 4]));
  }
  out.push(`<path d="${seps}" stroke="#1d1d1d" stroke-width="1.1"/>`);

  // houses
  if (chart.cusps) {
    let marks = '';
    for (let h = 1; h <= 12; h++) {
      const phi = ang(chart.cusps[h]);
      const angle = h % 3 === 1;
      out.push(`<line x1="${xy(R_SIGN, phi)[0].toFixed(1)}" y1="${xy(R_SIGN, phi)[1].toFixed(1)}" x2="${xy(R_OUT, phi)[0].toFixed(1)}" y2="${xy(R_OUT, phi)[1].toFixed(1)}" stroke="#1d1d1d" stroke-width="${angle ? 1.8 : 1.2}"/>`);
      // arrowhead on the outer circle pointing in; big and solid for the four angles
      const w = angle ? 4.2 : 1.9; // half-width in degrees
      const tip = angle ? R_OUT - 16 : R_OUT - 11;
      const base = angle ? R_OUT + 10 : R_OUT + 1;
      marks += `<path d="M${pt(base, phi - w)}L${pt(tip, phi)}L${pt(base, phi + w)}Z" fill="#111"/>`;
      // house number just after the cusp, inside the outer band
      const span = norm360(chart.cusps[h === 12 ? 1 : h + 1] - chart.cusps[h]);
      const [nx, ny] = xy((R_OUT + R_COMB) / 2 + 1, phi + Math.min(5, span / 2));
      out.push(`<text x="${f1(nx)}" y="${f1(ny + 6.5)}" font-size="18" font-weight="700" text-anchor="middle" fill="#1d1d1d" font-family="Arial,Helvetica,sans-serif">${h}</text>`);
    }
    out.push(marks);
  }

  // aspect lines
  const shown = chart.aspects.filter((a) => WHEEL_ASPECTS.has(a.a) && WHEEL_ASPECTS.has(a.b));
  const byId = chart.byId;
  out.push('<g class="aspects" fill="none">');
  for (const a of shown) {
    const pa = ang(byId[a.a].lon);
    const pb = ang(byId[a.b].lon);
    const on = !selected || a.a === selected || a.b === selected;
    const op = on ? 1 : 0.12;
    if (a.type === 'conjunction') {
      const mid = pa + ((norm360(pb - pa + 180) - 180) / 2);
      const [cx, cy] = xy(R_ASP - 9, mid);
      out.push(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="6" stroke="#2e9a3a" stroke-width="1.6" opacity="${op}" data-a="${a.a}" data-b="${a.b}"/>`);
      continue;
    }
    const [x1, y1] = xy(R_ASP, pa);
    const [x2, y2] = xy(R_ASP, pb);
    out.push(`<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" style="${ASPECT_STYLE[a.type]}" opacity="${op}"/>`);
  }
  out.push('</g>');

  // planets, points and angles around the outside
  const items = chart.points.map((p) => {
    const minor = p.kind === 'minor';
    return {
      p, phi: ang(p.lon),
      size: p.kind === 'angle' ? 50 : minor ? 45 : 57,
      sep: p.kind === 'angle' ? 1.15 : minor ? 0.9 : 1,
      weight: p.kind === 'angle' ? 6 : 1,
    };
  });
  spread(items, 10.4);

  out.push('<g class="points">');
  for (const it of items) {
    const { p } = it;
    const color = colorOf(p);
    // the AC label sits a little further out to leave room for its arrow
    const [gx, gy] = xy(p.id === 'asc' ? R_GLYPH + 14 : R_GLYPH, it.d);
    const [lx, ly] = xy(R_LABEL, it.d);
    const sel = selected === p.id;
    out.push(`<g class="pt${sel ? ' sel' : ''}" data-id="${p.id}" tabindex="0" role="button">`);
    if (sel) out.push(`<circle cx="${f1(gx)}" cy="${f1(gy)}" r="33" fill="${color}" opacity=".13"/>`);
    // leader line from the glyph to the exact degree on the ring
    const lineColor = p.kind === 'angle' ? '#111' : color;
    if (p.id === 'asc') {
      // arrow from the Ascendant on the ring out to the "AC" label
      out.push(`<polyline points="${pt(R_OUT + 12, it.phi)} ${pt(R_GLYPH - 16, it.d)}" fill="none" stroke="#111" stroke-width="1.6" marker-end="url(#arrowOut)"/>`);
    } else {
      const start = p.kind === 'angle' ? R_GLYPH - 32 : R_GLYPH - it.size * 0.6;
      out.push(`<polyline points="${pt(start, it.d)} ${pt(R_OUT + 18, it.phi)} ${pt(R_OUT, it.phi)}" fill="none" stroke="${lineColor}" stroke-width="${p.kind === 'angle' ? 1.6 : 1.3}"/>`);
    }
    out.push(drawGlyph(p, gx, gy, it.size));
    if (p.retro) {
      out.push(`<text x="${f1(gx + it.size * 0.4)}" y="${f1(gy + it.size * 0.55)}" font-size="18" font-weight="700" fill="${color}" font-family="Arial,Helvetica,sans-serif">R</text>`);
    }
    // degrees with the minutes stacked small above them, as astrotheme does
    const { deg, min } = split(p.lon);
    const big = p.kind === 'minor' ? 25 : 28;
    const tc = color === COLORS.minor ? '#6f7480' : color;
    out.push(`<g fill="${tc}" font-family="Arial,Helvetica,sans-serif" text-anchor="middle">` +
      `<text x="${f1(lx)}" y="${f1(ly - 8)}" font-size="18">${String(min).padStart(2, '0')}′</text>` +
      `<text x="${f1(lx)}" y="${f1(ly + 17)}" font-size="${big}" font-weight="700">${deg}°</text></g>`);
    // generous invisible tap target for phones
    out.push(`<circle cx="${f1(gx)}" cy="${f1(gy)}" r="34" fill="transparent"/></g>`);
  }
  out.push('</g></svg>');
  return out.join('');
}
