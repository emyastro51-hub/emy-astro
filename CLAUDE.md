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
- Language: the page language (`<html lang>`); Arabic RTL is the original, /en/chart.html is English.
- Chart section texts are formal Arabic (فصحى); the rest of the Arabic site stays in Maryam's own wording.
- Engine: Swiss Ephemeris compiled to WebAssembly, running in the visitor's
  browser. Tropical zodiac. Lazy-load the engine and ephemeris files.
- Bodies (exactly astrotheme's set): Sun to Pluto, Chiron, Ceres, Pallas, Juno,
  Vesta, Black Moon Lilith, North Node, Part of Fortune, Vertex, East Point,
  plus ASC and MC.
- Wheel: Emy's own formal style on white (navy and gold, tinted element band),
  deliberately not a copy of astrotheme's look. Aspect lines inside (harmonious
  blue, tense crimson, minor gold dashed; conjunctions as small green rings on the
  aspect circle between the two planets, like astrotheme).
  Planets outside the wheel, big and clear; retrograde shown as a small R at the
  glyph's lower right, like astrotheme.
- Clicking a planet shows only its position, e.g. "Mercury 27°17′ Scorpio,
  House IX", in a bar above the wheel.
- Tables under the wheel, in this order: signs on the house cusps, planets in
  signs, planets in houses, then all aspects (aspect grid with orbs).
- Houses: Placidus by default; visitor can choose Koch, Whole Sign, Equal,
  Porphyry, Regiomontanus or Campanus.
- Theme: light, like astrotheme.
- City search: autocomplete while typing, Arabic and English names, every
  country, shows region and country (GeoNames data in small shards, grouped
  into ~150 pack files so the site uploads quickly from a phone).
  A province or state name (بابل, Dhi Qar, California) finds its biggest city.
  Time zone and historical DST worked out automatically (IANA tz), with a
  manual override and manual coordinates.
- Extras: save charts in the browser, share link, download the wheel as an
  image, and an "I don't know the birth time" option (no houses or ASC).

- The page opens on the sky right now over the visitor's city, guessed from the
  device time zone (chart/data/cities/tz-city.json, built by tools/build-tzcity.py),
  New York when unknown; that city is also put in the birth-place box. No reading
  for the sky chart. Aspects are a written list only (no grid); the Arabic orb
  column is called الدرجة (agreed 2026-12-21).

## Compatibility calculator (agreed 2026-12-21)
- Page `compat.html`, in the menu. Two people's birth data only (time optional,
  place optional without a time); no synastry chart is drawn.
- Result: overall percentage plus four parts (emotional bond, love and attraction,
  understanding and communication, stability and the future) with a free written
  analysis. Scoring in chart/js/synastry.js (calibrated with tools/compat-cal.js).
- Texts in chart/data/compat/<lang>.json are written by Claude (not from Maryam's
  book), formal Arabic, gender-neutral (dual forms, names only after prepositions),
  so they can live in the public repo.

## Free reading under the chart (agreed 2026-12-20)
- Source: Maryam's book (الدليل الشامل لتحليل جميع المواقع الفلكية). Arabic text
  is used word for word (her dialect); only PDF-extraction damage is repaired
  (tools/clean-readings.py). Other languages: clear formal translation, same length.
- Shows only: Ascendant, signs on the house cusps, house rulers (modern rulers),
  planets and asteroids in signs and houses. No aspects, no special indications,
  no booking or course mentions in the chart section.
- Files: chart/data/readings/<lang>.json (en falls back for missing languages).
  These are Maryam's copyrighted book text: they are git-ignored and must never
  be pushed to the public repo (decided 2026-12-21). They reach Netlify separately.

## Languages (agreed 2026-12-20)
- Arabic pages in the repo root are the originals. Translations are generated:
  edit i18n/<lang>/*.txt, then run `python3 tools/build-i18n.py` (it fails if any
  Arabic text has no translation). Never edit files in en/ by hand.
- lang.js picks the language: saved choice, else Arabic for Arab-world time zones
  or any Arabic browser language, else the first supported browser language,
  else English. The globe menu saves the visitor's choice.
- Order: English first, then Spanish, French, German, Portuguese, Russian,
  Turkish, Persian, Hindi, Indonesian, Chinese, one at a time.
- Translated sales pages say: readings in English or Arabic, the book in Arabic
  and English, the course in Arabic only (confirmed by Maryam 2026-12-21).
