# Emy Astro (المحللة ايمي)

Static Arabic site (HTML/CSS/JS, no server) hosted on Netlify. Owner: Maryam.
Whole repo is public under AGPL-3.0 so it can use Swiss Ephemeris for free.

## Working rules
- Maryam directs; Claude writes the code.
- Show Maryam what changed and get her OK before every push to `main`.
- Keep the site fast and mobile-first (most visitors come from TikTok on phones).
- Never commit secrets, keys or customer data.

## Birth chart calculator (agreed 2026-12-20)
Model: astrotheme.com. Copy its layout and behaviour closely. The wheel should
look similar to astrotheme's, not identical.

- Page: new `chart.html`, linked from the site menu.
- Language: Arabic and English with a toggle (Arabic RTL default, English LTR).
- Engine: Swiss Ephemeris compiled to WebAssembly, running in the visitor's
  browser. Tropical zodiac. Lazy-load the engine and ephemeris files.
- Bodies (exactly astrotheme's set): Sun to Pluto, Chiron, Ceres, Pallas, Juno,
  Vesta, Black Moon Lilith, North Node, Part of Fortune, Vertex, East Point,
  plus ASC and MC.
- Wheel: light background; outer degree ring with ticks; zodiac ring with
  element-coloured glyphs; numbered house cusps; planets outside the ring in
  their own colours with degrees and minutes and leader lines; R for
  retrograde; AC and MC arrows; aspect lines inside (harmonious blue, tense red,
  minor green or dashed).
- Clicking a planet shows only its position, e.g. "Mercury 27°17′ Scorpio,
  House IX", in a bar above the wheel.
- Tables under the wheel, in this order: signs on the house cusps, planets in
  signs, planets in houses, then all aspects (aspect grid with orbs).
- Houses: Placidus by default; visitor can choose Koch, Whole Sign, Equal,
  Porphyry, Regiomontanus or Campanus.
- Theme: light, like astrotheme.
- City search: autocomplete while typing, Arabic and English names, every
  country, shows region and country (GeoNames data in small static shards).
  Time zone and historical DST worked out automatically (IANA tz), with a
  manual override and manual coordinates.
- Extras: save charts in the browser, share link, download the wheel as an
  image, and an "I don't know the birth time" option (no houses or ASC).
