// The chart wheel, drawn as SVG: degree comb, element-coloured signs, house cusps
// with numbers, coloured planets outside the ring with their degrees, aspect lines
// in the centre.

import { GLYPHS } from './glyphs.js';
import { SIGNS } from './i18n.js';
import { norm360, split } from './astro.js';

// Emy Astro's own wheel: planets outside the zodiac band, house numbers around
// the aspect circle, navy lines with gold accents on white.
const R_MIN = 431;    // planet minutes (outermost)
const R_DEG = 397;    // their degrees
const R_GLYPH = 351;  // planet glyphs
const R_Z_OUT = 312;  // outer edge of the zodiac band
const R_Z_IN = 262;   // inner edge of the zodiac band
const R_H_OUT = 244;  // house number ring
const R_ASP = 214;    // aspect circle
const ROW_R = [R_GLYPH, R_DEG, R_MIN];

const NAVY = '#0b1933';
const GOLD = '#b8893b';
// classic planet colours, in Emy's own shades
export const COLORS = {
  sun: '#e47f22', moon: '#d4a52a', mercury: '#6b3fd4', venus: '#d35bb3', mars: '#d42f2f',
  jupiter: '#22a1ab', saturn: '#b83a3a', uranus: '#7f2323', neptune: '#1f6f78', pluto: '#c83a4c',
  minor: '#8f95a1', angle: NAVY,
};
const ELEMENT = ['#b23a2e', '#6c6a24', '#2b6e88', '#30449a']; // fire, earth, air, water
const TINT = ['#fbf1ee', '#f5f3e6', '#edf4f7', '#eff1fa'];

const ASPECT_STYLE = {
  opposition: 'stroke:#b4233a;stroke-width:1.8',
  square: 'stroke:#b4233a;stroke-width:1.8',
  trine: 'stroke:#2a4ea6;stroke-width:1.8',
  sextile: 'stroke:#5b8ed8;stroke-width:1.6',
  quincunx: 'stroke:#3d8a5a;stroke-width:1.5',
  semisextile: 'stroke:#b8893b;stroke-width:1.4;stroke-dasharray:6 5',
  semisquare: 'stroke:#b8893b;stroke-width:1.4;stroke-dasharray:6 5',
  sesquiquadrate: 'stroke:#b8893b;stroke-width:1.4;stroke-dasharray:6 5',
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
  if (id === 'asc' || id === 'mc') {
    return `<text x="${f1(x)}" y="${f1(y + size * 0.33)}" font-size="${f1(size * 0.86)}" fill="${color}" font-weight="700" ` +
      `text-anchor="middle" font-family="Georgia,'Times New Roman',serif" letter-spacing="1">${id === 'asc' ? 'AC' : 'MC'}</text>`;
  }
  return '';
}

function drawGlyph(p, x, y, size) {
  const color = colorOf(p);
  return GLYPHS[p.id] && p.id !== 'sun' ? glyphUse(p.id, x, y, size, color) : customGlyph(p.id, x, y, size, color);
}

export const SIGN_COLORS = ELEMENT;
export const ASPECT_COLORS = {
  conjunction: GOLD, opposition: '#b4233a', square: '#b4233a', trine: '#2a4ea6',
  sextile: '#5b8ed8', quincunx: '#3d8a5a', semisextile: GOLD, semisquare: GOLD, sesquiquadrate: GOLD,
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
// Space between two neighbouring labels, in degrees, so that none of their three rows
// (glyph, degrees, minutes) touch. Text is horizontal, so near the top and bottom of the
// wheel the width of a label counts, near the sides its height does.
const LABEL_PAD = 3;   // planets that gather stay packed together as one group
// drawn widths of the glyphs (measured), so narrow glyphs do not take extra room
const GLYPH_W = {
  sun: 40, moon: 30, mercury: 24, venus: 28, mars: 42, jupiter: 37, saturn: 29, uranus: 42, neptune: 41,
  pluto: 42, chiron: 21, ceres: 21, pallas: 24, juno: 23, vesta: 32, lilith: 16, node: 36, fortune: 30,
  vertex: 39, eastpoint: 38, asc: 57, mc: 65,
};
function gapNeeded(a, b, phi) {
  const r = (phi * Math.PI) / 180;
  const s = Math.abs(Math.sin(r));
  const c = Math.abs(Math.cos(r));
  let need = 0;
  for (let k = 0; k < 3; k++) {
    const ext = (box) => (box[0] / 2) * s + (box[1] / 2) * c;
    const g = (ext(a.rows[k]) + ext(b.rows[k]) + LABEL_PAD) / ROW_R[k];
    need = Math.max(need, (g * 180) / Math.PI);
  }
  return need;
}

function spread(items) {
  const n = items.length;
  items.sort((a, b) => a.phi - b.phi);
  for (const it of items) it.d = it.phi;
  if (n < 2) return;
  for (let iter = 0; iter < 3000; iter++) {
    let moved = false;
    for (let k = 0; k < n; k++) {
      const a = items[k];
      const b = items[(k + 1) % n];
      const gap = k === n - 1 ? b.d + 360 - a.d : b.d - a.d;
      const need = gapNeeded(a, b, a.d + gap / 2);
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
  const font = 'font-family="Arial,Helvetica,sans-serif"';

  out.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-462 -462 924 924" class="wheel" role="img" direction="ltr">');
  out.push('<rect x="-462" y="-462" width="924" height="924" fill="#fff"/>');

  // zodiac band: a soft element tint behind each sign
  for (let sg = 0; sg < 12; sg++) {
    const a = ang(sg * 30);
    const b = ang(sg * 30 + 30);
    out.push(`<path d="M${pt(R_Z_IN, a)}L${pt(R_Z_OUT, a)}A${R_Z_OUT},${R_Z_OUT} 0 0 0 ${pt(R_Z_OUT, b)}` +
      `L${pt(R_Z_IN, b)}A${R_Z_IN},${R_Z_IN} 0 0 1 ${pt(R_Z_IN, a)}Z" fill="${TINT[sg % 4]}"/>`);
  }
  let seps = '';
  for (let sg = 0; sg < 12; sg++) {
    seps += `M${pt(R_Z_IN, ang(sg * 30))}L${pt(R_Z_OUT, ang(sg * 30))}`;
    const [x, y] = xy((R_Z_IN + R_Z_OUT) / 2 + 2, ang(sg * 30 + 15));
    out.push(glyphUse(SIGNS[sg], x, y, 33, ELEMENT[sg % 4]));
  }
  out.push(`<path d="${seps}" stroke="${GOLD}" stroke-width="1.2"/>`);
  out.push(`<g fill="none" stroke="${NAVY}"><circle r="${R_Z_OUT}" stroke-width="2.2"/><circle r="${R_Z_OUT - 5}" stroke-width=".7"/>` +
    `<circle r="${R_Z_IN}" stroke-width="1.4"/><circle r="${R_H_OUT}" stroke-width="1"/><circle r="${R_ASP}" stroke-width="1.4"/></g>`);

  // degree ticks on the inner edge of the zodiac band, pointing in
  let comb = '';
  for (let d = 0; d < 360; d++) {
    const len = d % 10 === 0 ? 11 : d % 5 === 0 ? 7.5 : 4;
    comb += `M${pt(R_Z_IN, ang(d))}L${pt(R_Z_IN - len, ang(d))}`;
  }
  out.push(`<path d="${comb}" stroke="${NAVY}" stroke-width=".9" opacity=".75"/>`);

  // houses: fine cusp lines, each house number just after its cusp, bold axes
  if (chart.cusps) {
    let lines = '';
    let axes = '';
    for (let h = 1; h <= 12; h++) {
      const phi = ang(chart.cusps[h]);
      // the planet ring stays clear: cusps show inside the house ring and as a notch on the band
      if (h % 3 === 1) axes += `M${pt(R_ASP, phi)}L${pt(R_H_OUT, phi)}M${pt(R_Z_IN - 16, phi)}L${pt(R_Z_OUT + 5, phi)}`;
      else lines += `M${pt(R_ASP, phi)}L${pt(R_H_OUT, phi)}M${pt(R_Z_IN - 12, phi)}L${pt(R_Z_IN, phi)}`;
      // house number right after its cusp, in the direction the houses run
      const span = norm360(chart.cusps[h === 12 ? 1 : h + 1] - chart.cusps[h]);
      const step = Math.min(span / 2, h >= 10 ? 6.6 : 5.2);
      const [nx, ny] = xy((R_ASP + R_H_OUT) / 2, phi + step);
      out.push(`<text x="${f1(nx)}" y="${f1(ny + 6.4)}" font-size="18" text-anchor="middle" fill="${NAVY}" font-weight="700" ${font}>${h}</text>`);
    }
    out.push(`<path d="${lines}" stroke="#aeb7c8" stroke-width="1"/>`);
    out.push(`<path d="${axes}" stroke="${NAVY}" stroke-width="2.4" stroke-linecap="round"/>`);
    // small gold diamonds where the axes meet the outer ring
    for (const h of [1, 4, 7, 10]) {
      const phi = ang(chart.cusps[h]);
      const [cx, cy] = xy(R_Z_OUT + 6, phi);
      out.push(`<rect x="${f1(cx - 4.5)}" y="${f1(cy - 4.5)}" width="9" height="9" fill="${GOLD}" transform="rotate(45 ${f1(cx)} ${f1(cy)})"/>`);
    }
  }

  // aspect lines
  const shown = chart.aspects.filter((a) => WHEEL_ASPECTS.has(a.a) && WHEEL_ASPECTS.has(a.b));
  const byId = chart.byId;
  out.push('<g class="aspects" fill="none" stroke-linecap="round">');
  for (const a of shown) {
    const pa = ang(byId[a.a].lon);
    const pb = ang(byId[a.b].lon);
    const on = !selected || a.a === selected || a.b === selected;
    const op = on ? 0.95 : 0.1;
    if (a.type === 'conjunction') {
      const mid = pa + ((norm360(pb - pa + 180) - 180) / 2);
      const [cx, cy] = xy(R_ASP - 12, mid);
      out.push(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="5.5" stroke="${GOLD}" stroke-width="1.8" opacity="${op}"/>`);
      continue;
    }
    const [x1, y1] = xy(R_ASP, pa);
    const [x2, y2] = xy(R_ASP, pb);
    out.push(`<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" style="${ASPECT_STYLE[a.type]}" opacity="${op}"/>`);
  }
  out.push('</g>');
  out.push(`<circle r="4" fill="${GOLD}"/>`);

  // planets, points and angles inside the zodiac band
  const items = chart.points.map((p) => {
    const size = p.kind === 'angle' ? 44 : p.kind === 'minor' ? 36 : 44;
    const { deg, min } = split(p.lon);
    const fs = p.kind === 'minor' ? 20 : 22;
    // approximate boxes [width, height] of the glyph, the degrees and the minutes
    const glyph = [GLYPH_W[p.id] || size * 0.92, p.kind === 'angle' ? 42 : size];
    const degBox = [String(deg).length * fs * 0.56 + fs * 0.42, fs * 0.95];
    const minBox = [16 * 1.42 + (p.retro ? 14 : 0), 15];
    return { p, phi: ang(p.lon), size, rows: [glyph, degBox, minBox], weight: p.kind === 'angle' ? 6 : 1 };
  });
  spread(items);

  out.push('<g class="points">');
  for (const it of items) {
    const { p } = it;
    const color = colorOf(p);
    const [gx, gy] = xy(R_GLYPH, it.d);
    const sel = selected === p.id;
    out.push(`<g class="pt${sel ? ' sel' : ''}" data-id="${p.id}" tabindex="0" role="button">`);
    if (sel) out.push(`<circle cx="${f1(gx)}" cy="${f1(gy)}" r="29" fill="${GOLD}" opacity=".16"/>`);
    // exact degree: a short mark on the outer edge of the band, joined to the glyph when it had to move
    out.push(`<path d="M${pt(R_Z_OUT, it.phi)}L${pt(R_Z_OUT + 12, it.phi)}" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/>`);
    if (Math.abs(it.d - it.phi) > 0.6) {
      out.push(`<path d="M${pt(R_Z_OUT + 12, it.phi)}L${pt(R_GLYPH - it.size * 0.5, it.d)}" stroke="${color}" stroke-width="1" opacity=".6"/>`);
    }
    out.push(drawGlyph(p, gx, gy, it.size));
    const { deg, min } = split(p.lon);
    const [dx, dy] = xy(R_DEG, it.d);
    const [mx, my] = xy(R_MIN, it.d);
    const tc = p.kind === 'minor' ? '#6c727e' : color;
    out.push(`<g fill="${tc}" ${font} text-anchor="middle">` +
      `<text x="${f1(dx)}" y="${f1(dy + 8)}" font-size="${p.kind === 'minor' ? 20 : 22}" font-weight="700">${deg}°</text>` +
      `<text x="${f1(mx)}" y="${f1(my + 6)}" font-size="16"><tspan opacity=".85">${String(min).padStart(2, '0')}′</tspan>` +
      `${p.retro ? '<tspan font-weight="700" dx="2">R</tspan>' : ''}</text></g>`);
    out.push(`<circle cx="${f1(gx)}" cy="${f1(gy)}" r="30" fill="transparent"/></g>`);
  }
  out.push('</g></svg>');
  return out.join('');
}
